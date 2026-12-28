import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogueOnly, evaluate } from '../scripts/diagnostic.mjs';
import { fold } from '../src/rank.mjs';

const report = evaluate();

test('The diagnostic replays the archived worker scores without dropping misses', () => {
  assert.equal(report.rows.length, 24);
  assert.deepEqual(report.paired, { gained: 17, lost: 0, tied: 7 });
  assert.deepEqual(report.candidate_misses, [2, 6, 9, 12, 14, 16, 18]);
  assert.equal(report.all.baseline.hits, 0);
  assert.equal(report.all.candidate.hits, 17);
  assert.equal(report.english.n, 8);
  assert.equal(report.english.candidate.hits, 7);
  assert.equal(report.other.candidate.hits, 10);
  assert.equal(Object.values(report.themes).filter(t => t.candidate.hits).length, 8);
});

test('Standalone playlist ranking agrees on hits and retains the suffix and accent errors', () => {
  for (const row of report.rows) assert.equal(row.offline, row.candidate, 'item ' + row.item);
  assert.equal(report.rows[5].offline_prediction, null);
  assert.equal(fold('giờ'), fold('gió'));
  assert.equal(report.rows[13].offline_prediction, 'wind-rain');
  assert.deepEqual(report.rows[13].offline_matches, ['gio']);
});

test('The unexpanded catalogue supplies eight hits, all shared with the candidate', () => {
  assert.deepEqual(report.rows.filter(r => r.catalogue).map(r => r.item), [3, 4, 5, 7, 11, 17, 22, 24]);
  assert.equal(report.english.catalogue.hits, 3);
  assert.equal(report.other.catalogue.hits, 5);
  assert.equal(report.rows.filter(r => r.catalogue && !r.candidate).length, 0);
});

test('The catalogue comparator requires complete terms and resolves ties by slug', () => {
  const a = { slug: 'a', name: 'Sea', alternate_name: '海', themes: ['open water'] };
  const b = { slug: 'b', name: 'Water', alternate_name: '水', themes: ['seaside'] };
  assert.equal(catalogueOnly('seasons', [a]), null);
  assert.equal(catalogueOnly('open water', [b, a]).slug, 'a');
  assert.equal(catalogueOnly('看海和水', [b, a]).slug, 'a');
});
