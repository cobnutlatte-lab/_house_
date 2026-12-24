// harness: const H=require('./h')(path); H.T exposes internals
const fs=require('fs');const{JSDOM,VirtualConsole}=require('jsdom');
module.exports=function(p,opt={}){
 let html=fs.readFileSync(p,'utf8');
 const hook=`\nwindow.__T={get S(){return S},set S(v){S=v},MAPS,look,step,render,closeCard,visit,holT,wake,enterU,near,npcs,end,tapAt,
  get SC(){return SC},art,SCN,talk:typeof talk!=='undefined'?talk:null,docs,sleepAsk,show,canStep:typeof canStep!=="undefined"?canStep:null,tryMove,roomAt:typeof roomAt!=="undefined"?roomAt:null,scOf:typeof scOf!=="undefined"?scOf:null,objAt:typeof objAt!=="undefined"?objAt:null,blocked:typeof blocked!=="undefined"?blocked:null,M:typeof M!=="undefined"?M:null,X:typeof __X!=='undefined'?__X:{}};`;
 const end=html.lastIndexOf('\n}\n</script>');html=html.slice(0,end)+hook+html.slice(end);
 const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.message||e)+' '+(e.detail&&e.detail.stack||'').split('\n').slice(0,3).join('|')));vc.on('error',e=>errs.push('console.error '+e));
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.org/',beforeParse(w){w.OX_SKIP=1;if(opt.storage)for(const k in opt.storage)w.localStorage.setItem(k,opt.storage[k]);if(opt.nameSheet===undefined)w.URIJIP_AUTONAME=opt.name||1;w.AudioContext=undefined;if(!opt.locked)w.localStorage.setItem('urijip-dev','1');if(opt.store)for(const k in opt.store)w.localStorage.setItem(k,opt.store[k])}});
 const w=dom.window,d=w.document;
 const H={w,d,T:w.__T,errs,$:id=>d.getElementById(id),msg:()=>d.getElementById('msg').textContent,
  choose(t){const b=[...d.querySelectorAll('.sheet.on .ch,.sheet.on button')].find(b=>b.textContent.includes(t));if(!b)throw new Error('no choice '+t+' | '+(d.querySelector('.sheet.on')||{}).textContent);b.click()},
  sheet(){const s=d.querySelector('.sheet.on');return s?s.textContent:''},
  at(map,x,y){const S=w.__T.S;S.map=map;S.x=x;S.y=y;w.__T.render()}};
 return H};
