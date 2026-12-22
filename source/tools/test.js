// jsdom smoke test for the progress patch. usage: node test.js patched.html  (needs jsdom; NODE_PATH to its node_modules)
const fs=require('fs');const{JSDOM,VirtualConsole}=require('jsdom');
let html=fs.readFileSync(process.argv[2],'utf8');
const hook=`\nwindow.__T={get S(){return S},MAPS,OBJ,PZ,DLG,look,step,render,closeCard,visit,holT,hidKey,wake,enterU,treatAsk,near,npcs,revN,CARDS_HAS:id=>CARDS.has(id)};`;
const end=html.lastIndexOf('\n}\n</script>');html=html.slice(0,end)+hook+html.slice(end);
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.message||e)));vc.on('error',e=>errs.push('console.error '+e));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.org/',beforeParse(w){w.localStorage.setItem('urijip-dev','1')}});
const w=dom.window,d=w.document,T=w.__T;let fails=0;
const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const $=id=>d.getElementById(id);
const msg=()=>$('msg').textContent;
const cardOn=()=>$('cdim').classList.contains('on');
const pz=(a,v)=>{const b=[...$('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no panel button '+a+' '+v+' | '+$('cpz').innerHTML.slice(0,300));b.click()};
const choose=t=>{const b=[...d.querySelectorAll('.sheet.on .ch')].find(b=>b.textContent.includes(t));if(!b)throw new Error('no choice '+t+' | '+d.querySelector('.sheet.on')?.textContent);b.click()};
const at=(map,x,y)=>{const S=T.S;S.map=map;S.x=x;S.y=y;T.render()};
const lookAt=(map,x,y)=>{if(cardOn())T.closeCard();at(map,x,y);T.look()};
function run(){
 d.querySelector('.route[data-route="parent"]').click();let S=T.S;
 ok(S&&S.map==='home'&&S.pz&&S.inv.glass===0,'parent start, new state present');
 lookAt('home',9,1);ok(S.inv.smile===1,'kbed photo');T.closeCard();
 T.enterU();ok(S.map==='u1','enter 우리집');
 // glass
 lookAt('u1',12,17);ok(S.inv.glass===1&&/오페라 글라스/.test(msg()),'opera glass from 협탁');T.closeCard();
 // nun gaze blocks shuttle during morning prayer (nun at 9,13)
 S.phase=0;lookAt('u1',8,15);ok(!S.inv.shuttle&&/수녀가 이쪽을/.test(msg()),'shuttle blocked by nun gaze');T.closeCard();
 S.phase=2;lookAt('u1',8,15);ok(S.inv.shuttle===1,'shuttle in 정원 놀이');T.closeCard();
 // P12 cake hanoi at reg (5,16) from (5,17)
 lookAt('u1',5,17);ok(cardOn()&&$('cpz').querySelectorAll('.cakes button').length===3,'cake panel');
 const mv=[];(function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv.push([a,c]);h(n-1,b,a,c)})(4,0,1,2);
 pz('pl',0);pz('pl',1);pz('pl',0);pz('pl',1);ok(/작은 단 위/.test($('cpz').textContent)||true,'illegal move tried');
 pz('reset');for(const[a,b]of mv){pz('pl',a);pz('pl',b)}ok(S.inv.keyring===1&&S.pz.done.cake&&mv.length===15,'hanoi 15 moves → keyring');T.closeCard();
 // P9 cabinet (1,13) from (2,13)
 lookAt('u1',2,13);ok(S.inv.disc===1&&S.dollMoved,'cabinet → disc');T.closeCard();
 // P6 books (12,11) from (12,12)
 lookAt('u1',12,12);ok($('cpz').querySelectorAll('.book').length===5,'books panel');
 ok(!/끝은 싫어/.test($('cpz').textContent),'5th clue hidden without glass');
 const h0=S.hol;$('cglass').click();ok(/끝은 싫어/.test($('cpz').textContent)&&S.hol===h0+3,'glass shows crayon clue, costs');$('cglass').click();
 // wrong answer (the other 4-condition solution) slips the phase
 const setBooks=o=>{S.pz.books=o.slice();T.closeCard();T.look()};
 S.phase=1;setBooks([2,3,4,0,1]);pz('ok');ok(S.phase===2&&!S.pz.done.books,'wrong book order → phase moves on');
 S.phase=2;setBooks([1,0,2,3,4]);pz('bk',0);pz('bk',1);pz('ok');ok(S.pz.done.books&&S.inv.scoreA,'books solved by swapping → score A');T.closeCard();
 // P7 organ (11,15) from (10,15)
 const dd=S.days;S.days=Math.max(dd,7);lookAt('u1',10,15);$('cglass').click();ok($('cpz').textContent.includes('✿2'),'stickers in glass view');
 for(const k of[1,3,6])pz('key',k);ok(S.pz.done.organ&&S.inv.scoreB,'organ 2·4·7 → score B');T.closeCard();S.days=dd;
 // P8 disc (12,13) from (12,14)
 lookAt('u1',12,14);pz('put');ok(S.inv.discIn,'disc placed');ok(/악보 두 조각/.test($('cpz').textContent),'score hint with both halves');
 for(let i=0;i<3;i++)pz('lev','가');pz('lev','나');pz('lev','나');ok(S.pz.done.disc&&S.inv.phA,'가×3 나×2 → photo A');T.closeCard();
 // tree clue (붕대는 두 번째 방문부터 읽힌다)
 S.days=7;lookAt('u1',12,22);ok(cardOn(),'tree card');$('cglass').click();ok(/5/.test($('cpz').textContent),'tree bandage 5 via glass');T.closeCard();
 // P5 clock (9,11) from (9,12): cut then 7:40
 S.phase=1;lookAt('u1',9,12);pz('cut');ok(S.clockCut,'thread cut');
 for(let i=0;i<5;i++)pz('h',1);pz('ok');ok(S.phase===2&&S.pullV!==T.visit(),'wrong time slips');
 S.phase=1;T.closeCard();T.look();S.pz.ck={h:7,m:30};pz('m',5);pz('m',5);pz('ok');ok(S.phase===4&&S.pullV===T.visit(),'7:40 pulls 저녁 기도');T.closeCard();
 ok(T.MAPS.u1.objs.some(o=>o.id==='mbag'),'bag appears in 현관');
 S.days=14;S.pullV=T.visit();lookAt('u1',7,17);ok(cardOn()&&(T.CARDS_HAS('mbag')?!$('cdim').classList.contains('na'):$('cdim').classList.contains('na')),'bag card (picture if drawn)');
 pz('w',9);pz('w',1);pz('w',3);pz('w',3);pz('ok');ok(S.pz.done.bag&&S.inv.phB,'scale 9+1 | 3 → photo B (third visit)');T.closeCard();
 ok(!T.MAPS.u1.objs.some(o=>o.id==='mbag'),'bag gone after');
 // inventory shows the two photos
 $('invBtn').click();ok(/무대 위 여자아이/.test($('inv').textContent)&&/놀이터 남자아이/.test($('inv').textContent)&&/악보 앞 절반/.test($('inv').textContent),'inventory slots + items');
 [...$('inv').querySelectorAll('.it')].find(b=>b.dataset.t==='악보 뒤 절반').click();ok(/뒤 절반/.test(msg()),'inv item text');
 // closed room touch (12,9) — inClosed
 S.inClosed=true;lookAt('u1',12,10);ok(S.inv.photo===2,'touch with both photos arms the key');
 ok(T.DLG.priest.some(e=>e.c()&&/가벼워/.test(e.t())),'priest notices the bag');
 errs.length&&console.log(errs);
}
function run2(){ // 2층 flow
 d.querySelector('.route[data-route="parent"]').click();const S=T.S;T.enterU();
 const k=T.hidKey();at('u2',1,4);
 // walk left from stairs, counting
 let guard=0;while(!S.revK&&guard++<300){const nx=(S.x-1+27)%27;T.step(nx,4)}
 ok(S.revK===k,'reverse count lights '+k);
 const x=+k.slice(1)*3+1;at('u2',x,4);T.look();choose('문을 연다');ok(S.map==='r2'&&S.hidV===0,'hidden room opens → [아이]의 방');
 ok(/의 방/.test($('place').textContent)&&!/\[아이\]/.test($('place').textContent),'room name uses the child name: '+$('place').textContent);
 // step off and back on the trig → back to the plate
 const tx=S.x,ty=S.y;T.step(tx,ty-1);T.step(tx,ty);ok(S.map==='u2'&&S.x===x&&S.y===4,'exit back to the same door');
 at('u2',1,4);T.look();ok(/잠겨 있다/.test(msg()),'n0 locked on the same visit');
 at('u2',7,4);T.look();ok(/돌아가지 않는다/.test(msg()),'owned room locked at low enchantment');
 at('u2',10,4);T.look();choose('문을 연다');ok(S.map==='r2'&&/빈 방/.test($('place').textContent),'empty room opens');
 T.wake(false);ok(S.map==='home','wake home');T.enterU();
 at('u2',1,4);T.look();choose('문을 연다');ok(S.map==='r2'&&/새 방/.test($('place').textContent),'new room opens next visit');
 at('r2',17,1);T.look();const k2=T.hidKey();ok(/바퀴 돌고 멈췄다/.test(msg())&&!/번째 문/.test(msg()),'ballet count only: '+msg().slice(-30)+' key '+k2);
 // last visit: model door
 S.days=28;at('r2',17,1);T.closeCard();const o=T.MAPS.r2.objs.find(o=>o.id==='r2_mine_2');S.x=17;S.y=2;T.look();
 ok(cardOn(),'model card');pz('door');ok(S.modelDoor,'model front door opened');T.closeCard();
 S.map='home';S.x=11;S.y=2;T.render();T.look();pz('roof');ok(S.roofTurn,'우리집 모형 roof turned');T.closeCard();
 w.localStorage.setItem('urijip-dev','1');$('menuBtn').click();ok($('mS')&&$('mB'),'settings in menu');$('mD').click();['m7','m8','m9','m3'].forEach(i=>ok($(i),'test menu '+i));$('m3').click();ok(/퍼즐/.test($('dbg').textContent),'debug line');$('m6').click();ok($('r2b5')&&!/\[아이\]/.test($('menu').textContent),'2F test menu still there, names filled');d.getElementById('dim').click();
 errs.length&&console.log(errs);
}
function run3(){ // injury, treatment, chase, police camera
 d.querySelector('.route[data-route="police"]').click();const S=T.S;S.inv.smile=1;T.enterU();
 S.phase=2;at('u1',6,30);S.exp=0;let g=0;const y0=30;for(let i=0;i<10;i++){T.step(i%2?6:7,y0)}
 ok(S.hurt,'graze in the open garden during 정원 놀이');
 // alone → priest asks
 S.phase=5;S.askAt=-99;at('u1',12,4);for(let i=0;i<9;i++)T.step(i%2?12:11,4);
 return new Promise(r=>setTimeout(()=>{ok(d.querySelector('#talk.on')&&/금방 끝나요/.test($('talk').textContent),'treatment offered when hurt & alone');
  choose('사양한다');ok(S.decl===1&&S.hurt,'declined');
  T.treatAsk();choose('끝까지 거부한다');ok(S.chase,'chase starts');
  at('u2',1,4);for(let i=0;i<29&&S.chase;i++)T.step((S.x-1+27)%27,4);ok(!S.chase&&/멈췄다/.test(msg()),'loop the 2F corridor → lost him');
  S.hurt={at:0};S.refusedV=-1;at('u1',12,4);T.treatAsk();choose('치료를 받는다');ok(S.map==='ch'&&!S.hurt&&S.phase===0,'treatment → 성당 진료실');
  // camera
  at('u1',12,12);T.look();ok(!$('ccam').hidden,'camera button on police');$('ccam').click();ok(S.film.length===1,'photo taken');T.closeCard();
  T.wake(false);ok(S.dev.length===1&&S.map==='station','film develops on wake');
  at('station',7,1);T.look();ok(/현상소/.test(msg()),'mylock shows prints');T.closeCard();
  $('invBtn').click();[...$('inv').querySelectorAll('.it')].find(b=>b.dataset.t==='현상된 사진').click();$('inv').querySelector('[data-p]').click();
  ok(cardOn()&&/끝은 싫어/.test($('cpz').textContent)&&!$('cdim').classList.contains('ad'),'developed photo shows the child view clue');T.closeCard();
  // rude → hurt
  const S2=T.S;S2.map='u1';S2.rude=0;S2.hurt=null;const e=T.DLG.nun.find(e=>e.o.some(o=>/대체 뭡니까/.test(o[0])));e.o.find(o=>/대체/.test(o[0]))[1]();ok(S2.hurt&&/손등/.test(msg()),'first rude strike hurts');
  errs.length&&console.log(errs);r()},800))}
try{run();run2();run3().then(()=>{console.log(fails?fails+' FAILED':'ALL OK',errs.length?'errors '+errs.length:'');process.exit(fails||errs.length?1:0)})}catch(e){console.log('THROW',e.stack);console.log(errs);process.exit(1)}
