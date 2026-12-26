/* ==== 베타: 저장 · 타이틀 · 메뉴 · 설정 ==== */
const SAVE_K='urijip-beta-save-1',END_K='urijip-beta-endings',OPT_K='urijip-beta-opt',DEV_K='urijip-dev';
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let OPT=Object.assign({snd:1,big:0},store.get(OPT_K,{}));
function applyOpt(){$('app').classList.toggle('big',!!OPT.big);store.set(OPT_K,OPT)}
// every ending, by route; the title counts the ones seen on this device
const ENDS={parent:['되찾음','되찾았지만','늪에서 놓침','혼자 나옴','빈손','무례','따라잡힘','종탑','잘못은 고칠 수 있어','아이 방 완성'],
 police:['발견','늪에서 놓침','혼자 나옴','지나간 이름','빈손','무례','따라잡힘','종탑','잘못은 고칠 수 있어','아이 방 완성'],
 child:['귀가','2층 방','발견됨','종탑','잘못은 고칠 수 있어']};
const RNAME={parent:'부모',police:'경찰',child:'아이'};
document.head.insertAdjacentHTML('beforeend','<style>.route.lock{opacity:.45;border-style:dashed;padding-top:9px;padding-bottom:9px}.route.lock span{font-size:12px}@media (max-height:720px){#title .art{height:56vh}}.route.lock b{color:#b9ad98}</style>');
function endRec(t){const was=routeOpen();const e=store.get(END_K,{});const r=S.route;e[r]=e[r]||[];if(!e[r].includes(t))e[r].push(t);store.set(END_K,e);window.JUST_OPEN=!was&&routeOpen();store.del(SAVE_K);if(saveT){clearTimeout(saveT);saveT=null}}
function dlgKey(e){for(const k in DLG){const i=DLG[k].indexOf(e);if(i>=0)return k+':'+i}return null}
function saveNow(){if(!S||S.dead)return;const o=Object.assign({},S);o.used=[...S.used].map(dlgKey).filter(Boolean);o.v=1;o.at=Date.now();store.set(SAVE_K,o)}
let saveT=null;function saveSoon(){if(saveT)return;saveT=setTimeout(()=>{saveT=null;saveNow()},700)}
function loadSave(){const o=store.get(SAVE_K,null);if(!o||o.v!==1||!o.route)return null;const s=fresh(o.route);for(const k in o)if(k!=='used'&&k!=='v'&&k!=='at')s[k]=o[k];
 s.inv=Object.assign(fresh(o.route).inv,o.inv||{});s.used=new Set((o.used||[]).map(k=>{const[a,i]=k.split(':');return DLG[a]&&DLG[a][+i]}).filter(Boolean));return s}
function titleRefresh(){const o=store.get(SAVE_K,null);$('contBtn').hidden=!o;
 if(o){const v=Math.floor((o.days||0)/7);$('contSub').textContent=`${RNAME[o.route]||''} · ${v+1}번째 밤 · ${MAPS[o.map]?NMs(MAPS[o.map].name,o):''}`}
 const e=store.get(END_K,{});let n=0,all=0;for(const r in ENDS){all+=ENDS[r].length;n+=(e[r]||[]).filter(x=>ENDS[r].includes(x)).length}
 $('tnote').textContent=n?`본 엔딩 ${n} / ${all}`:'진행은 이 기기에 저장됩니다.';
 for(const b of document.querySelectorAll('.route[data-route]'))b.classList.remove('arm');
 const open=routeOpen();for(const b of document.querySelectorAll('.route[data-route]')){const r=b.dataset.route,sp=b.querySelector('span');if(sp&&!sp.dataset.t)sp.dataset.t=sp.textContent;
  const lk=r!=='child'&&!open;b.classList.toggle('lock',lk);b.setAttribute('aria-disabled',lk?'true':'false');if(sp)sp.textContent=lk?'아직 이 문은 열리지 않는다.':sp.dataset.t}
 const q=document.querySelector('#title .q'),rb=r=>document.querySelector(`.route[data-route="${r}"]`);let at=q;for(const r of(open?['parent','police','child']:['child','parent','police'])){at.insertAdjacentElement('afterend',rb(r));at=rb(r)}}
function routeOpen(){const e=store.get(END_K,{});return!!(e.child&&e.child.length)||!!store.get(DEV_K,0)}
const NMs=(t,o)=>String(t).replace(/⟦G⟧/g,LOST[(o.lost|0)%2].g);
function startLine(){return S.route==='parent'?'아이 방이다. 일주일째 이불이 그대로다. 베개만 누가 매일 두드려 놓은 것처럼 볼록하다.':S.route==='police'?'지구대 상황실. 반장은 이 사건만 맡으면 다들 침대에서 사진을 찾는다고 했다. 웃으면서 한 말은 아니었다.':'내 방. 저녁이다. 집 안이 조용하다.'}
function newGame(b){if(b.classList.contains('lock'))return;const has=!!store.get(SAVE_K,null);
 if(has&&!b.classList.contains('arm')){for(const x of document.querySelectorAll('.route.arm'))x.classList.remove('arm');b.classList.add('arm');return}
 store.del(SAVE_K);S=fresh(b.dataset.route);KIDV=S.route==='child';SCid='';show('play');render();say(startLine())}
$('contBtn').onclick=()=>{const s=loadSave();if(!s){store.del(SAVE_K);return titleRefresh()}S=s;KIDV=S.kidv!=null?!!S.kidv:S.route==='child';show('play');SCid='';render();say('이어서. '+(REAL()?M().name:PH[S.phase]+' 무렵')+'.')};
{let n=0,tm=0;$('th1').onclick=()=>{const now=Date.now();n=now-tm<600?n+1:1;tm=now;if(n>=7&&/[?&]dev\b/.test(location.search)){n=0;const v=!store.get(DEV_K,0);store.set(DEV_K,v?1:0);titleRefresh();$('tnote').textContent=v?'시험용 메뉴 켬':'시험용 메뉴 끔'}}}
function menu(){sheet('menu',`<div class="who">메뉴</div><button class="ch" id="m1">이어서 하기</button><button class="ch" id="mS">소리 ${OPT.snd?'켜짐':'꺼짐'}</button><button class="ch" id="mB">글자 크기 ${OPT.big?'크게':'보통'}</button><button class="ch" id="m4">타이틀로 (여기까지 저장됨)</button>${store.get(DEV_K,0)?'<button class="ch" id="mD" style="font-size:13px;color:#777">시험용 메뉴</button>':''}`);
 $('m1').onclick=closeSheets;$('mS').onclick=()=>{OPT.snd=OPT.snd?0:1;applyOpt();menu()};$('mB').onclick=()=>{OPT.big=OPT.big?0:1;applyOpt();menu()};
 $('m4').onclick=()=>{saveNow();closeSheets();show('title')};if($('mD'))$('mD').onclick=devMenu}
function devMenu(){menu0();const b=$('m6');b.insertAdjacentHTML('afterend','<button class="ch" id="m7">퍼즐 도구 받기 (글라스 · 셔틀 · 열쇠고리)</button><button class="ch" id="m8">사진 두 장 받기</button><button class="ch" id="m9">숨은 방 찾은 걸로 치기</button>');
 $('m7').onclick=()=>{Object.assign(S.inv,{glass:1,shuttle:1,keyring:1});closeSheets();say('오페라 글라스, 셔틀, 열쇠고리를 챙겼다. (시험용)')};
 $('m8').onclick=()=>{Object.assign(S.inv,{phA:1,phB:1});closeSheets();say('사진 두 장을 챙겼다. (시험용)')};
 $('m9').onclick=()=>{if(S.hidV==null)S.hidV=Math.max(0,visit()-1);closeSheets();say('숨은 방을 이미 찾은 것으로 쳤다. 다음 방문에 새 방이 열린다. (시험용)')};
 const o3=$('m3').onclick;$('m3').onclick=()=>{o3();const z=S.pz.done;$('dbg').textContent+=` · 퍼즐 ${Object.keys(z).join(',')||'-'} · 사진 ${S.inv.phA?'여':''}${S.inv.phB?'남':''} · 숨은방 ${S.revK||'-'}(${hidKey()}) 찾은방문 ${S.hidV??'-'} · 다침 ${S.hurt?'O':'-'} · 기도당김 ${S.pullV===visit()?'O':'-'}`}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
applyOpt();titleRefresh();
