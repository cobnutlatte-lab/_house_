// 무작위 플레이(화면 누르기·방향키·살펴보기·선택지·퍼즐 버튼). 매 동작 뒤: 방 안에 서 있는지, 그림이 있는 층에서 그림이 꺼지지 않았는지, 스크립트 오류가 없는지
const H0=require('../tools/h');const B=process.argv[3]||'/home/user/beta/index.html';const N=+process.argv[2]||4000;
let seed=+process.argv[4]||1;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;const pick=a=>a[Math.floor(rnd()*a.length)];
const bad=new Map();const add=(k,v)=>{if(!bad.has(k))bad.set(k,[]);if(bad.get(k).length<6)bad.get(k).push(v)};
for(const route of['child','parent','police']){
 const H=H0(B,{name:'민준'});const w=H.w;
 // 타이머를 손으로 돌린다
 const iv=new Map();let id=1;w.setInterval=(f)=>{const k=id++;iv.set(k,f);return k};w.clearInterval=k=>iv.delete(k);
 const to=[];w.setTimeout=(f,ms)=>{to.push(f);return 0};
 const tick=n=>{for(let i=0;i<n;i++){for(const f of[...iv.values()])try{f()}catch(e){add('timer error',e.message)}while(to.length){const f=to.shift();try{f()}catch(e){add('timeout error',e.message)}}}};
 H.w.localStorage.setItem('urijip-name',JSON.stringify('민준'));H.d.querySelector(`.route[data-route="${route}"]`).click();tick(3);
 const T=H.T;let S=T.S;S.inv.smile=1;T.enterU&&T.enterU();tick(2);
 const hasArt=m=>Object.values(T.SCN).some(c=>c.map===m);let last='';
 for(let i=0;i<N;i++){S=T.S;if(!S)break;
  const sh=H.d.querySelector('.sheet.on'),card=H.d.getElementById('cdim').classList.contains('on');
  try{
   if(S.dead||H.d.getElementById('endp')&&H.d.getElementById('endp').classList.contains('on')){S.dead=false;H.w.closeSheets();T.closeCard&&T.closeCard();T.show&&T.show('play');S.map='u1';S.x=6;S.y=26;T.render();last='reset';continue}
   if(sh){const bs=[...sh.querySelectorAll('button')].filter(b=>!b.disabled);if(bs.length){const b=pick(bs);last='sheet:'+b.textContent.slice(0,10);b.click()}else H.w.closeSheets()}
   else if(card){const bs=[...H.d.querySelectorAll('#cpz button[data-a]')].filter(b=>!b.disabled);if(bs.length&&rnd()<.7){const b=pick(bs);last='card:'+b.dataset.a;b.click()}else{last='closecard';T.closeCard()}}
   else{const r=rnd(),m=T.M();
    if(S.map==='home'||S.map==='station'){if(rnd()<.3){T.enterU();last='enterU'}else{const o=pick(m.objs);last='tap obj '+o.id;T.tapAt(o.x,o.y)}}
    else if(r<.45){const x=Math.floor(rnd()*m.w),y=Math.floor(rnd()*m.h);last=`tap ${S.map}(${x},${y}) from (${S.x},${S.y})`;T.tapAt(x,y)}
    else if(r<.8){const[dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1]]);last=`move ${dx},${dy} at ${S.map}(${S.x},${S.y})`;T.tryMove(dx,dy)}
    else{last='look';T.look()}}
  }catch(e){add('action throws',`${route} ${last}: ${e.message}`)}
  tick(1+Math.floor(rnd()*25));S=T.S;
  if(S&&!S.dead&&T.MAPS[S.map]){const m=T.MAPS[S.map];if(!T.roomAt(m,S.x,S.y))add('standing outside any room',`${route} ${S.map}(${S.x},${S.y}) after ${last}`);
   else if(hasArt(S.map)&&H.d.getElementById('play').classList.contains('on')&&!T.scOf())add('picture gone (grid view)',`${route} ${S.map}(${S.x},${S.y}) after ${last}`);
   const o=T.objAt(m,S.x,S.y);if(o&&!o.nb&&!(o.w>1||o.h>1)&&!['touch'].includes(o.id))add('standing on a blocking object',`${route} ${S.map}(${S.x},${S.y}) ${o.id} after ${last}`)}
  if(H.errs.length){add('script error',`${route} after ${last}: ${H.errs.join(' | ')}`);H.errs.length=0}
 }
 console.log(route,'done; visit',T.visit(),'map',T.S&&T.S.map)}
let n=0;for(const[k,a]of bad){n+=a.length;console.log('■ '+k);for(const x of a)console.log('  '+x)}
console.log(n?n+' FINDINGS':'ALL OK');
