const H0=require('./h');const P='/home/user/beta/index.html';
(async()=>{let H=H0(P);const{d,$,T}=H;const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
ok($('contBtn').hidden,'no continue on fresh');ok(/이 기기에 저장/.test($('tnote').textContent),'note');ok(!/베타/.test(d.getElementById('title').textContent),'no beta label on the title');
d.querySelector('.route[data-route="parent"]').click();T.S.days=3;T.S.ho=2;T.render();
const e=T.S;await new Promise(r=>setTimeout(r,900));
const raw=H.w.localStorage.getItem('urijip-beta-save-1');ok(raw&&JSON.parse(raw).route==='parent','saved');
// talk something to fill used
const store={};for(let i=0;i<H.w.localStorage.length;i++){const k=H.w.localStorage.key(i);store[k]=H.w.localStorage.getItem(k)}
delete store['urijip-dev'];let H2=H0(P,{store,locked:1});ok(!H2.$('contBtn').hidden,'continue shown: '+H2.$('contSub').textContent);
// new game asks twice
const pb=H2.d.querySelector('.route[data-route="police"]');pb.click();ok(!H2.T.S,'first tap arms');
H2.$('contBtn').click();ok(H2.T.S&&H2.T.S.days===3&&H2.T.S.used instanceof H2.w.Set,'resumed days 3');
H2.T.end('빈손','test');ok(!H2.w.localStorage.getItem('urijip-beta-save-1'),'save cleared at ending');
ok(/엔딩/.test(JSON.stringify(JSON.parse(H2.w.localStorage.getItem('urijip-beta-endings'))))||H2.w.localStorage.getItem('urijip-beta-endings').includes('빈손'),'ending recorded');
H2.T.show('title');ok(/본 엔딩 1/.test(H2.$('tnote').textContent),H2.$('tnote').textContent);
H2.$('menuBtn').click();ok(!H2.$('mD'),'no dev item by default');H2.$('mB').click();ok(H2.d.getElementById('app').classList.contains('big'),'big text');
console.log(H.errs,H2.errs);process.exit(0)})();
