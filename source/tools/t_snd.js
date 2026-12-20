// sound layer with a stub AudioContext: nothing throws, the right sounds are asked for
const H0=require('./h');const fs=require('fs');
const calls=[];
class N{constructor(k){this.k=k;this.gain={value:1,setValueAtTime(){},exponentialRampToValueAtTime(){}};this.frequency={value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}};this.Q={value:0};this.pan={value:0}}connect(){}start(){calls.push(this.k)}stop(){}}
const H=H0('/home/user/beta/index.html');const w=H.w;
w.AudioContext=class{constructor(){this.currentTime=0;this.sampleRate=8000;this.destination={};this.state='running'}createGain(){return new N('g')}createBufferSource(){return new N('noise')}createBiquadFilter(){return new N('f')}createOscillator(){return new N('osc')}createStereoPanner(){return new N('p')}createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}resume(){}};
const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
H.d.querySelector('.route[data-route="parent"]').click();const S=H.T.S;
w.dispatchEvent(new w.Event('pointerdown'));
S.map='u1';S.x=5;S.y=12;S.phase=2;H.T.render();let n=calls.length;H.T.step(5,13);ok(calls.length>n,'my step makes a sound');
n=calls.length;H.T.look&&w.eval;S.esc={open:1,t:0,at:99};S.y=4;H.T.render();
setTimeout(()=>{ok(calls.filter(k=>k==='osc').length>0,'frogs during the escape');
 S.esc=null;S.chase={t:0,l0:0};H.T.render();n=calls.length;
 setTimeout(()=>{ok(calls.length>n,'limping during the chase');S.chase=null;
  // music box on the ballet box text
  n=calls.length;H.w.document.getElementById('msg');
  S.map='r2';S.x=18;S.y=1;H.T.render();H.T.look();ok(calls.length>n,'music box from the ballerina box '+H.msg().slice(0,40));
  w.document.getElementById('mS')||0;
  console.log(H.errs);setTimeout(()=>process.exit(0),50)},1000)},1400);
// sound off in options → nothing plays
{const H2=H0('/home/user/beta/index.html',{store:{'urijip-beta-opt':'{"snd":0}'}});const w2=H2.w;
 w2.AudioContext=w.AudioContext;H2.d.querySelector('.route[data-route="parent"]').click();w2.dispatchEvent(new w2.Event('pointerdown'));const S2=H2.T.S;S2.map='u1';S2.x=5;S2.y=12;H2.T.render();
 const n0=calls.length;H2.T.step(5,13);ok(calls.length===n0,'sound off → silent')}
