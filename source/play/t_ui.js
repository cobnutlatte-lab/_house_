// 타이틀 루트 순서, 루트 바꿀 때 보기 초기화, 대화 초상
const H0=require('/home/user/tools/h');let f=0;const ok=(c,m)=>{if(!c)f++;console.log(c?'ok  ':'FAIL',m)};const P='/home/user/beta/index.html';
let H=H0(P,{locked:1});const ord=()=>[...H.d.querySelectorAll('#title .route[data-route]')].map(b=>b.dataset.route).join();
ok(ord()==='child,parent,police','locked: child first ('+ord()+')');
H.d.querySelector('.route[data-route="child"]').click();H.T.enterU();ok(H.T.X.kidv===true,'child sees the dollhouse');
H.T.talk('nun');ok(/portrait\/nun/.test(H.d.querySelector('#talk .portrait').style.backgroundImage),'child talk shows the nun portrait');H.w.closeSheets();
const store={'urijip-beta-endings':JSON.stringify({child:['귀가']})};let H2=H0(P,{store,locked:1});ok(H2.d.querySelectorAll('#title .route[data-route]')[0].dataset.route==='parent','after a child ending: parent first again');
H2.T.X.kidv=true;H2.d.querySelector('.route[data-route="parent"]').click();ok(H2.T.X.kidv===false,'new adult game resets the dollhouse view');
console.log(f?'FAILS '+f:'ALL OK');
