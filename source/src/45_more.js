/* ---- 45 more puzzles and keyword questions ----
   부모: 수수께끼 책(원래 집 책장, 방문마다 한 쪽), 개나리 붕대(방문마다 감은 수가 늘고 왕진 가방 저울의 답이 된다), 성당 종 줄(오르골 노래 박자)
   경찰: 문서고 상자(클로츠키) → 날짜 자물쇠, 관내 지도(3×3 슬라이딩), 게시판 압정(페그 솔리테어)
   대화: 말투 선택지는 그대로, 모은 단어를 신부·수녀에게 내밀어 묻는다 */
document.head.insertAdjacentHTML('beforeend',`<style>
#cpz .peg{display:flex;flex-direction:column;align-items:center;gap:6px;margin:10px 0}
#cpz .peg div{display:flex;gap:6px}
#cpz .peg button{width:38px;height:38px;border-radius:50%;padding:0;border:1.5px solid #8a6a44;background:#f2e6cf;font-size:16px;color:#7a1f26}
#cpz .peg button.h{background:transparent;border-style:dashed;color:transparent}
#cpz .peg button.sel{outline:3px solid #b0485a;outline-offset:1px}
#cpz .slide{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;width:min(240px,66vw);margin:10px auto;background:#3a2a20;padding:3px;border-radius:4px}
#cpz .slide button{aspect-ratio:1;padding:0;border:0;border-radius:2px;background:#efe3c9;overflow:hidden}
#cpz .slide button svg{display:block;width:100%;height:100%}
#cpz .slide button.emp{background:#2a1f18}
#cpz .seq{font-size:22px;letter-spacing:.35em;text-align:center;min-height:1.6em;color:#5a3a2a}
#cpz .kl{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(5,40px);gap:4px;margin:8px auto;width:min(230px,64vw)}
#cpz .kl button{border-radius:5px;border:1.5px solid #8a7a62;background:#e7dcc6;color:#2e2420;font-size:11.5px;padding:0;line-height:1.15}
#cpz .kl button.big{background:#c9a97c;border-color:#6b4a2c;font-weight:700}
#cpz .kl button.sel{outline:3px solid #b0485a;outline-offset:-3px}
#cpz .kl i{border:1.5px dashed #c9b79c;border-radius:5px}
#cpz .kldoor{width:min(230px,64vw);margin:-4px auto 0;display:grid;grid-template-columns:repeat(4,1fr)}#cpz .kldoor span{grid-column:2/span 2;text-align:center;border-top:4px solid #6b4a2c;font-size:12px;color:#6b4a2c;padding-top:2px}
/* a puzzle needs room: the picture above it gets shorter */
.dc-card:has(#cpz button) .dc-mat #cimg{aspect-ratio:16/10}
.sheet .kwq{border:1px dashed #8a7a6a;background:#faf6ee;color:#3a2a2e;border-radius:12px;min-height:44px;font:inherit;padding:8px 12px;text-align:left}
.sheet .kwp{border:1px solid #bbb;background:#fff;border-radius:999px;padding:8px 14px;font:inherit;margin:0 6px 6px 0;min-height:40px}
.sheet .kwl{display:flex;flex-wrap:wrap}
</style>`);

/* ===== 부모 ===== */

// 수수께끼 책: 원래 집 아이 방 책장. 방문마다 다음 쪽이 펼쳐진다. 맞히면 아이가 남긴 연필 메모가 보이고 머리가 조금 맑아진다
const RIDDLE=[
 {q:'사탕 2그램을 달고 싶어요. 추는 1그램 하나, 3그램 하나뿐이에요. 어떻게 할까요?',o:['1그램 추를 두 번 올린다','사탕 쪽에 1그램, 맞은편에 3그램을 올린다','이 추로는 못 단다'],a:1,
  n:'(아이 글씨) 추는 사탕 쪽에 올려도 된대! 그럼 빼기가 되는 거야.'},
 {q:'디딤돌 다섯 개. 왼쪽 둘에 초록 개구리, 오른쪽 둘에 갈색 개구리. 개구리는 앞으로만, 한 칸 가거나 하나를 뛰어넘어요. 자리를 다 바꾸려면 적어도 몇 번?',o:['여섯 번','여덟 번','열 번'],a:1,
  n:'(아이 글씨) 한 칸, 뛰고, 뛰고, 한 칸. 같은 색끼리 붙어 있으면 막혀.'},
 {q:'엎어진 컵 다섯 개. 한 번에 꼭 세 개씩 뒤집어요. 다 세우려면 적어도 몇 번?',o:['두 번','세 번','다섯 번'],a:1,
  n:'(아이 글씨) 세운 컵을 다시 엎어야 할 때도 있어. 이상하지만 맞아.'},
 {q:'거울에 비친 시계가 4시 20분이에요. 진짜 시계는 몇 시일까요?',o:['7시 40분','8시 20분','4시 20분'],a:0,
  n:'(아이 글씨) 거울 시계는 12시에서 빼면 돼. 우리집 시계도 그래.'}];
const rbPage=()=>Math.min(visit(),RIDDLE.length);
DOCS.riddle={t:'수수께끼 책',src:'home',lines:()=>{const z=PZD(),o=[];RIDDLE.forEach((r,i)=>{if(z.rb&&z.rb[i])o.push({id:'rb'+i,a:r.n})});
 if(rbPage()>=RIDDLE.length)o.push({id:'rbx',a:'(마지막 쪽, 연필) 우리집은 어른은 안 된대.'});return o}};
{const s0=OBJ.shelf;OBJ.shelf=()=>{if(S.route==='child')return s0();const z=PZD(),p=rbPage();if(p>=RIDDLE.length)return'수수께끼 책. 남은 쪽은 비어 있다. 맨 아래 연필 글씨 한 줄.'+(give('riddle')?' 문서에 추가했다.':'');
  return z.rb&&z.rb[p]?'수수께끼 책. 오늘 쪽은 답을 적었다. 다음 쪽은 아직 붙어 있어서 넘어가지 않는다.':s0()}}
PZ.shelf={ui:()=>{if(S.route==='child')return'';const z=PZD();z.rb=z.rb||{};const p=rbPage();if(p>=RIDDLE.length||z.rb[p])return'';const r=RIDDLE[p];
  return`<p class="pzr">${esc(r.q)}</p>`+r.o.map((t,i)=>`<div class="pzrow">${btn('o',i,t)}</div>`).join('')},
 act:(a,v)=>{if(a!=='o')return;const z=PZD(),p=rbPage(),r=RIDDLE[p];if(!r||z.rb[p])return;
  if(+v===r.a){z.rb[p]=1;S.hol=Math.max(0,S.hol-4);give('riddle');return'답을 적었다. 쪽 귀퉁이에 아이 연필 글씨가 있다. 이 문제는 아이가 먼저 풀었다. 문서에 추가했다.'}
  return'답을 적다가 지웠다. 아이 글씨가 틀렸다고 말하는 것 같았다.'}};

// 개나리 붕대: 신부가 아침마다 갈아 감는다. 감은 수가 방문마다 늘고, 약병 뚜껑의 "나무에 감아 둔 만큼"이 그 수다
const BAND=[0,5,7,11,13];
const bandN=()=>BAND[Math.min(visit(),BAND.length-1)];
const __X={bandN,towerUp:()=>towerUp()};
Object.defineProperty(CLUE,'tree',{enumerable:true,configurable:true,get:()=>{const n=S?bandN():0;
 return!n?'붕대가 아직 젖어 있다. 끝에 적힌 크레파스 숫자가 번져서 읽히지 않는다.':visit()<=1?`붕대 끝에 아이 글씨로 ${n}. 크레파스로 꾹꾹 눌러 썼다.`:`붕대 끝에 아이 글씨로 ${n}. 지난번 숫자 위에 덧쓴 자국이 있다.`}});
{const t0=OBJ.tree;OBJ.tree=()=>t0()+(visit()>=1?' 붕대가 지난번보다 두툼하다.':' 붕대가 아직 젖어 있다.')}
{const a0=PZ.mbag.act;PZ.mbag.act=(a,v)=>{if(a!=='ok')return a0(a,v);const z=S.pz;let e=0,m=0;for(const g of[1,3,9]){if(z.scale[g]===1)e+=g;if(z.scale[g]===2)m+=g}
 const n=bandN();if(n&&e-m===n){z.done.bag=1;S.inv.phB=1;return'저울이 수평으로 멈추자 가방 바닥이 한 겹 들렸다. 속칸에 사진 한 장. 놀이터의 남자아이. 챙겼다. 가방을 닫았다.'}
 return slip(n?'저울이 한쪽으로 기울었다. 가루가 쏟아질 뻔했다.':'어느 쪽으로 달아도 저울이 멈추지 않는다. 약병 뚜껑의 글씨를 다시 보았다. 나무에 감아 둔 만큼.')}}

// 성당 종 줄: 디스크 오르골 노래의 박자로 치면, 그 방문 동안 수녀가 종탑 대신 성당으로 간다
const RHY='SSLSL',RHT={S:'・',L:'―'};
{const p0=OBJ.phono;OBJ.phono=()=>p0()+(S.pz.done&&S.pz.done.disc?' 오르골 서랍 안쪽 판에 점과 줄이 새겨져 있다. ・ ・ ― ・ ―':'')}
PZ.c_rope={ui:()=>{if(S.route==='child')return'';const z=PZD();if(S.bellV===visit())return'<p class="pzh">종 줄이 아직 떨리고 있다.</p>';z.rope=z.rope||'';
  return`<p class="pzr">종 줄. 짧게 당기면 작은 종이, 길게 당기면 큰 종이 운다.</p><p class="seq">${[...z.rope].map(c=>RHT[c]).join(' ')||'&nbsp;'}</p><div class="pzrow">${btn('r','S','짧게 당긴다')}${btn('r','L','길게 당긴다')}</div><div class="pzrow">${btn('clr',0,'손을 놓고 기다린다')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='clr'){z.rope='';return'줄이 천천히 멈췄다.'}
  if(a==='r'){z.rope=(z.rope||'')+v;if(z.rope.length<RHY.length)return;const okk=z.rope===RHY;z.rope='';
   if(okk){S.bellV=visit();S.seen.bell=1;return'종이 울렸다. 아이들이 다 아는 노래의 첫 소절. 저 멀리 우리집 쪽에서 계단을 오르던 발끝 소리가 멈췄다가, 이쪽으로 방향을 틀었다.'}
   S.hol+=3;return'종이 엇박으로 울렸다. 지붕 위의 새들이 한꺼번에 날아올랐다.'}}};
{const tu=towerUp;towerUp=function(){if(S&&S.esc&&S.bellV===visit()&&S.esc.t<S.esc.at+16)return false;return tu()}}

// 저장고와 성당 병 선반의 날짜
{const j0=OBJ.c_jars;OBJ.c_jars=()=>(S.seen.jar=1,'병 선반. 우리집 저장고와 같은 병. 라벨마다 날짜가 다르다. 7월 9일 병만 뚜껑이 열려 있다. 비어 있다.')}

/* ===== 경찰: 지구대 ===== */
const POL=()=>S&&S.route==='police';
// 문서고 상자(클로츠키 4×5): 사건 상자를 문 앞(맨 아래 가운데)으로. 그다음 날짜 자물쇠
const KLP=[['사건 상자',2,2],['서류철',1,2],['서류철',1,2],['서류철',1,2],['서류철',1,2],['상자',2,1],['파일',1,1],['파일',1,1],['파일',1,1],['파일',1,1]],
 KL0=[[0,0],[3,1],[3,3],[1,3],[2,3],[2,0],[0,2],[1,2],[2,2],[2,1]];
function klOcc(z,skip){const g={};z.kl.forEach(([x,y],k)=>{if(k===skip)return;const[,w,h]=KLP[k];for(let i=0;i<w;i++)for(let j=0;j<h;j++)g[(x+i)+','+(y+j)]=1});return g}
PZ.files={ui:()=>{if(!POL())return'';const z=PZD();
  if(!S.seen.boxOut){if(!z.kl){z.kl=KL0.map(p=>p.slice());z.ksel=-1;z.kmov=0}const g=klOcc(z,-1);let h='';
   for(let y=0;y<5;y++)for(let x=0;x<4;x++)if(!g[x+','+y])h+=`<i class="${y===4&&(x===1||x===2)?'door':''}" style="grid-column:${x+1};grid-row:${y+1}"></i>`;
   z.kl.forEach(([x,y],k)=>{const[n,w,hh]=KLP[k];h+=`<button data-a="p" data-v="${k}" class="${k===0?'big':''}${z.ksel===k?' sel':''}" style="grid-column:${x+1}/span ${w};grid-row:${y+1}/span ${hh}">${n}</button>`});
   return`<p class="pzr">문서고 맨 안쪽에 지난 사건 상자가 끼어 있다. 상자와 서류철을 밀어서만 옮긴다. 사건 상자를 문 앞(맨 아래 가운데)까지 끌어내라.</p><div class="kl">${h}</div><div class="kldoor"><span>문</span></div><div class="pzrow">${btn('m','-1,0','◀')}${btn('m','0,-1','▲')}${btn('m','0,1','▼')}${btn('m','1,0','▶')}</div><p class="pzh">민 횟수 ${z.kmov}</p><div class="pzrow">${btn('reset',0,'처음처럼 쌓아 둔다')}</div>`}
  if(!S.seen.oldcase){z.dl=z.dl||[0,0,0,0];return`<p class="pzr">사건 상자에 네 자리 날짜 자물쇠. 월 두 자리, 일 두 자리.</p><div class="pzrow">${z.dl.map((d,i)=>btn('d',i,String(d))).join('')}</div><p class="pzh">숫자를 누르면 하나씩 넘어간다.</p><div class="pzrow">${btn('ok',0,'자물쇠를 당긴다','go')}</div>`}
  return''},
 act:(a,v)=>{const z=PZD();
  if(a==='p'){z.ksel=+v;return}
  if(a==='m'){if(z.ksel<0)return'먼저 밀 것을 고른다.';const[dx,dy]=v.split(',').map(Number),k=z.ksel,[x,y]=z.kl[k],[,w,h]=KLP[k],nx=x+dx,ny=y+dy,g=klOcc(z,k);
   if(nx<0||ny<0||nx+w>4||ny+h>5)return;for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(g[(nx+i)+','+(ny+j)])return;
   z.kl[k]=[nx,ny];if(z.klast!==k+':'+v)z.kmov++;z.klast=k+':'+v;
   if(z.kl[0][0]===1&&z.kl[0][1]===3){S.seen.boxOut=1;return'사건 상자를 문 앞까지 끌어냈다. 먼지 아래로 네 자리 날짜 자물쇠가 달려 있다.'}return}
  if(a==='reset'){z.kl=KL0.map(p=>p.slice());z.ksel=-1;z.kmov=0;z.klast=null;return'서류철을 처음처럼 다시 쌓았다. 팔이 저렸다.'}
  if(a==='d'){z.dl[+v]=(z.dl[+v]+1)%10;return}
  if(a==='ok'){if(z.dl.join('')==='0709'){S.seen.oldcase=1;give('oldcase');return'자물쇠가 풀렸다. 맨 위에 뜯겨 나간 마지막 장의 복사본이 있다. 누군가 원본을 뜯기 전에 복사해 둔 것이다. 문서에 추가했다.'}return'자물쇠가 꿈쩍하지 않는다.'}}};
DOCS.oldcase={t:'지난 사건 철',lines:()=>[
 {id:'oc0',a:'(복사본) 실종 아동: ⟦F⟧. 실종일: 7월 9일.'},
 {id:'oc1',a:'마지막 목격: 늪 앞 도로. 아이 혼자 서 있었다는 신고 한 건. 신고자는 다시 연락되지 않음.'},
 {id:'oc2',a:'담당: 문태석.'},
 {id:'oc3',a:'(담당자 손글씨) 2층 복도는 왼쪽으로만 돈다. 문패 없는 방을 거꾸로 센다. 갈 때마다 하나씩 더 세어야 한다.'},
 {id:'oc4',a:'(같은 손글씨, 더 둥글게) 모자는 두고 온다. 거기 두면 그 애가 덜 춥다.'}]};
{const f0=OBJ.files;OBJ.files=()=>POL()&&S.seen.oldcase?'지난 사건 철. 상자는 열려 있다. 마지막 장 자리에 복사본이 끼워져 있다.':POL()&&S.seen.boxOut?'지난 사건 상자를 문 앞까지 끌어냈다. 날짜 자물쇠가 걸려 있다.':f0()}

// 관내 지도(3×3 슬라이딩): 누가 지도를 아홉 칸으로 잘라 미닫이 판에 끼워 두었다
const MAP0=[2,6,5,1,3,7,8,4,0];
function mapTile(n){if(!n)return'';const i=n-1,tx=i%3,ty=(i/3)|0;   // the whole map is 90×90; each tile shows a 30×30 window of it
 return`<svg viewBox="${tx*30} ${ty*30} 30 30" aria-hidden="true"><rect x="0" y="0" width="90" height="90" fill="#efe3c9"/>`+
 '<path d="M0 22H90M0 40Q30 44 52 62T90 82" stroke="#c9b79c" stroke-width="3" fill="none"/><path d="M0 40Q30 44 52 62T90 82" stroke="#fff8ea" stroke-width="1" fill="none" stroke-dasharray="3 3"/>'+
 '<path d="M6 4h18v12H6z" fill="#d6cbb6" stroke="#8a7a62" stroke-width=".8"/><text x="15" y="12.6" font-size="5" text-anchor="middle" fill="#5a4a3a">지구대</text>'+
 '<path d="M30 52Q36 34 56 36Q76 38 74 54Q70 72 50 70Q32 68 30 52Z" fill="#a9b59a" stroke="#6f7d62" stroke-width=".8"/><text x="52" y="66" font-size="5" text-anchor="middle" fill="#4f5a44">늪</text>'+
 '<path d="M45 52l7-6 7 6v8H45z" fill="none" stroke="#3a3a3a" stroke-width=".9" stroke-linejoin="round"/><path d="M51 49.2l2-1.8" stroke="#3a3a3a" stroke-width=".6"/>'+
 '<circle cx="52" cy="44" r="1.6" fill="#b0485a"/><path d="M52 44v-5" stroke="#6b4a2c" stroke-width=".7"/>'+
 '<path d="M49 62l6 4M55 62l-6 4" stroke="#3a3a3a" stroke-width=".9"/><path d="M8 84h30" stroke="#c9b79c" stroke-width="2"/>'+
 '</svg>'}
PZ.mapw={ui:()=>{if(!POL()||S.seen.mapDone)return'';const z=PZD();z.mp=z.mp||MAP0.slice();
  return`<p class="pzr">누가 관내 지도를 아홉 칸으로 잘라 미닫이 판에 끼워 두었다. 한 칸은 찢겨 나가 비어 있다. 빈칸 옆 조각을 눌러 민다.</p><div class="slide">${z.mp.map((n,i)=>`<button data-a="t" data-v="${i}" class="${n?'':'emp'}" aria-label="${n?'지도 조각':'빈칸'}">${mapTile(n)}</button>`).join('')}</div><p class="pzh">민 횟수 ${z.mpm|0}</p>`},
 act:(a,v)=>{if(a!=='t')return;const z=PZD(),i=+v,e=z.mp.indexOf(0);if(Math.abs(i-e)+0!==3&&!(Math.abs(i-e)===1&&((i/3)|0)===((e/3)|0)))return;
  [z.mp[i],z.mp[e]]=[z.mp[e],z.mp[i]];z.mpm=(z.mpm|0)+1;
  if(z.mp.join()==='1,2,3,4,5,6,7,8,0'){S.seen.mapDone=1;return'조각이 맞자 연필 선이 이어졌다. 늪 한가운데 압정, 그 둘레에 집 모양. 집 그림 아래, 땅속쯤에 작은 X. 수첩에 옮겨 적었다.'}}};

// 게시판 압정(페그 솔리테어, 삼각형 15칸): 하나만 남기면 맨 아래 전단이 드러난다
const PEGP=[];for(let r=0;r<5;r++)for(let c=0;c<=r;c++)PEGP.push([r,c]);
const pegI=(r,c)=>r<0||c<0||c>r||r>4?-1:r*(r+1)/2+c;
PZ.sboard={ui:()=>{if(!POL()||S.seen.pegDone)return'';const z=PZD();if(!z.pg2){z.pg2=Array(15).fill(1);z.pg2[0]=0;z.psel=-1}
  let h='<div class="peg">';for(let r=0;r<5;r++){h+='<div>';for(let c=0;c<=r;c++){const i=pegI(r,c);h+=`<button data-a="g" data-v="${i}" class="${z.pg2[i]?'':'h'}${z.psel===i?' sel':''}" aria-label="${z.pg2[i]?'압정':'빈 자리'}">${z.pg2[i]?'●':'·'}</button>`}h+='</div>'}
  return`<p class="pzr">게시판에 압정 열네 개가 삼각형으로 꽂혀 있다. 맨 위 한 자리만 비었다. 압정은 바로 옆 압정을 넘어 빈 자리로만 옮긴다. 넘은 압정은 뽑는다. 하나만 남겨라.</p>${h}</div><p class="pzh">남은 압정 ${z.pg2.reduce((a,b)=>a+b,0)}</p><div class="pzrow">${btn('reset',0,'압정을 다시 꽂는다')}</div>`},
 act:(a,v)=>{const z=PZD();
  if(a==='reset'){z.pg2=Array(15).fill(1);z.pg2[0]=0;z.psel=-1;return'뽑은 압정을 하나씩 다시 꽂았다. 손끝이 따끔했다.'}
  if(a!=='g')return;const i=+v;if(z.pg2[i]){z.psel=z.psel===i?-1:i;return}
  if(z.psel<0)return'먼저 옮길 압정을 고른다.';const[r0,c0]=PEGP[z.psel],[r1,c1]=PEGP[i],dr=r1-r0,dc=c1-c0;
  const okd=[[0,2],[0,-2],[2,0],[-2,0],[2,2],[-2,-2]].some(([a,b])=>a===dr&&b===dc);if(!okd)return'그 자리로는 넘어갈 수 없다.';
  const m=pegI(r0+dr/2,c0+dc/2);if(m<0||!z.pg2[m])return'사이에 넘을 압정이 없다.';
  z.pg2[z.psel]=0;z.pg2[m]=0;z.pg2[i]=1;z.psel=-1;const n=z.pg2.reduce((a,b)=>a+b,0);
  if(n===1){S.seen.pegDone=1;return NM('마지막 압정 하나만 남자 전단 뭉치가 통째로 미끄러져 떨어졌다. 맨 아래 깔려 있던 전단 한 장. 실종 아동 ⟦F⟧. 실종일 7월 9일. 수첩에 옮겨 적었다.')}
  const can=z.pg2.some((p,a2)=>p&&[[0,2],[0,-2],[2,0],[-2,0],[2,2],[-2,-2]].some(([a,b])=>{const[r,c]=PEGP[a2],t=pegI(r+a,c+b),mm=pegI(r+a/2,c+b/2);return t>=0&&mm>=0&&!z.pg2[t]&&z.pg2[mm]}));
  if(!can)return'더 옮길 압정이 없다. 남은 압정 '+n+'개.'}};
{const s0=OBJ.sboard;OBJ.sboard=()=>POL()&&S.seen.pegDone?NM('게시판. 전단 뭉치가 바닥에 흩어져 있다. 압정 하나만 꽂혀 있다. 그 아래 남은 전단 속 ⟦I⟧가 웃고 있다.'):s0()}
{const m0=OBJ.mapw;OBJ.mapw=()=>POL()&&S.seen.mapDone?'관내 지도. 조각이 다 맞았다. 늪 위에 연필로 그린 집, 그 아래 작은 X.':m0()}

// 경찰 수첩에 새 줄
{const d0=DOCS.journal.lines;DOCS.journal.lines=()=>{const l=d0();
 if(S.seen.mapDone)l.push({id:'jq5',a:'(내 글씨) 관내 지도. 늪 위에 연필로 그린 집. 집 아래, 땅속에 X.'});
 if(S.seen.pegDone)l.push({id:'jq6',a:'(내 글씨) 게시판 맨 아래 전단. ⟦F⟧. 7월 9일. 그 위로 해마다 전단이 덮였다.'});
 if(S.seen.jar)l.push({id:'jq7',a:'(내 글씨) 병 선반. 라벨마다 날짜가 다르다. 7월 9일 병은 비어 있다. 맨 앞 빈 병 라벨은 5월 17일.'});
 return l}}

/* ===== 저장고 날짜: 우리집 지하 ===== */
{const st=step;step=function(nx,ny){const m=M(),t=S.map==='u1'&&(m.trig||[]).find(t=>t.x===nx&&t.y===ny&&t.id==='cellar');st(nx,ny);
 if(t&&!S.dead&&(S.seen.cellar|0)%3===1){S.seen.jar=1;say('병마다 날짜를 적은 라벨이 붙어 있다. 날짜는 다 다르다. 맨 앞 병만 아직 비어 있고, 라벨에 5월 17일.')}}}

/* ===== 키워드 대화: 모은 단어를 내밀어 묻는다 ===== */
{const m0=OBJ.marks;OBJ.marks=()=>(S.seen.marks=1,m0())}
const KW=[
 {k:'toe',n:'토슈즈',c:()=>S.warned||(S.talks.nun|0)>=2,
  nun:'(셔틀이 멈춘다) 발이 기억하는 거예요. 머리는 다 잊어도. (다시 실을 감는다) 신발 얘기는 그만해요.',
  priest:'(웃는다) 자매님 거요? 예쁘죠. (오른발을 조금 뒤로 뺀다) 저는 그 소리가 들리면 마음이 놓여요. 어디 있는지 아니까.'},
 {k:'closed',n:'닫힌 방',c:()=>S.warned||S.docs.includes('house'),
  nun:'(셔틀 끝이 이쪽 손등을 향해 돈다) 그 방 얘기는 아이들도 안 해요.',nunRude:1,
  priest:'(웃는 얼굴 그대로) 거긴 아직 정리가 안 됐어요. 정리되면 보여 드릴게요. (이쪽 어깨에 손을 얹는다) 그때는 손님이 아니실 테니까.',priestHol:5},
 {k:'pill',n:'아침 약',c:()=>F('n18')||!!(S.scenes&&S.scenes.ankle),
  nun:'(입술을 깨문다) 먹었대요? 오빠가? (셔틀을 바구니에 던진다) 거짓말.',
  priest:'(주머니를 한 번 두드린다) 먹었어요. 자매님한텐 비밀이에요. (눈을 찡긋한다) 맛이 이상해서요.'},
 {k:'tree',n:'개나리 붕대',c:()=>F('tree'),
  nun:'오빠가 매일 아침 감아요. 나무가 자라니까. (창밖은 보지 않는다)',
  priest:'(정원 쪽을 본다) 꺾었던 가지예요.'},
 {k:'song',n:'오르골 노래',c:()=>!!(S.pz.done&&S.pz.done.disc),
  nun:'(콧노래 한 소절을 흘리다 멈춘다. 셔틀 끝으로 바구니 테를 톡, 톡, 길게 긋고, 톡, 다시 길게 긋는다)',
  priest:'아이들이 다 아는 노래예요. (웃는다) 누가 가르쳐 준 것도 아닌데.'},
 {k:'bag',n:'왕진 가방',c:()=>S.pullV>=0||!!(S.pz.done&&S.pz.done.bag),
  nun:'(손이 멈춘다) 그거 만지지 마요.',
  priest:'(웃는다) 별거 없어요. 소독약, 붕대, 단 거. 아이들은 쓴 약을 못 먹거든요.'},
 {k:'tower',n:'종탑',c:()=>S.steps>=35,
  nun:'아이들은 종잡을 수 없으니까. (셔틀 끝으로 창밖 정원을 한 번 짚었다가 거둔다) 손님도요.',
  priest:'저는 못 올라가요. (오른쪽 다리를 내려다본다) 계단이 많아서.'},
 {k:'room2',n:'2층 방',c:()=>S.docs.includes('house'),
  nun:'방은 얼마든지 있어요. (처음으로 이쪽을 똑바로 본다) 손님 것도요.',nunHol:3,
  priest:'아이들이 크면 거기서 지내요. 다 커서 나간 줄 알지만, 방은 그대로예요. 언제든 돌아올 수 있게.'},
 {k:'marks',n:'문틀 눈금',c:()=>F('marks'),
  nun:'(셔틀이 빨라진다) 이서, 민희, 선재… (손가락으로 셋까지 세다 멈춘다) 다 잘 컸어요.',
  priest:'아이들은 키 재는 걸 좋아해요. 저는 눈금 긋는 게 좋고요. 매번 조금씩 높아지니까요.'},
 {k:'prev',n:'⟦G⟧',c:()=>(POL()&&(S.docs.includes('journal')||F('pegDone')||S.docs.includes('oldcase')))||F('rubbed'),
  nun:'(셔틀이 실 사이에 걸린다) ⟦I⟧요? (한참 뒤에) 그 애는 문을 잘 셌어요.',
  priest:'(웃음이 아주 조금 늦게 따라온다) 좋은 아이였어요. 모자를 좋아했죠. 자기 것도 아닌 모자를.'},
 {k:'jar',n:'잼 병 날짜',c:()=>F('jar'),
  nun:'날짜는 오빠가 써요. 나는 못 쓰게 해요. (발끝으로 바닥을 한 번 톡 친다) 글씨가 예쁘대나.',
  priest:'아이가 처음 온 날, 다 같이 잼을 만들어요. (병을 세는 시늉을 한다) 하나씩, 하나씩.'},
 {k:'bell',n:'성당 종',c:()=>F('bell'),
  nun:'(셔틀이 멈춘다) 누가 쳤어요? (대답을 기다리지 않는다) …오빠 박자였는데.',
  priest:'(눈을 감았다 뜬다) 들었어요. 오랜만에 제대로 쳤더라고요. 누가 쳤는지는 안 물을게요.'},
 {k:'riddle',n:'수수께끼 책',c:()=>!!(S.pz.rb&&Object.keys(S.pz.rb).length),
  nun:'그 애가 그런 거 좋아해요? (실을 끊는다) …여기 책장에도 있어요. 답은 다 적혀 있지만.',
  priest:'(반가운 얼굴) 저도 좋아해요. 답을 알면 마음이 편하잖아요. 이 집엔 답이 다 있어요.'}];
const KWAGAIN={nun:'(아까 그 얘기라는 듯 고개만 한 번 젓는다)',priest:'(웃기만 한다)'};
const kwOpen=()=>KW.filter(w=>{try{return w.c()}catch(e){return false}});
function kwAsk(id){const L=kwOpen();sheet('talk',`<div class="who">무엇을 물을까</div><div class="kwl">${L.map(w=>`<button class="kwp" data-k="${w.k}">${esc(w.n)}</button>`).join('')}</div><button class="ch" id="kwx">그만둔다</button>`);
 $('talk').onclick=null;$('kwx').onclick=closeSheets;
 for(const b of $('talk').querySelectorAll('.kwp'))b.onclick=()=>{const w=KW.find(x=>x.k===b.dataset.k);S.kwA=S.kwA||{};const key=id+':'+w.k,again=!!S.kwA[key];S.kwA[key]=1;
  const t=again?KWAGAIN[id]:w[id];
  choices(NAMES[id],t,[['…',()=>{if(again)return;
   if(id==='nun'&&w.nunRude)return rude('수녀가 셔틀을 내려놓았다. 실 끝이 바닥에 끌렸다.',1);
   const h=id==='nun'?w.nunHol:w.priestHol;if(h){S.hol+=h;render();checkEject()}}]])}}
{const t0=talk;talk=function(id){t0(id);if((id!=='nun'&&id!=='priest')||S.route==='child'||S.esc||S.dead)return;
 const sh=$('talk');if(!sh.classList.contains('on')||!kwOpen().length)return;
 sh.insertAdjacentHTML('beforeend','<button class="kwq" id="kwq">이것에 대해 묻는다…</button>');$('kwq').onclick=e=>{e.stopPropagation();kwAsk(id)}}}
