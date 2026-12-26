// 전수 점검: 모든 루트·방문·시간대에서 걸어갈 수 있는 칸, 물건·사람·출입구에 닿는지, 그림 없는 칸이 있는지
const H0=require('../tools/h');const B=process.argv[2]||'/home/user/beta/index.html';
const out=new Map();const add=(k,v)=>{if(!out.has(k))out.set(k,new Set());out.get(k).add(v)};
for(const route of['child','parent','police']){
 const H=H0(B,{name:'민준'});H.w.localStorage.setItem('urijip-name',JSON.stringify('민준'));H.d.querySelector(`.route[data-route="${route}"]`).click();
 const T=H.T,S=T.S;S.inv.smile=1;if(T.enterU)T.enterU();
 const maps=Object.keys(T.MAPS).filter(k=>T.MAPS[k].rooms&&T.MAPS[k].rooms.length);
 const hasArt=m=>Object.values(T.SCN).some(c=>c.map===m);
 for(const v of[0,1,2,3,4])for(const ph of[0,1,2,3,4,5])for(const esc of[false,true]){
  if(esc&&route==='child')continue;
  S.days=v*7;S.phase=ph;S.dead=false;S.chase=null;S.hurt=null;S.esc=esc?{open:1,t:0,at:999}:null;S.carry=false;S.inClosed=false;
  for(const mk of maps){const m=T.MAPS[mk];S.map=mk;
   // entry tiles: trigger targets into this map + this map's own trigger tiles' neighbours
   const ent=[];for(const k2 of Object.keys(T.MAPS))for(const t of(T.MAPS[k2].trig||[]))if(t.to===mk)ent.push([t.tx,t.ty]);
   if(mk==='u1')ent.push([10,27],[6,27]);if(mk==='r2')for(const t of m.trig)ent.push([t.x,t.y]);if(mk==='home'||mk==='station'){const r=m.rooms[0];ent.push([r.x+1,r.y+1])}
   if(!ent.length){for(const r of m.rooms)if(r.k!=='locked'){ent.push([r.x,r.y]);break}}
   const key=(x,y)=>y*1000+x,seen=new Set();let q=[];
   for(const[x,y]of ent){S.x=x;S.y=y;if(T.roomAt(m,x,y)){seen.add(key(x,y));q.push([x,y])}else add('entry tile outside room',`${route} ${mk} (${x},${y})`)}
   while(q.length){const nq=[];for(const[x,y]of q){for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0]]){let nx=x+dx,ny=y+dy;if(m.wrap!==undefined&&ny===m.wrap)nx=(nx+m.w)%m.w;
     if(nx<0||ny<0||nx>=m.w||ny>=m.h||seen.has(key(nx,ny)))continue;S.x=x;S.y=y;let ok;try{ok=T.canStep(x,y,nx,ny)}catch(e){add('canStep error',e.message);continue}
     if(ok!==true)continue;seen.add(key(nx,ny));nq.push([nx,ny])}}q=nq}
   const reach=(x,y)=>seen.has(key(x,y));
   for(const k of seen){const x=k%1000,y=(k/1000)|0;if(!T.roomAt(m,x,y))add('walkable tile outside any room',`${route} ${mk} (${x},${y})`);
    else if(hasArt(mk)){S.x=x;S.y=y;if(!T.scOf())add('walkable tile with no picture (grid view)',`${route} ${mk} (${x},${y}) room=${T.roomAt(m,x,y).id}`)}}
   for(const o of m.objs||[]){if(o.dark)continue;const w=o.w||1,h=o.h||1;let ok=false;
    for(let yy=o.y;yy<o.y+h&&!ok;yy++)for(let xx=o.x;xx<o.x+w&&!ok;xx++){if(o.nb&&reach(xx,yy))ok=true;for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]])if(reach(xx+dx,yy+dy))ok=true}
    if(!ok)add('object nobody can reach',`${route} ${mk} ${o.id} '${o.n}' (${o.x},${o.y})`)}
   for(const t of m.trig||[]){if(!reach(t.x,t.y)){let adj=false;for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]])if(reach(t.x+dx,t.y+dy))adj=true;if(!adj)add('exit nobody can reach',`${route} ${mk} '${t.n}' (${t.x},${t.y})`)}
    if(t.to){const tm=T.MAPS[t.to];if(!tm||!T.roomAt(tm,t.tx,t.ty))add('exit lands outside a room',`${mk} '${t.n}' → ${t.to} (${t.tx},${t.ty})`);else if(T.objAt(tm,t.tx,t.ty)&&!T.objAt(tm,t.tx,t.ty).nb)add('exit lands on a blocking object',`${mk} '${t.n}' → ${t.to} (${t.tx},${t.ty}) ${T.objAt(tm,t.tx,t.ty).id}`)}}
   for(const r of m.rooms){if(r.k==='locked'||r.id==='closed')continue;let any=false;for(let y=r.y;y<r.y+r.h&&!any;y++)for(let x=r.x;x<r.x+r.w&&!any;x++)if(reach(x,y))any=true;
    if(!any)add('room nobody can enter',`${route} ${mk} ${r.id} v${v+1} ph${ph}${esc?' esc':''}`)}
   if(mk==='u1'){S.map='u1';for(const n of T.npcs()){let ok=reach(n.x,n.y);for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]])if(reach(n.x+dx,n.y+dy))ok=true;if(!ok)add('person nobody can reach',`${route} ${n.id} (${n.x},${n.y}) v${v+1} ph${ph}${esc?' esc':''}`)}}
   // two things on one tile
   const occ={};for(const o of m.objs||[]){const w=o.w||1,h=o.h||1;for(let yy=o.y;yy<o.y+h;yy++)for(let xx=o.x;xx<o.x+w;xx++){const kk=xx+','+yy;if(occ[kk]&&v===0&&ph===0&&!esc)add('two objects on one tile',`${mk} (${kk}) ${occ[kk]} + ${o.id}`);occ[kk]=o.id}}
  }}
 if(H.errs.length)add('script errors',route+': '+H.errs.slice(0,3).join(' | '))}
let n=0;for(const[k,s]of out){const a=[...s];n+=a.length;console.log(`\n■ ${k} (${a.length})`);for(const x of a)console.log('  '+x);if(a.length>40)console.log('  …')}
console.log(n?`\n${n} FINDINGS`:'ALL OK');
