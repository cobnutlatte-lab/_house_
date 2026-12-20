/* ---- endings without the box outro: a picture, a paper/cloth transition drawn on one 2D canvas, a last picture,
   then the usual ending text. Canvas 2D only (no WebGL). Pictures are packed in img/end/*.webp sheets. Tap: skip to
   the last picture; tap again: go on. ---- */
const EFX_DIR='img/end/';
const EFX_MAP={"s_caught":["e0.webp",0,0,1200,900],"r_frames":["e0.webp",1200,0,1200,900],"s_tower":["e0.webp",0,900,1200,900],"g_tower":["e0.webp",1200,900,1200,900],"s_hall":["e1.webp",0,0,1200,900],"s_door":["e1.webp",1200,0,1200,900],"h_dn0":["e1.webp",0,900,1200,900],"k_table":["e1.webp",1200,900,1200,900],"g_bench":["e2.webp",0,0,1200,900],"g_wide":["e2.webp",1200,0,1200,900],"h_photo":["e2.webp",0,900,1200,900],"r_back":["e2.webp",1200,900,1200,900],"h_home":["e3.webp",0,0,1200,900],"r_last":["e3.webp",1200,0,1200,900],"h_ceiling":["e3.webp",0,900,1200,900],"g_win":["e3.webp",1200,900,1200,900],"g_win2":["e4.webp",0,0,1200,900],"g_priest":["e4.webp",1200,0,1200,900],"r_closedr":["e4.webp",0,900,1200,900],"h_dn1":["e4.webp",1200,900,1200,900],"h_dn2":["e5.webp",0,0,1200,900],"gauze":["fx.webp",0,0,1500,150],"sc_a":["fx.webp",0,154,400,560],"sc_b":["fx.webp",0,718,400,560]};
const EFX_PT={"sTowerG":[458,88],"towerF":[600,175],"priestG":[435,208],"modelC":[813,728],"benchD":[592,410],"wideD":[755,382],"bulb":[1150,200],"dnWin":[[731,311,788,386],[629,508,683,582],[524,311,576,380],[729,512,785,587],[430,311,481,378],[630,311,685,381]],"dnPeep":[604,448]};
const EFX_CUT=[[870,899],[862,891],[862,885],[858,880],[852,880],[841,890],[822,898],[815,896],[806,896],[792,883],[792,873],[800,861],[800,852],[804,846],[802,815],[804,809],[802,800],[804,797],[800,791],[800,752],[802,748],[800,746],[798,726],[800,697],[798,696],[800,693],[800,680],[796,663],[800,654],[789,634],[774,652],[769,654],[762,654],[758,648],[755,648],[750,643],[746,619],[738,602],[738,596],[746,590],[744,565],[746,554],[744,536],[748,515],[736,501],[734,491],[742,480],[744,471],[748,466],[750,459],[746,454],[754,441],[752,430],[752,423],[756,421],[758,406],[756,400],[760,392],[758,387],[762,381],[752,366],[756,361],[756,355],[765,344],[778,336],[793,334],[796,335],[799,342],[838,300],[822,287],[810,264],[806,252],[806,231],[810,221],[816,219],[814,209],[835,188],[859,176],[879,182],[885,180],[895,192],[906,194],[916,219],[914,222],[922,227],[924,250],[918,267],[910,282],[894,295],[892,301],[898,308],[904,310],[908,316],[918,309],[924,300],[933,294],[940,292],[951,296],[957,294],[963,300],[967,298],[978,311],[984,324],[982,329],[984,331],[986,336],[982,341],[982,351],[974,360],[972,367],[982,374],[996,393],[996,399],[1000,401],[1006,416],[1010,430],[1010,438],[1014,440],[1010,454],[1014,459],[1014,475],[1018,494],[1016,503],[1024,508],[1026,515],[1024,527],[1012,540],[1010,553],[1007,556],[994,554],[988,565],[986,573],[988,587],[982,597],[982,607],[978,616],[966,628],[952,628],[946,636],[934,645],[932,664],[934,681],[934,686],[930,688],[934,705],[930,716],[932,728],[928,733],[930,741],[928,752],[930,757],[930,781],[928,782],[930,827],[928,837],[930,852],[928,867],[918,885],[902,899]];
const EFX_KEY={'p:따라잡힘':'caught','p:종탑':'towerP','p:무례':'lace','p:잘못은 고칠 수 있어':'bandP','p:빈손':'dome','p:아이 방 완성':'pull',
 'c:귀가':'home','c:2층 방':'lid','c:발견됨':'found','c:종탑':'towerC','c:잘못은 고칠 수 있어':'bandC'};
const EFX_SHEETS={};
function efxSheet(s){if(!EFX_SHEETS[s])EFX_SHEETS[s]=new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('그림을 불러오지 못했다: '+s));im.src=(typeof EFX_DATA!=='undefined'&&EFX_DATA[s])||EFX_DIR+s});return EFX_SHEETS[s]}
function efxLoad(names){const ss=[...new Set(names.map(n=>EFX_MAP[n][0]))];return Promise.all(ss.map(efxSheet)).then(ims=>{const by={};ss.forEach((s,i)=>by[s]=ims[i]);return by})}
const efxE={io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t,cl:t=>Math.max(0,Math.min(1,t))};
function efxSeg(t,a,b){return efxE.cl((t-a)/(b-a))}
function efxRng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function efxCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}

/* the pieces every sequence draws with */
function efxKit(sheets){
 const pic=(ctx,n,x=0,y=0,w=1200,h=900,a=1)=>{const m=EFX_MAP[n];if(a<=0)return;const ga=ctx.globalAlpha;ctx.globalAlpha=ga*a;ctx.drawImage(sheets[m[0]],m[1],m[2],m[3],m[4],x,y,w,h);ctx.globalAlpha=ga};
 const zoom=(ctx,n,cx,cy,z,a=1)=>pic(ctx,n,cx-cx*z,cy-cy*z,1200*z,900*z,a);   // scale about (cx,cy)
 const veil=(ctx,col,a)=>{if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(0,0,1200,900);ctx.restore()};
 const glint=(ctx,x,y,s,a)=>{if(a<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;
  const g=ctx.createRadialGradient(x,y,0,x,y,s*1.4);g.addColorStop(0,'rgba(255,246,220,1)');g.addColorStop(.25,'rgba(255,226,170,.55)');g.addColorStop(1,'rgba(255,210,150,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s*1.4,0,7);ctx.fill();ctx.fillStyle='rgba(255,250,235,.95)';
  for(const r of[0,Math.PI/2]){ctx.save();ctx.translate(x,y);ctx.rotate(r+.12);ctx.beginPath();ctx.moveTo(-s*2.6,0);ctx.quadraticCurveTo(0,-s*.09,s*2.6,0);ctx.quadraticCurveTo(0,s*.09,-s*2.6,0);ctx.fill();ctx.restore()}
  ctx.restore()};
 return{pic,zoom,veil,glint};
}

/* 따라잡힘: scissors go round the gray silhouette, the cut piece lifts off, the hole shows the corridor wall */
function efxCaught(K,fx){
 const P=EFX_CUT;let L=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const TL=L[L.length-1];
 const path=ctx=>{ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()};
 let piece=null,bb=null;
 const at=d=>{let i=1;while(i<L.length-1&&L[i]<d)i++;const a=P[(i-1)%P.length],b=P[i%P.length],k=(d-L[i-1])/Math.max(1e-6,L[i]-L[i-1]);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.atan2(b[1]-a[1],b[0]-a[0])]};
 // the same old rusted scissors as the bandage ending: two halves turning about the screw, blade tips at the cut
 const SA=EFX_MAP.sc_a,SB=EFX_MAP.sc_b,SC=.56;
 function scissors(ctx,x,y,ang,open){ctx.save();ctx.translate(x,y);ctx.rotate(ang+Math.PI/2);ctx.translate(0,96);
  ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=10;ctx.shadowOffsetX=6;ctx.shadowOffsetY=9;
  for(const[m,a]of[[SB,open],[SA,-open]]){ctx.save();ctx.rotate(a);ctx.drawImage(fx[m[0]],m[1],m[2],m[3],m[4],-200*SC,-310*SC,m[3]*SC,m[4]*SC);ctx.restore()}
  ctx.restore()}
 return{dur:10.4,skip:7.9,draw(ctx,t){
  if(!piece){piece=efxCanvas(1200,900);const c=piece.getContext('2d');path(c);c.clip();K.pic(c,'s_caught');
   let x0=1e9,y0=1e9,x1=0,y1=0;P.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});bb=[(x0+x1)/2,(y0+y1)/2]}
  const cutP=efxSeg(t,1,4.5),lift=efxSeg(t,4.6,5.3),fly=efxSeg(t,5.3,6.4),fin=efxSeg(t,6.4,7.9);
  K.pic(ctx,'s_caught');
  if(lift>0){ctx.save();path(ctx);ctx.clip();ctx.fillStyle='#0d0c0c';ctx.fillRect(0,0,1200,900);K.pic(ctx,'r_frames',0,0,1200,900,.15+.85*efxE.io(fly));
   ctx.lineWidth=5;ctx.strokeStyle='rgba(0,0,0,.6)';path(ctx);ctx.stroke();ctx.restore();
   ctx.save();path(ctx);ctx.lineWidth=2.4;ctx.strokeStyle='rgba(246,242,232,.95)';ctx.stroke();ctx.restore()}   // the torn paper core round the hole
  if(cutP>0&&lift<=0){const d=TL*efxE.io(cutP);ctx.save();ctx.lineCap='round';
   ctx.beginPath();let k=0;ctx.moveTo(P[0][0],P[0][1]);while(k<L.length-1&&L[k+1]<=d){k++;const p=P[k%P.length];ctx.lineTo(p[0],p[1])}const tip=at(d);ctx.lineTo(tip[0],tip[1]);
   ctx.strokeStyle='rgba(10,8,8,.85)';ctx.lineWidth=3.2;ctx.stroke();ctx.strokeStyle='rgba(248,244,236,.9)';ctx.lineWidth=1.2;ctx.translate(-1,-1);ctx.stroke();ctx.restore();
   scissors(ctx,tip[0],tip[1],tip[2],.05+.14*Math.abs(Math.sin(t*9)))}
  if(lift>0&&fly<1){const e=efxE.out(lift),f=efxE.in(fly);ctx.save();
   ctx.translate(bb[0]+f*520,bb[1]-e*16-f*980);ctx.rotate(-f*.5+e*.03);ctx.scale(1+e*.04,1+e*.04);ctx.translate(-bb[0],-bb[1]);
   ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=10+e*26;ctx.shadowOffsetX=6+e*12;ctx.shadowOffsetY=8+e*22;ctx.drawImage(piece,0,0);ctx.restore()}
  K.pic(ctx,'r_frames',0,0,1200,900,efxE.io(fin))}}
}

/* 종탑: the tower top glints, a round hole is punched there and opens onto the tower; it closes again to black */
function efxTower(K,scene,G){
 const F=EFX_PT.towerF,R=1150;
 const ring=(ctx,x,y,r)=>{ctx.save();ctx.strokeStyle='rgba(247,243,234,.95)';ctx.lineWidth=3.4;ctx.beginPath();
  for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,j=r+Math.sin(a*13)*1.6+Math.sin(a*29+1)*1.1;ctx.lineTo(x+Math.cos(a)*j,y+Math.sin(a)*j)}ctx.stroke();ctx.restore()};
 return{dur:9.6,skip:7.0,draw(ctx,t){
  const open=efxSeg(t,2.3,4.6),close=efxSeg(t,7.0,9.0);
  if(open<1){K.pic(ctx,scene);const tw=Math.exp(-Math.pow((t-1.25)/.32,2))+.35*Math.exp(-Math.pow((t-.45)/.16,2));K.glint(ctx,G[0],G[1],16+18*tw,tw)}
  if(open>0){const r=R*efxE.io(open)+4;ctx.save();ctx.beginPath();ctx.arc(G[0],G[1],r,0,7);ctx.clip();
   const z=1+.25*(1-efxE.out(open));K.zoom(ctx,'g_tower',F[0],F[1],z);ctx.restore();
   if(open<1){ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=14;ring(ctx,G[0],G[1],r);ctx.restore()}}
  if(t>4.6){const tw=.6+.4*Math.sin(t*5.3)*Math.sin(t*2.1);K.glint(ctx,F[0],F[1],12+8*tw,.55*tw)}
  if(close>0){const r=Math.max(0,R*(1-efxE.io(close)));ctx.save();ctx.beginPath();ctx.rect(0,0,1200,900);ctx.moveTo(F[0]+r,F[1]);ctx.arc(F[0],F[1],r,0,Math.PI*2,true);ctx.fillStyle='#000';ctx.fill('evenodd');ctx.restore();
   if(r>2)ring(ctx,F[0],F[1],r)}}}
}

/* 무례: tatting lace grows in from the edges until the hall is gone; one doily is left on a white page */
function efxLace(K){
 const cord=c=>{const w=c.lineWidth;c.save();c.strokeStyle='#b9a78a';c.lineWidth=w*1.9;c.stroke();c.shadowColor='transparent';c.strokeStyle='#f8f2e5';c.lineWidth=w*1.25;c.stroke();c.setLineDash([w*.45,w*.75]);c.strokeStyle='rgba(140,118,90,.5)';c.lineWidth=w*1.05;c.stroke();c.restore()};
 const motif=efxCanvas(260,260),big=efxCanvas(820,820),cloth=efxCanvas(600,450);
 function ringP(c,x,y,rx,ry,ang,picots,lw){c.save();c.translate(x,y);c.rotate(ang);c.lineWidth=lw;c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);cord(c);
  for(let i=0;i<picots;i++){const a=-Math.PI*.8+i/(picots-1)*Math.PI*1.6,px=Math.cos(a)*rx,py=Math.sin(a)*ry,nx=Math.cos(a)*(rx+lw*2.2),ny=Math.sin(a)*(ry+lw*2.2);
   c.beginPath();c.arc(nx,ny,lw*1.05,0,7);cord(c)}c.restore()}
 /* a tatted doily: each round of rings sits on the chains of the round before; every chain starts and ends on a ring tip */
 function chainP(c,x0,y0,x1,y1,cx,cy,picots,lw){c.lineWidth=lw;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);cord(c);
  for(let i=1;i<=picots;i++){const t=i/(picots+1),u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1,dx=2*u*(cx-x0)+2*t*(x1-cx),dy=2*u*(cy-y0)+2*t*(y1-cy),L=Math.hypot(dx,dy)||1,
   nx=-dy/L,ny=dx/L,sg=(nx*(px-x0*0-CX)+ny*(py-CY))>0?1:-1;c.beginPath();c.arc(px+nx*sg*lw*1.6,py+ny*sg*lw*1.6,lw*1.05,0,7);cord(c)}}
 let CX=0,CY=0;
 function doily(c,cx,cy,s,rounds){c.lineCap='round';CX=cx;CY=cy;
  const P=(r,a)=>[cx+Math.cos(a)*r*s,cy+Math.sin(a)*r*s];
  c.lineWidth=2.2*s;c.beginPath();c.arc(cx,cy,10*s,0,7);cord(c);
  // round 1: six rings standing on the centre ring (inner end r=11, tip r=41); chains join tip to tip, bowing out to r~53
  const R1=6;for(let i=0;i<R1;i++){const a=i/R1*Math.PI*2;ringP(c,...P(26,a),15*s,8*s,a,5,1.8*s)}
  const m1=[];for(let i=0;i<R1;i++){const a=i/R1*Math.PI*2,b=(i+1)/R1*Math.PI*2,m=(a+b)/2;const p0=P(41.5,a),p1=P(41.5,b),q=P(70,m);chainP(c,...p0,...p1,...q,3,1.7*s);m1.push(m)}
  if(rounds<2)return;
  // round 2: a ring on every chain middle (r 55..89) and a long ring on every round-1 tip (r 43..89); chains tip to tip again
  const R2=[];for(let i=0;i<R1;i++){const a=i/R1*Math.PI*2;R2.push([a,66,23]);R2.push([m1[i],72,17])}
  R2.forEach(([a,rc,rx])=>ringP(c,...P(rc,a),rx*s,(rx>20?9:8)*s,a,rx>20?8:6,1.7*s));
  R2.sort((p,q)=>p[0]-q[0]);const m2=[];
  for(let i=0;i<R2.length;i++){const a=R2[i][0],b=i+1<R2.length?R2[i+1][0]:R2[0][0]+Math.PI*2,m=(a+b)/2;chainP(c,...P(89.5,a),...P(89.5,b),...P(118,m),2,1.5*s);m2.push(m)}
  if(rounds<3)return;
  // round 3: small rings on the round-2 chain middles and on the round-2 tips; a picot edge of chains outside
  const R3=[];R2.forEach(([a])=>R3.push([a,112,22]));m2.forEach(m=>R3.push([m,119,14]));
  R3.forEach(([a,rc,rx])=>ringP(c,...P(rc,a),rx*s,(rx>20?8:7)*s,a,rx>20?7:5,1.5*s));
  R3.sort((p,q)=>p[0]-q[0]);
  for(let i=0;i<R3.length;i++){const a=R3[i][0],b=i+1<R3.length?R3[i+1][0]:R3[0][0]+Math.PI*2,m=(a+b)/2;chainP(c,...P(133.5,a),...P(133.5,b),...P(152,m),3,1.3*s)}}
 {const c=motif.getContext('2d');c.shadowColor='rgba(40,30,25,.45)';c.shadowBlur=3;c.shadowOffsetX=1.5;c.shadowOffsetY=2;doily(c,130,130,1.08,2)}
 {const c=big.getContext('2d');c.shadowColor='rgba(80,64,52,.35)';c.shadowBlur=4;c.shadowOffsetX=2;c.shadowOffsetY=3;doily(c,410,410,2.55,3)}
 {const c=cloth.getContext('2d'),r=efxRng(3);const g=c.createRadialGradient(300,225,40,300,225,420);g.addColorStop(0,'#6a4744');g.addColorStop(1,'#3a2624');c.fillStyle=g;c.fillRect(0,0,600,450);
  for(let y=0;y<450;y+=2){c.fillStyle=`rgba(0,0,0,${.05+r()*.05})`;c.fillRect(0,y,600,1)}for(let x=0;x<600;x+=2){c.fillStyle=`rgba(255,230,220,${.02+r()*.03})`;c.fillRect(x,0,1,450)}
  for(let i=0;i<900;i++){c.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?220:0},200,${.03+r()*.04})`;c.fillRect(r()*600,r()*450,1+r()*2,1)}}
 const M=[],rnd=efxRng(9);for(let y=-40;y<980;y+=150)for(let x=-60+((y/150)%2?75:0);x<1300;x+=150){const d=Math.min(x,1200-x,y,900-y);M.push([x+rnd()*24-12,y+rnd()*24-12,rnd()*6.3,Math.max(0,d)])}
 const dm=Math.max(...M.map(m=>m[3]));
 return{dur:9.4,skip:6.0,draw(ctx,t){
  const grow=efxSeg(t,.8,4.6),page=efxSeg(t,4.4,5.8);
  K.pic(ctx,'s_hall');K.veil(ctx,'#000',.25*grow);
  {const a=efxE.io(page);if(a>0){ctx.save();ctx.globalAlpha=a;ctx.drawImage(cloth,0,0,1200,900);ctx.restore()}}
  for(const m of M){const k=efxE.out(efxE.cl((grow*1.25-m[3]/dm)*3));if(k<=0)continue;const a=1-efxE.io(page);if(a<=0)continue;
   ctx.save();ctx.globalAlpha=a;ctx.translate(m[0],m[1]);ctx.rotate(m[2]+(1-k)*.8);ctx.scale(k*1.18,k*1.18);ctx.drawImage(motif,-130,-130);ctx.restore()}
  if(page>0){const k=efxE.out(page);ctx.save();ctx.globalAlpha=k;ctx.translate(600,450);ctx.rotate((1-k)*.4);const s=.55+.45*k;ctx.scale(s,s);ctx.drawImage(big,-410,-410);ctx.restore()}}}
}

/* 잘못은 고칠 수 있어: gauze is wound round and round over the picture, and the more it is wound, the more the picture under it crumples */
function efxBand(K,scene,fx){
 const g=EFX_MAP.gauze,rnd=efxRng(21),S=[];
 for(let i=0;i<9;i++){const ang=(-28+rnd()*56)*Math.PI/180+(i%3===2?Math.PI/2*.9:0);const off=(i-4)*84+rnd()*40;S.push([ang,off,rnd()<.5?1:-1,.88+rnd()*.3])}
 const strip=(ctx,s,k)=>{const[ang,off,dir,wd]=s;ctx.save();ctx.translate(600,450);ctx.rotate(ang);ctx.translate(0,off);const len=1500*k;
  ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=8;ctx.shadowOffsetY=4;
  const x0=dir>0?-750:750-len;ctx.drawImage(fx[g[0]],g[1]+(dir>0?0:g[3]*(1-k)),g[2],g[3]*k,g[4],x0,-g[4]*wd/2,len,g[4]*wd);ctx.restore()};
 // crumple: the sheet's height is a sum of folds along random crease lines (tent ridges and valleys), so the facets meet in long
 // straight creases the way crushed paper does; each wound strip adds to it, the sheet draws in, and a light from the upper left shades it
 const NX=24,NY=18,cr=efxRng(5),F=[];
 for(let i=0;i<22;i++){const th=cr()*Math.PI,nx=Math.cos(th),ny=Math.sin(th),d=(cr()-.5)*900;F.push([nx,ny,d,(cr()<.5?-1:1)*(.08+cr()*.15),i/22])}
 const hgt=(x,y,c)=>{let h=0;for(const[nx,ny,d,a,o]of F){const w=Math.max(0,Math.min(1,(c-o*.7)/.3));if(w>0)h+=a*w*Math.abs((x-600)*nx+(y-450)*ny-d)}return h};
 const V=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const ex=i===0||i===NX,ey=j===0||j===NY;
  V.push([i/NX*1200+(ex?0:(cr()-.5)*30),j/NY*900+(ey?0:(cr()-.5)*26),cr()])}
 const T=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;
  if(cr()<.5){T.push([a,b,d],[a,d,c])}else{T.push([a,b,c],[b,d,c])}}
 const ring=[];for(let i=0;i<=NX;i++)ring.push(i);for(let j=1;j<=NY;j++)ring.push(j*(NX+1)+NX);for(let i=NX-1;i>=0;i--)ring.push(NY*(NX+1)+i);for(let j=NY-1;j>0;j--)ring.push(j*(NX+1));
 const LX=-.45,LY=-.55,LZ=.7,LN=Math.hypot(LX,LY,LZ),flat=LZ/LN;
 const page=efxCanvas(1200,900),pc=page.getContext('2d');
 // per-pixel light: the slope of the fold field is a sum of +-a*n per crease, so every facet edge is a crease line, not a mesh edge
 const SW=400,SH=300,shD=efxCanvas(SW,SH),shL=efxCanvas(SW,SH),dX=shD.getContext('2d'),lX=shL.getContext('2d'),iD=dX.createImageData(SW,SH),iL=lX.createImageData(SW,SH);
 const shade=(c,amp)=>{const W=F.map(([nx,ny,d,a,o])=>a*Math.max(0,Math.min(1,(c-o*.7)/.3))*amp),D=iD.data,Lb=iL.data;let n=0;
  for(let j=0;j<SH;j++){const y=(j+.5)*900/SH-450;for(let i=0;i<SW;i++,n+=4){const x=(i+.5)*1200/SW-600;let hx=0,hy=0;
   for(let f=0;f<F.length;f++){const w=W[f];if(!w)continue;const q=F[f],s=x*q[0]+y*q[1]-q[2];const g=s>0?w:-w;hx+=g*q[0];hy+=g*q[1]}
   const l=Math.hypot(hx,hy,1),s=(-hx*LX-hy*LY+LZ)/l/LN-flat;
   if(s<0){D[n]=62;D[n+1]=48;D[n+2]=38;D[n+3]=Math.min(148,-s*2.2*255);Lb[n+3]=0}else{Lb[n]=255;Lb[n+1]=248;Lb[n+2]=232;Lb[n+3]=Math.min(153,s*2.4*255);D[n+3]=0}}}
  dX.putImageData(iD,0,0);lX.putImageData(iL,0,0);
  pc.save();pc.imageSmoothingEnabled=true;pc.imageSmoothingQuality='high';pc.globalCompositeOperation='multiply';pc.drawImage(shD,0,0,1200,900);
  pc.globalCompositeOperation='soft-light';pc.drawImage(shL,0,0,1200,900);pc.restore()};
 const tri=(ctx,s0,s1,s2,d0,d1,d2)=>{   // affine map of source triangle s onto d, clipped (grown by 0.7px so no seams show)
  const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,gr=p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*.7,p[1]+dy/l*.7]};
  const e0=gr(d0),e1=gr(d1),e2=gr(d2);ctx.save();ctx.beginPath();ctx.moveTo(e0[0],e0[1]);ctx.lineTo(e1[0],e1[1]);ctx.lineTo(e2[0],e2[1]);ctx.closePath();ctx.clip();
  const x1=s1[0]-s0[0],y1=s1[1]-s0[1],x2=s2[0]-s0[0],y2=s2[1]-s0[1],u1=d1[0]-d0[0],v1=d1[1]-d0[1],u2=d2[0]-d0[0],v2=d2[1]-d0[1],det=x1*y2-x2*y1;
  const a=(u1*y2-u2*y1)/det,b=(v1*y2-v2*y1)/det,c=(u2*x1-u1*x2)/det,d=(v2*x1-v1*x2)/det;
  ctx.transform(a,b,c,d,d0[0]-a*s0[0]-c*s0[1],d0[1]-b*s0[0]-d*s0[1]);
  const mx=Math.max(0,Math.min(s0[0],s1[0],s2[0])-2),my=Math.max(0,Math.min(s0[1],s1[1],s2[1])-2),Mx=Math.min(1200,Math.max(s0[0],s1[0],s2[0])+2),My=Math.min(900,Math.max(s0[1],s1[1],s2[1])+2);
  ctx.drawImage(page,mx,my,Mx-mx,My-my,mx,my,Mx-mx,My-my);ctx.restore()};
 return{dur:7.6,skip:4.8,draw(ctx,t){
  const G0=.7,ks=S.map((s,i)=>efxE.io(efxSeg(t,G0+i*.5,G0+.7+i*.5)));
  const c=efxE.io(Math.min(1,ks.reduce((u,k)=>u+k,0)/S.length*1.05));   // how far the sheet is crushed follows how much gauze is on it
  const late=efxE.io(efxSeg(t,5.0,7.6)),amp=1+.35*late;   // after the last strip: the creases keep deepening, the sheet keeps drawing in and recedes
  pc.setTransform(1,0,0,1,0,0);pc.fillStyle='#000';pc.fillRect(0,0,1200,900);K.pic(pc,scene);K.veil(pc,'#000',.3*efxSeg(t,1,4.6));
  S.forEach((s,i)=>{if(ks[i]>0)strip(pc,s,ks[i])});   // the gauze is wound onto the sheet, so it crumples with it
  if(c<=.001){ctx.drawImage(page,0,0)}else{
   shade(c,amp);
   const H=V.map(v=>hgt(v[0],v[1],c)*amp),P=V.map((v,n)=>{const pull=(1-.11*c*(.6+v[2]*.8))*(1-.06*late);   // the crushed sheet draws in; a raised point sits a little up and left
    return[600+(v[0]-600)*pull-H[n]*.10,450+(v[1]-450)*pull-H[n]*.14]});
   ctx.fillStyle='#0b0908';ctx.fillRect(0,0,1200,900);
   ctx.save();ctx.shadowColor='rgba(0,0,0,.75)';ctx.shadowBlur=22*c;ctx.shadowOffsetX=8*c;ctx.shadowOffsetY=12*c;ctx.fillStyle='#000';ctx.beginPath();   // the sheet's shadow on the black
   ring.forEach((k,n)=>n?ctx.lineTo(P[k][0],P[k][1]):ctx.moveTo(P[k][0],P[k][1]));ctx.closePath();ctx.fill();ctx.restore();
   T.forEach(([a,b,d])=>tri(ctx,V[a],V[b],V[d],P[a],P[b],P[d]));
   if(late>0){ctx.fillStyle=`rgba(11,9,8,${(.55*late).toFixed(3)})`;ctx.fillRect(0,0,1200,900)}   // and the light on it goes down
   }
  }}
}

/* 빈손: the 우리집 model at night; in through its round window to the table where my chair is gone; out again, and the house now sits
   under a glass bell jar with an empty gray hand pressed on the glass; its windows go dark one by one, the round one last */
function efxDome(K){
 const P=EFX_PT.dnPeep,WIN=EFX_PT.dnWin,CR='#f3e4c6',E=[396,548];   // E: where my chair should be, by the table
 let patch=null;
 const mk=()=>{patch=WIN.map(([x0,y0,x1,y1])=>{const pad=12,w=x1-x0+pad*2,h=y1-y0+pad*2,m=efxCanvas(w,h),mx=m.getContext('2d');mx.shadowColor='#fff';mx.shadowBlur=7;mx.shadowOffsetX=4000;mx.fillStyle='#fff';
   mx.fillRect(pad-3-4000,pad-3,x1-x0+6,y1-y0+6);
   const cut=n=>{const c=efxCanvas(w,h),x=c.getContext('2d');K.pic(x,n,-(x0-pad),-(y0-pad));x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);return c};
   return[cut('h_dn1'),cut('h_dn2'),x0-pad,y0-pad]})};
 const peep=(ctx,r,t)=>{ctx.save();ctx.beginPath();ctx.arc(600,450,r,0,7);ctx.clip();K.zoom(ctx,'k_table',E[0],E[1],1.05+.06*efxSeg(t,3.2,6.4));
   const v=ctx.createRadialGradient(600,450,r*.55,600,450,r);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,1200,900);ctx.restore();
   if(r<900){ctx.save();ctx.lineWidth=34;ctx.strokeStyle='#e6dac0';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(600,450,r+17,0,7);ctx.stroke();ctx.restore()}};
 return{dur:14.6,skip:9.4,draw(ctx,t){
  if(!patch)mk();
  const inn=efxSeg(t,1.4,3.0),warm=efxSeg(t,2.4,3.0),open=efxSeg(t,2.9,4.0),back=efxSeg(t,6.0,6.6),out=efxSeg(t,6.6,8.6);
  if(t<3.0){const z=1+.03*efxSeg(t,0,1.4)+5*efxE.in(inn);K.zoom(ctx,'h_dn0',P[0],P[1],z);K.veil(ctx,'#000',1-efxE.io(efxSeg(t,0,1.4)));K.veil(ctx,CR,efxE.in(warm))}
  else if(t<6.6){ctx.fillStyle=CR;ctx.fillRect(0,0,1200,900);peep(ctx,120+880*efxE.out(open),t);K.veil(ctx,CR,(1-efxE.out(efxSeg(t,3.0,3.5)))*.85+efxE.in(back))}
  else{const z=1+4*Math.pow(1-efxE.out(out),2);ctx.save();
   const k0=9.0,gap=.42,n=WIN.length;
   K.zoom(ctx,'h_dn2',P[0],P[1],z);
   // the outside of the house still holds the windows' light until the last one goes
   const left=n-WIN.filter((w,i)=>efxSeg(t,k0+i*gap,k0+i*gap+.3)>=1).length;K.zoom(ctx,'h_dn1',P[0],P[1],z,Math.pow(left/n,.7));
   ctx.save();ctx.translate(P[0]-P[0]*z,P[1]-P[1]*z);ctx.scale(z,z);patch.forEach(([c1,c2,x,y],i)=>{const off=efxE.io(efxSeg(t,k0+i*gap,k0+i*gap+.3));ctx.globalAlpha=1;ctx.drawImage(c1,x,y);if(off>0){ctx.globalAlpha=off;ctx.drawImage(c2,x,y)}});ctx.restore();
   ctx.restore();K.veil(ctx,CR,1-efxE.out(efxSeg(t,6.6,7.3)));K.veil(ctx,'#000',.25*efxSeg(t,k0+n*gap,k0+n*gap+2))}}}
}

/* 2층 방: the lid of the box closes over the room; its underside is the ceiling of a room you have seen before */
function efxLid(K){
 const lid=efxCanvas(1200,900);{const c=lid.getContext('2d'),r=efxRng(5);
  /* the inside of a cardboard box lid: dim kraft board, fibres, corrugation showing through, folded side flaps, old tape */
  c.fillStyle='#6b4f36';c.fillRect(0,0,1200,900);
  const g=c.createRadialGradient(600,520,80,600,520,820);g.addColorStop(0,'rgba(255,220,170,.10)');g.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=g;c.fillRect(0,0,1200,900);
  for(let y=0;y<900;y+=7){c.fillStyle=`rgba(0,0,0,${.05+.03*Math.sin(y*.9)})`;c.fillRect(0,y,1200,3)}
  for(let i=0;i<5200;i++){const x=r()*1200,y=r()*900,l=2+r()*9,a=r()*6.3;c.strokeStyle=r()<.55?`rgba(30,18,8,${.08+r()*.12})`:`rgba(230,200,150,${.05+r()*.08})`;c.lineWidth=.6+r()*.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
  for(let i=0;i<14;i++){c.fillStyle=`rgba(40,22,10,${.05+r()*.06})`;c.beginPath();c.ellipse(r()*1200,r()*900,20+r()*70,10+r()*40,r()*3,0,6.3);c.fill()}
  const F=46;c.fillStyle='rgba(20,10,4,.38)';c.fillRect(0,0,F,900);c.fillRect(1200-F,0,F,900);c.fillRect(0,900-F,1200,F);
  c.fillStyle='rgba(255,226,180,.16)';c.fillRect(F,0,2,900-F);c.fillRect(1200-F-2,0,2,900-F);c.fillRect(F,900-F-2,1200-2*F,2);
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(0,900);c.lineTo(F,900-F);c.moveTo(1200,900);c.lineTo(1200-F,900-F);c.stroke();
  const tape=(x,y,w,h,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(214,196,150,.72)';c.beginPath();c.moveTo(-w/2,-h/2);for(let k=0;k<=8;k++)c.lineTo(-w/2+w*k/8,-h/2+(k%2?2:-1));c.lineTo(w/2,h/2);for(let k=8;k>=0;k--)c.lineTo(-w/2+w*k/8,h/2+(k%2?1:-2));c.closePath();c.fill();
   c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-w/2,-h/2,w,3);c.restore()};
  tape(70,820,150,38,-.7);tape(1130,830,150,38,.72);tape(600,868,210,36,.02)}
 return{dur:8.8,skip:5.8,draw(ctx,t){
  const close=efxSeg(t,.9,3.1),fin=efxSeg(t,3.7,5.8);
  K.pic(ctx,'r_last');const B=EFX_PT.bulb;if(B){const p=.5+.5*Math.sin(t*2.2);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(B[0],B[1],0,B[0],B[1],120);g.addColorStop(0,`rgba(107,255,219,${.18+.1*p})`);g.addColorStop(1,'rgba(107,255,219,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1200,900);ctx.restore()}
  if(close>0){const e=efxE.in(close)*.6+efxE.io(close)*.4,y=-900+900*e;ctx.save();ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=40;ctx.shadowOffsetY=18;ctx.drawImage(lid,0,y);ctx.restore();K.veil(ctx,'#000',efxSeg(t,2.6,3.3)*.6)}
  if(fin>0){K.veil(ctx,'#000',Math.min(1,fin*3));K.pic(ctx,'h_ceiling',0,0,1200,900,efxE.io(fin))}}}
}

/* 귀가: the swamp at nightfall with fireflies, black, then morning in your own room */
function efxHome(K){
 const rnd=efxRng(13),F=[];for(let i=0;i<16;i++)F.push([rnd()*1200,300+rnd()*520,rnd()*6.3,.4+rnd()*.8]);
 return{dur:9.8,skip:6.8,draw(ctx,t){
  const out=efxSeg(t,3.2,4.6),inn=efxSeg(t,4.8,6.8);
  if(out<1){K.zoom(ctx,'r_back',600,520,1+.03*efxSeg(t,0,4.6));ctx.save();ctx.globalCompositeOperation='lighter';
   for(const f of F){const x=f[0]+Math.sin(t*f[3]+f[2])*30,y=f[1]+Math.cos(t*f[3]*.8+f[2])*18,a=Math.max(0,Math.sin(t*1.7*f[3]+f[2]*3))*.9;
    const g=ctx.createRadialGradient(x,y,0,x,y,14);g.addColorStop(0,`rgba(235,255,150,${a})`);g.addColorStop(1,'rgba(235,255,150,0)');ctx.fillStyle=g;ctx.fillRect(x-14,y-14,28,28)}ctx.restore()}
  K.veil(ctx,'#000',efxE.io(out));
  if(inn>0)K.zoom(ctx,'h_home',600,450,1.03-.03*efxE.out(inn),efxE.io(inn))}}
}

/* 발견됨: from the window, the gray adult beyond the fence; then the same place, the adult sitting down */
function efxFound(K){return{dur:8.4,skip:5.2,draw(ctx,t){const k=efxSeg(t,2.6,5.2),z=1+.035*efxSeg(t,0,8.4);
 K.zoom(ctx,'g_win',600,520,z);K.zoom(ctx,'g_win2',600,520,z,efxE.io(k))}}}

/* 아이 방 완성: up from the bench into the lit window until its light fills the screen, then out of that same window
   to the whole house (the two pictures never overlap: the window light is the cut), then the white room and its photo */
function efxPull(K){const B=EFX_PT.benchD,D=EFX_PT.wideD,LIT='#ffe6b2';
 return{dur:11.6,skip:8.6,draw(ctx,t){
  const zin=efxSeg(t,0,3.2),glow=efxSeg(t,2.5,3.3),back=efxSeg(t,3.3,6.0),wh=efxSeg(t,6.6,7.5),ph=efxSeg(t,7.6,8.7);
  if(wh<1){
   if(t<3.3){const z=1+.22*efxE.io(efxSeg(t,0,2.3))+3.2*efxE.in(efxSeg(t,2.2,3.3));K.zoom(ctx,'g_bench',B[0],B[1],z);
    ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(B[0],B[1],0,B[0],B[1],90*z);g.addColorStop(0,`rgba(255,220,150,${.35*zin})`);g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1200,900);ctx.restore();
    K.veil(ctx,LIT,efxE.in(glow))}
   else{const e=efxE.out(back),z=3.4+(1-3.4)*e;K.zoom(ctx,'g_wide',D[0],D[1],z);K.veil(ctx,LIT,1-efxE.out(efxSeg(t,3.3,4.3)))}}
  K.veil(ctx,'#fbfaf8',efxE.io(wh)*(1-ph));
  if(ph>0)K.pic(ctx,'h_photo',0,0,1200,900,efxE.io(ph))}}}

function efxSeq(key,K,fx){switch(EFX_KEY[key]){
 case'caught':return efxCaught(K,fx);case'towerP':return efxTower(K,'s_tower',EFX_PT.sTowerG);case'towerC':return efxTower(K,'g_priest',EFX_PT.priestG);
 case'lace':return efxLace(K);case'bandP':return efxBand(K,'s_door',fx);case'bandC':return efxBand(K,'r_closedr',fx);case'dome':return efxDome(K);
 case'lid':return efxLid(K);case'home':return efxHome(K);case'found':return efxFound(K);case'pull':return efxPull(K)}}
const EFX_NEED={caught:['s_caught','r_frames'],towerP:['s_tower','g_tower'],towerC:['g_priest','g_tower'],lace:['s_hall'],bandP:['s_door','gauze'],bandC:['r_closedr','gauze'],
 dome:['h_dn0','h_dn1','h_dn2','k_table'],lid:['r_last','h_ceiling'],home:['r_back','h_home'],found:['g_win','g_win2'],pull:['g_bench','g_wide','h_photo']};

/* play one ending's sequence in a full-screen layer (or inside opt.root); done() when it ends or is tapped through */
function efxPlay(key,done,opt={}){
 const kind=EFX_KEY[key];if(!kind){done&&done();return null}
 const root=opt.root||document.body,box=document.createElement('div');box.className='efx';
 box.style.cssText=(opt.root?'position:absolute;':'position:fixed;z-index:9999;')+'inset:0;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none';
 const cv=document.createElement('canvas');cv.style.cssText='display:block;max-width:100%;max-height:100%';box.appendChild(cv);
 const hint=document.createElement('div');hint.textContent='화면을 누르면 넘어갑니다';hint.style.cssText='position:absolute;right:14px;bottom:12px;font-size:12px;color:#bbb;opacity:.8;transition:opacity 1.2s;pointer-events:none';box.appendChild(hint);
 const msg=document.createElement('div');msg.style.cssText='position:absolute;left:0;right:0;top:46%;text-align:center;color:#999;font-size:14px';msg.textContent='불러오는 중';box.appendChild(msg);
 root.appendChild(box);
 let seq=null,t0=0,off=0,raf=0,ended=false,paused=false,pt=0;
 const fit=()=>{const r=box.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);let w=r.width,h=w*.75;if(h>r.height){h=r.height;w=h/.75}
  cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.max(4,Math.round(Math.min(1600,w*dpr)));cv.height=Math.round(cv.width*.75)};
 const finish=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);window.removeEventListener('resize',fit);if(seq&&!opt.root){cv.removeAttribute('style');window.EFX_LAST=cv}box.remove();done&&done()};
 const now=()=>performance.now()/1000;
 const frame=()=>{if(ended)return;const t=paused?pt:now()-t0+off;const ctx=cv.getContext('2d');if(!ctx)return finish();ctx.setTransform(cv.width/1200,0,0,cv.height/900,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,1200,900);
  try{seq.draw(ctx,Math.min(t,seq.dur))}catch(e){msg.textContent='연출을 그리지 못했다';console.error(e);return setTimeout(finish,600)}
  if(opt.onTime)opt.onTime(Math.min(t,seq.dur),seq);
  if(t>=seq.dur&&!opt.hold)return finish();raf=requestAnimationFrame(frame)};
 box.addEventListener('click',()=>{if(!seq||opt.noTap)return;const t=now()-t0+off;if(t<seq.skip)off+=seq.skip-t;else finish()});
 const api={box,seek(t){off=t-(now()-t0);if(paused)pt=t},pause(p){if(p&&!paused){pt=now()-t0+off}else if(!p&&paused){off=pt-(now()-t0)}paused=p},get seq(){return seq},stop:finish};
 fit();window.addEventListener('resize',fit);
 setTimeout(()=>{if(!seq&&!ended)finish()},12000);   // pictures never arrived: go on to the ending text
 const need=[...EFX_NEED[kind]];if(kind==='caught')need.push('sc_a','sc_b');
 efxLoad(need).then(sh=>{if(ended)return;msg.remove();const K=efxKit(sh);seq=efxSeq(key,K,sh);t0=now();setTimeout(()=>hint.style.opacity=0,2600);frame()})
  .catch(e=>{msg.textContent=e.message;setTimeout(finish,1500)});
 return api;
}

/* ---- in the game: endings without the box outro play their picture sequence first, then the usual ending text ---- */
(function(){if(typeof end!=='function')return;const end7=end;let busy=false;
 end=function(t,body,go){if(busy)return;const key=(typeof CH==='function'&&CH()?'c:':'p:')+t;
  if(EFX_KEY[key]&&!S.dead&&!window.OX_SKIP){busy=true;try{clearInterval(walking)}catch(e){}try{closeSheets()}catch(e){}
   const done=()=>{busy=false;end7(t,body,go)};try{if(efxPlay(key,done))return}catch(e){console.error(e)}busy=false}
  return end7(t,body,go)}})();

/* ---- child route: detail cards that change once a puzzle is done
   img/cards/atlas_x0.webp: 4 rows, 2 ids a row, each id k0 k1 k2 (the three stages) ---- */
const XCID=['table','sofa','cabinet','marks','reg','puppet','blocks','tags'];
function xcOn(id){try{if(!(typeof CH==='function'&&CH()))return false;const d=(PZD().done)||{},s=S.seen||{};
 return!!({table:d.k1,sofa:d.k1,cabinet:d.k1,reg:d.k2,puppet:d.k3,blocks:d.k4,marks:s.k5,tags:s.k6})[id]}catch(e){return false}}
function xcSet(o,kid){const e=$('cimg'),k=XCID.indexOf(o&&o.id);if(!e||!kid||k<0||!xcOn(o.id))return;const c=(k%2)*3+holT();
 e.style.backgroundImage='url(img/cards/atlas_x0.webp)';e.style.backgroundSize='600% 400%';e.style.backgroundPosition=`${c*20}% ${((k>>1)*100/3).toFixed(3)}%`}
(function(){if(typeof openCard0!=='function')return;const o0=openCard0,c0=cardImg;
 openCard0=function(o,tx,rm){$('cimg').style.backgroundSize='';const r=o0.apply(this,arguments);if(!rm)xcSet(o,KIDV&&SC&&SC.kid);return r};
 cardImg=function(o,kid){$('cimg').style.backgroundSize='';const r=c0.apply(this,arguments);xcSet(o,kid);return r}})();
