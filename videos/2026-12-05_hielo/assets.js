// ===== Reserva 35 · Genomas Edad de Hielo — recursos =====
const GLD='#9fc8e8',GLD2='#cfe6f8',RED2='#e0603f',CYN='#7fd0e0',INK='#0a1018',PNK='#ff6fa8',ORG='#ffb347';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,16,24,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(120,170,220,.16)'){bg('#0a1018','#1c2c3e');glow(80,140,260,tint);glow(300,520,240,'rgba(159,200,232,.08)');dust(t,40,'rgba(230,240,255,.35)',seed,6,1.2,.35)}
function dna(x,y,s,t,col=GLD2){tr(x,y,s,0,()=>{for(let i=0;i<14;i++){const yy=-80+i*12,a=Math.sin(t*2+i*.6)*28;ctx.strokeStyle='rgba(159,200,232,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-a,yy);ctx.lineTo(a,yy);ctx.stroke();circ(-a,yy,4,col);circ(a,yy,4,ORG)}})}
function person(x,y,s,t,col='#e8d8c0'){tr(x,y,s,0,()=>{circ(0,-24,10,col,'#7a6a50',2);ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(0,22);ctx.moveTo(0,-4);ctx.lineTo(-16,12);ctx.moveTo(0,-4);ctx.lineTo(16,12);ctx.moveTo(0,22);ctx.lineTo(-12,48);ctx.moveTo(0,22);ctx.lineTo(12,48);ctx.stroke()})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(159,200,232,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function arrowMap(c,a,b,k,col){const [x1,y1]=mapaPunto(c,a[0],a[1]),[x2,y2]=mapaPunto(c,b[0],b[1]);const x=x1+(x2-x1)*k,y=y1+(y2-y1)*k;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);circ(x,y,8,col,'#fff',2)}
