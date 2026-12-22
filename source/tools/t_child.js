// child route: start, K1–K7, talk, sleep/wake, every ending
const H0=require('./h');const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
const mk=()=>{const H=H0('/home/user/beta/index.html');H.d.querySelector('.route[data-route="child"]').click();return H};
const ends=H=>H.w.localStorage.getItem('urijip-beta-endings')||'';
const tools=H=>{const{$,T}=H;return{
 pz(a,v){const b=[...$('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+' '+v+' | '+$('cpz').innerHTML.slice(0,300));b.click()},
 close(){if($('cdim').classList.contains('on'))T.closeCard();H.w.closeSheets()},
 lookAt(m,x,y){this.close();H.at(m,x,y);T.look()},
 cpz:()=>$('cpz').textContent}};
let H=mk(),T=H.T,S=T.S,t=tools(H);
ok(S.route==='child'&&S.map==='home'&&/내 방. 저녁이다/.test(H.msg()),'child starts in own room');
ok(!H.d.querySelector('.route[data-route="child"]').disabled,'title button enabled');
// K7 at home
t.lookAt('home',0,1);ok(/확인 칸/.test(H.msg())&&S.docs.includes('notice'),'fridge notice');const h0=S.hol;t.pz('look');ok(S.hol===h0-10,'K7 lowers 홀림');t.close();
// sleep into 우리집
t.lookAt('home',9,1);ok(/꽃 냄새/.test(H.sheet()),'bed asks to sleep');H.choose('잔다');ok(S.map==='u1'&&/신부님/.test(H.msg()),'arrive, priest lets go of my hand');
ok(!T.npcs().some(n=>n.id==='child'),'no 지우 token (that is me)');
// adult puzzles hidden, child ones shown
S.phase=2;t.lookAt('u1',5,8);ok(!/일곱/.test(t.cpz()),'adult cup puzzle hidden');
const d0=S.days;S.days=14;S.phase=0;t.lookAt('u1',8,15);ok(/2, 1, 3, 4, 7/.test(t.cpz()),'K1 card (nun near, no gaze block)');
let hh=S.hol;for(let i=0;i<6;i++)t.pz('n',1);t.pz('ok');ok(!S.pz.done.k1,'K1 7 loops refused');hh=S.hol;for(let i=0;i<4;i++)t.pz('n',1);t.pz('ok');ok(S.pz.done.k1&&S.hol===hh+8,'K1 11 loops');
S.phase=2;t.lookAt('u1',5,17);for(const c of[100,100,10,10,10,10,10,10,10,10,10,10])t.pz('c',c);t.pz('clr');for(const c of[100,50,50,10,10,10,10])t.pz('c',c);t.pz('ok');ok(!S.pz.done.k2,'K2 240 in 7 coins refused');
for(const c of[100,100,10,10,10,10])t.pz('c',c);t.pz('ok');ok(S.pz.done.k2,'K2 100×2+10×4');
t.lookAt('u1',4,17);t.pz('b',0);t.pz('b',1);t.pz('b',2);ok(S.pz.done.k3&&/집에 가/.test(H.msg()),'K3 last board missing');
t.close();H.at('u1',1,17);T.tapAt(1,18);ok(H.d.querySelectorAll('#cpz .pzg button').length===36,'K4 board');t.pz('stop');ok(!S.pz.done.k4,'K4 needs a few blocks first');
for(const[a,b]of[[1,2],[3,4],[6,7],[8,9]]){t.pz('t',a);t.pz('t',b)}t.pz('stop');ok(S.pz.done.k4,'K4 stops with a gap');S.days=d0;
hh=S.hol;t.lookAt('u1',6,12);t.pz('m');ok(S.hol===hh+10&&S.seen.k5V===T.visit(),'K5 height mark');
t.lookAt('u1',1,11);ok(/꽃 전구/.test(H.msg()),'lamp shows colour');
// K6
t.lookAt('u1',2,27);const tiles=[...H.d.querySelectorAll('#cpz .pzg button')].map(b=>b.textContent);
t.pz('t',tiles.indexOf('우'));t.pz('t',tiles.indexOf('지'));t.pz('ok');ok(S.seen.k6V!==T.visit(),'우지 is not my name');
hh=S.hol;t.pz('t',tiles.indexOf('지'));t.pz('t',tiles.indexOf('우'));t.pz('ok');ok(S.seen.k6V===T.visit()&&S.hol===hh-15,'K6 name tag 지우');
// talk
S.phase=0;H.at('u1',9,12);t.close();T.talk('nun');ok(/수녀님|엄마/.test(H.d.querySelector('.sheet.on .who').textContent)&&/손 씻고/.test(H.sheet()),'nun greets the child');t.close();
T.talk('priest');ok(/무섭지 않죠/.test(H.sheet()),'priest greets');t.close();T.talk('kidA');ok(/아이/.test(H.sheet()),'kid talks');t.close();
// swamp without hol low: blocked; tower in 정원 놀이
S.hol=60;S.phase=1;H.at('u1',5,1);T.step(5,0);ok(!S.dead&&S.y===1||S.y===3,'warm water, step back (hol high)');
// wake and come back
S.phase=5;t.lookAt('u1',11,18);H.choose('잔다');ok(H.$('fade').classList.contains('on')&&/엄마가 울었다/.test(H.$('fade').textContent),'wake text');H.$('up').click();ok(S.map==='home'&&S.x===10,'home again');
// endings
{const h=mk(),s=h.T.S;s.map='u1';s.phase=1;s.days=7;s.seen.k6V=1;s.hol=40;h.at('u1',5,1);h.T.step(5,0);ok(/귀가/.test(ends(h))&&/실내화/.test(h.d.body.textContent),'귀가')}
{const h=mk(),s=h.T.S;s.map='u1';s.phase=2;h.at('u1',5,1);h.T.step(5,0);ok(/종탑/.test(ends(h))&&/정원 끝에서 신부님이/.test(h.d.body.textContent),'종탑 (child text)')}
{const h=mk(),s=h.T.S,tt=tools(h);s.map='u1';s.phase=5;s.hol=90;tt.lookAt('u1',11,18);h.choose('잔다');ok(/2층 방/.test(ends(h)),'2층 방 at bedtime')}
{const h=mk(),s=h.T.S;s.days=35;h.T.enterU();ok(/2층 방/.test(ends(h)),'2층 방 on the fifth trip')}
{const h=mk(),s=h.T.S;s.map='u1';s.phase=2;s.days=14;h.at('u1',12,29);const f=h.T.npcs().find(n=>n.id==='figure');ok(!!f,'gray adult beyond the fence');h.T.look();h.choose('못 본 척');ok(!h.T.npcs().some(n=>n.id==='figure'),'gone for this trip');
 s.days=21;h.T.render();h.T.look();h.choose('손을 흔든다');ok(/발견됨/.test(ends(h)),'발견됨')}
{const h=mk(),s=h.T.S;s.map='u1';s.phase=4;h.at('u1',11,11);
 // the closed room door: tap it twice
 h.T.tapAt(11,10);h.T.tapAt(11,10);ok(/잘못은 고칠 수 있어/.test(ends(h))&&/수녀님이 내 손을/.test(h.d.body.textContent),'잘못은 고칠 수 있어 (child text)')}
console.log(H.errs);
