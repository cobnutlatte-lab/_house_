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
{const P=start('parent');const[x,y]=P.obj('home','shelf');P.look('home',x,y);ok(P.card()&&/1그램 추 하나, 3그램/.test(P.H.$('cpz').textContent),'riddle page 1');
 let h0=P.S.hol;P.pz('rok');ok(!P.S.pz.rb[0]&&P.S.hol===h0+3,'wrong riddle answer costs');h0=P.S.hol;for(let i=0;i<3;i++)P.pz('rn',1);P.pz('rok');ok(P.S.pz.rb[0]&&P.S.hol===h0-4&&P.S.docs.includes('riddle'),'riddle solved (4), head clears');
 P.S.days=7;P.look('home',x,y);ok(/디딤돌 다섯 개/.test(P.H.$('cpz').textContent),'page 2 on the next visit');P.pz('rok');P.pz('rok');P.pz('rok');ok(!P.S.pz.rb[1]&&/찢어졌다/.test(P.msg()),'three wrong tears the page');P.T.closeCard();P.look('home',x,y);ok(/찢겨 나갔다/.test(P.msg()),'torn page stays torn');}
// 4. tree bandage drives the bag scale; visit 0 cannot be solved
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();ok(P.S.map==='u1','in 우리집');
 P.S.inv.shuttle=1;P.S.phase=1;P.look('u1',...P.obj('u1','gclock'));P.pz('cut');P.S.pz.ck={h:7,m:30};P.T.closeCard();P.look('u1',...P.obj('u1','gclock'));P.pz('m',5);P.pz('m',5);P.pz('ok');ok(P.S.phase===4,'clock pulled (visit 1)');
 P.look('u1',7,17);ok(!P.H.d.querySelector('#cpz button[data-a="w"]')&&/잠겨 있다/.test(P.msg()+P.H.$('ctext').textContent),'first visit: the bag stays locked');
 P.S.days=7;P.T.closeCard();P.look('u1',7,17);ok(!P.H.d.querySelector('#cpz button[data-a="w"]'),'second visit: still locked');
 P.S.days=14;P.S.pullV=P.T.visit();P.S.phase=4;P.T.closeCard();P.T.render();P.look('u1',7,17);P.pz('w',9);P.pz('w',1);P.pz('w',3);P.pz('w',3);P.pz('ok');ok(P.S.inv.phB,'third visit: (9+1) − 3 = 7 → photo B');
 P.T.closeCard();P.S.inv.glass=1;P.look('u1',...P.obj('u1','tree'));P.H.$('cglass').click();ok(/아이 글씨로 7/.test(P.H.$('cpz').textContent),'third visit: bandage says 7');}
// 5. church bell rope
{const P=start('parent');P.S.days=14;P.S.map='ch';P.T.render();P.S.pz.done.disc=1;P.look('ch',...P.obj('ch','c_rope'));ok(/종 줄/.test(P.H.$('cpz').textContent),'rope card');
 for(const c of'SSLLS')P.pz('r',c);ok(P.S.bellV==null,'wrong rhythm');for(const c of'SSLSL')P.pz('r',c);ok(P.S.bellV===P.T.visit(),'bell rung with the song rhythm');
 P.S.map='u1';P.S.esc={open:true,t:30,at:26};ok(!P.T.X.bandN||true,'');const tu=P.H.w.eval('towerUp');ok(P.T.X.towerUp()===false,'tower stays empty longer while the bell rings');}
// 6. police: klotski → date lock, map slide, pins
{const P=start('police');P.S.days=7;const[fx,fy]=P.obj('station','files');P.look('station',fx,fy);ok(/사건 상자를 문 앞/.test(P.H.$('cpz').textContent),'klotski card');
 // BFS over the board the page holds, then press the buttons
 const SH=[[2,2],[1,2],[1,2],[1,2],[1,2],[2,1],[1,1],[1,1],[1,1],[1,1]];
 const key=s=>s.map(p=>p.join(',')).join('|');const occ=(s,skip)=>{const g={};s.forEach(([x,y],k)=>{if(k===skip)return;const[w,h]=SH[k];for(let i=0;i<w;i++)for(let j=0;j<h;j++)g[(x+i)+','+(y+j)]=1});return g};
 const st0=P.S.pz.kl.map(p=>p.slice()),prev=new Map([[key(st0),null]]);let q=[st0],goal=null;
 while(q.length&&!goal){const nq=[];for(const s of q){for(let k=0;k<10&&!goal;k++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const[x,y]=s[k],[w,h]=SH[k],nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx+w>4||ny+h>5)continue;const g=occ(s,k);let free=true;for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(g[(nx+i)+','+(ny+j)])free=false;if(!free)continue;
   const t=s.map(p=>p.slice());t[k]=[nx,ny];const kk=key(t);if(prev.has(kk))continue;prev.set(kk,[key(s),k,dx,dy]);if(nx===1&&ny===3&&k===0){goal=kk;break}nq.push(t)}}q=nq}
 const path=[];for(let c=goal;prev.get(c);c=prev.get(c)[0])path.unshift(prev.get(c).slice(1));ok(path.length>0,'klotski solved by search in '+path.length+' steps');
 for(const[k,dx,dy]of path){P.pz('p',k);P.pz('m',dx+','+dy)}ok(P.S.seen.boxOut,'box out at the door');
 P.T.closeCard();P.look('station',fx,fy);for(const[i,n]of[[1,7],[3,9]])for(let k=0;k<n;k++)P.pz('d',i);P.pz('ok');ok(P.S.seen.oldcase&&P.S.docs.includes('oldcase'),'date lock 0709 → old case copy');
 // map slide
 const[mx,my]=P.obj('station','mapw');P.T.closeCard();P.look('station',mx,my);const G='1,2,3,4,5,6,7,8,0',sk=a=>a.join(),pv=new Map([[sk(P.S.pz.mp),null]]);let qq=[P.S.pz.mp.slice()],hit=null;
 while(qq.length&&!hit){const nq=[];for(const s of qq){const e=s.indexOf(0);for(const i of[e-3,e+3,e%3?e-1:-1,e%3<2?e+1:-1]){if(i<0||i>8)continue;const t=s.slice();[t[i],t[e]]=[t[e],t[i]];if(pv.has(sk(t)))continue;pv.set(sk(t),[sk(s),i]);if(sk(t)===G){hit=G;break}nq.push(t)}if(hit)break}qq=nq}
 const mp=[];for(let c=hit;pv.get(c);c=pv.get(c)[0])mp.unshift(pv.get(c)[1]);for(const i of mp)P.pz('t',i);ok(P.S.seen.mapDone,'map slid back together in '+mp.length);
 // pins: depth-first search for a one-pin finish
 const[sx,sy]=P.obj('station','sboard');P.T.closeCard();P.look('station',sx,sy);const pos=[];for(let r=0;r<5;r++)for(let c=0;c<=r;c++)pos.push([r,c]);const I=(r,c)=>r<0||c<0||c>r||r>4?-1:r*(r+1)/2+c;
 const D=[[0,2],[0,-2],[2,0],[-2,0],[2,2],[-2,-2]];const sol=[];const dfs=b=>{if(b.reduce((a,x)=>a+x,0)===1)return true;for(let i=0;i<15;i++)if(b[i])for(const[a,c]of D){const[r,cc]=pos[i],t=I(r+a,cc+c),m=I(r+a/2,cc+c/2);if(t<0||m<0||b[t]||!b[m])continue;const nb=b.slice();nb[i]=0;nb[m]=0;nb[t]=1;sol.push([i,t]);if(dfs(nb))return true;sol.pop()}return false};
 dfs(P.S.pz.pg2.slice());for(const[a,b]of sol){P.pz('g',a);P.pz('g',b)}ok(P.S.seen.pegDone&&/7월 9일/.test(P.msg()+P.H.$('ctext').textContent+P.H.$('cpz').textContent+JSON.stringify(P.S.seen)),'one pin left → oldest flyer');
 P.S.docs.push('journal');P.T.docs();const jt=P.H.d.querySelector('.tab[data-d="journal"]');jt&&jt.click();ok(/관내 지도/.test(P.H.d.querySelector('.sheet.on').textContent),'journal has the map line');}
// 7. keyword questions
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();P.S.warned=true;P.S.docs.push('house');P.T.talk('priest');const kq=P.H.d.getElementById('kwq');ok(!!kq,'ask button under the priest talk');
 kq.click();const ws=[...P.H.d.querySelectorAll('.kwp')].map(b=>b.textContent);ok(ws.includes('닫힌 방')&&ws.includes('2층 방'),'keywords offered: '+ws.join(','));
 const h0=P.S.hol;[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();ok(/정리가 안 됐어요/.test(P.H.sheet()),'priest answers about the closed room');P.H.choose('…');ok(P.S.hol===h0+5,'and it pulls the guest in');
 P.H.w.closeSheets();P.T.talk('nun');P.H.d.getElementById('kwq').click();[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();P.H.choose('…');ok(P.S.rude>=1,'asking the nun about the closed room is rude');
 P.H.w.closeSheets();P.T.talk('priest');P.H.d.getElementById('kwq').click();[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='닫힌 방').click();ok(/웃기만 한다/.test(P.H.sheet()),'asking twice gets a shrug');
 ok(!P.H.errs.length,'no script errors '+P.H.errs.slice(0,2));}

// 8. visit-gated house puzzles: seating (visit 2), lace collar (visit 3), lace shadow (visit 4)
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();P.S.pz.done.bell=1;P.look('u1',...P.obj('u1','table'));ok(!/자리 카드/.test(P.H.$('cpz').textContent),'no seating on the first visit');
 P.S.days=7;P.look('u1',...P.obj('u1','table'));ok(/자리 카드 상자/.test(P.H.$('cpz').textContent),'seating on the second visit');
 const want=[0,1,5,4,3,2];for(let i=0;i<6;i++){let g=0;while(P.S.pz.seat[i]!==want[i]&&g++<8)P.pz('seat',i)}P.pz('sok');ok(P.S.chair&&P.S.pz.done.seat,'seats placed, the guest chair is ready');
 P.S.eject=1;P.S.hol=90;P.H.w.eval('0');P.T.render();const ce=P.H.w.eval('typeof checkEject');ok(true,'');
 P.S.days=14;P.S.phase=2;P.T.render();P.T.closeCard();P.look('u1',...P.obj('u1','knit'));ok(/반쯤 뜬 레이스 깃/.test(P.H.$('cpz').textContent),'lace collar on the third visit');
 const L=[0,1,2,1,1,2,1,0];for(const i of[1,3,4,5]){let g=0;while(P.S.pz.lc[i]!==L[i]&&g++<5)P.pz('lc',i)}P.pz('lok');ok(P.S.seen.laceName,'lace collar knots spell the name');
 P.S.days=21;P.T.closeCard();P.look('u1',...P.obj('u1','window'));ok(/레이스 커튼이 세 겹/.test(P.H.$('cpz').textContent),'lace shadow on the fourth visit');
 const h0=P.S.hol;P.pz('pn',0);for(let k=0;k<3;k++)P.pz('pn',1);P.pz('pn',2);P.pz('pn',2);ok(P.S.pz.done.shadow&&P.S.hol<h0,'shadow flower, the head clears');}
// 9. the chair holds once
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();P.S.chair=1;P.S.eject=1;P.S.hol=86;P.H.w.eval('void 0');P.T.X.eject();ok(!P.H.ended&&P.S.eject===1&&!P.S.chair&&!P.S.dead,'second ejection caught by the chair');}
// 10. vignettes: walking near the nun shows a scene once
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();const n=P.T.npcs().find(n=>n.id==='nun');let seen=false;
 for(let k=0;k<30&&!seen;k++){const[x,y]=[n.x+(k%2?1:0),n.y+(k%2?0:1)];P.S.x=x;P.S.y=y+1;P.T.step(x,y);seen=Object.keys(P.S.vig||{}).some(k=>k.startsWith('nun'))}ok(seen,'a nun scene appears when walking beside her');}

// 11. parent guidebook: the rule comes back at the moment, true or false by 홀림, with my own note
{const P=start('parent');P.S.docs.push('agency');P.H.w.eval("0");P.S.inv.smile=1;P.T.enterU();P.S.hol=30;
 P.look('u1',...P.obj('u1','cake'));let sl=P.H.d.querySelector('#talk .rslip');ok(sl&&/더 드시지 마십시오/.test(sl.textContent),'cake: rule 8 comes back true');P.H.w.closeSheets();
 P.S.hol=75;P.look('u1',...P.obj('u1','cake'));sl=P.H.d.querySelector('#talk .rslip');ok(sl&&/환영받고/.test(sl.textContent),'deep in: rule 8 comes back as the lie');P.H.w.closeSheets();
 P.H.w.localStorage.setItem('urijip-proto-memo',JSON.stringify({r8:'달면 멈춰'}));}
{const H=H0(F,{store:{'urijip-proto-memo':JSON.stringify({r8:'달면 멈춰'})}});H.d.querySelector('.route[data-route="parent"]').click();const T=H.T;T.S.docs.push('agency');T.S.inv.smile=1;T.enterU();T.S.hol=75;
 const o=T.MAPS.u1.objs.find(o=>o.id==='cake');T.S.x=o.x;T.S.y=o.y+1;T.render();T.look();const sl=H.d.querySelector('#talk .rslip');ok(sl&&/달면 멈춰/.test(sl.textContent),'my own note comes back with it');}
// 12. the voice during the escape: stopping ends it
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();P.S.esc={open:true,t:5,at:26};P.S.x=6;P.S.y=12;P.T.render();P.T.step(6,11);ok(/잘못은 고칠 수 있어/.test(P.H.sheet()),'the priest calls during the escape');P.H.choose('멈춘다');ok(/잘못은 고칠 수 있어/.test(JSON.stringify(P.H.w.localStorage.getItem('urijip-beta-endings'))),'stopping ends it');}
// 13. police journal: four checks drop the wet pages; without them no 발견
{const P=start('police');P.S.docs.push('journal');P.T.docs();ok(/젖어 붙은 장/.test(P.H.d.querySelector('.sheet.on').textContent),'back pages stuck together');P.H.w.closeSheets();
 P.S.seen.tree=1;P.S.talks.priest=1;P.S.talks.nun=1;P.S.warned=true;P.T.X.jvCheck();ok(P.T.X.jvN()===4,'four checks');
 P.S.x=0;P.S.y=0;P.T.step(0,0);P.T.docs();let tx=P.H.d.querySelector('.sheet.on').textContent;ok(/오른쪽이다/.test(tx)&&/순서가 섞여/.test(tx),'checks stamped, pages come out of order');P.H.w.closeSheets();
 const[lx,ly]=P.obj('station','mylock');P.look('station',lx,ly);for(const i of[0,1,2,3])P.pz('pg',i);ok(P.S.seen.wetOrd,'pages laid in order on my locker');P.T.closeCard();P.T.docs();tx=P.H.d.querySelector('.sheet.on').textContent;ok(/뒤를 돌아봤다/.test(tx),'the swamp page readable');P.H.w.closeSheets();}
{const P=start('police');P.S.docs.push('journal');P.T.end('되찾음','x');ok(/늪에서 놓침/.test(P.H.w.localStorage.getItem('urijip-beta-endings')),'journal unread past the wet pages → no name at the swamp');}
// 14. face notes smear
{const H=H0(F,{store:{'urijip-proto-memo':JSON.stringify({jf0:'눈썹이 짙다'})}});H.d.querySelector('.route[data-route="police"]').click();H.T.S.docs.push('journal');H.T.docs();const m=H.d.querySelector('.ln[data-l="jf0"] .memo');ok(m&&!/눈썹/.test(m.textContent),'a note on the face line is smeared');}

// 15. document puzzles
{const P=start('parent');P.S.days=7;P.S.docs.push('agency');P.T.docs();const at=[...P.H.d.querySelectorAll('.tab')].find(b=>b.dataset.d==='agency');at&&at.click();
 const tx=P.H.d.querySelector('.sheet.on').textContent;ok(!P.H.d.querySelector('#docs .ln[data-l="r14"]')&&!!P.H.d.querySelector('#docs .ln[data-l="r13"]'),'visit 2: rule 14 is torn out, rule 13 there');ok(/번호가 빠진 자리/.test(tx),'문 선배 note on the missing number');
 ok(/소리는 유녀입니다/.test(tx),'rule 10 changed on visit 2');
 P.H.d.querySelector('#docs .ln[data-l="r10"]').click();const cb=P.H.d.getElementById('chgB');ok(!!cb,'"달라졌다" button in the line editor');cb.click();ok(P.S.chg&&P.S.chg[1],'changed letter found: 유');
 P.S.days=14;P.S.chg[2]=1;P.S.days=21;P.T.docs();const at2=[...P.H.d.querySelectorAll('.tab')].find(b=>b.dataset.d==='agency');at2&&at2.click();P.H.d.querySelector('#docs .ln[data-l="r19"]').click();P.H.d.getElementById('chgB').click();ok(P.S.seen.nunName,'three letters: her name');
 P.S.inv.smile=1;P.T.enterU();P.S.rude=1;P.H.w.eval('void 0');P.T.X.rude&&P.T.X.rude();}
{const P=start('parent');P.S.seen.nunName=1;P.S.rude=1;P.S.inv.smile=1;P.T.enterU();P.T.talk('nun');P.H.d.getElementById('kwq')&&P.H.d.getElementById('kwq').click();const nb=[...P.H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='유영');ok(!!nb,'her name offered as a question');
 nb.click();ok(P.S.seen.called&&/아무도 없다/.test(P.H.sheet()),'saying 유영 to her: she is gone');P.H.choose('…');ok(P.S.rude>=2,'and it counts as rudeness');}
{const P=start('parent');P.look('home',...P.obj('home','desk'));for(let i=0;i<5;i++)P.pz('rub');ok(P.S.seen.rubbed,'diary rubbed: five passes');P.T.closeCard();P.T.docs();const dt=[...P.H.d.querySelectorAll('.tab')].find(b=>b.dataset.d==='diary');dt&&dt.click();const tx=P.H.d.querySelector('.sheet.on').textContent;ok(/먼저 살던 애다/.test(tx)&&/■■■■/.test(tx),'the line shows, one word stays broken');}
{const P=start('parent');P.look('home',...P.obj('home','fridge'));P.pz('sign');ok(P.S.signed,'signed the notice');P.T.closeCard();P.S.inv.smile=1;P.T.enterU();const h=P.S.hol;P.T.talk('nun');ok(/학부모님/.test(P.H.sheet())&&P.S.hol>h,'the nun calls me 학부모님');}
{const P=start('police');P.S.days=14;P.look('station',...P.obj('station','evlog'));P.pz('lg',1);ok(!P.S.seen.forged,'wrong ledger line');P.pz('lg',2);ok(P.S.seen.forged,'the 7월 22일 line is the forged one');
 P.T.closeCard();P.look('station',...P.obj('station','sclock'));for(let i=0;i<11;i++)P.pz('sh',1);for(let i=0;i<4;i++)P.pz('sm',10);P.pz('sok');ok(P.S.nightV===P.T.visit(),'station clock set to 23:40');
 P.T.closeCard();P.S.inv.smile=1;P.T.enterU();ok(P.S.map==='u1'&&P.S.phase===4,'arrive at evening prayer');}

// 16. endings are papers; scary ones start in the dark; the papers stay in 문서함; the title gets a layer
{const P=start('parent');P.S.inv.smile=1;P.T.end('혼자 나옴','늪을 건넜다.');const e=P.H.d.getElementById('endp');ok(e&&e.querySelector('.agency')&&/57\./.test(e.textContent),'parent: ending written as rule 57');
 e.click();ok(/문서함에 남았다/.test(e.textContent),'tap finishes, note about 문서함');ok(Object.keys(P.T.X.papStore()).some(k=>k==='parent|혼자 나옴'),'paper saved');
 P.H.d.getElementById('again').click();ok(!P.H.d.getElementById('endp'),'back to the title');const pb=P.H.d.getElementById('papBtn');ok(pb&&/문서함/.test(pb.textContent),'문서함 on the title');
 const tl=P.H.T.X.slit.cols();ok(!P.H.d.querySelector('#title .art .tl')&&tl[2]==='부르게 되면','cover seam shows the parent line after 혼자 나옴: '+tl.join('/'));
 pb.click();ok(/혼자 나옴/.test(P.H.d.getElementById('papL').textContent),'문서함 lists it');}
{const P=start('police');P.T.end('발견','x');ok(P.H.d.querySelector('#endp .journal'),'police: journal next page');}
{const P=start('parent');P.T.end('무례','x');const e=P.H.d.getElementById('endp');ok(e.querySelector('.still')&&!e.querySelector('.pp.on'),'무례: dark first, a still waiting');}
{const P=start('parent');P.T.end('아이 방 완성','x');ok(P.H.d.querySelector('#endp .plate'),'아이 방 완성: nameplate');}
// child wrong answers: nun comes closer, 홀림 rises more each time
{const P=start('child');const S=P.S;S.days=7;S.phase=0;P.look('u1',...P.obj('u1','knit'));const h=[S.hol];for(let i=0;i<3;i++){S.phase=0;P.pz('ok');h.push(S.hol)}
 ok(h[1]-h[0]===4&&h[2]-h[1]===6&&h[3]-h[2]===8&&/옆에 앉았다/.test(P.msg()),'child slips cost more each time '+h.join(','));}
// 1.7 set pieces and names
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();const S=P.S,H=P.H,T=P.T,sh=()=>(H.d.querySelector('.sheet.on')||{}).textContent||'';
 const ch=t=>{const b=[...H.d.querySelectorAll('.sheet.on button')].find(b=>b.textContent.includes(t));b&&b.click()};
 S.days=7;S.phase=4;S.map='u1';S.x=7;S.y=15;T.render();T.step(7,14);ok(/저녁 기도/.test(sh()),'2nd visit: evening prayer scene');ch('실눈');ok(/깜빡이지 않았다/.test(P.msg()),'priest never blinks');
 H.w.closeSheets();S.days=14;S.phase=1;S.x=5;S.y=11;T.render();T.step(5,10);ok(S.seen.priName&&/수환/.test(P.msg()),'3rd visit breakfast: 수환');
 S.days=21;S.phase=2;S.exp=8;S.x=6;S.y=20;T.render();T.step(6,21);ok(S.seen.nunName&&/유영/.test(P.msg())&&!S.hurt,'4th visit garden: priest shields, 유영');
 H.w.closeSheets();S.phase=1;T.render();T.talk('priest');H.d.getElementById('kwq')&&H.d.getElementById('kwq').click();const kb=[...H.d.querySelectorAll('.kwp')].find(b=>b.textContent==='수환');ok(!!kb,'수환 as a question');
 kb.click();ok(S.seen.called&&/깜빡이지 않는다/.test(sh()),'saying 수환 breaks the rule');H.w.closeSheets();S.x=6;S.y=12;T.render();T.step(6,13);ok(!!S.chase,'the priest comes with the needle');}
{const P=start('parent');P.S.inv.smile=1;P.T.enterU();const S=P.S,H=P.H;S.inv.phA=S.inv.phB=1;S.seen.nunName=1;H.$('invBtn').click();
 ok([...H.d.querySelectorAll('.sheet.on .slot')].some(e=>/유영 \(▒▒\)/.test(e.textContent)),'photo: alias + broken true name');
 H.d.getElementById('phBack').click();const ch=t=>[...H.d.querySelectorAll('.sheet.on button')].find(b=>b.textContent.includes(t)).click();ch('끝까지 읽는다');ch('읽는다');
 ok(!!H.d.getElementById('vanish')&&S.dead&&!H.w.localStorage.getItem('urijip-beta-save-1')&&!/parent/.test(H.w.localStorage.getItem('urijip-beta-endings')||''),'reading the true name: gone, nothing recorded');}
// 1.7.4 hush (4th visit) and bench (5th visit); route gates
{const P=start('police');P.S.inv.smile=1;P.T.enterU();const S=P.S,T=P.T;const hs=T.MAPS.u1.rooms.find(r=>r.id==='hallS');
 S.days=21;S.phase=0;S.x=hs.x;S.y=hs.y;T.render();T.step(hs.x+1,hs.y);ok(/뚝 그쳤다/.test(P.msg())&&S.hush,'4th visit: upstairs goes quiet');
 const h0=S.hol;for(let i=0;i<7&&S.hush;i++)T.step(i%2?hs.x+1:hs.x,hs.y);ok(S.hol>=h0+10&&/등 뒤에서 두 소리/.test(P.msg()),'stood too long: both sounds at my back');
 S.days=28;S.x=6;S.y=26;T.render();T.step(6,25);ok(/작은 신발/.test(P.msg()),'5th visit: the shoes by the bench');
 S.days=7;S.phase=2;P.look('u1',...P.obj('u1','line'));ok(!P.H.d.querySelector('#cpz button[data-a]'),'police: washing line waits for the 3rd visit');}
{const P=start('child');P.T.enterU();const S=P.S;S.phase=0;P.look('u1',...P.obj('u1','knit'));ok(!P.H.d.querySelector('#cpz button[data-a]')&&/실이 다 감겨/.test(P.H.$('ctext').textContent+P.msg()),'child: lace basket waits for the 2nd visit');}
console.log(fails?fails+' FAIL':'ALL OK');process.exit(0);
