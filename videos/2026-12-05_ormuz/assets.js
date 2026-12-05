// ===== Reserva 07 · Estrecho de Ormuz (contexto histórico) — azul golfo / ámbar =====
CAP.acc='#f2a93b';
const AM='#f2a93b',TL='#2ec4b6',RD='#e04a4a',NV='#0f3b57',INK='#04101b',CR='#f5ecd0',WH='#ffffff';
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const HZ=[56.4,26.5],HI=[56.46,27.06];
const GULF=['Iran','Oman','United Arab Emirates','Saudi Arabia','Qatar','Bahrain','Kuwait','Iraq','Pakistan','India','Yemen','Turkmenistan','Afghanistan'];
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(4,16,27,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#071a2b','#0f3b57');glow(180,140,260,'rgba(242,169,59,.10)');glow(180,600,240,'rgba(46,196,182,.12)');dust(t,40,'rgba(245,236,208,.45)',seed,6,1.2,.35)}
function mapBase(c,o={}){mapaTextura(TEX,c,{dim:.32,sat:1.15});mapaPaises(c,GULF,{fill:'rgba(255,255,255,.04)',borde:'rgba(255,255,255,.5)',lw:1.2});}
function lab(c,lon,lat,s,sz,col,t,t0,o={}){const [x,y]=mapaPunto(c,lon,lat);TX(s,x,y,sz,col,t,t0,Object.assign({w:200},o))}
// ruta animada por puntos geográficos con progreso p (0..1)
function route(c,pts,p,col,lw=3.5,dash=[9,6]){const P=pts.map(q=>mapaPunto(c,q[0],q[1]));let L=0;const S=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(d);L+=d}
  let rem=L*p;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.setLineDash(dash);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);let last=P[0];
  for(let i=1;i<P.length&&rem>0;i++){const f=Math.min(1,rem/S[i-1]);last=[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];ctx.lineTo(last[0],last[1]);rem-=S[i-1]}
  ctx.stroke();ctx.restore();return last}
function dhow(x,y,s,rot=0,col='#6b4a2c'){tr(x,y,s,rot,()=>{ctx.fillStyle=col;ctx.strokeStyle='#e8c88a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(26,0);ctx.lineTo(18,12);ctx.lineTo(-20,12);ctx.closePath();ctx.fill();ctx.stroke();line(0,0,0,-34,'#e8c88a',2.5);ctx.beginPath();ctx.moveTo(0,-34);ctx.lineTo(26,-6);ctx.lineTo(0,-6);ctx.closePath();ctx.fillStyle=CR;ctx.fill()})}
function tanker(x,y,s,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle='#2b3a46';ctx.strokeStyle='#8aa0ad';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-34,0);ctx.lineTo(34,0);ctx.lineTo(28,12);ctx.lineTo(-30,12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#8aa0ad';ctx.fillRect(18,-12,12,12);ctx.fillRect(-24,-4,36,4)})}
function fort(x,y,s,a=1,flag='#2a6f3b'){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.fillStyle='#c9a45a';ctx.strokeStyle='#fff3d0';ctx.lineWidth=2;ctx.beginPath();rr(-30,-8,60,38,3);ctx.fill();ctx.stroke();[[-36,-30],[24,-30]].forEach(([a_,b])=>{ctx.beginPath();rr(a_,b,16,46,3);ctx.fill();ctx.stroke();ctx.fillRect(a_-2,b-5,5,5);ctx.fillRect(a_+5,b-5,5,5);ctx.fillRect(a_+12,b-5,5,5)});ctx.fillStyle='#6b4a2c';rr(-9,8,18,22,9);ctx.fill();line(0,-8,0,-42,'#fff3d0',2.5);poly([[0,-42],[24,-35],[0,-28]],flag)})}
function coin(x,y,r,t=0){const w=Math.abs(Math.cos(t*4));ctx.save();ctx.beginPath();ctx.ellipse(x,y,r*Math.max(.2,w),r,0,0,TAU);ctx.fillStyle=AM;ctx.fill();ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.stroke();ctx.restore()}
function barrel(x,y,s,a=1){tr(x,y,s,0,()=>{ctx.globalAlpha*=a;ctx.fillStyle='#2b2b30';ctx.strokeStyle='#8a8a94';ctx.lineWidth=2.4;rr(-16,-22,32,44,8);ctx.beginPath();rr(-16,-22,32,44,8);ctx.fill();ctx.stroke();line(-16,-8,16,-8,'#8a8a94',2);line(-16,8,16,8,'#8a8a94',2);circ(0,0,5,AM)})}
function crownI(x,y,s){tr(x,y,s,0,()=>{poly([[-26,0],[-30,-28],[-14,-14],[0,-36],[14,-14],[30,-28],[26,0]],AM,'#fff3b0',1.6);ctx.fillStyle='#b8862a';ctx.fillRect(-26,-5,52,5);circ(0,-12,3.5,RD)})}
