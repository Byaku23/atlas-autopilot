// ===== Reserva 20 · Pez de piedra del Baikal — recursos (azul hielo / gris / ocre) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#070d1a',CYN='#7fd8f0',PNK='#ff6fa8',WHT='#fff',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(127,216,240,.14)'){bg('#060c18','#10243a');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}


const OCR='#b5452a',SHL='#8d939c';
// pez de piedra. groove: resalta la ranura; cord: cuerda atada
function stonefish(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  if(o.glow)glow(0,0,90,'rgba(127,216,240,.35)');
  ctx.fillStyle=SHL;ctx.strokeStyle='#d8dde6';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(-52,0);ctx.quadraticCurveTo(-18,-30,28,-14);ctx.lineTo(54,-24);ctx.lineTo(48,0);ctx.lineTo(54,24);ctx.lineTo(28,14);ctx.quadraticCurveTo(-18,30,-52,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1.2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-34+i*14,-10);ctx.quadraticCurveTo(-30+i*14,0,-34+i*14,10);ctx.stroke()}
  circ(-38,-3,3,'#222');
  ctx.strokeStyle='#3a3f48';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-52,2);ctx.lineTo(-44,5);ctx.stroke();
  const gp=o.groove?1:0;ctx.strokeStyle=gp?'#ffd54f':'#4a505a';ctx.lineWidth=gp?4:3;ctx.beginPath();ctx.ellipse(2,0,4,20,0,0,TAU);ctx.stroke();
  if(o.cord){const k=o.cord;ctx.strokeStyle='#e8d9a8';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(2,-21);ctx.quadraticCurveTo(10,-60*k,-20,-90*k);ctx.stroke()}
})}
function stones(x,y,n,s,seed=3){for(let i=0;i<n;i++){const a=i/n*TAU,rx=62*s,ry=92*s;circ(x+Math.cos(a)*rx,y+Math.sin(a)*ry,(9+R(i+seed)*6)*s,'#7d828c','#c9ced8',1.2)}}
function grave(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  ctx.fillStyle='#3a2a20';ctx.strokeStyle='#8a6a4a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,62,92,0,0,TAU);ctx.fill();ctx.stroke();
  if(o.ochre){ctx.fillStyle='rgba(181,69,42,'+(.75*o.ochre)+')';ctx.beginPath();ctx.ellipse(0,0,50,80,0,0,TAU);ctx.fill()}
  ctx.strokeStyle='#e8dcc0';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,-52);ctx.lineTo(-4,10);ctx.lineTo(20,38);ctx.moveTo(-4,10);ctx.lineTo(-24,40);ctx.stroke();circ(-6,-62,10,'#e8dcc0');
  if(o.stones){for(let i=0;i<Math.floor(14*o.stones);i++){const a=i/14*TAU;circ(Math.cos(a)*68,Math.sin(a)*100,10+R(i+5)*6,'#7d828c','#c9ced8',1.2)}}
  if(o.fish)stonefish(30,-20,.45,t,{})})}
function lure(x,y,s,t,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle=SHL;ctx.strokeStyle='#d8dde6';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,26,9,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(38,-9);ctx.lineTo(38,9);ctx.closePath();ctx.fill();ctx.stroke();circ(-16,-2,2,'#222');ctx.strokeStyle='#e8d9a8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(-40,-6);ctx.stroke()})}
function bone(x,y,s,rot){tr(x,y,s,rot,()=>{ctx.fillStyle='#efe6cf';ctx.strokeStyle='#bfae86';ctx.lineWidth=2;rr(-34,-6,68,12,6);ctx.fill();ctx.stroke();circ(-36,-5,7,'#efe6cf','#bfae86',2);circ(-36,5,7,'#efe6cf','#bfae86',2);circ(36,-5,7,'#efe6cf','#bfae86',2);circ(36,5,7,'#efe6cf','#bfae86',2)})}
