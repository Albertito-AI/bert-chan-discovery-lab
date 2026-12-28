import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyse} from '../scripts/listening.mjs';
const blank=readFileSync(new URL('../protocol/weekly.csv',import.meta.url),'utf8');
const fake=blank.replace(/(yes|no),{6}/g,(_,f)=>f+','+(f==='yes'?'3,9':'2,4')+',yes,2027-02-05,fixture,');
test('Unobserved weeks stay missing',()=>assert.equal(analyse(blank).check.length,8));
test('Both treatments use the right weeks',()=>{for(const p of ['A','B']){const a=analyse(fake)[p];assert.equal(a.minutesDifference,10);assert.equal(a.featured.minutesPerView,3);assert.deepEqual(a.pairedDifferences,[5,5])}});
test('Invalid evidence cannot yield a finding',()=>{
 assert.throws(()=>analyse(fake.replace('A,yes','A,no')));
 assert.equal(analyse(fake.replace('2027-02-05','2026-12-28')).status,'incomplete');
 const zero=analyse(fake.replaceAll('3,9','0,0'));
 assert.equal(zero.A.featured.minutesPerView,null);assert.equal(zero.A.positiveBothPairsWithViews,false);
});
