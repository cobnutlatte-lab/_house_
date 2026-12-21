/* ---- 75 endings as papers ----
   B 문서로 남기: 엔딩 문장이 루트의 문서에 한 글자씩 쓰인다.
     부모: 수칙서 57번(타자기) · 경찰: 문태석 일지 다음 장(내 글씨) · 아이: 그림일기 새 쪽(크레파스) · 아이 방 완성: 2층 문패
   D 덜어내기: 무례, 잘못은 고칠 수 있어, 따라잡힘은 암전 속 소리 → 그림 한 장이 잠깐 비침 → 종이
   C 타이틀 변화: 본 엔딩마다 표지 위에 레이어 한 장(img/title/<이름>.webp, 없으면 건너뜀)
   문서함: 본 엔딩의 종이는 타이틀에서 다시 펼쳐 볼 수 있다 */
for(const k in EFX_KEY)delete EFX_KEY[k];   // 정지 그림 + 전환 효과 연출은 쓰지 않는다
outro=function(kind,route,cb){cb()};
const PAP_K='urijip-beta-papers';
const DSET={'무례':['e1.webp',0,0],'잘못은 고칠 수 있어':['e1.webp',1,0],'따라잡힘':['e0.webp',0,0]},DSETC={'잘못은 고칠 수 있어':['e4.webp',0,1]};
const DNEW={'무례':'d_rude','잘못은 고칠 수 있어':'d_hand','c:잘못은 고칠 수 있어':'d_hand_c','따라잡힘':'d_caught'};   // 듀엣에서 새로 만들 한 장 그림. 없으면 예전 그림 칸을 쓴다
const TLAY={'아이 방 완성':'room','2층 방':'room','빈손':'bench','종탑':'tower','무례':'lace','잘못은 고칠 수 있어':'bandage','되찾음':'gate','발견':'gate','귀가':'gate',
 '되찾았지만':'shoes','늪에서 놓침':'shoes','지나간 이름':'hat','따라잡힘':'caught','혼자 나옴':'alone','발견됨':'grey'};
document.head.insertAdjacentHTML('beforeend',`<style>
#endp{position:fixed;inset:0;z-index:9000;background:#0c0a09;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:22px 18px calc(22px + env(safe-area-inset-bottom));overflow:auto;color:#2a2220}
#endp .still{position:absolute;inset:0;pointer-events:none;z-index:0;background-repeat:no-repeat;background-size:200% 200%;opacity:0;filter:grayscale(.35) brightness(.7);transition:opacity .25s}
#endp .still.on{opacity:1}
#endp .sh{position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:12px;color:#ffffff44}
#endp .pp{position:relative;z-index:1;width:min(380px,100%);min-height:44vh;padding:30px 26px 34px;box-shadow:0 18px 40px #000c;opacity:0;transform:translateY(10px);transition:opacity 1.2s,transform 1.2s}
#endp .pp.on{opacity:1;transform:none}
#endp .pp h3{margin:0 0 4px;font-size:12px;letter-spacing:.2em;font-weight:500;opacity:.6}
#endp .pp .ttl{margin:0 0 18px;font-size:13px;opacity:.75}
#endp .pp .tx{white-space:pre-wrap;word-break:keep-all}
#endp .pp .tx i{font-style:normal;opacity:0}#endp .pp .tx i.v{opacity:1}
#endp .agency{background:#f1ead9 url(img/paper/agency.webp) center/cover;font:15px/1.9 "Nanum Gothic Coding","D2Coding","Courier New",monospace}
#endp .agency .tx b{font-weight:400;margin-right:.5em}
#endp .agency .prev{color:#7a6e60;font-size:13px;line-height:1.7;margin-bottom:12px;opacity:.75}
#endp .journal{background:#f3efe4 url(img/paper/journal.webp) left top/581px auto no-repeat;font:25px/28px "Nanum Pen Script","Gaegu",cursive,sans-serif;color:#1f2f52;padding:46px 22px 28px 72px}\n#endp .journal h3,#endp .journal .ttl,#endp .journal .prev,#endp .journal .tx{margin:0;line-height:28px}
#endp .journal h3,#endp .journal .ttl{font-size:18px;letter-spacing:.05em}#endp .journal .prev{color:#6a6a6a;font-size:21px;opacity:.6;filter:blur(.3px)}
#endp .diary{width:min(380px,calc(100vw - 36px));min-height:0;aspect-ratio:1080/1578;--s:calc(min(380px,100vw - 36px)/1080);background:#f8f2e3 url(img/paper/diary.webp) center top/100% auto no-repeat;font:19px/calc(var(--s)*115) "Gaegu","Nanum Pen Script",cursive,sans-serif;color:#3a2c5a;padding:calc(var(--s)*70) calc(var(--s)*90) calc(var(--s)*60)}\n#endp .diary .hd{display:flex;align-items:center;gap:0;height:calc(var(--s)*68);font-size:12px;line-height:1;opacity:.75}#endp .diary .hd h3{margin:0;width:calc(var(--s)*290)}#endp .diary .ttl{margin:0}\n#endp .diary .pic{height:calc(var(--s)*310);margin:calc(var(--s)*22) 0 calc(var(--s)*33);display:flex;align-items:center;justify-content:center}\n#endp .diary .tx{line-height:calc(var(--s)*115);padding-left:4px}
#endp .plate{min-height:auto;background:linear-gradient(160deg,#d9c7a2,#b89a68 55%,#d6c29b);border-radius:6px;text-align:center;font:600 17px/1.8 "Noto Serif KR","Nanum Myeongjo","AppleMyungjo",serif;color:#3b2a18;box-shadow:inset 0 0 0 3px #8a6a3c55,0 18px 40px #000c}
#endp .plate .nm{font-size:30px;letter-spacing:.3em;margin:6px 0 14px;color:#3b2a1888;filter:blur(1.2px)}
#endp .after{position:relative;z-index:1;margin-top:18px;display:flex;flex-direction:column;align-items:center;gap:10px;opacity:0;transition:opacity 1s}
#endp .after.on{opacity:1}
#endp .after p{margin:0;color:#cbbfa9;font-size:13.5px;text-align:center}
#endp .after button{min-width:200px;height:50px;border-radius:12px;border:1.5px solid #ece3cf88;background:transparent;color:#ece3cf;font-size:16px}
#title .art .tl{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 40%;pointer-events:none}
#title .art>*:not(.tl){position:relative;z-index:1}
#papBtn{margin:6px auto 0;display:block;background:transparent;border:1px solid #f3ead855;color:#f3ead8;border-radius:10px;padding:8px 16px;font:inherit;font-size:14px}
#papL{position:fixed;inset:0;z-index:8000;background:#0c0a09f2;overflow:auto;padding:24px 18px}
#papL h2{color:#ece3cf;font-size:18px;margin:6px 0 14px}
#papL button.it{display:block;width:100%;text-align:left;margin:0 0 8px;padding:12px 14px;border-radius:10px;border:1px solid #ece3cf44;background:#1b1816;color:#ece3cf;font:inherit}
#papL button.it small{display:block;color:#a89c88;font-size:12px}
@media (prefers-reduced-motion:reduce){#endp .pp,#endp .after{transition:none}}
</style>`);
const papStore=()=>{try{return JSON.parse(localStorage.getItem(PAP_K)||'{}')||{}}catch(e){return{}}};
function papSave(route,t,body){const p=papStore();p[route+'|'+t]={route,t,body,at:Date.now()};try{localStorage.setItem(PAP_K,JSON.stringify(p))}catch(e){}}
function prevRule(){try{const L=DOCS.agency.lines().filter(l=>l.n),l=L[L.length-1];return l.n+'. '+(l.a.length>34?'…'+l.a.slice(-34):l.a)}catch(e){return''}}
function prevJournal(){try{const l=JOURNAL[JOURNAL.length-1][1];return NM('…'+l.slice(-30))}catch(e){return''}}
function papKind(route,t){return t==='아이 방 완성'?'plate':route==='parent'?'agency':route==='police'?'journal':'diary'}
function papHTML(route,t,body){const k=papKind(route,t),chars=[...body].map(c=>`<i>${c==='\n'?'<br>':esc(c)}</i>`).join('');
 if(k==='agency')return`<div class="pp agency"><h3>기관 수칙서 · 마지막 장</h3><div class="ttl">${esc(t)}</div><div class="prev">${esc(prevRule())}</div><div class="tx"><b>57.</b>${chars}</div></div>`;
 if(k==='journal')return`<div class="pp journal"><h3>문태석 수사 일지 · 다음 장</h3><div class="ttl">${esc(t)}</div><div class="prev">${esc(prevJournal())}</div><div class="tx">(내 글씨) ${chars}</div></div>`;
 if(k==='diary')return`<div class="pp diary"><div class="hd"><h3>그림일기</h3><div class="ttl">(날짜 없음) ${esc(t)}</div></div><div class="pic" aria-hidden="true"><svg width="120" height="90" viewBox="0 0 120 90"><path d="M20 70Q40 20 60 60T100 30" fill="none" stroke="#c96a6a" stroke-width="3" stroke-linecap="round"/><circle cx="92" cy="22" r="9" fill="none" stroke="#e8b84a" stroke-width="3"/></svg></div><div class="tx">${chars}</div></div>`;
 return`<div class="pp plate"><h3>2층 복도 끝 문패</h3><div class="nm">지 우</div><div class="tx">${chars}</div></div>`}
function papPlay(route,t,body,{instant,onDone}={}){const root=document.createElement('div');root.id='endp';const d=DSET[t]&&!instant?(route==='child'&&DSETC[t]?DSETC[t]:DSET[t]):null;
 const dn=DNEW[(route==='child'?'c:':'')+t]||DNEW[t];
 root.innerHTML=(d?`<div class="still" style="background-image:url(img/end/${d[0]});background-size:200% 200%;background-position:${d[1]*100}% ${d[2]*100}%"></div>`:'')+papHTML(route,t,body)+`<div class="after"></div><div class="sh">${instant?'':'눌러서 넘기기'}</div>`;
 document.body.appendChild(root);if(d&&dn){const st=root.querySelector('.still'),im=new Image();im.onload=()=>{st.style.backgroundImage=`url(img/end/${dn}.webp)`;st.style.backgroundSize='contain';st.style.backgroundPosition='center'};im.src=`img/end/${dn}.webp`}const pp=root.querySelector('.pp'),cs=[...root.querySelectorAll('.tx i')],af=root.querySelector('.after');
 const reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);let timers=[],fin=false;
 const T=(f,ms)=>{const id=setTimeout(f,ms);timers.push(id)};
 const finish=()=>{if(fin)return;fin=true;timers.forEach(clearTimeout);pp.classList.add('on');cs.forEach(c=>c.classList.add('v'));root.querySelector('.sh').textContent='';onDone&&onDone(root,af);af.classList.add('on')};
 root.addEventListener('click',e=>{if(e.target.closest('.after button'))return;if(!fin)finish()});
 if(instant||reduce)return finish();
 const writeAt=d?5200:600,speed=papKind(route,t)==='agency'?42:papKind(route,t)==='diary'?62:55;
 if(d){const snd=(n,v,p)=>{try{if(typeof play==='function'&&typeof sndOn==='function'&&sndOn())play(n,v,p)}catch(e){}};
  const seq=t==='무례'?[[300,'tiptoe',.5,.2],[1100,'tiptoe',.5,.1],[1800,'tiptoe',.6,0],[2300,'tiptoe',.7,0]]:t==='따라잡힘'?[[200,'frog',.4,0],[1400,'tiptoe',.5,.3],[2000,'tiptoe',.6,.2],[2500,'tiptoe',.7,.1]]:[[300,'limp',.4,-.3],[900,'tiptoe',.4,.3],[1700,'limp',.6,-.1],[2200,'tiptoe',.6,.1]];
  for(const[ms,n,v,p]of seq)T(()=>snd(n,v,p),ms);
  const st=root.querySelector('.still');T(()=>st.classList.add('on'),3300);T(()=>st.classList.remove('on'),4000)}
 T(()=>pp.classList.add('on'),writeAt-500);
 cs.forEach((c,i)=>T(()=>c.classList.add('v'),writeAt+i*speed));
 T(finish,writeAt+cs.length*speed+600)}
endScreen=function(t,body){const route=S?S.route:'parent',b=NM(body);papSave(route,t,b);const opened=window.JUST_OPEN;window.JUST_OPEN=false;
 try{show('fade');$('fade').innerHTML=''}catch(e){}
 papPlay(route,t,b,{onDone:(root,af)=>{af.innerHTML=(opened?'<p>어딘가에서 다른 문이 열리는 소리가 났다.</p>':'')+'<p>이 종이는 문서함에 남았다.</p><button id="again">처음으로</button>';
  af.querySelector('#again').onclick=()=>{root.remove();show('title')}}})};
// 문서함과 타이틀 레이어
function titleExtras(){const art=document.querySelector('#title .art');if(!art)return;art.querySelectorAll('.tl').forEach(e=>e.remove());
 const e=store.get(END_K,{}),seen=new Set(Object.values(e).flat()),keys=[...new Set([...seen].map(t=>TLAY[t]).filter(Boolean))];
 for(const k of keys){const im=document.createElement('img');im.className='tl';im.alt='';im.src='img/title/'+k+'.webp';im.onerror=()=>im.remove();art.insertBefore(im,art.firstChild)}
 let b=$('papBtn');const n=Object.keys(papStore()).length;if(!n){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.id='papBtn';$('tnote').insertAdjacentElement('afterend',b);b.onclick=papList}b.textContent='문서함 · '+n+'장'}
function papList(){const p=papStore(),L=Object.values(p).sort((a,b)=>a.at-b.at),RN={parent:'부모',police:'경찰',child:'아이'};
 const el=document.createElement('div');el.id='papL';el.innerHTML='<h2>문서함</h2>'+L.map((x,i)=>`<button class="it" data-i="${i}">${esc(x.t)}<small>${RN[x.route]||''} · ${papKind(x.route,x.t)==='agency'?'수칙서 57번':papKind(x.route,x.t)==='journal'?'일지 다음 장':papKind(x.route,x.t)==='diary'?'그림일기':'문패'}</small></button>`).join('')+'<button class="it" id="papX">닫기</button>';
 document.body.appendChild(el);el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='papX')return el.remove();const x=L[+b.dataset.i];
  papPlay(x.route,x.t,x.body,{instant:true,onDone:(root,af)=>{af.innerHTML='<button>닫기</button>';af.querySelector('button').onclick=()=>root.remove()}})}}
{const tr=titleRefresh;titleRefresh=function(){tr();try{titleExtras()}catch(e){}}}
try{titleExtras()}catch(e){}
if(typeof __X!=='undefined'){__X.papStore=papStore}
// 대화창 초상: img/portrait/<priest|nun>.webp가 있으면 흰 원 위에 얹는다(없으면 흰 원 그대로)
{const c0=choices;choices=function(who,text,opts){c0(who,text,opts);try{const w=String(who||''),k=/수녀/.test(w)?'nun':/신부/.test(w)?'priest':null;const el=document.querySelector('#talk .portrait');if(!k||!el)return;
 const base=getComputedStyle(el).backgroundImage;el.style.backgroundImage=`url(img/portrait/${k}.webp)`+(base&&base!=='none'?','+base:'');el.style.backgroundSize='cover'+(base&&base!=='none'?',auto':'');el.style.backgroundPosition='center top'}catch(e){}}}
