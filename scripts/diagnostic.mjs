import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRanker, fold } from '../src/rank.mjs';

function read(path, expected) {
  const contents = readFileSync(new URL('../' + path, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
  assert.equal(createHash('sha256').update(contents).digest('hex'), expected, path + ' differs from the archived version');
  return JSON.parse(contents);
}

// Exploratory comparator. It sees the same public names and tags for all
// prompts, with no additional vocabulary, clock rules, artist gate or labels.
export function catalogueOnly(query, playlists) {
  const key = fold(query);
  const choices = [];
  for (const p of playlists) {
    const terms = [p.name, p.alternate_name, ...p.themes].map(fold).filter(Boolean);
    const matches = terms.filter(t => /[\p{Script=Han}\p{Script=Thai}\p{Script=Hangul}]/u.test(t)
      ? key.includes(t) : (' ' + key + ' ').includes(' ' + t + ' '));
    if (matches.length) choices.push({ slug: p.slug, matches, length: Math.max(...matches.map(t => t.length)) });
  }
  return choices.sort((a, b) => b.length - a.length || a.slug.localeCompare(b.slug, 'en'))[0] ?? null;
}

function count(rows) {
  const scores = { n: rows.length };
  for (const key of ['baseline', 'candidate', 'offline', 'catalogue']) {
    const hits = rows.filter(r => r[key]);
    scores[key] = { hits: hits.length, hit_rate_at_1: hits.length / rows.length };
  }
  return scores;
}

export function evaluate() {
  const digest = '67ad5310e6923d10fb2ac14658115c48e574fcca4507246c2c4b4f457a37411d';
  const prompts = read('data/diagnostic.json', digest);
  const pairs = read('results/paired.json', '99602cba83575e002ca86d49f5dd93dd036ed9010853119a41aaf7da06d502a1');
  const dev = read('data/benchmark-2026-12-28.json', '17c92d095807149c6c8cb93c4274e268c6e461855d325e70e747f1ca566d95ec');
  const data = read('data/songs.json', dev.catalogue_sha256);
  const rank = createRanker(data);
  const seen = new Set(dev.cases.map(c => fold(c.query)));
  assert.equal(seen.size, dev.cases.length);
  assert.equal(prompts.length, 24);
  assert.equal(pairs.length, prompts.length);
  for (const p of data.playlists) {
    const languages = prompts.filter(q => q.slug === p.slug).map(q => q.language);
    assert.equal(languages.length, 3);
    assert.equal(new Set(languages).size, 3);
    assert.ok(languages.includes('en'));
  }

  const rows = prompts.map(({ query, slug, language }, i) => {
    const pair = pairs[i];
    assert.deepEqual([pair.item, pair.slug, pair.language], [i + 1, slug, language]);
    const key = fold(query);
    assert.ok(key && !seen.has(key), 'Blank or repeated normalised query at item ' + pair.item);
    seen.add(key);
    function score(r) {
      const hit = r.status === 200 && r.error === null && r.id === 'bert-chan-' + slug;
      assert.equal(hit, r.hit, 'Incorrect archived hit flag at item ' + pair.item);
      return hit;
    }
    const base = catalogueOnly(query, data.playlists);
    const best = rank(query)[0];
    return {
      item: pair.item, target: slug, language,
      baseline: score(pair.baseline), candidate: score(pair.candidate),
      offline: best?.slug === slug, catalogue: base?.slug === slug,
      offline_prediction: best?.slug ?? null, offline_matches: best?.matches ?? [],
      catalogue_prediction: base?.slug ?? null, catalogue_matches: base?.matches ?? []
    };
  });

  const gained = rows.filter(r => !r.baseline && r.candidate).length;
  const lost = rows.filter(r => r.baseline && !r.candidate).length;
  return {
    scope: 'Baseline and candidate rescore archived worker outputs. Offline and catalogue are fresh playlist-only runs.',
    prompt_sha256: digest,
    all: count(rows),
    paired: { gained, lost, tied: rows.length - gained - lost },
    english: count(rows.filter(r => r.language === 'en')),
    other: count(rows.filter(r => r.language !== 'en')),
    themes: Object.fromEntries(data.playlists.map(p => [p.slug, count(rows.filter(r => r.target === p.slug))])),
    candidate_misses: rows.filter(r => !r.candidate).map(r => r.item),
    rows
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = evaluate();
  if (process.argv[2] === '--json') console.log(JSON.stringify(result, null, 2));
  else {
    console.log(result.scope);
    for (const group of ['all', 'english', 'other']) {
      const stats = result[group];
      console.log(group, ['baseline', 'candidate', 'offline', 'catalogue']
        .map(k => k + ' ' + stats[k].hits + '/' + stats.n).join(' | '));
    }
    console.log('Paired worker outcomes', result.paired);
    console.log('Candidate misses', result.candidate_misses.join(', '));
  }
}
