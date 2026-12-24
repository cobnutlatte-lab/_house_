// 저장·이어하기: 여러 진행 상태를 저장했다가 새로 연 페이지에서 이어서 하면 똑같은지
const H0=require('../tools/h');const B=process.argv[2]||'/home/user/beta/index.html';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const keys=['route','map','x','y','days','phase','hol','rude','docs','inv','seen','pz','got','kd'];
const cases=[];for(const route of['child','parent','police'])for(const st of[{days:0,phase:0},{days:14,phase:3},{days:21,phase:2,names:1}])cases.push([route,st]);
const wait=(f,t0=Date.now())=>new Promise(r=>{const g=()=>f()||Date.now()-t0>8000?r():setTimeout(g,100);g()});
(async()=>{for(const[route,st]of cases){
 const H=H0(B,{name:'민준'});H.w.localStorage.setItem('urijip-name',JSON.stringify('민준'));H.d.querySelector(`.route[data-route="${route}"]`).click();const T=H.T,S=T.S;S.inv.smile=1;T.enterU();
 Object.assign(S,{days:st.days,phase:st.phase});if(st.names){S.seen.nunName=1;S.seen.priName=1;S.inv.phA=1;S.pz.done.k1=1}S.map='u2';S.x=13;S.y=4;T.render();
const snap=JSON.parse(JSON.stringify(Object.fromEntries(keys.map(k=>[k,S[k]]))));
 // force save via the game's own path: step once (saveSoon) then flush timers
 T.tryMove(1,0);snap.x=S.x;snap.y=S.y;snap.seen=JSON.parse(JSON.stringify(S.seen));snap.pz=JSON.parse(JSON.stringify(S.pz));snap.hol=S.hol;
 const ls={};for(let i=0;i<H.w.localStorage.length;i++){const k=H.w.localStorage.key(i);ls[k]=H.w.localStorage.getItem(k)}
 await wait(()=>{const v=H.w.localStorage.getItem('urijip-beta-save-1');try{return v&&JSON.parse(v).x===S.x&&JSON.parse(v).y===S.y}catch(e){return false}});
 {const ls2={};for(let i=0;i<H.w.localStorage.length;i++){const k=H.w.localStorage.key(i);ls2[k]=H.w.localStorage.getItem(k)}
  const H2=H0(B,{name:'민준'});for(const k in ls2)H2.w.localStorage.setItem(k,ls2[k]);H2.w.location&&0;
  // re-run title refresh with the copied storage
  const H3=H0(B,{name:'민준',store:ls2});
  const c=H3.d.getElementById('contBtn');ok(c&&!c.hidden,`${route} d${st.days}: continue button shows`);if(!c)continue;c.click();const S2=H3.T.S;
  const diff=keys.filter(k=>JSON.stringify(S2&&S2[k])!==JSON.stringify(snap[k])&&!(k==='seen'||k==='pz'));ok(S2&&!diff.length,`${route} d${st.days}: state comes back ${diff.join(',')}`);
  ok(S2&&JSON.stringify(S2.seen)===JSON.stringify(snap.seen),`${route} d${st.days}: seen flags`);ok(!H3.errs.length,`${route} d${st.days}: no errors ${H3.errs.join('|')}`);
  }}
 console.log(fails?fails+' FAIL':'ALL OK')})()
