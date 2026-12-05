// ===== Reserva 16 · Mira A — recursos (espacio violeta/oro) =====
CAP.acc='#ffc83d';
const GLD='#ffc83d',ORG='#ff8a3d',VIO='#7a5cff',PNK='#ff4fa3',CYN='#5ff3ff',INK='#05030f',WHT='#fff';
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(5,3,15,.9)',sw:Math.max(3.5,sz*.2)},o));
function space(t,seed=3,tint='rgba(122,92,255,.18)'){bg('#04020d','#150a30');glow(80,140,260,tint);glow(300,520,240,'rgba(255,79,163,.10)');stars(t,110,seed,1)}
// agujero negro con disco de acreción y chorros. o:{jet,disk,r}
function blackhole(x,y,s,t,o={}){tr(x,y,s,o.rot||0,()=>{
  const r=o.r||22;glow(0,0,r*5,'rgba(255,138,61,.45)');
  if(o.jet){[-1,1].forEach(d=>{const g=ctx.createLinearGradient(0,0,0,d*r*7);g.addColorStop(0,'rgba(95,243,255,.9)');g.addColorStop(1,'rgba(95,243,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-r*.28,0);ctx.lineTo(r*.28,0);ctx.lineTo(r*.9*(.4+.3*Math.sin(t*6)),d*r*7);ctx.lineTo(-r*.9*(.4+.3*Math.sin(t*6)),d*r*7);ctx.closePath();ctx.fill()})}
  for(let i=0;i<7;i++){const k=i/6,rx=r*(1.5+k*2.1),ry=rx*.28;ctx.save();ctx.rotate(-.18);ctx.strokeStyle=mixc('#fff3b0',ORG,k);ctx.globalAlpha=.9-k*.55;ctx.lineWidth=2.6-k*1.4;ctx.setLineDash([rx*.9,rx*.35]);ctx.lineDashOffset=-t*(40-k*25)*(o.spin||1);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,TAU);ctx.stroke();ctx.restore()}
  circ(0,0,r,'#000','rgba(255,200,120,.9)',1.8);
  ctx.save();ctx.rotate(-.18);ctx.strokeStyle='rgba(255,230,170,.95)';ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(0,0,r*1.5,r*.42,0,Math.PI*1.05,Math.PI*1.95);ctx.stroke();ctx.restore()})}
function quasar(x,y,s,t,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,70*s,'rgba(255,200,120,.55)');glow(x,y,26*s,'rgba(255,255,255,.95)');rays(x,y,t,10,90*s,'#ffe9b0',.28,.2,.06);rays(x,y,t*1.3+1,6,60*s,'#fff',.35,-.3,.05);circ(x,y,5*s,'#fff');ctx.restore()}
function earth(x,y,r,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.8,'rgba(95,243,255,.25)');circ(x,y,r,'#1c6fd1','rgba(180,230,255,.9)',1.6);ctx.fillStyle='#3fae62';ctx.beginPath();ctx.ellipse(x-r*.25,y-r*.2,r*.38,r*.25,.5,0,TAU);ctx.ellipse(x+r*.3,y+r*.3,r*.26,r*.18,-.4,0,TAU);ctx.fill();ctx.restore()}
function sun(x,y,r,t,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*3,'rgba(255,200,60,.5)');rays(x,y,t,12,r*2,'#ffd54f',.3,.1,.08);circ(x,y,r,'#ffd54f','#fff3b0',1.5);ctx.restore()}
function ghost(x,y,r,t,lab,col){ctx.save();ctx.setLineDash([5,5]);ctx.lineDashOffset=-t*12;circ(x,y,r,null,col,2);ctx.restore()}
function sat(x,y,s,rot,t){tr(x,y,s,rot,()=>{ctx.fillStyle='#cfd4ff';rr(-14,-16,28,32,4);ctx.fill();ctx.fillStyle='#ffc83d';rr(-12,-20,24,6,2);ctx.fill();[-1,1].forEach(d=>{ctx.fillStyle='#2a3a9a';ctx.strokeStyle='#7fa0ff';ctx.lineWidth=1;ctx.fillRect(d*16-(d>0?0:34),-8,34,16);ctx.strokeRect(d*16-(d>0?0:34),-8,34,16);for(let i=1;i<4;i++)line(d*16-(d>0?0:34)+i*8.5,-8,d*16-(d>0?0:34)+i*8.5,8,'#7fa0ff',.8)});circ(0,0,9,'#0b1030','#5ff3ff',1.6);glow(0,0,14,'rgba(95,243,255,.5)')})}
function dormant(x,y,r,t,col,a=1){ctx.save();ctx.globalAlpha*=a;if(col)glow(x,y,r*2.6,col);circ(x,y,r,'#000',col||'rgba(160,150,220,.55)',1.6);ctx.setLineDash([3,4]);ctx.lineDashOffset=-t*10;circ(x,y,r*1.7,null,col||'rgba(160,150,220,.35)',1);ctx.restore()}
function planetS(x,y,r,col,ring){ctx.save();circ(x,y,r,col,'rgba(255,255,255,.7)',1.2);if(ring){ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,y,r*1.9,r*.5,-.3,0,TAU);ctx.stroke()}ctx.restore()}
function starS(x,y,r,col){glow(x,y,r*3.2,col+'66');circ(x,y,r,col,'#fff',1.2)}
function spiral(cx,cy,s,t,a=1,n=240){ctx.save();ctx.globalAlpha*=a;glow(cx,cy,s*40,'rgba(255,200,120,.5)');for(let i=0;i<n;i++){const k=i/n,arm=i%2,ang=k*7+arm*Math.PI+t*.12,r=8+k*s*120,j=(R(i*3)-.5)*s*14;const x=cx+Math.cos(ang)*r+j,y=cy+Math.sin(ang)*r*.55+j*.5;ctx.globalAlpha=a*(.35+.6*(1-k));circ(x,y,.9+R(i)*1.5,i%5?'#ffe9b0':PNK)}ctx.restore()}
function redgiant(x,y,r,t,a=1){ctx.save();ctx.globalAlpha*=a;glow(x,y,r*1.9,'rgba(255,90,40,.45)');const g=ctx.createRadialGradient(x-r*.25,y-r*.25,r*.1,x,y,r);g.addColorStop(0,'#ffb36b');g.addColorStop(.6,'#e8512b');g.addColorStop(1,'#8c1f12');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.clip();for(let i=0;i<26;i++){const aa=i*2.4+t*.15,rr_=r*(.2+R(i)*.75);ctx.globalAlpha=.25;circ(x+Math.cos(aa)*rr_,y+Math.sin(aa)*rr_,r*(.06+R(i+9)*.1),'#ffd08a')}ctx.restore();ctx.restore()}
function bluestar(x,y,r){glow(x,y,r*3.4,'rgba(95,200,255,.6)');circ(x,y,r,'#bfeaff','#fff',1.4)}
