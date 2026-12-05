// ===== Reserva 06 · Estrella de Belén (Kepler) — noche azul/oro =====
CAP.acc='#ffd54a';
const GL='#ffd54a',PL='#9fb4ff',VI='#b58cff',INK='#03040e',CR='#f5ecd0',RD='#ff7b8a';
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(3,4,14,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=3){bg('#050818','#1a1f4a');glow(180,150,260,'rgba(159,180,255,.12)');glow(180,600,240,'rgba(181,140,255,.10)');stars(t,110,seed,1)}
function star(x,y,r,rot=0,col=GL){tr(x,y,1,rot,()=>{glow(0,0,r*3,'rgba(255,213,74,.35)');ctx.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,rr_=i%2?r*.28:(i%4===0?r:r*.7);ctx.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_)}ctx.closePath();ctx.fillStyle=col;ctx.fill();circ(0,0,r*.2,'#fff')})}
function planet(x,y,r,col,ring=0,band=0){ctx.save();glow(x,y,r*2.2,'rgba(255,255,255,.12)');if(ring){ctx.strokeStyle='rgba(245,236,208,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,r*1.8,r*.5,-.25,0,TAU);ctx.stroke()}
  const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,'#10142e');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
  if(band){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();ctx.strokeStyle='rgba(120,70,30,.45)';ctx.lineWidth=3;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(x-r,y+i*r*.4);ctx.lineTo(x+r,y+i*r*.4);ctx.stroke()}ctx.restore()}
  if(ring){ctx.strokeStyle='rgba(245,236,208,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,r*1.8,r*.5,-.25,.1,Math.PI-.1);ctx.stroke()}ctx.restore()}
function keplerBust(x,y,s,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.beginPath();ctx.moveTo(-40,64);ctx.bezierCurveTo(-42,24,-20,12,-12,8);ctx.lineTo(12,8);ctx.bezierCurveTo(20,12,42,24,40,64);ctx.closePath();ctx.fillStyle='#1a1f4a';ctx.fill();ctx.strokeStyle=PL;ctx.lineWidth=2.4;ctx.stroke();
  ctx.fillStyle=CR;ctx.beginPath();ctx.ellipse(0,10,24,8,0,0,TAU);ctx.fill();circ(0,-8,15,'#1a1f4a',PL,2.4);ctx.fillStyle='#10142e';ctx.beginPath();ctx.ellipse(0,-20,17,8,0,Math.PI,TAU);ctx.fill();ctx.strokeStyle=PL;ctx.lineWidth=2;ctx.stroke()})}
function telescope(x,y,s,rot=-.5){tr(x,y,s,rot,()=>{ctx.fillStyle='#8aa0ff';rr(-40,-8,80,16,5);ctx.fill();ctx.fillStyle=GL;rr(30,-11,14,22,3);ctx.fill();line(0,8,-14,40,PL,3);line(0,8,14,40,PL,3)})}
function zodiac(x,y,s,rot){tr(x,y,s,rot,()=>{circ(0,0,34,null,VI,3);circ(0,0,20,null,VI,2);for(let i=0;i<12;i++){const a=i/12*TAU;line(Math.cos(a)*20,Math.sin(a)*20,Math.cos(a)*34,Math.sin(a)*34,VI,2)}})}
function bookI(x,y,s){tr(x,y,s,0,()=>{ctx.fillStyle='#6b3a1f';rr(-30,-24,60,48,5);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=2.4;ctx.stroke();line(0,-22,0,22,GL,2);line(-6,-34,6,-34,GL,3);line(0,-40,0,-28,GL,3)})}
function magi(x,y,s,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.beginPath();ctx.moveTo(-18,40);ctx.bezierCurveTo(-20,10,-8,0,0,0);ctx.bezierCurveTo(8,0,20,10,18,40);ctx.closePath();ctx.fillStyle='#10142e';ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=2;ctx.stroke();circ(0,-10,9,'#10142e',GL,2);poly([[-9,-16],[-6,-30],[0,-22],[6,-30],[9,-16]],GL)})}
