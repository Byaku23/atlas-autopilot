// ===== Reserva 44 · Terremoto en Marte — recursos =====
const RUS='#c1440e',SND='#e8a468',SND2='#ffc58a',RED2='#ff4d3d',CYN='#7fd0e0',INK='#1a0b08',PNK='#ff6fa8',YEL='#ffd24d';
CAP.acc=SND2;
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(26,11,8,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(193,68,14,.18)'){bg('#14080a','#33150e');glow(80,140,260,tint);glow(300,520,240,'rgba(232,164,104,.08)');dust(t,40,'rgba(255,200,150,.3)',seed,6,1.2,.35)}
function planet(x,y,r,t,scar=1){tr(x,y,1,0,()=>{const g=ctx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#e6824a');g.addColorStop(.6,RUS);g.addColorStop(1,'#5a1c0a');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(90,28,10,.35)';[[.3,.45,.2],[.5,-.35,.14],[-.5,-.3,.16],[-.1,-.6,.1]].forEach(c=>{ctx.beginPath();ctx.arc(c[0]*r,c[1]*r,c[2]*r,0,Math.PI*2);ctx.fill()});
 if(scar){ctx.strokeStyle='#2a0c06';ctx.lineWidth=Math.max(3,r*.07);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-r*.6,r*.3);ctx.quadraticCurveTo(-r*.1,r*.05,r*.55,r*.1);ctx.stroke()}})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,164,104,.35)');ctx.fillStyle=SND;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function ground(y,t){ctx.fillStyle='#3a1a10';ctx.fillRect(0,y,360,640-y);ctx.fillStyle='#6a2e18';ctx.fillRect(0,y,360,12);
 ctx.strokeStyle='rgba(255,180,120,.15)';ctx.lineWidth=2;for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(0,y+i*50);ctx.lineTo(360,y+i*50);ctx.stroke()}}
function cross(x,y,s,col,w){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-s,y-s);ctx.lineTo(x+s,y+s);ctx.moveTo(x+s,y-s);ctx.lineTo(x-s,y+s);ctx.stroke();ctx.restore()}
