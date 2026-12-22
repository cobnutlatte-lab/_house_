/* ---- 69 방문 구조와 두 이름 (1.7)
   어른 루트(부모·경찰)
   · 퍼즐이 방문마다 조금씩 열린다. 첫 방문에 다 열리지 않는다
   · 방문마다 한 번은 꼭 겪는 장면
       2번째: 저녁 기도 / 3번째: 아침 식사의 깨진 접시(수녀가 「수환」) / 4번째: 신부가 수녀를 「유영」이라 부름 / 5번째: 식탁의 내 자리
   · 진짜로 데리고 나가려면 두 이름. 사진(무대 위 여자아이·놀이터 남자아이)에 이름이 붙는다
   · 이름은 알되 부르지 않는다. 입에 올리면 규칙 위반: 수녀는 무례, 신부는 주사. 진짜 엔딩도 사라진다
   · 사진 뒷면의 본래 이름(지훈·은혜)은 깨진 글자. 끝까지 읽으면 지워진다: 엔딩도 기록도 남지 않는다 */

const ADLT=()=>S&&!CH()&&(S.route==='parent'||S.route==='police');
const NB=()=>F('nunName')&&F('priName')&&!F('called');

// 1) 퍼즐 열리는 방문 (0 = 첫 방문)
const GATE={organ:1,frames:1,shoes:1,line:1,gtable:1,moths:1,cframe:1,c_cab:2,c_rope:2,mbag:2,files:1,mapw:1,evlog:2};
const GATEL={organ:'뚜껑에 자물쇠가 걸려 있다. 열쇠 구멍에 레이스 실이 감겨 있다.',frames:'액자들이 벽에 단단히 붙어 있다. 아직은 움직이지 않는다.',shoes:'아래 칸 문이 끼어서 열리지 않는다.',
 line:'빨랫줄이 비어 있다. 아직 빨래를 널 때가 아니다.',gtable:'찻잔이 다 엎어져 있다. 쪽지 같은 건 없다.',moths:'촛대에 초가 없다.',cframe:'액자 유리에 김이 서려 글씨가 보이지 않는다.',
 c_cab:'약장 문에 붕대가 감겨 있다. 풀 수 있는 매듭이 아니다.',c_rope:'종 줄이 높이 감아올려져 있다. 손이 닿지 않는다.',mbag:'가방이 잠겨 있다. 신부가 열쇠를 목에 걸고 다닌다.',
 files:'문서고 문이 안에서 걸려 있다. 다음에 다시 와 봐야겠다.',mapw:'지도 앞에 서류 상자가 쌓여 있다. 오늘은 손댈 수 없다.',evlog:'반출 대장은 반장 책상 서랍 안이다. 오늘은 잠겨 있다.'};
const PGATE={line:2,shoes:2,gtable:2};          // 경찰은 두 번째 방문이 무거워서 셋을 세 번째로
const CGATE={knit:1,reg:1,moths:1,blocks:2};       // 아이 루트도 방문마다 나눠 열린다
const CGATEL={knit:'수녀님 바구니에 실이 다 감겨 있다. 오늘은 뜨개질을 안 하나 보다.',reg:'금전등록기 서랍이 안 열린다. 가게 놀이는 다음에 하자고 했다.',moths:'촛대가 높은 데 올려져 있다. 손이 안 닿는다.',blocks:'블록 상자가 선반 맨 위에 있다. 키가 조금 모자란다.'};
const gateOf=id=>ADLT()?(S.route==='police'&&PGATE[id]!=null?PGATE[id]:GATE[id]):(S&&CH()?CGATE[id]:null);
const gated=id=>{const g=gateOf(id);return g!=null&&visit()<g};
const gateL=id=>CH()?CGATEL[id]:GATEL[id];
for(const id of new Set([...Object.keys(GATE),...Object.keys(CGATE),...Object.keys(PGATE)])){const p=PZ[id];if(!p)continue;const u0=p.ui;p.ui=(...a)=>gated(id)?'':u0(...a);const a0=p.act;p.act=(...a)=>gated(id)?undefined:a0(...a);
 const o0=OBJ[id];if(o0)OBJ[id]=(...a)=>{const t=o0(...a);return gated(id)?t+' '+gateL(id):t}}

// 2) 이름: 수칙서의 바뀐 글자는 「유, 영, 아」(49에서). 성 없는 이름
{const i=KW.findIndex(w=>w.k==='name');if(i>=0)KW[i]={...KW[i],n:'유영',c:()=>F('nunName'),nunRude:true,
 nun:'(웃음이 굳는다. 셔틀이 손에서 떨어진다) …… (주우려고 고개를 숙였다가 들었을 때, 수녀가 서 있던 자리에 아무도 없다. 등 뒤에서 발끝 소리가 한 번)',
 priest:'(웃음이 사라진다. 눈을 깜빡이지 않는다) 그 이름은 자매님 거예요. 손님이 입에 올릴 이름이 아니에요. (다리를 끌며 한 걸음 다가온다)'}}
KW.push({k:'name2',n:'수환',c:()=>F('priName'),nunRude:true,
 nun:'(발끝이 바닥에 붙는다. 표정이 굳는다) …… (눈을 한 번 감았다 뜨자 수녀가 없다. 2층에서 아이들 소리가 뚝 그쳤다)',
 priest:'(눈을 깜빡이지 않는다. 한참 뒤에) 자매님이 그랬구나. (주머니에 손을 넣는다) 손님, 잠깐만 이리 와 볼래요. 금방 끝나요.'});
// 이름을 입에 올리면: 진짜로 데리고 나갈 수 없게 되고, 신부는 주사를 들고 온다
{const k0=kwAsk;kwAsk=function(id){k0(id);for(const b of $('talk').querySelectorAll('.kwp'))if(b.dataset.k==='name'||b.dataset.k==='name2')b.addEventListener('click',()=>{S.seen.called=1;if(id==='priest')S.pendAnger=1},true)}}
{const a2=afterStep;afterStep=function(){if(S&&S.pendAnger&&!document.querySelector('.sheet.on')&&!S.esc&&!S.dead&&S.map==='u1'){S.pendAnger=0;S.decl=Math.max(1,S.decl|0);startChase();return}return a2()}}

// 사진에 이름이 붙는다. 그 아래 본래 이름은 깨진 글자. 읽어 낸 사람은 지워진다
const BRK='▒▒';
{const s0=sheet;sheet=function(id,...r){const out=s0(id,...r);if(id==='inv')try{invPost()}catch(e){}return out}}
function invPost(){{const sh=$('inv')&&$('inv').classList.contains('on')?$('inv'):document.querySelector('.sheet.on');if(!sh||!ADLT())return;
 for(const el of sh.querySelectorAll('.slot, .it, li, span, div')){if(el.children.length)continue;const t=el.textContent.trim();
  if(/^무대 위 여자아이$/.test(t))el.textContent='무대 위 여자아이'+(F('nunName')?' · 유영':'')+' ('+BRK+')';
  if(/^놀이터의? 남자아이$/.test(t))el.textContent=t+(F('priName')?' · 수환':'')+' ('+BRK+')'}
 if((S.inv.phA||S.inv.phB)&&!sh.querySelector('#phBack')){const b=document.createElement('button');b.className='ch';b.id='phBack';b.textContent='사진 뒷면을 본다';const cl=[...sh.querySelectorAll('button')].find(x=>x.textContent.trim()==='닫기');if(cl)(cl.closest('div')&&cl.closest('div')!==sh?cl.closest('div'):cl).before(b);else sh.appendChild(b);b.onclick=photoBack}}}
function photoBack(){choices('사진 뒷면','뒷면에 연필 글씨가 두 자. 물에 번진 것처럼 뭉개져 있다. '+BRK+'. 앞면의 아이 얼굴과 같은 손으로 쓴 것 같다. 오래 들여다보면 읽힐 것 같다. 읽지 않는 게 좋겠다는 생각이 먼저 든다.',[
 ['사진을 넣어 둔다',()=>say('사진을 뒤집어 넣었다. 뭉개진 글자가 눈 안쪽에 남았다.')],
 ['끝까지 읽는다',()=>choices('사진 뒷면',BRK+'. 획이 하나씩 제자리로 돌아온다. 2층 아이들 소리가 뚝 그쳤다. 절뚝이는 소리와 발끝 소리가 동시에 멈췄다. 집 전체가 숨을 참는다.',[
   ['그만둔다',()=>{S.hol=Math.min(100,S.hol+8);say('사진을 엎었다. 그래도 집 안은 한참 조용했다.')}],
   ['읽는다',vanish]])]])}
{const w0=bgmWant;bgmWant=function(){return window.URI_VANISH?null:w0()}}
function vanish(){S.dead=true;clearInterval(walking);try{closeSheets()}catch(e){}try{store.del(SAVE_K)}catch(e){}
 const el=document.createElement('div');el.id='vanish';el.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:9800;background:#000;color:#d8d2c6;display:flex;align-items:center;justify-content:center;padding:32px;font:17px/2 "Noto Serif KR",serif;text-align:center;opacity:0;transition:opacity 1.6s';
 el.innerHTML=`<div><p style="margin:0 0 1.4em">${BRK}.</p><p style="margin:0;opacity:.0;transition:opacity 2s .9s" id="vn2">읽었다.</p></div>`;document.body.appendChild(el);
 requestAnimationFrame(()=>{el.style.opacity=1;setTimeout(()=>{const p=$('vn2');if(p)p.style.opacity=.75},400)});
 window.URI_VANISH=1;
 setTimeout(()=>{el.onclick=()=>{try{store.del(SAVE_K)}catch(e){}location.reload()};el.insertAdjacentHTML('beforeend','<span style="position:absolute;bottom:28px;left:0;right:0;font-size:12px;opacity:.35">　</span>')},3500)}

// 3) 방문마다 한 번씩 겪는 장면
const SP=k=>(S.seen.sp=S.seen.sp||{})[k+visit()];
const SPset=k=>{(S.seen.sp=S.seen.sp||{})[k+visit()]=1};
const npc=id=>npcs().find(n=>n.id===id);
function setPiece(){if(!ADLT()||S.map!=='u1'||S.esc||S.chase||S.dead||document.querySelector('.sheet.on')||$('cdim').classList.contains('on'))return;
 const v=visit(),pr=npc('priest'),nu=npc('nun');
 // 2번째 방문: 저녁 기도 (신부·수녀가 거실에 있을 때 가까이)
 if(v>=1&&!SP('pray')&&S.phase===4&&pr&&DIST(pr,S)<=4){SPset('pray');clearInterval(walking);
  return choices('저녁 기도','모두 손을 모았다. 신부가 기도를 시작한다. 아이들이 따라 외운다. 따라 외우지는 마십시오.',[
   ['눈을 감는다',()=>say('눈을 감았다. 기도가 길다. 발끝 소리가 내 둘레를 한 바퀴 돌았다. 두 바퀴. 세 바퀴째에 멈췄다. 바로 뒤에서. 기도가 끝날 때까지 거기 있었다.')],
   ['실눈을 뜬다',()=>{S.hol=Math.min(100,S.hol+3);say('실눈을 떴다. 아이들은 다 눈을 감고 있다. 신부만 눈을 뜨고 나를 보고 있다. 웃으면서. 기도를 외우는 동안 한 번도 눈을 깜빡이지 않았다. 수녀는 신부를 보고 있었다.')}]])}
 // 3번째 방문: 아침 식사, 깨진 접시. 수녀가 신부를 「수환」이라 부른다
 if(v>=2&&!F('priName')&&S.phase===1&&pr){const d=DIST(pr,S);
  if(d<=5){SPset('plate');S.seen.priName=1;clearInterval(walking);
   return say('접시가 떨어져 깨졌다. 신부가 웃으며 조각을 줍는다. 손가락에서 피가 맺힌다. 수녀의 얼굴에서 웃음이 사라졌다. "수환." 처음 듣는 목소리였다. 돌아보니 수녀가 서 있던 자리에 아무도 없다. 2층에서 발끝 소리가 한 번. 신부는 계속 웃으며 피를 핥았다. 수환. 놀이터의 남자아이 얼굴이 떠올랐다. 이름을 묻지 마십시오. 부르는 것은 더더욱.')}
  if(!SP('plateFar')){SPset('plateFar');return say('부엌 쪽에서 접시 깨지는 소리. 누가 누구를 불렀다. 여기까지는 들리지 않았다.')}}
 // 4번째 방문: 신부가 수녀를 「유영」이라 부른다 (두 소리가 한꺼번에 다가올 때, 또는 정원에서 종탑에 노출됐을 때는 아래 저격 쪽에서)
 if(v>=3&&!SP('yy')&&pr&&nu&&DIST(nu,S)<=3&&DIST(pr,S)<=5){SPset('yy');const had=F('nunName');S.seen.nunName=1;clearInterval(walking);
  return say('수녀가 나를 본다. 셔틀이 멈췄다. 눈을 떼지 않는다. 신부가 다리를 끌며 내 앞으로 왔다. 웃지 않았다. 눈을 깜빡이지 않았다. "유영." 수녀가 고개를 숙였다. 다시 실을 감는다.'+(had?' 수칙서에서 본 그 글자들이다.':' 유영. 무대 위 여자아이 얼굴이 떠올랐다.'))}
 // 5번째 방문: 식탁에 내 자리
 if(v>=4&&!SP('seat')&&(S.phase===1||S.phase===3)){const r=roomAt(M(),S.x,S.y);if(r&&/kit|dine|liv/.test(r.id)){SPset('seat');S.hol=Math.min(100,S.hol+6);
  return say('식탁에 의자가 하나 늘었다. 방석이 놓여 있다. 그 앞 접시에 케이크 한 조각. 냄새가 달다. 수녀가 의자를 빼 주며 처음으로 내게 웃었다. 앉지 않았다. 등 뒤에서 아이들 말소리가 뚝 그쳤다.')}}}
// 4번째 방문: 2층 소리가 그친다(수칙 13·12). 계단홀에서 오래 서 있으면 두 소리가 등 뒤까지 온다
function hush(){if(!ADLT()||S.map!=='u1'||S.esc||S.chase||S.dead)return;const r=roomAt(M(),S.x,S.y),v=visit();
 if(S.hush){S.hush.t++;if(!r||r.id!=='hallS'){S.hush=null;return say('계단홀을 벗어나자 2층 소리가 다시 시작됐다. 아까보다 한 명 많다.')}
  if(S.hush.t===3)say('절뚝이는 소리와 발끝 소리가 동시에 다가온다.');
  if(S.hush.t>=6){S.hush=null;S.hol=Math.min(100,S.hol+10);clearInterval(walking);return say('바로 등 뒤에서 두 소리가 멈췄다. 숨소리가 목덜미에 닿는다. 돌아보지 않았다. 한참 뒤에, 아주 천천히 멀어졌다. 2층에서 아이들이 다시 웃었다.')}return}
 if(v>=3&&!SP('hush')&&r&&r.id==='hallS'&&!document.querySelector('.sheet.on')){SPset('hush');S.hush={t:0};say('2층 아이들 말소리가 뚝 그쳤다. 계단 위가 조용하다.')}}
// 5번째 방문: 들어오자마자 정원 벤치 옆
function lastBench(){if(ADLT()&&visit()>=4&&!SP('bench')&&S.map==='u1'){SPset('bench');say('벤치 옆에 작은 신발이 한 켤레 가지런히 놓여 있다. 내 아이 신발이다. 끈이 리본 모양으로 묶여 있다. 2층 창 하나에 불이 켜져 있다.')}}
{const a0=afterStep;afterStep=function(){a0();try{lastBench();hush();setPiece()}catch(e){}}}
// 정원 노출(4번째 방문부터): 바늘 대신 신부가 막아선다. 한 번만
{const a1=afterStep;afterStep=function(){if(ADLT()&&visit()>=3&&!SP('shield')&&S.map==='u1'&&S.phase===2&&!S.hurt&&!S.esc&&!S.chase&&(S.exp|0)>=8){SPset('shield');S.exp=0;const had=F('nunName');S.seen.nunName=1;clearInterval(walking);
  say('종탑 창이 번쩍였다. 그 순간 신부가 내 앞을 막아섰다. 다리를 끌면서도 빨랐다. 종탑을 올려다본다. 눈을 깜빡이지 않는다. "유영." 종탑의 빛이 꺼졌다. 신부가 돌아보며 웃었다. "다음엔 안 막아 줘요."'+(had?'':' 유영. 무대 위 여자아이 얼굴이 떠올랐다.'));return}
 return a1()}}

// 4) 엔딩: 두 이름을 알아야 진짜로 데리고 나간다
ENDS.police.splice(1,0,'되찾았지만');
const CALL='등 뒤에서 누가 다정하게 아이를 불렀다. 돌아보지 않았다. 사진 두 장을 앞면이 위로 오게 물에 띄웠다. 무대 위 여자아이, 놀이터 남자아이. 그 이름들은 끝내 입 밖에 내지 않았다. 등 뒤의 발소리가 사진 쪽으로 멀어졌다. ';
{const e0=end;end=function(t,body,go){if(go||!S||S.dead||!ADLT())return e0(t,body,go);
 if(S.route==='parent'){if(t==='되찾음'&&!NB())return e0('되찾았지만','늪을 건넜다. 아이의 손을 꼭 쥐고. 등 뒤에서 누가 다정하게 아이를 불렀다. 나는 돌아보고 말았다. 집에 온 뒤로 아이는 가끔 밤에 현관 앞에 서 있다. 맨발로.');
  if(t==='되찾음')return e0(t,CALL+body,go);return e0(t,body,go)}
 if(S.route==='police'&&['되찾음','되찾았지만','늪에서 놓침'].includes(t)){const j=S.docs.includes('journal')&&S.seen.wetOff;if(!j)return e0(t,body,go);
  if(!NB()){S.halfP=1;return e0('되찾았지만','아이 손을 잡고 늪을 건넜다. 등 뒤에서 누가 다정하게 아이를 불렀다. 돌아보고 말았다. 아이는 집으로 돌아갔다. 한 달 뒤 같은 주소로 신고가 들어왔다. 밤마다 아이가 현관 앞에 맨발로 서 있다고.')}
  if(S.hidV!=null&&S.seen.hat)return e0('지나간 이름',CALL+NM('일지 마지막 장의 이름도 불렀다. ⟦G⟧. 품 안의 아이가 고개를 들었다. 건너편에 닿았을 때 내 팔에는 젖은 경찰 모자 하나가 안겨 있었다. 안쪽 테이프가 떨어져 있었다.'));
  return e0('발견',CALL+'개구리 소리에 맞춰 디딤돌을 밟으며, 일지에 적힌 대로 아이 이름을 불렀다. 아이는 끝내 뒤를 돌아보지 않았다. 눈을 떴을 때에는 순찰차 옆이었다. 아이가 내 소매 끝을 쥐고 있었다.')}
 return e0(t,body,go)}}

if(typeof __X!=='undefined')__X.pace={GATE,NB,setPiece};

// 사람이 아닌 제목(저녁 기도, 사진 뒷면)에는 빈 초상 동그라미를 띄우지 않는다
{const c0=choices;choices=function(who,text,opts){c0(who,text,opts);const w=String(who||'');if(w&&!/수녀|신부|엄마|아빠|아이|삼촌/.test(w)){const el=document.querySelector('#talk .portrait');if(el)el.remove()}}}
