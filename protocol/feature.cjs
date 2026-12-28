// Four complete Pacific reporting weeks. The clock is evaluated once per visit.
function bertFeature(at) {
  const i=Math.floor((at-Date.parse('2026-12-29T00:00:00-08:00'))/604800000);
  return i>=0 && i<4?'ABBA'[i]:null;
}
if(typeof module!=='undefined')module.exports=bertFeature;
if(typeof document!=='undefined'){
 const choice=bertFeature(Date.now()), hero=document.getElementById('main-song');
 if(choice&&hero){
   const id=choice==='A'?'dance':'missing-you';
   const first=document.querySelector('#'+id+' ol li a'), name=first?.querySelector('bdi');
   if(first&&name){
     hero.href=first.href;
     hero.querySelector('bdi').textContent=name.textContent;
     hero.dataset.analyticsId='bc_feature_'+id.replaceAll('-','_');
   }
 }
}
