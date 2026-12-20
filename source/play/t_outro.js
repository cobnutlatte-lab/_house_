const L=require('./lib');(async()=>{for(const route of['parent','police']){const P=L(route);P.w.OX_SKIP=0;P.S.map='u1';
P.T.end(route==='parent'?'되찾음':'발견','본문');await new Promise(r=>setTimeout(r,2500));const o=P.d.getElementById('outro');
console.log(route,'outro shown',!!o,'canvas',!!(o&&o.querySelector('canvas')),'planes',o?o.querySelectorAll('.oxpl').length:0,'errs',P.H.errs.slice(0,3));
if(o)o.click();await new Promise(r=>setTimeout(r,1200));if(o)o.click();await new Promise(r=>setTimeout(r,1500));console.log('  after tap: end screen',P.d.querySelector('.scr.on')&&P.d.querySelector('.scr.on').id,'outro still in page',!!P.d.getElementById('outro'),P.H.errs.filter(e=>!/getContext/.test(e)).length)}process.exit(0)})()
