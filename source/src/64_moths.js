/* ---- 64 놀이방 벽의 레이스 나비 (아이·경찰). 수녀가 뜬 나비가 핀으로 꽂혀 있다. 핀 길이가 달라서 촛불을 옮기면 그림자가 저마다 다르게 움직인다.
   벽지에는 오래된 그림자 자국(흐린 윤곽)이 있다. 그림자를 전부 자국에 맞추면 그림자들이 이어져 글자가 된다.
   나비는 다섯인데 그림자와 자국은 여섯: 하나는 벽에 없는 나비의 그림자다.
   아이: 「집에 가」(홀림 −12, 그림일기 한 줄) / 경찰: ⟦I⟧의 이름(문태석 일지 확인 표시 하나 더) / 부모: 볼 수만 있다 */
const MOTH={
 child:{B:[[82,72,.7],[146,60,.45],[214,74,.8],[116,118,.55],[192,120,.95],[160,92,.62]],L:[182,150],start:[40,40],word:()=>'집에 가'},
 police:{B:[[96,96,.8],[140,110,.5],[196,92,.65],[220,128,.9],[112,140,.6],[166,120,.75]],L:[150,182],start:[262,40],word:()=>NM('⟦I⟧')}};
const MTOL=7,MGHOST=5;   // B의 6번째(인덱스 5)는 벽에 없는 나비
const MWING='M0 0C-4-9-14-10-13-2C-12 4-4 4 0 1C4 4 12 4 13-2C14-10 4-9 0 0ZM0 1C-3 6-8 11-4 12C-1 12 0 7 0 3C0 7 1 12 4 12C8 11 3 6 0 1Z';
const mCfg=()=>CH()?MOTH.child:POL()?MOTH.police:null;
const mShadow=(b,L)=>[b[0]+(b[0]-L[0])*b[2],b[1]+(b[1]-L[1])*b[2]];
const mDone=()=>CH()?!!S.seen.mothK:!!S.seen.mothP;
MAPS.u1.objs.push({id:'moths',x:3,y:16,n:'벽의 나비'});
OBJ.moths=()=>CH()?(S.seen.mothK?'놀이방 벽의 레이스 나비. 다섯 마리. 그림자는 여섯 개였다.':'놀이방 벽에 레이스 나비가 핀으로 꽂혀 있다. 수녀님이 뜬 거다. 옆에 촛대가 하나.')
 :POL()?(S.seen.mothP?'놀이방 벽의 레이스 나비. 핀이 저마다 길이가 다르다.':'놀이방 벽에 레이스 나비 다섯 마리가 핀으로 꽂혀 있다. 벽지에 나비 모양으로 바랜 자국이 여섯 개. 바닥에 촛대.')
 :'놀이방 벽에 레이스 나비가 핀으로 꽂혀 있다. 하나하나 손으로 뜬 것이다. 벽지에 나비 모양으로 바랜 자국이 있다.';
function mothSvg(){const c=mCfg(),z=PZD();const L=z.mL||(z.mL=[...c.start]);const T=c.B.map(b=>mShadow(b,c.L)),done=mDone();
 const wing=(x,y,cls,extra='')=>`<path class="${cls}" d="${MWING}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" ${extra}/>`;
 return`<svg id="mthS" viewBox="0 0 300 200" style="width:100%;display:block;touch-action:none;border-radius:6px;background:#e9dcc3" aria-label="놀이방 벽. 촛불을 끌어 옮긴다">
 <defs><pattern id="mwp" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M12 2c3 4 3 8 0 10c-3-2-3-6 0-10z" fill="#d9c8a8"/><circle cx="0" cy="18" r="1.2" fill="#d4c2a0"/></pattern>
 <radialGradient id="mgl"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
 <filter id="mbl"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
 <rect width="300" height="200" fill="url(#mwp)"/>
 <g>${T.map(([x,y])=>wing(x,y,'mt','fill="none" stroke="#7a6a5a" stroke-opacity=".45" stroke-dasharray="2 2"')).join('')}</g>
 <g id="mthSh">${c.B.map(b=>{const[x,y]=mShadow(b,L);return wing(x,y,'ms','fill="#1c1418" fill-opacity=".5" filter="url(#mbl)"')}).join('')}</g>
 <g>${c.B.map((b,i)=>i===MGHOST?'':wing(b[0],b[1],'mb','fill="#fbf6ea" stroke="#b9a27c" stroke-width=".7"')+`<circle cx="${b[0]}" cy="${b[1]+1}" r="1" fill="#6b4f2a"/>`).join('')}</g>
 ${done?`<text x="150" y="${(T.reduce((s,t)=>s+t[1],0)/T.length+6).toFixed(0)}" text-anchor="middle" font-family="Noto Serif KR,serif" font-size="30" font-weight="700" fill="#1c1418" fill-opacity=".62" filter="url(#mbl)" letter-spacing="6">${esc(c.word())}</text>`:''}
 <g id="mthL" transform="translate(${L[0]} ${L[1]})"><circle r="46" fill="url(#mgl)"/><rect x="-3" y="2" width="6" height="12" rx="1.5" fill="#efe6d2" stroke="#8a6a3c" stroke-width=".8"/><path d="M0-7C3-3 3 0 0 2C-3 0-3-3 0-7Z" fill="#f2a63a"/><circle r="14" fill="transparent" stroke="#f2a63a" stroke-opacity=".0"/></g></svg>`}
const M64={ui:()=>{setTimeout(mothBind,0);return`<p class="pzr">${mDone()?'그림자가 자국에 다 들어갔다.':'촛대를 손끝으로 끌어 옮긴다. 핀이 긴 나비일수록 그림자가 크게 움직인다.'}</p>${mothSvg()}
 <div class="pzrow">${btn('mm','-1,0','◀')}${btn('mm','0,-1','▲')}${btn('mm','0,1','▼')}${btn('mm','1,0','▶')}</div><button data-a="mok" data-v="0" hidden></button>`},
 act:(a,v)=>{const z=PZD(),c=mCfg();z.mL=z.mL||[...c.start];if(a==='mm'){const[dx,dy]=String(v).split(',').map(Number);z.mL=[Math.max(10,Math.min(290,z.mL[0]+dx*4)),Math.max(10,Math.min(190,z.mL[1]+dy*4))];if(!mAligned(z.mL))return;a='mok'}
  if(a!=='mok'||mDone()||!mAligned(z.mL))return;
  if(CH()){S.seen.mothK=1;kdAdd('moth');KH(-12);return'그림자 여섯 개가 자국에 하나씩 들어가자, 날개 끝끼리 이어져 글자가 됐다. 집에 가. 벽에 나비는 다섯 마리뿐이다.'}
  S.seen.mothP=1;try{jvCheck()}catch(e){}return NM('그림자 여섯 개가 자국에 맞물리자 날개 끝끼리 이어져 글자가 됐다. ⟦I⟧. 벽에 꽂힌 나비는 다섯이다. 하나는 그림자만 있다.')}};
PZ.moths={ui:()=>mCfg()?M64.ui():'',act:(a,v)=>mCfg()?M64.act(a,v):undefined};
function mAligned(L){const c=mCfg();return c.B.every((b,i)=>{const s=mShadow(b,L),t=mShadow(b,c.L);return Math.hypot(s[0]-t[0],s[1]-t[1])<MTOL})}
function mothBind(){const sv=$('mthS');if(!sv||sv.dataset.b)return;sv.dataset.b=1;const c=mCfg();if(!c)return;let dr=false;
 const pt=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*200]};
 const upd=L=>{$('mthL').setAttribute('transform',`translate(${L[0].toFixed(1)} ${L[1].toFixed(1)})`);
  [...$('mthSh').children].forEach((p,i)=>{const[x,y]=mShadow(c.B[i],L);p.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)})};
 sv.addEventListener('pointerdown',e=>{if(mDone())return;dr=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}const z=PZD();z.mL=pt(e);upd(z.mL)});
 sv.addEventListener('pointermove',e=>{if(!dr)return;const z=PZD(),p=pt(e);z.mL=[Math.max(10,Math.min(290,p[0])),Math.max(10,Math.min(190,p[1]))];upd(z.mL)});
 const end=()=>{if(!dr)return;dr=false;if(mAligned(PZD().mL)){const b=document.querySelector('#cpz [data-a="mok"]');b&&b.click()}};
 sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end)}
// 아이 그림일기 한 줄, 경찰 일지 확인 표시
KD.push({id:'moth',cv:1,av:3,t:'놀이방 나비 그림자가 글자가 됐다. 집에 가. 나비는 다섯 마리인데 그림자는 여섯 개다.'});
JV.push(['j11',()=>F('mothP'),'(내 글씨) 확인. 놀이방 벽 나비. 그림자가 하나 더 많다.']);
if(typeof __X!=='undefined')__X.moth={MOTH,mAligned,mShadow};
