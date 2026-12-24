// 전수 점검 2: 모든 루트·방문·시간대에서 물건을 살펴보고, 사람과 이야기하고, 문서·소지품을 열어 깨진 글이 있는지
const H0=require('../tools/h');const B=process.argv[2]||'/home/user/beta/index.html';
const BAD=[/undefined/,/NaN/,/⟦/,/\[object/,/\bnull\b/,/function\s*\(/,/=>/,/\$\{/];
const out=new Map();const add=(k,v)=>{if(!out.has(k))out.set(k,new Set());out.get(k).add(v)};
const vis=H=>['#play','.sheet.on','#cdim.on','#endp'].map(q=>[...H.d.querySelectorAll(q)].map(e=>e.textContent).join(' ')).join(' ');
const scan=(H,where)=>{const t=vis(H);for(const b of BAD){const m=t.match(b);if(m){const i=t.search(b);add('broken text: '+b,where+' … '+t.slice(Math.max(0,i-30),i+30).replace(/\s+/g,' '))}}};
for(const route of['child','parent','police']){
 const H=H0(B,{name:'민준'});H.w.localStorage.setItem('urijip-name',JSON.stringify('민준'));H.d.querySelector(`.route[data-route="${route}"]`).click();
 const T=H.T,S=T.S;S.inv.smile=1;T.enterU&&T.enterU();
 for(const v of[0,1,2,3,4])for(const ph of[0,2,4]){
  for(const mk of['home','station','u1','u2','r2','ch']){const m=T.MAPS[mk];if(!m||!m.objs)continue;
   for(const o of m.objs){S.days=v*7;S.phase=ph;S.dead=false;S.esc=null;S.map=mk;H.w.closeSheets();try{T.closeCard()}catch(e){}
    let got=false;for(const[dx,dy]of[[0,0],[0,1],[0,-1],[1,0],[-1,0]]){S.x=o.x+dx;S.y=o.y+dy;if(!T.roomAt(m,S.x,S.y))continue;const n=T.near();if(n&&n.obj&&n.obj.id===o.id){got=true;break}}
    if(!got)continue;const e0=H.errs.length;try{T.look()}catch(e){add('look throws',`${route} v${v+1} ph${ph} ${mk}:${o.id} ${e.message}`)}
    if(H.errs.length>e0)add('script error on look',`${route} v${v+1} ${mk}:${o.id} ${H.errs[H.errs.length-1]}`);
    scan(H,`${route} v${v+1} ph${ph} ${mk}:${o.id}`);
    if(S.dead){S.dead=false}}}
  // people
  S.map='u1';S.days=v*7;S.phase=ph;for(const id of['nun','priest','child']){H.w.closeSheets();try{T.closeCard()}catch(e){}const n=T.npcs().find(n=>n.id===id);if(!n)continue;S.x=n.x;S.y=n.y+1;T.render();try{T.talk(id)}catch(e){add('talk throws',`${route} ${id} ${e.message}`)}scan(H,`${route} v${v+1} ph${ph} talk ${id}`);
   const kq=H.d.getElementById('kwq');if(kq){kq.click();scan(H,`${route} v${v+1} keywords ${id}`)}}
  H.w.closeSheets();
  // docs & inventory with everything
  S.docs=[...new Set([...(S.docs||[]),'diary','agency','kdiary','journal','riddle'])];
  try{T.docs()}catch(e){add('docs throws',e.message)}for(const tab of H.d.querySelectorAll('.sheet.on .tab')){tab.click();scan(H,`${route} v${v+1} doc ${tab.textContent}`)}H.w.closeSheets();
  Object.assign(S.inv,{phA:1,phB:1,glass:1,photo:2,scoreA:1,scoreB:1,disc:1,shuttle:1});const ib=H.d.getElementById('invBtn');if(ib){ib.click();scan(H,`${route} v${v+1} inventory`)}H.w.closeSheets();
 }
 if(H.errs.length)add('script errors',route+': '+[...new Set(H.errs)].slice(0,5).join(' | '))}
let n=0;for(const[k,s]of out){const a=[...s];n+=a.length;console.log(`\n■ ${k} (${a.length})`);for(const x of a.slice(0,60))console.log('  '+x)}
console.log(n?`\n${n} FINDINGS`:'ALL OK');
