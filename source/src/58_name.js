/* ---- 58 아이 이름: 아이 루트를 새로 시작할 때 그림일기 표지에 적는다. 모든 루트가 이 이름을 쓴다(없으면 지우).
   글 속 ⟦K⟧ 자리에 들어가고, 조사는 받침에 맞춰 붙는다: ⟦K이가⟧ 민준이가/지우가, ⟦K이는⟧, ⟦K이⟧ 민준이/지우, ⟦K가⟧ 민준이/지우가, ⟦K는⟧, ⟦K를⟧, ⟦K야⟧.
   이름을 바꾸면 다른 아이의 이야기가 된다: 저장된 진행(어느 루트든)과 아이가 쓴 그림일기 보관본이 지워진다. 본 엔딩과 문서함은 남는다. */
const NAME_K='urijip-name',KDA_K='urijip-kdiary';
function KN(){try{return store.get(NAME_K,'')||'지우'}catch(e){return'지우'}}
function KB(){const c=KN().slice(-1).charCodeAt(0);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0}
function KNM(t){t=String(t);if(t.indexOf('⟦K')<0)return t;const n=KN(),b=KB();
 return t.replace(/⟦K이가⟧/g,n+(b?'이가':'가')).replace(/⟦K이는⟧/g,n+(b?'이는':'는')).replace(/⟦K이⟧/g,n+(b?'이':'')).replace(/⟦K야⟧/g,n+(b?'아':'야'))
  .replace(/⟦K가⟧/g,n+(b?'이':'가')).replace(/⟦K는⟧/g,n+(b?'은':'는')).replace(/⟦K를⟧/g,n+(b?'을':'를')).replace(/⟦K⟧/g,n)}
// 아이가 쓴 그림일기: 판이 끝나도 기기에 남는다(이름을 바꾸면 지워짐)
function kdArch(){try{return store.get(KDA_K,{})||{}}catch(e){return{}}}
function kdArchAdd(id,v){const a=kdArch();if(a[id]==null){a[id]=v;store.set(KDA_K,a)}}
const cleanName=s=>String(s||'').replace(/[\s<>"'&⟦⟧]/g,'').slice(0,6);
document.head.insertAdjacentHTML('beforeend',`<style>
#nameL{position:fixed;inset:0;z-index:8500;background:#0c0a09e8;display:flex;align-items:center;justify-content:center;padding:20px}
#nameL .cv{width:min(340px,100%);background:#f8f2e3 url(img/paper/diary.webp) center top/100% auto no-repeat;aspect-ratio:1080/1578;max-height:86vh;padding:16% 9% 0;box-shadow:0 18px 40px #000c;color:#3a2c5a;font:20px/1.5 "Gaegu","Nanum Pen Script",cursive;display:flex;flex-direction:column;gap:10px}
#nameL .cv h2{margin:0;font:400 30px/1 "Gaegu",cursive;letter-spacing:.2em;text-align:center}
#nameL label{display:flex;align-items:baseline;gap:8px;font-size:22px;margin-top:12%}
#nameL input{flex:1;min-width:0;border:0;border-bottom:2px solid #3a2c5a88;background:transparent;font:inherit;font-size:30px;color:#3a2c5a;padding:2px 4px;outline:none}
#nameL input:focus{border-bottom-color:#7a1f25}
#nameL .nt{font-size:16px;line-height:1.4;color:#5a4a70;min-height:44px}
#nameL .nt b{color:#7a1f25;font-weight:400}
#nameL .bt{display:flex;gap:10px;margin-top:auto;margin-bottom:12%}
#nameL button{flex:1;min-height:48px;border-radius:10px;border:2px solid #3a2c5a;background:#fffaf0;color:#3a2c5a;font:inherit;font-size:20px}
#nameL button.go{background:#3a2c5a;color:#fbf6ea}
</style>`);
function nameSheet(onOk){const old=store.get(NAME_K,'');if(window.URIJIP_AUTONAME){const n=typeof window.URIJIP_AUTONAME==='string'?window.URIJIP_AUTONAME:(old||'지우');if(old&&n!==old){store.del(SAVE_K);store.set(KDA_K,{})}store.set(NAME_K,n);return onOk(n)}const el=document.createElement('div');el.id='nameL';
 el.innerHTML=`<div class="cv" role="dialog" aria-label="그림일기 표지에 이름 쓰기"><h2>그림일기</h2><label>이름 <input id="nmIn" maxlength="6" autocomplete="off" value="${esc(old)}" placeholder="지우"></label><p class="nt" id="nmNt"></p><div class="bt"><button id="nmX">그만둔다</button><button class="go" id="nmOk">이 이름으로</button></div></div>`;
 document.body.appendChild(el);const inp=$('nmIn'),nt=$('nmNt'),okb=$('nmOk');
 const upd=()=>{const n=cleanName(inp.value)||'지우',ch=!!old&&n!==old;okb.textContent=ch?'이 이름으로 바꾼다':'이 이름으로';
  nt.innerHTML=ch?`이름을 바꾸면 <b>다른 아이의 이야기</b>가 돼요. 그림일기와 부모·경찰 루트의 진행도 처음부터예요.`:old?'':'아무것도 안 쓰면 「지우」가 돼요.'};
 inp.oninput=upd;upd();setTimeout(()=>{try{inp.focus()}catch(e){}},60);
 inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229)okb.click()};
 $('nmX').onclick=()=>el.remove();
 okb.onclick=()=>{const n=cleanName(inp.value)||'지우';if(old&&n!==old){store.del(SAVE_K);store.set(KDA_K,{})}store.set(NAME_K,n);el.remove();onOk(n)}}
{const ng=newGame;let pass=false;newGame=function(b){if(pass||b.dataset.route!=='child'||b.classList.contains('lock'))return ng(b);
 const has=!!store.get(SAVE_K,null);if(has&&!b.classList.contains('arm'))return ng(b);
 nameSheet(()=>{pass=true;try{b.classList.add('arm');ng(b)}finally{pass=false}})}}
if(typeof __X!=='undefined')Object.assign(__X,{KN,KNM,kdArch,nameSheet});
