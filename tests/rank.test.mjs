import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRanker, fold } from '../src/rank.mjs';

const read = path => JSON.parse(readFileSync(new URL('../data/' + path, import.meta.url)));
const catalogue = read('songs.json');
const { cases } = read('benchmark-2026-12-28.json');
const rank = createRanker(catalogue);
const script = fileURLToPath(new URL('../scripts/evaluate.mjs', import.meta.url));
const run = (args, input) => spawnSync(process.execPath, [script, ...args], { input, encoding: 'utf8' });

test('Frozen metadata has 55 distinct public links in eight consecutive sequences', () => {
  const videos = new Set();
  const lists = new Set();
  for (const p of catalogue.playlists) {
    assert.match(p.playlist_id, /^PL[\w-]+$/);
    assert.equal(p.url, 'https://www.youtube.com/playlist?list=' + p.playlist_id);
    lists.add(p.playlist_id);
    assert.ok(p.tracks.length >= 2);
    for (const [i, t] of p.tracks.entries()) {
      assert.match(t.video_id, /^[\w-]{11}$/);
      assert.equal(t.position, i + 1);
      assert.equal(t.url, 'https://www.youtube.com/watch?v=' + t.video_id);
      assert.equal(t.listen_url, t.url + '&list=' + p.playlist_id + '&index=' + t.position);
      assert.ok(t.title.trim());
      videos.add(t.video_id);
    }
  }
  assert.equal(lists.size, 8);
  assert.equal(lists.size, catalogue.playlist_count);
  assert.equal(catalogue.playlists.length, lists.size);
  assert.equal(videos.size, 55);
  assert.equal(videos.size, catalogue.track_count);
  assert.equal(catalogue.playlists.flatMap(p => p.tracks).length, videos.size);
});

test('Each set addresses every theme once and the archived summaries are internally consistent', () => {
  const slugs = new Set(catalogue.playlists.map(p => p.slug));
  assert.equal(slugs.size, 8);
  for (const set of ['A', 'B']) {
    const group = cases.filter(c => c.id.startsWith(set));
    assert.equal(group.length, 8);
    assert.deepEqual(new Set(group.map(c => c.target)), slugs);
  }
  assert.equal(new Set(cases.map(c => c.language)).size, 5);
  assert.equal(cases.filter(c => c.baseline_first === null).length, 1);
  assert.equal(cases.filter(c => c.baseline_first === '苦到像子彈下去誰知道').length, 13);
  assert.ok(cases.every(c => typeof c.revision1_hit === 'boolean'));
});

test('The offline ranker selects the intended playlist and gives the correct first two links', () => {
  for (const c of cases) {
    const best = rank(c.query)[0];
    assert.equal(best?.slug, c.target, c.id);
    const p = catalogue.playlists.find(p => p.slug === c.target);
    assert.deepEqual(best.opening.map(t => t.url), p.tracks.slice(0, 2).map(t => t.listen_url));
  }
});

test('Exact list names, translated names and identifiers resolve to the same list', () => {
  for (const p of catalogue.playlists) {
    for (const q of [p.playlist_id, p.name, p.alternate_name]) assert.equal(rank(q)[0]?.slug, p.slug, q);
  }
  assert.equal(fold('Đêm'), 'dem');
  assert.equal(fold('bãi biển'), 'bai bien');
});

test('Mixed-domain and negated requests do not trigger broad music suggestions', () => {
  for (const q of ['', 'Hong Kong corporate governance', 'the law of the sea',
    'music copyright in Hong Kong', 'songs without dancing', 'Bert Chan music licensing for a party']) {
    assert.deepEqual(rank(q), [], q);
  }
  assert.deepEqual(rank('Bert Chan songs for a rainy evening')[0].matches, ['rainy']);
});

test('Large theme lists preserve term order, word boundaries and independent query results', () => {
  const characters = Array.from({ length: 4096 }, (_, i) => String.fromCodePoint(0x4e00 + i));
  const phrase = 'an exceptionally long phrase';
  const themes = ['storm', 'DÉJÀ', 'dance', ...characters, '雨中', 'deja', 'เพลง', '바람', phrase];
  const playlists = ['z', 'a'].map(slug => ({
    slug, name: 'Example', alternate_name: 'Otro', themes, tracks: [], playlist_id: 'PL' + slug
  }));
  const original = structuredClone(playlists);
  const search = createRanker({ playlists });
  const query = `music ${phrase} dancers brainstorm ฟังเพลงใหม่ 바람이 déjà ${characters.join('')}雨中散步`;
  const expected = ['deja', ...characters, '雨中', 'เพลง', '바람', phrase];
  const hits = search(query);
  assert.deepEqual(hits.map(hit => [hit.slug, hit.score]), [['a', 81], ['z', 81]]);
  assert.deepEqual(hits[0].matches, expected);
  hits[0].matches.length = 0;
  assert.deepEqual(hits[1].matches, expected);
  assert.deepEqual(search(query)[0].matches, expected);
  assert.deepEqual(search('music storm')[0].matches, ['storm']);
  assert.deepEqual(playlists, original);
});

test('CLI distinguishes archived matches from newly computed results', () => {
  const result = run(['--json']);
  assert.equal(result.status, 0, result.stderr);
  const { by_set, all } = JSON.parse(result.stdout);
  const hits = block => ['baseline', 'first', 'tuned', 'replay'].map(k => block[k].hits);
  assert.deepEqual(hits(by_set.A), [2, 8, 8, 8]);
  assert.deepEqual(hits(by_set.B), [0, 2, 8, 8]);
  assert.deepEqual(hits(all), [2, 10, 16, 16]);
});

test('New cases are scored separately, counting abstentions as misses and rejecting prompt reuse', () => {
  const external = input => run(['--cases', '-', '--json'], JSON.stringify(input));
  const answer = external([{ id: 'example', query: 'unmatched request', target: 'dance' }]);
  assert.equal(answer.status, 0, answer.stderr);
  assert.deepEqual(JSON.parse(answer.stdout).all, { n: 1, replay: { hits: 0, hit_rate_at_1: 0 } });
  assert.notEqual(external([{ ...cases[0], query: cases[0].query.toUpperCase() + '?' }]).status, 0);
  assert.notEqual(external([{ id: 'example', query: 'Bert Chan songs for cardio', target: 'unknown' }]).status, 0);
});
