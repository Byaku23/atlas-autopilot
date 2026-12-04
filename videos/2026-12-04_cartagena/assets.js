// Cartagena: noche índigo, terracota, ocre, hueso
const TM=tema({acc:'#ffc857',ink:'rgba(18,10,20,.93)',sw:4,bg0:'#121634',bg1:'#3a1f2e'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const GOLD='#ffc857',TER='#c8643c',BONE='#f1e6cc',INK='#140b10',WHT='#ffffff',EARTH='#5a3322',RED='#e5484d',TUR='#4fd1c5';
const nb=(a,b,t)=>cl((t-a)/(b-a));
const pop_=(t0,t,d=.4)=>eb(nb(t0,t0+d,t));
const T2=(s,x,y,sz,col,o={})=>txt(s,x,y,sz,col,Object.assign({wt:'900',al:'center',st:INK,sw:Math.max(3,sz*.18)},o));
function fondo(t,a='#121634',b='#3a1f2e',o={}){bg(a,b);stars(t,o.s===undefined?30:o.s,o.seed||3,.6);dust(t,22,'rgba(255,200,87,.5)',o.seed||4,7,1.5,.7)}
function craneo(x,y,s,rot=0,col=BONE){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(-11,14);ctx.lineTo(-12,7);ctx.bezierCurveTo(-24,2,-24,-24,0,-24);ctx.bezierCurveTo(24,-24,24,2,12,7);ctx.lineTo(11,14);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();
  ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(-8,-4,5.4,6,-.2,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(8,-4,5.4,6,.2,0,7);ctx.fill();poly([[0,2],[-3,8],[3,8]],INK,null,0);line(-5,10,-5,14,INK,1.6);line(0,10,0,14,INK,1.6);line(5,10,5,14,INK,1.6);ctx.restore()}
function craneoCaballo(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-26,-14);ctx.bezierCurveTo(-6,-22,8,-8,36,0);ctx.bezierCurveTo(44,4,40,14,30,13);ctx.bezierCurveTo(10,10,-2,16,-18,14);ctx.bezierCurveTo(-34,8,-34,-8,-26,-14);ctx.closePath();ctx.fillStyle='#e6d3a8';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();circ(-14,-3,6,INK,null,0);circ(31,4,2.4,INK,null,0);line(0,9,26,9,INK,1.6);for(let i=0;i<5;i++)line(3+i*5,6,3+i*5,12,INK,1.2);ctx.restore()}
function huesoL(x,y,l,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);line(-l/2,0,l/2,0,INK,8);line(-l/2,0,l/2,0,BONE,4.5);[-l/2,l/2].forEach(px=>{circ(px,-3,4,BONE,INK,1.5);circ(px,3,4,BONE,INK,1.5)});ctx.restore()}
// montón de cráneos y huesos
function monton(x0,y0,w,h,n,s,seed=1,k=1){for(let i=0;i<n*k;i++){const rx=R(i*7+seed),ry=R(i*13+seed+2);if(i%4==3)huesoL(x0+rx*w,y0+ry*h,22*s*1.6,R(i+seed)*3);else craneo(x0+rx*w,y0+ry*h,s,(R(i*3+seed)-.5)*1.1,i%3?BONE:'#d9c7a0')}}
// fachada de anfiteatro (centro x, base y)
function anfiteatro(x,y,w,o={}){ctx.save();ctx.translate(x,y);const s=w/320;ctx.scale(s,s);ctx.lineJoin='round';
  const nivel=(wd,yb,h,col,n)=>{ctx.beginPath();ctx.moveTo(-wd/2,yb);ctx.lineTo(-wd/2+8,yb-h);ctx.lineTo(wd/2-8,yb-h);ctx.lineTo(wd/2,yb);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
    const aw=(wd-24)/n;for(let i=0;i<n;i++){const ax=-wd/2+12+i*aw+aw*.18,wa=aw*.64;ctx.beginPath();ctx.moveTo(ax,yb);ctx.lineTo(ax,yb-h*.5);ctx.arc(ax+wa/2,yb-h*.5,wa/2,Math.PI,0);ctx.lineTo(ax+wa,yb);ctx.closePath();ctx.fillStyle='#3a1a18';ctx.fill();ctx.stroke()}rr(-wd/2+4,yb-h-8,wd-8,8,2);ctx.fillStyle=BONE;ctx.fill();ctx.stroke()};
  nivel(320,0,56,'#d98a55',8);nivel(280,-64,48,'#e0a066',7);if(!o.bajo)nivel(236,-120,38,'#e8b478',6);ctx.restore()}
// guerrero genérico (silueta con casco, sin rostro reconocible)
function soldado(x,y,s,col,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip||1),s);ctx.lineJoin='round';
  line(-9,34,-12,58,INK,9);line(9,34,12,58,INK,9);
  ctx.beginPath();ctx.moveTo(-18,36);ctx.lineTo(-14,-4);ctx.quadraticCurveTo(0,-12,14,-4);ctx.lineTo(18,36);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  circ(0,-20,12,'#c99470',INK,3);if(!o.sinCasco){ctx.beginPath();ctx.arc(0,-22,14,Math.PI,0);ctx.closePath();ctx.fillStyle=o.casco||'#b9872f';ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-6,-36);ctx.quadraticCurveTo(4,-52,18,-34);ctx.lineWidth=6;ctx.strokeStyle=o.crin||RED;ctx.stroke()}
  if(o.arma){line(22,50,22,-44,INK,6);line(22,50,22,-44,'#a97c4a',3);poly([[22,-58],[16,-42],[28,-42]],'#d8dde6',INK,2.4)}
  if(o.escudo){circ(-14,12,16,o.escudo,INK,3);circ(-14,12,5,GOLD,INK,2)}ctx.restore()}
function moneda(x,y,r,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(o.sx===undefined?1:o.sx,1);circ(0,0,r,'#b9872f',INK,4);circ(0,0,r*.84,'#d9a845','#7a5518',3);
  // palmera estilizada (diseño propio)
  line(0,r*.55,0,-r*.18,'#6e4a12',r*.1);for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6;ctx.beginPath();ctx.moveTo(0,-r*.18);ctx.quadraticCurveTo(Math.cos(a)*r*.35,-r*.18+Math.sin(a)*r*.5,Math.cos(a)*r*.62,-r*.18+Math.sin(a)*r*.36+r*.14);ctx.strokeStyle='#6e4a12';ctx.lineWidth=r*.07;ctx.lineCap='round';ctx.stroke()}ctx.restore()}
function anfora(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-8,-40);ctx.lineTo(8,-40);ctx.lineTo(7,-24);ctx.bezierCurveTo(26,-14,24,16,4,42);ctx.lineTo(-4,42);ctx.bezierCurveTo(-24,16,-26,-14,-7,-24);ctx.closePath();ctx.fillStyle=TER;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();for(const m of[-1,1]){ctx.beginPath();ctx.moveTo(m*7,-34);ctx.quadraticCurveTo(m*24,-32,m*17,-14);ctx.lineWidth=4;ctx.stroke()}line(-18,-4,18,-4,GOLD,3);ctx.restore()}
function sello(s,x,y,sz,col,t,t0,rot=-.08){if(t<t0)return;const k=nb(t0,t0+.25,t),sc=lerp(2.4,1,eo(k));ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.globalAlpha=k;ctx.font='900 '+sz+'px '+DISP;
  const w=tw(s,sz)+26;rr(-w/2,-sz*.82,w,sz*1.66,9);ctx.fillStyle='rgba(20,11,16,.9)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();txt(s,0,sz*.33,sz,col,{wt:'900',al:'center'});ctx.restore()}
function pin(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-22,-24,-20,-52,0,-52);ctx.bezierCurveTo(20,-52,22,-24,0,0);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.2;ctx.stroke();circ(0,-33,7,BONE,INK,2.4);ctx.restore()}
function tarjeta(x,y,w,h,col){rr(x-w/2,y-h/2,w,h,14);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke()}
