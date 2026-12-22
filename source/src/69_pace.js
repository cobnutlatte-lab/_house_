/* ---- 69 방문 구조와 두 이름 (1.7)
   어른 루트(부모·경찰)
   · 퍼즐이 방문마다 조금씩 열린다. 첫 방문에 다 열리지 않는다
   · 방문마다 한 번은 꼭 겪는 장면
       2번째: 저녁 기도 / 3번째: 아침 식사의 깨진 접시(수녀가 「수환」) / 4번째: 신부가 수녀를 「유영」이라 부름 / 5번째: 식탁의 내 자리
   · 진짜로 데리고 나가려면 두 이름. 사진(무대 위 여자아이·놀이터 남자아이)에 이름이 붙는다
   · 이름은 한 번씩 부를 수 있다: 수녀(무례 직전, 기존) · 신부(주사 추격) */

const ADLT=()=>S&&!CH()&&(S.route==='parent'||S.route==='police');
const NB=()=>F('nunName')&&F('priName');

// 1) 퍼즐 열리는 방문 (0 = 첫 방문)
const GATE={organ:1,frames:1,shoes:1,line:1,gtable:1,moths:1,cframe:1,c_cab:2,c_rope:2,mbag:2,files:1,mapw:1,evlog:2};
const GATEL={organ:'뚜껑에 자물쇠가 걸려 있다. 열쇠 구멍에 레이스 실이 감겨 있다.',frames:'액자들이 벽에 단단히 붙어 있다. 아직은 움직이지 않는다.',shoes:'아래 칸 문이 끼어서 열리지 않는다.',
 line:'빨랫줄이 비어 있다. 아직 빨래를 널 때가 아니다.',gtable:'찻잔이 다 엎어져 있다. 쪽지 같은 건 없다.',moths:'촛대에 초가 없다.',cframe:'액자 유리에 김이 서려 글씨가 보이지 않는다.',
 c_cab:'약장 문에 붕대가 감겨 있다. 풀 수 있는 매듭이 아니다.',c_rope:'종 줄이 높이 감아올려져 있다. 손이 닿지 않는다.',mbag:'가방이 잠겨 있다. 신부가 열쇠를 목에 걸고 다닌다.',
 files:'문서고 문이 안에서 걸려 있다. 다음에 다시 와 봐야겠다.',mapw:'지도 앞에 서류 상자가 쌓여 있다. 오늘은 손댈 수 없다.',evlog:'반출 대장은 반장 책상 서랍 안이다. 오늘은 잠겨 있다.'};
const gated=id=>ADLT()&&GATE[id]!=null&&visit()<GATE[id];
for(const id in GATE){const p=PZ[id];if(!p)continue;const u0=p.ui;p.ui=(...a)=>gated(id)?'':u0(...a);const a0=p.act;p.act=(...a)=>gated(id)?undefined:a0(...a);
 const o0=OBJ[id];if(o0)OBJ[id]=(...a)=>{const t=o0(...a);return gated(id)?t+' '+GATEL[id]:t}}

// 2) 이름: 수칙서의 바뀐 글자는 「유, 영, 아」(49에서). 성 없는 이름
{const i=KW.findIndex(w=>w.k==='name');if(i>=0)KW[i]={...KW[i],n:'유영',c:()=>F('nunName')}}
KW.push({k:'name2',n:'수환',c:()=>F('priName'),
 nun:'(발끝이 바닥에 붙는다. 웃음이 굳는다) 그 이름은 내 거예요. (다시 웃는다) 손님이 부를 이름이 아니에요.',
 priest:'(눈을 깜빡이지 않는다. 한참 뒤에) 자매님이 그랬구나. (다시 웃는다) 잊어 주세요. 금방 잊혀요.'});

// 사진에 이름이 붙는다
{const i0=inv;inv=function(){i0();const sh=document.querySelector('.sheet.on');if(!sh)return;
 for(const el of sh.querySelectorAll('.slot, .it, li, span, div')){if(el.children.length)continue;
  if(F('nunName')&&/^무대 위 여자아이$/.test(el.textContent.trim()))el.textContent='무대 위 여자아이 · 유영';
  if(F('priName')&&/^놀이터의? 남자아이$/.test(el.textContent.trim()))el.textContent=el.textContent.trim()+' · 수환'}}}

// 신부의 주사 추격: 수환을 알면 한 번 멈춘다
{const c0=chaseTick;chaseTick=function(){if(S.chase&&F('priName')&&!F('priUsed')&&ADLT()){S.seen.priUsed=1;S.chase=null;S.hurt=null;S.refusedV=visit();
  say('뒤로 손이 뻗어 오는 순간, 그 이름이 먼저 나왔다. 수환. 절뚝이는 소리가 멎었다. 돌아보니 신부가 주사기를 든 채 서 있다. 눈을 깜빡이지 않는다. 한참 뒤에 웃었다. "자매님이 그랬구나." 다시는 그 이름이 통하지 않을 것 같다.');render();return}
 return c0()}}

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
   return say('접시가 떨어져 깨졌다. 신부가 웃으며 조각을 줍는다. 손가락에서 피가 맺힌다. 수녀의 얼굴에서 웃음이 사라졌다. "수환." 처음 듣는 목소리였다. 돌아보니 수녀가 서 있던 자리에 아무도 없다. 2층에서 발끝 소리가 한 번. 신부는 계속 웃으며 피를 핥았다. 수환. 놀이터의 남자아이 얼굴이 떠올랐다.')}
  if(!SP('plateFar')){SPset('plateFar');return say('부엌 쪽에서 접시 깨지는 소리. 누가 누구를 불렀다. 여기까지는 들리지 않았다.')}}
 // 4번째 방문: 신부가 수녀를 「유영」이라 부른다 (두 소리가 한꺼번에 다가올 때, 또는 정원에서 종탑에 노출됐을 때는 아래 저격 쪽에서)
 if(v>=3&&!SP('yy')&&pr&&nu&&DIST(nu,S)<=3&&DIST(pr,S)<=5){SPset('yy');const had=F('nunName');S.seen.nunName=1;clearInterval(walking);
  return say('수녀가 나를 본다. 셔틀이 멈췄다. 눈을 떼지 않는다. 신부가 다리를 끌며 내 앞으로 왔다. 웃지 않았다. 눈을 깜빡이지 않았다. "유영." 수녀가 고개를 숙였다. 다시 실을 감는다.'+(had?' 수칙서에서 본 그 글자들이다.':' 유영. 무대 위 여자아이 얼굴이 떠올랐다.'))}
 // 5번째 방문: 식탁에 내 자리
 if(v>=4&&!SP('seat')&&(S.phase===1||S.phase===3)){const r=roomAt(M(),S.x,S.y);if(r&&/kit|dine|liv/.test(r.id)){SPset('seat');S.hol=Math.min(100,S.hol+6);
  return say('식탁에 의자가 하나 늘었다. 방석이 놓여 있다. 그 앞 접시에 케이크 한 조각. 냄새가 달다. 수녀가 의자를 빼 주며 처음으로 내게 웃었다. 앉지 않았다. 등 뒤에서 아이들 말소리가 뚝 그쳤다.')}}}
{const a0=afterStep;afterStep=function(){a0();try{setPiece()}catch(e){}}}
// 정원 노출(4번째 방문부터): 바늘 대신 신부가 막아선다. 한 번만
{const a1=afterStep;afterStep=function(){if(ADLT()&&visit()>=3&&!SP('shield')&&S.map==='u1'&&S.phase===2&&!S.hurt&&!S.esc&&!S.chase&&(S.exp|0)>=8){SPset('shield');S.exp=0;const had=F('nunName');S.seen.nunName=1;clearInterval(walking);
  say('종탑 창이 번쩍였다. 그 순간 신부가 내 앞을 막아섰다. 다리를 끌면서도 빨랐다. 종탑을 올려다본다. 눈을 깜빡이지 않는다. "유영." 종탑의 빛이 꺼졌다. 신부가 돌아보며 웃었다. "다음엔 안 막아 줘요."'+(had?'':' 유영. 무대 위 여자아이 얼굴이 떠올랐다.'));return}
 return a1()}}

// 4) 엔딩: 두 이름을 알아야 진짜로 데리고 나간다
ENDS.police.splice(1,0,'되찾았지만');
const CALL='늪 앞에서 돌아섰다. 두 이름을 불렀다. 수환. 유영. 절뚝이는 소리와 발끝 소리가 한꺼번에 멎었다. ';
{const e0=end;end=function(t,body,go){if(go||!S||S.dead||!ADLT())return e0(t,body,go);
 if(S.route==='parent'){if(t==='되찾음'&&!NB())return e0('되찾았지만','늪을 건넜다. 아이의 손을 꼭 쥐고. 등 뒤에서 누가 다정하게 아이를 불렀다. 그쪽을 불러 세울 이름을 나는 몰랐다. 집에 온 뒤로 아이는 가끔 밤에 현관 앞에 서 있다. 맨발로.');
  if(t==='되찾음')return e0(t,CALL+body,go);return e0(t,body,go)}
 if(S.route==='police'&&['되찾음','되찾았지만','늪에서 놓침'].includes(t)){const j=S.docs.includes('journal')&&S.seen.wetOff;if(!j)return e0(t,body,go);
  if(!NB()){S.halfP=1;return e0('되찾았지만','아이 손을 잡고 늪을 건넜다. 등 뒤에서 누가 다정하게 아이를 불렀다. 불러 세울 이름을 몰랐다. 아이는 집으로 돌아갔다. 한 달 뒤 같은 주소로 신고가 들어왔다. 밤마다 아이가 현관 앞에 맨발로 서 있다고.')}
  if(S.hidV!=null&&S.seen.hat)return e0('지나간 이름',CALL+NM('일지 마지막 장의 이름도 불렀다. ⟦G⟧. 품 안의 아이가 고개를 들었다. 건너편에 닿았을 때 내 팔에는 젖은 경찰 모자 하나가 안겨 있었다. 안쪽 테이프가 떨어져 있었다.'));
  return e0('발견',CALL+'개구리 소리에 맞춰 디딤돌을 밟으며, 일지에 적힌 대로 아이 이름을 불렀다. 아이는 끝내 뒤를 돌아보지 않았다. 눈을 떴을 때에는 순찰차 옆이었다. 아이가 내 소매 끝을 쥐고 있었다.')}
 return e0(t,body,go)}}

if(typeof __X!=='undefined')__X.pace={GATE,NB,setPiece};
