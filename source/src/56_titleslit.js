/* ---- 56 표지 「틈」: 회색 종이에 수칙서 39가 흐리게 세로로. 가운데 금을 문지르면 틈이 벌어져 「우리집」이 드러나고 루트 버튼이 올라온다.
   다 열린 틈은 좌우로 끌어 다른 줄을 볼 수 있다. 틈 속 문장은 본 엔딩에 따라 한 줄씩 달라진다(흐린 문장은 그대로).
   한 번 연 뒤로는 켤 때마다 저절로 벌어진다. 탭·Enter로도 조금씩 열린다. */
const SLIT_K='urijip-slit';
const SLIT_COLS=[{b:'아이가 이곳을',s:{child:()=>`<em>${esc(KN())}</em>${KB()?'이가':'가'} 이곳을`}},{b:'「우리집」이라고'},{b:'부르더라도',s:{parent:'부르게 <em>되면</em>'}},{b:'고쳐 주지 마십시오',s:{police:'고쳐 주지 <em>못했습니다</em>'}}];
document.head.insertAdjacentHTML('beforeend',`<style>
#title .art{background:#8f8c92!important;padding:0!important;display:block!important;touch-action:none;cursor:grab;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#title .art>.nz,#title .art>.sx,#title .art>.slit,#title .art>.seam,#title .art>.shint,#title .art>.scap{position:absolute!important}#title .art>.nz{z-index:0!important}#title .art>.sx{z-index:1!important}#title .art>.slit{z-index:2!important}#title .art>.seam{z-index:2!important}
#title .art::after{z-index:3;pointer-events:none}
#title .art .nz{position:absolute;inset:0;width:100%;height:100%;opacity:.55;mix-blend-mode:multiply;pointer-events:none}
#title .art .sx{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;padding-bottom:40px;pointer-events:none}
#title .art .sv{writing-mode:vertical-rl;font:700 31px/1.6 "Noto Serif KR","Nanum Myeongjo",serif;letter-spacing:.2em;color:#3a3742;height:min(430px,64vh);text-align:center}
#title .art .sv em{font-style:normal;color:#7a1f25}
#title .art .sbl .sv{filter:blur(3.2px);opacity:.75}
#title .art .slit{position:absolute;inset:0;pointer-events:none;clip-path:polygon(0 0,0 0,0 0)}
#title .art .slit .pg{position:absolute;inset:0;background:#f6f2ea}
#title .art .slit .sv{color:#1b1a1f}
#title .art .slit .ed{position:absolute;inset:0;box-shadow:inset 0 0 18px #0007}
#title .art .seam{position:absolute;width:1px;background:linear-gradient(#f6f2ea00,#f6f2eacc 30%,#f6f2eacc 70%,#f6f2ea00);pointer-events:none;transition:opacity .6s}
#title .art .shint{position:absolute;left:0;right:0;bottom:92px;text-align:center;font:12px "Noto Serif KR",serif;color:#2b2830aa;letter-spacing:.2em;transition:opacity .6s;pointer-events:none;z-index:4}
#title .art .scap{position:absolute;left:0;right:0;bottom:62px;margin:0;text-align:center;font:12px/1 "Noto Serif KR",serif;letter-spacing:.3em;color:#3a374299;filter:blur(.6px);z-index:4;cursor:default}
#title #th1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#title .routes{transition:opacity .9s,transform .9s;z-index:5!important}
#title .routes.shut{opacity:0;transform:translateY(16px);pointer-events:none}
</style>`);
{const art=document.querySelector('#title .art'),h1=$('th1');
 art.insertAdjacentHTML('afterbegin',`<svg class="nz" aria-hidden="true"><filter id="snz"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#snz)"/></svg>
 <div class="sx sbl" aria-hidden="true"></div><div class="slit" aria-hidden="true"><div class="pg"></div><div class="sx ssh"></div><div class="ed"></div></div><div class="seam"></div>
 <div class="shint" aria-hidden="true">손끝으로 금을 따라 문질러 보세요</div><p class="scap" aria-hidden="true">수칙서 39</p>`);
 art.tabIndex=0;art.setAttribute('role','button');art.setAttribute('aria-label','표지의 금. 문지르거나 눌러서 연다');
 const routes=document.querySelector('#title .routes'),sbl=art.querySelector('.sbl'),ssh=art.querySelector('.ssh'),slit=art.querySelector('.slit'),seam=art.querySelector('.seam'),hint=art.querySelector('.shint');
 art.querySelector('.scap').onclick=e=>{e.stopPropagation();h1.click()};   // 시험용 메뉴: 예전처럼 제목 자리(여기선 「수칙서 39」)를 일곱 번
 let open=0,acc=0,cx=null,colX=[],cy=0,H=0,anim=0;
 const seen=()=>{const e=store.get(END_K,{});return{child:!!(e.child&&e.child.length),parent:!!(e.parent&&e.parent.length),police:!!(e.police&&e.police.length)}};
 function draw(){const s=seen();sbl.innerHTML=`<div class="sv">${SLIT_COLS.map(c=>`<span>${c.b}</span>`).join('<br>')}</div>`;
  ssh.innerHTML=`<div class="sv">${SLIT_COLS.map((c,i)=>{let t=c.b;if(c.s)for(const r in c.s)if(s[r])t=typeof c.s[r]==='function'?c.s[r]():c.s[r];return`<span data-i="${i}">${t}</span>`}).join('<br>')}</div>`;cx=null;place()}
 function measure(){const A=art.getBoundingClientRect();if(!A.width)return false;colX=[...ssh.querySelectorAll('span')].map(s=>{const r=s.getBoundingClientRect();return(r.left+r.right)/2-A.left});
  const k=ssh.querySelector('span[data-i="1"]').getBoundingClientRect();cy=(k.top+k.bottom)/2-A.top;H=k.height;if(cx===null)cx=colX[1];return true}
 function place(){if(!measure())return;const A=art.getBoundingClientRect(),w=38*open,h=H*.62+H*.5*open,P=(x,y)=>`${(x/A.width*100).toFixed(2)}% ${(y/A.height*100).toFixed(2)}%`;
  slit.style.clipPath=open<=0?'polygon(0 0,0 0,0 0)':`polygon(${P(cx+3,cy-h)},${P(cx+w*.62,cy-h*.05)},${P(cx-2,cy+h*.95)},${P(cx-w*.58,cy+h*.08)})`;
  seam.style.left=cx+'px';seam.style.top=(cy-H*.75)+'px';seam.style.height=(H*1.5)+'px';seam.style.opacity=open>=1?0:1}
 function done(quiet){hint.style.opacity=0;routes.classList.remove('shut');if(!store.get(SLIT_K,0))store.set(SLIT_K,1);
  if(!quiet)try{acInit();if(AC&&OPT.snd)for(const[m,v]of[[1,.13],[2.76,.05],[5.4,.025]])tone(AC.currentTime,1046*m,{v,dec:1.8/m+.2})}catch(e){}}
 function add(d){if(open>=1)return;acc+=d;open=Math.min(1,acc/520);place();if(open>=1)done()}
 let drag=null;
 art.addEventListener('pointerdown',e=>{if(e.target.closest('.scap'))return;try{art.setPointerCapture(e.pointerId)}catch(_){}drag={x:e.clientX,cx}});
 art.addEventListener('pointermove',e=>{if(!drag)return;if(open<1)return add(Math.hypot(e.movementX||0,e.movementY||0));
  if(!colX.length)return;cx=Math.max(colX[colX.length-1]-10,Math.min(colX[0]+10,drag.cx+(e.clientX-drag.x)));place()});
 const up=()=>{if(!drag)return;drag=null;if(open<1||!colX.length)return;let best=colX[0];for(const x of colX)if(Math.abs(x-cx)<Math.abs(best-cx))best=x;
  const s=cx,t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/220);cx=s+(best-s)*(1-(1-k)**3);place();if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)};
 art.addEventListener('pointerup',up);art.addEventListener('pointercancel',up);
 art.addEventListener('click',e=>{if(!e.target.closest('.scap'))add(110)});
 art.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();add(130)}});
 addEventListener('resize',()=>{cx=null;place()});
 // 한 번 연 사람: 켤 때마다 0.9초에 걸쳐 저절로 벌어진다. 처음인 사람: 닫힌 채로
 function auto(){if(open>=1){place();return}const t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/900);open=1-(1-k)**2;acc=open*520;place();if(k<1)anim=requestAnimationFrame(go);else done(true)};cancelAnimationFrame(anim);anim=requestAnimationFrame(go)}
 function refresh(){draw();if(store.get(SLIT_K,0)){hint.style.opacity=0;routes.classList.remove('shut');auto()}else if(open<1){routes.classList.add('shut');hint.style.opacity=1}}
 const tr=titleRefresh;titleRefresh=function(){tr();try{refresh()}catch(e){}};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{cx=null;place()});
 refresh();
 if(typeof __X!=='undefined')__X.slit={get open(){return open},add,seen,cols:()=>[...ssh.querySelectorAll('span')].map(s=>s.textContent)}}
