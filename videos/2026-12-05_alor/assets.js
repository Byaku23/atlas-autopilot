// ===== Reserva 32 · Dientes de Alor — recursos =====
const GLD='#e0a050',GLD2='#f0bd78',RED2='#e0503a',CYN='#6fe0c8',INK='#0b1418',CRM='#f5ecd0',PNK='#ff6fa8',BON='#efe6cf',GRN='#6bbf59';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(11,20,24,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(111,224,200,.14)'){bg('#0a1418','#1c3a40');glow(80,140,260,tint);glow(300,520,240,'rgba(224,160,80,.09)');dust(t,40,'rgba(245,236,208,.3)',seed,6,1.2,.35)}
function person(x,y,s,t,col='#e0b890'){tr(x,y,s,0,()=>{ctx.fillStyle=col;circ(0,-22,16,col);ctx.beginPath();ctx.moveTo(-26,34);ctx.quadraticCurveTo(-26,-2,0,-2);ctx.quadraticCurveTo(26,-2,26,34);ctx.closePath();ctx.fill()})}
// diente simple (w x h) con estado: 0 normal,1 ausente(hueco),2 manchado
function tth(x,y,w,h,st,t){tr(x,y,1,0,()=>{if(st==1){ctx.strokeStyle='rgba(239,230,207,.45)';ctx.lineWidth=3;ctx.setLineDash([6,5]);rr(-w/2,-h/2,w,h,w/3);ctx.stroke();ctx.setLineDash([]);return}ctx.fillStyle=st==2?'#c0502a':BON;ctx.strokeStyle='#a8996a';ctx.lineWidth=3;rr(-w/2,-h/2,w,h,w/3);ctx.fill();ctx.stroke()})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(224,160,80,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function tooth(x,y,s,t,rot=0){tr(x,y,s,rot,()=>{ctx.fillStyle=BON;ctx.strokeStyle='#a8996a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-30,-28);ctx.quadraticCurveTo(0,-40,30,-28);ctx.quadraticCurveTo(38,0,22,26);ctx.quadraticCurveTo(16,52,8,52);ctx.quadraticCurveTo(0,30,-8,52);ctx.quadraticCurveTo(-16,52,-22,26);ctx.quadraticCurveTo(-38,0,-30,-28);ctx.closePath();ctx.fill();ctx.stroke()})}
