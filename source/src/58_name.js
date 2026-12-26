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
const nmChars=s=>{try{if(typeof Intl!=='undefined'&&Intl.Segmenter)return[...new Intl.Segmenter('ko',{granularity:'grapheme'}).segment(s)].map(x=>x.segment)}catch(e){}return[...s]};
let S_comp=false;
const cleanName=s=>nmChars(String(s||'').replace(/[\s<>"'&⟦⟧]/g,'')).filter(c=>!/^[\uD800-\uDFFF]$/.test(c)).slice(0,6).join('');   // 글자(이모지 포함) 단위로 여섯 자
document.head.insertAdjacentHTML('beforeend',`<style>
#nameL{position:fixed;left:0;top:0;right:0;bottom:0;z-index:8500;background:rgba(12,10,9,.91);display:block;overflow:auto;-webkit-overflow-scrolling:touch}
#nameL,#nameL *{box-sizing:border-box;writing-mode:horizontal-tb;-webkit-writing-mode:horizontal-tb;word-break:keep-all;-webkit-text-size-adjust:100%}
#nameL .cv{position:relative;margin:0 auto;padding:0;background:#f8f2e3 url(img/paper/diary.webp) 0 0/100% 100% no-repeat;box-shadow:0 18px 40px rgba(0,0,0,.8);color:#3a2c5a;font-family:"Gaegu","Nanum Pen Script",cursive}
#nameL .cv>*{position:absolute;margin:0}
#nameL h2{display:flex;align-items:center;justify-content:center;font-weight:400;line-height:1;letter-spacing:.2em;text-indent:.2em;white-space:nowrap;text-align:center}
#nameL label{display:flex;align-items:flex-end;white-space:nowrap}
#nameL label span{flex:0 0 auto;padding-right:.4em;padding-bottom:.12em}
#nameL input{-webkit-appearance:none;appearance:none;display:block;flex:1 1 auto;width:10px;min-width:0;height:100%;border:0;border-radius:0;border-bottom:2px solid rgba(58,44,90,.55);background:transparent;font-family:inherit;color:#3a2c5a;padding:0 4px;outline:none;line-height:1}
#nameL input:focus{border-bottom-color:#7a1f25}
#nameL .nt{line-height:1.45;color:#5a4a70}
#nameL .nt b{color:#7a1f25;font-weight:400}
#nameL .bt{display:flex}
#nameL button{display:block;flex:1 1 0;width:0;white-space:nowrap;border-radius:10px;border:2px solid #3a2c5a;background:#fffaf0;color:#3a2c5a;font-family:inherit;padding:0 4px;-webkit-appearance:none;appearance:none}
#nameL button+button{margin-left:10px}
#nameL button.go{background:#3a2c5a;color:#fbf6ea}
</style>`);
function nameSheet(onOk){const old=store.get(NAME_K,'');if(window.URIJIP_AUTONAME){const n=typeof window.URIJIP_AUTONAME==='string'?window.URIJIP_AUTONAME:(old||'지우');if(old&&n!==old){store.del(SAVE_K);store.set(KDA_K,{})}store.set(NAME_K,n);return onOk(n)}const el=document.createElement('div');el.id='nameL';
 el.innerHTML=`<div class="cv" role="dialog" aria-label="그림일기 표지에 이름 쓰기"><h2>그림일기</h2><label><span>이름</span><input id="nmIn" autocomplete="off" value="${esc(old)}" placeholder="지우"></label><p class="nt" id="nmNt"></p><div class="bt"><button id="nmX">그만둔다</button><button class="go" id="nmOk">이 이름으로</button></div></div>`;
 document.body.appendChild(el);const inp=$('nmIn'),nt=$('nmNt'),okb=$('nmOk');
 // 종이 그림(1080×1578)의 칸에 맞춰 px로 직접 놓는다. 브라우저마다 다른 aspect-ratio·퍼센트 여백·flex gap에 기대지 않는다
 let H0=window.innerHeight;const lay=()=>{const vw=document.documentElement.clientWidth||window.innerWidth;H0=Math.max(H0,window.innerHeight);
  const W=Math.max(240,Math.min(360,vw-32,Math.floor((H0-32)*1080/1578))),H=Math.round(W*1578/1080),k=W/340,cv=el.querySelector('.cv');
  const px=(o,l,t,w,h)=>{o.style.left=Math.round(l)+'px';o.style.top=Math.round(t)+'px';o.style.width=Math.round(w)+'px';if(h!=null)o.style.height=Math.round(h)+'px'};
  cv.style.width=W+'px';cv.style.height=H+'px';cv.style.marginTop=Math.max(16,Math.round((H0-H)/2))+'px';cv.style.marginBottom='16px';
  const gx=.075*W,gw=.85*W,row=(.90-.32)*H/8,gy=.32*H;
  const h2=el.querySelector('h2');px(h2,gx,.103*H,gw,.196*H);h2.style.fontSize=Math.round(30*k)+'px';
  const lb=el.querySelector('label');px(lb,gx+8*k,gy+.15*row,gw-16*k,row*.8);lb.style.fontSize=Math.round(22*k)+'px';inp.style.fontSize=Math.round(28*k)+'px';
  px(nt,gx+8*k,gy+row*1.15,gw-16*k);nt.style.fontSize=Math.round(16*k)+'px';
  const bt=el.querySelector('.bt');px(bt,gx+6*k,gy+row*6.6,gw-12*k,Math.max(44,row*1.25));bt.querySelectorAll('button').forEach(b=>b.style.fontSize=Math.round(19*k)+'px')};
 lay();let lw=window.innerWidth;const onR=()=>{if(!el.isConnected)return window.removeEventListener('resize',onR);if(window.innerWidth!==lw){lw=window.innerWidth;lay()}};window.addEventListener('resize',onR);
 const upd=()=>{if(!S_comp){const c=nmChars(inp.value);if(c.length>6)inp.value=c.slice(0,6).join('')}const n=cleanName(inp.value)||'지우',ch=!!old&&n!==old;okb.textContent=ch?'이 이름으로 바꾼다':'이 이름으로';
  nt.innerHTML=ch?`이름을 바꾸면 <b>다른 아이의 이야기</b>가 돼요. 그림일기와 부모·경찰 루트의 진행도 처음부터예요.`:old?'':'아무것도 안 쓰면 「지우」가 돼요.'};
 inp.oninput=upd;inp.addEventListener('compositionstart',()=>{S_comp=true});inp.addEventListener('compositionend',()=>{S_comp=false;upd()});upd();setTimeout(()=>{try{inp.focus()}catch(e){}},60);
 inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229)okb.click()};
 $('nmX').onclick=()=>el.remove();
 okb.onclick=()=>{const n=cleanName(inp.value)||'지우';if(old&&n!==old){store.del(SAVE_K);store.set(KDA_K,{})}store.set(NAME_K,n);el.remove();onOk(n)}}
{const ng=newGame;let pass=false;newGame=function(b){if(pass||b.dataset.route!=='child'||b.classList.contains('lock'))return ng(b);
 const has=!!store.get(SAVE_K,null);if(has&&!b.classList.contains('arm'))return ng(b);
 nameSheet(()=>{pass=true;try{b.classList.add('arm');ng(b)}finally{pass=false}})}}
if(typeof __X!=='undefined')Object.assign(__X,{KN,KNM,kdArch,nameSheet});
