'use strict';
// Opening animation only. Piano samples load when the user starts playback.
(() => {
 const main=document.querySelector('main'),splash=document.getElementById('splash');
 let dismissed=false;
 function reveal(){
  if(dismissed)return;dismissed=true;
  document.body.classList.remove('booting');
  main.inert=false;splash.classList.add('leaving');
  setTimeout(()=>{splash.hidden=true},500);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(reveal,reduced?0:850);
 splash.addEventListener('pointerdown',reveal);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')reveal()});
 window.addEventListener('pageshow',e=>{if(e.persisted)reveal()});
 document.getElementById('general-warmups').onclick=()=>{
  document.getElementById('landing').hidden=true;
  document.getElementById('home').hidden=false;
  slideIn('forward');document.getElementById('warmups-title').focus({preventScroll:true});window.scrollTo(0,0);
 };
 document.getElementById('home-back').onclick=()=>{
  document.getElementById('home').hidden=true;
  document.getElementById('landing').hidden=false;
  slideIn('back');document.getElementById('general-warmups').focus({preventScroll:true});window.scrollTo(0,0);
 };
})();

// Training uses the same player, with a brief instruction for each exercise.
document.querySelectorAll('[data-training]').forEach(button=>{
 button.onclick=()=>{
  selectBank(button.dataset.training);
 };
});

// Links such as index.html#chest or #agility open one section or warmup bank directly (used by the Home Screen widget).
(() => {
 const targets={warmups:'general-warmups',chest:'training-chest',mix:'training-mix',head:'training-head',belt:'training-belt',breath:'training-breath'};
 function open(){
  const name=location.hash.slice(1),bank=document.querySelector('#home [data-bank="'+CSS.escape(name)+'"]'),id=targets[name]||(bank&&'general-warmups');if(!id)return;
  const splash=document.getElementById('splash');
  document.body.classList.remove('booting');document.querySelector('main').inert=false;splash.hidden=true;
  for(const s of ['home','practice'])document.getElementById(s).hidden=true;
  document.getElementById('landing').hidden=false;
  document.getElementById(id).click();
  if(bank&&!targets[name])bank.click();
  history.replaceState(null,'',location.pathname+location.search);
 }
 open();
})();
