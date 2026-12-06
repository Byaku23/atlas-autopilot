// ===== Reserva 48 · Gorilas y escalera viva — recursos =====
const GRN='#7fd08a',GRN2='#b6f0b8',YEL='#ffd24d',RED2='#ff5a4d',CYN='#7fd0e0',INK='#0b1410',PNK='#ff6fa8',BRN='#7a5a3a';
CAP.acc=YEL;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(11,20,16,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(127,208,138,.12)'){bg('#09120d','#173022');glow(80,140,260,tint);glow(300,520,240,'rgba(255,210,77,.07)');dust(t,40,'rgba(220,255,225,.3)',seed,6,1.2,.35)}
function gor4(x,y,s,fl=1,col='#3c3c46'){tr(x,y,s*fl,0,()=>{ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(26,10);ctx.lineTo(30,44);ctx.moveTo(-30,14);ctx.lineTo(-34,44);ctx.stroke();
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,50,32,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(46,-12,19,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#6a6a76';ctx.beginPath();ctx.ellipse(52,-8,11,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(50,-16,3,0,Math.PI*2);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(51,-16,1.5,0,Math.PI*2);ctx.fill()})}
function gorUp(x,y,s,reach=0,fl=1,col='#4a3a38'){tr(x,y,s*fl,0,()=>{ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(-12,28);ctx.lineTo(-14,58);ctx.moveTo(12,28);ctx.lineTo(14,58);
 ctx.moveTo(14,-18);ctx.quadraticCurveTo(30+reach*10,-40-reach*40,26+reach*14,-52-reach*70);ctx.moveTo(-14,-18);ctx.lineTo(-30,10);ctx.stroke();
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,28,42,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(2,-52,17,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#7a6a68';ctx.beginPath();ctx.ellipse(8,-48,10,9,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(8,-56,3,0,Math.PI*2);ctx.fill()})}
function tree(x,y,s,t,branch=1){tr(x,y,s,0,()=>{ctx.fillStyle=BRN;ctx.fillRect(-14,-10,28,260);ctx.strokeStyle=BRN;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(10,20);ctx.lineTo(95,-30);ctx.stroke();
 ctx.fillStyle='#2f8a4a';[[-30,-40,50],[20,-70,55],[-10,-100,48]].forEach(c=>{ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,Math.PI*2);ctx.fill()});
 if(branch>0){ctx.fillStyle='#ff9a3c';ctx.beginPath();ctx.arc(95,-28,9,0,Math.PI*2);ctx.fill();ctx.fillStyle='#2f8a4a';ctx.beginPath();ctx.ellipse(100,-40,12,6,-.5,0,Math.PI*2);ctx.fill()}})}
function fence(x,y,w,t){ctx.strokeStyle='#cfd6dc';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.moveTo(x,y+22);ctx.lineTo(x+w,y+22);ctx.stroke();
 for(let i=0;i<=w;i+=40){ctx.fillStyle='#8a8f96';ctx.fillRect(x+i-3,y-10,6,50)}
 ctx.strokeStyle=YEL;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<w;i+=16){ctx.lineTo(x+i,y+11+((Math.floor(t*14+i/16))%2?-8:8))}ctx.stroke()}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,210,77,.35)');ctx.fillStyle=YEL;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
