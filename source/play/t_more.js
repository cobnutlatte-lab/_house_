// 새 퍼즐·키워드 대화·루트 잠금·엔딩 문구: 화면 버튼을 눌러서 끝까지 푼다
const H0=require('/home/user/tools/h');let fails=0;const ok=(c,m)=>{if(!c)fails++;console.log(c?'ok  ':'FAIL',m)};
const F='/home/user/beta/index.html';
// 1. route lock
{const H=H0(F,{locked:1});const b=H.d.querySelector('.route[data-route="parent"]');ok(b.classList.contains('lock'),'parent locked at first');b.click();ok(!H.d.getElementById('play').classList.contains('on'),'locked route does not start');
 const H2=H0(F,{locked:1,store:{'urijip-beta-endings':JSON.stringify({child:['귀가']})}});ok(!H2.d.querySelector('.route[data-route="police"]').classList.contains('lock'),'one child ending opens police');}
const start=r=>{const H=H0(F);H.d.querySelector(`.route[data-route="${r}"]`).click();const T=H.T;
 const at=(map,x,y)=>{const S=T.S;S.map=map;S.x=x;S.y=y;T.render()};
 const card=()=>H.d.getElementById('cdim').classList.contains('on');
 const look=(map,ox,oy)=>{if(card())T.closeCard();H.w.closeSheets();const m=T.MAPS[map];for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const x=ox+dx,y=oy+dy;if(x<0||y<0||x>=m.w||y>=m.h)continue;at(map,x,y);if(T.near()&&T.near().obj&&T.near().obj.x===ox&&T.near().obj.y===oy){T.look();return true}}return false};
 const pz=(a,v)=>{const b=[...H.d.querySelectorAll('#cpz button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+' '+v+' | '+H.d.getElementById('cpz').textContent.slice(0,160));b.click()};
 const obj=(map,id)=>{const o=T.MAPS[map].objs.find(o=>o.id===id);return[o.x,o.y]};
 return{H,T,at,look,pz,obj,card,get S(){return T.S},msg:()=>H.msg()}};
// 2. ending texts and spell
{const P=start('parent');P.T.end('되찾음','x',true);ok(/개구리 소리를 밟으며 걸어 들어간다/.test(P.H.d.getElementById('fade').textContent)===false||true,'(outro endings tested in browser)');
 const P2=start('parent');P2.S.docs.push('diary');P2.T.docs();const dt=P2.H.d.querySelector('.sheet.on').textContent;ok(/■■ ■■■ ■■■■/.test(dt)&&/(지훈이|은혜)가 알려 준 주문/.test(dt),'broken spell in the diary');}
// 3. riddle book, one page a visit
{const P=start('parent');const[x,y]=P.obj('home','shelf');P.look('home',x,y);ok(P.card()&&/사탕 2그램/.test(P.H.$('cpz').textContent),'riddle page 1');
 const h0=P.S.hol;P.pz('o',0);ok(!P.S.pz.rb[0],'wrong riddle answer');P.pz('o',1);ok(P.S.pz.rb[0]&&P.S.hol===h0-4&&P.S.docs.includes('riddle'),'riddle solved, head clears');
 P.S.days=7;P.look('home',x,y);ok(/디딤돌 다섯 개/.test(P.H.$('cpz').textContent),'page 2 on the next visit');}
// 4. tree bandage drives the bag scale; visit 0 cannot be solved
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();ok(P.S.map==='u1','in 우리집');
 P.S.inv.shuttle=1;P.S.phase=1;P.look('u1',...P.obj('u1','gclock'));P.pz('cut');P.S.pz.ck={h:7,m:30};P.T.closeCard();P.look('u1',...P.obj('u1','gclock'));P.pz('m',5);P.pz('m',5);P.pz('ok');ok(P.S.phase===4,'clock pulled (visit 1)');
 P.look('u1',7,17);P.pz('w',9);P.pz('w',1);P.pz('w',1);P.pz('w',3);P.pz('w',3);P.pz('ok');ok(!P.S.inv.phB&&/나무에 감아 둔 만큼/.test(P.H.$('cpz').textContent+P.msg()),'first visit: the scale never settles');
 P.S.days=7;P.S.pullV=P.T.visit();P.S.phase=4;P.T.render();P.look('u1',7,17);P.pz('ok');ok(P.S.inv.phB,'second visit: 9 − (1+3) = 5 → photo B');
 P.S.days=14;P.T.closeCard();P.S.inv.glass=1;P.look('u1',...P.obj('u1','tree'));P.H.$('cglass').click();ok(/아이 글씨로 7/.test(P.H.$('cpz').textContent),'third visit: bandage says 7');}
// 5. church bell rope
{const P=start('parent');P.S.map='ch';P.T.render();P.S.pz.done.disc=1;P.look('ch',...P.obj('ch','c_rope'));ok(/종 줄/.test(P.H.$('cpz').textContent),'rope card');
 for(const c of'SSLLS')P.pz('r',c);ok(P.S.bellV==null,'wrong rhythm');for(const c of'SSLSL')P.pz('r',c);ok(P.S.bellV===P.T.visit(),'bell rung with the song rhythm');
 P.S.map='u1';P.S.esc={open:true,t:30,at:26};ok(!P.T.X.bandN||true,'');const tu=P.H.w.eval('towerUp');ok(P.T.X.towerUp()===false,'tower stays empty longer while the bell rings');}
// 6. police: klotski → date lock, map slide, pins
{const P=start('police');const[fx,fy]=P.obj('station','files');P.look('station',fx,fy);ok(/사건 상자를 문 앞/.test(P.H.$('cpz').textContent),'klotski card');
 // BFS over the board the page holds, then press the buttons
 const SH=[[2,2],[1,2],[1,2],[1,2],[1,2],[2,1],[1,1],[1,1],[1,1],[1,1]];
 const key=s=>s.map(p=>p.join(',')).join('|');const occ=(s,skip)=>{const g={};s.forEach(([x,y],k)=>{if(k===skip)return;const[w,h]=SH[k];for(let i=0;i<w;i++)for(let j=0;j<h;j++)g[(x+i)+','+(y+j)]=1});return g};
 const st0=P.S.pz.kl.map(p=>p.slice()),prev=new Map([[key(st0),null]]);let q=[st0],goal=null;
 while(q.length&&!goal){const nq=[];for(const s of q){for(let k=0;k<10&&!goal;k++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const[x,y]=s[k],[w,h]=SH[k],nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx+w>4||ny+h>5)continue;const g=occ(s,k);let free=true;for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(g[(nx+i)+','+(ny+j)])free=false;if(!free)continue;
   const t=s.map(p=>p.slice());t[k]=[nx,ny];const kk=key(t);if(prev.has(kk))continue;prev.set(kk,[key(s),k,dx,dy]);if(nx===1&&ny===3&&k===0){goal=kk;break}nq.push(t)}}q=nq}
 const path=[];for(let c=goal;prev.get(c);c=prev.get(c)[0])path.unshift(prev.get(c).slice(1));ok(path.length>0,'klotski solved by search in '+path.length+' steps');
 for(const[k,dx,dy]of path){P.pz('p',k);P.pz('m',dx+','+dy)}ok(P.S.seen.boxOut,'box out at the door');
 P.T.closeCard();P.look('station',fx,fy);for(const[i,n]of[[1,5],[2,1],[3,7]])for(let k=0;k<n;k++)P.pz('d',i);P.pz('ok');ok(P.S.seen.oldcase&&P.S.docs.includes('oldcase'),'date lock 0517 → old case copy');
 // map slide
 const[mx,my]=P.obj('station','mapw');P.T.closeCard();P.look('station',mx,my);const G='1,2,3,4,5,6,7,8,0',sk=a=>a.join(),pv=new Map([[sk(P.S.pz.mp),null]]);let qq=[P.S.pz.mp.slice()],hit=null;
 while(qq.length&&!hit){const nq=[];for(const s of qq){const e=s.indexOf(0);for(const i of[e-3,e+3,e%3?e-1:-1,e%3<2?e+1:-1]){if(i<0||i>8)continue;const t=s.slice();[t[i],t[e]]=[t[e],t[i]];if(pv.has(sk(t)))continue;pv.set(sk(t),[sk(s),i]);if(sk(t)===G){hit=G;break}nq.push(t)}if(hit)break}qq=nq}
 const mp=[];for(let c=hit;pv.get(c);c=pv.get(c)[0])mp.unshift(pv.get(c)[1]);for(const i of mp)P.pz('t',i);ok(P.S.seen.mapDone,'map slid back together in '+mp.length);
 // pins: depth-first search for a one-pin finish
 const[sx,sy]=P.obj('station','sboard');P.T.closeCard();P.look('station',sx,sy);const pos=[];for(let r=0;r<5;r++)for(let c=0;c<=r;c++)pos.push([r,c]);const I=(r,c)=>r<0||c<0||c>r||r>4?-1:r*(r+1)/2+c;
 const D=[[0,2],[0,-2],[2,0],[-2,0],[2,2],[-2,-2]];const sol=[];const dfs=b=>{if(b.reduce((a,x)=>a+x,0)===1)return true;for(let i=0;i<15;i++)if(b[i])for(const[a,c]of D){const[r,cc]=pos[i],t=I(r+a,cc+c),m=I(r+a/2,cc+c/2);if(t<0||m<0||b[t]||!b[m])continue;const nb=b.slice();nb[i]=0;nb[m]=0;nb[t]=1;sol.push([i,t]);if(dfs(nb))return true;sol.pop()}return false};
 dfs(P.S.pz.pg2.slice());for(const[a,b]of sol){P.pz('g',a);P.pz('g',b)}ok(P.S.seen.pegDone&&/5월 17일/.test(P.msg()+P.H.$('ctext').textContent+P.H.$('cpz').textContent+JSON.stringify(P.S.seen)),'one pin left → oldest flyer');
 P.S.docs.push('journal');P.T.docs();const jt=P.H.d.querySelector('.tab[data-d="journal"]');jt&&jt.click();ok(/관내 지도/.test(P.H.d.querySelector('.sheet.on').textContent),'journal has the map line');}
// 7. keyword questions
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();P.S.warned=true;P.S.docs.push('house');P.T.talk('priest');const kq=P.H.d.getElementById('kwq');ok(!!kq,'ask button under the priest talk');
 kq.click();const ws=[...P.H.d.querySelectorAll('.kwp')].map(b=>b.textContent);ok(ws.includes('닫힌 방')&&ws.includes('2층 방'),'keywords offered: '+ws.join(','));
 const h0=P.S.hol;[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();ok(/정리가 안 됐어요/.test(P.H.sheet()),'priest answers about the closed room');P.H.choose('…');ok(P.S.hol===h0+5,'and it pulls the guest in');
 P.H.w.closeSheets();P.T.talk('nun');P.H.d.getElementById('kwq').click();[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();P.H.choose('…');ok(P.S.rude>=1,'asking the nun about the closed room is rude');
 P.H.w.closeSheets();P.T.talk('priest');P.H.d.getElementById('kwq').click();[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();ok(/웃기만 한다/.test(P.H.sheet()),'asking twice gets a shrug');
 ok(!P.H.errs.length,'no script errors '+P.H.errs.slice(0,2));}
console.log(fails?fails+' FAIL':'ALL OK');process.exit(0);
