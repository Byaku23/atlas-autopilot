// ===== Reserva 50 · Pez de 130 años — escenas =====
function s0(t,u){
  const c=mapaCam(t,[[0,-100,40,9],[3.4,-109.5,47.6,24,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,-109.5,47.6);
  if(t>E.mon-.5){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.mon-.5,RED2,100,3,.6)}
  TX('RÍO MISSOURI',180,56,26,'#fff',t,E.rio-.2,{w:340});
  if(t>E.mon-.2)slam('MONTANA',180,100,32,AQU2,t,E.mon,{st:INK,sw:8,sh:'rgba(90,208,224,.7)'});
  if(t>E.cien-.8)TX('PECES DE MÁS DE',180,450,22,'#fff',t,E.cien-.8,{w:340});
  if(t>E.cien-.2)slam('100 AÑOS',180,500,42,GLD,t,E.cien,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'})}
// ---------- S1: matalotes y los 40 años ----------
function s1(t,u){
  back(t,22);
  const a=eb((t-E.mat+.3)/.5);fish(180,260,1.3*a,t);
  slam('MATALOTES AZULES',180,60,28,AQU2,t,E.mat-.1,{st:INK,sw:8,sh:'rgba(90,208,224,.7)'});
  if(t>E.dec-.2)TX('DURANTE DÉCADAS SE CREYÓ',180,420,20,'#fff',t,E.dec-.2,{w:340});
  if(t>E.cua-.2)slam('VIVÍAN ~40 AÑOS',180,480,32,RED2,t,E.cua,{st:INK,sw:8,sh:'rgba(255,90,90,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: otolitos y carbono ----------
function s2(t,u){
  back(t,33);
  TX('UN ESTUDIO CONTÓ',180,50,22,'#fff',t,E.est-.2,{w:340});
  if(t>E.ani-.2){const q=eb((t-E.ani+.2)/.5);otolith(180,200,1.4*q,t,Math.min(14,Math.floor((t-E.ani)*3)))}
  if(t>E.ani-.2)TX('ANILLOS DE CRECIMIENTO',180,310,18,AQU2,t,E.ani-.2,{w:340});
  if(t>E.oto-.2)slam('OTOLITOS',180,355,30,GLD,t,E.oto,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  if(t>E.car-.2){const q=eb((t-E.car+.2)/.5);atom(180,415,q,t)}
  if(t>E.car-.2)TX('CONFIRMADO CON CARBONO',180,478,18,'#fff',t,E.car-.2,{w:340});
  if(t>E.rad-.2)slam('RADIACTIVO',180,512,24,RED2,t,E.rad,{st:INK,sw:7,sh:'rgba(255,90,90,.7)'});
  if(t>E.nuc-.2)TX('DE PRUEBAS NUCLEARES',180,100,17,'#fff',t,E.nuc-.2,{w:340})}
// ---------- S3: 130 años ----------
function s3(t,u){
  back(t,44);
  TX('PUEDEN LLEGAR A',180,70,22,'#fff',t,E.pue-.2,{w:340});
  if(t>E.cie-.2){const n=Math.min(130,Math.round(130*Math.min(1,(t-E.cie)/1.2)));slam(String(n),180,190,76,GLD,t,E.cie,{st:INK,sw:11,sh:'rgba(255,210,77,.7)'})}
  if(t>E.tre-.2)TX('AÑOS',180,260,30,'#fff',t,E.tre-.2,{w:340});
  const a=eb((t-E.nac+.3)/.5);fish(180,380,1.0*a,t);
  if(t>E.nac-.2)TX('ALGUNOS NACIERON A FINALES',180,470,19,'#fff',t,E.nac-.2,{w:340});
  if(t>E.sig-.2)slam('DEL SIGLO XIX',180,515,30,AQU2,t,E.sig,{st:INK,sw:8,sh:'rgba(90,208,224,.7)'});
  const ou=win(t,T[4]-.0,T[4]);}
// ---------- S4: más del 60 % ----------
function s4(t,u){
  back(t,55);
  TX('MÁS DEL',180,70,24,'#fff',t,E.ses-.3,{w:340});
  if(t>E.ses-.2){const n=Math.min(60,Math.round(60*Math.min(1,(t-E.ses)/.8)));slam(n+' %',180,170,64,AQU2,t,E.ses,{st:INK,sw:10,sh:'rgba(90,208,224,.7)'})}
  if(t>E.med-.2)TX('DE LOS PECES MEDIDOS',180,250,20,'#fff',t,E.med-.2,{w:340});
  if(t>E.nov-1.0)TX('TENÍA MÁS DE',180,330,22,'#fff',t,E.nov-1.0,{w:340});
  if(t>E.nov-.2)slam('90 AÑOS',180,400,48,GLD,t,E.nov,{st:INK,sw:10,sh:'rgba(255,210,77,.7)'});
  const q=eb((t-E.med)/.5);if(q>0)fish(180,490,.7*q,t)}
// ---------- S5: muestra pequeña ----------
function s5(t,u){
  back(t,66);
  TX('PERO FUERON',180,70,24,'#fff',t,T[5]+.2,{w:340});
  if(t>E.cin-.2)slam('~50 PECES',180,150,44,RED2,t,E.cin,{st:INK,sw:9,sh:'rgba(255,90,90,.7)'});
  if(t>E.sol-.3)TX('DE UNA SOLA',180,230,24,'#fff',t,E.sol-.3,{w:340});
  if(t>E.pob-.2)slam('POBLACIÓN',180,280,38,GLD,t,E.pob,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'});
  if(t>E.cin){for(let i=0;i<9;i++){const q=eb((t-E.cin-i*.1)/.4);if(q>0)fish(70+(i%3)*110,380+Math.floor(i/3)*60,.3*q,t+i)}}
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=AQU;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(90,208,224,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(90,208,224,.35)');ctx.fillStyle=AQU;rr(-120,-75,240,150,20);ctx.fill();fish(0,0,.6,t)});
  TX('¿TÚ TE IMAGINABAS',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.ima-.4)TX('UN PEZ TAN',180,440,26,AQU2,t,E.ima-.4,{w:330});
  if(t>E.lon-.4)slam('LONGEVO?',180,485,34,GLD,t,E.lon-.2,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  btn(180,535,22,'COMENTA',t,E.lon+.3);if(t>E.lon+.3&&t<E.lon+.8)shock(180,535,t,E.lon+.3,AQU2,120,4,.5);
  if(t>35.9)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,35.9,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:AQU2}});
