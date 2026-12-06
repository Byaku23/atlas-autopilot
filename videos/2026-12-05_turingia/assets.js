// ===== Reserva 23 · Turingia — recursos (verde / tierra / bronce) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#0a110a',CYN='#8fd8a0',PNK='#ff6fa8',WHT='#fff',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(143,191,106,.14)'){bg('#070e08','#1c2a1a');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}



const BRZ='#c9803a',BON='#e8dcc0',SOIL='#5a4632',GRS='#8fbf6a';
// aerogenerador
function turbine(x,y,s,t,rot){tr(x,y,s,0,()=>{ctx.fillStyle='#e8eef5';ctx.strokeStyle='#9fb0c0';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(4,0);ctx.lineTo(2,-80);ctx.lineTo(-2,-80);ctx.closePath();ctx.fill();ctx.stroke();for(let i=0;i<3;i++){const a=rot+i*TAU/3;ctx.save();ctx.translate(0,-80);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(3,0);ctx.lineTo(0,-44);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}circ(0,-80,4,'#c9d3de')})}
// túmulo en corte. arrasado: aplanado
function mound(x,y,s,t,o={}){tr(x,y,s,0,()=>{const h=o.flat?10:60;ctx.fillStyle=SOIL;ctx.beginPath();ctx.moveTo(-150,40);ctx.lineTo(-150,0);if(o.flat){ctx.lineTo(150,0)}else{ctx.quadraticCurveTo(0,-2*h,150,0)}ctx.lineTo(150,40);ctx.closePath();ctx.fill();ctx.fillStyle=GRS;ctx.fillRect(-150,-3,300,6);
  if(o.ditches){ctx.fillStyle='#0e0a06';ctx.beginPath();ctx.moveTo(-120,-3);ctx.lineTo(-100,26);ctx.lineTo(-76,26);ctx.lineTo(-60,-3);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(60,-3);ctx.lineTo(76,26);ctx.lineTo(100,26);ctx.lineTo(120,-3);ctx.closePath();ctx.fill()}
  if(o.layers){for(let i=0;i<4;i++){ctx.strokeStyle='rgba(232,220,192,'+(.12+.06*i)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-150,10+i*7);ctx.lineTo(150,10+i*7);ctx.stroke()}}})}
// esqueleto boca abajo (vista cenital) con flecha en la costilla
function skel(x,y,s,t,o={}){tr(x,y,s,0,()=>{ctx.strokeStyle=BON;ctx.fillStyle=BON;ctx.lineWidth=7;ctx.lineCap='round';
  circ(0,-70,14,BON);ctx.beginPath();ctx.moveTo(0,-56);ctx.lineTo(0,34);ctx.stroke();
  ctx.lineWidth=3;for(let i=0;i<5;i++){const yy=-40+i*14;ctx.beginPath();ctx.moveTo(-26+i*2,yy+6);ctx.quadraticCurveTo(0,yy-6,26-i*2,yy+6);ctx.stroke()}
  ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-6,34);ctx.lineTo(-20,84);ctx.moveTo(6,34);ctx.lineTo(20,84);ctx.moveTo(-18,-44);ctx.lineTo(-40,0);ctx.moveTo(18,-44);ctx.lineTo(40,0);ctx.stroke();
  if(o.arrow){const k=o.arrow;ctx.strokeStyle='#8a6a3a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(18-40*(1-k),-9-26*(1-k));ctx.lineTo(18,-9);ctx.stroke();ctx.fillStyle='#9aa0a8';ctx.beginPath();ctx.moveTo(14,-14);ctx.lineTo(24,-4);ctx.lineTo(14,-4);ctx.closePath();ctx.fill();if(k>=1)glow(18,-9,22,'rgba(224,80,58,.5)')}})}
function wheelpin(x,y,s,t,rot){tr(x,y,s,rot,()=>{ctx.strokeStyle=BRZ;ctx.fillStyle=BRZ;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,16);ctx.lineTo(0,70);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,18,0,TAU);ctx.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*18,Math.sin(a)*18);ctx.stroke()}circ(0,0,4,BRZ);glow(0,0,26,'rgba(201,128,58,.35)')})}
function spiral(x,y,s,t){tr(x,y,s,0,()=>{ctx.strokeStyle=BRZ;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=70;i++){const a=i*.35,r=4+i*.55;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.stroke();glow(0,0,34,'rgba(201,128,58,.3)')})}
function sword(x,y,s,rot){tr(x,y,s,rot,()=>{ctx.fillStyle='#b9c0c8';ctx.strokeStyle='#e8eef5';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-5,-70);ctx.lineTo(0,-84);ctx.lineTo(5,-70);ctx.lineTo(5,22);ctx.lineTo(-5,22);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=BRZ;rr(-22,22,44,8,3);ctx.fill();rr(-4,30,8,34,3);ctx.fill();circ(0,68,7,BRZ)})}
function spear(x,y,s,rot){tr(x,y,s,rot,()=>{ctx.strokeStyle='#8a6a3a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,90);ctx.stroke();ctx.fillStyle=BRZ;ctx.strokeStyle='#e8b070';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,-60);ctx.quadraticCurveTo(16,-20,8,10);ctx.lineTo(-8,10);ctx.quadraticCurveTo(-16,-20,0,-60);ctx.closePath();ctx.fill();ctx.stroke()})}
function ring(x,y,s,t){tr(x,y,s,0,()=>{ctx.strokeStyle=BRZ;ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(0,0,26,20,0,0,TAU);ctx.stroke();ctx.strokeStyle='#e8b070';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-2,26,20,0,3.4,5.6);ctx.stroke()})}
