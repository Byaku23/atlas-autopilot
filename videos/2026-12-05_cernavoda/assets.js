// ===== Reserva 13 · Pensadores de Cernavodă — recursos (arcilla / verde oscuro) =====
const CL='#c07a43',CL2='#e8c9a0',AC='#e0953f',TQ='#5fc9b0',INK='#14100c',CR='#f5ecd0',RD='#e04a4a',WH='#fff';
CAP.acc=AC;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(20,16,12,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#14100c','#3a2414');glow(180,150,260,'rgba(224,149,63,.14)');glow(180,600,240,'rgba(95,201,176,.08)');dust(t,40,'rgba(245,236,208,.4)',seed,6,1.2,.35)}
function clayFill(){ctx.fillStyle=CL;ctx.strokeStyle=CL2;ctx.lineWidth=2.2}
// hombre sentado con la cabeza entre las manos
function thinker(x,y,s,t,o={}){tr(x,y,s,0,()=>{if(o.glow!==false)glow(0,0,110,'rgba(224,149,63,.25)');clayFill();
  rr(-36,56,72,16,4);ctx.fill();ctx.stroke(); // banco
  rr(-8,70,16,26,3);ctx.fill();ctx.stroke();rr(-30,70,12,26,3);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-26,56);ctx.lineTo(-18,-6);ctx.lineTo(18,-6);ctx.lineTo(26,56);ctx.closePath();ctx.fill();ctx.stroke(); // torso
  ctx.beginPath();ctx.moveTo(-26,56);ctx.lineTo(30,52);ctx.lineTo(48,82);ctx.lineTo(36,90);ctx.lineTo(18,70);ctx.lineTo(-26,70);ctx.closePath();ctx.fill();ctx.stroke(); // pierna
  circ(0,-26+Math.sin(t*1.2)*.8,18,CL,CL2,2.2); // cabeza
  ctx.lineWidth=7;ctx.strokeStyle=CL2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-30,40);ctx.lineTo(-12,-24);ctx.moveTo(16,0);ctx.lineTo(30,40);ctx.lineTo(12,-24);ctx.stroke();ctx.lineCap='butt'})}
function seatedWoman(x,y,s,t,o={}){tr(x,y,s,0,()=>{if(o.glow!==false)glow(0,0,110,'rgba(95,201,176,.2)');clayFill();
  rr(-36,56,72,16,4);ctx.fill();ctx.stroke();rr(-8,70,16,26,3);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,38,30,22,0,0,TAU);ctx.fill();ctx.stroke(); // caderas
  ctx.beginPath();ctx.moveTo(-16,26);ctx.lineTo(-14,-6);ctx.lineTo(14,-6);ctx.lineTo(16,26);ctx.closePath();ctx.fill();ctx.stroke();
  circ(0,-24,16,CL,CL2,2.2);
  ctx.lineWidth=7;ctx.strokeStyle=CL2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-14,2);ctx.lineTo(-20,34);ctx.moveTo(14,2);ctx.lineTo(34,30);ctx.lineTo(40,52);ctx.stroke();ctx.beginPath();ctx.moveTo(10,56);ctx.lineTo(50,60);ctx.lineTo(54,86);ctx.stroke();ctx.lineCap='butt'})}
function standingFig(x,y,s,col){tr(x,y,s,0,()=>{ctx.fillStyle=col||CL;ctx.strokeStyle=CL2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(10,-10);ctx.lineTo(8,40);ctx.lineTo(-8,40);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-22,10,col||CL,CL2,2);ctx.fillRect(-4,40,3,14);ctx.fillRect(1,40,3,14)})}
