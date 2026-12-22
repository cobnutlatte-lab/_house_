/* ---- 66 문태석의 마 걸음 쪽지 (경찰, 우리집 손님 침실 매트리스 밑, 2번째 방문부터)
   5×5 모눈에 한 칸 한 글자. 「마가 모든 칸을 한 번씩. 1부터.」 1·7·13·19번만 적혀 있다(이 넷으로 길이 하나로 정해진다).
   마가 밟은 순서대로 읽으면: 이층에서 왼쪽으로만 걸으며 이름 없는 문을 세면 그 방 나온다. (숫자는 계단참 연필 자국에)
   틀려도 시간은 흐르지 않는다. 수녀가 가까우면(아침 기도·저녁 기도 무렵 거실) 쪽지를 도로 넣고 물러난다. 놓은 칸은 남는다. */
const KT_PATH=[[0,0],[2,1],[4,2],[3,0],[1,1],[0,3],[2,2],[3,4],[1,3],[0,1],[2,0],[4,1],[3,3],[1,4],[0,2],[1,0],[3,1],[4,3],[2,4],[1,2],[0,4],[2,3],[4,4],[3,2],[4,0]];
const KT_TEXT=[...'이층에서왼쪽으로만걸으며이름없는문을세면그방나온다'];
const KT_CLUE=new Set([0,6,12,18]);
const KT_CELL=(()=>{const g={};KT_PATH.forEach(([x,y],i)=>{g[x+','+y]=i});return g})();
MAPS.u1.objs.push({id:'kslip',x:11,y:18,n:'매트리스 밑'});
const ktOn=()=>POL()&&visit()>=1;
OBJ.kslip=()=>!POL()?'손님 침대. 매트리스가 한쪽으로 조금 들려 있다.':visit()<1?'손님 침대. 매트리스가 한쪽으로 조금 들려 있다. 아직은 손대지 않는 게 좋겠다.':S.seen.knightP?'매트리스 밑의 모눈 쪽지. 문태석 글씨. 다 읽었다.':'매트리스 밑에 모눈종이 한 장이 끼워져 있다. 문태석 글씨다. 칸마다 글자가 하나씩. 구석에 「마가 모든 칸을 한 번씩. 1부터.」';
function ktNear(){const n=npcs().find(n=>n.id==='nun');return n&&Math.abs(n.x-S.x)+Math.abs(n.y-S.y)<=6}
PZ.kslip={ui:()=>{if(!ktOn())return'';const z=PZD(),p=z.kt=z.kt||[];const last=p[p.length-1],done=!!S.seen.knightP;
 const can=(x,y)=>{if(done||p.some(q=>q[0]===x&&q[1]===y))return false;if(!last)return KT_CELL[x+','+y]===0;const dx=Math.abs(x-last[0]),dy=Math.abs(y-last[1]);if(!(dx*dy===2))return false;
  const i=KT_CELL[x+','+y];return!(KT_CLUE.has(i)&&i!==p.length)};
 let h='<div class="kt" style="display:grid;grid-template-columns:repeat(5,1fr);gap:3px;background:#d8d2c2;padding:3px;border-radius:4px">';
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){const i=KT_CELL[x+','+y],k=p.findIndex(q=>q[0]===x&&q[1]===y),cl=KT_CLUE.has(i),ok=can(x,y),cur=last&&last[0]===x&&last[1]===y;
  h+=`<button data-a="kt" data-v="${x},${y}" style="position:relative;aspect-ratio:1;border:1px solid ${cur?'#1f2f52':'#c4bba6'};border-radius:3px;background:${k>=0?'#e6dcc2':'#fbf8f0'};font:24px/1 'Nanum Pen Script',cursive;color:#1f2f52;padding:0;" aria-label="${KT_TEXT[i]}${k>=0?' '+(k+1)+'번':''}">${KT_TEXT[i]}${cl?`<i style="position:absolute;left:3px;top:2px;font:11px 'Nanum Pen Script';color:#7a1f25;font-style:normal">${i+1}</i>`:''}${k>=0&&!cl?`<i style="position:absolute;right:3px;bottom:2px;font:10px system-ui;color:#6b5a48;font-style:normal">${k+1}</i>`:''}</button>`}
 h+='</div>';
 return`<p class="pzr">${done?'마가 밟은 순서대로 읽힌다. 옮겨 적었다.':'문태석 글씨. 「마가 모든 칸을 한 번씩. 1부터.」 장기의 마처럼, 한 칸 곧게 가고 한 칸 비스듬히.'}</p>${h}<p class="pzh">${done?esc(KT_TEXT.join('')):'놓은 칸 '+p.length+' / 25'}</p><div class="pzrow">${done?'':btn('ktu',0,'한 칸 무른다')+btn('ktr',0,'처음부터')}</div>`},
 act:(a,v)=>{if(!ktOn())return;const z=PZD(),p=z.kt=z.kt||[];if(S.seen.knightP)return;
  if(ktNear()){setTimeout(()=>{try{closeCard()}catch(e){}},0);return'콕콕. 복도 쪽에서 발끝 소리가 가까워진다. 쪽지를 매트리스 밑에 도로 밀어 넣었다.'}
  if(a==='ktu'){p.pop();return}if(a==='ktr'){z.kt=[];return}
  if(a!=='kt')return;const[x,y]=String(v).split(',').map(Number),i=KT_CELL[x+','+y],last=p[p.length-1];
  if(p.some(q=>q[0]===x&&q[1]===y))return'이미 밟은 칸이다.';
  if(!last){if(i!==0)return'1이 적힌 칸에서 시작한다.';p.push([x,y]);return}
  const dx=Math.abs(x-last[0]),dy=Math.abs(y-last[1]);if(dx*dy!==2)return'마는 그렇게 가지 못한다.';
  if(KT_CLUE.has(i)&&i!==p.length)return`그 칸에는 ${i+1}이 적혀 있다.`;
  p.push([x,y]);if(p.length<25)return;
  const right=p.every(([x,y],k)=>KT_CELL[x+','+y]===k);if(!right){return'칸은 다 밟았는데 글자가 이어지지 않는다. 어딘가 다른 길이다.'}
  S.seen.knightP=1;return'마지막 칸을 밟자 글자가 순서대로 읽혔다. 이층에서 왼쪽으로만 걸으며 이름 없는 문을 세면 그 방 나온다. 일지 뒤에 옮겨 적었다.'}};
{const d0=DOCS.journal.lines;DOCS.journal.lines=()=>{const l=d0();return S&&S.seen.knightP?l.concat([{id:'jkt',a:'(내 글씨, 우리집 손님 침대 밑 쪽지에서 옮김) 이층에서 왼쪽으로만 걸으며 이름 없는 문을 세면 그 방 나온다. 몇 개인지는 계단참에.'}]):l}}
if(typeof __X!=='undefined')__X.kt={KT_PATH,KT_TEXT};
// 쪽지가 없는 루트·방문에서는 침대 아래 칸이 그냥 바닥이다(그 자리에서 침대에 누울 수 있게)
{const o0=objAt;objAt=function(m,x,y){const o=o0(m,x,y);if(o&&o.id==='kslip'&&!(POL()&&visit()>=1&&!S.seen.knightP))return null;return o}}
