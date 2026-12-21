/* ---- 52 배경음악: audio/*.mp3. 화면·장소·시간대에 맞춰 1.6초에 걸쳐 바꿔 튼다.
   메뉴의 「소리」를 따르고, 첫 탭 뒤에 시작한다(브라우저가 그 전엔 소리를 막는다).
   GitHub Pages처럼 http로 열면 WebAudio 게인으로(아이폰에서도 음량이 먹는다), 파일로 열면 audio.volume으로 조절한다. */
const BGM_V={title:.55,day:.42,play:.42,evening:.45,night:.5,escape:.6,back:.55,upstairs:.55,closed:.6,home1:.5,home2:.5,station1:.5,station2:.5,kidroom:.5,end_good:.6,end_bad:.6};
const BGM_GOOD=new Set(['되찾음','발견','귀가','되찾았지만']);
let bgmCur=null,bgmUnlocked=false;const BGMS={};
function bgmEl(k){if(BGMS[k])return BGMS[k];const a=new Audio();a.src=`audio/${k}.mp3`;a.loop=true;a.preload='auto';const o={a,g:null,v:0};
 if(AC&&location.protocol!=='file:'){try{const s=AC.createMediaElementSource(a);o.g=AC.createGain();o.g.gain.value=0;s.connect(o.g);o.g.connect(AC.destination)}catch(e){o.g=null}}
 if(!o.g)a.volume=0;return BGMS[k]=o}
function bgmSet(o,v){o.v=v;if(o.g)o.g.gain.value=v;else o.a.volume=Math.max(0,Math.min(1,v))}
function bgmWant(){if(!OPT.snd||!bgmUnlocked)return null;
 const ep=document.getElementById('endp');if(ep){const t=(ep.querySelector('.ttl')||{}).textContent||'';return[...BGM_GOOD].some(g=>t.includes(g))?'end_good':'end_bad'}
 if($('title').classList.contains('on'))return'title';
 if(!$('play').classList.contains('on')||!S||S.dead)return bgmCur;
 const v=visit(),r=roomAt(M(),S.x,S.y),rid=r&&r.id;
 if(S.map==='home')return S.route==='child'?'kidroom':v>=2?'home2':'home1';
 if(S.map==='station')return v>=2?'station2':'station1';
 if(S.map==='ch'||rid==='closed'||(S.map==='r2'&&rid==='last'))return'closed';
 if(S.map==='u2'||S.map==='r2')return'upstairs';
 if(S.map==='u1'){if(S.esc)return'escape';if(rid==='back'||rid==='swamp')return'back';
  return S.phase===2?'play':S.phase===4?'evening':S.phase===5?'night':'day'}
 return bgmCur}
function bgmTick(){const w=bgmWant();
 for(const k in BGMS){const o=BGMS[k],tgt=k===w?(BGM_V[k]||.5):0;if(Math.abs(o.v-tgt)<.01){if(!tgt&&!o.a.paused)o.a.pause();continue}
  const nv=o.v+Math.sign(tgt-o.v)*Math.min(Math.abs(tgt-o.v),.07);bgmSet(o,nv)}
 if(w&&w!==bgmCur||w&&BGMS[w]&&BGMS[w].a.paused){const o=bgmEl(w);if(o.a.paused){const p=o.a.play();p&&p.catch&&p.catch(()=>{})}}
 bgmCur=w}
function bgmUnlock(){if(bgmUnlocked)return;bgmUnlocked=true;try{acInit()}catch(e){}setInterval(bgmTick,110)}
window.addEventListener('pointerdown',bgmUnlock,true);window.addEventListener('keydown',bgmUnlock,true);
if(typeof __X!=='undefined')Object.assign(__X,{bgmWant:()=>bgmWant(),bgmUnlock,bgmState:()=>Object.fromEntries(Object.entries(BGMS).map(([k,o])=>[k,[+o.v.toFixed(2),+o.a.currentTime.toFixed(1),o.a.paused]]))});
// 타이틀 맨 아래: 음악·글꼴 출처
const CREDITS=`<h2>음악 · 글꼴</h2>
<p><b>음악</b></p>
<p>「4 Music Box Tracks」 Aureolus_Omicron (OpenGameArt, CC0)</p>
<p>「horror loop」 (OpenGameArt, CC0)</p>
<p>「Ambient Horror Track 01」 CleytonKauffman (OpenGameArt, CC0)</p>
<p>「Ominous Ambiences Music Pack」 중 apparition, do not look back, dim existence, lonesome warmth, peeling paint, unknown depths, dreadful reality, lost and not found, kind reminiscence, the darkness weeps — PPEAK (Preston Peak), CC BY 4.0</p>
<p><b>글꼴</b></p>
<p>Gaegu, Nanum Pen Script, Nanum Gothic Coding, Noto Serif KR (SIL Open Font License 1.1)</p>`;
{const tr=titleRefresh;titleRefresh=function(){tr();if($('crBtn'))return;const b=document.createElement('button');b.id='crBtn';b.textContent='음악 · 글꼴 출처';
 b.style.cssText='margin:10px auto 0;display:block;background:transparent;border:0;color:#9c95a8;font:inherit;font-size:12px;text-decoration:underline';
 const anchor=$('papBtn')||$('tnote');anchor.parentNode.appendChild(b);
 b.onclick=()=>{const el=document.createElement('div');el.id='papL';el.innerHTML=CREDITS.replace(/<p>/g,'<p style="color:#cbbfa9;font-size:13.5px;line-height:1.6;margin:0 0 8px">')+'<button class="it" id="crX">닫기</button>';document.body.appendChild(el);$('crX').onclick=()=>el.remove()}}}
if(typeof __X!=='undefined')Object.defineProperty(__X,'kidv',{get(){return KIDV},set(v){KIDV=v}});
