/* ---- 60 child route: 지우 plays. No threat. Puzzles K1–K5 make the house prettier (홀림 up), K6–K7 are dull and lonely
   and bring it down. Endings: 귀가 (name tag from this trip, 홀림 under 50, swamp outside 정원 놀이), 2층 방 (홀림 85+ at
   bedtime, or the fifth trip), 발견됨 (wave at the gray adult beyond the garden fence, third trip on), 종탑 (the swamp
   during 정원 놀이), 잘못은 고칠 수 있어 (closed room door twice). */
const CH=()=>!!S&&S.route==='child';
// adult puzzles stay out of the child's way; the child has its own on the same objects
for(const k of Object.keys(PZ)){const p=PZ[k],u=p.ui;p.ui=()=>CH()?'':u()}
const HOLC=h=>Math.max(0,Math.min(100,h));
const KP={};
const kAdd=(k,v)=>{S.hol=HOLC(S.hol+v)};
// K1 태팅 바구니: 2, 1, 3, 4, 7, ? (앞 두 칸을 더한다)
KP.knit={ui:()=>{const z=PZD();if(z.done.k1)return'';z.k1n=z.k1n||1;
  return`<p class="pzr">수녀님 레이스. 작은 고리가 한 칸마다 2, 1, 3, 4, 7개로 늘었다. 다음 칸은 내가 뜬다.</p>${stepper('n',z.k1n,'개')}<div class="pzrow">${btn('ok',0,'고리를 뜬다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='n'){z.k1n=Math.max(1,Math.min(20,z.k1n+ +v));return}
  if(a==='ok'){if(z.k1n===11){z.done.k1=1;kAdd(0,8);return'열한 개를 떴다. 고개를 들자 소파 팔걸이에, 장식장 위에, 식탁 끝에 레이스 받침이 하나씩 놓여 있었다. 아까는 없었다.'}
   return slip('고리가 엉켰다. 수녀님이 말없이 풀어 주었다.')}}};
// K2 금전등록기: 380원 두 조각에 1000원, 거스름돈 240원(50원은 못 씀)을 가장 적은 동전으로
KP.reg={ui:()=>{const z=PZD();if(z.done.k2)return'';z.k2=z.k2||[];const sum=z.k2.reduce((a,b)=>a+b,0);
  return`<p class="pzr">케이크 가게 놀이. 손님 신부님이 380원짜리 케이크 두 조각을 고르고 1000원을 냈다. 거스름돈을 동전 가장 적게 준다.</p><div class="pzrow">${btn('c',100,'100원')}${btn('c',50,'50원')}${btn('c',10,'10원')}</div><p class="pzh">접시: ${z.k2.length?z.k2.join(' + ')+' = '+sum+'원':'비어 있음'}</p><div class="pzrow">${btn('ok',0,'거스름돈을 준다','go')}${btn('clr',0,'접시를 비운다')}</div>`},
 act:(a,v)=>{const z=PZD();z.k2=z.k2||[];if(a==='c'){if(z.k2.length<12)z.k2.push(+v);return}if(a==='clr'){z.k2=[];return}
  if(a==='ok'){const sum=z.k2.reduce((a,b)=>a+b,0);if(sum===240&&z.k2.length===6){z.done.k2=1;kAdd(0,8);return'"딱 맞네요." 신부님이 동전을 하나씩 세어 주머니에 넣었다. 땡. 빈 진열장 칸마다 모형 케이크가 채워졌다.'}
   z.k2=[];return sum===240?'"맞긴 맞는데, 주머니가 무거워요." 신부님이 동전을 돌려주었다.':'"어, 이건 아닌 것 같은데요." 신부님이 동전을 돌려주었다.'}}};
// K3 인형 극장: 판 셋을 하루 순서로. 마지막 판 자리는 비어 있다
const K3B=['아침: 다 같이 기도','낮: 정원 놀이','밤: 2층 방에 불이 켜짐'];
KP.puppet={ui:()=>{const z=PZD();if(z.done.k3)return'';z.k3=z.k3||[];const ord=[1,2,0];
  return`<p class="pzr">인형극 장면 판. 하루 순서대로 무대에 꽂는다.</p><div class="pzg" style="grid-template-columns:1fr">${ord.map(i=>btn('b',i,K3B[i],z.k3.includes(i)?'sel':'')).join('')}</div><p class="pzh">꽂은 판 ${z.k3.length} / 3</p>`},
 act:(a,v)=>{const z=PZD();z.k3=z.k3||[];if(a!=='b')return;v=+v;if(z.k3.includes(v))return;
  if(v!==z.k3.length){z.k3=[];return slip('판이 순서에 안 맞는다. 다 빼고 처음부터.')}z.k3.push(v);
  if(z.k3.length===3){z.done.k3=1;kAdd(0,6);return'막이 올라갔다 내려왔다. 판 꽂이 맨 끝에 한 칸이 더 있다. 그 칸에 꽂을 판은 상자 어디에도 없다. 뒷면에 지운 글씨 자국만 있다. 집에 가'}}};
// K4 블록 상자: 마주 보는 두 모서리가 막힌 6×6 바닥. 두 칸 블록으로는 끝내 다 못 채운다
KP.blocks={ui:()=>{const z=PZD();if(z.done.k4)return'<p class="pzh">1층 한 칸이 비어 있다. 맞는 블록이 없다.</p>';if(!z.k4){z.k4=Array(36).fill(0);z.k4[0]=-1;z.k4[35]=-1;z.k4s=-1;z.k4n=0}
  return`<p class="pzr">우리집 바닥을 블록으로 덮는다. 블록 하나가 두 칸이다. 붙은 두 칸을 차례로 누른다.</p><div class="pzg" style="grid-template-columns:repeat(6,1fr)">${z.k4.map((c,i)=>c<0?'<button disabled class="emp">×</button>':btn('t',i,c?'■':'',(c?'up':'')+(z.k4s===i?' sel':''))).join('')}</div><p class="pzh">놓은 블록 ${z.k4n}</p><div class="pzrow">${btn('stop',0,'그만 쌓는다')}${btn('clr',0,'다 무너뜨린다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='t'){v=+v;if(z.k4[v])return;if(z.k4s<0){z.k4s=v;return}const s=z.k4s;z.k4s=-1;const adj=(s%6===v%6&&Math.abs(s-v)===6)||(Math.floor(s/6)===Math.floor(v/6)&&Math.abs(s-v)===1);
   if(!adj||s===v)return;z.k4[s]=z.k4[v]=1;z.k4n++;
   const free=[];z.k4.forEach((c,i)=>{if(!c)free.push(i)});const can=free.some(i=>free.includes(i+6)||(i%6<5&&free.includes(i+1)));
   if(!can){z.done.k4=1;return free.length?'더 놓을 데가 없다. 빈칸이 '+free.length+'개 남았는데 서로 붙어 있지 않다. 내 방에서 가져온 블록은 조금 크다.':''}return}
  if(a==='stop'){if(z.k4n<4)return'아직 몇 개 안 놓았다.';z.done.k4=1;return'아무리 돌려 놓아도 한 칸이 남을 것 같다. 1층 그 자리만 비워 두었다. 내 방에서 가져온 블록은 조금 크다.'}
  if(a==='clr'){z.k4=null;return'블록이 무너졌다. 소리가 집 안에 오래 남았다.'}}};
// K5 문틀 눈금: 키를 잰다 (방문마다 한 번)
KP.marks={ui:()=>S.seen.k5V===visit()?'':`<div class="pzrow">${btn('m',0,'문틀에 등을 대고 키를 잰다','go')}</div>`,
 act:a=>{if(a!=='m')return;S.seen.k5V=visit();S.seen.k5=(S.seen.k5|0)+1;kAdd(0,10);return'신부님이 내 정수리에 연필을 대고 줄을 그었다. 일곱 줄 아래에 새 줄이 하나 생겼다. 옆에 이름 쓰는 칸이 비어 있다. "방이 다 되면 써요."'}};
// K6 칠판·팻말: 흩어진 글자로 내 이름. 방문마다 글자가 섞이고 하나씩 흐려진다
const K6D=['이','서','민','희','선','재','주','은','준','집','가','우','지'];
function k6tiles(){const v=visit(),n=4+v*2,pool=[...KN()];const d=K6D.filter(c=>!KN().includes(c));for(let i=0;i<n;i++)pool.push(d[(i*5+v*3)%d.length]);
 return pool.map((c,i)=>[c,(i*7+v*11)%97]).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
KP.tags={ui:()=>{if(S.seen.k6V===visit())return'<p class="pzh">이름표: '+KN()+'.</p>';const z=PZD();z.k6=z.k6||'';const t=k6tiles(),v=visit();
  return`<p class="pzr">팻말 상자의 나무 글자. 내 이름을 맞춘다.</p><div class="pzg" style="grid-template-columns:repeat(4,1fr)">${t.map((c,i)=>`<button data-a="t" data-v="${i}" style="${KN().includes(c)&&v>=1?'opacity:'+Math.max(.25,1-v*.2):''}">${c}</button>`).join('')}</div><p class="pzh">이름표: ${z.k6||'…'}</p><div class="pzrow">${btn('ok',0,'이름표를 건다','go')}${btn('clr',0,'다시')}</div>`},
 act:(a,v)=>{const z=PZD();z.k6=z.k6||'';if(a==='t'){if(z.k6.length<KN().length+2)z.k6+=k6tiles()[+v];return}if(a==='clr'){z.k6='';return}
  if(a==='ok'){if(z.k6===KN()){z.k6='';S.seen.k6V=visit();S.seen.k6=(S.seen.k6|0)+1;kAdd(0,-15);return[...KN()].join(', ')+'. 팻말에 글자를 꽂았다. 정원이 조금 덜 예뻐 보였다. 꽃 색이 한 겹 벗겨진 것 같았다. 이름표를 주머니에 넣었다.'}
   z.k6='';return'그건 내 이름이 아니다. …아닌 것 같다.'}}};
KP.board={ui:()=>KP.tags.ui(),act:(a,v)=>KP.tags.act(a,v)};
// K7 원래 집 냉장고: 가정통신문의 빈 확인란 (방문마다 한 번)
KP.fridge={ui:()=>S.seen.k7V===visit()?'':`<div class="pzrow">${btn('look',0,'확인란을 들여다본다','go')}</div>`,
 act:a=>{if(a!=='look')return;S.seen.k7V=visit();kAdd(0,-10);return'학부모 확인 칸이 비어 있다. 엄마 글씨가 들어갈 자리다. 한참 보고 있으니 냉장고 소리가 크게 들렸다. 꽃 냄새가 잠깐 멀어졌다.'}};
for(const k in KP){const a0=PZ[k];PZ[k]={ui:()=>CH()?KP[k].ui():a0?a0.ui():'',act:(a,v)=>CH()?KP[k].act(a,v):a0?a0.act(a,v):undefined}}

// what the child sees
const CHT={
 knit:()=>'수녀님 태팅 바구니. 북 끝에 레이스가 반쯤 매달려 있다. 고리 수를 세어 보았다.',
 reg:()=>'금전등록기. 누르면 땡 소리가 난다. 옆 진열장이 '+(PZD().done.k2?'모형 케이크로 꽉 찼다.':'군데군데 비어 있다.'),
 puppet:()=>'인형 극장. 막이 반쯤 걷혀 있다. 장면 판이 상자에 꽂혀 있다.',
 blocks:()=>'블록 상자. 우리집 바닥을 쌓다 만 자리가 있다.',
 marks:()=>'문틀에 키를 잰 눈금. 이서, 민희, 선재, 박영, 선우, 주은, 준.'+(S.seen.k5?' 맨 아래에 이름 없는 줄이 '+S.seen.k5+'개.':''),
 board:()=>'칠판에 삐뚤빼뚤 "우리집". 맨 아래 한 줄은 지우개로 문질러 놓았다.',
 tags:()=>'팻말 상자. 꽃 이름 팻말 사이에 나무 글자가 흩어져 있다.',
 lamp:()=>S.hol>=85?'꽃 전구가 처음 보는 색으로 켜져 있다. 2층 어딘가에서 같은 색 불이 하나 켜졌다.':S.hol>=70?'꽃 전구가 보라색이다. 예쁘다.':S.hol>=45?'꽃 전구가 분홍색이다.':'꽃 전구가 주황색이다. 유리가 조금 차갑다.',
 gbed:()=>{sleepAskC();return'손님 방 침대. 이불이 깔려 있다.'},
 kbed:()=>{sleepAskC();return'내 침대. 베개 밑에 사진은 없다.'},
 pbed:()=>'엄마 아빠 침대. 엄마 쪽 베개가 축축하다.',
 mail:()=>'현관문 앞. 엄마가 혼자 나가면 안 된다고 했다.',
 hstair:()=>'엘리베이터. 혼자 타면 안 된다.',
 fridge:()=>(give('notice'),'냉장고 문에 가정통신문이 붙어 있다. 학부모 확인 칸이 비어 있다.'),
 desk:()=>(give('diary'),'내 그림일기. 크레파스가 눌어붙었다. 문서에 추가했다.'),
 cal:()=>S.days?'달력에 엄마가 동그라미를 쳤다. 동그라미가 '+(visit()+1)+'개다.':'달력에 빨간 동그라미 하나.',
 fam:()=>S.stage>=4?'가족사진. 내 얼굴만 햇볕에 바랜 것처럼 흐리다.':'가족사진. 바닷가에서 찍은 거다.',
 htable:()=>'식탁. 내 의자가 식탁 밑에 반만 들어가 있다.',
 umodel:()=>'우리집 모형. 2층 창 하나에 불이 그려져 있다.'+(S.hol>=70?' 들여다보니 그 창 안에 침대가 있다.':''),
 toys:()=>'장난감 상자. 토끼 인형이 맨 위에 엎드려 있다. 귀를 엄마가 꿰매 주었다.'
};
const OBJ0c={};for(const k in CHT){OBJ0c[k]=OBJ[k]||(()=>'');const f=CHT[k];OBJ[k]=()=>CH()?f():OBJ0c[k]()}

// sleep and wake
function sleepAskC(){const inU=S.map==='u1';choices('',inU?'이불이 포근하다. 눈을 감으면 엄마 목소리가 날 것 같기도 하다.':'눈을 감으면 꽃 냄새가 먼저 올 것 같다.',[['잔다',()=>inU?bedU():enterU()],['안 잔다',()=>say('눈을 떴다.')]])}
function bedU(){if(S.hol>=85)return end('2층 방',ENDC['2층 방']);wake(false)}
const enterU6=enterU;enterU=function(){if(!CH())return enterU6();
 if(visit()>=5)return end('2층 방','눈을 뜨니 2층 복도였다. 끝방 문이 열려 있었다. 문패에 내 이름이 적혀 있었다. 이번에는 아무도 나를 데리러 오지 않았다. 데리러 올 필요가 없었으니까.');
 const first=!S.entered;S.map='u1';S.x=10;S.y=27;S.phase=0;S.esc=null;S.carry=false;S.inClosed=false;S.entered=true;S.scN=0;S.scAt=S.steps;KIDV=S.kidv!=null?!!S.kidv:true;SCid='';render();
 say(first?'꽃 냄새가 먼저 왔다. 정원 벤치였다. 키 큰 신부님이 잡고 있던 내 손을 놓으며 웃었다. "다 왔어요." 신부님은 다리를 끌며 먼저 집 안으로 들어갔다.':'눈을 뜨니 정원 벤치였다. 이번에는 아무도 손을 잡고 있지 않았다. 길이 저절로 기억났다.')};
const WAKEC=['엄마가 울었다. 일주일 동안 어디 갔었냐고 했다.','현관에 내 실내화가 진흙투성이로 놓여 있다. 엄마가 아무 말도 안 했다.','선생님이 가정통신문을 또 주었다. 엄마가 냉장고에 붙였다.','엄마가 내 방 문 앞에서 잔다. 문틈으로 숨소리가 들린다.','아빠가 내 키를 쟀다. 문틀 눈금이 하나 늘었는데, 이름을 안 썼다.'];
const wake06=wake0;wake0=function(ej){if(!CH())return wake06(ej);
 S.rev=0;S.revK=null;S.days+=7;S.stage=Math.min(7,S.stage+1);S.map='home';S.x=10;S.y=2;S.esc=null;S.carry=false;S.inClosed=false;
 $('fade').innerHTML=`<p style="margin:0;font-size:22px;line-height:1.5">눈을 떴다.<br>내 방 침대다.</p><div class="box"><div style="font-size:13px;color:#aaa">달력</div><div style="font-size:36px;font-weight:700">+7일</div><div style="color:#ccc">하룻밤 잤을 뿐인데</div></div><div class="box"><div style="font-size:13px;color:#aaa">그동안</div><div>${WAKEC[(visit()-1)%WAKEC.length]}</div></div><button id="up" class="go">일어난다</button>`;
 show('fade');$('up').onclick=()=>{show('play');render();say('내 방. 저녁이다. 집 안이 조용하다.')}};
const ce6=checkEject;checkEject=function(){if(CH()){S.hol=HOLC(S.hol);return}return ce6()};
const as6=afterStep;afterStep=function(){if(CH())return;return as6()};

// who is in the house: 지우 is the player, so no 지우 token; a gray adult can stand beyond the fence from the third trip
const npcs6=npcs;npcs=function(){const a=npcs6();if(!CH())return a;const b=a.filter(n=>n.id!=='child');
 if(S.map==='u1'&&S.phase===2&&visit()>=2&&S.seen.figV!==visit()&&!S.esc)b.push({id:'figure',x:13,y:29,n:'어른'});return b};
{const t0=talk;talk=function(id){if(!CH())return t0(id);
 if(id==='figure')return choices('','울타리 너머 길에 회색 어른이 서 있다. 얼굴이 잘 보이지 않는다. 이쪽을 보고 있는 것 같다.',[
  ['손을 흔든다',()=>end('발견됨',ENDC['발견됨'])],
  ['못 본 척한다',()=>{S.seen.figV=visit();S.hol=HOLC(S.hol+6);say('고개를 돌렸다. 다시 보니 울타리 너머에는 개나리만 흔들리고 있었다.');render()}]]);
 if(id==='kidA'||id==='kidB'){const n=(S.talks.kidA||0)+(S.talks.kidB||0);S.talks[id]=(S.talks[id]||0)+1;return choices('아이',kidAddr(KIDC[(n*3+(id==='kidB'?4:0))%KIDC.length],id,holT()),[['응.',null]])}
 const pool=DLGC[id].filter(e=>e.c()),fr=pool.filter(e=>!S.used.has(e));const d=(fr.length?fr:pool).sort((a,b)=>b.p-a.p)[0];S.used.add(d);S.talks[id]=(S.talks[id]||0)+1;
 choices(holT()>=2?(id==='nun'?'엄마':'아빠'):NAMES[id]+'님',d.t(),d.o)}}
const KIDC=['새로 왔어? 여기 케이크 진짜 맛있어. 매일 나와.','2층에 네 방 생기면 문패 달아 줄게. 우리 방엔 다 있어.','닫힌 방은 만지면 안 돼. 만지면 수녀님이 고쳐 줘야 돼.','종탑에서 신부님이 우리 다 봐. 그래서 안 무서워.','늪 쪽은 가지 마. 개구리가 이름 물어봐. 대답 못 하면 못 건너.','너 집 어딨어? …난 까먹었어. 괜찮아.','수녀님 레이스 세어 봐. 맨날 고리가 늘어.','인형극 할래? 근데 마지막 장면은 없어. 원래 없어.','키 재 봤어? 우리는 이제 안 커.'];
const DLGC={nun:[
 {p:9,c:()=>!S.talks.nun,t:()=>'"왔구나. 손 씻고 와. 오늘은 빵이 잘 구워졌어." (수녀님이 레이스에서 눈을 떼지 않는다.)',o:[['수녀님, 여기 어디예요?',ok('"우리집이지." 수녀님이 실을 한 번 감았다. "손 씻고 와."')],['네.',ok('수녀님이 고개를 끄덕였다. 레이스 고리가 하나 늘었다.',3)]]},
 {p:8,c:()=>S.phase===5,t:()=>'"잘 시간이야. 손님 방 침대에 이불 깔아 뒀어."',o:[['네.',ok('수녀님이 계단 쪽을 한 번 보고, 손님 방 쪽으로 턱짓했다.')],['2층에서 자면 안 돼요?',ok('"아직." 수녀님이 내 이마를 쓸어 주었다. "방이 다 되면."',4)]]},
 {p:7,c:()=>S.warned,t:()=>'"그 방 문은 만지면 안 돼. 오빠가 싫어해."',o:[['왜요?',ok('"싫어하니까." 수녀님이 레이스를 끝까지 당겼다. 실이 팽팽해졌다.')],['안 만질게요.',ok('"착하다."',3)]]},
 {p:7,c:()=>S.seen.k6V===visit(),t:()=>'"그 이름표, 어디서 났어?" (수녀님이 내 주머니를 보았다.)',o:[['내 이름이에요.',ok('"알아." 수녀님이 손을 내밀었다가 거뒀다. "잃어버리지 마."',-3)],['몰라요.',ok('수녀님이 고개를 끄덕였다. 주머니 속 이름표 귀퉁이가 조금 흐려진 것 같았다.',4)]]},
 {p:6,c:()=>S.hol>=70,t:()=>'"우리 아이, 졸려?"',o:[['엄마, 나 여기서 자도 돼요?',ok('수녀님이 한참 나를 보았다. "…그럼. 방이 거의 다 됐어."',8)],['수녀님, 나 집에 갈래요.',ok('"여기가 집이야." 수녀님이 웃었다. 웃는 얼굴이 조금 늦게 왔다.',-6)]]},
 {p:5,c:()=>S.phase===1,t:()=>'"다 먹어. 남기면 신부님이 드셔. 신부님은 단 거 드시면 안 돼."',o:[['신부님 아파요?',ok('"아니." 수녀님이 빵을 반으로 갈라 큰 쪽을 내 접시에 올렸다.')],['다 먹을게요.',ok('수녀님이 내 머리에 붙은 실밥을 떼어 주었다.',4)]]},
 {p:4,c:()=>S.hol>=45,t:()=>'"엄마 보고 싶어?"',o:[['네.',ok('수녀님은 대답 대신 레이스를 내 무릎에 덮어 주었다. 따뜻했다.',-3)],['…',ok('"여기도 엄마 있어." 수녀님은 말해 놓고 입을 다물었다.',5)]]},
 {p:0,c:()=>true,t:()=>'"응." (수녀님이 레이스를 뜬다. 고리가 하나 는다.)',o:[['…',null]]}],
priest:[
 {p:9,c:()=>!S.talks.priest,t:()=>'"다 왔어요. 이제 무섭지 않죠?" (신부님이 무릎을 굽혀 눈높이를 맞춘다. 한쪽 다리가 늦게 따라 굽는다.)',o:[['여기 어디예요?',ok('"⟦K이가⟧ 오고 싶었던 데요." 신부님이 웃었다. 대답이 아닌 것 같은데 고개가 끄덕여졌다.',3)],['다리 아파요?',ok('"이건 옛날 거예요." 신부님이 바짓단을 내렸다.')]]},
 {p:8,c:()=>visit()>=1,t:()=>'"이번엔 혼자 왔네요. 길 기억했어요?"',o:[['꿈에서 왔어요.',ok('"꿈이 길을 잘 아네요." 신부님이 웃었다.',3)],['신부님이 안 데리러 왔어요.',ok('"이제 안 데리러 가도 되니까요." 신부님이 지팡이를 고쳐 짚었다.')]]},
 {p:7,c:()=>S.seen.k5V===visit(),t:()=>'"키 쟀어요? 눈금 옆에 이름은 나중에 같이 써요."',o:[['지금 쓰면 안 돼요?',ok('"방이 다 되면요." 신부님이 연필을 주머니에 넣었다.',3)],['네.',ok('신부님이 내 정수리에 손바닥을 얹었다. 따뜻하고 무거웠다.',5)]]},
 {p:6,c:()=>S.hol>=70,t:()=>'"⟦K이는⟧ 여기 와서 한 번도 안 울었어요."',o:[['아빠, 나 계속 있어도 돼요?',ok('신부님이 눈을 감았다 떴다. "…수녀님한테 물어봐요."',6)],['엄마가 울었어요.',ok('신부님이 대답하지 않았다. 대신 내 옷깃을 바로 세워 주었다.',-5)]]},
 {p:5,c:()=>S.phase===2,t:()=>'"종탑에 올라가면 다 보여요. ⟦K이⟧ 집도요."',o:[['우리 집도요?',ok('"그럼요. 여기서 다 보여요." 신부님은 정원 쪽만 가리켰다.',4)],['안 갈래요.',ok('"그래요. 다음에." 신부님이 종탑을 올려다보았다.')]]},
 {p:0,c:()=>true,t:()=>'"응, ⟦K이⟧." (신부님이 웃는다.)',o:[['…',null]]}]};

// overheard scenes about guests and the police are not for the child
for(const sc of SCENES)if(['rudeTalk','guest','cake2','police','visits'].includes(sc.id)){const c0=sc.c;sc.c=()=>!CH()&&c0()}

// the swamp: a name from this trip and a quiet head get the child across; the tower sees it in 정원 놀이
const step6=step;step=function(nx,ny){
 if(CH()&&S.map==='u1'&&!S.esc&&ny===0&&!S.dead){
  if(S.phase===2)return end('종탑',ENDC['종탑']);
  if(S.seen.k6V===visit()&&S.hol<50)return end('귀가',ENDC['귀가']);
  say(S.seen.k6V!==visit()?'늪이 발목을 붙잡았다. 개구리들이 이름을 묻는 것처럼 운다. 대답할 이름이 떠오르지 않는다.':'물이 따뜻하다. 건너편보다 등 뒤가 더 밝다. 발을 뺐다.');if(S.y>3)S.y=3;render();return}
 step6(nx,ny)};
const ENDC={
 '귀가':'이름표를 꼭 쥐고 늪에 발을 넣었다. 개구리들이 이름을 물었다. ⟦K⟧. 소리 내어 대답하자 발이 빠지지 않았다. 눈을 떴을 때에는 내 방 침대였다. 책상 위 우리집 모형의 창은 모두 꺼져 있었다. 실내화 바닥에 진흙이 말라 붙어 있었다.',
 '2층 방':'수녀님 손을 잡고 2층으로 올라갔다. 복도 끝에 처음 보는 방. 문패에 내 이름이 적혀 있었다. 꽃 전구가 처음 보는 색으로 켜졌다. "잘 자, 우리 아이." 천장 무늬는 어디서 본 것 같은데, 어디서였는지는 생각나지 않았다.',
 '발견됨':'손을 흔들었다. 울타리 너머 회색 어른이 그 자리에 주저앉았다. 뒤에서 수녀님이 내 이름을 불렀다. 처음으로 대답하지 않았다.',
 '종탑':'늪으로 가는 길에 종탑 꼭대기가 한 번 반짝였다. 돌아보니 정원 끝에서 신부님이 손을 내밀고 있었다. "길 잃었어요?" 따뜻한 손이었다. 그다음은 기억나지 않는다.',
 '잘못은 고칠 수 있어':'닫힌 방에 두 번째로 손을 댔다. 토슈즈 소리와 절뚝이는 소리가 등 뒤에서 멎었다. 수녀님이 내 손을 감싸 쥐었다. 차가운 손이었다. "괜찮아. 잘못은 고칠 수 있어."'};
const end6=end;end=function(t,body,go){if(CH()&&ENDC[t])return end6(t,ENDC[t],true);return end6(t,body,go)};
