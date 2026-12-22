/* ---- 68 난이도 손질 (1.6)
   1) 수수께끼 책: 고르기 대신 직접 적는다. 한 쪽에 세 번 틀리면 그 쪽이 찢겨 나간다(그 쪽 아이 글씨는 못 얻음)
   2) 오르골: 숨은 방 문을 바로 가리키지 않는다. 몇 번 울리는지만 알려 준다. 어느 쪽으로, 어떤 문을 세는지는 다른 단서에서
   3) 아이: 틀리면 수녀님이 다가와 손을 잡는다. 홀림이 오른다(같은 방문 안에서 틀릴수록 더) */

// 1) 수수께끼 책
RIDDLE[0]={q:'1그램 추 하나, 3그램 추 하나로 잴 수 있는 무게는 모두 몇 가지일까요? (추는 양쪽 접시에 다 올릴 수 있어요)',k:'n',a:4,u:'가지',lo:1,hi:9,
 n:'(아이 글씨) 사탕 쪽에도 추를 올려도 돼. 그러면 빼는 거야.'};
RIDDLE[1]={...RIDDLE[1],q:'디딤돌 다섯 개. 왼쪽 둘에 초록 개구리, 오른쪽 둘에 갈색 개구리. 개구리는 앞으로만, 한 칸 가거나 하나를 뛰어넘어요. 자리를 다 바꾸려면 적어도 몇 번?',k:'n',a:8,u:'번',lo:1,hi:20};
RIDDLE[2]={...RIDDLE[2],q:'엎어진 컵 다섯 개. 한 번에 꼭 세 개씩 뒤집어요. 다 세우려면 적어도 몇 번?',k:'n',a:3,u:'번',lo:1,hi:12};
RIDDLE[3]={...RIDDLE[3],q:'거울에 비친 시계가 4시 20분이에요. 진짜 시계는 몇 시 몇 분일까요?',k:'t',a:[7,40]};
PZ.shelf={ui:()=>{if(S.route==='child')return'';const z=PZD();z.rb=z.rb||{};z.rbw=z.rbw||{};const p=rbPage();if(p>=RIDDLE.length||z.rb[p])return'';const r=RIDDLE[p];
  if((z.rbw[p]|0)>=3)return'<p class="pzh">이 쪽은 찢겨 나갔다. 다음 쪽은 아직 붙어 있다.</p>';
  z.rv=z.rv||{};const v=z.rv[p]||(z.rv[p]=r.k==='t'?{h:12,m:0}:{n:r.lo});
  const left=3-(z.rbw[p]|0);
  return`<p class="pzr">${esc(r.q)}</p>`+(r.k==='t'?`<p class="pzn">${v.h}시 ${String(v.m).padStart(2,'0')}분</p><div class="pzrow">${btn('rh',-1,'시 −')}${btn('rh',1,'시 +')}${btn('rm',-10,'분 −10')}${btn('rm',10,'분 +10')}</div>`:stepper('rn',v.n,r.u))
   +`<p class="pzh">연필이 닳았다. 지우개 자국이 ${left===3?'아직 없다':left===2?'하나':'둘. 한 번 더 지우면 종이가 찢어질 것 같다'}.</p><div class="pzrow">${btn('rok',0,'답을 적는다','go')}</div>`},
 act:(a,v)=>{const z=PZD(),p=rbPage(),r=RIDDLE[p];if(!r||z.rb[p])return;z.rbw=z.rbw||{};if((z.rbw[p]|0)>=3)return;z.rv=z.rv||{};const c=z.rv[p]||(z.rv[p]=r.k==='t'?{h:12,m:0}:{n:r.lo});
  if(a==='rn'){c.n=Math.max(r.lo,Math.min(r.hi,c.n+ +v));return}
  if(a==='rh'){c.h=((c.h-1+ +v+12)%12)+1;return}
  if(a==='rm'){c.m=(c.m+ +v+60)%60;return}
  if(a!=='rok')return;
  const okk=r.k==='t'?(c.h===r.a[0]&&c.m===r.a[1]):c.n===r.a;
  if(okk){z.rb[p]=1;S.hol=Math.max(0,S.hol-4);give('riddle');return'답을 적었다. 쪽 귀퉁이에 아이 연필 글씨가 있다. 이 문제는 아이가 먼저 풀었다. 문서에 추가했다.'}
  z.rbw[p]=(z.rbw[p]|0)+1;S.hol=Math.min(100,S.hol+3);
  if(z.rbw[p]>=3)return'세 번째로 지우다가 종이가 찢어졌다. 아이 글씨가 있던 귀퉁이가 손에 남지 않았다. 방 안 어딘가에서 빵 냄새가 났다.';
  return'답을 적다가 지웠다. 아이 글씨가 틀렸다고 말하는 것 같았다. 빵 냄새가 조금 짙어졌다.'}};

// 2) 오르골: 몇 번 울리는지만
OBJ.ballet=()=>{S.seen.ballet=visit()+1;const n=revN();const head='발레리나가 올라간 작은 태엽 오르골. 태엽을 감았다. 발레리나가 돌 때마다 안에서 작은 종이 땡 울린다. 뚜껑 안쪽에 복도 그림. 문이 아홉 개, 문패 자리는 전부 비어 있다. ';
 if(n>=100)return head+'발레리나는 돌지 않고 벽 쪽을 보고 있다.';
 return head+'발레리나는 '+(KNUM2[n]||n)+' 바퀴 돌고 멈췄다. 팔 끝이 그림 밖을 가리킨다.'};
const KNUM2=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉','열','열한','열두','열세','열네','열다섯','열여섯','열일곱','열여덟','열아홉','스무'];

// 3) 아이가 틀렸을 때
{const s0=slip;slip=function(t){if(!CH())return s0(t);const v=visit(),k='wrongV'+v;S.seen[k]=(S.seen[k]|0)+1;const n=S.seen[k];
  KH(n>=3?8:n===2?6:4);
  const nun=n>=3?' 수녀님이 내 옆에 앉았다. 일어나지 않는다. "천천히 해. 여기서는 시간이 많아."':n===2?' 수녀님이 다가와 내 손을 감싸 쥐었다. 따뜻했다. 놓아 주지 않았다.':' 수녀님이 뒤에서 내 어깨를 한 번 쓰다듬었다.';
  return s0(t)+nun}}
// 아이 쪽 틀린 답 가운데 slip을 거치지 않던 것
{const r0=KP.reg.act;KP.reg.act=(a,v)=>{const z=PZD();if(a==='ok'&&!z.done.k2){const out=r0(a,v);return z.done.k2?out:slip(out)}return r0(a,v)}}
{const t0=KP.tags.act;KP.tags.act=(a,v)=>{const out=t0(a,v);return a==='ok'&&typeof out==='string'&&/내 이름이 아니다/.test(out)?slip(out):out}}

if(typeof __X!=='undefined')__X.hard={RIDDLE};
{const s0=OBJ.shelf;OBJ.shelf=()=>{if(S.route!=='child'){const z=PZD(),p=rbPage();if(p<RIDDLE.length&&!(z.rb&&z.rb[p])&&z.rbw&&(z.rbw[p]|0)>=3)return'수수께끼 책. 오늘 쪽은 찢겨 나갔다. 다음 쪽은 아직 붙어 있어서 넘어가지 않는다.'}return s0()}}
