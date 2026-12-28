import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRanker, fold } from '../src/rank.mjs';

const read = path => readFileSync(new URL('../data/' + path, import.meta.url));
// Canonical UTF-8 / LF representation, also for Windows checkouts.
const bytes = read('songs.json').toString('utf8').replaceAll('\r\n', '\n');
const catalogue = JSON.parse(bytes);
const archive = JSON.parse(read('benchmark-2026-12-28.json'));
if (createHash('sha256').update(bytes).digest('hex') !== archive.catalogue_sha256) {
  throw Error('Catalogue differs from the dated snapshot. Keep study versions separate.');
}
const rank = createRanker(catalogue);
const targets = new Map(catalogue.playlists.map(p => [p.slug, p.name + ' | ' + p.alternate_name]));
const args = process.argv.slice(2);
if (args[0] === '--query' && args.length === 2) {
  console.log(JSON.stringify(rank(args[1]), null, 2));
  process.exit(0);
}
const json = args.at(-1) === '--json';
if (json) args.pop();
const fresh = args[0] === '--cases' && args.length === 2;
if (args.length && !fresh) throw Error('Use [--cases file.json] [--json] or --query "query text"');
const cases = fresh ? JSON.parse(readFileSync(args[1] === '-' ? 0 : args[1], 'utf8')) : archive.cases;
if (!Array.isArray(cases) || !cases.length) throw Error('Expected a non-empty array of {id, query, target}.');
const seen = new Set(fresh ? archive.cases.map(c => fold(c.query)) : []);
const ids = new Set();
const rows = cases.map(c => {
  if (typeof c.id !== 'string' || !c.id.trim() || ids.has(c.id) || !targets.has(c.target)
    || typeof c.query !== 'string' || !fold(c.query) || seen.has(fold(c.query))) {
    throw Error('Missing or duplicate ID, unknown target, blank or repeated prompt: ' + c.id);
  }
  ids.add(c.id);
  seen.add(fold(c.query));
  const best = rank(c.query)[0];
  const row = { id: c.id, target: c.target, prediction: best?.slug ?? null,
    matches: best?.matches ?? [], replay: best?.slug === c.target };
  if (!fresh) Object.assign(row, { baseline: c.baseline_first === targets.get(c.target),
    first: c.revision1_hit, tuned: c.revision2_first === c.target });
  return row;
});
const metrics = fresh ? ['replay'] : ['baseline', 'first', 'tuned', 'replay'];
function score(group) {
  const output = { n: group.length };
  for (const metric of metrics) {
    const hits = group.filter(r => r[metric]).length;
    output[metric] = { hits, hit_rate_at_1: hits / group.length };
  }
  return output;
}
const groups = fresh ? {} : Object.fromEntries(['A', 'B'].map(k => [k, score(rows.filter(r => r.id.startsWith(k)))]));
const report = {
  scope: fresh ? 'User-supplied prompts. Check their independence separately.'
    : 'Baseline, first and tuned are archived. Replay runs the offline playlist rules on known development prompts.',
  catalogue_sha256: archive.catalogue_sha256, by_set: groups, all: score(rows), rows
};
if (json) console.log(JSON.stringify(report, null, 2));
else {
  console.log(report.scope);
  console.log('Top-1 playlist hits');
  for (const [name, scores] of Object.entries({ ...groups, all: report.all })) {
    console.log(name, metrics.map(k => k + ' ' + scores[k].hits + '/' + scores.n).join(' | '));
  }
  for (const r of rows.filter(r => !r.replay)) console.log(r.id, 'expected', r.target, 'observed', r.prediction ?? 'no result');
}
