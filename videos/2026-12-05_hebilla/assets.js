// ===== Reserva 45 · Hebilla esmaltada de Ucrania — recursos =====
const BRZ='#b5803a',BRZ2='#e0b066',TEAL='#2fb5a8',BLU='#2f6fd0',YEL='#f2c230',RED2='#d8452f',INK='#0d1512',CYN='#7fd0e0',PNK='#ff6fa8';
CAP.acc=BRZ2;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(13,21,18,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(47,181,168,.14)'){bg('#0a100e','#1a2a24');glow(80,140,260,tint);glow(300,520,240,'rgba(181,128,58,.1)');dust(t,40,'rgba(240,230,200,.3)',seed,6,1.2,.35)}
function buckle(x,y,s,t,rot=0){tr(x,y,s,rot,()=>{glow(0,0,110,'rgba(224,176,102,.25)');
 ctx.fillStyle=BRZ;ctx.strokeStyle='#6a4a20';ctx.lineWidth=4;rr(-60,-60,120,120,10);ctx.fill();ctx.stroke();
 ctx.fillStyle=TEAL;rr(-46,-46,40,40,4);ctx.fill();rr(6,6,40,40,4);ctx.fill();
 ctx.fillStyle=BLU;rr(6,-46,40,40,4);ctx.fill();
 ctx.fillStyle=YEL;rr(-46,6,40,40,4);ctx.fill();
 ctx.fillStyle=BRZ2;ctx.beginPath();ctx.arc(0,0,11,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#6a4a20';ctx.lineWidth=3;ctx.stroke()})}
function disc(x,y,r,s=1){tr(x,y,s,0,()=>{ctx.fillStyle=BRZ;ctx.strokeStyle='#6a4a20';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=BRZ2;ctx.beginPath();ctx.arc(0,0,r*.4,0,Math.PI*2);ctx.fill()})}
function strap(x,y,w,s=1){tr(x,y,s,0,()=>{ctx.fillStyle='#5a3a20';rr(-w/2,-12,w,24,4);ctx.fill();ctx.fillStyle=BRZ2;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.arc(i*w/6,0,4,0,Math.PI*2);ctx.fill()}})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(224,176,102,.35)');ctx.fillStyle=BRZ2;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
