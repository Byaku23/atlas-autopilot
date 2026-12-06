// ===== Reserva 39 · Linajes en cuevas del sur de China — recursos =====
const GLD='#d8b070',GLD2='#f0d4a0',RED2='#d8503a',CYN='#7fd0e0',INK='#140e08',PNK='#ff6fa8',ORG='#ffb347',TOO='#f2ecda';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(20,14,8,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(200,150,90,.14)'){bg('#120e0a','#342a22');glow(80,140,260,tint);glow(300,520,240,'rgba(216,176,112,.08)');dust(t,40,'rgba(240,230,215,.3)',seed,6,1.2,.35)}
function tooth(x,y,s,t,rot=0,col=TOO){tr(x,y,s,rot,()=>{ctx.fillStyle=col;ctx.strokeStyle='#a89a78';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-30,-34);ctx.quadraticCurveTo(0,-48,30,-34);ctx.quadraticCurveTo(38,-6,24,30);ctx.quadraticCurveTo(18,56,8,50);ctx.quadraticCurveTo(0,22,-8,50);ctx.quadraticCurveTo(-18,56,-24,30);ctx.quadraticCurveTo(-38,-6,-30,-34);ctx.closePath();ctx.fill();ctx.stroke()})}
function branch(x,y,s,t,k=1){tr(x,y,s,0,()=>{ctx.strokeStyle=GLD2;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,80);ctx.lineTo(0,10);ctx.lineTo(-60,-40*k);ctx.moveTo(0,10);ctx.lineTo(60,-40*k);ctx.stroke();circ(-60,-40*k,12,ORG,'#fff',2);circ(60,-40*k,12,CYN,'#fff',2)})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(216,176,112,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
