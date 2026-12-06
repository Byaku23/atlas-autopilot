// ===== Reserva 47 · Meteorito marciano — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.met+.1)/.6);rock(180,300,1.8*a,t);
  slam('METEORITO',180,62,38,SND2,t,E.met,{st:INK,sw:8,sh:'rgba(224,176,112,.7)'});
  if(t>E.mar-.2)slam('DE MARTE',180,110,34,RED2,t,E.mar,{st:INK,sw:8,sh:'rgba(255,90,61,.7)'});
  if(t>E.sah-.2)TX('HALLADO EN EL SAHARA',180,490,22,'#fff',t,E.sah-.2,{w:340});
  if(t>E.ant-.2)slam('DE LOS MÁS ANTIGUOS',180,530,19,YEL,t,E.ant,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'})}
// ---------- S1: mapa ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,0,17,9],[3.4,-4.9,23.6,26,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,-4.9,23.6);
  if(t>E.sal-.5){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.sal-.5,RED2,100,3,.6)}
  slam('TEGHAZA 001',180,60,32,'#fff',t,E.teg,{st:INK,sw:7,sh:'rgba(224,176,112,.7)'});
  if(t>E.sal-.2)TX('SALINA DE TEGHAZA',180,470,22,SND2,t,E.sal-.2,{w:340});
  if(t>E.mal-.2)TX('MALÍ',180,505,30,'#fff',t,E.mal-.2,{w:340});
  if(t>E.v22-.2)slam('HALLADO EN 2022',180,110,26,YEL,t,E.v22-.1,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: peso y edad ----------
function s2(t,u){
  back(t,22);
  const a=eb((t-E.pes)/.5);rock(180,200,1.0*a,t);
  if(t>E.och-.2)slam('CASI 800 G',180,320,36,SND2,t,E.och,{st:INK,sw:8,sh:'rgba(224,176,112,.7)'});
  if(t>E.for-.2)TX('SE FORMÓ HACE MÁS DE',180,400,20,'#fff',t,E.for-.2,{w:340});
  if(t>E.cua-.2){const n=Math.min(4100,Math.round(4100*Math.min(1,(t-E.cua)/1.2)));slam((n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):String(n)),180,455,40,YEL,t,E.cua,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'})}
  if(t>E.mil-.2)TX('MILLONES DE AÑOS',180,505,26,SND2,t,E.mil-.2,{w:340})}
// ---------- S3: estudio ----------
function s3(t,u){
  back(t,33);
  TX('SU ESTUDIO',180,56,24,'#fff',t,T[3]+.2,{w:340});
  if(t>E.yan-.2)slam('YANG LIU',180,130,34,SND2,t,E.yan,{st:INK,sw:8,sh:'rgba(224,176,112,.7)'});
  if(t>E.lab-.2)TX('LABORATORIO DE PROPULSIÓN A REACCIÓN',180,185,15,CYN,t,E.lab-.2,{w:340});
  if(t>E.nas-.2)slam('NASA',180,250,40,'#fff',t,E.nas,{st:INK,sw:9,sh:'rgba(127,208,224,.6)'});
  if(t>E.sci-.2){const q=eb((t-E.sci)/.5);tr(180,370,q,0,()=>{ctx.fillStyle=SND;rr(-110,-45,220,90,12);ctx.fill();txt('SCIENCE',0,-6,40,INK,{wt:'900'});txt('revista científica',0,28,14,'#5a3a20',{wt:'700'})})}
  if(t>E.oct-.2)slam('OCTUBRE 2026',180,470,30,YEL,t,E.oct,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'})}
// ---------- S4: agua y origen ----------
function s4(t,u){
  back(t,44);
  TX('LA ROCA MUESTRA SEÑALES',180,50,19,'#fff',t,E.roc-.2,{w:340});
  const a=eb((t-T[4]-.1)/.5);const wet=t>E.agu-.2?Math.min(1,(t-E.agu+.2)/.5):0;rock(180,150,.95*a,t,wet);
  if(t>E.agu-.2)slam('AGUA LÍQUIDA',180,255,32,BLU,t,E.agu,{st:INK,sw:8,sh:'rgba(111,184,255,.7)'});
  if(t>E.ori-.2){const q=eb((t-E.ori+.2)/.5);planet(180,380,70*q,t);
   if(t>E.tre-.2){const n=Math.min(13,Math.floor((t-E.tre+.2)*8));for(let i=0;i<n;i++){const ang=(i*2.4)%3.1+0.2,rr2=18+((i*29)%40);ctx.fillStyle=YEL;ctx.beginPath();ctx.arc(180+Math.cos(ang)*rr2*1.0,395+Math.sin(ang)*rr2*.9,4,0,Math.PI*2);ctx.fill()}}}
  if(t>E.des-.2)TX('ORIGEN EXACTO: DESCONOCIDO',180,468,17,RED2,t,E.des-.2,{w:340});
  if(t>E.tre-.2)slam('13 POSIBLES LUGARES',180,505,24,YEL,t,E.tre,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'});
  if(t>E.alt-.2)TX('TIERRAS ALTAS DEL SUR',180,538,17,'#fff',t,E.alt-.2,{w:340})}
// ---------- S5: cautela ----------
function s5(t,u){
  back(t,55);
  TX('EL ESTUDIO',180,70,24,'#fff',t,T[5]+.1,{w:340});
  if(t>E.hab-.2)slam('NO HABLA DE VIDA',180,150,34,RED2,t,E.hab,{st:INK,sw:8,sh:'rgba(255,90,61,.7)'});
  const q=eb((t-E.sol+.3)/.5);rock(180,300,1.5*q,t);
  if(t>E.sol-.2)slam('UNA SOLA MUESTRA',180,450,32,YEL,t,E.sol,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=SND;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(224,176,112,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(224,176,112,.35)');ctx.fillStyle=SND;rr(-120,-75,240,150,20);ctx.fill();planet(0,0,48,t)});
  TX('¿TÚ CREES QUE ALGÚN DÍA',180,400,20,'#fff',t,E.tu-.2,{w:330});if(t>E.vida2-.5)TX('ENCONTRAREMOS VIDA',180,440,24,SND2,t,E.vida2-.5,{w:330});
  if(t>E.mar2-.4)TX('EN MARTE?',180,478,28,'#fff',t,E.mar2-.4,{w:330});
  btn(180,522,22,'COMENTA',t,E.mar2+.3);if(t>E.mar2+.3&&t<E.mar2+.8)shock(180,522,t,E.mar2+.3,SND2,120,4,.5);
  if(t>46.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,46.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:SND2}});
