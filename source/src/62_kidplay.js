/* ---- 62 child plays, adults read ----
   지우는 신부·수녀와 놀면서 이 집이 다정하게 보여 주는 모습을 본다. 놀이와 장면 하나마다 그림일기에 한 줄이 생긴다.
   어른 루트에서는 방문이 거듭될수록 같은 쪽이 원래 집 책상(부모)이나 지구대 팩스(경찰)에 나타난다.
   아이는 해석하지 않는다. 어른 루트의 수칙서·일지와 맞춰 봐야 뜻이 드러난다.
   놀이 7: 손뼉(organ) 붕대 세기(tree) 거울 시계(gclock) 자리 카드(table) 레이스 깃(knit) 숨바꼭질(2층) 개구리 다리(stones)
   장면 5: 손님 케이크, 수녀의 리본, 회색 어른, 11시 40분, 사진 두 장 */
const KD=[
 {id:'clap',cv:0,av:1,t:'수녀님이랑 손뼉 놀이를 했다. 짝 짝 짜악 짝 짜악. 종 칠 때도 이렇게 친대.'},
 {id:'cake',cv:0,av:1,t:'손님 케이크에는 설탕을 안 넣는다. 오래 있는 손님한테만 넣어 준대.'},
 {id:'band',cv:1,av:1,t:'신부님 나무에 붕대를 감았다. 내가 숫자를 썼다. 올 때마다 숫자가 커진다.'},
 {id:'clock',cv:1,av:1,t:'우리집 시계는 거울 나라 시계다. 12에서 빼면 된다.'},
 {id:'night',cv:1,av:2,t:'밤에 괘종이 울렸다. 11시 40분. 수녀님이 이 시간엔 어른 손님이 온대.'},
 {id:'photo',cv:1,av:2,t:'수녀님이 사진 두 장을 그 방에 넣었다. 우리집 애들 사진이 아니다.'},
 {id:'seat',cv:2,av:2,t:'식탁 자리를 놓았다. 손님 자리는 수녀님 옆. 카드는 수녀님이 나중에 쓴대.'},
 {id:'lace',cv:2,av:2,t:'수녀님이 내 깃을 뜬다. 접으면 똑같아야 한대. 꽃은 두 개만.'},
 {id:'gray',cv:2,av:3,t:'울타리 밖에 방울 소리 나는 아저씨가 있었다. 수녀님이 보지 말랬다.'},
 {id:'ribbon',cv:2,av:3,t:'수녀님 리본 안에 영 자가 있다. 비밀이랬다.'},
 {id:'frog',cv:3,av:3,t:'늪 건너는 노래를 배웠다. 뒤돌아보면 안 된다.'},
 {id:'hat',cv:3,av:3,t:'⟦I⟧네 방을 찾았다. 2층에서 왼쪽으로만 가면서 이름 없는 문을 셌다. 문고리에 경찰 모자가 걸려 있었다. 아직 젖어 있었다.'}];
const KDORD=['첫','두','세','네','다섯'];
const kdLine=(e,v)=>({id:'k_'+e.id,a:`우리집 ${KDORD[Math.min(4,v)]} 번째. ${e.t}`});
function kdAdd(id){S.kd=S.kd||{};if(S.kd[id]==null)S.kd[id]=visit();if(CH())try{kdArchAdd(id,S.kd[id])}catch(e){}}
const kdSort=l=>l.map((e,i)=>[e,i]).sort((x,y)=>(x[0].cv-y[0].cv)||(x[1]-y[1])).map(x=>x[0]);   // 나중에 붙은 일기도 방문 순서대로
const kdAdult=()=>{const a=kdArch();return kdSort(KD.filter(e=>visit()>=e.av||a[e.id]!=null))};
const kdChild=()=>{const a=kdArch();return kdSort(KD.filter(e=>(S.kd&&S.kd[e.id]!=null)||a[e.id]!=null))};
const kdV=e=>S.kd&&S.kd[e.id]!=null?S.kd[e.id]:kdArch()[e.id]!=null?kdArch()[e.id]:e.cv;
const KH=h=>{S.hol=Math.max(0,Math.min(100,S.hol+h))};
if(typeof __X!=='undefined')__X.KD=KD;

// 그림일기: 아이는 쓴 만큼, 부모는 방문이 거듭될수록. 경찰은 팩스 사본
{const L0=DOCS.diary.lines;DOCS.diary.lines=()=>{const a=L0();if(!S)return a;
  if(CH())return a.concat(kdChild().map(e=>kdLine(e,kdV(e))));
  if(S.route==='parent')return a.concat(kdAdult().map(e=>kdLine(e,kdV(e))));return a}}
DOCS.kdiary={t:'그림일기 사본',src:'home',lines:()=>[{id:'kx',a:'(팩스 첫 장, 보호자 메모) 몽유병 신고 아동 보호자가 보낸 그림일기 사본. 아이는 자고 일어나면 이걸 써 놓는다고 함.'}].concat(kdAdult().map(e=>kdLine(e,kdV(e))))};
MAPS.station.objs.push({id:'fax',x:3,y:0,n:'팩스'});
OBJ.fax=()=>{const n=kdAdult().length;if(!n)return'팩스기. 수신 대기 중. 몽유병 신고 철에 메모 한 장. 보호자가 아이 그림일기를 보내 주기로 함.';
 give('kdiary');const nw=n>(S.kdSeen|0);S.kdSeen=n;return nw?'팩스가 와 있다. 몽유병 신고 아동 보호자가 보낸 그림일기 사본. 크레파스 자국이 회색으로 뭉개져 있다. 못 보던 쪽이 섞여 있다.':'팩스 사본. 그림일기. 크레파스 자국이 회색으로 뭉개져 있다.'};
{const d0=OBJ.desk;OBJ.desk=()=>{const t=d0();if(!S||S.route!=='parent')return t;const n=kdAdult().length;if(n>(S.kdSeen|0)){S.kdSeen=n;return'그림일기가 펼쳐져 있다. 못 보던 쪽이 있다. 크레파스 가루가 손끝에 묻어난다. 아직 따뜻하다.'}return t}}
// 깨어날 때: 새 쪽이 생겼다
{const w0=wake0;wake0=function(ej){w0(ej);const up=$('up');if(!up||!S)return;
  if(CH()){if(kdChild().some(e=>S.kd&&S.kd[e.id]===visit()-1))up.insertAdjacentHTML('beforebegin','<div class="box"><div style="font-size:13px;color:#aaa">책상 위</div><div>그림일기가 펼쳐져 있다. 쓴 기억이 없는 쪽이 있다. 내 글씨다.</div></div>');return}
  if(kdAdult().length>(S.kdSeen|0))up.insertAdjacentHTML('beforebegin',`<div class="box">${S.route==='parent'?'아이 방 책상 위에 그림일기가 펼쳐져 있다.':'팩스가 한 장 와 있다는 메모가 책상에 붙어 있다.'}</div>`)}}

/* ===== 놀이 ===== */
const KQ={};
// 손뼉 놀이 (방문 1~): 수녀가 치는 박자를 따라 친다. 두 번째는 눈을 감고
const CLAP='SSLSL',CLT={S:'짝',L:'짜악'};
KQ.organ={on:()=>!S.seen.kclap,ui:()=>{const z=PZD();z.kc=z.kc||'';const r2=!!z.kcr;
  return`<p class="pzr">${r2?'"이번엔 눈 감고." 수녀님이 손을 무릎에 내려놓았다. 아까 친 대로.':'수녀님이 손뼉을 친다. "따라 해 봐." 짝 짝 짜악 짝 짜악.'}</p><p class="seq">${[...z.kc].map(c=>CLT[c]).join(' ')||'&nbsp;'}</p><div class="pzrow">${btn('kc','S','짝')}${btn('kc','L','짜악')}</div>`},
 act:(a,v)=>{const z=PZD();if(a!=='kc')return;z.kc=(z.kc||'')+v;if(z.kc.length<CLAP.length)return;const okk=z.kc===CLAP;z.kc='';
  if(!okk){z.kcr=0;return slip('손뼉이 엇나갔다. 수녀님이 처음부터 다시 쳤다.')}
  if(!z.kcr){z.kcr=1;return'"잘하네." 수녀님 눈이 가늘어졌다.'}
  S.seen.kclap=1;kdAdd('clap');KH(3);return'눈을 감고 쳤다. 다 치고 눈을 뜨자 수녀님이 웃고 있었다. "종 칠 때도 이렇게 쳐." 성당 쪽에서 종이 한 번 울린 것 같았다.'}};
// 붕대 세기 (방문 2~): 신부가 세다 하나를 빼먹는다. 아이가 센 수를 붕대 끝에 쓴다
const KNUM=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열','열하나','열둘','열셋','열넷'];
const kband=()=>(typeof BAND!=='undefined'?BAND:[0,5,7,11,13])[Math.min(4,visit())];
function kbandText(n){const sk=Math.min(n-1,3+visit()%2),o=[];let s=0;for(let i=1;i<=n;i++){s+=i===sk?2:1;o.push('한 바퀴. "'+KNUM[Math.min(14,s)]+'."')}return o.join(' ')}
KQ.tree={on:()=>visit()>=1&&S.seen.kbandV!==visit(),ui:()=>{const z=PZD();const n=kband();if(z.kbN==null)z.kbN=1;
  return`<p class="pzr">신부님이 개나리 부목에 붕대를 감는다. 감으면서 센다.<br>${kbandText(n)}<br>"몇 바퀴였죠? ${KNM('⟦K이가⟧')} 써 줘요."</p>${stepper('kb',z.kbN,'')}<div class="pzrow">${btn('kbok',0,'붕대 끝에 크레파스로 쓴다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='kb'){z.kbN=Math.max(1,Math.min(14,(z.kbN||1)+ +v));return}
  if(a!=='kbok')return;const n=kband();if(z.kbN!==n){z.kbN=1;return slip('신부님이 숫자를 보고 고개를 갸웃했다. 붕대를 풀어 처음부터 다시 감았다.')}
  S.seen.kbandV=visit();kdAdd('band');KH(4);return`붕대 끝에 ${n}을 꾹꾹 눌러 썼다. 신부님이 숫자를 한참 내려다보았다. "${KNM('⟦K이가⟧')} 맞아요." 나무 쪽에서 가지 하나가 뚝, 하고 제자리를 찾는 소리가 났다.`}};
// 거울 시계 (방문 2~): 진짜 시계로 8시 20분. 거꾸로 붙은 숫자로 맞춘다 (짧은 바늘 4, 긴 바늘 8)
KQ.gclock={on:()=>visit()>=1&&!S.seen.kclock,ui:()=>{const z=PZD();z.kk=z.kk||{h:12,m:12};
  return`<p class="pzr">"우리집 시계는 거울 나라 시계야." 숫자가 전부 거꾸로 붙어 있다. 수녀님이 잘 시간을 맞춰 달랬다. 진짜 시계로 8시 20분.</p><p class="pzh">짧은 바늘이 가리키는 숫자</p>${stepper('kh',z.kk.h,'')}<p class="pzh">긴 바늘이 가리키는 숫자</p>${stepper('km',z.kk.m,'')}<div class="pzrow">${btn('kkok',0,'바늘을 놓는다','go')}</div>`},
 act:(a,v)=>{const z=PZD();z.kk=z.kk||{h:12,m:12};const r=x=>((x-1+12)%12)+1;
  if(a==='kh'){z.kk.h=r(z.kk.h+ +v);return}if(a==='km'){z.kk.m=r(z.kk.m+ +v);return}
  if(a!=='kkok')return;if(!(z.kk.h===4&&z.kk.m===8))return slip('괘종이 엉뚱한 때 울렸다. 수녀님이 시계 유리를 손바닥으로 덮었다.');
  S.seen.kclock=1;kdAdd('clock');KH(3);return'바늘을 놓자 괘종이 여덟 번 울렸다. "잘했어." 수녀님이 시계 유리를 앞치마로 닦았다. 창밖은 아직 낮이다.'}};
// 자리 카드 (방문 3~): 아이용 조건. 빈 카드는 손님 자리
const KSEATN=['신부님','수녀님','이서','민희','나','빈 카드'];
KQ.table={on:()=>visit()>=2&&!S.seen.kseat,ui:()=>{const z=PZD();z.ks=z.ks||[-1,-1,-1,-1,-1,-1];
  const sb=i=>`<button data-a="ks" data-v="${i}" class="${i===0?'head':i===3?'foot':''}"><b>${SEATL[i]}</b>${z.ks[i]<0?'·':KSEATN[z.ks[i]]}</button>`;
  return`<p class="pzr">수녀님이 자리 카드를 놓자고 했다.<br>신부님은 창을 등진 머리 자리.<br>수녀님은 신부님 오른편.<br>나는 신부님과 마주 본다.<br>이서는 민희보다 신부님 가까이.<br>빈 카드는 수녀님 옆.</p>
  <div class="seat">${sb(0)}${sb(5)}${sb(1)}${sb(4)}${sb(2)}${sb(3)}</div><p class="pzh">자리를 누를 때마다 카드가 바뀐다.</p><div class="pzrow">${btn('ksok',0,'카드를 다 놓았다','go')}</div>`},
 act:(a,v)=>{const z=PZD();z.ks=z.ks||[-1,-1,-1,-1,-1,-1];
  if(a==='ks'){const i=+v;let n=z.ks[i];do{n=n+1>5?-1:n+1}while(n>=0&&z.ks.includes(n));z.ks[i]=n;return}
  if(a!=='ksok')return;if(z.ks.join()!==SEATA.join())return slip('수녀님이 카드 한 장을 말없이 옮겼다. 다시 놓아 보라는 뜻이다.');
  S.seen.kseat=1;kdAdd('seat');KH(4);return'카드를 다 놓았다. 수녀님이 빈 카드를 집어 앞치마 주머니에 넣었다. "이건 이따가 쓸 거야."'}};
// 레이스 깃 (방문 3~, 태팅 K1 뒤): 내 깃. 접으면 꼭 맞고, 꽃은 둘, 떨어지게, 고리끼리 붙지 않게
const KLACEF={0:0,1:1,7:0};
KQ.knit={on:()=>visit()>=2&&PZD().done.k1&&!S.seen.klace,ui:()=>{const z=PZD();z.kl=z.kl||[0,1,-1,-1,-1,-1,-1,0];
  return`<p class="pzr">수녀님이 내 깃을 뜨고 있다. 남은 자리 무늬는 나더러 고르랬다.<br>"접으면 꼭 맞아야 해."<br>"꽃은 두 개만. 서로 떨어지게."<br>"고리끼리는 붙지 않아."</p>
  <div class="lace">${z.kl.map((m,i)=>KLACEF[i]!=null?`<button class="fix" disabled aria-label="이미 뜬 무늬">${LACE[m]}</button>`:`<button data-a="kl" data-v="${i}" aria-label="빈 자리">${m<0?'':LACE[m]}</button>`).join('')}</div>
  <p class="pzh">○ 고리 · ∿ 사슬 · ✿ 꽃. 빈 자리를 누르면 무늬가 바뀐다.</p><div class="pzrow">${btn('klok',0,'다 골랐다','go')}</div>`},
 act:(a,v)=>{const z=PZD();z.kl=z.kl||[0,1,-1,-1,-1,-1,-1,0];
  if(a==='kl'){const i=+v;if(KLACEF[i]!=null)return;z.kl[i]=z.kl[i]>=2?-1:z.kl[i]+1;return}
  if(a!=='klok')return;if(z.kl.join()!==LACEA.join())return slip('수녀님이 깃을 반으로 접어 보더니 고개를 저었다.');
  S.seen.klace=1;kdAdd('lace');KH(5);return'마지막 고리를 짓자 수녀님이 깃을 내 목에 대 보았다. 꼭 맞았다. 안쪽 매듭에 내 이름이 떠 있다. 첫 고리 쪽 실은 누렇게 바래 있었다.'}};
// 개구리 다리 (방문 4~): 디딤돌 다섯, 개구리 둘씩. 다 건너면 아이들이 늪 건너는 노래를 가르쳐 준다
KQ.stones={on:()=>visit()>=3&&!S.seen.kfrog,ui:()=>{const z=PZD();z.kf=z.kf||['L','L','','R','R'];
  return`<p class="pzr">물 위로 디딤돌 다섯 개만 나와 있다. 왼쪽 둘에 초록 개구리, 오른쪽 둘에 갈색 개구리. 아이들이 덤불 뒤에서 본다. "자리 바꿔 봐. 개구리는 앞으로만 가. 한 칸 가거나, 하나를 뛰어넘어."</p><div class="pzg" style="grid-template-columns:repeat(5,1fr)">${z.kf.map((f,i)=>btn('kf',i,f==='L'?'초록':f==='R'?'갈색':'·',f?'':'emp')).join('')}</div><div class="pzrow">${btn('kfr',0,'처음 자리로')}</div>`},
 act:(a,v)=>{const z=PZD();z.kf=z.kf||['L','L','','R','R'];
  if(a==='kfr'){z.kf=['L','L','','R','R'];return slip('개구리들을 처음 자리로 몰아 놓았다. 손이 젖었다.')}
  if(a!=='kf')return;v=+v;const s=z.kf,f=s[v];if(!f)return;const d=f==='L'?1:-1;let to=-1;
  if(s[v+d]==='')to=v+d;else if(s[v+d]&&s[v+2*d]==='')to=v+2*d;if(to<0||to>4)return'그 개구리는 지금 갈 데가 없다.';s[to]=f;s[v]='';
  if(s.join()==='R,R,,L,L'){S.seen.kfrog=1;kdAdd('frog');KH(3);return'개구리들이 자리를 바꿔 앉자, 덤불 뒤에서 아이들이 노래를 불렀다. 늪 건너는 노래라고 했다. 건널 때는 뒤돌아보면 안 된대. 마지막 소절에서 다들 동시에 입을 다물었다.'}}};
for(const k in KQ){const p0=PZ[k],q=KQ[k];PZ[k]={ui:()=>CH()&&q.on()?q.ui():p0?p0.ui():'',act:(a,v)=>CH()&&q.on()?q.act(a,v):p0?p0.act(a,v):undefined}}
// 아이가 보는 물건 글
const KOBJ={
 organ:()=>S.seen.kclap?'풍금. 건반 뚜껑 위에 손자국이 둘. 내 손이랑 수녀님 손.':'풍금. 수녀님이 의자에 앉아 손바닥을 비비고 있다.',
 tree:()=>visit()<1?'개나리. 부목에 붕대가 감겨 있다. 붕대 끝이 깨끗하다.':S.seen.kbandV===visit()?'개나리. 붕대 끝에 내 글씨로 '+kband()+'.':'개나리. 신부님이 붕대 한 롤을 들고 서 있다.',
 gclock:()=>'괘종시계. 숫자가 전부 거울처럼 뒤집혀 붙어 있다.'+(S.seen.kclock?' 바늘이 잘 시간에 가 있다.':''),
 table:()=>visit()<2?'식탁. 의자가 많다. 내 의자만 조금 낮다.':S.seen.kseat?'식탁. 자리 카드가 놓여 있다. 수녀님 옆 자리만 비어 있다.':'식탁. 자리 카드 상자가 놓여 있다.',
 stones:()=>visit()<3?'늪가 디딤돌. 물에 잠겨 있다. 개구리 소리만 난다.':S.seen.kfrog?'늪가 디딤돌. 개구리들이 자리를 바꿔 앉았다.':'늪가 디딤돌. 다섯 개만 물 위에 나와 있다. 개구리가 네 마리.'};
for(const k in KOBJ){const o0=OBJ[k]||(()=>''),f=KOBJ[k];OBJ[k]=()=>CH()?f():o0()}

/* ===== 숨바꼭질 (방문 4~): 아이들 규칙대로 세면 ⟦I⟧네 방이 열린다 ===== */
{const r0=revN;revN=function(){if(CH())return S.seen.hideV===visit()?10:999;return r0()}}
{const e0=enterR2;enterR2=function(rid,t){e0(rid,t);if(!CH()||rid!=='last'||S.seen.khat)return;S.seen.khat=1;kdAdd('hat');KH(-10);
  say('아무도 숨어 있지 않았다. 문고리 안쪽에 경찰 모자가 걸려 있다. 챙 끝에서 물이 똑, 똑 떨어진다.')}}
{const t0=talk;talk=function(id){if(!CH())return t0(id);
 if((id==='kidA'||id==='kidB')&&visit()>=3&&S.seen.hideV!==visit()&&!S.seen.khat)return choices('아이','숨바꼭질 하자. 네가 술래야. 2층 복도에서 왼쪽으로만 가. 이름 없는 문만 세. 열 번째 문이야.',[['좋아.',()=>{S.seen.hideV=visit();say('아이들이 계단 위로 뛰어 올라갔다. 발소리가 2층 복도 끝에서 뚝 끊겼다.')}],['안 할래.',()=>say('아이들이 서로 마주 보고 웃었다.')]]);
 if(id==='figure')return choices('','울타리 너머 길에 회색 어른이 서 있다. 얼굴이 잘 보이지 않는다. 발목에서 방울 소리가 난다.',[
  ['손을 흔든다',()=>end('발견됨',ENDC['발견됨'])],
  ['못 본 척한다',()=>{S.seen.figV=visit();KH(6);kdAdd('gray');say('고개를 돌렸다. 등 뒤에서 수녀님 목소리가 났다. "보지 마." 다시 보니 울타리 너머에는 개나리만 흔들리고 있었다.');render()}]]);
 return t0(id)}}

/* ===== 장면: 조건이 맞으면 한 번씩 ===== */
const nunAt=()=>npcs().find(n=>n.id==='nun');
const KSC=[
 {id:'cake',c:r=>(S.phase===1||S.phase===3)&&r==='kit',h:2,t:'수녀님이 케이크를 두 판 굽는다. 한 판에만 설탕을 넣고, 다른 판은 그냥 화덕에 밀어 넣었다. "그건 손님 거야."'},
 {id:'photo',c:r=>visit()>=1&&S.phase===3&&(r==='hallS'||r==='corr1'),h:-8,t:'안쪽 복도 끝에서 수녀님이 닫힌 방 문을 연다. 앞치마에 사진 두 장을 품고 있다. 무대 위 여자아이, 놀이터 남자아이. 문이 닫혔다.'},
 {id:'night',c:r=>visit()>=1&&S.phase===5&&r==='guest',h:-6,t:'괘종이 울렸다. 바늘이 12시 20분을 가리킨다. 거울 나라 시계니까, 11시 40분. 창유리에 2층 불빛이 하나씩 비친다. 문틈으로 수녀님이 들여다보았다. "이 시간엔 어른 손님이 와. 자."'},
 {id:'ribbon',c:()=>{const n=nunAt();return visit()>=2&&(S.phase===0||S.phase===4)&&n&&Math.abs(n.x-S.x)+Math.abs(n.y-S.y)<=2},h:3,t:'수녀님이 흔들의자 옆에 앉아 토슈즈 리본을 다시 감는다. 리본 안쪽에 실로 수놓은 글자가 하나 보였다. 영. 수녀님이 리본 끝을 입에 물고 나를 보았다. "비밀이야."'}];
{const st=step;step=function(nx,ny){st(nx,ny);if(!CH()||!S||S.dead||S.esc||S.map!=='u1')return;const r=roomAt(M(),S.x,S.y),rid=r&&r.id;
 const e=KSC.find(e=>!(S.kd&&S.kd[e.id]!=null)&&e.c(rid));if(!e)return;kdAdd(e.id);KH(e.h);say(e.t)}}
if(typeof __X!=='undefined')Object.assign(__X,{kdAdd,kband,KSC,revN:()=>revN()});
