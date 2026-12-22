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
