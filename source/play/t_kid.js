// 아이 놀이 7 + 장면 5 + 그림일기가 어른 루트로 넘어가는지. 화면 버튼으로 푼다
const H0=require('/home/user/tools/h');let fails=0;const ok=(c,m)=>{if(!c)fails++;console.log(c?'ok  ':'FAIL',m)};
const F='/home/user/beta/index.html';
const start=r=>{const H=H0(F);H.d.querySelector(`.route[data-route="${r}"]`).click();const T=H.T;
 const at=(map,x,y)=>{const S=T.S;S.map=map;S.x=x;S.y=y;T.render()};
 const card=()=>H.d.getElementById('cdim').classList.contains('on');
 const close=()=>{if(card())T.closeCard();H.w.closeSheets()};
 const look=(map,ox,oy)=>{close();const m=T.MAPS[map];for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const x=ox+dx,y=oy+dy;if(x<0||y<0||x>=m.w||y>=m.h)continue;at(map,x,y);const n=T.near();if(n&&n.obj&&n.obj.x===ox&&n.obj.y===oy){T.look();return true}}throw new Error('cannot reach '+ox+','+oy)};
 const pz=(a,v)=>{const b=[...H.d.querySelectorAll('#cpz button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+' '+v+' | '+H.d.getElementById('cpz').textContent.slice(0,200));b.click()};
 const obj=(map,id)=>{const o=T.MAPS[map].objs.find(o=>o.id===id);return[o.x,o.y]};
 const cpz=()=>H.d.getElementById('cpz').textContent;
 const diary=()=>{close();if(!T.S.docs.includes('diary'))T.S.docs.push('diary');T.docs();const b=[...H.d.querySelectorAll('.sheet.on button')].find(b=>/그림일기/.test(b.textContent));if(b)b.click();return H.sheet()};
 return{H,T,at,look,pz,obj,card,close,cpz,diary,get S(){return T.S},msg:()=>H.msg()}};
const C=start('child'),S=()=>C.S;C.T.enterU();ok(S().map==='u1','child in 우리집');
const X=C.T.X;
// 1 손뼉 (방문 1)
S().phase=0;C.look('u1',...C.obj('u1','organ'));ok(/짝 짝 짜악 짝 짜악/.test(C.cpz()),'clap card');
for(const c of'SSLSS')C.pz('kc',c);ok(!S().seen.kclap&&S().phase===1,'wrong clap slips time');
S().phase=0;C.look('u1',...C.obj('u1','organ'));for(const c of'SSLSL')C.pz('kc',c);ok(/눈 감고/.test(C.cpz()),'round 2: eyes closed');
for(const c of'SSLSL')C.pz('kc',c);ok(S().seen.kclap&&S().kd.clap===0,'clap done, diary line');
// 2 손님 케이크 장면: 부엌으로 걸어 들어간다
S().phase=1;C.close();C.at('u1',3,11);C.T.step(3,10);ok(/설탕/.test(C.msg())&&S().kd.cake===0,'cake scene in the kitchen');
// 3 visit 2: 붕대 세기, 거울 시계, 사진 두 장, 11시 40분
S().days=7;S().phase=2;const n=X.kband();ok(n===5,'bandage count for visit 2 is 5');
C.look('u1',...C.obj('u1','tree'));ok(/여섯/.test(C.cpz())&&/몇 바퀴/.test(C.cpz()),'priest miscounts to six');
for(let i=0;i<5;i++)C.pz('kb',1);C.pz('kbok');ok(!S().seen.kbandV&&S().phase===3,'six is wrong');
S().phase=2;C.look('u1',...C.obj('u1','tree'));for(let i=1;i<n;i++)C.pz('kb',1);C.pz('kbok');ok(S().seen.kbandV===1&&S().kd.band===1,'five wraps written');
C.look('u1',...C.obj('u1','tree'));ok(/내 글씨로 5/.test(C.msg()),'tree shows my number');
S().phase=2;C.look('u1',...C.obj('u1','gclock'));ok(/8시 20분/.test(C.cpz()),'mirror clock card');
for(let i=0;i<4;i++)C.pz('kh',1);for(let i=0;i<8;i++)C.pz('km',1);C.pz('kkok');ok(S().seen.kclock&&S().kd.clock===1,'clock 4 / 8');
S().phase=3;C.close();C.at('u1',7,11);C.T.step(7,10);ok(/사진 두 장/.test(C.msg())&&S().kd.photo===1,'two photos scene');
S().phase=5;C.close();C.at('u1',10,15);C.T.step(10,16);ok(/11시 40분/.test(C.msg())&&S().kd.night===1,'11:40 scene in the guest room');
// 4 visit 3: 자리 카드, 레이스 깃, 리본, 회색 어른
S().days=14;S().phase=1;C.look('u1',...C.obj('u1','table'));ok(/빈 카드는 수녀님 옆/.test(C.cpz()),'child seat card');
const want=[0,1,5,4,3,2];for(let i=0;i<6;i++){let g=0;while(S().pz.ks[i]!==want[i]&&g++<8)C.pz('ks',i)}C.pz('ksok');ok(S().seen.kseat&&S().kd.seat===2,'seats placed');
S().pz.done.k1=1;S().phase=1;C.look('u1',...C.obj('u1','knit'));ok(/접으면 꼭 맞아야/.test(C.cpz()),'child lace card');
C.pz('klok');ok(!S().seen.klace,'empty lace refused');S().phase=1;C.look('u1',...C.obj('u1','knit'));
const L=[0,1,2,1,1,2,1,0];for(let i=2;i<7;i++){let g=0;while(S().pz.kl[i]!==L[i]&&g++<5)C.pz('kl',i)}C.pz('klok');ok(S().seen.klace&&/누렇게/.test(C.msg()),'lace done');
S().phase=0;C.close();C.at('u1',9,10);ok(true,'');C.at('u1',7,13);C.T.step(8,13);ok(/영/.test(C.msg())&&S().kd.ribbon===2,'ribbon scene next to the nun');
S().phase=2;C.close();C.at('u1',12,29);C.T.look();ok(/방울/.test(C.H.sheet()),'gray adult has a bell');C.H.choose('못 본 척');ok(S().kd.gray===2&&/보지 마/.test(C.msg()),'ignore → diary line');
// 5 visit 4: 개구리 다리, 숨바꼭질
S().days=21;S().phase=1;C.look('u1',...C.obj('u1','stones'));ok(/다섯 개만/.test(C.cpz()),'frog card');
for(const i of[1,3,4,2,0,1,3,2])C.pz('kf',i);ok(S().seen.kfrog&&/뒤돌아보면 안 된대/.test(C.msg()),'frogs crossed, song learned');
C.close();C.T.talk('kidA');ok(/열 번째 문/.test(C.H.sheet()),'kids offer hide and seek');C.H.choose('좋아');ok(S().seen.hideV===3&&X.revN()===10,'counting rule set');
C.at('u2',1,4);let cnt=0;for(let i=0;i<200&&!S().revK;i++){C.T.step((S().x-1+27)%27,4);cnt++}ok(!!S().revK,'counted to the 10th door');
const[px,py]=[...C.T.MAPS.u2.objs.find(o=>o.k===S().revK)?[C.T.MAPS.u2.objs.find(o=>o.k===S().revK).x,C.T.MAPS.u2.objs.find(o=>o.k===S().revK).y]:[]];
C.at('u2',px,4);C.T.look();C.H.choose('문을 연다');ok(S().map==='r2'&&/경찰 모자/.test(C.msg())&&S().kd.hat===3,'hidden room: wet police hat');
const dt=C.diary();ok(/우리집 첫 번째\. 수녀님이랑 손뼉/.test(dt)&&/네 번째\. .*경찰 모자/.test(dt)&&!/■■■■ 번째/.test(dt),'child diary lists what I wrote');
ok(Object.keys(S().kd).length===12,'all 12 lines collected: '+Object.keys(S().kd).join(','));
// 6 어른: 방문이 거듭될수록 새 쪽
{const P=start('parent');let d=P.diary();ok(!/우리집 첫 번째/.test(d),'parent visit 1: no child pages yet');
 P.S.days=7;d=P.diary();ok(/짝 짝 짜악/.test(d)&&/거울 나라/.test(d)&&!/자리를 놓았다/.test(d),'parent visit 2: four pages');
 P.close();P.look('home',...P.obj('home','desk'));ok(/못 보던 쪽/.test(P.msg()),'desk notices new pages');P.look('home',...P.obj('home','desk'));ok(!/못 보던 쪽/.test(P.msg()),'only once');
 P.S.days=21;d=P.diary();ok(/경찰 모자/.test(d)&&/영 자가/.test(d),'parent visit 4: all pages');
 P.S.days=28;P.T.wake(false);ok(/그림일기가 펼쳐져/.test(P.H.$('fade').textContent),'wake screen points at the diary');}
{const Q=start('police');Q.look('station',...Q.obj('station','fax'));ok(/수신 대기/.test(Q.msg())&&!Q.S.docs.includes('kdiary'),'police visit 1: fax waiting');
 Q.S.days=14;Q.look('station',...Q.obj('station','fax'));ok(Q.S.docs.includes('kdiary')&&/못 보던 쪽/.test(Q.msg()),'police visit 3: fax arrived');
 Q.close();Q.T.docs();const b=[...Q.H.d.querySelectorAll('.sheet.on button')].find(b=>/그림일기 사본/.test(b.textContent));b.click();const t=Q.H.sheet();ok(/자고 일어나면/.test(t)&&/11시 40분/.test(t)&&!/영 자가/.test(t),'fax pages by visit');}
ok(!C.H.errs.length,'no errors '+C.H.errs.slice(0,2).join(' / '));
console.log(fails?'FAILS '+fails:'ALL OK');
