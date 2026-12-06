// ===== Reserva 28 · Papas lunares — recursos =====
const GLD='#e8c76a',GLD2='#f2d581',RED2='#e0503a',CYN='#7fe0d0',INK='#0b0f1e',CRM='#f5ecd0',PNK='#ff6fa8',GRN='#6bbf59',POT='#c9a46a',MN='#b9bcc6';
CAP.acc=GLD;
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(11,15,30,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(120,140,220,.16)'){bg('#080c1a','#1d2440');glow(80,140,260,tint);glow(300,520,240,'rgba(232,199,106,.08)');stars(t);dust(t,30,'rgba(245,236,208,.3)',seed,6,1.2,.35)}
function moon(x,y,r,t){circ(x,y,r,MN,'#8a8d99',3);[[-.3,-.2,.22],[.25,.1,.18],[-.1,.4,.14],[.35,-.35,.1]].forEach(c=>circ(x+c[0]*r,y+c[1]*r,c[2]*r,'#9a9da9'));}
function potato(x,y,s,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle=POT;ctx.strokeStyle='#8a6a34';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,36,26,0,0,Math.PI*2);ctx.fill();ctx.stroke();[[-14,-6],[8,8],[14,-10],[-4,10]].forEach(p=>circ(p[0],p[1],2.5,'#8a6a34'))})}
// maceta con polvo gris. o:{h:altura de planta 0..1,raq:bool,col}
function pot(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  const h=o.h||0;if(h>0){ctx.strokeStyle=o.raq?'#7a8a4a':GRN;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-50*h*(o.raq?.5:1));ctx.stroke();[-1,1].forEach(d=>{ctx.fillStyle=o.raq?'#7a8a4a':GRN;ctx.beginPath();ctx.ellipse(d*14,-40*h*(o.raq?.5:1),13*(o.raq?.6:1),6*(o.raq?.6:1),d*.5,0,Math.PI*2);ctx.fill()})}
  ctx.fillStyle='#8a4a2a';ctx.beginPath();ctx.moveTo(-34,0);ctx.lineTo(34,0);ctx.lineTo(26,44);ctx.lineTo(-26,44);ctx.closePath();ctx.fill();
  ctx.fillStyle=o.col||'#a5a8b3';ctx.beginPath();ctx.ellipse(0,0,34,8,0,0,Math.PI*2);ctx.fill()})}
function worm(x,y,s,t){tr(x,y,s,0,()=>{ctx.strokeStyle='#d98a8a';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=30;i++){const xx=-40+i*2.7,yy=Math.sin(i*.5+t*5)*8;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();circ(38,Math.sin(15.5+t*5)*8-0,2.4,INK)})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,199,106,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function pie(x,y,r,a,col1,col2,t){tr(x,y,1,0,()=>{ctx.fillStyle=col1;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,-Math.PI/2,-Math.PI/2+Math.PI*2*a);ctx.closePath();ctx.fill();ctx.fillStyle=col2;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,-Math.PI/2+Math.PI*2*a,Math.PI*1.5);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()})}
