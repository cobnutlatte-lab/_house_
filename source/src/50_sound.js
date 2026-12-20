/* ---- 50 sound: everything is synthesized with WebAudio, nothing is loaded.
   Follows OPT.snd. Starts on the first tap or key (browsers keep audio shut until then).
   What plays: my own steps, tiptoe taps and the limping step the HUD already writes about,
   frog croaks that grow louder toward the swamp during the escape, the wall clock / hand bell, and music boxes. */
let AC=null,MG=null,NZ=null,sndTick=null;
const sndOn=()=>!!(AC&&OPT.snd&&S&&!S.dead&&$('play').classList.contains('on'));
function acInit(){if(AC){if(AC.state==='suspended')AC.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{AC=new C()}catch(e){AC=null;return}MG=AC.createGain();MG.gain.value=.55;MG.connect(AC.destination);
 const n=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),c=n.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;NZ=n;
 sndTick=setInterval(ambient,600)}
window.addEventListener('pointerdown',acInit,true);window.addEventListener('keydown',acInit,true);
// small building blocks
function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
function noise(t,{f=1000,q=1,type='bandpass',a=.003,v=.3,dec=.05,pan=0}={}){const s=AC.createBufferSource();s.buffer=NZ;s.loop=true;const b=AC.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;
 const g=AC.createGain();env(g,t,a,v,dec);const p=AC.createStereoPanner?AC.createStereoPanner():null;s.connect(b);b.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(MG)}else g.connect(MG);
 s.start(t,Math.random()*.5);s.stop(t+a+dec+.05)}
function tone(t,f,{type='sine',a=.004,v=.2,dec=.8,pan=0,glide=0}={}){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(glide)o.frequency.exponentialRampToValueAtTime(f*glide,t+a+dec);
 const g=AC.createGain();env(g,t,a,v,dec);const p=AC.createStereoPanner?AC.createStereoPanner():null;o.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(MG)}else g.connect(MG);o.start(t);o.stop(t+a+dec+.05)}
// sounds
const SFX={
 step(){const t=AC.currentTime;noise(t,{f:180,type:'lowpass',v:.07,dec:.06})},
 tiptoe(v=.25,pan=0){const t=AC.currentTime;for(let i=0;i<2;i++)noise(t+i*.19,{f:2600+Math.random()*500,q:6,v,dec:.025,pan})},
 limp(v=.4,pan=0){const t=AC.currentTime;noise(t,{f:140,type:'lowpass',v,dec:.12,pan});noise(t+.16,{f:520,q:1.5,a:.04,v:v*.45,dec:.32,pan})},
 frog(v=.3,pan=0){const t=AC.currentTime,n=2+(Math.random()*2|0);for(let i=0;i<n;i++){const s=t+i*.24+Math.random()*.05;
   const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(150,s);o.frequency.exponentialRampToValueAtTime(95,s+.16);
   const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=34;lg.gain.value=.5;const g=AC.createGain();env(g,s,.01,v,.17);
   const am=AC.createGain();am.gain.value=.5;lfo.connect(lg);lg.connect(am.gain);const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=900;
   const p=AC.createStereoPanner?AC.createStereoPanner():null;o.connect(am);am.connect(b);b.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(MG)}else g.connect(MG);
   o.start(s);lfo.start(s);o.stop(s+.25);lfo.stop(s+.25)}},
 bell(n=1,f=523){const t=AC.currentTime;for(let i=0;i<n;i++){const s=t+i*.9;for(const[m,v]of[[1,.18],[2.76,.08],[5.4,.04],[8.93,.02]])tone(s,f*m,{v,dec:2.4/m+.3})}},
 handbell(){const t=AC.currentTime;for(let i=0;i<6;i++)for(const[m,v]of[[1,.12],[2.4,.06],[4.1,.03]])tone(t+i*.16,1180*m,{v,dec:.5})},
 musicbox(){const t=AC.currentTime,N=[0,4,7,12,11,7,9,4,5,2,0];N.forEach((k,i)=>{const f=1046*Math.pow(2,k/12),s=t+i*.34*(1+i*.015);tone(s,f,{v:.12,dec:1.1});tone(s,f*3,{type:'triangle',v:.02,dec:.4})})},
 latch(){const t=AC.currentTime;noise(t,{f:3200,q:4,v:.2,dec:.03});noise(t+.07,{f:1400,q:3,v:.15,dec:.05})}};
const play=(k,...a)=>{if(!sndOn())return;try{SFX[k](...a)}catch(e){}};
// a line of text can carry a sound
const LAST={};const once=(k,ms)=>{const n=Date.now();if(LAST[k]&&n-LAST[k]<ms)return false;LAST[k]=n;return true};
function cue(t){if(!t||!sndOn())return;t=String(t);
 if(/괘종이 한 번|종이 한 번 울렸/.test(t)&&once('bell',1500))play('bell',1,392);
 else if(/손종을 흔들었다|열두 번째 종소리/.test(t)&&once('hb',1500))play('handbell');
 if(/오르골/.test(t)&&/감았|맞물리자|소리가 난|울린다/.test(t)&&once('mb',4000))play('musicbox');
 if(/자물쇠가 풀렸다|덜컥|뒤판이 문처럼/.test(t)&&once('latch',500))play('latch');
 if(/개구리/.test(t)&&once('frogT',2500))play('frog',.25)}
const say5=say;say=function(t){say5(t);cue(t)};
// steps and what the HUD says is moving in the house
const step5=step;step=function(nx,ny){const x0=S.x,y0=S.y;step5(nx,ny);if(AC&&(S.x!==x0||S.y!==y0)&&once('st',140))play('step')};
function ambient(){if(!sndOn())return;const h=$('snd').textContent||'';
 if(S.esc&&S.map==='u1'){const near=1-Math.min(1,S.y/30);if(once('frogE',S.y<8?1300:2600))play('frog',.08+.32*near,(Math.random()-.5)*.6)}
 else if(/개구리/.test(h)&&once('frogH',3500))play('frog',.12,-.3);
 if(/콕콕/.test(h)&&once('tip',1400))play('tiptoe',.22,.3);
 if(/절뚝/.test(h)&&once('limp',S.chase?900:1700))play('limp',S.chase?.45:.3,-.2)}
