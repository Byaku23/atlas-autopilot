// ===== Reserva 19 · Cleopatra — recursos (turquesa / oro / arena) =====
const GLD='#e8b04a',RED='#c8392b',BLU='#5fa8ff',CRM='#f5ecd0',INK='#0d0a14',CYN='#2fd0c0',PNK='#ff6fa8',WHT='#fff',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(10,15,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(47,208,192,.12)'){bg('#080a12','#12212a');glow(80,140,260,tint);glow(300,520,240,'rgba(200,57,43,.10)');dust(t,40,'rgba(245,236,208,.35)',seed,6,1.2,.35)}
// moneda con jinete esbelto. flip: giro
function crown(x,y,s,col='#ffd54f'){tr(x,y,s,0,()=>{ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,18);ctx.lineTo(-38,-20);ctx.lineTo(-18,0);ctx.lineTo(0,-28);ctx.lineTo(18,0);ctx.lineTo(38,-20);ctx.lineTo(34,18);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-28,4,RED);circ(-38,-20,3.5,RED);circ(38,-20,3.5,RED)})}
function scroll(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle=CRM;ctx.strokeStyle='#a98b4a';ctx.lineWidth=2;rr(-70,-46,140,92,8);ctx.fill();ctx.stroke();[-24,-8,8,24].forEach((yy,i)=>line(-50,yy,i%2?30:50,yy,'#a98b4a',2.5));ctx.fillStyle='#caa862';rr(-78,-54,16,108,8);ctx.fill();rr(62,-54,16,108,8);ctx.fill()})}

// serpiente (áspid) con capucha. rise 0..1: cuánto sale; big: escala
function snake(x,y,s,t,rise=1,col='#3c8a4a'){tr(x,y,s,0,()=>{ctx.lineCap='round';ctx.lineJoin='round';
  const L=70*rise;ctx.strokeStyle=col;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(0,0);for(let i=0;i<=20;i++){const k=i/20*L;ctx.lineTo(Math.sin(i*.55+t*3)*10*(i/20),-k)}ctx.stroke();
  ctx.strokeStyle='#8fe08a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-3,0);for(let i=0;i<=20;i++){const k=i/20*L;ctx.lineTo(Math.sin(i*.55+t*3)*10*(i/20)-3,-k)}ctx.stroke();
  const hx=Math.sin(20*.55+t*3)*10;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(hx,-L-8,15*Math.min(1,rise*2),11,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';circ(hx-5,-L-10,2.2,'#fff');circ(hx+5,-L-10,2.2,'#fff');circ(hx-5,-L-10,1,'#000');circ(hx+5,-L-10,1,'#000');
  if(rise>.8){ctx.strokeStyle=RED;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hx,-L-3);ctx.lineTo(hx+(Math.sin(t*14)>0?4:-4),-L+8);ctx.stroke()}})}
function basket(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  [[-22,-4,'#b4333f'],[0,-10,'#7a3fb0'],[22,-4,'#b4333f'],[-10,-18,'#7a3fb0'],[12,-18,'#b4333f']].forEach(f=>circ(f[0],f[1],13,f[2],'#fff3',1.2));
  ctx.fillStyle='#b98a4a';ctx.strokeStyle='#7a5410';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-48,0);ctx.lineTo(48,0);ctx.lineTo(38,44);ctx.lineTo(-38,44);ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<4;i++)line(-44+i*6,8+i*10,44-i*6,8+i*10,'#7a5410',1.6);for(let i=-3;i<=3;i++)line(i*12,0,i*10,44,'#7a5410',1.2)})}
function hairpin(x,y,s,t,rot=0){tr(x,y,s,rot,()=>{ctx.strokeStyle=GLD;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,-70);ctx.lineTo(-6,50);ctx.moveTo(6,-70);ctx.lineTo(6,50);ctx.stroke();circ(0,-74,9,GLD,'#fff3b0',2);glow(0,-74,26,'rgba(232,176,74,.5)')})}
function arm(x,y,s,t,marks=0){tr(x,y,s,0,()=>{ctx.fillStyle='#d9a47c';ctx.strokeStyle='#a87650';ctx.lineWidth=3;rr(-110,-34,220,68,34);ctx.fill();ctx.stroke();ctx.fillStyle='#d9a47c';rr(96,-26,38,52,18);ctx.fill();ctx.stroke();
  if(marks>0){[[-12,-6],[8,6]].forEach((m,i)=>{const k=eb((marks-i*.12)/.3);if(k>0){ctx.globalAlpha=1;circ(m[0],m[1],5*k,'#a01c28','#ffb0b0',1.5)}})}})}
function jar(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#e6c46a';ctx.strokeStyle='#fff3b0';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-14,-34);ctx.lineTo(14,-34);ctx.lineTo(16,-24);ctx.quadraticCurveTo(38,-6,28,28);ctx.quadraticCurveTo(0,44,-28,28);ctx.quadraticCurveTo(-38,-6,-16,-24);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=GRN;ctx.beginPath();ctx.ellipse(0,-34,14,5,0,0,TAU);ctx.fill()})}
function sarc(x,y,s,t,col,lab){tr(x,y,s,0,()=>{glow(0,0,70,col+'44');ctx.fillStyle=col;ctx.strokeStyle='#fff3b0';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-22,-70);ctx.quadraticCurveTo(0,-84,22,-70);ctx.lineTo(30,50);ctx.quadraticCurveTo(0,64,-30,50);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-52,13,'#f1d3b0','#fff3b0',1.5);ctx.strokeStyle='#0d0a14';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-20,-24+i*18);ctx.lineTo(20,-24+i*18);ctx.stroke()}})}
