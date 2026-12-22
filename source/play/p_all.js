// parent + police endings by real play (moves, taps, card buttons, choices)
const L=require('./lib');let fails=0;const ok=(c,m)=>{if(!c)fails++;console.log(c?'ok  ':'FAIL',m)};
const RUDE=['이 집은 대체 뭡니까?','애 어디 있어','협조하지 않으면','그 방엔 뭐가','그 애들도 데려오셨','왜 저시는지','신이 있긴','드시는 거 보고'];
function into(P){const{T}=P,S=P.S;if(S.route==='parent'){P.useObj(9,0);P.tap(9,0);P.choose('잠든다')}else{P.useObj(...P.evbag);P.tap(...P.evbag);P.useObj(...P.cot);P.tap(...P.cot);P.choose('잠든다')}if(S.map!=='u1'&&!P.ended())throw new Error('not in u1 '+P.msg())}
function sleepU(P){P.useObj(11,17);P.choose('잠든');P.$('up').click()}
function phaseTo(P,ph){for(let i=0;i<400&&P.S.phase!==ph&&!P.ended();i++)P.walk(i%2?2:10,5)}
function closedRoomEsc(P,open){phaseTo(P,4);P.walk(12,10);P.tap(12,9);for(let i=0;i<10&&!/열어 둔 채/.test(P.sheet());i++){const p=P.path(11,12);if(!p)break;P.T.step(p[0][0],p[0][1])}P.choose(open?'열어 둔 채':'닫고 간다')}
function stones(P){P.walk(1,4);P.tap(1,3);for(const i of[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3])P.pz('f',i);P.close()}
function grab(P,obj,x,y,solve){P.useObj(x,y);if(P.card()&&solve)solve();P.close();for(let i=0;i<40&&P.S.hand!==obj;i++){P.walk(x+(i%2?-1:1),y+1);P.useObj(x,y);if(/챙긴다/.test(P.sheet()))P.choose('챙긴다');P.close()}return P.S.hand===obj}
const got=(P,r,e)=>(P.ends()[r]||[]).includes(e);
const Q=[];function run(...a){Q.push(a)}
async function run0(name,route,fn){let P;try{P=L(route);if(route==='police'){const m=P.T.MAPS.station;const o=id=>{const q=m.objs.find(o=>o.id===id);return[q.x,q.y]};P.evbag=o('evbag');P.cot=o(m.objs.find(o=>/cot|bed/.test(o.id)).id)}
 const want=fn(P);await new Promise(r=>setTimeout(r,1500));ok(got(P,route,want),`${route} · ${want}  ${JSON.stringify(P.ends()[route]||[])}`+(P.H.errs.length?' ERR '+P.H.errs.join(';'):''))}catch(e){fails++;console.log('FAIL',name,String(e.stack).split('\n').slice(0,3).join(' | '),P&&P.msg())}}
// parent
run('half','parent',P=>{into(P);P.useObj(4,16);P.pz('n',1);P.pz('n',1);P.pz('ok');P.close();console.log('   grab',grab(P,'rabbit',4,16),P.S.hand,P.msg());stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,true);P.walk(2,17,true);P.T.talk('child');P.walk(3,0,false,80);return'되찾았지만'});
run('lost','parent',P=>{into(P);stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,true);P.walk(2,17,true);P.T.talk('child');P.walk(3,0,false,80);return'늪에서 놓침'});
run('alone','parent',P=>{into(P);stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,true);P.walk(5,5,false,40);P.walk(3,0,false,40);return P.ended()&&/종탑/.test(P.endText())?'종탑':'혼자 나옴'});
run('caught','parent',P=>{into(P);stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,false);P.walk(2,17,true);P.T.talk('child');for(let i=0;i<30&&!P.ended();i++){P.walk(11,12);P.walk(2,12)}console.log('   caught',JSON.stringify(P.S.esc),P.S.carry,P.msg());return'따라잡힘'});
run('tower','parent',P=>{into(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,false);for(let i=0;i<20&&P.S.esc.t<P.S.esc.at;i++){P.walk(10,13);P.walk(4,13)}P.walk(13,12);return'종탑'});
run('door','parent',P=>{into(P);P.walk(11,11);P.T.tryMove(0,-1);P.T.tryMove(0,-1);return'잘못은 고칠 수 있어'});
run('rude','parent',P=>{into(P);for(let k=0;k<12&&!P.ended();k++){P.close();P.T.talk('nun');const t=P.sheet();const r=RUDE.find(x=>t.includes(x));if(r)P.choose(r)}return'무례'});
run('eject','parent',P=>{into(P);for(let k=0;k<30&&!P.ended();k++){P.useObj(2,9);if(/한 조각/.test(P.sheet()))P.choose('한 조각');P.close();if(P.S.map!=='u1'){P.$('up').click();into(P)}}return'빈손'});
run('full','parent',P=>{for(let v=0;v<6&&!P.ended();v++){into(P);if(P.ended())break;sleepU(P)}return'아이 방 완성'});
// police
run('found','police',P=>{P.useObj(9,0);for(const[i,n]of[[0,6],[1,3],[2,9]])for(let k=0;k<n;k++)P.pz('d',i);P.pz('ok');P.close();into(P);P.S.seen.wetOff=1;P.S.seen.nunName=P.S.seen.priName=1;stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,true);P.walk(2,17,true);P.T.talk('child');P.walk(3,0,false,80);return'발견'});
run('swamp-lost','police',P=>{into(P);stones(P);P.S.inv.phA=P.S.inv.phB=1;closedRoomEsc(P,true);P.walk(2,17,true);P.T.talk('child');P.walk(3,0,false,80);return P.ends().police&&P.ends().police[0]});
(async()=>{for(const a of Q)await run0(...a);console.log(fails?fails+' FAIL':'ALL OK');process.exit(0)})();
