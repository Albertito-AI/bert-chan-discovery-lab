// One authorised notice for new or materially changed pages. Never scheduled.
import assert from 'node:assert/strict';
const host='alberttansinhon.com', root='https://'+host+'/';
const key='8244236dbe83400f8514827d5ad213e6',keyLocation=root+key+'.txt';
const urlList=['listen-and-learn/study/','listen-and-learn/study/second-song.pdf','listen-and-learn/playlists/'].map(path=>root+path);
const proof=await fetch(keyLocation,{redirect:'error',signal:AbortSignal.timeout(15000)});
assert.equal(proof.status,200);
assert.equal((await proof.text()).trim(),key);
const submit=await fetch('https://api.indexnow.org/indexnow',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host,key,keyLocation,urlList}),signal:AbortSignal.timeout(20000)});
console.log('IndexNow response',submit.status,'for',urlList);
assert.ok([200,202].includes(submit.status));
console.log('Receipt only. No evidence of indexing, ranking or listening.');
