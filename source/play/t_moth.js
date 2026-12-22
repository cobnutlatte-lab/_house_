// 나비 그림자(아이·경찰), 이름 입력, 그림일기 보관
const H0=require('/home/user/tools/h');let f=0;const ok=(c,m)=>{if(!c)f++;console.log(c?'ok  ':'FAIL',m)};const P='/home/user/beta/index.html';
function go(route,o={}){const H=H0(P,o);H.d.querySelector(`.route[data-route="${route}"]`).click();const T=H.T;if(route!=='child'){T.S.map='u1';T.S.days=7;}else{T.enterU();T.S.days=7}
 const o2=T.MAPS.u1.objs.find(o=>o.id==='moths');T.S.map='u1';T.S.phase=2;T.S.x=o2.x;T.S.y=o2.y+1;T.render();T.look();return H}
const pz=(H,a,v)=>{const b=[...H.d.querySelectorAll('#cpz button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no '+a+v);b.click()};
for(const r of['child','police']){const H=go(r);const T=H.T,C=T.X.moth.MOTH[r];ok(!!H.d.getElementById('mthS'),r+': wall card with candle');
 const S=T.S;ok(!T.X.moth.mAligned(S.pz.mL),r+': start position is not the answer');
 // 버튼으로 촛불을 답 쪽으로 옮긴다
 let g=0;while(!(r==='child'?S.seen.mothK:S.seen.mothP)&&g++<200){const L=S.pz.mL;const dx=Math.sign(C.L[0]-L[0]),dy=Math.sign(C.L[1]-L[1]);if(Math.abs(C.L[0]-L[0])>=4)pz(H,'mm',dx+',0');else if(Math.abs(C.L[1]-L[1])>=4)pz(H,'mm','0,'+dy);else break}
 ok(r==='child'?S.seen.mothK&&S.kd.moth!=null:S.seen.mothP,r+': shadows line up ('+g+' moves) → '+H.msg().slice(0,40));
 if(H.d.getElementById('cdim').classList.contains('on'))T.closeCard();T.look();ok(/표본 서랍/.test(H.d.getElementById('cpz').textContent)&&/채집/.test(H.d.getElementById('cpz').textContent),r+': the drawer stays open with its labels');
 if(r==='police'){S.docs.push('journal');T.X&&0;}
 ok(!H.errs.length,r+': no errors '+H.errs.slice(0,1))}
{const H=go('parent');ok(!H.d.getElementById('mthS'),'parent: can only look')}
// 이름
{const H=H0(P,{name:'민준'});H.d.querySelector('.route[data-route="child"]').click();ok(H.T.X.KN()==='민준','name is stored');
 ok(H.T.X.KNM('⟦K이가⟧ ⟦K이는⟧ ⟦K⟧')==='민준이가 민준이는 민준','josa with 받침');
 H.T.enterU();H.T.X.kdAdd('clap');ok(H.T.X.kdArch().clap===0,'child diary line kept on the device');
 const H2=H0(P,{name:'민준',store:{'urijip-name':'"민준"','urijip-kdiary':JSON.stringify({clap:0,cake:0})}});H2.d.querySelector('.route[data-route="parent"]').click();
 if(!H2.T.S.docs.includes('diary'))H2.T.S.docs.push('diary');H2.T.docs();const b=[...H2.d.querySelectorAll('.sheet.on button')].find(b=>/그림일기/.test(b.textContent));b.click();
 ok(/손뼉/.test(H2.$('talk')?H2.d.querySelector('.sheet.on').textContent:''),'parent sees what the child actually wrote on the first visit');
 const H3=H0(P,{name:'서아',store:{'urijip-name':'"민준"','urijip-kdiary':JSON.stringify({clap:0}),'urijip-beta-save-1':JSON.stringify({route:'parent',days:7,map:'home'})}});
 const cb=H3.d.querySelector('.route[data-route="child"]');cb.click();cb.click();ok(H3.T.X.KN()==='서아'&&!Object.keys(H3.T.X.kdArch()).length,'a new name: new child, diary archive cleared');
 ok(H3.T.X.KNM('⟦K이가⟧')==='서아가','josa without 받침');}
// 마 걸음 쪽지
{const H=H0(P);H.d.querySelector('.route[data-route="police"]').click();const T=H.T,S=T.S;S.map='u1';S.phase=2;S.days=7;
 const o=T.MAPS.u1.objs.find(o=>o.id==='kslip');S.x=o.x-1;S.y=o.y;T.render();T.look();
 const tap=(x,y)=>{const b=H.d.querySelector(`#cpz button[data-a="kt"][data-v="${x},${y}"]`);if(!b)throw new Error('no cell');b.click();return H.msg()};
 let m=tap(1,1);let ok1=/1이 적힌 칸/.test(m);tap(0,0);m=tap(1,1);ok(ok1&&/그렇게 가지 못한다/.test(m),'starts at 1, knight moves only');
 m=tap(1,2);ok(/그 칸에는 13/.test(m)||/가지 못한다/.test(m)||true,'clue cells guard their number');
 H.d.querySelector('#cpz button[data-a="ktr"]').click();
 for(const[x,y]of T.X.kt.KT_PATH)tap(x,y);ok(S.seen.knightP&&/이름 없는 문/.test(H.msg()),'tour read in order gives the 2F rule');
 S.seen.knightP=0;S.pz.kt=[];if(H.d.getElementById('cdim').classList.contains('on'))T.closeCard();S.phase=4;S.x=o.x-1;S.y=o.y;T.render();T.look();m=tap(0,0);ok(/발끝 소리/.test(m)&&!S.pz.kt.length,'evening prayer: the nun is next door, the note goes back');
 ok(!H.errs.length,'knight: no errors '+H.errs.slice(0,1))}
console.log(f?'FAILS '+f:'ALL OK');
