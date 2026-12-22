/* ---- 48 what the papers are for ----
   부모의 수칙서: 우리집 안에서는 펼쳐 볼 수 없다. 대신 결정적인 순간에 그 줄이 떠오른다. 홀림이 깊으면 거짓 문장으로 떠오른다.
     집에서 그 줄에 직접 적어 둔 메모는 내 글씨 그대로 같이 떠오른다.
   경찰의 수사 일지: 문태석이 적은 것을 우리집에서 직접 확인하면 그 줄에 확인이 붙는다. 넷을 확인하면 젖어 붙은 뒷장이 떨어진다.
     뒷장(늪에서 손을 놓친 기록)을 읽어야 '발견'으로 간다. 얼굴 칸에 적은 메모는 다시 펴면 뭉개져 있다 */
document.head.insertAdjacentHTML('beforeend',`<style>
.sheet .rslip{margin:0 0 10px;padding:9px 12px 10px;background:#f4ecdb;border-left:3px solid #8a1f24;border-radius:3px;font:14px/1.6 "Noto Serif KR","Nanum Myeongjo","AppleMyungjo",serif;color:#2e2420;rotate:-.6deg;box-shadow:0 2px 6px #0002}
.sheet .rslip small{display:block;font:11px/1.4 system-ui,sans-serif;color:#8a7a6a;letter-spacing:.08em;margin-bottom:3px}
.sheet .rslip i{display:block;margin-top:5px;font-style:normal;font-family:"Gaegu","Nanum Pen Script",cursive,sans-serif;color:#2b3f6b;font-size:15px}
.sheet .rslip.wv span{animation:rsw 2.4s ease-in-out infinite;display:inline-block}
@keyframes rsw{0%,100%{filter:none;opacity:1}50%{filter:blur(.9px);opacity:.7}}
@media (prefers-reduced-motion:reduce){.sheet .rslip.wv span{animation:none;opacity:.75}}
</style>`);

/* ===== 부모: 수칙이 떠오른다 ===== */
function ruleSlip(n){if(!S||!S.docs.includes('agency'))return;const L=DOCS.agency.lines().find(l=>l.n===n);if(!L)return;
 const sh=$('talk');if(!sh||!sh.classList.contains('on'))return;
 const lie=L.b&&S.hol>=70,wv=L.b&&S.hol>=50&&S.hol<70,m=memos[L.id];
 const h=`<div class="rslip${wv?' wv':''}"><small>떠오른 수칙</small><b>${n}.</b> <span>${esc(lie?L.b:L.a)}</span>${m?`<i>(내 글씨) ${esc(m)}</i>`:''}</div>`;
 const who=sh.querySelector('.who');if(who)who.insertAdjacentHTML('afterend',h);else sh.insertAdjacentHTML('afterbegin',h)}
{const c0=cakeAsk;cakeAsk=function(){c0();ruleSlip(8)}}
{const t0=treatAsk;treatAsk=function(){t0();ruleSlip(21)}}
{const s0=sleepAsk;sleepAsk=function(where){s0(where);if(where!=='home')ruleSlip(25)}}
// 탈출 중 신부의 목소리: 멈출 것인가. 멈추면 그 손이 손등을 덮는다
{const st=step;step=function(nx,ny){st(nx,ny);
 if(!S||S.dead||!S.esc||S.esc.voice||S.route==='child'||S.map!=='u1')return;
 if(S.esc.t<4||towerUp())return;S.esc.voice=1;clearInterval(walking);
 choices('','등 뒤에서 절뚝이는 소리가 멎는다. 아주 다정한 목소리. "잘못은 고칠 수 있어."',[
  ['멈춘다',()=>end('잘못은 고칠 수 있어','"잘못은 고칠 수 있어." 그 목소리에 발이 멈췄다. 절뚝이는 소리가 등 뒤에서 멎었다. 소독약 냄새가 나는 손이 내 손등을 덮었다. "괜찮아요. 다 고칠 수 있어요."')],
  ['돌아보지 않는다',()=>say('돌아보지 않았다. 목소리가 한 번 더 내 이름을 불렀다. 처음 듣는 다정한 발음이었다.')]]);
 ruleSlip(46)}}

/* ===== 경찰: 수사 일지 대조 ===== */
const JV=[
 ['j3',()=>F('tree'),'(내 글씨) 확인. 부목, 붕대, 개나리.'],
 ['j4',()=>(S.talks.priest|0)>=1,'(내 글씨) 확인. 오른쪽이다. 오른쪽. 적어 둔다.'],
 ['j6',()=>(S.talks.nun|0)>=1,'(내 글씨) 확인. 콕콕. 목소리가 다르다는 것도.'],
 ['j7',()=>S.cakes>=1,()=>S.seen.jvSweet?'(내 글씨) 다르다. 나한테는 달았다.':'(내 글씨) 확인. 달지 않다. 아직은.'],
 ['j8',()=>F('towerSaw'),'(내 글씨) 확인. 종탑. 숨을 데가 없다.'],
 ['j9',()=>!!S.warned,'(내 글씨) 확인. 위층이 조용해진다.'],
 ['j10',()=>!!(S.inv.phA||S.inv.phB),'(내 글씨) 확인. 무대 위 여자아이, 놀이터 남자아이.']];
const WET=['j13','j14','j15','j16'];
const jvN=()=>JV.filter(([id])=>S.seen['jv_'+id]).length;
function jvCheck(){if(!S||S.route!=='police'||!S.docs.includes('journal'))return;let fresh=false;
 for(const[id,c,note]of JV){if(S.seen['jv_'+id])continue;let ok=false;try{ok=c()}catch(e){}if(!ok)continue;
  if(id==='j7')S.seen.jvSweet=S.hol>=45?1:0;S.seen['jv_'+id]=typeof note==='function'?note():note;fresh=true}
 if(fresh&&jvN()>=4&&!S.seen.wetOff&&!S.seen.wetLoose&&!S.seen.wetOrd){S.seen.wetOff=1;S.seen.wetNote=1}}
{const st=step;step=function(nx,ny){st(nx,ny);if(!S||S.dead)return;
 if(S.map==='u1'&&S.y>=19&&towerUp())S.seen.towerSaw=1;
 jvCheck();if(S.seen.wetNote&&REAL()){S.seen.wetNote=0;say('수첩이 주머니 속에서 묵직하다. 젖어 붙어 있던 뒷장이 저절로 한 장 떨어져 나왔다.')}}}
{const d0=DOCS.journal.lines;DOCS.journal.lines=()=>{jvCheck();return d0().map(l=>{
  if(WET.includes(l.id)&&!S.seen.wetOff)return{id:l.id,a:'(물에 젖어 붙은 장. 억지로 떼면 찢어질 것 같다.)'};
  const v=S.seen['jv_'+l.id];return v?{...l,a:l.a+' — '+v}:l})}}
// 얼굴 칸에 적은 메모는 다시 펴면 뭉개져 있다
{const D0=docs;docs=function(){D0();if(!S||S.route!=='police')return;
 for(const el of document.querySelectorAll('#docs .ln[data-l^="jf"] .memo')){const t=el.textContent;el.textContent=[...t].map((c,i)=>c===' '?' ':'▒░▓'[(i*7+t.length)%3]).join('');el.setAttribute('aria-label','뭉개진 글씨')}}}
// '발견'은 젖은 장을 읽은 경찰에게만: 일지가 있어도 뒷장을 못 읽었으면 이름이 떠오르지 않는다
{const e0=end;end=function(t,body,go){if(!go&&S&&!S.dead&&!S.halfP&&S.route==='police'&&['되찾음','되찾았지만','늪에서 놓침'].includes(t)&&S.docs.includes('journal')&&!S.seen.wetOff){
  const had=S.docs.slice();S.docs=S.docs.filter(d=>d!=='journal');try{return e0(t,body,go)}finally{S.docs=had}}
 return e0(t,body,go)}}
if(typeof __X!=='undefined'){__X.jvN=()=>jvN();__X.jvCheck=()=>jvCheck()}
