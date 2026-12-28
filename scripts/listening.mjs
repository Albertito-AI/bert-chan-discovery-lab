import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function analyse(csv){
 const [header,...lines]=csv.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
 if(header!=='week,start_pt,end_pt,playlist,featured,views,minutes,verified,extracted_on,source_ref,notes'||lines.length!==8)throw Error('Use the eight rows of protocol/weekly.csv. No embedded commas.');
 const date=day=>new Date(Date.UTC(2026,11,29+day)).toISOString().slice(0,10);
 const data={A:[],B:[]},missing=[];
 for(const line of lines){
  const fields=line.split(','),[w,start,end,p,f,v,m,ok,stamp,source]=fields,i=Number(w)-1;
  if(fields.length!==11||!['A','B'].includes(p)||!/^[1-4]$/.test(w)||start!==date(i*7)||end!==date(i*7+6)||f!==('ABBA'[i]===p?'yes':'no')||data[p][i])throw Error('Invalid week, treatment or duplicate row');
  if(!/^\d+$/.test(v)||!Number.isSafeInteger(+v)||!/^\d+(\.\d+)?$/.test(m)||!Number.isFinite(+m)||(+v===0&&+m>0)||ok!=='yes'||!source.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(stamp)||!Number.isFinite(Date.parse(stamp))||stamp<date(i*7+10))missing.push(p+w);
  data[p][i]={v:+v,m:+m};
 }
 if(missing.length)return {status:'incomplete',check:missing};
 const summary=(r,s)=>({minutes:r.m+s.m,views:r.v+s.v,minutesPerView:r.v+s.v?(r.m+s.m)/(r.v+s.v):null});
 const report={status:'review context before interpreting'};
 for(const p of ['A','B']){
  const q=data[p], [a,b,c,d]=p==='A'?q:[q[1],q[0],q[3],q[2]];
  const featured=summary(a,d),unfeatured=summary(b,c),near=[a.m-b.m,d.m-c.m];
  report[p]={featured,unfeatured,minutesDifference:featured.minutes-unfeatured.minutes,pairedDifferences:near,positiveBothPairsWithViews:near.every(x=>x>0)&&q.every(x=>x.v>0)};
 }
 return report;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(analyse(readFileSync(process.argv[2]??new URL('../protocol/weekly.csv',import.meta.url),'utf8')),null,2));
