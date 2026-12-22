/* ---- 40 puzzles: the puzzles from the puzzle doc that the prototype did not have yet ----
   P1 손종(table) P2 찬장(cup) P4 액자 벽(frames) P11 인형 극장(puppet) P13 신발장(shoes) P15 빨랫줄(line)
   P16 늪가 디딤돌(stones) P17 2층 복도 액자(cframe) P18 성당 약장(c_cab), police Q1 사물함 Q2 잔디 테이블 Q3 계단참 낙서 Q4 코트걸이 */
document.head.insertAdjacentHTML('beforeend',`<style>
#cpz .pzg{display:grid;gap:4px;margin:8px auto;width:min(260px,72vw)}
#cpz .pzg button{min-height:36px;border-radius:6px;border:1.5px solid #cfb58c;background:#fffaf1;color:#2e2420;font-size:12px;padding:0}
#cpz .pzg button.sel{outline:3px solid #b0485a;outline-offset:-3px}
#cpz .pzg button.emp{background:transparent;border-style:dashed;color:#b8a58a}
#cpz .pzg button.up{background:#fff;border-color:#8a6a44}
#cpz .pzg button.dn{background:#c9b79c;color:#5a4a3a}
#cpz .pzv{display:flex;align-items:center;justify-content:center;min-width:5em;font-size:18px;font-weight:600}
#cpz .pzline{line-height:2.1;font-size:16px}
#cpz .pzline button{border:0;background:none;padding:2px 1px;font:inherit;color:inherit;min-width:0;min-height:0}
#cpz .pzline button.f{color:#b0485a;text-decoration:underline}
#cpz .g0{background:#f4d9de!important}#cpz .g1{background:#d9e6f4!important}#cpz .g2{background:#e2f0d6!important}#cpz .g3{background:#f6eac8!important}#cpz .g4{background:#e6dcf2!important}
</style>`);
const PZD=()=>{const z=S.pz;z.done=z.done||{};return z};
const stepper=(k,v,unit)=>`<div class="pzrow">${btn(k,-1,'◀')}<span class="pzv">${v}${unit}</span>${btn(k,1,'▶')}</div>`;
const inRm=id=>{const r=roomAt(M(),S.x,S.y);return!!r&&r.id===id};

// the child's things come out of a puzzle, no longer lying in plain sight
const ITEMPZ={brush:'cups',draw:'frames',rabbit:'puppet',sneak:'shoes'};
for(const k in ITEMPZ){const st=ITEMS[k].st;ITEMS[k].st0=st;Object.defineProperty(ITEMS[k],'st',{get:()=>S&&S.route!=='child'&&S.pz&&S.pz.done&&S.pz.done[ITEMPZ[k]]?st:99})}
const itemReady=k=>S.stage>=ITEMS[k].st0;

// P16 stones on the swamp edge, P17 frame on the 2F landing, covered furniture in the closed room
MAPS.u1.objs.push({id:'stones',x:1,y:3,n:'늪가 디딤돌'},{id:'cov1',x:11,y:8,w:2,n:'천 덮인 가구',dark:1},{id:'cov2',x:11,y:9,n:'천 덮인 의자',dark:1});
MAPS.u2.objs.push({id:'cframe',x:2,y:6,n:'생활 규칙 액자'});
Object.assign(OBJ,{
 stones:()=>S.pz.done&&S.pz.done.stones?'늪가 디딤돌. 개구리들이 자리를 바꿔 앉았다. 돌이 물 위로 한 줄 길게 드러나 있다.':'늪가 디딤돌 일곱 개. 왼쪽 셋에 초록 개구리, 오른쪽 셋에 갈색 개구리. 가운데 돌만 비어 있다.',
 cov1:()=>'천 덮인 가구. 천 끝의 술이 바닥에 닿아 있다. 들추지 않았다.',
 cov2:()=>'천 덮인 의자. 앉았던 자리만 천이 움푹하다.',
 cframe:()=>'계단참 액자. 크레파스로 쓴 생활 규칙이다. 복도를 한 바퀴 돌 때마다 다시 이 앞으로 나온다.'});

// P1 손종 (식탁)
PZ.table={ui:()=>{const z=PZD();z.bellN=z.bellN||5;
  if(z.done.bell)return S.esc&&!S.esc.bell?`<div class="pzrow">${btn('ring',0,'손종을 친다','go')}</div>`:'';
  return`<p class="pzr">식탁 위 손종. 손잡이에 쪽지가 감겨 있다.<br>식전 기도 종은 여섯 번 치는 데 5초가 걸린다. 오늘 저녁은 열두 번 친다. 몇 초 동안 쳐야 할까?</p>${stepper('n',z.bellN,'초')}<div class="pzrow">${btn('ok',0,'그만큼 종을 친다','go')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='ring'){S.esc.bell=1;S.esc.at+=8;return'손종을 흔들었다. 위층에서 의자 끄는 소리가 나다가 멈췄다. 발소리가 식당 쪽으로 방향을 틀었다.'}
  if(a==='n'){z.bellN=Math.max(1,Math.min(30,z.bellN+ +v));return}
  if(a==='ok'){if(z.bellN===11){z.done.bell=1;S.hol+=4;return'열두 번째 종소리가 끝나자 식탁 끝 의자가 저절로 한 뼘 물러났다. 등받이에 이름표가 붙어 있다. 내 이름이다.'}
   return slip('종소리가 덜 끝난 채 식탁 위에 걸려 있다.')}}};

// P2 찬장: 컵 일곱 개, 한 번에 꼭 세 개
PZ.cup={ui:()=>{const z=PZD();if(z.done.cups||!itemReady('brush'))return'';z.cups=z.cups||[0,0,0,0,0,0,0];z.csel2=z.csel2||[];
  return`<p class="pzr">법랑 컵 일곱 개가 엎어져 말라 있다. 한 번에 꼭 세 개씩 뒤집는다. 모두 바로 세워라.</p><div class="pzg" style="grid-template-columns:repeat(7,1fr)">${z.cups.map((u,i)=>btn('c',i,u?'◡':'◠',(u?'up':'dn')+(z.csel2.includes(i)?' sel':''))).join('')}</div><p class="pzh">뒤집은 횟수 ${z.cflip|0}</p><div class="pzrow">${btn('flip',0,'고른 세 개를 뒤집는다','go')}${btn('reset',0,'다시 엎어 둔다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='c'){v=+v;const i=z.csel2.indexOf(v);if(i>=0)z.csel2.splice(i,1);else if(z.csel2.length<3)z.csel2.push(v);return}
  if(a==='flip'){if(z.csel2.length!==3)return'꼭 세 개를 골라야 한다.';for(const i of z.csel2)z.cups[i]^=1;z.csel2=[];z.cflip=(z.cflip|0)+1;
   if(z.cups.every(Boolean)){z.done.cups=1;return'일곱 개가 모두 바로 섰다. 맨 안쪽에 컵이 하나 더 있었다. 법랑이 아니라 플라스틱이다.'}return}
  if(a==='reset'){z.cups=[0,0,0,0,0,0,0];z.csel2=[];z.cflip=0;return slip('컵을 하나씩 다시 엎어 놓았다.')}}};

// P4 액자 벽: 4×4 미닫이. 큰 액자를 맨 아래 가운데로
const FRP=[['큰',2,2],['작은',1,1],['작은',1,1],['세로',1,2],['세로',1,2],['작은',1,1],['작은',1,1],['세로',1,2]],FR0=[[1,0],[0,0],[0,1],[3,0],[1,2],[2,2],[2,3],[3,2]];
function frOcc(z,skip){const g={};z.fr.forEach(([x,y],k)=>{if(k===skip)return;const[,w,h]=FRP[k];for(let i=0;i<w;i++)for(let j=0;j<h;j++)g[(x+i)+','+(y+j)]=1});return g}
PZ.frames={ui:()=>{const z=PZD();if(z.done.frames||!itemReady('draw'))return'';if(!z.fr){z.fr=FR0.map(p=>p.slice());z.fsel=-1;z.fmov=0}
  const g=frOcc(z,-1);let cells='';
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)if(!g[x+','+y])cells+=`<button disabled class="emp" style="grid-column:${x+1};grid-row:${y+1}">못</button>`;
  z.fr.forEach(([x,y],k)=>{const[n,w,h]=FRP[k];cells+=`<button data-a="p" data-v="${k}" class="${z.fsel===k?'sel':''}" style="grid-column:${x+1}/span ${w};grid-row:${y+1}/span ${h}">${n}</button>`});
  return`<p class="pzr">벽은 가로 넷, 세로 넷 칸이다. 액자는 못에서 못으로 밀어서만 옮긴다. 큰 액자를 맨 아래 가운데로 내려라.</p><div class="pzg" style="grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,44px)">${cells}</div><div class="pzrow">${btn('m','-1,0','◀')}${btn('m','0,-1','▲')}${btn('m','0,1','▼')}${btn('m','1,0','▶')}</div><p class="pzh">민 횟수 ${z.fmov}</p><div class="pzrow">${btn('reset',0,'처음 자리로 되건다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='p'){z.fsel=+v;return}
  if(a==='m'){if(z.fsel<0)return'먼저 밀 액자를 고른다.';const[dx,dy]=v.split(',').map(Number),k=z.fsel,[x,y]=z.fr[k],[,w,h]=FRP[k],nx=x+dx,ny=y+dy,g=frOcc(z,k);
   if(nx<0||ny<0||nx+w>4||ny+h>4)return;for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(g[(nx+i)+','+(ny+j)])return;
   z.fr[k]=[nx,ny];if(z.flast!==k+':'+v)z.fmov++;z.flast=k+':'+v;
   if(z.fr[0][0]===1&&z.fr[0][1]===2){z.done.frames=1;return'큰 액자가 맨 아래 못에 걸리자 뒤에 붙어 있던 테이프가 떨어졌다. 액자와 벽 사이에서 종이 한 장이 미끄러져 내려왔다.'}return}
  if(a==='reset'){z.fr=FR0.map(p=>p.slice());z.fsel=-1;z.fmov=0;z.flast=null;return slip('액자를 하나씩 원래 못에 되걸었다.')}}};

// P11 인형 극장, P13 신발장: 수를 고르는 문제
const countPz=(key,item,q,unit,ans,okT,noT)=>({ui:()=>{const z=PZD();if(z.done[key]||!itemReady(item))return'';z['n_'+key]=z['n_'+key]||1;
  return`<p class="pzr">${q}</p>${stepper('n',z['n_'+key],unit)}<div class="pzrow">${btn('ok',0,'그만큼 꺼낸다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='n'){z['n_'+key]=Math.max(1,Math.min(12,z['n_'+key]+ +v));return}
  if(a==='ok'){if(z['n_'+key]===ans){z.done[key]=1;return okT}return slip(noT)}}});
PZ.puppet=countPz('puppet','rabbit','무대에 아이 인형을 세운다. 두 인형 앞에 인형 하나, 두 인형 뒤에 인형 하나, 두 인형 사이에 인형 하나가 있어야 한다. 인형은 몇 개면 될까?','개',3,
 '인형 셋을 한 줄로 세웠다. 막이 저절로 한 번 흔들렸다. 상자에 하나가 남았는데, 남은 자리에 앉아 있던 건 이 집 인형이 아니다.','무대가 비좁다. 인형 하나가 넘어지며 막 뒤로 굴러갔다.');
PZ.shoes=countPz('shoes','sneak','아래 칸은 깜깜하다. 빨강, 파랑, 하양 리본 구두가 색마다 두 켤레씩. 같은 색 왼짝과 오른짝을 반드시 갖추려면 몇 짝을 꺼내야 할까?','짝',7,
 '손에 잡히는 대로 한 짝씩 꺼냈다. 일곱째로 잡힌 건 리본이 없는 작은 운동화였다.','꺼낸 구두를 다시 넣는 동안 위층에서 발끝으로 딛는 소리가 지나갔다.');

// P15 빨랫줄: 집게 여섯, 시트 다섯
PZ.line={ui:()=>{const z=PZD();if(S.map!=='u1')return'';
  if(z.done.line)return S.sheetV===visit()?'<p class="pzh">시트가 한 장의 벽처럼 이어져 걸려 있다.</p>':`<div class="pzrow">${btn('hang',0,'시트를 겹쳐 건다','go')}</div>`;
  return`<p class="pzr">집게는 여섯 개. 시트 다섯 장을 한 줄에 모두 건다. 시트 한 장에는 집게가 둘 든다.</p><div class="pzrow">${btn('o',0,'다섯 장을 집게 둘씩 건다')}</div><div class="pzrow">${btn('o',1,'두 장을 겹쳐 한 장처럼 건다')}</div><div class="pzrow">${btn('o',2,'옆 시트와 귀퉁이를 겹쳐 집게 하나로 같이 집는다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='hang'){S.sheetV=visit();return'시트 다섯 장을 귀퉁이끼리 겹쳐 걸었다. 뒤뜰을 가로지르는 흰 벽이 생겼다. 종탑 쪽에서는 이제 빨래밖에 안 보일 것이다.'}
  if(a==='o'){if(+v===2){z.done.line=1;S.sheetV=visit();return'귀퉁이를 겹쳐 집게 하나로 두 장을 물렸다. 여섯 개로 다섯 장이 다 걸렸다. 뒤뜰을 가로지르는 흰 벽이 생겼다.'}
   return slip(+v===0?'집게가 넷 모자란다. 시트 하나가 바닥에 끌린다.':'겹친 시트가 바람도 없이 한쪽으로 쏠려 떨어졌다.')}}};
const towerUp1=towerUp;towerUp=function(){if(S&&S.esc&&S.sheetV===visit()&&(inRm('back')||inRm('swamp')))return false;return towerUp1()};

// P16 늪가 디딤돌: 개구리 자리 바꾸기
PZ.stones={ui:()=>{const z=PZD();if(z.done.stones)return'';z.st7=z.st7||['L','L','L','','R','R','R'];
  return`<p class="pzr">디딤돌은 일곱 개. 왼쪽 셋에 초록 개구리, 오른쪽 셋에 갈색 개구리. 개구리는 앞으로만 간다. 한 칸 가거나, 개구리 하나를 뛰어넘는다. 자리를 바꿔라.</p><div class="pzg" style="grid-template-columns:repeat(7,1fr)">${z.st7.map((f,i)=>btn('f',i,f==='L'?'초록':f==='R'?'갈색':'·',f?'':'emp')).join('')}</div><p class="pzh">옮긴 횟수 ${z.smov|0}</p><div class="pzrow">${btn('reset',0,'개구리를 처음 자리로')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='f'){v=+v;const f=z.st7[v];if(!f)return;const d=f==='L'?1:-1,s=z.st7;
   let to=-1;if(s[v+d]==='')to=v+d;else if(s[v+d]&&s[v+2*d]==='')to=v+2*d;
   if(to<0)return'그 개구리는 지금 갈 데가 없다.';s[to]=f;s[v]='';z.smov=(z.smov|0)+1;
   if(s.join()==='R,R,R,,L,L,L'){z.done.stones=1;return'마지막 개구리가 자리를 잡자 디딤돌이 물 위로 조금 떠올랐다. 늪 건너편까지 돌이 한 줄로 이어져 보인다.'}return}
  if(a==='reset'){z.st7=['L','L','L','','R','R','R'];z.smov=0;return slip('개구리들을 처음 자리로 몰아 놓았다. 손이 젖었다.')}}};

// P17 2층 계단참 액자: 돌 때마다 글자 하나가 바뀐다
const P17T='복도에서는 뛰지 않아요. 문은 꼭 닫아요. 우리는 서로 사랑해요.',P17V=[null,[6,'거'],[16,'꾸'],[24,'로']];
PZ.cframe={ui:()=>{const z=PZD();if(z.done.cframe)return'<p class="pzh">바뀐 글자 셋: 거, 꾸, 로.</p>';z.p17=z.p17||[0,0,0,0];
  const k=S.loops%4,vv=P17V[k],t=[...P17T];if(vv)t[vv[0]]=vv[1];
  return`<p class="pzr">앞서 본 것과 다른 글자를 누른다.</p><p class="pzline">${t.map((c,i)=>c===' '?' ':`<button data-a="ch" data-v="${i}" class="${P17V.some((q,j)=>q&&z.p17[j]&&q[0]===i)?'f':''}">${esc(c)}</button>`).join('')}</p><p class="pzh">찾은 글자 ${z.p17.reduce((a,b)=>a+b,0)} / 3</p>`},
 act:(a,v)=>{const z=PZD();if(a!=='ch')return;const k=S.loops%4,vv=P17V[k];
  if(vv&&+v===vv[0]){if(z.p17[k])return'이미 찾은 글자다.';z.p17[k]=1;if(z.p17[1]&&z.p17[2]&&z.p17[3]){z.done.cframe=1;return'바뀐 글자 셋을 차례로 이어 보았다. 거, 꾸, 로.'}return'이 글자는 아까와 달랐다. 손끝으로 문지르자 크레파스가 묻어났다.'}
  return slip('아까와 같은 글자다.')}};

// P18 성당 약장: 스물다섯 칸을 다섯 몫으로
const PILL=['캡슐','분홍','흰','분홍','흰','흰','가루','흰','흰','분홍','가루','캡슐','흰','가루','흰','캡슐','캡슐','가루','가루','캡슐','흰','분홍','흰','분홍','흰'],GN='가나다라마';
function pillOk(g){for(let k=0;k<5;k++){const c=[];g.forEach((v,i)=>{if(v===k)c.push(i)});if(c.length!==5)return false;
  const n={};for(const i of c)n[PILL[i]]=(n[PILL[i]]|0)+1;if(n['흰']!==2||n['분홍']!==1||n['캡슐']!==1||n['가루']!==1)return false;
  const seen=new Set([c[0]]),q=[c[0]];while(q.length){const i=q.pop();for(const j of[i-5,i+5,i%5?i-1:-1,i%5<4?i+1:-1])if(j>=0&&j<25&&g[j]===k&&!seen.has(j)){seen.add(j);q.push(j)}}if(seen.size!==5)return false}return true}
PZ.c_cab={ui:()=>{const z=PZD();if(z.done.pills)return'';z.pg=z.pg||Array(25).fill(-1);z.pc=z.pc|0;
  return`<p class="pzr">서랍 스물다섯 칸을 다섯 몫으로 나눈다. 한 몫은 이어진 다섯 칸이고, 흰 알약 둘, 분홍 알약 하나, 캡슐 하나, 가루약 하나가 들어간다. 대각선으로만 닿으면 이어진 것이 아니다.</p><div class="pzrow">${[...GN].map((n,k)=>btn('g',k,n,'g'+k+(z.pc===k?' sel':''))).join('')}</div><div class="pzg" style="grid-template-columns:repeat(5,1fr)">${PILL.map((p,i)=>btn('d',i,p+(z.pg[i]>=0?' '+GN[z.pg[i]]:''),z.pg[i]>=0?'g'+z.pg[i]:'')).join('')}</div><div class="pzrow">${btn('ok',0,'이대로 나눈다','go')}${btn('clr',0,'표시를 지운다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='g'){z.pc=+v;return}
  if(a==='d'){v=+v;z.pg[v]=z.pg[v]===z.pc?-1:z.pc;return}
  if(a==='clr'){z.pg=Array(25).fill(-1);return}
  if(a==='ok'){if(pillOk(z.pg)){z.done.pills=1;S.seen.yardView=1;S.hol+=12;return'다섯 몫이 다 맞자 약장 뒤판이 문처럼 열렸다. 좁은 계단 끝 창으로 우리집 뒤뜰이 내려다보인다. 종탑에서 보이지 않는 띠가 빨랫줄을 따라 길게 나 있다. 약 냄새가 옷에 배었다.'}
   return'서랍 몇 칸이 덜컥 걸린다. 어딘가 몫이 맞지 않는다.'}}};

// 경찰 Q1 사물함 번호 자물쇠 (일지는 이제 자물쇠를 풀어야 나온다)
OBJ.mlock=()=>S.seen.q1?'이름표를 테이프로 가린 사물함. 번호 자물쇠가 풀린 채 걸려 있다. 안에 아이 이름표 하나.':'이름표를 테이프로 가린 사물함. 세 자리 번호 자물쇠. 문에 쪽지가 붙어 있다. 문틈에서 흙냄새가 난다.';
PZ.mlock={ui:()=>{if(S.seen.q1)return'';const z=PZD();z.lk=z.lk||[0,0,0];
  return`<p class="pzr">문에 붙은 쪽지. 숫자는 겹치지 않는다.<br>7 9 5: 하나가 맞는데 자리가 틀리다.<br>6 5 4: 하나가 맞고 자리도 맞다.<br>6 3 8: 둘이 맞고 자리도 맞다.<br>7 2 0: 하나도 없다.<br>8 3 1: 하나가 맞고 자리도 맞다.</p><div class="pzrow">${z.lk.map((d,i)=>btn('d',i,String(d))).join('')}</div><p class="pzh">숫자를 누르면 하나씩 넘어간다.</p><div class="pzrow">${btn('ok',0,'자물쇠를 당긴다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='d'){z.lk[+v]=(z.lk[+v]+1)%10;return}
  if(a==='ok'){if(z.lk.join('')==='639'){S.seen.q1=1;give('journal');return'자물쇠가 풀렸다. 수첩 한 권과 아이 이름표 하나. 수첩은 앞장이 반듯한 정자체인데 뒤로 갈수록 글씨가 둥글어진다. 문서에 추가했다.'}return'자물쇠가 꿈쩍하지 않는다.'}}};

// 경찰 Q2 잔디 테이블, Q3 계단참 낙서(손전등), Q4 코트걸이
PZ.gtable={ui:()=>{if(P()||S.seen.q2||S.map!=='u1')return'';const z=PZD();z.q2=z.q2||[1,1];
  return`<p class="pzr">찻잔 옆에 아이들 놀이 쪽지. 인형이 하나씩 앉으면 인형 하나가 서 있고, 둘씩 앉으면 의자 하나가 빈다. 인형과 의자는 몇 개일까?</p><div class="pzrow">${btn('a',-1,'인형 ◀')}<span class="pzv">${z.q2[0]}</span>${btn('a',1,'▶')}</div><div class="pzrow">${btn('b',-1,'의자 ◀')}<span class="pzv">${z.q2[1]}</span>${btn('b',1,'▶')}</div><div class="pzrow">${btn('ok',0,'수첩에 적는다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='a'||a==='b'){const i=a==='a'?0:1;z.q2[i]=Math.max(1,Math.min(9,z.q2[i]+ +v));return}
  if(a==='ok'){if(z.q2[0]===4&&z.q2[1]===3){S.seen.q2=1;return'인형 넷, 의자 셋. 테이블에도 찻잔이 넷, 의자가 셋이다. 수첩에 한 줄 적었다. 하나가 맞지 않는다.'}return slip('숫자를 적다가 지웠다. 맞지 않는다.')}}};
PZ.tally={ui:()=>{if(P()||S.seen.q3||!S.inv.light)return'';
  return`<p class="pzr">손전등을 비추자 빗금 사이로 식이 떠오른다. XI + I = X. 성냥개비 하나만 옮겨 식을 맞춘다.</p><div class="pzrow">${btn('o',0,'X + I = XI')}</div><div class="pzrow">${btn('o',1,'XII + I = X')}</div><div class="pzrow">${btn('o',2,'XI + I = XI')}</div>`},
 act:(a,v)=>{if(a!=='o')return;if(+v===0){S.seen.q3=1;return'앞쪽 I 하나를 뒤로 옮겼다. X + I = XI. 손전등 빛 안에서 빗금 묶음이 다시 보인다. 누군가 이 앞에서 문을 센 자국이다. 마지막 획만 연필 색이 다르다.'}return slip('식이 맞지 않는다. 손전등이 한 번 깜빡였다.')}};
{const t0=OBJ.tally;OBJ.tally=()=>t0()+(!P()&&S.seen.q3?' 빗금 아래에 XI라고 고쳐 쓴 자국이 있다.':'')}
{const c0=OBJ.coat;OBJ.coat=()=>{if(P())return c0?c0():'코트걸이.';if(!S.seen.q4){S.seen.q4=1;return'코트걸이에 작은 비옷이 줄지어 걸려 있다. 하나도 젖은 적이 없다. 주머니를 차례로 뒤졌다. 마지막 주머니에서 어른 손에 맞는 가죽 장갑 한 짝이 나왔다. 수첩에 적었다.'}return'작은 비옷들. 가죽 장갑이 나왔던 주머니만 늘어나 있다.'}}
{const h0=OBJ.r2_last_1;OBJ.r2_last_1=()=>{if(!P())S.seen.hat=1;return h0()}}
{const d0=DOCS.journal&&DOCS.journal.lines;if(d0)DOCS.journal.lines=()=>{const l=d0();
  if(S.seen.q2)l.push({id:'jq2',a:'(내 글씨) 잔디 테이블. 인형 넷, 의자 셋. 하나가 맞지 않는다.'});
  if(S.seen.q3)l.push({id:'jq3',a:'(내 글씨) 2층 계단참. XI + I = X → X + I = XI. 누가 먼저 문을 셌다.'});
  if(S.seen.q4)l.push({id:'jq4',a:'(내 글씨) 현관 비옷 주머니. 어른 장갑 한 짝. 비 온 적 없음.'});
  return l}}

// 손종은 탈출 중에도 한 번: 식탁을 보면 카드가 열린다 / 늪가 디딤돌이 없으면 진흙에 발이 빠진다 / 추격 중 신부가 뒤를 따라온다
const step3=step;step=function(nx,ny){
 if(S.chase&&S.map==='u1'){(S.chase.tr=S.chase.tr||[]).push([S.x,S.y])}
 if(S.map==='u1'&&S.esc&&ny<=2&&S.y>2&&!(S.pz.done&&S.pz.done.stones)){S.esc.t+=2;if(!S.esc.mud){S.esc.mud=1;say('디딤돌이 물에 잠겨 있다. 발이 진흙에 빠진다.')}}
 step3(nx,ny)};
const npcs2=npcs;npcs=function(){const a=npcs2();if(!S||!S.chase||S.map!=='u1')return a;const tr=S.chase.tr||[],p=a.find(n=>n.id==='priest');if(!p)return a;
 const lag=Math.max(2,9-Math.floor((S.chase.t|0)/5));if(tr.length>=lag){const[x,y]=tr[tr.length-lag];p.x=x;p.y=y}return a};

// 경찰 루트의 늪: 이름을 아는가, 숨은 방의 모자를 보았는가
const endP=end;end=function(t,body,go){
 if(!go&&S&&!S.dead&&!S.halfP&&S.route==='police'&&['되찾음','되찾았지만','늪에서 놓침'].includes(t)){
  const j=S.docs.includes('journal');
  if(j&&S.hidV!=null&&S.seen.hat)return endP('지나간 이름',NM('늪 한가운데서 일지 마지막 장의 이름을 불렀다. ⟦G⟧. 품 안의 아이가 고개를 들었다. 건너편에 닿았을 때 내 팔에는 젖은 경찰 모자 하나가 안겨 있었다. 안쪽 테이프가 떨어져 있었다.'));
  if(j)return endP('발견','개구리 소리에 맞춰 디딤돌을 밟으며, 일지에 적힌 대로 아이 이름을 불렀다. 아이는 끝내 뒤를 돌아보지 않았다. 눈을 떴을 때에는 순찰차 옆이었다. 아이가 내 소매 끝을 쥐고 있었다.');
  return endP('늪에서 놓침','개구리 소리 한가운데서 불러야 할 이름이 떠오르지 않았다. 팔이 가벼워졌다. 눈을 떴을 때에는 도로 위였다. 소매에 물기만 남아 있었다.')}
 return endP(t,body,go)};

// a tapped object is the one looked at, even when another object is also within reach (식탁 next to 화덕)
let TAPO=null;
const tap4=tapAt;tapAt=function(x,y){TAPO=objAt(M(),x,y)||null;return tap4(x,y)};
const tm4=tryMove;tryMove=function(dx,dy){TAPO=null;return tm4(dx,dy)};
const near4=near;near=function(){const o=TAPO;if(o&&S&&M().objs.includes(o)&&!(o.dark&&!S.inClosed)&&!(o.id==='touch'&&S.inv.photo)){
  for(const[dx,dy]of[[0,0],[0,-1],[1,0],[0,1],[-1,0]])if(objAt(M(),S.x+dx,S.y+dy)===o)return{obj:o}}return near4()};
