// ===== Reserva 12 · Tintero etrusco — recursos (negro / oro) =====
const GL='#e8b04a',TC='#c8553d',CR='#f5ecd0',BK='#0b0b0f',INK='#0b0b0f',TQ='#4fd1c5',RD='#e04a4a',WH='#fff';
CAP.acc=GL;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(11,11,15,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#0b0b0f','#2a1b0a');glow(180,150,260,'rgba(232,176,74,.14)');glow(180,600,240,'rgba(200,85,61,.10)');dust(t,40,'rgba(245,236,208,.4)',seed,6,1.2,.35)}
// gallo-tintero. head: 0 normal, >0 levantada (tapón); glint: brillo
function rooster(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  glow(0,0,110,'rgba(232,176,74,.25)');
  ctx.fillStyle='#17171c';ctx.strokeStyle=GL;ctx.lineWidth=2.4;
  ctx.beginPath();ctx.ellipse(0,18,44,38,0,0,TAU);ctx.fill();ctx.stroke();
  // cola
  ctx.beginPath();ctx.moveTo(-34,0);ctx.quadraticCurveTo(-70,-20,-62,-50);ctx.quadraticCurveTo(-48,-30,-30,-14);ctx.fill();ctx.stroke();
  // cuello+cabeza (tapón)
  const lift=o.lift||0;tr(20,-18-lift,1,0,()=>{ctx.beginPath();ctx.moveTo(-12,24);ctx.quadraticCurveTo(-14,-14,6,-24);ctx.lineTo(18,-20);ctx.quadraticCurveTo(14,0,14,24);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=TC;ctx.beginPath();ctx.moveTo(-2,-24);ctx.quadraticCurveTo(0,-40,8,-32);ctx.quadraticCurveTo(12,-42,16,-28);ctx.fill();ctx.fillStyle=GL;ctx.beginPath();ctx.moveTo(18,-20);ctx.lineTo(32,-14);ctx.lineTo(18,-10);ctx.closePath();ctx.fill();circ(8,-16,2.2,GL)});
  // letras grabadas
  if(o.letras){ctx.strokeStyle='rgba(232,176,74,.8)';ctx.lineWidth=1.4;for(let i=0;i<Math.min(26,o.letras);i++){const a=-1+(i%13)*.16,yy=8+Math.floor(i/13)*16;ctx.beginPath();ctx.moveTo(-20+(i%13)*3.6,yy);ctx.lineTo(-20+(i%13)*3.6+2,yy+8);ctx.stroke()}}
})}
function glyph(x,y,sz,seed,col,a=1){ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(23,23,28,.95)';ctx.strokeStyle=col||GL;ctx.lineWidth=1.6;rr(x-sz/2,y-sz/2,sz,sz,5);ctx.fill();ctx.stroke();ctx.beginPath();const n=2+(seed%3);for(let i=0;i<n;i++){ctx.moveTo(x+(R(seed*7+i)-.5)*sz*.7,y+(R(seed*3+i+1)-.5)*sz*.7);ctx.lineTo(x+(R(seed*5+i+2)-.5)*sz*.7,y+(R(seed*11+i+3)-.5)*sz*.7)}ctx.stroke();ctx.restore()}
function lbox(x,y,sz,ch,col,a=1){ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(23,23,28,.95)';ctx.strokeStyle=col;ctx.lineWidth=2.2;rr(x-sz/2,y-sz/2,sz,sz,7);ctx.fill();ctx.stroke();txt(ch,x,y+sz*.22,sz*.7,col,{wt:'900'});ctx.restore()}
