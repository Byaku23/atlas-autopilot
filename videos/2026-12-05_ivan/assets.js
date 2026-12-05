// ===== Reserva 02 · Iván el Terrible y sus esposas — rojo/oro ruso =====
CAP.acc='#e8b84a';
const GL='#e8b84a',RD='#b3202e',DK='#1a0508',CR='#f5e6c8',WN='#7a1f2a',GR='#8fb8a0',INK='#0d0306';
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(13,3,6,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#14040a','#3a0d12');glow(180,120,260,'rgba(232,184,74,.10)');glow(180,600,260,'rgba(179,32,46,.25)');dust(t,40,'rgba(245,230,200,.5)',seed,6,1.2,.35)}
// silueta de esposa con kokoshnik (sin rostro). o:{col,ring,a}
function wife(x,y,s,o={}){ctx.save();ctx.globalAlpha*=o.a===undefined?1:o.a;tr(x,y,s,o.rot||0,()=>{
  const col=o.col||'#2a0a12',rim=o.rim||GL;
  if(o.dash){ctx.setLineDash([5,4])}
  ctx.beginPath();ctx.moveTo(-26,60);ctx.bezierCurveTo(-30,20,-16,6,-10,2);ctx.lineTo(10,2);ctx.bezierCurveTo(16,6,30,20,26,60);ctx.closePath();ctx.fillStyle=o.dash?'rgba(0,0,0,0)':col;ctx.fill();ctx.strokeStyle=rim;ctx.lineWidth=2;ctx.stroke();
  circ(0,-12,12,o.dash?null:col,rim,2);
  ctx.beginPath();ctx.moveTo(-14,-18);ctx.lineTo(-10,-40);ctx.lineTo(-4,-30);ctx.lineTo(0,-46);ctx.lineTo(4,-30);ctx.lineTo(10,-40);ctx.lineTo(14,-18);ctx.closePath();ctx.fillStyle=o.dash?'rgba(0,0,0,0)':GL;ctx.fill();ctx.strokeStyle='#fff3b0';ctx.lineWidth=1.2;ctx.stroke();
  ctx.setLineDash([]);if(o.hero)glow(0,10,70,'rgba(232,184,74,.35)')});ctx.restore()}
function crownI(x,y,s,rot=0){tr(x,y,s,rot,()=>{poly([[-26,0],[-30,-28],[-14,-14],[0,-36],[14,-14],[30,-28],[26,0]],GL,'#fff3b0',1.6);ctx.fillStyle='#b8862a';ctx.fillRect(-26,-5,52,5);circ(0,-12,3.5,RD);circ(-15,-8,2.6,RD);circ(15,-8,2.6,RD)})}
function card(x,y,w,h,rim=GL,fill='#2a0a12'){ctx.beginPath();rr(x-w/2,y-h/2,w,h,14);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=rim;ctx.lineWidth=2.4;ctx.stroke()}
function roman(i){return ['I','II','III','IV','V','VI','VII','VIII'][i]}
function flask(x,y,s,t,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;glow(0,0,50,'rgba(180,200,210,.35)');ctx.beginPath();ctx.moveTo(-6,-28);ctx.lineTo(6,-28);ctx.lineTo(6,-10);ctx.lineTo(22,18);ctx.quadraticCurveTo(24,28,14,28);ctx.lineTo(-14,28);ctx.quadraticCurveTo(-24,28,-22,18);ctx.lineTo(-6,-10);ctx.closePath();ctx.fillStyle='rgba(245,230,200,.15)';ctx.fill();ctx.strokeStyle=CR;ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.clip();const g=ctx.createLinearGradient(0,4,0,28);g.addColorStop(0,'#dfe6ea');g.addColorStop(1,'#8c99a2');ctx.fillStyle=g;ctx.fillRect(-26,6+Math.sin(t*3)*1.5,52,30);ctx.restore();for(let i=0;i<3;i++)circ(-6+i*6,20+Math.sin(t*3+i)*2,3,'#fff')})}
function church(x,y,s,col=CR,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.fillRect(-26,-6,52,40);ctx.beginPath();ctx.moveTo(-20,-6);ctx.quadraticCurveTo(0,-50,20,-6);ctx.closePath();ctx.fill();ctx.fillStyle=GL;ctx.beginPath();ctx.arc(0,-34,6,0,TAU);ctx.fill();line(0,-40,0,-52,GL,2);line(-4,-47,4,-47,GL,2);ctx.fillStyle=WN;rr(-7,12,14,22,7);ctx.fill()})}
