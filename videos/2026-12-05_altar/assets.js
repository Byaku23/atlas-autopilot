// ===== Reserva 37 · Piedra del altar de Stonehenge — recursos =====
const GLD='#b8c8a0',GLD2='#dbe8c4',RED2='#d8503a',CYN='#7fd0e0',INK='#101410',PNK='#ff6fa8',ORG='#ffb347',STN='#8a8f86';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(16,20,16,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(140,170,120,.14)'){bg('#0e120e','#2a3228');glow(80,140,260,tint);glow(300,520,240,'rgba(184,200,160,.08)');dust(t,40,'rgba(235,240,225,.3)',seed,6,1.2,.35)}
function stone(x,y,s,t,col=STN,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle=col;ctx.strokeStyle='#4a4f46';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-34,90);ctx.lineTo(-40,-60);ctx.lineTo(-18,-92);ctx.lineTo(28,-86);ctx.lineTo(42,-40);ctx.lineTo(38,90);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(60,64,56,.6)';ctx.lineWidth=2;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-38,-50+i*26);ctx.lineTo(40,-44+i*26);ctx.stroke()}})}
function xmark(x,y,s,t,col=RED2){tr(x,y,s,0,()=>{ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-14,-14);ctx.lineTo(14,14);ctx.moveTo(14,-14);ctx.lineTo(-14,14);ctx.stroke()})}
function print_(x,y,s,t){tr(x,y,s,0,()=>{ctx.strokeStyle=GLD2;ctx.lineWidth=3;for(let i=1;i<=6;i++){ctx.beginPath();ctx.ellipse(0,0,10+i*9,14+i*11,0,Math.PI*(.15+i*.03),Math.PI*(1.85-i*.02));ctx.stroke()}})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(184,200,160,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function arrowMap(c,a,b,k,col){const [x1,y1]=mapaPunto(c,a[0],a[1]),[x2,y2]=mapaPunto(c,b[0],b[1]);const x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);circ(x,y,8,col,'#fff',2)}
