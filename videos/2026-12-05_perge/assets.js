// ===== Reserva 34 · Estatua de Perge — recursos =====
const GLD='#d9b86a',GLD2='#f0d68a',RED2='#d8452f',CYN='#7fd0e0',INK='#140f0a',MRB='#ece6da',PNK='#ff6fa8';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(20,15,10,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(120,170,200,.14)'){bg('#0e1216','#2a3238');glow(80,140,260,tint);glow(300,520,240,'rgba(217,184,106,.08)');dust(t,40,'rgba(240,235,220,.3)',seed,6,1.2,.35)}
function statue(x,y,s,t,hl=0){tr(x,y,s,0,()=>{ctx.fillStyle=MRB;ctx.strokeStyle='#9a917e';ctx.lineWidth=3;
 rr(-46,150,92,26,4);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(-26,-40);ctx.lineTo(26,-40);ctx.lineTo(42,150);ctx.lineTo(-42,150);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.strokeStyle='#b9b09a';ctx.lineWidth=2;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*9,-10);ctx.quadraticCurveTo(i*14,60,i*17,146);ctx.stroke()}
 ctx.strokeStyle='#9a917e';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,-66,24,28,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 [-1,1].forEach(d=>{ctx.beginPath();ctx.moveTo(d*22,-60);ctx.quadraticCurveTo(d*34,-20,d*30,10);ctx.lineWidth=7;ctx.strokeStyle='#cfc7b4';ctx.stroke()});
 if(hl>0){ctx.save();ctx.globalAlpha=hl;ctx.strokeStyle=GLD2;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,40,70,150,0,0,Math.PI*2);ctx.stroke();ctx.restore()}})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(217,184,106,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
