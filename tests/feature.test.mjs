import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {checkFeature,close} from '../scripts/feature-audit.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=JSON.parse(read('data/songs.json')),code=read('protocol/feature.cjs');
const lists=['dance','missing-you'].map(slug=>c.playlists.find(p=>p.slug===slug));
const html='<script src="./feature.js"></script><a id="main-song" href="'+lists[0].tracks[0].listen_url+'"></a>'+lists.map(p=>'<div id="'+p.slug+'"><ol>'+p.tracks.map(t=>'<li><a href="'+t.listen_url+'"></a></li>').join('')+'</ol></div>').join('');
const start=Date.parse('2026-12-29T08:00:00Z'),week=604800000;
test('Public feature follows the fixed reporting windows and ends',()=>{
 const check=t=>checkFeature(html,c,code,t);
 assert.equal(check(start-1).expected,'before trial');
 for(let j=0;j<4;j++)for(const t of [start+week*j,start+week*(j+1)-1]){
  const item=check(t);assert.equal(item.expected,'ABBA'[j]);
  assert.equal(item.link,lists['ABBA'[j]==='A'?0:1].tracks[0].listen_url);
 }
 assert.equal(check(close),'BC01 closed');
});
test('Missing button, changed ordering and different code trigger review',()=>{
 assert.throws(()=>checkFeature(html.replace('main-song','other'),c,code,start));
 assert.throws(()=>checkFeature(html.replace('<li>',''),c,code,start));
 assert.throws(()=>checkFeature(html,c,code+' ',start));
 const changed=structuredClone(c);
 changed.playlists.find(p=>p.slug==='missing-you').tracks.reverse();
 assert.throws(()=>checkFeature(html,changed,code,start));
});
