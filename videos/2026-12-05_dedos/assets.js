// ===== Reserva 03 · Dedos arrugados — azul agua =====
CAP.acc='#4fc3f7';
const AQ='#4fc3f7',CY='#9be7ff',DB='#0b3a52',SK='#f2c6a0',SKD='#d9a07a',YL='#ffd54a',RD='#ff5a6e',INK='#031018',WHT='#ffffff';
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(3,16,24,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#04182a','#0b4a66');glow(180,140,260,'rgba(79,195,247,.14)');glow(180,600,260,'rgba(11,58,82,.5)');dust(t,40,'rgba(155,231,255,.5)',seed,6,1.2,.35)}
// dedo horizontal: x0..x1 a la altura y, grosor h, w=arrugas 0..1
function finger(x0,x1,y,h,w,t){ctx.save();
  ctx.beginPath();rr(x0,y-h/2,x1-x0,h,h/2);ctx.fillStyle=SK;ctx.fill();ctx.strokeStyle=SKD;ctx.lineWidth=2.4;ctx.stroke();
  ctx.save();ctx.clip();
  const n=9;for(let i=0;i<n;i++){const xx=x0+h*.6+i*((x1-x0-h*.9)/n);const a=Math.min(1,Math.max(0,w*1.4-i*.05));
    ctx.strokeStyle='rgba(150,95,60,'+(.75*a)+')';ctx.lineWidth=2.4;ctx.beginPath();
    for(let yy=-h/2+3;yy<=h/2-3;yy+=4){const dx=Math.sin(yy*.5+i)*3*a;if(yy<-h/2+4)ctx.moveTo(xx+dx,y+yy);else ctx.lineTo(xx+dx,y+yy)}ctx.stroke()}
  ctx.restore();
  // uña
  ctx.beginPath();rr(x0+4,y-h*.28,h*.55,h*.56,h*.2);ctx.fillStyle='rgba(255,235,220,.85)';ctx.fill();
  ctx.restore()}
function water(y,t,a=1){ctx.save();ctx.globalAlpha*=a;ctx.beginPath();ctx.moveTo(0,640);ctx.lineTo(0,y);for(let x=0;x<=360;x+=10)ctx.lineTo(x,y+Math.sin(x*.05+t*2.4)*4);ctx.lineTo(360,640);ctx.closePath();
  const g=ctx.createLinearGradient(0,y,0,640);g.addColorStop(0,'rgba(79,195,247,.55)');g.addColorStop(1,'rgba(11,74,102,.8)');ctx.fillStyle=g;ctx.fill();ctx.restore()}
function wheel(x,y,s,rot,hl=0){tr(x,y,s,rot,()=>{circ(0,0,90,'#14222b','#5c7480',4);
  for(let i=0;i<20;i++){const a=i/20*TAU;ctx.save();ctx.rotate(a);ctx.fillStyle=hl?'rgba(155,231,255,'+(.55+.35*hl)+')':'rgba(110,130,140,.9)';rr(-5,-88,10,26,3);ctx.fill();ctx.restore()}
  circ(0,0,50,'#0d161c','#3c4e58',3);circ(0,0,14,'#5c7480')})}
function gear(x,y,s,rot){tr(x,y,s,rot,()=>{for(let i=0;i<10;i++){ctx.save();ctx.rotate(i/10*TAU);ctx.fillStyle=CY;rr(-9,-62,18,22,3);ctx.fill();ctx.restore()}circ(0,0,50,CY);circ(0,0,20,'#0b3a52')})}
function vessel(x,y,r,col=RD){circ(x,y,r+5,'rgba(255,255,255,.12)');circ(x,y,r,col,'#ff9aa8',2);circ(x-r*.3,y-r*.3,r*.22,'rgba(255,255,255,.5)')}
function skin(y0,amp,t){ctx.save();ctx.beginPath();ctx.moveTo(20,y0+90);for(let x=20;x<=340;x+=4)ctx.lineTo(x,y0+Math.sin(x*.16)*amp);ctx.lineTo(340,y0+90);ctx.closePath();ctx.fillStyle=SK;ctx.fill();ctx.strokeStyle=SKD;ctx.lineWidth=3;ctx.stroke();ctx.restore()}
function drop(x,y,s,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.beginPath();ctx.moveTo(0,-10);ctx.quadraticCurveTo(9,4,0,10);ctx.quadraticCurveTo(-9,4,0,-10);ctx.fillStyle=AQ;ctx.fill()})}
