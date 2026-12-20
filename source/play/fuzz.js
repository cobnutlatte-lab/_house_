// random play: moves, taps, card buttons, choices, sleeps; report runtime errors
const L=require('./lib');const route=process.argv[2],N=+process.argv[3]||3000,seed=+process.argv[4]||1;
let r=seed;const rnd=n=>{r=(r*1103515245+12345)%2147483648;return r%n};
let P=L(route),restarts=0,ends={};
for(let i=0;i<N;i++){const{T,d}=P;
 if(P.ended()){const e=P.ends()[route]||[];for(const x of e)ends[x]=1;P=L(route);restarts++;continue}
 const scr=d.querySelector('.scr.on');if(scr&&scr.id==='fade'){P.$('up').click();continue}
 const k=rnd(10);try{
 if(d.querySelector('.sheet.on')){const b=[...d.querySelectorAll('.sheet.on .ch:not(.close)')];if(b.length&&k<8)b[rnd(b.length)].click();else P.close();continue}
 if(P.card()){const b=[...P.$('cpz').querySelectorAll('button[data-a]')];if(b.length&&k<7)b[rnd(b.length)].click();else T.closeCard();continue}
 if(k<6){const[dx,dy]=[[0,1],[0,-1],[1,0],[-1,0]][rnd(4)];T.tryMove(dx,dy)}
 else if(k<8)T.look();
 else{const S=T.S,m=T.MAPS[S.map];T.tapAt(rnd(m.w),rnd(m.h))}
 }catch(e){console.log('THROW',route,i,String(e.stack).split('\n').slice(0,2).join('|'));break}
 if(P.H.errs.length){console.log('ERR',route,i,P.H.errs);break}}
console.log(route,'seed',seed,'restarts',restarts,'ends',Object.keys(ends).join(','),'errs',P.H.errs.length);process.exit(0)
