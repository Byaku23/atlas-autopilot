// ===== Reserva 21 · Pajaritos de marfil — recursos (marfil / azul noche) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#070d1a',CYN='#7fd8f0',PNK='#ff6fa8',WHT='#fff',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(127,216,240,.14)'){bg('#080c1c','#1a2040');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}



const IVO='#f1e6c8',IVS='#b89d68';
// pájaro de marfil. pose: 'nido' (echado sobre huevos) | 'vuelo' (alas extendidas, incompleto)
function ivbird(x,y,s,t,pose,o={}){tr(x,y,s,0,()=>{
  if(o.glow)glow(0,0,90,'rgba(241,230,200,.35)');
  ctx.fillStyle=IVO;ctx.strokeStyle=IVS;ctx.lineWidth=2.4;ctx.lineJoin='round';
  if(pose=='nido'){
    ctx.beginPath();ctx.ellipse(0,6,40,24,0,0,TAU);ctx.fill();ctx.stroke();                  // cuerpo
    ctx.beginPath();ctx.ellipse(34,-14,14,12,0,0,TAU);ctx.fill();ctx.stroke();               // cabeza
    ctx.beginPath();ctx.moveTo(44,-16);ctx.lineTo(56,-12);ctx.lineTo(44,-9);ctx.closePath();ctx.fill();ctx.stroke(); // pico
    ctx.beginPath();ctx.moveTo(-36,8);ctx.lineTo(-62,-2);ctx.lineTo(-56,16);ctx.closePath();ctx.fill();ctx.stroke();   // cola
    circ(38,-16,2.4,'#3a2a14');
    ctx.strokeStyle=IVS;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(-4,4,22,.2,2.6);ctx.stroke();
    if(o.eggs){circ(-14,34,7,'#fff8e6',IVS,1.6);circ(4,36,7,'#fff8e6',IVS,1.6)}
  }else{
    ctx.beginPath();ctx.ellipse(0,0,34,14,-.2,0,TAU);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(30,-8,11,9,0,0,TAU);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(39,-10);ctx.lineTo(50,-6);ctx.lineTo(39,-3);ctx.closePath();ctx.fill();ctx.stroke();
    circ(33,-10,2,'#3a2a14');
    const fl=Math.sin(t*5)*4;ctx.fillStyle=IVO;ctx.strokeStyle=IVS;ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(-6,-6);ctx.quadraticCurveTo(-30,-60-fl,-78,-70-fl);ctx.quadraticCurveTo(-52,-34,-34,-4);ctx.closePath();ctx.fill();ctx.stroke(); // ala izq (rota: incompleta)
    ctx.beginPath();ctx.moveTo(4,-4);ctx.quadraticCurveTo(26,-62-fl,64,-82-fl);ctx.quadraticCurveTo(46,-40,22,-2);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-30,6);ctx.lineTo(-54,14);ctx.lineTo(-50,-2);ctx.closePath();ctx.fill();ctx.stroke();
    if(o.broken){ctx.strokeStyle='#e06a4a';ctx.lineWidth=2.4;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(-34,4);ctx.lineTo(-48,16);ctx.stroke();ctx.setLineDash([])}
  }})}
function ruler(x,y,w,cm,t,col='#e8d9a8'){line(x,y,x+w,y,col,3);for(let i=0;i<=cm;i++){const xx=x+w*i/cm;line(xx,y-(i%5==0?10:6),xx,y+(i%5==0?10:6),col,2)}}
function vitrina(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='rgba(120,180,230,.18)';ctx.strokeStyle='rgba(190,230,255,.9)';ctx.lineWidth=3;rr(-70,-56,140,112,8);ctx.fill();ctx.stroke();ctx.fillStyle='#2a2f4a';ctx.fillRect(-70,40,140,16);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-52,-44);ctx.lineTo(-30,-22);ctx.stroke()})}
