// 경찰 대화: 수첩 읽기 전엔 지금 사건, 읽은 뒤엔 수첩 첫 장의 이름
let bad=0;
for(const j of [0,1]){
 const H=require('/home/user/tools/h')('/home/user/beta/index.html',{});const T=H.T;
 H.d.querySelector('.route[data-route="police"]').click();const S=T.S;if(j)S.docs.push('journal');
 for(const id of ['nun','priest','child']){S.talks={nun:1,priest:0,child:0};S.used=new Set();H.w.closeSheets();
  T.talk(id);const bs=[...H.d.querySelectorAll('#talk .ch')];const i=bs.findIndex(b=>/찾습니다|맞지/.test(b.textContent));
  if(i<0){console.log('FAIL no option',j,id,bs.map(b=>b.textContent));bad++;continue}
  const lab=bs[i].textContent;bs[i].click();const m=H.msg();
  const named=/지훈|은혜/.test(lab);const ok=j?named&&/수첩|문태석|이름/.test(m):!named&&!/⟦/.test(lab+m);
  console.log((ok?'ok   ':'FAIL ')+j+' '+id+' | '+lab+' | '+m.slice(0,70));if(!ok)bad++}
 if(H.errs.length){console.log('err',H.errs[0]);bad++}}
console.log(bad?bad+' FAIL':'ALL OK')
