const L=require('./lib');const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
const P=L('parent'),{T}=P;let S=P.S;
const log=m=>console.log('   ·',m,'|',P.msg().slice(0,90));
// home: photo under the pillow, then sleep
P.useObj(9,0);log('kbed');ok(S.inv.smile,'smile photo');P.tap(9,0);log('kbed again');P.choose('잠든다');ok(S.map==='u1','visit 1 in 우리집');log('arrive');
// visit 1: puppet puzzle → rabbit
P.useObj(4,16);ok(P.card(),'puppet card');P.pz('n',1);P.pz('n',1);P.pz('ok');ok(S.pz.done.puppet,'puppet solved');P.close();
P.tap(4,16);log('puppet again');let tries=0;while(!/챙긴다/.test(P.sheet())&&tries++<5){P.walk(4,17);P.tap(4,16)}
P.choose('챙긴다');log('take');for(let i=0;i<40&&S.hand!=='rabbit';i++){P.walk(i%2?3:5,17);P.tap(4,16);if(/챙긴다/.test(P.sheet()))P.choose('챙긴다')}
ok(S.hand==='rabbit','rabbit in hand');
P.useObj(11,17);log('gbed');P.choose('잠든');ok(P.d.querySelector('.scr.on').id==='fade','wake screen');P.$('up').click();ok(S.map==='home'&&S.got.includes('rabbit'),'woke at home with rabbit');log('home');
// visit 2
P.useObj(9,0);P.choose('잠든다');ok(S.map==='u1'&&T.visit()===1,'visit 2');
P.useObj(7,16);if(P.card()){for(let i=0;i<6;i++)P.pz('n',1);P.pz('ok')}ok(S.pz.done.shoes,'shoes solved');P.close();
for(let i=0;i<40&&S.hand!=='sneak';i++){P.walk(i%2?7:6,17);P.tap(7,16);if(/챙긴다/.test(P.sheet()))P.choose('챙긴다');P.close()}
ok(S.hand==='sneak','sneakers in hand');
// stones in the back yard
const r=P.walk(1,4);ok(r===true,'walked to back yard ('+r+')');P.tap(1,3);ok(P.card(),'stones card');for(const i of[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3])P.pz('f',i);ok(S.pz.done.stones,'stones solved');P.close();
// read the name note from the inventory
P.$('invBtn').click();const nb=[...P.d.querySelectorAll('.it[data-t]')].find(b=>b.dataset.t==='아이 이름 쪽지');ok(!!nb,'name note in bag');nb&&nb.click();ok(S.seen.readName,'name read');
// two photos (disc/bag puzzles are covered in test.js)
S.inv.phA=1;S.inv.phB=1;console.log('   · photos given directly (puzzles tested in test.js)');
// wait for evening prayer by walking around the back yard
for(let i=0;i<300&&T.S.phase!==4&&!P.ended();i++){P.walk(i%2?2:10,5)}
ok(S.phase===4,'evening prayer reached by walking ('+S.steps+' steps, hol '+S.hol+')');
const r2=P.walk(12,10);ok(r2===true,'into the closed room ('+r2+')');P.tap(12,9);log('touch');ok(S.inv.photo===2,'photos in the frames');
// leave the room
for(let i=0;i<10&&!/열어 둔 채/.test(P.sheet());i++){const p=P.path(11,12);if(!p)break;T.step(p[0][0],p[0][1])}
ok(/열어 둔 채/.test(P.sheet()),'door choice');P.choose('열어 둔 채');ok(S.esc&&S.esc.open,'escape started');
const r3=P.walk(2,17,true);ok(r3===true,'reach 지우 ('+r3+')');T.talk('child');ok(S.carry,'carry 지우');
P.walk(3,0,false,80);log('swamp');
ok(P.ends().parent&&P.ends().parent.includes('되찾음'),'되찾음 recorded '+JSON.stringify(P.ends())+' esc '+JSON.stringify(S.esc));
console.log(P.H.errs);
