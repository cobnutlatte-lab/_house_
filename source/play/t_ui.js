// 타이틀 루트 순서, 루트 바꿀 때 보기 초기화, 대화 초상
const H0=require('/home/user/tools/h');let f=0;const ok=(c,m)=>{if(!c)f++;console.log(c?'ok  ':'FAIL',m)};const P='/home/user/beta/index.html';
let H=H0(P,{locked:1});const ord=()=>[...H.d.querySelectorAll('#title .route[data-route]')].map(b=>b.dataset.route).join();
ok(ord()==='child,parent,police','locked: child first ('+ord()+')');
H.d.querySelector('.route[data-route="child"]').click();H.T.enterU();ok(H.T.X.kidv===true,'child sees the dollhouse');
H.T.talk('nun');ok(/portrait\/nun/.test(H.d.querySelector('#talk .portrait').style.backgroundImage),'child talk shows the nun portrait');H.w.closeSheets();
const store={'urijip-beta-endings':JSON.stringify({child:['귀가']})};let H2=H0(P,{store,locked:1});ok(H2.d.querySelectorAll('#title .route[data-route]')[0].dataset.route==='parent','after a child ending: parent first again');
H2.T.X.kidv=true;H2.d.querySelector('.route[data-route="parent"]').click();ok(H2.T.X.kidv===false,'new adult game resets the dollhouse view');
{const H3=H0(P,{locked:1});const R=H3.d.querySelector('#title .routes');ok(R.classList.contains('shut'),'first visit: buttons wait behind the seam');
 H3.T.X.slit.add(600);ok(!R.classList.contains('shut')&&H3.w.localStorage.getItem('urijip-slit')==='1','rubbing opens it and remembers');
 ok(H3.T.X.slit.cols()[0]==='아이가 이곳을','no ending: the hidden line is unchanged');
 const H4=H0(P,{locked:1,store:{'urijip-slit':'1','urijip-beta-endings':JSON.stringify({child:['귀가'],parent:['빈손']})}});
 ok(!H4.d.querySelector('#title .routes').classList.contains('shut'),'second visit opens by itself');
 const c=H4.T.X.slit.cols();ok(c[0]==='지우가 이곳을'&&c[2]==='부르게 되면'&&c[3]==='고쳐 주지 마십시오','lines change by endings seen: '+c.join('/'));}
console.log(f?'FAILS '+f:'ALL OK');
