// ===== Reserva 15 · Wētāpunga — recursos (verde bosque / ámbar) =====
const GR='#7fd16a',AM='#f2a93b',BR='#8a5a2b',BR2='#c68a4a',INK='#07140c',CR='#f5ecd0',RD='#e04a4a',SEA='#12384a',WH='#fff';
CAP.acc=AM;
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(7,20,12,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#07140c','#143a22');glow(180,150,260,'rgba(127,209,106,.14)');glow(180,600,240,'rgba(242,169,59,.08)');dust(t,40,'rgba(245,236,208,.4)',seed,6,1.2,.35)}
// wētāpunga: cuerpo segmentado, patas traseras con púas, antenas largas
function weta(x,y,s,t,o={}){tr(x,y,s,o.rot||0,()=>{
  const w=Math.sin(t*3)*.08;ctx.strokeStyle=BR2;ctx.lineWidth=3;ctx.lineCap='round';
  // antenas
  ctx.beginPath();ctx.moveTo(40,-8);ctx.quadraticCurveTo(80,-40+w*60,110,-30);ctx.moveTo(40,-4);ctx.quadraticCurveTo(84,-10+w*40,118,6);ctx.stroke();
  // patas traseras (grandes, con púas)
  ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-14,6);ctx.lineTo(-40,-40);ctx.lineTo(-70,18);ctx.moveTo(-8,8);ctx.lineTo(-22,-34);ctx.lineTo(-48,26);ctx.stroke();
  ctx.lineWidth=2;for(let i=0;i<5;i++){const a=-40+i*(-6),b=-40+i*14;line(-40-i*6,-40+i*11,-36-i*6,-46+i*11,AM,2)}
  // patas delanteras
  ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(14,10);ctx.lineTo(30,34);ctx.moveTo(24,8);ctx.lineTo(50,28);ctx.stroke();ctx.lineCap='butt';
  // cuerpo
  for(let i=0;i<5;i++){ctx.fillStyle=i%2?BR:'#a06a35';ctx.strokeStyle='#e0b27a';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(-26+i*14,2,14-Math.abs(i-2)*1.2,15-Math.abs(i-2)*2,0,0,TAU);ctx.fill();ctx.stroke()}
  ctx.fillStyle=BR;ctx.beginPath();ctx.ellipse(48,0,16,13,0,0,TAU);ctx.fill();ctx.stroke();circ(54,-5,2.4,'#fff')})}
function rat(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#6b6b73';ctx.strokeStyle='#d0d0d8';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(0,0,20,10,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(22,-1,9,7,0,0,TAU);ctx.fill();ctx.stroke();circ(25,-4,1.8,RD);ctx.strokeStyle='#d99';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-20,0);ctx.quadraticCurveTo(-36,10+Math.sin(t*6)*3,-44,-4);ctx.stroke()})}
function islet(x,y,r,col,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*2.2,col+'55');circ(x,y,r,col,'#fff',1.6);ctx.restore()}
