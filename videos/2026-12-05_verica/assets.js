// ===== Reserva 18 · Verica — recursos (azul noche / oro / rojo romano) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#0a0f1f',CYN='#5ff3ff',PNK='#ff6fa8',WHT='#fff';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(232,176,74,.12)'){bg('#070b18','#1a1030');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function coin(x,y,r,t,o={}){tr(x,y,o.s||1,0,()=>{const w=o.flip?Math.cos(t*2):1;ctx.save();ctx.scale(Math.max(.15,Math.abs(w)),1);
  glow(0,0,r*1.7,'rgba(232,176,74,.35)');circ(0,0,r,'#d9a441','#fff3b0',3);circ(0,0,r*.86,null,'rgba(120,80,10,.6)',2);
  ctx.fillStyle='#6b4608';ctx.strokeStyle='#6b4608';ctx.lineCap='round';
  ctx.beginPath();ctx.ellipse(-r*.05,r*.12,r*.5,r*.2,-.08,0,TAU);ctx.fill();                       // cuerpo
  ctx.lineWidth=r*.16;ctx.beginPath();ctx.moveTo(r*.36,r*.05);ctx.lineTo(r*.55,-r*.2);ctx.stroke();   // cuello
  ctx.beginPath();ctx.ellipse(r*.62,-r*.24,r*.14,r*.08,-.5,0,TAU);ctx.fill();                       // cabeza
  ctx.lineWidth=r*.07;[[-.38,.2,-.42,.62],[-.22,.24,-.14,.62],[.2,.24,.3,.6],[.36,.2,.5,.55]].forEach(l=>{ctx.beginPath();ctx.moveTo(r*l[0],r*l[1]);ctx.lineTo(r*l[2],r*l[3]);ctx.stroke()});
  ctx.lineWidth=r*.06;ctx.beginPath();ctx.moveTo(-r*.5,r*.05);ctx.quadraticCurveTo(-r*.75,r*.0,-r*.72,r*.4);ctx.stroke();  // cola
  ctx.lineWidth=r*.09;ctx.beginPath();ctx.moveTo(0,-r*.06);ctx.lineTo(0,-r*.42);ctx.stroke();       // jinete esbelto
  ctx.beginPath();ctx.arc(0,-r*.52,r*.1,0,TAU);ctx.fill();
  ctx.lineWidth=r*.05;ctx.beginPath();ctx.moveTo(0,-r*.3);ctx.lineTo(r*.3,-r*.12);ctx.stroke();
  ctx.restore()})}
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}
function shield(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=RED;ctx.strokeStyle=GLD;ctx.lineWidth=3;rr(-30,-44,60,88,14);ctx.fill();ctx.stroke();circ(0,0,12,GLD,'#fff3b0',2);line(-22,0,22,0,GLD,3);line(0,-34,0,34,GLD,3)})}
function queen(x,y,s,col,t){tr(x,y,s,0,()=>{glow(0,0,60,col+'44');ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-8,-6);ctx.lineTo(8,-6);ctx.lineTo(26,50);ctx.lineTo(-26,50);ctx.closePath();ctx.fill();circ(0,-18,12,'#f1d3b0','#fff',1.5);ctx.fillStyle='#8a3b1c';ctx.beginPath();ctx.arc(0,-20,13,Math.PI,TAU);ctx.fill();crown(0,-34,.45)})}
function arrowTo(x1,y1,x2,y2,p,col,lw=4){const x=lerp(x1,x2,p),y=lerp(y1,y2,p);line(x1,y1,x,y,col,lw);if(p>.02){const a=Math.atan2(y2-y1,x2-x1);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-14*Math.cos(a-.5),y-14*Math.sin(a-.5));ctx.lineTo(x-14*Math.cos(a+.5),y-14*Math.sin(a+.5));ctx.closePath();ctx.fill()}}
