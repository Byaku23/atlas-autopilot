// ===== Reserva 46 · Ultraprocesados y cerebro — recursos =====
const PKB='#ff8fb0',ORG='#ffb347',GRN='#7fe0a0',RED2='#ff4d5d',CYN='#7fd0e0',INK='#0c0f1a',YEL='#ffd24d',PNK='#ff6fa8';
CAP.acc=ORG;
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(12,15,26,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(255,143,176,.12)'){bg('#0a0d18','#1b2038');glow(80,140,260,tint);glow(300,520,240,'rgba(127,208,224,.08)');dust(t,40,'rgba(230,235,255,.3)',seed,6,1.2,.35)}
function brain(x,y,s,t,act=1){tr(x,y,s,0,()=>{
 ctx.fillStyle=PKB;ctx.strokeStyle='#b85a7a';ctx.lineWidth=4;
 ctx.beginPath();ctx.ellipse(-8,0,95,70,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(-70,40,34,30,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.strokeStyle='#d46a8c';ctx.lineWidth=3;
 [[-50,-30,-10,-10],[0,-50,30,-20],[-60,10,-20,20],[10,10,50,0],[40,-40,70,-10],[-10,35,30,40]].forEach(c=>{ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.quadraticCurveTo((c[0]+c[2])/2,c[1]-18,c[2],c[3]);ctx.stroke()});
 // zona orbitofrontal (frente-abajo, a la derecha)
 const g=.25+.75*act;ctx.save();ctx.globalAlpha=g;glow(66,22,46,'rgba(255,210,77,.9)');ctx.fillStyle=YEL;ctx.beginPath();ctx.ellipse(66,22,22,16,.3,0,Math.PI*2);ctx.fill();ctx.restore()})}
function dots(x,y,n,hi,t,t0,col='#bcd'){const q=Math.min(n,Math.floor(Math.max(0,(t-t0))*24));for(let i=0;i<q;i++){const cx=x+(i%6)*44,cy=y+Math.floor(i/6)*44;ctx.fillStyle=(i<hi)?RED2:col;ctx.beginPath();ctx.arc(cx,cy-8,8,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(cx-12,cy+18);ctx.quadraticCurveTo(cx,cy-2,cx+12,cy+18);ctx.closePath();ctx.fill()}}
function bag(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=RED2;ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-40,-55);ctx.lineTo(40,-55);ctx.lineTo(46,55);ctx.lineTo(-46,55);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=YEL;ctx.beginPath();ctx.arc(0,0,22,0,Math.PI*2);ctx.fill();ctx.fillStyle=ORG;for(let i=-1;i<=1;i++)ctx.fillRect(-30,-50+i*0,60,6);ctx.fillRect(-34,34,68,8)})}
function apple(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=GRN;ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,6,46,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#5a3a20';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(4,-58);ctx.stroke();ctx.fillStyle='#3fae6a';ctx.beginPath();ctx.ellipse(18,-52,16,8,-.5,0,Math.PI*2);ctx.fill()})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,179,71,.35)');ctx.fillStyle=ORG;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
