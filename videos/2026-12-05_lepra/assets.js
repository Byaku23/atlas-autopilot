// ===== Reserva 41 · Lepra en barco funerario — recursos =====
const GLD='#c8a860',GLD2='#ecd490',RED2='#d8503a',CYN='#7fd0e0',INK='#0e0c08',PNK='#ff6fa8',ORG='#ffb347',WOD='#8a5a30';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(14,12,8,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(180,150,90,.14)'){bg('#100e0a','#322a20');glow(80,140,260,tint);glow(300,520,240,'rgba(200,168,96,.08)');dust(t,40,'rgba(240,230,210,.3)',seed,6,1.2,.35)}
function boat(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle=WOD;ctx.strokeStyle='#3a2410';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-100,-10);ctx.quadraticCurveTo(-90,40,-50,46);ctx.lineTo(50,46);ctx.quadraticCurveTo(90,40,100,-10);ctx.quadraticCurveTo(0,10,-100,-10);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#5a3a18';ctx.lineWidth=2;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*26,0);ctx.lineTo(i*22,44);ctx.stroke()}})}
function throne(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#a07040';ctx.strokeStyle='#4a2a10';ctx.lineWidth=3;rr(-26,-14,52,36,4);ctx.fill();ctx.stroke();rr(-26,-62,52,50,6);ctx.fill();ctx.stroke();ctx.fillRect(-24,22,6,28);ctx.fillRect(18,22,6,28)})}
function basin(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#c89040';ctx.strokeStyle='#6a4a18';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,38,12,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-38,0);ctx.quadraticCurveTo(0,44,38,0);ctx.fill();ctx.stroke()})}
function stool(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#b08850';ctx.strokeStyle='#4a2a10';ctx.lineWidth=3;rr(-30,-10,60,14,3);ctx.fill();ctx.stroke();ctx.fillRect(-26,4,8,30);ctx.fillRect(18,4,8,30);txt('ᚠᚢᚦ',0,-3,11,'#4a2a10',{wt:'900'})})}
function belt(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#6a4a2a';ctx.strokeStyle='#2a1a08';ctx.lineWidth=3;rr(-44,-8,88,16,4);ctx.fill();ctx.stroke();ctx.fillStyle='#d8b040';rr(-12,-12,24,24,4);ctx.fill();ctx.stroke()})}
function arrowMap(c,a,b,k,col){const [x1,y1]=mapaPunto(c,a[0],a[1]),[x2,y2]=mapaPunto(c,b[0],b[1]);const x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);circ(x,y,8,col,'#fff',2)}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(200,168,96,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
