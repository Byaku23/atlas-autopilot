// ===== Reserva 17 · Artemis II — recursos (espacio azul/plata) =====
CAP.acc='#8fc4ff';
const GLD='#ffc83d',ORG='#ff8a3d',BLU='#5fa8ff',SLV='#cfd8ff',CYN='#5ff3ff',PNK='#ff4fa3',INK='#04060f',WHT='#fff';
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(4,6,15,.9)',sw:Math.max(3.5,sz*.2)},o));
function space(t,seed=3,tint='rgba(95,168,255,.16)'){bg('#02040c','#0b1633');glow(80,140,260,tint);glow(300,520,240,'rgba(207,216,255,.07)');stars(t,110,seed,1)}

function earth(x,y,r,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.8,'rgba(95,243,255,.25)');circ(x,y,r,'#1c6fd1','rgba(180,230,255,.9)',1.6);ctx.fillStyle='#3fae62';ctx.beginPath();ctx.ellipse(x-r*.25,y-r*.2,r*.38,r*.25,.5,0,TAU);ctx.ellipse(x+r*.3,y+r*.3,r*.26,r*.18,-.4,0,TAU);ctx.fill();ctx.restore()}
function moon(x,y,r,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.7,'rgba(207,216,255,.22)');circ(x,y,r,'#bfc3cf','rgba(255,255,255,.8)',1.6);[[-.3,-.25,.22],[.32,.1,.16],[-.05,.38,.13],[.2,-.4,.1],[-.45,.15,.09]].forEach(c=>{circ(x+c[0]*r,y+c[1]*r,c[2]*r,'#9a9eae')});ctx.restore()}
// cápsula Orion con módulo de servicio y 4 paneles solares
function orion(x,y,s,rot,t){tr(x,y,s,rot,()=>{
  [-1,1].forEach(d=>{ctx.fillStyle='#1f3a8a';ctx.strokeStyle='#7fa0ff';ctx.lineWidth=1;ctx.fillRect(d*12-(d>0?0:34),-3,34,10);ctx.strokeRect(d*12-(d>0?0:34),-3,34,10);for(let i=1;i<4;i++)line(d*12-(d>0?0:34)+i*8.5,-3,d*12-(d>0?0:34)+i*8.5,7,'#7fa0ff',.8)});
  ctx.fillStyle='#cfd8ff';rr(-12,-2,24,22,3);ctx.fill();
  ctx.fillStyle='#e8ecff';ctx.beginPath();ctx.moveTo(-12,-2);ctx.lineTo(-7,-18);ctx.lineTo(7,-18);ctx.lineTo(12,-2);ctx.closePath();ctx.fill();ctx.strokeStyle='#8fa0d8';ctx.lineWidth=1.2;ctx.stroke();
  circ(0,-9,3,'#0b1030','#5ff3ff',1);
  const f=1+.25*Math.sin(t*20);glow(0,24,12*f,'rgba(255,170,60,.7)')})}
function helmet(x,y,s,t,col){tr(x,y,s,0,()=>{glow(0,0,48,col+'44');circ(0,0,32,'#eef1fb','#fff',2);ctx.fillStyle='#0b1c4a';ctx.beginPath();ctx.ellipse(0,2,23,19,0,0,TAU);ctx.fill();const g=ctx.createLinearGradient(-20,-12,20,14);g.addColorStop(0,'rgba(120,190,255,.7)');g.addColorStop(.5,'rgba(60,110,220,.15)');g.addColorStop(1,'rgba(120,190,255,.5)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,2,23,19,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.ellipse(-9,-6,6,3,-.5,0,TAU);ctx.fill();circ(0,36,5,col)})}
function camS(x,y,k,t,col){tr(x,y,k,0,()=>{ctx.fillStyle='#1b2a55';rr(-17,-12,34,24,4);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.stroke();circ(0,0,7,'#0b1030',col,1.6);ctx.fillStyle=col;rr(-8,-16,10,5,2);ctx.fill()})}
