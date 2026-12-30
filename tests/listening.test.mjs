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

test('Extraction dates must be real calendar days after the reporting delay',()=>{
 const first=stamp=>analyse(fake.replace('2027-02-05',stamp));
 for(const day of ['2027-01-07','2027-02-29','2028-02-30','2027-04-31','2027-13-01','2027-01-00','2027-1-08']){
  assert.deepEqual(first(day),{status:'incomplete',check:['A1']},day);
 }
 for(const day of ['2027-01-08','2027-02-28','2028-02-29']){
  assert.deepEqual(first(day),analyse(fake),day);
 }
});

test('A sum beyond the safe view count flags both source rows',()=>{
 const first=views=>analyse(fake.replace('A,yes,3,9,',`A,yes,${views},9,`));
 assert.equal(first(Number.MAX_SAFE_INTEGER-3).A.featured.views,Number.MAX_SAFE_INTEGER);
 assert.deepEqual(first(Number.MAX_SAFE_INTEGER-2),{status:'incomplete',check:['A1','A4']});
 assert.deepEqual(first(Number.MAX_SAFE_INTEGER+1),{status:'incomplete',check:['A1']});
});

test('Two finite minute values must also yield a finite total',()=>{
 const unfeatured=minutes=>analyse(fake.replaceAll('B,no,2,4,',`B,no,2,${minutes},`));
 const large='1'+'0'.repeat(308);
 assert.equal(Number.isFinite(Number(large)),true);
 assert.deepEqual(unfeatured(large),{status:'incomplete',check:['B1','B4']});
 const smaller='1'+'0'.repeat(307);
 assert.equal(unfeatured(smaller).B.unfeatured.minutes,2e307);
});
