/* ---- 97 조작 손질: 방향 버튼을 누르고 있으면 계속 걷는다. 버튼을 손가락 크기로 */
document.head.insertAdjacentHTML('beforeend',`<style>
.pad{grid-template-columns:repeat(3,50px)!important;grid-template-rows:repeat(3,50px)!important;gap:4px!important}
.pad button{font-size:17px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.pad button.held{filter:brightness(.88)}
@media (max-height:700px){.pad{grid-template-columns:repeat(3,44px)!important;grid-template-rows:repeat(3,44px)!important}}
</style>`);
{let tm=null,rp=null,cur=null;const stop=()=>{clearTimeout(tm);clearInterval(rp);tm=rp=null;if(cur)cur.classList.remove('held');cur=null};
 const go=b=>{if(!$('play').classList.contains('on')||document.querySelector('.sheet.on')||$('cdim').classList.contains('on')||(S&&S.dead))return stop();const[dx,dy]=b.dataset.d.split(',').map(Number);tryMove(dx,dy)};
 for(const b of document.querySelectorAll('.pad button')){b.onclick=e=>{if(e.detail===0){clearInterval(walking);go(b)}};
  b.addEventListener('pointerdown',e=>{e.preventDefault();stop();clearInterval(walking);cur=b;b.classList.add('held');try{b.setPointerCapture(e.pointerId)}catch(_){}go(b);tm=setTimeout(()=>{rp=setInterval(()=>go(b),190)},320)});
  for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,stop);
  b.addEventListener('contextmenu',e=>e.preventDefault())}
 addEventListener('blur',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})}
// 이동 도중 다른 층으로 넘어가면 남은 경로를 버린다(index walkTo). 혹시 방 밖 칸에 서 있게 되면(예전 저장 포함) 가장 가까운 칸으로
{const r0=render;render=function(){try{if(S&&!S.dead&&MAPS[S.map]&&!roomAt(M(),S.x,S.y)){const m=M();let best=null;
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){if(blocked(x,y))continue;const d=Math.abs(x-S.x)+Math.abs(y-S.y);if(!best||d<best[2])best=[x,y,d]}
  if(best){S.x=best[0];S.y=best[1]}}}catch(e){}return r0.apply(this,arguments)}}
