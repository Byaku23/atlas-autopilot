// ===== Reserva 38 · Cannabis en tumba siberiana — recursos =====
const GLD='#8fc86a',GLD2='#c8e8a0',RED2='#d8503a',CYN='#7fd0e0',INK='#0c140a',PNK='#ff6fa8',ORG='#ffb347';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(12,20,10,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(120,180,100,.14)'){bg('#0a120a','#223020');glow(80,140,260,tint);glow(300,520,240,'rgba(143,200,106,.08)');dust(t,40,'rgba(235,245,225,.3)',seed,6,1.2,.35)}
function leaf(x,y,s,t,rot=0,col='#5aa84a'){tr(x,y,s,rot,()=>{ctx.fillStyle=col;ctx.strokeStyle='#2a5a22';ctx.lineWidth=2;for(let i=-3;i<=3;i++){ctx.save();ctx.rotate(i*.32);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(7,-34,0,-62+Math.abs(i)*7);ctx.quadraticCurveTo(-7,-34,0,0);ctx.fill();ctx.stroke();ctx.restore()}ctx.strokeStyle='#3a6a2a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,34);ctx.stroke()})}
function seed(x,y,s,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle='#8a6a3a';ctx.strokeStyle='#4a3216';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,8,11,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#b89a5a';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(0,10);ctx.stroke()})}
function horse(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#9a6a3a';ctx.strokeStyle='#4a2f16';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,40,20,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(28,-10);ctx.lineTo(44,-44);ctx.lineTo(60,-36);ctx.lineTo(44,-4);ctx.fill();ctx.stroke();[-24,-10,14,28].forEach(p=>{ctx.fillRect(p-3,12,6,34)});circ(52,-38,2.4,INK)})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(143,200,106,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
