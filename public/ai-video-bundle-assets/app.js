const slider=document.querySelector('#monthly');
if(slider){
 const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
 const update=()=>{const m=Number(slider.value), annual=m*12, diff=annual-297;document.querySelector('#monthly-display').textContent=money.format(m);document.querySelector('#annual').textContent=money.format(annual);document.querySelector('#months').textContent=(297/m).toFixed(1)+' months';document.querySelector('#calc-note').textContent=diff>=0?'Illustrative difference in year one: '+money.format(diff)+' before any extra costs.':'The bundle costs '+money.format(-diff)+' more than that annual spend, before any extra costs.';};slider.addEventListener('input',update);update();
}

// Optional Google Tag Manager integration; outbound clicks are not purchases.
document.querySelectorAll('a.affiliate').forEach(link=>{
 link.addEventListener('click',()=>{
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({event:'affiliate_offer_click',product:'ai_video_bundle',cta_label:link.textContent.trim()});
 });
});

// Accessible example tabs. The briefs are original concepts, not vendor results.
const tabs=Array.from(document.querySelectorAll('.brief-tabs [role=tab]'));
function selectBrief(tab,focus=false){
 tabs.forEach(t=>{
  const active=t===tab;
  t.setAttribute('aria-selected',String(active));
  t.tabIndex=active?0:-1;
  document.getElementById(t.getAttribute('aria-controls')).hidden=!active;
 });
 if(focus)tab.focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectBrief(tab));
 tab.addEventListener('keydown',e=>{
  let next;
  if(e.key==='ArrowRight')next=(i+1)%tabs.length;
  if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;
  if(e.key==='Home')next=0;
  if(e.key==='End')next=tabs.length-1;
  if(next!==undefined){e.preventDefault();selectBrief(tabs[next],true);}
 });
});
document.querySelectorAll('.copy-brief').forEach(button=>{
 button.addEventListener('click',async()=>{
  const card=button.closest('.script-card');
  const status=card.querySelector('.copy-status');
  try{
   await navigator.clipboard.writeText(card.querySelector('.script-body').textContent.trim());
   status.textContent='Brief copied.';
  }catch{
   status.textContent='Select the brief text to copy it manually.';
  }
 });
});

// Avoid simultaneous sample playback and distinguish demo interaction from purchases.
const demos=Array.from(document.querySelectorAll('.demo-video'));
demos.forEach(video=>video.addEventListener('play',()=>{
 demos.forEach(other=>{if(other!==video && !other.paused)other.pause();});
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push({event:'demo_video_play',demo:video.dataset.demo});
}));
