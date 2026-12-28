// Public metadata only. No audio, playback, artificial search queries or analytics access.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const site='https://alberttansinhon.com/listen-and-learn/playlists/';
const agent='https://albert-agent-network.travelingbert.chatgpt.site/provenance.json';
async function read(url){
 const result=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000),headers:{'User-Agent':'BertChanDiscoveryLab/1.0 (catalogue consistency)'}});
 assert.equal(result.status,200,url);
 return result.text();
}
const [json,html,info]=await Promise.all([site+'songs.json',site,agent].map(read));
const sel=JSON.parse(info).music_selection,c=JSON.parse(json);
assert.equal(sel.url,site+'songs.json');
assert.equal(c.artist.channel_id,'UC4TOK2rX0iM6xNZhQ82WfTQ');
assert.equal(sel.sha256,createHash('sha256').update(json).digest('hex'));
assert.equal(sel.playlists,c.playlists.length);
assert.equal(sel.playlists,c.playlist_count);
assert.equal(sel.tracks,c.track_count);
const ids=new Set(), lists=new Set();
for(const list of c.playlists){
 assert.ok(!lists.has(list.playlist_id));lists.add(list.playlist_id);
 assert.ok(html.includes(list.url));
 for(const [i,t] of list.tracks.entries()){
  assert.equal(t.position,i+1);assert.ok(!ids.has(t.video_id));ids.add(t.video_id);
  assert.equal(t.listen_url,'https://www.youtube.com/watch?v='+t.video_id+'&list='+list.playlist_id+'&index='+t.position);
  assert.ok(html.includes(t.listen_url.replaceAll('&','&amp;')));
 }
}
assert.equal(ids.size,c.track_count);
console.log('Matched public catalogue, guide links and agent metadata',ids.size,'tracks in',lists.size,'playlists',sel.sha256);

// Verify a reader can get the paper released with this repository. No person-level data.
import {readFileSync} from 'node:fs';
const study='https://alberttansinhon.com/listen-and-learn/study/';
const landing=await read(study);
assert.ok(landing.includes('From a Question to a Second Song'));
assert.ok(landing.includes('href="second-song.pdf"'));
assert.ok(landing.includes('github.com/Albertito-AI/bert-chan-discovery-lab'));
assert.ok(html.includes('study/'));
const response=await fetch(study+'second-song.pdf',{redirect:'error',signal:AbortSignal.timeout(20000)});
assert.equal(response.status,200);
const pdf=Buffer.from(await response.arrayBuffer()), expected=readFileSync(new URL('../paper/second-song.pdf',import.meta.url));
assert.ok(pdf.equals(expected),'Public white paper differs from the research release');
console.log('Study landing page, links and exact PDF verified',pdf.length,'bytes',createHash('sha256').update(pdf).digest('hex'));

import {checkFeature,close} from './feature-audit.mjs';
const now=Date.now();
if(now<close)console.log('BC01',checkFeature(html,c,await read(site+'feature.js'),now));
