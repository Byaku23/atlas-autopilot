// ===== Reserva 27 · Cuencos mágicos de Ramla — recursos (arcilla / arena) =====
const GLD='#e8a84a',GLD2='#f0b85a',RED2='#e0503a',CYN='#7fe0d0',INK='#150d07',CRM='#f5ecd0',PNK='#ff6fa8',CLY='#b5683a';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(21,13,7,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(232,168,74,.16)'){bg('#140c06','#3a2412');glow(80,140,260,tint);glow(300,520,240,'rgba(127,224,208,.07)');dust(t,40,'rgba(245,236,208,.3)',seed,6,1.2,.35)}
// cuenco visto desde arriba. o:{word:bool, pseudo:0..1}
function bowlTop(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  glow(0,0,110,'rgba(232,168,74,.15)');circ(0,0,80,CLY,'#7a3a1a',4);circ(0,0,62,'#d98a55','#8a4a22',3);circ(0,0,48,'#c9784a');
  if(o.word){ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,34,0,Math.PI*2);ctx.stroke();txt('حوط',0,2,34,INK,{wt:'900'})}
  if(o.pseudo){const k=o.pseudo;ctx.strokeStyle='rgba(21,13,7,'+k+')';ctx.lineWidth=2.5;for(let i=0;i<22;i++){const a=i/22*Math.PI*2;const r1=40,r2=40+((i*7)%3)*5+6;ctx.beginPath();ctx.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.lineTo(Math.cos(a+.08)*r2,Math.sin(a+.08)*r2);ctx.stroke()}}
  })}
function bowlSide(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle=CLY;ctx.strokeStyle='#7a3a1a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-70,-20);ctx.quadraticCurveTo(-60,50,0,52);ctx.quadraticCurveTo(60,50,70,-20);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#d98a55';ctx.beginPath();ctx.ellipse(0,-20,70,12,0,0,Math.PI*2);ctx.fill();ctx.stroke()})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,168,74,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function eye(x,y,s,t){tr(x,y,s,0,()=>{ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(0,-34,40,0);ctx.quadraticCurveTo(0,34,-40,0);ctx.fill();ctx.stroke();circ(Math.sin(t*2)*6,0,13,'#2a7a9a',INK,2);circ(Math.sin(t*2)*6,0,6,INK)})}
function cross(x,y,s,t){tr(x,y,s,0,()=>{circ(0,0,38,'#fff',RED2,4);ctx.fillStyle=RED2;rr(-8,-24,16,48,3);ctx.fill();rr(-24,-8,48,16,3);ctx.fill()})}
function dice(x,y,s,t){tr(x,y,s,.2,()=>{ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=3;rr(-32,-32,64,64,10);ctx.fill();ctx.stroke();[[-16,-16],[16,16],[0,0],[16,-16],[-16,16]].forEach(p=>circ(p[0],p[1],5,INK))})}
