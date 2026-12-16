'use strict';
// A soft, low synth blip on button presses, and a two-part "lock" when something snaps into place:
// switches, list choices, segmented options, and sliders when you let go. Sliders tick softly at each step of 10.
// It uses its own tiny audio context so it never touches the piano's volume or compressor.
// Clicks stay quiet while the piano is sounding, so on iPhone they follow the silent switch.
(function(){
 let ac=null;
 // Buttons that play a piano note already give their own feedback.
 const pianoButtons=['play','low','high'];
 function tick(){
  if(!ac){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ac=new AC()}
  if(ac.state==='suspended')ac.resume();
  const t=ac.currentTime+.003;
  const low=ac.createOscillator(),high=ac.createOscillator(),highGain=ac.createGain();
  low.type='triangle';low.frequency.setValueAtTime(260,t);low.frequency.exponentialRampToValueAtTime(180,t+.07);
  high.type='sine';high.frequency.setValueAtTime(520,t);high.frequency.exponentialRampToValueAtTime(360,t+.05);
  highGain.gain.value=.3;
  const soft=ac.createBiquadFilter();soft.type='lowpass';soft.frequency.value=900;soft.Q.value=.5;
  const gain=ac.createGain();
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.16,t+.004);gain.gain.exponentialRampToValueAtTime(.0001,t+.09);
  low.connect(soft);high.connect(highGain);highGain.connect(soft);soft.connect(gain);gain.connect(ac.destination);
  low.start(t);high.start(t);low.stop(t+.1);high.stop(t+.1);
  low.onended=()=>{for(const n of [low,high,highGain,soft,gain])n.disconnect()};
 }
 function ready(){
  if(!ac){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ac=new AC()}
  if(ac.state==='suspended')ac.resume();
  return ac;
 }
 // A latch: a bright, very short snap, then a low thunk as it seats.
 function lock(){
  if(!ready())return;
  const t=ac.currentTime+.003,out=ac.createGain();out.gain.value=.9;out.connect(ac.destination);
  const snap=ac.createOscillator(),snapGain=ac.createGain(),snapTone=ac.createBiquadFilter();
  snap.type='square';snap.frequency.setValueAtTime(1500,t);snap.frequency.exponentialRampToValueAtTime(900,t+.012);
  snapTone.type='lowpass';snapTone.frequency.value=2600;
  snapGain.gain.setValueAtTime(0,t);snapGain.gain.linearRampToValueAtTime(.06,t+.002);snapGain.gain.exponentialRampToValueAtTime(.0001,t+.018);
  snap.connect(snapTone);snapTone.connect(snapGain);snapGain.connect(out);
  const thunk=ac.createOscillator(),thunkGain=ac.createGain(),u=t+.022;
  thunk.type='sine';thunk.frequency.setValueAtTime(170,u);thunk.frequency.exponentialRampToValueAtTime(95,u+.06);
  thunkGain.gain.setValueAtTime(0,u);thunkGain.gain.linearRampToValueAtTime(.22,u+.004);thunkGain.gain.exponentialRampToValueAtTime(.0001,u+.08);
  thunk.connect(thunkGain);thunkGain.connect(out);
  snap.start(t);snap.stop(t+.03);thunk.start(u);thunk.stop(u+.1);
  thunk.onended=()=>{for(const n of [snap,snapGain,snapTone,thunk,thunkGain,out])n.disconnect()};
 }
 // A detent: one tiny tick as a slider passes each step.
 function detent(){
  if(!ready())return;
  const t=ac.currentTime+.002,o=ac.createOscillator(),g=ac.createGain();
  o.type='triangle';o.frequency.setValueAtTime(1100,t);o.frequency.exponentialRampToValueAtTime(700,t+.012);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.001);g.gain.exponentialRampToValueAtTime(.0001,t+.02);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.03);o.onended=()=>{o.disconnect();g.disconnect()};
 }
 const quiet=()=>typeof Sound!=='undefined'&&Sound.active;
 const locks='.mode-switch,.exercise-item,.seg button,#hold,#metronome,.option-row';
 document.addEventListener('click',ev=>{
  const el=ev.target.closest('button,summary');
  if(!el||el.disabled||el.classList.contains('key')||pianoButtons.includes(el.id))return;
  if(quiet())return;
  if(el.matches(locks))lock();else tick();
 },true);
 // Sliders: a detent every 10 steps while moving, and a lock when let go.
 const last=new WeakMap();
 document.addEventListener('input',ev=>{
  const el=ev.target;if(!(el instanceof HTMLInputElement)||el.type!=='range')return;
  const step=Math.floor(Number(el.value)/10),prev=last.get(el);last.set(el,step);
  if(prev!==undefined&&prev!==step&&!quiet())detent();
 },true);
 document.addEventListener('change',ev=>{
  const el=ev.target;if(!(el instanceof HTMLInputElement)||el.type!=='range')return;
  last.delete(el);
  if(!quiet())lock();
 },true);
 globalThis.UISound={tick,lock,detent};
})();
