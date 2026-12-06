// ===== Reserva 49 · Planeta oculto en imágenes del Webb — recursos =====
const CYN='#6fd0ff',CYN2='#b8e8ff',GLD='#ffd24d',RED2='#ff5a6a',VIO='#a58bff',INK='#070a1c',PNK='#ff6fa8',ORG='#ffb347';
CAP.acc=CYN2;
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(7,10,28,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(111,208,255,.12)'){bg('#05071a','#141c3a');glow(80,140,260,tint);glow(300,520,240,'rgba(165,139,255,.08)');stars&&stars(t);dust(t,30,'rgba(220,235,255,.3)',seed,6,1.2,.35)}
function star(x,y,amt,t){const r=14+amt*10;glow(x,y,40+amt*170+4*Math.sin(t*3),'rgba(255,240,200,'+(.25+.55*amt)+')');
 ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 if(amt>.05){ctx.save();ctx.globalAlpha=.55*amt;ctx.strokeStyle='#fff6d8';ctx.lineWidth=3;for(let i=0;i<4;i++){const a=i*Math.PI/2+.3;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.lineTo(x+Math.cos(a)*(r+60*amt),y+Math.sin(a)*(r+60*amt));ctx.stroke()}ctx.restore()}}
function planetOrb(x,y,r,vis){ctx.save();ctx.globalAlpha=vis;const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#ffd0a0');g.addColorStop(.6,'#d8743a');g.addColorStop(1,'#6a2a1a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle=GLD;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+8,0,Math.PI*2);ctx.stroke();ctx.restore()}
function mirror(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle=GLD;ctx.strokeStyle='#8a6a10';ctx.lineWidth=2;const h=(cx,cy)=>{ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;ctx.lineTo(cx+Math.cos(a)*22,cy+Math.sin(a)*22)}ctx.closePath();ctx.fill();ctx.stroke()};
 [[0,-40],[-38,-20],[38,-20],[-38,22],[38,22],[0,44],[0,2]].forEach(p=>h(p[0],p[1]))})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(111,208,255,.35)');ctx.fillStyle=CYN;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
