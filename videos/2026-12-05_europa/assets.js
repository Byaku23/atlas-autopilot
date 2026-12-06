// ===== Reserva 22 · Europa Clipper — recursos (espacio azul/plata) =====
CAP.acc='#8fc4ff';
const GLD='#ffc83d',ORG='#ff8a3d',BLU='#5fa8ff',SLV='#cfd8ff',CYN='#5ff3ff',PNK='#ff4fa3',INK='#04060f',WHT='#fff';
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(4,6,15,.9)',sw:Math.max(3.5,sz*.2)},o));
function space(t,seed=3,tint='rgba(95,168,255,.16)'){bg('#02040c','#0b1633');glow(80,140,260,tint);glow(300,520,240,'rgba(207,216,255,.07)');stars(t,110,seed,1)}
function earth(x,y,r,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.8,'rgba(95,243,255,.25)');circ(x,y,r,'#1c6fd1','rgba(180,230,255,.9)',1.6);ctx.fillStyle='#3fae62';ctx.beginPath();ctx.ellipse(x-r*.25,y-r*.2,r*.38,r*.25,.5,0,TAU);ctx.ellipse(x+r*.3,y+r*.3,r*.26,r*.18,-.4,0,TAU);ctx.fill();ctx.restore()}
// Europa Clipper: cuerpo, dos paneles solares largos y antena parabólica
function clipper(x,y,s,rot,t){tr(x,y,s,rot,()=>{
  [-1,1].forEach(d=>{ctx.fillStyle='#1f3a8a';ctx.strokeStyle='#7fa0ff';ctx.lineWidth=1.2;ctx.fillRect(d*10-(d>0?0:70),-9,70,18);ctx.strokeRect(d*10-(d>0?0:70),-9,70,18);for(let i=1;i<7;i++)line(d*10-(d>0?0:70)+i*10,-9,d*10-(d>0?0:70)+i*10,9,'#7fa0ff',.8)});
  ctx.fillStyle='#d7dae6';rr(-12,-16,24,32,4);ctx.fill();ctx.fillStyle='#ffc83d';rr(-10,-20,20,6,2);ctx.fill();
  ctx.fillStyle='#eef1fb';ctx.strokeStyle='#8fa0d8';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(0,-26,15,6,0,0,TAU);ctx.fill();ctx.stroke();circ(0,-26,2,'#5ff3ff');
  const f=1+.25*Math.sin(t*20);glow(0,22,10*f,'rgba(255,170,60,.6)')})}
function jupiter(x,y,r,t,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.6,'rgba(255,170,90,.3)');ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();ctx.fillStyle='#d9a66a';ctx.fillRect(x-r,y-r,2*r,2*r);['#b9743f','#f1d3a0','#a8602f','#e8c48a','#c98a52'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(x-r,y-r+r*.28*i+Math.sin(t+i)*2,2*r,r*.16)});circ(x+r*.25,y+r*.25,r*.16,'#c0502a');ctx.restore();circ(x,y,r,null,'rgba(255,230,190,.7)',1.5)}
// Europa: luna helada con grietas; cut: corte con océano
function europa(x,y,r,t,o={}){ctx.save();glow(x,y,r*1.6,'rgba(190,220,255,.3)');circ(x,y,r,'#e8eef5','rgba(255,255,255,.9)',2);
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();ctx.strokeStyle='#b5683f';ctx.lineWidth=2.4;[[ -.6,-.3,.5,.4],[-.2,.5,.7,-.2],[.1,-.7,.3,.5],[-.7,.2,.2,.7]].forEach(c=>{ctx.beginPath();ctx.moveTo(x+c[0]*r,y+c[1]*r);ctx.quadraticCurveTo(x+(c[0]+c[2])*.5*r+8,y+(c[1]+c[3])*.5*r-8,x+c[2]*r,y+c[3]*r);ctx.stroke()});
  if(o.cut){ctx.fillStyle='#e8eef5';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.fillStyle='#2a73c9';ctx.beginPath();ctx.arc(x,y,r*.78,0,TAU);ctx.fill();for(let i=0;i<5;i++){circ(x-r*.4+i*r*.2,y-r*.1+Math.sin(t*2+i)*5,3+i%2,'rgba(255,255,255,.4)')}ctx.fillStyle='#6b5a4e';ctx.beginPath();ctx.arc(x,y,r*.42,0,TAU);ctx.fill();ctx.fillStyle='#c0743a';ctx.beginPath();ctx.arc(x,y,r*.18,0,TAU);ctx.fill()}
  ctx.restore();ctx.restore()}
