// Tumbas mayas: verde selva, jade, ámbar, crema
const TM=tema({acc:'#ffd166',ink:'rgba(4,22,16,.94)',sw:4,bg0:'#06231c',bg1:'#13503a'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const AMB='#ffd166',JADE='#2fbf8f',JD='#13705a',CRM='#f4ead0',INK='#04160f',WHT='#ffffff',STONE='#b9b49a',STD='#7d7a66',TIERRA='#5b3b24',CLAY='#c9703f',ROJ='#ef5b50';
const nb=(a,b,t)=>cl((t-a)/(b-a));
const pop_=(t0,t,d=.4)=>eb(nb(t0,t0+d,t));
const T2=(s,x,y,sz,col,o={})=>txt(s,x,y,sz,col,Object.assign({wt:'900',al:'center',st:INK,sw:Math.max(3,sz*.18)},o));
function box(x,y,w,h,r,fill,lw=3){rr(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(lw){ctx.strokeStyle=INK;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.stroke()}}
function path(pts,fill,lw=3){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(lw){ctx.strokeStyle=INK;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.stroke()}}
function hoja(x,y,s,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(26,-24,70,0);ctx.quadraticCurveTo(26,24,0,0);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();line(4,0,60,0,INK,1.2);ctx.restore()}
function selva(t,y){for(let i=0;i<12;i++){const x=i*34-8,h=26+R(i+2)*34;circ(x,y-h*.45,22+R(i)*12,i%2?'#1c6a43':'#248352',INK,2.4)}box(-20,y-8,400,16,0,'#1c6a43',0)}
function frondas(t){for(let i=0;i<5;i++){hoja(-12,40+i*30,1.1,(-.5+i*.3)+Math.sin(t*1.5+i)*.05,i%2?'#248352':'#1c6a43');hoja(372,56+i*28,1.1,Math.PI+(.5-i*.3)-Math.sin(t*1.4+i)*.05,i%2?'#1c6a43':'#2e9a60')}}
function fondo(t,a='#06231c',b='#13503a',o={}){bg(a,b);dust(t,24,'rgba(255,209,102,.5)',o.seed||4,7,1.5,.7)}
// exploradora genérica (sin rostro reconocible)
function exploradora(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.lineCap='round';
  line(-5,18,-9,40,INK,10);line(-5,18,-9,40,'#4a5a7a',6);line(5,18,11,38,INK,10);line(5,18,11,38,'#4a5a7a',6);
  box(-12,-12,24,34,8,'#e07a3c');line(-9,-6,-2,-30,INK,9);line(-9,-6,-2,-30,'#c99470',5);line(9,-6,3,-30,INK,9);line(9,-6,3,-30,'#c99470',5);
  circ(0,-23,11,'#c99470',INK,3);ctx.beginPath();ctx.arc(0,-25,13,Math.PI,0);ctx.closePath();ctx.fillStyle=AMB;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();circ(0,-31,4,WHT,INK,2);ctx.restore()}
function vasija(x,y,s,col=CLAY){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-12,-20);ctx.lineTo(12,-20);ctx.lineTo(9,-14);ctx.bezierCurveTo(28,-6,22,20,10,20);ctx.lineTo(-10,20);ctx.bezierCurveTo(-22,20,-28,-6,-9,-14);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();line(-18,1,18,1,CRM,3);for(let i=-2;i<3;i++)circ(i*7,8,2,INK,null,0);ctx.restore()}
// colgante de jade: dios de la lluvia, diseño propio y estilizado
function colgante(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.beginPath();ctx.moveTo(-30,-26);ctx.quadraticCurveTo(0,-90,30,-26);ctx.strokeStyle=AMB;ctx.lineWidth=2.5;ctx.stroke();
  box(-34,-30,68,62,20,JADE,3.4);box(-24,-20,48,40,12,'#45d6a6',2);circ(-11,-8,6,CRM,INK,2.4);circ(11,-8,6,CRM,INK,2.4);circ(-11,-8,2.4,INK,null,0);circ(11,-8,2.4,INK,null,0);
  box(-14,5,28,10,4,JD,2.4);for(let i=-2;i<3;i++)path([[i*5-2,5],[i*5+2,5],[i*5,11]],CRM,1);circ(-36,4,7,JD,INK,2.4);circ(36,4,7,JD,INK,2.4);ctx.restore()}
function concha(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(-15,-4);ctx.quadraticCurveTo(-10,-18,0,-16);ctx.quadraticCurveTo(10,-18,15,-4);ctx.closePath();ctx.fillStyle='#f08a5d';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.stroke();for(let i=-1;i<2;i++)line(0,12,i*8,-12,CRM,1.8);ctx.restore()}
// pirámide escalonada (centro x, base y)
function piramide(x,y,w,n,col=STONE,o={}){ctx.save();ctx.translate(x,y);const h=w*.115;for(let i=0;i<n;i++){const wd=w*(1-i*.17);path([[-wd/2,-i*h],[-wd/2+9,-(i+1)*h],[wd/2-9,-(i+1)*h],[wd/2,-i*h]],i%2?col:(o.col2||'#a7a288'))}
  const top=-n*h;if(!o.sinTemplo){box(-w*.11,top-h*1.1,w*.22,h*1.1,2,col);box(-w*.045,top-h*.8,w*.09,h*.8,2,INK,0)}
  path([[-w*.07,0],[-w*.045,top],[w*.045,top],[w*.07,0]],'#d8d2b4',2);for(let i=1;i<n*3;i++)line(-w*.06,-i*h/3,w*.06,-i*h/3,STD,1.4);ctx.restore()}
function sello(s,x,y,sz,col,t,t0,rot=-.07){if(t<t0)return;const k=nb(t0,t0+.25,t),sc=lerp(2.4,1,eo(k));ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.globalAlpha=k;ctx.font='900 '+sz+'px '+DISP;
  const w=tw(s,sz)+26;rr(-w/2,-sz*.82,w,sz*1.66,9);ctx.fillStyle='rgba(4,22,15,.92)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();txt(s,0,sz*.33,sz,col,{wt:'900',al:'center'});ctx.restore()}
function pin(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-22,-24,-20,-52,0,-52);ctx.bezierCurveTo(20,-52,22,-24,0,0);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.2;ctx.stroke();circ(0,-33,7,CRM,INK,2.4);ctx.restore()}
function persona(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);circ(0,-9,6,col,INK,2);ctx.beginPath();ctx.moveTo(-9,13);ctx.quadraticCurveTo(-9,-3,0,-3);ctx.quadraticCurveTo(9,-3,9,13);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();ctx.restore()}
function antorcha(x,y,t){line(x,y,x+4,y+24,INK,7);line(x,y,x+4,y+24,'#a97c4a',3.5);glow(x,y-6,38,'rgba(255,180,60,.45)');path([[x-7,y],[x,y-18-Math.sin(t*17)*3],[x+7,y]],'#ff9a3c',2);circ(x,y-3,3,AMB,null,0)}
