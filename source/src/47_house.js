/* ---- 47 the house shows itself ----
   방문이 거듭될수록 집이 손님을 들인다. 2번째 방문: 식탁 자리 카드, 3번째: 수녀의 레이스 깃, 4번째: 레이스 창 그림자.
   그리고 신부·수녀가 곁에 있을 때 가끔 보이는 짧은 장면들 */
document.head.insertAdjacentHTML('beforeend',`<style>
#cpz .seat{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}
#cpz .seat button{min-height:44px;border-radius:10px;border:1.5px solid #cfb58c;background:#fffaf1;font:inherit;font-size:13px;color:#2e2420;text-align:left;padding:6px 10px}
#cpz .seat button b{display:block;font-size:11px;color:#8a7a6a;font-weight:500}
#cpz .seat .head{grid-column:1/span 2;text-align:center}
#cpz .seat .foot{grid-column:1/span 2;text-align:center}
#cpz .lace{display:flex;justify-content:center;gap:4px;margin:10px 0 4px}
#cpz .lace button{width:36px;height:44px;padding:0;border-radius:18px 18px 8px 8px;border:1.5px solid #cfc3ae;background:#fffdf8;font-size:19px;color:#6a5a4a}
#cpz .lace button.fix{background:#f1e9da;border-style:solid;color:#3a2e28}
#cpz .shadow{display:block;width:150px;height:150px;margin:6px auto}
#cpz .panes{display:flex;justify-content:center;gap:8px}
#cpz .panes button{width:66px;height:66px;padding:4px;border-radius:8px;border:1.5px solid #cfb58c;background:#fffaf1}
#cpz .panes svg{width:100%;height:100%;display:block}
</style>`);
const ADULT=()=>S&&S.route!=='child';
if(typeof __X!=='undefined')__X.eject=()=>checkEject();

/* 2번째 방문부터: 식탁 자리 카드. 다 놓고 나면 손님 자리에 이미 카드가 있다. 그 자리는 한 번, 튕겨 나갈 때 붙잡아 준다 */
const SEATL=['창을 등진 머리 자리','머리 오른편','오른편 끝','발치','왼편 끝','머리 왼편'],SEATN=['신부','수녀','이서','민희','선재','손님'],SEATA=[0,1,5,4,3,2];
{const u0=PZ.table.ui,a0=PZ.table.act;
 PZ.table.ui=()=>{const z=PZD();if(!ADULT()||!z.done.bell||visit()<1||z.done.seat||S.esc)return u0();z.seat=z.seat||[-1,-1,-1,-1,-1,-1];
  const sb=i=>`<button data-a="seat" data-v="${i}" class="${i===0?'head':i===3?'foot':''}"><b>${SEATL[i]}</b>${z.seat[i]<0?'·':SEATN[z.seat[i]]}</button>`;
  return`<p class="pzr">자리 카드 상자. 뚜껑 안쪽에 수녀 글씨.<br>신부님은 창을 등진 머리 자리.<br>수녀는 신부님 오른편. 언제나.<br>선재는 신부님과 마주 본다.<br>민희와 선재 사이에는 아무도 없다.<br>이서는 수녀 옆에 앉지 않는다.<br>손님 자리는 수녀 손이 닿는 곳.</p>
  <div class="seat">${sb(0)}${sb(5)}${sb(1)}${sb(4)}${sb(2)}${sb(3)}</div><p class="pzh">자리를 누를 때마다 카드가 바뀐다.</p><div class="pzrow">${btn('sok',0,'카드를 다 놓았다','go')}</div>`};
 PZ.table.act=(a,v)=>{const z=PZD();if(a==='seat'){const i=+v;let n=z.seat[i];do{n=n+1>5?-1:n+1}while(n>=0&&z.seat.includes(n));z.seat[i]=n;return}
  if(a==='sok'){if(z.seat.join()===SEATA.join()){z.done.seat=1;S.chair=1;S.hol+=6;render();checkEject();
    return'카드를 다 놓았다. 그런데 손님 자리에는 처음부터 카드가 한 장 놓여 있었다. 수녀 글씨로, 내 이름. 의자에는 방석이 생겼다.'}
   return'카드를 놓다 말고 손이 멈췄다. 상자 뚜껑의 글씨가 조금 더 진해진 것 같다.'}
  return a0(a,v)}}
{const t0=OBJ.table;OBJ.table=()=>S.chair&&!S.eject?'식탁. 손님 자리에 방석이 놓여 있다. 카드의 내 이름은 레이스 같은 글씨다.':t0()}
// 자리가 있으면, 두 번째로 튕겨 나갈 때 한 번은 붙잡힌다
{const c0=checkEject;checkEject=function(){if(S&&S.hol>=85&&S.eject>=1&&S.chair){S.chair=0;S.hol=45;S.eject=1;wake(true);
  setTimeout(()=>say('눈을 감자 그 집 식탁이 먼저 보였다. 손님 자리 방석이 아직 따뜻했다.'),30);return}return c0()}}

/* 3번째 방문부터: 수녀의 레이스 깃. 반쯤 뜬 깃의 남은 무늬를 채우면, 고리 매듭이 글자처럼 이어진다 */
const LACE=['○','∿','✿'],LACEF={0:0,2:2,6:1,7:0},LACEA=[0,1,2,1,1,2,1,0];
PZ.knit={ui:()=>{const z=PZD();if(!ADULT()||visit()<2||z.done.lace)return'';z.lc=z.lc||[0,-1,2,-1,-1,-1,1,0];
  return`<p class="pzr">반쯤 뜬 레이스 깃. 바구니 바닥에 수녀 글씨 쪽지.<br>깃은 반으로 접었을 때 꼭 맞아야 한다.<br>고리 옆에 고리를 두지 않는다.<br>꽃은 두 송이.</p>
  <div class="lace">${z.lc.map((m,i)=>LACEF[i]!=null?`<button class="fix" disabled aria-label="이미 뜬 무늬">${LACE[m]}</button>`:`<button data-a="lc" data-v="${i}" aria-label="빈 자리">${m<0?'':LACE[m]}</button>`).join('')}</div>
  <p class="pzh">○ 고리 · ∿ 사슬 · ✿ 꽃. 빈 자리를 누르면 무늬가 바뀐다.</p><div class="pzrow">${btn('lok',0,'마지막 매듭을 짓는다','go')}</div>`},
 act:(a,v)=>{const z=PZD();if(a==='lc'){const i=+v;z.lc[i]=z.lc[i]>=2?-1:z.lc[i]+1;return}
  if(a==='lok'){if(z.lc.join()===LACEA.join()){z.done.lace=1;S.seen.laceName=1;return('마지막 매듭을 짓자 깃이 손 안에서 저절로 펴졌다. 안쪽 고리 매듭이 글자처럼 이어진다. ⟦K⟧. 아직 이 집에 오지 않은 아이의 목둘레가 아니었다.')}
   S.hol+=2;return'매듭이 엇나갔다. 셔틀 끝이 손가락을 스쳤다. 피는 나지 않는데 실이 붉어졌다.'}}};
{const k0=OBJ.knit;OBJ.knit=()=>ADULT()&&S.pz&&S.pz.done&&S.pz.done.lace?'태팅 바구니. 다 뜬 레이스 깃이 맨 위에 개켜져 있다. 안쪽 매듭에 '+KN()+'.':k0()}

/* 4번째 방문부터: 레이스 창 그림자. 커튼 세 겹을 돌려 바닥 그림자를 꽃 한 송이로. 모자란 꽃잎 자리엔 닫힌 방 문손잡이 */
const PANE0=[3,2,0],PANEA=[0,1,2];   // each pane's petal: 0 north, 1 east, 2 south, 3 west
const petal=(d,c)=>`<g transform="rotate(${d*90} 50 50)"><path d="M50 48Q38 30 50 10Q62 30 50 48Z" fill="${c}"/></g>`;
PZ.window={ui:()=>{const z=PZD();if(!ADULT()||visit()<3||z.done.shadow)return'';z.pn=z.pn||PANE0.slice();
  const sh=`<svg class="shadow" viewBox="0 0 100 100" aria-label="바닥 그림자"><rect width="100" height="100" rx="6" fill="#e9dfcc"/>${z.pn.map(d=>petal(d,'#5c5248aa')).join('')}<circle cx="50" cy="50" r="5" fill="#5c5248"/><circle cx="16" cy="50" r="5.5" fill="none" stroke="#5c524866" stroke-dasharray="2 2"/></svg>`;
  return`<p class="pzr">레이스 커튼이 세 겹이다. 오후 볕이 커튼을 지나 바닥에 꽃잎 그림자를 떨어뜨린다. 겹마다 돌아간다.</p>${sh}<div class="panes">${z.pn.map((d,i)=>`<button data-a="pn" data-v="${i}" aria-label="${i+1}번째 커튼"><svg viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="#fbf6ec"/>${petal(d,'#b9ab95')}</svg></button>`).join('')}</div><p class="pzh">커튼을 누르면 한 칸씩 돌아간다.</p>`},
 act:(a,v)=>{if(a!=='pn')return;const z=PZD(),i=+v;z.pn[i]=(z.pn[i]+1)%4;
  if(z.pn.join()===PANEA.join()){z.done.shadow=1;S.hol=Math.max(0,S.hol-10);render();return'그림자가 한 송이 꽃이 되었다. 꽃잎 하나가 모자라다. 모자란 자리에, 복도 끝 닫힌 방 문손잡이의 그림자가 꼭 맞게 들어와 있다. 볕이 식었다. 머리가 조금 맑아졌다.'}}};
{const w0=OBJ.window;OBJ.window=()=>ADULT()&&S.pz&&S.pz.done&&S.pz.done.shadow?'레이스 커튼 너머는 아까와 같은 오후다. 바닥의 꽃 그림자에 꽃잎 하나가 빠져 있다.':w0()}

/* 신부·수녀가 곁에 있을 때, 그리고 아무도 없을 때 집이 보여 주는 짧은 장면. 같은 장면은 한 번만 */
const VIG={
 nun:[[0,'수녀가 계단 난간에 기대 실을 감는다. 발끝이 바닥에 닿아 있는데, 무게가 실려 있지 않다.'],
  [0,'수녀가 지나간 자리마다 레이스 실이 한 올씩 떨어져 있다. 주우려고 보면 없다.'],
  [0,'수녀가 창가에서 커튼 레이스의 구멍을 손끝으로 센다. 다 세고 나서 처음부터 다시 센다.'],
  [0,'콕, 콕. 수녀가 복도를 지나간다. 치맛자락 아래로 닳은 분홍 리본이 발목을 몇 바퀴 감고 있다.'],
  [50,'수녀의 셔틀이 실 사이를 빠져나갈 때마다, 어딘가에서 아이 하나가 웃는다.'],
  [50,'수녀가 고개도 돌리지 않고 말한다. "단추 하나 떨어지려고 해요." 내려다보니 정말 그렇다.'],
  [70,'수녀가 손등에 실을 감아 길이를 잰다. 내 손목 둘레와 같은 길이다.'],
  [70,'수녀가 웃었다. 얼굴은 금세 흐려지는데, 웃음소리만 오래 남는다.']],
 priest:[[0,'신부가 오른발을 끌며 지나간다. 마룻바닥에 긁힌 자국이 한 줄 생겼다가, 돌아보면 없다.'],
  [0,'신부가 아이 하나를 무릎에 앉히고 붕대를 감아 준다. 다친 데는 보이지 않는다.'],
  [0,'신부 주머니에서 알약 구르는 소리가 난다. 신부는 주머니를 손바닥으로 꾹 누른다.'],
  [0,'신부가 빵 바구니 천을 들추고 냄새를 맡는다. 눈을 감은 얼굴이 아주 행복해 보인다.'],
  [50,'신부가 내 어깨에 묻은 꽃가루를 털어 준다. 손에서 소독약 냄새가 난다. 싫지 않다.'],
  [50,'신부가 창밖 개나리를 보며 혼잣말을 한다. "올해는 꺾이지 말아라."'],
  [70,'신부가 웃으며 손을 내민다. 잡으면 안 될 것 같은데, 손이 먼저 따뜻하다.'],
  [70,'신부가 문틀 눈금 앞에서 연필을 깎는다. 깎인 연필 끝이 이쪽을 향해 있다.']],
 house:[[0,'어딘가에서 아이들이 숫자를 센다. 일곱에서 멈추고, 다시 하나부터.'],
  [0,'부엌에서 빵 굽는 냄새가 올라온다. 화덕 앞에는 아무도 없다.'],
  [0,'계단 아래 그늘에서 개구리 한 마리가 이쪽을 본다. 눈을 깜빡이지 않는다.'],
  [40,'벽지의 꽃무늬가 아까와 다르다. 한 송이가 늘었다.'],
  [40,'레이스 커튼이 바람 없이 부푼다. 커튼 뒤 창에 작은 손바닥 자국이 여럿.'],
  [60,'종탑 쪽에서 종이 울릴 뻔하다 멎는다. 집 전체가 숨을 참은 것 같았다.']]};
{const st=step;step=function(nx,ny){const before=$('msg').textContent;st(nx,ny);
 if(!S||S.dead||S.esc||S.route==='child'||(S.map!=='u1'&&S.map!=='u2'))return;if($('msg').textContent!==before)return;
 S.vig=S.vig||{};const gap=S.steps-(S.vigAt|0);if(gap<6)return;
 const near=npcs().map(n=>({n,d:Math.abs(n.x-S.x)+Math.abs(n.y-S.y)})).filter(o=>o.d<=3&&VIG[o.n.id]).sort((a,b)=>a.d-b.d)[0];
 const who=near?near.n.id:gap>=16?'house':null;if(!who)return;
 const k=VIG[who].findIndex((v,i)=>S.hol>=v[0]&&!S.vig[who+i]);if(k<0)return;S.vig[who+k]=1;S.vigAt=S.steps;say(VIG[who][k][1])}}
