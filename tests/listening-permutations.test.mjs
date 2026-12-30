import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyse} from '../scripts/listening.mjs';

const template = new URL('../protocol/weekly.csv', import.meta.url);
const [header, ...blank] = readFileSync(template, 'utf8').trim().split(/\r?\n/);
// Distinct synthetic cases make mistaken weeks and swapped playlists observable.
const observed = {
  A1: [2, 9], A2: [3, 7], A3: [1, 4], A4: [6, 10],
  B1: [4, 5], B2: [5, 7], B3: [7, 2], B4: [2, 11],
};
const ids = blank.map(line => {
  const [week, , , playlist] = line.split(',');
  return playlist + week;
});
const filled = blank.map((line, i) => [
  ...line.split(',').slice(0, 5), ...observed[ids[i]], 'yes', '2027-02-05', 'fixture', ''
].join(','));
const report = rows => analyse([header, ...rows].join('\n'));

// These hand-calculated totals use weeks 1 and 4 for A, weeks 2 and 3 for B.
// A's differences are 9 - 7 and 10 - 4. B's are 7 - 5 and 2 - 11.
const expected = {
  status: 'review context before interpreting',
  A: {
    featured: {minutes: 19, views: 8, minutesPerView: 19 / 8},
    unfeatured: {minutes: 11, views: 4, minutesPerView: 11 / 4},
    minutesDifference: 8, pairedDifferences: [2, 6], positiveBothPairsWithViews: true,
  },
  B: {
    featured: {minutes: 9, views: 12, minutesPerView: 9 / 12},
    unfeatured: {minutes: 16, views: 6, minutesPerView: 16 / 6},
    minutesDifference: -7, pairedDifferences: [2, -9], positiveBothPairsWithViews: false,
  },
};

test('All 40,320 row orders give the same hand-calculated comparison', () => {
  const rows = filled.slice();
  let checked = 0;
  function visit(start) {
    if (start === rows.length) {
      assert.deepEqual(report(rows), expected);
      checked++;
      return;
    }
    for (let i = start; i < rows.length; i++) {
      [rows[i], rows[start]] = [rows[start], rows[i]];
      visit(start + 1);
      [rows[i], rows[start]] = [rows[start], rows[i]];
    }
  }
  visit(0);
  assert.equal(checked, 40320);
});

test('Every nonempty subset of missing observations returns exactly its source IDs', () => {
  for (let mask = 1; mask < 256; mask++) {
    const rows = filled.map((line, i) => mask & (1 << i) ? blank[i] : line);
    const check = ids.filter((id, i) => mask & (1 << i));
    assert.deepEqual(report(rows), {status: 'incomplete', check});
  }
});
