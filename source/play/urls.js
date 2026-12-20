const L=require('./lib');const pub=new Set(require('/tmp/pub.json'));const LYA=new Set(Object.keys(require('/home/user/beta/lyatlas.json').m));
const seen=new Set();let r=11;const rnd=n=>{r=(r*1103515245+12345)%2147483648;return r%n};
for(const route of ['parent','police','child']){let P=L(route);
 for(let i=0;i<4000;i++){const{T,d}=P;
  if(i%10==0){for(const m of d.documentElement.outerHTML.matchAll(/img\/[A-Za-z0-9_\/\-\.]+\.(webp|png|jpg)/g))seen.add(m[0])}
  if(P.ended()){P=L(route);continue}
  const scr=d.querySelector('.scr.on');if(scr&&scr.id==='fade'){P.$('up').click();continue}
  const k=rnd(10);try{
  if(d.querySelector('.sheet.on')){const b=[...d.querySelectorAll('.sheet.on .ch:not(.close)')];if(b.length&&k<8)b[rnd(b.length)].click();else P.close();continue}
  if(P.card()){const b=[...P.$('cpz').querySelectorAll('button[data-a]')];if(b.length&&k<7)b[rnd(b.length)].click();else T.closeCard();continue}
  if(k<6){const[dx,dy]=[[0,1],[0,-1],[1,0],[-1,0]][rnd(4)];T.tryMove(dx,dy)}else if(k<8)T.look();else{const S=T.S,m=T.MAPS[S.map];T.tapAt(rnd(m.w),rnd(m.h))}
  }catch(e){console.log('THROW',e.message);break}}}
const bad=[...seen].filter(u=>!pub.has(u)&&!LYA.has(u));console.log('seen',seen.size,'not published',bad.slice(0,30));process.exit(0)
