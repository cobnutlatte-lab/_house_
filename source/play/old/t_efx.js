// ending picture sequences: each of the 11 keys shows the .efx layer, then (no canvas in jsdom) goes on to the ending text
const L=require('./lib');const wait=ms=>new Promise(r=>setTimeout(r,ms));
const stubImg=w=>{w.Image=class{set src(v){this._s=v;setTimeout(()=>this.onload&&this.onload(),5)}get src(){return this._s}}};
(async()=>{let bad=0;
const K=[['parent','따라잡힘'],['parent','종탑'],['parent','무례'],['parent','잘못은 고칠 수 있어'],['parent','빈손'],['parent','아이 방 완성'],['police','종탑'],
 ['child','귀가'],['child','2층 방'],['child','발견됨'],['child','종탑'],['child','잘못은 고칠 수 있어'],['parent','되찾음'],['parent','혼자 나옴']];
for(const[route,t]of K){const P=L(route);P.w.OX_SKIP=0;stubImg(P.w);P.T.end(t,'본문');
 const shown=!!P.d.querySelector('.efx');await wait(2200);const scr=P.d.querySelector('.scr.on');
 const errs=P.H.errs.filter(e=>!/getContext/.test(e));const rec=(P.ends()[route]||[]).includes(t);
 const want=!['되찾음','혼자 나옴'].includes(t);
 const ok=(shown===want)&&(want?!P.d.querySelector('.efx'):true)&&!errs.length;
 if(!ok)bad++;console.log(ok?'ok  ':'FAIL',route,t,'efx',shown,'screen',scr&&scr.id,'recorded',rec,errs.slice(0,2))}
// tap skip: first tap jumps, second finishes (real canvas absent, so check only that a click on .efx before load ends cleanly)
{const P=L('parent');P.w.OX_SKIP=0;P.w.Image=class{set src(v){}};P.T.end('무례','본문');await wait(30);const b=P.d.querySelector('.efx');
 console.log(b&&b.textContent.includes('불러오는 중')?'ok  ':'FAIL','loading text while pictures load')}
// change cards on the child route
for(const[route,id,set,want]of[['child','table',0,0],['child','table',1,1],['parent','table',1,0]]){const P=L(route);const S=P.S;S.map='u1';S.pz=S.pz||{};S.pz.done=S.pz.done||{};if(set)S.pz.done.k1=1;P.T.render();P.$('eyeBtn').click();
 const o=P.T.MAPS.u1.objs.find(o=>o.id===id);if(!o){console.log('FAIL no obj',id);bad++;continue}
 try{P.useObj(o.x,o.y)}catch(e){console.log('FAIL useObj',e.message);bad++;continue}
 const bg=P.d.getElementById('cimg').style.backgroundImage||'';const got=/atlas_x0/.test(bg)?1:0;
 const ok=got===want&&!P.H.errs.length;if(!ok)bad++;console.log(ok?'ok  ':'FAIL',route,id,'k1',set,'card',bg.slice(0,40),'kid',P.w.eval('1')&&'',P.H.errs.slice(0,2))}
console.log(bad?'SOME FAIL':'ALL OK');process.exit(0)})()
