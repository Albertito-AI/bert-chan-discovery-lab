// Compare public bytes to a checked-in copy. Do not execute remote code.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import feature from '../protocol/feature.cjs';
const archived=readFileSync(new URL('../protocol/feature.cjs',import.meta.url),'utf8');
const frozen=JSON.parse(readFileSync(new URL('../data/songs.json',import.meta.url),'utf8'));
const slugs=['dance','missing-you'];
export const close=Date.parse('2027-01-26T08:00:00Z');
export function checkFeature(html,catalogue,script,now){
 if(now>=close)return 'BC01 closed';
 assert.equal(script,archived,'The published rotation script changed');
 assert.ok(html.includes('src="./feature.js"'),'Rotation no longer linked');
 const starts=[];
 for(const slug of slugs){
   const get=c=>c.playlists.find(p=>p.slug===slug);
   const a=get(frozen), b=get(catalogue);
   assert.ok(b,slug+' missing');assert.equal(a.playlist_id,b.playlist_id);
   const seq=p=>p.tracks.map(t=>[t.video_id,t.position,t.title,t.listen_url]);
   assert.deepEqual(seq(b),seq(a),slug+' sequence changed');
   const section=html.split('id="'+slug+'"')[1]?.split('</ol>')[0];
   assert.ok(section?.includes('<ol>'),slug+' list missing');
   const links=Array.from(section.matchAll(/<li><a href="([^"]+)"/g),m=>m[1].replaceAll('&amp;','&'));
   assert.deepEqual(links,a.tracks.map(t=>t.listen_url),slug+' rendered order changed');
   starts.push(links[0]);
 }
 assert.equal(html.match(/id="main-song"[^>]+href="([^"]+)"/)?.[1]?.replaceAll('&amp;','&'),starts[0],'Fallback differs');
 const dates=['2026-12-29','2027-01-05','2027-01-12','2027-01-19'];
 for(const [i,date] of dates.entries())assert.equal(feature(Date.parse(date+'T08:00:00Z')),'ABBA'[i]);
 assert.equal(feature(close),null);
 const choice=feature(now);
 return {at:new Date(now).toISOString(),expected:choice??'before trial',link:starts[choice==='B'?1:0],scope:'public bytes and scheduled choice only'};
}
