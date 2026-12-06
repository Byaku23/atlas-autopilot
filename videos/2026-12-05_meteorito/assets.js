// ===== Reserva 47 · Meteorito marciano Teghaza 001 — recursos =====
const SND='#e0b070',SND2='#ffd9a0',RUS='#c1440e',RED2='#ff5a3d',CYN='#7fd0e0',INK='#0e0a10',YEL='#ffd24d',PNK='#ff6fa8',BLU='#6fb8ff';
CAP.acc=SND2;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(14,10,16,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(193,68,14,.16)'){bg('#100a0e','#2c1812');glow(80,140,260,tint);glow(300,520,240,'rgba(224,176,112,.08)');dust(t,40,'rgba(255,210,160,.3)',seed,6,1.2,.35)}
function rock(x,y,s,t,wet=0){tr(x,y,s,0,()=>{ctx.fillStyle='#2a2220';ctx.strokeStyle='#5a463a';ctx.lineWidth=4;ctx.beginPath();
 const p=[[-70,10],[-50,-45],[-5,-62],[45,-48],[72,-5],[58,42],[10,58],[-45,48]];ctx.moveTo(p[0][0],p[0][1]);p.slice(1).forEach(q=>ctx.lineTo(q[0],q[1]));ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#4a3a30';[[ -25,-15,10],[20,-25,8],[25,20,12],[-30,25,7]].forEach(c=>{ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,Math.PI*2);ctx.fill()});
 ctx.strokeStyle='#8a6a50';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-40,-30);ctx.lineTo(-5,0);ctx.lineTo(30,-10);ctx.stroke();
 if(wet>0){ctx.save();ctx.globalAlpha=wet;ctx.fillStyle=BLU;for(let i=0;i<5;i++){const yy=((t*60+i*37)%90)-45;ctx.beginPath();ctx.arc(-40+i*22,yy-60,5,0,Math.PI*2);ctx.fill()}ctx.restore()}})}
function planet(x,y,r,t){tr(x,y,1,0,()=>{const g=ctx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#e6824a');g.addColorStop(.6,RUS);g.addColorStop(1,'#5a1c0a');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.fillStyle='rgba(90,28,10,.35)';[[.3,.45,.2],[.5,-.35,.14],[-.5,-.3,.16],[-.1,-.6,.1]].forEach(c=>{ctx.beginPath();ctx.arc(c[0]*r,c[1]*r,c[2]*r,0,Math.PI*2);ctx.fill()})})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(224,176,112,.35)');ctx.fillStyle=SND;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
