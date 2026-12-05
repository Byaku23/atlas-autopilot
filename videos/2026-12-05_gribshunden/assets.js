// ===== Reserva 04 · Gribshunden — azul marino / fuego =====
CAP.acc='#ffb347';
const FR='#ff7a2f',AM='#ffb347',GD='#e0b04a',CU='#d98a52',NV='#12304f',INK='#050d1a',CR='#f5e6c8',WH='#ffffff',SEA='#1c5a86';
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(5,13,26,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#050d1a','#12304f');glow(180,140,260,'rgba(255,179,71,.08)');glow(180,600,260,'rgba(28,90,134,.4)');dust(t,40,'rgba(245,230,200,.45)',seed,6,1.2,.35)}
function flames(x,y,s,t,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;for(let i=0;i<5;i++){const h=26+10*Math.sin(t*9+i*2),w=11;const xx=(i-2)*13;ctx.beginPath();ctx.moveTo(xx-w,0);ctx.quadraticCurveTo(xx-w,-h*.6,xx+Math.sin(t*7+i)*4,-h);ctx.quadraticCurveTo(xx+w,-h*.6,xx+w,0);ctx.closePath();ctx.fillStyle=i%2?FR:AM;ctx.fill()}glow(0,-16,46,'rgba(255,140,40,.35)')})}
// barco medieval. o:{fire,t,castle}
function ship(x,y,s,rot,o={}){tr(x,y,s,rot,()=>{
  ctx.fillStyle='#3a2616';ctx.strokeStyle='#c89b5a';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(-76,-6);ctx.lineTo(76,-6);ctx.lineTo(56,28);ctx.lineTo(-56,28);ctx.closePath();ctx.fill();ctx.stroke();
  const cg=o.castle?'#ffd27a':'#6b4a2c';ctx.fillStyle=cg;ctx.strokeStyle='#c89b5a';
  rr(46,-34,30,30);ctx.beginPath();rr(46,-34,30,30,4);ctx.fillStyle=cg;ctx.fill();ctx.stroke();ctx.beginPath();rr(-78,-42,32,38,4);ctx.fill();ctx.stroke();
  [[46,-34],[56,-34],[66,-34],[-78,-42],[-68,-42],[-58,-42]].forEach(([a,b])=>{ctx.fillRect(a,b-6,6,6)});
  line(0,-6,0,-96,'#c89b5a',3);
  ctx.beginPath();ctx.moveTo(-34,-90);ctx.quadraticCurveTo(0,-76,34,-90);ctx.lineTo(28,-22);ctx.quadraticCurveTo(0,-12,-28,-22);ctx.closePath();ctx.fillStyle=CR;ctx.fill();ctx.strokeStyle='#c89b5a';ctx.stroke();
  poly([[0,-96],[24,-90],[0,-82]],'#b3202e');
  if(o.fire){flames(-30,-6,1.1,o.t||0,o.fire);flames(30,-10,1.3,(o.t||0)+1,o.fire);flames(0,-70,.9,(o.t||0)+2,o.fire)}})}
function anchorI(x,y,s,col=CR){tr(x,y,s,0,()=>{circ(0,-26,6,null,col,3);line(0,-20,0,26,col,3.5);line(-12,-10,12,-10,col,3);ctx.strokeStyle=col;ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,12,22,.15,Math.PI-.15);ctx.stroke()})}
function mail(x,y,w,h,s,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.save();ctx.beginPath();rr(-w/2,-h/2,w,h,14);ctx.fillStyle='#4a2a18';ctx.fill();ctx.clip();
  for(let r=0;r<Math.ceil(h/13)+1;r++)for(let c=0;c<Math.ceil(w/16)+1;c++){const cx=-w/2+c*16+(r%2?8:0),cy=-h/2+r*13;ctx.strokeStyle=(r+c)%3?CU:'#f0b27a';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(cx,cy,7,0,TAU);ctx.stroke()}ctx.restore();
  ctx.beginPath();rr(-w/2,-h/2,w,h,14);ctx.strokeStyle='#f0b27a';ctx.lineWidth=2.6;ctx.stroke()})}
function sword(x,y,s,rot=0,col=CR){tr(x,y,s,rot,()=>{poly([[-5,-60],[5,-60],[7,20],[-7,20]],'#cfd8dc','#fff',1.5);ctx.fillStyle=GD;rr(-22,20,44,8,3);ctx.fill();ctx.fillRect(-4,28,8,22);circ(0,54,6,GD)})}
function cannon(x,y,s,rec=0){tr(x,y,s,0,()=>{tr(rec*-10,0,1,0,()=>{ctx.beginPath();rr(-52,-18,96,34,12);ctx.fillStyle='#2b3a46';ctx.fill();ctx.strokeStyle='#8aa0ad';ctx.lineWidth=2.4;ctx.stroke();ctx.fillStyle='#8aa0ad';ctx.fillRect(40,-22,12,42);circ(-52,0,9,'#2b3a46','#8aa0ad',2)});circ(-30,30,20,'#4a2a18','#c89b5a',3);circ(14,30,20,'#4a2a18','#c89b5a',3)})}
function recycle(x,y,s,rot){tr(x,y,s,rot,()=>{ctx.strokeStyle=AM;ctx.lineWidth=7;ctx.lineCap='round';[0,Math.PI].forEach(o=>{ctx.beginPath();ctx.arc(0,0,34,o+.3,o+Math.PI-.5);ctx.stroke();const a=o+Math.PI-.5;const ex=Math.cos(a)*34,ey=Math.sin(a)*34;poly([[ex,ey],[ex+Math.cos(a+1.9)*16,ey+Math.sin(a+1.9)*16],[ex+Math.cos(a-.4+1.2)*20,ey+Math.sin(a-.4+1.2)*20]],AM)})})}
function crown(x,y,s,rot=0){tr(x,y,s,rot,()=>{poly([[-26,0],[-30,-28],[-14,-14],[0,-36],[14,-14],[30,-28],[26,0]],GD,'#fff3b0',1.6);ctx.fillStyle='#b8862a';ctx.fillRect(-26,-5,52,5);circ(0,-12,3.5,'#b3202e')})}
function seaB(y,t,a=1){ctx.save();ctx.globalAlpha*=a;ctx.beginPath();ctx.moveTo(0,640);ctx.lineTo(0,y);for(let x=0;x<=360;x+=10)ctx.lineTo(x,y+Math.sin(x*.045+t*2)*4);ctx.lineTo(360,640);ctx.closePath();const g=ctx.createLinearGradient(0,y,0,640);g.addColorStop(0,'rgba(28,90,134,.85)');g.addColorStop(1,'rgba(5,13,26,.95)');ctx.fillStyle=g;ctx.fill();ctx.restore()}
