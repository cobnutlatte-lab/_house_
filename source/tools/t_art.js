const H=require('./h')(process.argv[2]);const{T,d}=H;
d.querySelector('.route[data-route="parent"]').click();
const seen={};
for(const[k,c]of Object.entries(T.SCN)){const m=T.MAPS[c.map];const r=c.rooms==='all'?m.rooms[0]:m.rooms.find(r=>r.id===c.rooms[0]);
 H.at(c.map,r.x+(r.w>>1),r.y+(r.h>>1));const n=d.querySelectorAll('#artW i.ly').length,ni=d.querySelectorAll('#artW img.ly').length;seen[k]=[n,ni]}
console.log(JSON.stringify(seen));console.log('errs',H.errs.slice(0,5));
