// ===== Reserva 36 · Flecha en el pecho — escenas =====
function s0(t,u){
  back(t,11);
  TX('EN ALEMANIA',180,52,22,'#fff',t,E.ale-.2,{w:340});
  if(t>E.bro-.2)TX('UN HOMBRE DE LA EDAD DEL BRONCE',180,92,18,GLD2,t,E.bro-.2,{w:340});
  const a=eb((t-E.fle+.2)/.4);ribs(180,300,1.8*a,t,Math.max(0,(t-E.fle-.3)*2));
  if(t>E.fle-.2)TX('UNA FLECHA',180,470,28,'#fff',t,E.fle-.2,{w:340});
  if(t>E.pec-.2)slam('CLAVADA EN EL PECHO',180,520,26,RED2,t,E.pec,{st:INK,sw:7,sh:'rgba(216,69,47,.7)'})}
// ---------- S1: túmulo ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,10,50,10],[3,10.6,51.2,34,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Germany'],{fill:'rgba(212,154,90,.12)',borde:'rgba(212,154,90,.85)',lw:2});
  const [px,py]=mapaPunto(c,10.6,51.2);
  circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);if(t>E.bot-.2)shock(px,py,t,E.bot,RED2,100,3,.6);
  if(t>E.bot-.2)slam('BOTHENHEILINGEN',180,66,26,'#fff',t,E.bot,{st:INK,sw:7,sh:'rgba(212,154,90,.7)'});
  if(t>E.cen-.2)TX('CENTRO DE ALEMANIA',180,110,18,CYN,t,E.cen-.2,{w:340});
  if(t>E.tum-.2){ctx.fillStyle='rgba(20,10,6,.74)';ctx.fillRect(0,300,360,340);const a=eb((t-E.tum)/.4);mound(180,430,1.0*a,t);TX('TÚMULO FUNERARIO',180,340,24,'#fff',t,E.tum-.2,{w:340})}
  if(t>E.tre-.2)slam('3.500 AÑOS',180,540,34,GLD2,t,E.tre,{st:INK,sw:8,sh:'rgba(212,154,90,.7)'});
  if(t>E.obr-.8)TX('ANTES DE UNA OBRA',180,590,18,'#fff',t,E.obr-.8,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: 5 esqueletos, boca abajo ----------
function s2(t,u){
  back(t,22);
  TX('EN TOTAL',180,56,20,'#fff',t,E.cin-.4,{w:340});
  if(t>E.cin-.2)slam('5 ESQUELETOS',180,100,34,GLD2,t,E.cin,{st:INK,sw:8,sh:'rgba(212,154,90,.7)'});
  for(let i=0;i<5;i++){const k=eb((t-(E.esq-.1+i*.08))/.3);if(k>0)skel(80+(i%3)*100,190+Math.floor(i/3)*70,.9*k,0,t)}
  if(t>E.rar-.2)TX('LO RARO: CÓMO LO ENTERRARON',180,350,18,'#fff',t,E.rar-.2,{w:340,out:E.boc-.3});
  if(t>E.boc-.3){const a=eb((t-E.boc+.3)/.4);tr(180,430,a,0,()=>{skel(0,0,1.8,Math.PI,t);ctx.restore;});slam('BOCA ABAJO',180,350,28,RED2,t,E.boc,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'})}
  if(t>E.esp-.2)TX('NO DE ESPALDAS',180,520,24,'#fff',t,E.esp-.2,{w:340,out:E.nor-.3});
  if(t>E.nor-.3)TX('COMO ERA LO NORMAL',180,520,22,GLD2,t,E.nor-.3,{w:340})}
// ---------- S3: la arqueóloga ----------
function s3(t,u){
  back(t,33);
  TX('LA ARQUEÓLOGA',180,120,24,'#fff',t,E.arq-.2,{w:340});
  if(t>E.end-.3)slam('ANJA ENDRIGKEIT',180,180,24,GLD2,t,E.end,{st:INK,sw:8,sh:'rgba(212,154,90,.7)'});
  const rb=eb((t-E.arq)/.5);ribs(180,470,1.2*rb,t,1);
  if(t>E.lla-.3)slam('"LLAMATIVO"',180,330,44,RED2,t,E.lla,{st:INK,sw:9,sh:'rgba(216,69,47,.7)'})}
// ---------- S4: objetos ----------
function s4(t,u){
  back(t,44);
  TX('CERCA HABÍA',180,56,24,'#fff',t,E.cer-.2,{w:340});
  const a=eb((t-E.lan+.2)/.4);if(a>0)tr(90,220,a,.5,()=>{ctx.fillStyle='#6a7078';ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(16,10);ctx.lineTo(-16,10);ctx.closePath();ctx.fill();ctx.strokeStyle='#8a5a30';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,60);ctx.stroke()});
  if(t>E.lan-.2)TX('LANZA',70,300,15,'#fff',t,E.lan-.2,{w:110});
  const b=eb((t-E.pul+.2)/.4);if(b>0)tr(180,220,b,0,()=>{ctx.strokeStyle=GLD2;ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,30,0,Math.PI*2);ctx.stroke()});
  if(t>E.pul-.2)TX('PULSERA',180,300,15,'#fff',t,E.pul-.2,{w:110});
  const c2=eb((t-E.epa+.2)/.4);if(c2>0)tr(270,220,c2,.3,()=>{ctx.fillStyle='#9aa0a8';rr(-5,-60,10,100,3);ctx.fill();ctx.fillStyle='#8a5a30';rr(-24,36,48,8,3);ctx.fill();rr(-4,44,8,26,3);ctx.fill()});
  if(t>E.epa-.2)TX('ESPADA',290,300,15,'#fff',t,E.epa-.2,{w:110});
  if(t>E.sig-.3)TX('PERO ES SIGLOS POSTERIOR',180,400,20,CYN,t,E.sig-.3,{w:340});
  if(t>E.dud-.3)slam('RELACIÓN DUDOSA',180,470,32,RED2,t,E.dud,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'})}
// ---------- S5: laboratorio ----------
function s5(t,u){
  back(t,55,'rgba(127,208,224,.12)');
  TX('SU CAJA TORÁCICA',180,60,24,'#fff',t,E.caj-.2,{w:340});
  const a=eb((t-E.caj+.2)/.4);ribs(180,230,1.4*a,t,0);
  ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(t-E.caj-.3)*2));ctx.strokeStyle=GLD2;ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.strokeRect(80,130,200,200);ctx.restore();
  if(t>E.lab-.2)TX('ESTUDIO EN LABORATORIO',180,400,20,CYN,t,E.lab-.2,{w:340});
  if(t>E.rad-.2)slam('RADIOCARBONO',180,460,34,GLD2,t,E.rad,{st:INK,sw:8,sh:'rgba(212,154,90,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(212,154,90,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(212,154,90,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();ribs(0,0,.6,t,1)});
  TX('¿TÚ QUÉ CREES',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.pas-.4)TX('QUE LE PASÓ?',180,440,28,GLD2,t,E.pas-.4,{w:330});
  btn(180,520,22,'COMENTA',t,E.pas+.3);if(t>E.pas+.3&&t<E.pas+.8)shock(180,520,t,E.pas+.3,GLD2,120,4,.5);
  if(t>46.2)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,46.2,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
