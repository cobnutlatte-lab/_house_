// playtest helpers: real moves via BFS over canStep, taps, card buttons, choices
const H0=require('/home/user/tools/h');
module.exports=function(route,opt){
 const H=H0('/home/user/beta/index.html',opt||{});const{T,$,d,w}=H;
 d.querySelector(`.route[data-route="${route}"]`).click();
 const P={H,T,$,d,w,get S(){return T.S},
  ends:()=>JSON.parse(w.localStorage.getItem('urijip-beta-endings')||'{}'),
  ended:()=>d.getElementById('end')&&d.getElementById('end').classList.contains('on')||!!T.S.dead,
  endText:()=>(d.getElementById('end')||{}).textContent||'',
  card:()=>$('cdim').classList.contains('on'),
  close(){if(P.card())T.closeCard();w.closeSheets()},
  pz(a,v){const b=[...$('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+' '+v+' | '+$('cpz').textContent.slice(0,200));b.click()},
  choose:t=>H.choose(t),sheet:()=>H.sheet(),msg:()=>H.msg(),
  path(tx,ty,adj){const S=T.S,m=T.MAPS[S.map],k=(x,y)=>x+','+y,prev=new Map([[k(S.x,S.y),null]]);let q=[[S.x,S.y]],hit=null;
   const goal=(x,y)=>adj?Math.abs(x-tx)+Math.abs(y-ty)===1:x===tx&&y===ty;if(goal(S.x,S.y))return[];
   while(q.length&&!hit){const nq=[];for(const[x,y]of q){for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=m.w||ny>=m.h||prev.has(k(nx,ny)))continue;if(T.canStep(x,y,nx,ny)!==true)continue;prev.set(k(nx,ny),[x,y]);if(goal(nx,ny)){hit=[nx,ny];break}nq.push([nx,ny])}if(hit)break}q=nq}
   if(!hit)return null;const p=[];for(let c=hit;c&&!(c[0]===S.x&&c[1]===S.y);c=prev.get(k(c[0],c[1])))p.unshift(c);return p},
  walk(tx,ty,adj,lim=200){let n=0;while(n++<lim){if(P.ended())return'ended';const S=T.S;if(adj?Math.abs(S.x-tx)+Math.abs(S.y-ty)===1:S.x===tx&&S.y===ty)return true;const p=P.path(tx,ty,adj);if(!p)return false;if(!p.length)return true;const m0=S.map;P.close();T.step(p[0][0],p[0][1]);if(T.S.map!==m0)return'map'}return'lim'},
  tap(x,y){P.close();T.tapAt(x,y)},
  useObj(x,y){const r=P.walk(x,y,true);if(r!==true)throw new Error('cannot reach '+x+','+y+' → '+r+' from '+T.S.map+' '+T.S.x+','+T.S.y);P.tap(x,y)}};
 return P};
