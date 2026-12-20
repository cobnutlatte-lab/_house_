const H=require('./h')('/home/user/beta/index.html');const{d,$,T}=H;const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
d.querySelector('.route[data-route="police"]').click();const S=T.S;
H.at('station',1,2);T.look();ok(/반장/.test(H.sheet()),'brief talk '+H.sheet().slice(0,30));
for(let i=0;i<20&&d.querySelector('.sheet.on');i++){const b=d.querySelector('.sheet.on .ch');b.click()}
ok(S.docs.includes('brief'),'brief doc');const pz=(a,v)=>{const b=[...$('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+v+' '+$('cpz').innerHTML.slice(0,200));b.click()};
H.at('station',9,1);T.look();ok(!S.docs.includes('journal')&&/7 9 5/.test($('cpz').textContent),'locker locked, clue note');
pz('ok');ok(!S.docs.includes('journal'),'wrong code stays shut');
for(let i=0;i<6;i++)pz('d',0);for(let i=0;i<3;i++)pz('d',1);for(let i=0;i<9;i++)pz('d',2);pz('ok');ok(S.docs.includes('journal')&&S.seen.q1,'639 opens locker → journal');T.closeCard();
$('docsBtn')&&$('docsBtn').click();T.docs&&T.docs();
const tab=[...d.querySelectorAll('#docs .tab')].find(b=>/일지/.test(b.textContent));tab.click();console.log($('docs').textContent.slice(0,200));ok(/얼굴/.test($('docs').textContent)&&!/⟦/.test($('docs').textContent),'journal shows, names filled');
const f=d.querySelector('#docs .ln[data-l="jf0"]');f.click();ok(!d.getElementById('mt')&&/미끄러/.test(f.textContent),'face line refuses memo');
S.map='home';const s2=require('./h')('/home/user/beta/index.html');s2.d.querySelector('.route[data-route="parent"]').click();s2.at('home',3,6);
const S2=s2.T.S;S2.docs.push('agency');s2.T.docs();ok(/56\./.test(s2.$('docs').textContent)&&/덧붙임/.test(s2.$('docs').textContent)&&/여덟 살/.test(s2.$('docs').textContent),'agency full + hand');
console.log(H.errs,s2.errs)
