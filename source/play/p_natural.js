// 되찾음을 지름길 없이: 위치·일과·소지품을 직접 바꾸지 않고, 걷고 누르고 고르기만 해서 끝까지 간다
const L=require('./lib');let fails=0;const ok=(c,m)=>{if(!c)fails++;console.log(c?'ok  ':'FAIL',m)};
const P=L('parent'),{T}=P;const S=()=>P.S;
const log=m=>console.log('   ·',m,'| ph',S().phase,'v',T.visit(),'hol',S().hol,'|',P.msg().slice(0,70));
function enter(){P.useObj(9,1);if(!/잠든다/.test(P.sheet()))P.tap(9,0);P.choose('잠든다');if(S().map!=='u1')throw new Error('enter fail '+P.msg())}
function wakeIfHome(){if(S().map==='home'||P.d.querySelector('.scr.on').id==='fade'){if(P.d.querySelector('.scr.on').id==='fade')P.$('up').click();log('woke at home → back in');enter();return true}return false}
function wander(n=6){for(let i=0;i<n&&!P.ended();i++){const r=P.walk(i%2?2:10,5,false,30);if(r==='map'||S().map!=='u1')return}}
// 퍼즐 카드를 열 때까지(수녀가 가까우면 비켜 기다림) 다시 시도
function openPz(x,y,want){for(let k=0;k<25;k++){if(wakeIfHome())continue;P.close();P.useObj(x,y);if(P.card()&&(!want||want()))return true;P.close();wander(2)}return false}

// 1.7: 퍼즐이 방문마다 열리고, 이름은 3·4번째 방문의 장면에서 듣는다
function sleepTo(v){for(let k=0;k<6&&T.visit()<v;k++){wakeIfHome();P.close();P.useObj(11,17);P.choose('잠든');wakeIfHome()}log('now visit '+T.visit())}
function untilPhase(ph){for(let k=0;k<300&&S().phase<ph&&!P.ended();k++){wakeIfHome();P.close();const r=P.walk(k%2?2:10,5,false,6);if(r==='map'||S().map!=='u1')wakeIfHome()}}
function nearKitchenPair(){for(let k=0;k<4;k++){P.close();if(P.walk(5,10)===true||P.walk(4,10)===true||P.walk(6,10)===true)return true;wander(1)}return false}
P.useObj(9,1);ok(S().inv.smile,'smile photo');enter();log('visit 1');
// (GOOD=1) 단서 먼저: 1일차 토끼 인형, 2일차 운동화 + 디딤돌 + 이름 쪽지
if(process.env.GOOD){
 P.useObj(4,16);P.pz('n',1);P.pz('n',1);P.pz('ok');P.close();P.tap(4,16);let tr=0;while(!/챙긴다/.test(P.sheet())&&tr++<5){P.walk(4,17);P.tap(4,16)}
 if(/챙긴다/.test(P.sheet()))P.choose('챙긴다');for(let i=0;i<40&&S().hand!=='rabbit';i++){P.walk(i%2?3:5,17);P.tap(4,16);if(/챙긴다/.test(P.sheet()))P.choose('챙긴다')}
 ok(S().hand==='rabbit','rabbit');P.useObj(11,17);P.choose('잠든');P.$('up').click();ok(S().got.includes('rabbit'),'rabbit home');enter();
 P.useObj(7,16);if(P.card()){for(let i=0;i<6;i++)P.pz('n',1);P.pz('ok')}P.close();
 for(let i=0;i<40&&S().hand!=='sneak';i++){P.walk(i%2?7:6,17);P.tap(7,16);if(/챙긴다/.test(P.sheet()))P.choose('챙긴다');P.close()}
 ok(S().hand==='sneak','sneakers');
 P.walk(1,4);P.tap(1,3);for(const i of[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3])P.pz('f',i);P.close();ok(S().pz.done.stones,'stones early');
 P.$('invBtn').click();const nb=[...P.d.querySelectorAll('.it[data-t]')].find(b=>b.dataset.t==='아이 이름 쪽지');nb&&nb.click();ok(S().seen.readName,'name read');P.close();log('clues done');
}
// 1. 케이크 → 열쇠고리
ok(openPz(5,16,()=>P.$('cpz').querySelectorAll('.cakes button').length===3),'cake card');
const mv=[];(function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv.push([a,c]);h(n-1,b,a,c)})(4,0,1,2);
for(const[a,b]of mv){P.pz('pl',a);P.pz('pl',b)}ok(S().inv.keyring,'keyring');P.close();log('cake');
// 2. 장식장 → 원판
ok(openPz(1,13)||S().inv.disc,'cabinet');P.close();ok(S().inv.disc,'disc from cabinet');log('cabinet');
// 3. 책장 → 악보 앞 절반 (두 권씩 바꿔 0,1,2,3,4로)
ok(openPz(12,11,()=>P.$('cpz').querySelectorAll('.book').length===5),'books card');
for(let i=0;i<5;i++){const j=S().pz.books.indexOf(i);if(j!==i){P.pz('bk',i);P.pz('bk',j)}}P.pz('ok');ok(S().pz.done.books,'books solved');P.close();log('books');
sleepTo(1);
// 4. 오르간 → 악보 뒤 절반 (2·4·7) — 두 번째 방문부터
ok(openPz(11,15,()=>P.$('cpz').querySelectorAll('button[data-a="key"]').length===7),'organ card');
for(const k of[1,3,6])P.pz('key',k);ok(S().pz.done.organ,'organ solved');P.close();log('organ');
// 5. 디스크 오르골 → 사진 A
ok(openPz(12,13,()=>!!P.$('cpz').querySelector('button[data-a="put"],button[data-a="lev"]')),'phono card');
if(P.$('cpz').querySelector('button[data-a="put"]'))P.pz('put');for(let i=0;i<3;i++)P.pz('lev','가');P.pz('lev','나');P.pz('lev','나');
ok(S().inv.phA,'photo A (무대 위 여자아이)');P.close();log('disc');
sleepTo(2);untilPhase(1);nearKitchenPair();ok(S().seen.priName,'third visit, breakfast: 수환 ('+P.msg().slice(0,30)+')');log('수환');
// 6. 셔틀 (정원 놀이 때만 집을 수 있음)
for(let k=0;k<40&&!S().inv.shuttle;k++){wakeIfHome();if(S().phase===2){P.useObj(8,14);P.close()}else wander(2)}
ok(S().inv.shuttle,'shuttle');log('shuttle');
// 붕대 숫자는 두 번째 방문부터 읽힌다: 첫날이면 자고 다시 온다
if(!T.X.bandN()){log('bandage unreadable on the first visit, sleep and return');P.close();P.useObj(11,17);P.choose('잠든');wakeIfHome()}
// 7. 괘종시계 7:40 → 저녁 기도 당김 (저녁 기도 전이어야 함; 지나면 다음 방문)
for(let k=0;k<8&&S().pullV!==T.visit();k++){
 if(S().phase>=4){log('too late today, sleep and return');P.close();P.useObj(11,17);P.choose('잠든');wakeIfHome();continue}
 if(!openPz(9,11,()=>!!P.$('cpz').querySelector('button[data-a="cut"],button[data-a="m"]')))continue;
 if(P.$('cpz').querySelector('button[data-a="cut"]'))P.pz('cut');
 const ck=S().pz.ck;let g=0;while(ck.h!==7&&g++<12)P.pz('h',1);g=0;while(ck.m!==40&&g++<12)P.pz('m',5);P.pz('ok');P.close()}
ok(S().pullV===T.visit()&&S().phase===4,'evening prayer pulled by the clock');log('clock');
// 8. 왕진 가방 저울 → 사진 B
ok(openPz(7,17,()=>!!P.$('cpz').querySelector('button[data-a="w"]')),'bag card');
{const n=T.X.bandN();let r=n;const pos={};for(const g of[1,3,9]){let d=((r%3)+3)%3;if(d===2)d=-1;pos[g]=d;r=(r-d)/3}   // balanced ternary: +1 빈 접시, -1 약 접시
 for(const g of[1,3,9]){const want=pos[g]===1?1:pos[g]===-1?2:0;for(let k=0;k<want;k++)P.pz('w',g)}P.pz('ok')}ok(S().inv.phB,'photo B (놀이터 남자아이)');P.close();log('bag');
sleepTo(3);untilPhase(1);nearKitchenPair();for(let k=0;k<6&&!S().seen.nunName;k++){wander(1);nearKitchenPair()}ok(S().seen.nunName,'fourth visit: 유영 ('+P.msg().slice(0,30)+')');log('유영');
for(let k=0;k<8&&!(S().pullV===T.visit()&&S().phase>=4);k++){
 if(S().phase>=4)break;
 if(!openPz(9,11,()=>!!P.$('cpz').querySelector('button[data-a="m"]')))continue;
 const ck=S().pz.ck;let g=0;while(ck.h!==7&&g++<12)P.pz('h',1);g=0;while(ck.m!==40&&g++<12)P.pz('m',5);P.pz('ok');P.close()}
untilPhase(4);P.close();
// 9. 닫힌 방 → 탈출 (부모 단서는 이번 판에서 이것뿐이라 되찾음/되찾았지만/늪에서 놓침 중 하나)
const r=P.walk(12,10);ok(r===true,'into the closed room');P.tap(12,9);ok(S().inv.photo===2,'photos in the frames ('+P.msg().slice(0,40)+')');
for(let i=0;i<10&&!/열어 둔 채/.test(P.sheet());i++){const p=P.path(11,12);if(!p)break;T.step(p[0][0],p[0][1])}
P.choose('열어 둔 채');ok(S().esc&&S().esc.open,'escape started');
// 디딤돌 (늪을 건너려면)
if(!S().pz.done.stones){P.walk(1,4);P.tap(1,3);for(const i of[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3])P.pz('f',i);P.close()}
ok(S().pz.done.stones,'stones');
P.walk(2,17,true);T.talk('child');ok(S().carry,'carry 지우');P.walk(3,0,false,80);
setTimeout(()=>{const e=P.ends().parent||[];if(process.env.GOOD)ok(e.includes('되찾음'),'true ending with both names: '+JSON.stringify(e));ok(e.length>0,'ending reached: '+JSON.stringify(e)+' steps '+S().steps);console.log('errs',P.H.errs);console.log(fails?fails+' FAIL':'ALL OK');process.exit(0)},1500);
