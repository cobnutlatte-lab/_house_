const NAMES=['민준','아','Lee','가나다라마바','나나','12','하늘'];
for(const nm of NAMES){
 const H=require('/home/user/tools/h')('/home/user/beta/index.html',{name:nm});const w=H.w;
 const T=H.T;const issues=[];const scan=(where)=>{const t=['#play','.sheet.on','#cdim','#msg','#endp','#title'].map(q=>[...H.d.querySelectorAll(q)].map(e=>e.textContent).join(' ')).join(' ');for(const bad of['undefined','NaN','⟦','null.','[object'])if(t.includes(bad))issues.push(where+':'+bad)};
 H.d.querySelector('.route[data-route="child"]').click();const S=T.S;scan('start');
 // tags puzzle
 S.map='u1';S.phase=2;const o=T.MAPS.u1.objs.find(o=>o.id==='board'||o.id==='tags');
 if(o){S.x=o.x;S.y=o.y+1;T.render();T.look();const tiles=[...H.d.querySelectorAll('#cpz button[data-a="t"]')];
  const order=[];const used=new Set();for(const ch of [...nm]){const i=tiles.findIndex((b,j)=>!used.has(j)&&b.textContent===ch);used.add(i);order.push(i)}
  for(const i of order)H.d.querySelectorAll('#cpz button[data-a="t"]')[i].click();scan('tags-built');[...H.d.querySelectorAll('#cpz button[data-a="ok"]')][0].click();const m=H.msg();if(!m.startsWith([...nm].join(', ')))issues.push('tags msg: '+m.slice(0,20));T.closeCard();}
 else issues.push('no tags obj');
 // dialogue lines with josa
 for(const id of['priest','nun']){S.phase=0;T.render();try{T.talk(id)}catch(e){issues.push('talk '+e.message)}scan('talk-'+id);H.w.closeSheets()}
 // bandage text
 S.days=7;S.inv.glass=1;const tr=T.MAPS.u1.objs.find(o=>o.id==='tree');S.x=tr.x;S.y=tr.y+1;T.render();T.look();scan('tree');const t1=H.d.getElementById('cpz').textContent;const mm=t1.match(/"몇 바퀴였죠\? (.*?) 써 줘요/);T.closeCard();
 // moth label
 T.closeCard();H.w.closeSheets();S.phase=2;S.days=7;const mo=T.MAPS.u1.objs.find(o=>o.id==='moths');S.x=mo.x;S.y=mo.y+1;const LL=T.X.moth.MOTH.child.L;S.pz.mL=[LL[0]-4,LL[1]];T.render();T.look();const b=H.d.querySelector('#cpz [data-a="mm"][data-v="1,0"]');if(!b)issues.push('moth card:'+H.msg().slice(0,30));else b.click();const lab=H.d.getElementById('cpz').textContent.includes(nm+' · 채집');T.closeCard();
 // endings
 T.end('귀가','x');scan('end');const plate=H.d.body.textContent;
 if(!lab)issues.push('moth label');if(H.errs.length)issues.push('err '+H.errs[0]);console.log((issues.length?'FAIL ':'ok   ')+nm+' '+(issues.join('; ')));if(issues.length)global.F=(global.F||0)+1
}
console.log(global.F?global.F+' FAIL':'ALL OK')
