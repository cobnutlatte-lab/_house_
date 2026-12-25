/* ---- 64 놀이방 벽의 레이스 나비 (아이·경찰). 수녀가 뜬 나비가 핀으로 꽂혀 있다. 핀 길이가 달라서 촛불을 옮기면 그림자가 저마다 다르게 움직인다.
   벽의 바랜 자국은 오래 꽂혀 있던 나비 둘레만 빛이 바랜 것. 그림자를 전부 자국에 맞추면 빈 자국 자리의 벽판이 열리고 표본 서랍이 나온다.
   나비는 일곱(쿠션·키 눈금의 일곱 아이)인데 자국은 여덟: 여덟 번째 핀에는 나비가 없고 라벨만 있다.
   아이: 그 라벨에 내 이름과 내일 날짜(홀림 −12, 그림일기 한 줄) / 경찰: ⟦G⟧ · 7월 9일(문태석 일지 확인 표시 하나 더) / 부모: 볼 수만 있다 */
const MOTH={
 child:{B:[[56,47,.38],[121,56,.79],[186,53,.6],[243,58,.46],[60,127,.39],[126,121,.89],[192,120,.82],[250,118,.35]],L:[156,96],start:[28,176]},
 police:{B:[[64,46,.35],[116,55,.59],[187,57,.71],[240,64,.35],[70,118,.48],[122,122,.89],[182,119,.66],[242,110,.38]],L:[142,104],start:[270,180]}};
const MKIDS=[['이서','3월 2일'],['민희','3월 2일'],['선재','4월 11일'],['박영','5월 30일'],['선우','6월 1일'],['주은','6월 20일'],['준','7월 1일']];
function mGhost(){if(CH()){const d=new Date(2000,4,13+((S&&S.days)|0));return[KN(),`${d.getMonth()+1}월 ${d.getDate()}일`]}return[NM('⟦G⟧'),'7월 9일']}
const mLabels=()=>MKIDS.concat([mGhost()]);
const MTOL=6,MGHOST=7;   // B의 8번째(인덱스 7)는 벽에 없는 나비
const MWING='M0 0C-4-9-14-10-13-2C-12 4-4 4 0 1C4 4 12 4 13-2C14-10 4-9 0 0ZM0 1C-3 6-8 11-4 12C-1 12 0 7 0 3C0 7 1 12 4 12C8 11 3 6 0 1Z';
const mCfg=()=>CH()?MOTH.child:POL()?MOTH.police:null;
const mShadow=(b,L)=>[b[0]+(b[0]-L[0])*b[2],b[1]+(b[1]-L[1])*b[2]];
const mDone=()=>CH()?!!S.seen.mothK:!!S.seen.mothP;
MAPS.u1.objs.push({id:'moths',x:3,y:16,nb:1,n:'벽의 나비'});
OBJ.moths=()=>CH()?(S.seen.mothK?'놀이방 벽의 레이스 나비. 열린 벽판 안 표본 서랍 맨 끝 라벨에 '+KN()+'.':'놀이방 벽에 레이스 나비가 핀으로 꽂혀 있다. 수녀님이 뜬 거다. 옆에 촛대가 하나.')
 :POL()?(S.seen.mothP?NM('놀이방 벽의 레이스 나비. 열린 벽판 안 표본 서랍, 빈 칸의 라벨: ⟦G⟧ · 7월 9일.'):'놀이방 벽에 레이스 나비 일곱 마리가 핀으로 꽂혀 있다. 벽지에 나비 모양으로 바랜 자국이 여덟 개. 바닥에 촛대.')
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
 ${done?(()=>{const g=c.B[MGHOST];return`<g transform="translate(${g[0]} ${g[1]})"><rect x="-16" y="-13" width="32" height="26" fill="#2a1e18"/><rect x="-14" y="-11" width="28" height="22" fill="#3b2b22"/><rect x="-13" y="-9" width="26" height="4" fill="#efe4c8"/><rect x="-13" y="-3" width="26" height="4" fill="#efe4c8"/><rect x="-13" y="3" width="26" height="4" fill="#efe4c8" opacity=".85"/><path d="M-16 -13 L-27 -17 L-27 17 L-16 13 Z" fill="#e3d3b2" stroke="#b9a27c" stroke-width=".6"/><circle cx="-16" cy="-9" r=".9" fill="#6b4f2a"/><circle cx="-16" cy="9" r=".9" fill="#6b4f2a"/></g>`})():''}
 <g id="mthL" transform="translate(${L[0]} ${L[1]})"><circle r="46" fill="url(#mgl)"/><rect x="-3" y="2" width="6" height="12" rx="1.5" fill="#efe6d2" stroke="#8a6a3c" stroke-width=".8"/><path d="M0-7C3-3 3 0 0 2C-3 0-3-3 0-7Z" fill="#f2a63a"/><circle r="14" fill="transparent" stroke="#f2a63a" stroke-opacity=".0"/></g></svg>`}
const M64={ui:()=>{setTimeout(mothBind,0);return`<p class="pzr">${mDone()?'나비 없는 자국 자리의 벽판이 열려 있다. 안은 작은 표본 서랍이다.':'촛대를 손끝으로 끌어 옮긴다. 핀이 긴 나비일수록 그림자가 크게 움직인다.'}</p>${mothSvg()}${mDone()?`<div style="margin:8px 0 2px;padding:8px 10px;background:#f6efdc;border:1px solid #d4c4a0;border-radius:4px;font:14px/1.7 Gaegu,cursive;color:#4a3a2a"><div style="font:11px/1.4 system-ui,sans-serif;color:#8a7a6a;letter-spacing:.06em">벽 속 표본 서랍 · 라벨 여덟 장</div>${mLabels().map((l,i)=>`<div${i===MGHOST?' style="color:#7a1f25"':''}>${esc(l[0])} · 채집 ${esc(l[1])}${i===MGHOST?' <small style="color:#8a7a6a">(나비 없음)</small>':''}</div>`).join('')}</div>`:''}
 ${mDone()?'':`<div class="pzrow">${btn('mm','-1,0','◀')}${btn('mm','0,-1','▲')}${btn('mm','0,1','▼')}${btn('mm','1,0','▶')}</div>`}<button data-a="mok" data-v="0" hidden></button>`},
 act:(a,v)=>{const z=PZD(),c=mCfg();z.mL=z.mL||[...c.start];if(a==='mm'){const[dx,dy]=String(v).split(',').map(Number);z.mL=[Math.max(10,Math.min(290,z.mL[0]+dx*4)),Math.max(10,Math.min(190,z.mL[1]+dy*4))];if(!mAligned(z.mL))return;a='mok'}
  if(a!=='mok'||mDone()||!mAligned(z.mL))return;
  if(CH()){S.seen.mothK=1;kdAdd('moth');KH(-12);const g=mGhost();return`그림자가 자국에 하나씩 앉았다. 마지막 하나가 앉자 벽 안쪽에서 딸깍 소리가 났다. 나비가 없는 자국 자리의 벽판이 문처럼 열렸다. 안에 작은 표본 서랍. 라벨이 여덟 장. 이서, 민희, 선재, 박영, 선우, 주은, 준. 맨 끝 라벨은 칸이 비어 있다. ${g[0]}. 채집 ${g[1]}. 내일이다.`}
  S.seen.mothP=1;try{jvCheck()}catch(e){}return NM('그림자가 자국에 하나씩 맞물렸다. 마지막 하나가 맞물리자 벽 안쪽에서 딸깍 소리. 나비 없는 자국 자리의 벽판이 열렸다. 안에 표본 서랍. 라벨 여덟 장. 아이들 이름과 채집한 날. 맨 끝 칸은 비어 있고 라벨만 있다. ⟦G⟧. 채집 7월 9일.')}};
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
KD.push({id:'moth',cv:1,av:3,t:'놀이방 나비 벽에 작은 문이 있다. 안에 이름표가 있었다. 맨 끝에 내 이름이 있었다.'});
JV.push(['jm',()=>F('mothP'),'(내 글씨) 확인. 놀이방 벽 속 표본 서랍. 빈 칸 라벨에 ⟦G⟧, 7월 9일. 채집이라고 적혀 있다.']);
if(typeof __X!=='undefined')__X.moth={MOTH,mAligned,mShadow};

// 나비 벽 확인은 일지의 어느 줄에도 붙지 않는 새 줄로(셋째 날 아침 줄에 잘못 붙던 것)
{const d0=DOCS.journal.lines;DOCS.journal.lines=()=>{const l=d0();const v=S&&S.seen.jv_jm;return v?l.concat([{id:'jm',a:v}]):l}}
