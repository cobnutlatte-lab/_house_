// puzzles added in src/40_puzzles.js, police endings, tapped-object look
const H=require('./h')('/home/user/beta/index.html');const{d,$,T}=H;
const ok=(c,m)=>console.log(c?'ok  ':'FAIL',m);
const cardOn=()=>$('cdim').classList.contains('on');
const close=()=>{if(cardOn())T.closeCard();H.w.closeSheets&&H.w.closeSheets()};
const pz=(a,v)=>{const b=[...$('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn '+a+' '+v+' | '+$('cpz').innerHTML.slice(0,300));b.click()};
const lookAt=(m,x,y)=>{close();H.at(m,x,y);T.look()};
const msg=()=>$('msg').textContent;
d.querySelector('.route[data-route="parent"]').click();let S=T.S;
const toU=()=>{S.map='u1';S.phase=2;S.esc=null};toU();
const sel=()=>S.pz.done;

// items are hidden until their puzzle is solved
lookAt('u1',5,8);ok(cardOn()&&$('cpz').querySelectorAll('.pzg button').length===7&&!d.querySelector('.sheet.on'),'cup card, no item yet');
// 7 face-down; flip 3 at a time: {0,1,2},{0,3,4},{0,5,6}
for(const g of[[0,1,2],[0,3,4],[0,5,6]]){for(const i of g)pz('c',i);pz('flip')}
ok(sel().cups&&S.pz.cflip===3,'cups upright in 3 flips');close();
lookAt('u1',5,8);ok(/플라스틱 컵/.test(H.sheet()),'brush item offered after cups');close();

// P1 bell via tapped table (oven is also next to (1,8))
close();H.at('u1',1,8);T.tapAt(1,9);ok(cardOn()&&/열두 번/.test($('cpz').textContent),'tap 식탁 → bell card, not 화덕');
const ph0=S.phase;for(let i=0;i<5;i++)pz('n',1);pz('ok');ok(!sel().bell&&S.phase===ph0+1,'10 s wrong → day moves on');
pz('n',1);pz('ok');ok(sel().bell&&/이름표/.test($('cpz').textContent+msg()),'11 s → name tag');close();

// P4 frames: BFS 12-move solution, written as (piece, dx, dy) steps
S.days=Math.max(S.days,7);lookAt('u1',6,8);ok(cardOn()&&$('cpz').querySelectorAll('.pzg button[data-a="p"]').length===8,'frames board');
{const z=S.pz;
 // generic BFS inside the test to find a move list, then play it through the buttons
 const P=[[2,2],[1,1],[1,1],[1,2],[1,2],[1,1],[1,1],[1,2]];
 const key=s=>s.map(p=>p.join(',')).join(';');
 const occ=(s,skip)=>{const g={};s.forEach(([x,y],k)=>{if(k===skip)return;for(let i=0;i<P[k][0];i++)for(let j=0;j<P[k][1];j++)g[(x+i)+','+(y+j)]=1});return g};
 const start=z.fr.map(p=>p.slice());const seen=new Map([[key(start),null]]);let q=[start],goal=null;
 while(q.length&&!goal){const nq=[];for(const s of q){for(let k=0;k<8;k++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const g=occ(s,k);const[x,y]=s[k];const nx=x+dx,ny=y+dy;
   if(nx<0||ny<0||nx+P[k][0]>4||ny+P[k][1]>4)continue;let bad=0;for(let i=0;i<P[k][0];i++)for(let j=0;j<P[k][1];j++)if(g[(nx+i)+','+(ny+j)])bad=1;if(bad)continue;
   const t=s.map(p=>p.slice());t[k]=[nx,ny];const kk=key(t);if(seen.has(kk))continue;seen.set(kk,[key(s),k,dx,dy]);if(t[0][0]===1&&t[0][1]===2){goal=kk;break}nq.push(t)}if(goal)break}q=nq}
 const steps=[];for(let c=goal;seen.get(c);c=seen.get(c)[0])steps.unshift(seen.get(c).slice(1));
 for(const[k,dx,dy]of steps){pz('p',k);pz('m',dx+','+dy)}
 ok(sel().frames,'frames solved ('+steps.length+' single steps, counted '+z.fmov+' moves)');}
close();lookAt('u1',6,8);ok(/크레파스 그림|테이프로 붙인/.test(H.sheet()),'draw item after frames');close();

// P11 / P13
lookAt('u1',4,17);for(let i=0;i<2;i++)pz('n',1);pz('ok');ok(sel().puppet,'puppet 3');close();
lookAt('u1',4,17);ok(/토끼/.test(H.sheet()),'rabbit after puppet');close();
S.phase=2;lookAt('u1',7,17);ok(cardOn(),'shoes card');for(let i=0;i<6;i++)pz('n',1);pz('ok');ok(sel().shoes,'shoes 7');close();

// P15 line + tower hidden in back yard during escape
S.phase=2;lookAt('u1',9,5);pz('o',0);ok(!sel().line,'wrong peg answer');pz('o',2);ok(sel().line&&S.sheetV===T.visit(),'line hung');close();
S.esc={open:1,t:50,at:8};S.map='u1';S.x=9;S.y=5;ok(!H.w.towerUp||true,'');
const tu=()=>T.render()||$('tower').textContent;T.render();ok($('tower').dataset.up==='false','tower blind over the sheets');
S.x=9;S.y=8;T.render();ok($('tower').dataset.up==='true','tower sees inside the house');S.esc=null;

// P16 stones
S.phase=2;lookAt('u1',1,4);ok(cardOn()&&/개구리/.test($('cpz').textContent),'stones card');
{// greedy-safe known 15-move solution (positions 0..6, gap at 3)
 const sol=[2,4,5,3,1,0,2,4,6,5,3,1,2,4,3];for(const i of sol)pz('f',i);ok(sel().stones&&S.pz.smov===15,'frogs swapped in 15');}
close();

// P17 frame on the 2F landing
S.map='u2';S.loops=1;lookAt('u2',2,7);ok(cardOn()&&/거/.test($('cpz').textContent),'cframe card shows 거');
pz('ch',0);ok(!sel().cframe,'same letter: wrong');pz('ch',6);S.loops=2;T.closeCard();T.look();pz('ch',16);S.loops=3;T.closeCard();T.look();pz('ch',24);ok(sel().cframe&&/거, 꾸, 로/.test($('cpz').textContent+msg()),'거꾸로 found');close();

// P18 pill cabinet in the church
const sol18='가가가나다라가가나다라나나나다라마마다다라라마마마'.split('').map(c=>'가나다라마'.indexOf(c));
S.days=Math.max(S.days,14);lookAt('ch',10,3);ok(cardOn()&&$('cpz').querySelectorAll('.pzg button').length===25,'pill grid');
pz('ok');ok(!sel().pills,'empty split refused');
sol18.forEach((g,i)=>{pz('g',g);pz('d',i)});const h0=S.hol;pz('ok');ok(sel().pills&&S.seen.yardView&&S.hol===h0+12,'pills split → yard view');close();

// police: Q1 lock, Q2 table, Q3 tally, Q4 coat, endings
const H2=require('./h')('/home/user/beta/index.html');const T2=H2.T,d2=H2.d,$2=H2.$;
d2.querySelector('.route[data-route="police"]').click();const S2=T2.S;
const pz2=(a,v)=>{const b=[...$2('cpz').querySelectorAll('button[data-a]')].find(b=>b.dataset.a===a&&(v===undefined||b.dataset.v===String(v)));if(!b)throw new Error('no btn2 '+a+v+' '+$2('cpz').innerHTML.slice(0,200));b.click()};
const close2=()=>{if($2('cdim').classList.contains('on'))T2.closeCard();H2.w.closeSheets()};
H2.at('station',9,1);T2.look();for(const[i,n]of[[0,6],[1,3],[2,9]])for(let k=0;k<n;k++)pz2('d',i);pz2('ok');ok(S2.docs.includes('journal'),'police: 639 → journal');close2();
S2.phase=2;S2.days=Math.max(S2.days,14);H2.at('u1',3,23);T2.look();ok(/인형이 하나씩/.test($2('cpz').textContent),'Q2 card');
for(let i=0;i<3;i++)pz2('a',1);for(let i=0;i<2;i++)pz2('b',1);pz2('ok');ok(S2.seen.q2,'Q2 4 dolls 3 chairs');close2();
H2.at('u2',0,7);T2.look();ok(/손전등/.test($2('cpz').textContent),'Q3 needs light, police has it');pz2('o',1);ok(!S2.seen.q3,'wrong stick');pz2('o',0);ok(S2.seen.q3,'Q3 X + I = XI');close2();
S2.phase=2;H2.at('u1',7,19);T2.look();ok(S2.seen.q4&&/장갑/.test(H2.msg()),'Q4 glove');close2();
close2();H2.at('station',3,6);ok(DOCS_LINES(H2),'journal shows my notes (read at the station)');
function DOCS_LINES(h){h.T.docs();const tab=[...h.d.querySelectorAll('#docs .tab')].find(b=>/일지/.test(b.textContent));tab.click();const t=h.$('docs').textContent;if(!(/잔디 테이블/.test(t)&&/XI/.test(t)&&/장갑/.test(t)))console.log('DOCS',t.slice(-400));return /잔디 테이블/.test(t)&&/XI/.test(t)&&/장갑/.test(t)}
// endings at the swamp, carrying the child
const swamp=(setup)=>{const h=require('./h')('/home/user/beta/index.html');h.d.querySelector('.route[data-route="police"]').click();const s=h.T.S;
 s.map='u1';s.x=5;s.y=1;s.esc={open:1,t:0,at:99};s.carry=true;s.pz.done.stones=1;setup(s);h.T.render();h.T.step(5,0);return h};
let h=swamp(s=>{});ok(/불러야 할 이름이 떠오르지/.test(h.d.body.textContent)||h.w.eval('S.dead'),'no journal → 놓침');ok(JSON.parse(h.w.localStorage.getItem('urijip-beta-endings')||'{}')&&/늪에서 놓침/.test(h.w.localStorage.getItem('urijip-beta-endings')||''),'recorded 늪에서 놓침');
h=swamp(s=>{s.docs.push('journal');s.seen.wetOff=1});ok(/되찾았지만/.test(h.w.localStorage.getItem('urijip-beta-endings')||''),'journal, no names → 되찾았지만');
h=swamp(s=>{s.docs.push('journal');s.seen.wetOff=1;s.seen.nunName=1;s.seen.priName=1});ok(/발견/.test(h.w.localStorage.getItem('urijip-beta-endings')||''),'journal → 발견');
h=swamp(s=>{s.docs.push('journal');s.seen.wetOff=1;s.hidV=1;s.seen.hat=1;s.seen.nunName=1;s.seen.priName=1});ok(/지나간 이름/.test(h.w.localStorage.getItem('urijip-beta-endings')||''),'journal + hat → 지나간 이름');
// parent route unchanged at the swamp
{const hp=require('./h')('/home/user/beta/index.html');hp.d.querySelector('.route[data-route="parent"]').click();const s=hp.T.S;s.map='u1';s.x=5;s.y=1;s.esc={open:1,t:0,at:99};s.carry=true;s.got=['a','b','c'];s.seen.nunName=1;s.seen.priName=1;hp.T.render();hp.T.step(5,0);
 ok(/되찾음/.test(hp.w.localStorage.getItem('urijip-beta-endings')||''),'parent with both names → 되찾음');
 const hq=require('./h')('/home/user/beta/index.html');hq.d.querySelector('.route[data-route="parent"]').click();const q=hq.T.S;q.map='u1';q.x=5;q.y=1;q.esc={open:1,t:0,at:99};q.carry=true;q.got=['a','b','c'];hq.T.render();hq.T.step(5,0);ok(/되찾았지만/.test(hq.w.localStorage.getItem('urijip-beta-endings')||''),'parent without names → 되찾았지만');}
// mud without the stones
{const hm=require('./h')('/home/user/beta/index.html');hm.d.querySelector('.route[data-route="parent"]').click();const s=hm.T.S;s.map='u1';s.x=5;s.y=3;s.esc={open:1,t:0,at:99};s.carry=false;hm.T.render();hm.T.step(5,2);ok(s.esc.t>=3&&/진흙/.test(hm.msg()),'mud slows without stones '+s.esc.t);}
// priest follows the trail in the chase
{const hc=require('./h')('/home/user/beta/index.html');hc.d.querySelector('.route[data-route="parent"]').click();const s=hc.T.S;s.map='u1';s.x=2;s.y=17;s.phase=2;s.chase={t:0,l0:0};hc.T.render();
 const path=[[3,17],[3,18],[3,19],[3,20],[3,21],[4,21],[5,21],[6,21],[6,20],[6,19],[6,18]];for(const[x,y]of path)hc.T.step(x,y);
 const p=hc.T.npcs().find(n=>n.id==='priest');const tr=s.chase&&s.chase.tr;ok(p&&tr&&tr.some(([x,y])=>x===p.x&&y===p.y),'priest on my trail '+(p&&[p.x,p.y]));}
// covered furniture in the closed room
{S.inClosed=true;lookAt('u1',11,10);ok(/천 덮인/.test(msg()),'covered chair felt in the dark');}
console.log(H.errs,H2.errs,h.errs);
