/* ---- 49 the papers as puzzles ----
   부모  1 수칙서의 빠진 번호: 방문마다 번호 하나가 찢겨 없다. 그 수가 2층 복도에서 왼쪽으로 세어야 할 이름 없는 문의 수다(문 선배 메모)
         2 바뀐 수칙: 방문마다 수칙 한 줄의 한 글자가 바뀐다(2·3·4번째 방문). 바뀐 줄을 짚으면 글자가 모인다. 셋이 모이면 수녀의 이름
         3 그림일기 5월 17일: 연필로 문지르면 덧칠 아래 글씨가 조금씩 드러난다. 한 단어는 끝까지 깨진 채
         4 가정통신문 확인란: 서명하면 그 뒤로 수녀가 '학부모님'이라 부른다
   경찰  5 젖은 뒷장: 네 줄을 확인하면 뒷장이 떨어져 나오고, 내 사물함 위에서 순서대로 맞춰야 읽힌다
         6 증거물 반출 대장: 문 선배 서명이 있지만 그가 쓸 수 없었던 줄을 찾는다(일지의 날짜와 대조)
         7 숙직실 시계: 일지의 23:40에 맞추고 자면, 그날은 저녁 기도 무렵에 우리집에 닿는다 */
document.head.insertAdjacentHTML('beforeend',`<style>
#cpz .rub{font:15px/1.8 "Gaegu","Nanum Pen Script",system-ui,sans-serif;background:#f7f1e3;border:1px solid #d8c9ac;border-radius:4px;padding:10px 12px;color:#2a2420;
 background-image:repeating-linear-gradient(0deg,transparent 0 27px,#e5d8bd 27px 28px)}
#cpz .rub .gr{color:#4a4a4a;text-shadow:0 0 1px #777}
#cpz .ledger{width:100%;border-collapse:collapse;font-size:12.5px;margin:6px 0}
#cpz .ledger td{border-bottom:1px solid #d8c9ac;padding:6px 4px;vertical-align:top}
#cpz .ledger button{min-height:40px;width:100%;text-align:left;border:1px solid #cfb58c;border-radius:8px;background:#fffaf1;font:inherit;padding:4px 8px}
#cpz .pages{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}
#cpz .pages button{min-height:64px;border-radius:4px;border:1px solid #b8a98c;background:#efe6d2;font:13px/1.5 "Gaegu","Nanum Pen Script",system-ui,sans-serif;color:#3a2e28;padding:6px 8px;text-align:left;position:relative}
#cpz .pages button.on{background:#e3d6bb;color:#8a7a6a}
#cpz .pages button b{position:absolute;right:6px;top:4px;font-size:12px;color:#8a1f24}
#docs .chg{margin-top:4px}#docs .chg button{border:1px solid #8a1f24;color:#8a1f24;background:#fff;border-radius:6px;padding:4px 10px;font:inherit;font-size:13px}
#docs .letters{margin-top:10px;font:13px/1.6 system-ui,sans-serif;color:#8a7a6a}
</style>`);
const PAR=()=>S&&S.route==='parent',PO=()=>S&&S.route==='police';

/* 1 빠진 번호 */
{const L0=DOCS.agency.lines;DOCS.agency.lines=()=>{const L=L0();if(!PAR())return L;const n=revN();return L.filter(l=>l.n!==n).map(l=>chgLine(l))}}
HAND.splice(HAND.length-1,0,'번호가 빠진 자리가 있으면, 그 수만큼 세십시오. 2층 복도, 왼쪽으로. 이름 없는 문만.');

/* 2 바뀐 수칙: 방문 1·2·3(두 번째~네 번째 방문)에 한 줄씩. 바뀐 글자는 남는다 */
const CHG={1:{n:10,from:'소리는 수녀입니다',to:'소리는 유녀입니다',ch:'유'},2:{n:13,from:'것은 정상입니다',to:'것은 영상입니다',ch:'영'},3:{n:19,from:'다치지 마십시오',to:'다치지 아십시오',ch:'아'}};
function chgLine(l){let a=l.a;for(const v of[1,2,3]){const c=CHG[v];if(visit()>=v&&l.n===c.n&&a.includes(c.from))a=a.replace(c.from,c.to)}return a===l.a?l:{...l,a}}
const chgGot=()=>[1,2,3].filter(v=>S.chg&&S.chg[v]).map(v=>CHG[v].ch);
{const D0=docs;docs=function(){D0();if(!PAR()||curDoc!=='agency'||!REAL())return;const pap=document.querySelector('#docs .paper');if(!pap)return;
 if(openLine){const ed=document.querySelector('#docs .ln[data-l="'+openLine+'"] .ed');if(ed&&!ed.querySelector('.chg'))ed.insertAdjacentHTML('beforeend','<div class="chg"><button id="chgB">지난번과 달라졌다</button></div>');
  const b=$('chgB');if(b)b.onclick=e=>{e.stopPropagation();chgPick(openLine)}}
 const g=chgGot();if(g.length)pap.insertAdjacentHTML('beforeend',`<div class="letters">잉크가 마르지 않은 글자: ${g.join(' ')}${g.length<3?' ·'.repeat(3-g.length):''}</div>`)}}
function chgPick(id){S.chg=S.chg||{};const v=[1,2,3].find(v=>visit()>=v&&!S.chg[v]&&'r'+CHG[v].n===id);
 if(!v){closeSheets();return say('다시 읽어 보아도 달라진 데를 모르겠다.')}
 S.chg[v]=1;const c=CHG[v];closeSheets();
 if(chgGot().length===3){S.seen.nunName=1;return say('「'+c.from+'」이 「'+c.to+'」로 바뀌어 있다. 바뀐 글자만 잉크가 마르지 않았다. 유, 영, 아. 누가 누구를 부르는 소리다. 무대 위 여자아이 얼굴이 떠올랐다. 수칙 2번이 떠올랐다. 이름을 묻지 마십시오.')}
 say('「'+c.from+'」이 「'+c.to+'」로 바뀌어 있다. 바뀐 글자 하나만 잉크가 마르지 않았다. '+c.ch+'.')}
// 이름을 알면: 무례로 끝날 순간 한 번, 그 이름이 수녀를 멈춘다
{const r0=rude0;rude0=function(t,n){if(false&&S&&F('nunName')&&!F('nameUsed')&&S.rude+(n||1)>=2){S.seen.nameUsed=1;say(NM(t)+' 수녀가 다가오는 순간, 입에서 그 이름이 먼저 나왔다. 수녀가 처음으로 발끝을 내렸다. 한참 뒤에 셔틀을 다시 들었다. 다시는 그 이름을 부르지 못할 것 같다.');return}return r0(t,n)}}
if(typeof KW!=='undefined')KW.push({k:'name',n:'오유영',c:()=>F('nunName')&&!F('nameUsed'),
 nun:'(셔틀이 손에서 미끄러진다. 한참 뒤에, 아주 작게) 그 이름, 어디서 들었어요.',
 priest:'(웃음이 사라진다) 자매님 이름은 자매님 거예요. (다시 웃는다) 손님은 몰라도 돼요.'});

/* 3 그림일기 문지르기 (원래 집 아이 책상) */
const RUB=['5월 17일 (검은 크레파스로 덧칠됨)','5월 17일 ■■■ ■■■ ■■ ■■■■ ■■.','5월 17일 신부님이 ■■■ ■■ ■■■■ ■■.','5월 17일 신부님이 ⟦I⟧랑 ■■ ■■■■ 왔다.','5월 17일 신부님이 ⟦I⟧랑 같이 ■■■■ 왔다.','5월 17일 신부님이 ⟦I⟧랑 같이 ■■■■ 왔다. ⟦I⟧는 우리집에 먼저 살던 애다.'];
{const L0=DOCS.diary.lines;DOCS.diary.lines=()=>L0().map(l=>l.id==='d3'?{...l,a:RUB[Math.min(5,(S.pz&&S.pz.rubN)|0)]}:l)}
PZ.desk={ui:()=>{if(!PAR())return'';const n=(S.pz.rubN|0);if(n>=5)return'';
  return`<div class="rub">${esc(RUB[n]).replace(/■+/g,m=>'<span class="gr">'+m+'</span>')}</div><p class="pzh">덧칠한 크레파스 위를 연필 옆면으로 문지르면, 눌러 쓴 자국이 하얗게 떠오른다.</p><div class="pzrow">${btn('rub',0,'연필로 문지른다','go')}</div>`},
 act:a=>{if(a!=='rub')return;S.pz.rubN=(S.pz.rubN|0)+1;give('diary');
  if(S.pz.rubN>=5){S.seen.rubbed=1;return NM('마지막 줄까지 떠올랐다. 한 단어만은 아무리 문질러도 네모 속에서 나오지 않는다. ⟦I⟧는 우리집에 먼저 살던 애다.')}
  return S.pz.rubN===1?'흑연 아래로 글자의 자리만 하얗게 떠오른다.':'조금 더 떠올랐다. 종이가 얇아지는 소리가 난다.'}};

/* 4 가정통신문 확인란 (원래 집 냉장고) */
PZ.fridge={ui:()=>!PAR()||S.signed?'':`<p class="pzr">학부모 확인: (빈칸)</p><div class="pzrow">${btn('sign',0,'확인란에 서명한다')}</div>`,
 act:a=>{if(a!=='sign')return;S.signed=1;give('notice');return'확인란에 이름을 적었다. 볼펜이 한 번 헛나갔다. 다시 적었다.'}};
{const L0=DOCS.notice.lines;DOCS.notice.lines=()=>L0().map(l=>l.id==='n2'&&S.signed?{...l,a:'학부모 확인: (내 서명. 한 번 헛나간 자국)'}:l)}
{const t0=talk;talk=function(id){if(id==='nun'&&S&&S.signed&&!F('signNun')&&S.route==='parent'&&!S.esc){S.seen.signNun=1;S.hol+=6;render();
  return choices(NAMES.nun,'(셔틀을 멈춘다) 학부모님 오셨네요. (처음으로 웃는다) 확인란, 예쁘게 쓰셨더라고요.',[['…',()=>checkEject()]])}return t0(id)}}

/* 5 젖은 뒷장: 확인 넷 → 뒷장이 떨어져 나옴 → 내 사물함 위에서 순서대로 */
const WETP=[['j13','방 안은 아무것도 보이지 않았다.'],['j14','문을 닫지 못했다.'],['j15','개구리 소리가 컸다.'],['j16','주머니에 사진이 없다.']],WETSH=[2,0,3,1];
{const s0=step;step=function(nx,ny){const was=S&&S.seen.wetOff;s0(nx,ny);if(!S||S.route!=='police')return;
  if(!was&&S.seen.wetOff&&!S.seen.wetOrd){S.seen.wetOff=0;S.seen.wetLoose=1}}}   // 48이 확인 넷에 바로 풀던 것을, 떨어져 나오기만 하게 바꾼다
{const L0=DOCS.journal.lines;DOCS.journal.lines=()=>{if(S&&S.route==='police'&&S.seen.wetOff&&!S.seen.wetOrd){S.seen.wetOff=0;S.seen.wetLoose=1}
  const L=L0();return L.map(l=>WETP.some(([id])=>id===l.id)&&S.seen.wetLoose&&!S.seen.wetOrd?{id:l.id,a:'(떨어져 나온 장. 순서가 섞여 있다. 어디 평평한 데에 펼쳐 놓고 맞춰야 읽힌다.)'}:l)}}
{const m0=OBJ.mylock;OBJ.mylock=()=>PO()&&S.seen.wetLoose&&!S.seen.wetOrd?'내 사물함. 젖은 장 네 장을 사물함 위에 펼쳐 놓았다.':m0()}
PZ.mylock={ui:()=>{if(!PO()||!S.seen.wetLoose||S.seen.wetOrd)return'';const z=PZD();z.wo=z.wo||[];
  return`<p class="pzr">떨어져 나온 일지 네 장. 날짜는 번져서 읽히지 않는다. 일어난 순서대로 하나씩 짚는다.</p><div class="pages">${WETSH.map(i=>`<button data-a="pg" data-v="${i}" class="${z.wo.includes(i)?'on':''}">${esc(WETP[i][1])}${z.wo.includes(i)?'<b>'+(z.wo.indexOf(i)+1)+'</b>':''}</button>`).join('')}</div><div class="pzrow">${btn('pgx',0,'다시 섞는다')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='pgx'){z.wo=[];return}if(a!=='pg')return;const i=+v;if(z.wo.includes(i))return;z.wo.push(i);if(z.wo.length<4)return;
  if(z.wo.join()==='0,1,2,3'){S.seen.wetOrd=1;S.seen.wetOff=1;S.seen.wetLoose=0;return'장을 순서대로 겹치자 번진 잉크가 이어져 읽힌다. 그 방, 열어 둔 문, 늪, 그리고 빈 주머니.'}
  z.wo=[];return'순서가 맞지 않는다. 잉크 번진 자리가 서로 이어지지 않는다.'}};

/* 6 증거물 반출 대장 */
const LEDG=[['7월 14일 15:30','반입','문태석'],['7월 14일 23:10','반출','문태석'],['7월 22일 09:00','반출','문태석'],['8월 5일 14:20','반출','문태석'],['8월 12일 22:40','반출','(서명 대신 꽃 그림)']];
PZ.evlog={ui:()=>{if(!PO()||F('forged'))return'';
  return`<p class="pzr">사진 1매. 반납 칸은 모두 비어 있다. 문 선배의 서명이 있지만, 문 선배가 쓸 수 없었던 줄이 하나 있다.</p><table class="ledger">${LEDG.map((r,i)=>`<tr><td>${btn('lg',i,r[0]+' · '+r[1]+' · '+r[2])}</td></tr>`).join('')}</table>`},
 act:(a,v)=>{if(a!=='lg')return;const i=+v;
  if(i===2){S.seen.forged=1;S.hol=Math.max(0,S.hol-4);return'7월 22일. 문 선배는 그날 그 집에 있었다. 서명을 가까이 보니 획 끝이 레이스처럼 말려 있다. 수첩에 옮겨 적었다.'}
  if(i===4)return'서명이 없는 줄이다. 문 선배의 서명이 있는 줄 중에서 찾아야 한다.';
  return'이 날짜에는 문 선배가 여기 있었다. 일지와 맞는다.'}};
{const d0=DOCS.journal.lines;DOCS.journal.lines=()=>{const l=d0();if(F('forged'))l.push({id:'jq8',a:'(내 글씨) 반출 대장 7월 22일 줄. 문 선배는 그날 그 집에 있었다. 서명 끝이 레이스처럼 말려 있다.'});return l}}
if(typeof JV!=='undefined')JV.push(['jx',()=>F('forged'),'(반출 대장)']);

/* 7 숙직실 시계: 23:40 */
PZ.sclock={ui:()=>{if(!PO())return'';const z=PZD();z.sc=z.sc||{h:12,m:0};if(S.nightV===visit())return'<p class="pzh">벽시계가 23시 40분에서 멈춰 있다.</p>';
  return`<p class="pzr">숙직실 벽시계. 유리 뚜껑이 열린다. 바늘을 손으로 돌릴 수 있다.</p><p class="pzn">${String(z.sc.h).padStart(2,'0')}:${String(z.sc.m).padStart(2,'0')}</p><div class="pzrow">${btn('sh',1,'시 +1')}${btn('sm',10,'분 +10')}</div><div class="pzrow">${btn('sok',0,'뚜껑을 닫는다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='sh'){z.sc.h=(z.sc.h+1)%24;return}if(a==='sm'){z.sc.m=(z.sc.m+10)%60;return}
  if(a==='sok'){if(z.sc.h===23&&z.sc.m===40){S.nightV=visit();return'뚜껑을 닫자 초침이 멎었다. 23시 40분. 일지의 그 밤과 같은 시각이다. 어디선가 빵 냄새가 난다.'}return'뚜껑을 닫았다. 초침이 다시 간다.'}}};
{const s0=OBJ.sclock;OBJ.sclock=()=>PO()&&S.nightV===visit()?'벽시계. 23시 40분에서 멈춰 있다.':s0()}
{const e0=enterU;enterU=function(){const night=PO()&&S.nightV===visit();e0();if(night&&S.map==='u1'){S.nightV=-1;S.phase=4;render();say('눈을 뜨니 정원 벤치. 저녁 기도 종이 벌써 울리고 있다. 2층 창마다 불이 켜져 있다. 일지 속 그 밤의 시각이다.')}}}
if(typeof __X!=='undefined'){__X.revN=()=>revN()}
