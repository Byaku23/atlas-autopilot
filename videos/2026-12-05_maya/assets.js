// ===== Reserva 24 · Tumbas mayas — recursos (jade / selva / piedra) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#06140e',CYN='#5fe0b0',PNK='#ff6fa8',WHT='#fff',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(63,191,138,.16)'){bg('#04100c','#0f2a22');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}



const BRZ='#c9803a',BON='#e8dcc0',SOIL='#5a4632',GRS='#3fbf8a';

const JAD='#3fbf8a',STN='#9a9484';
// pirámide maya escalonada. pozo: eje vertical visible
function pyramid(x,y,s,t,o={}){tr(x,y,s,0,()=>{for(let i=0;i<5;i++){const w=140-i*24,h=26;ctx.fillStyle=['#8a8474','#9a9484','#a8a292','#b5af9f','#c2bcac'][i];ctx.strokeStyle='#5a5446';ctx.lineWidth=2;ctx.beginPath();ctx.rect(-w,-i*h,2*w,h);ctx.fill();ctx.stroke()}
  ctx.fillStyle='#a8a292';ctx.fillRect(-26,-5*26-26,52,26);ctx.strokeStyle='#5a5446';ctx.strokeRect(-26,-5*26-26,52,26);ctx.fillStyle='#2a2418';ctx.fillRect(-8,-5*26-16,16,16);
  if(o.shaft){const k=o.shaft;ctx.fillStyle='#0b0805';ctx.fillRect(-14,-5*26-26,28,(5*26+60)*k);ctx.strokeStyle=JAD;ctx.lineWidth=2;ctx.strokeRect(-14,-5*26-26,28,(5*26+60)*k)}})}
// colgante de jade con rostro (Chaak)
function pendant(x,y,s,t){tr(x,y,s,0,()=>{glow(0,0,60,'rgba(63,191,138,.4)');ctx.fillStyle=JAD;ctx.strokeStyle='#bff5dc';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(0,-44);ctx.quadraticCurveTo(38,-30,34,10);ctx.quadraticCurveTo(24,46,0,54);ctx.quadraticCurveTo(-24,46,-34,10);ctx.quadraticCurveTo(-38,-30,0,-44);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#0d5a3c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(-12,-6,7,0,TAU);ctx.arc(12,-6,7,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(-14,18);ctx.quadraticCurveTo(0,30,14,18);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(0,10);ctx.stroke();circ(0,-48,4,'#bff5dc')})}
function shells(x,y,s,t){tr(x,y,s,0,()=>{for(let i=0;i<9;i++){const a=Math.PI*(.1+i*.1)*1+0;const px=-80+i*20,py=Math.sin((i/8)*Math.PI)*40;ctx.fillStyle='#f3e4d0';ctx.strokeStyle='#c9a67a';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(px,py,9,7,.4,0,TAU);ctx.fill();ctx.stroke();line(px-4,py-2,px+4,py+3,'#c9a67a',1.4)}})}
function vessel(x,y,s,t,col){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-14,-24);ctx.lineTo(14,-24);ctx.quadraticCurveTo(28,-4,20,24);ctx.lineTo(-20,24);ctx.quadraticCurveTo(-28,-4,-14,-24);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(-22,-4);ctx.lineTo(22,-4);ctx.stroke()})}
function comal(x,y,s,t){tr(x,y,s,0,()=>{glow(0,0,70,'rgba(201,128,58,.3)');ctx.fillStyle='#b8663a';ctx.strokeStyle='#e8a070';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,56,22,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#9a5430';ctx.beginPath();ctx.ellipse(0,-3,46,16,0,0,TAU);ctx.fill();for(let i=0;i<3;i++)circ(-20+i*20,-3,3,'rgba(255,255,255,.18)')})}
// cráneo esquemático. mark: deformación cuadrada
function skull(x,y,s,t,mark){tr(x,y,s,0,()=>{ctx.fillStyle='#e8dcc0';ctx.strokeStyle='#bfae86';ctx.lineWidth=2.4;if(mark){ctx.beginPath();ctx.moveTo(-28,-30);ctx.lineTo(28,-30);ctx.lineTo(30,14);ctx.quadraticCurveTo(20,34,12,38);ctx.lineTo(-12,38);ctx.quadraticCurveTo(-20,34,-30,14);ctx.closePath()}else{ctx.beginPath();ctx.ellipse(0,0,26,32,0,0,TAU)}ctx.fill();ctx.stroke();circ(-10,-2,6,'#222');circ(10,-2,6,'#222');ctx.fillStyle='#222';ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(-4,16);ctx.lineTo(4,16);ctx.closePath();ctx.fill();for(let i=-2;i<=2;i++)line(i*5,24,i*5,32,'#222',2)})}
