const H=require('./h')('/home/user/beta/index.html');const{d,$,T}=H;const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
d.querySelector('.route[data-route="parent"]').click();const S=T.S;
const close=()=>H.w.closeSheets();
const tu=(h,id,re)=>{for(let i=0;i<12;i++){h.T.talk(id);if(re.test(h.sheet()))return true;h.w.closeSheets()}return false};
S.map='u1';S.phase=3;S.scAt=-99;S.scN=0;H.at('u1',3,24);T.step(4,24);T.step(4,23);
ok(/붕대/.test(H.sheet()),'rest scene in garden at snack time: '+H.sheet().slice(0,40));close();
const np=T.npcs();ok(np.find(n=>n.id==='nun').y===23,'nun at garden table in 오후 간식');
S.phase=3;S.scAt=-99;S.scN=0;H.at('u1',7,8);T.step(7,9);ok(/벽장/.test(H.sheet()),'cry scene under the stairs: '+H.sheet().slice(0,30));close();
S.phase=5;S.scAt=-99;S.scN=0;H.at('u1',7,14);T.step(7,15);ok(/토슈즈 리본/.test(H.sheet()),'shoes scene at the entrance: '+H.sheet().slice(0,30));close();
S.phase=1;S.scAt=-99;S.scN=0;S.scenes={};H.at('u1',4,11);T.step(4,10);ok(/잼 발라/.test(H.sheet()),'bread scene uses doc script');close();
// N19 after bread
S.hol=30;ok(tu(H,'nun',/못 본 걸로/),'N19 after bread: '+H.sheet().slice(0,40));H.choose('신부님이 탄 빵');ok(/꼭 저래요/.test(H.msg()),'N19-2 answer');
// N20 with priest in the room vs not
S.hol=65;S.phase=1;S.used=new Set();H.at('u1',3,9);ok(tu(H,'nun',/태팅으로 돌아간다/),'N20 with priest in room: '+H.sheet().slice(0,40));close();
S.phase=5;H.at('u1',7,17);S.used=new Set();ok(tu(H,'nun',/창문, 밤에는 잠그세요/),'N20 alone at bedtime');close();
// P19 after 진짜 가족
const H2=require('./h')('/home/user/beta/index.html');H2.d.querySelector('.route[data-route="parent"]').click();const S2=H2.T.S;S2.map='u1';S2.phase=0;S2.talks.nun=3;S2.hol=30;H2.at('u1',9,12);
let found=false;for(let i=0;i<8&&!found;i++){H2.T.talk('nun');if(/진짜 가족/.test(H2.sheet())){H2.choose('진짜 가족');found=true}else H2.w.closeSheets()};console.log('  last kid line:',H2.sheet()||'(none)',S2.dead,H2.T.holT())
ok(found&&S2.rude===1&&!S2.dead,'진짜 가족 = one strike, game goes on');S2.hurt=null;S2.used=new Set();ok(tu(H2,'priest',/그런 말 하셨다면서요/),'P19 priest comes: '+H2.sheet().slice(0,40));H2.choose('죄송합니다');
// C13
S2.warnedV=S2.days/7|0;S2.days+=7;S2.used=new Set();ok(tu(H2,'child',/하루 없었지/),'C13 the visit after the closed-room touch');H2.w.closeSheets();
// kids at high hol
S2.hol=75;S2.phase=0;let saw=false;for(let i=0;i<20;i++){H2.T.talk('kidA');if(i<3)console.log('   k',H2.sheet().slice(0,50));if(/엄마|아빠|삼촌/.test(H2.sheet()))saw=true;ok(!/엄마라고 하면 안 돼요/.test(H2.sheet()),'no 엄마 contradiction');H2.w.closeSheets()};console.log('  last kid line:',H2.sheet()||'(none)',S2.dead,H2.T.holT())
ok(saw,'kids call them 엄마/아빠 at high hol');
console.log(H.errs,H2.errs)
