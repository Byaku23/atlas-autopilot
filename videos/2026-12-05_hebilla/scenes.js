// ===== Reserva 45 · Hebilla esmaltada — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.heb+.1)/.6);buckle(180,300,1.3*a,t,.06*Math.sin(t*1.5));
  TX('UNA HEBILLA',180,56,28,'#fff',t,E.heb-.2,{w:340});
  if(t>E.mil-.2)slam('1.800 AÑOS',180,110,38,BRZ2,t,E.mil,{st:INK,sw:8,sh:'rgba(224,176,102,.7)'});
  if(t>E.bos-.2)TX('HALLADA EN UN BOSQUE',180,470,20,'#fff',t,E.bos-.2,{w:340});
  if(t>E.ucr-.2)slam('DE UCRANIA',180,505,30,YEL,t,E.ucr,{st:INK,sw:7,sh:'rgba(242,194,48,.7)'});
  if(t>E.gue-.2)TX('¿GUERRERO NÓMADA?',180,540,18,CYN,t,E.gue-.2,{w:340})}
// ---------- S1: mapa ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,25,50,9],[3.2,36.5,47.6,26,eio]]);
  mapaTextura(TEX,c,{dim:.38,sat:1.1});
  const [px,py]=mapaPunto(c,36.5,47.6);
  if(t>E.tse-.3){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.tse-.3,RED2,100,3,.6)}
  TX('LA ENCONTRARON VECINOS',180,60,19,'#fff',t,E.vec-.2,{w:340});
  if(t>E.tse-.2)slam('BOSQUE DE TSETSYN',180,110,26,BRZ2,t,E.tse,{st:INK,sw:7,sh:'rgba(224,176,102,.7)'});
  if(t>E.sur-.2)TX('SURESTE DE UCRANIA',180,500,22,YEL,t,E.sur-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: tamaño y colores ----------
function s2(t,u){
  back(t,22);
  const a=eb((t-E.mid+.1)/.4);buckle(150,300,1.2*a,t);
  if(a>0){ctx.strokeStyle=BRZ2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(240,217);ctx.lineTo(240,383);ctx.moveTo(232,217);ctx.lineTo(248,217);ctx.moveTo(232,383);ctx.lineTo(248,383);ctx.stroke()}
  if(t>E.dos-.2)slam('2 CM',300,300,34,BRZ2,t,E.dos,{st:INK,sw:8,sh:'rgba(224,176,102,.7)'});
  TX('MIDE UNOS 2 CM POR LADO',180,56,20,'#fff',t,E.mid-.2,{w:340});
  if(t>E.esm-.2)TX('ESMALTE',180,470,22,'#fff',t,E.esm-.2,{w:340});
  if(t>E.ver-.2)TX('VERDE AZULADO',90,510,18,TEAL,t,E.ver-.2,{w:160});
  if(t>E.azu-.2)TX('AZUL',200,510,18,'#6fa0ff',t,E.azu-.2,{w:90});
  if(t>E.ama-.2)TX('AMARILLO',290,510,18,YEL,t,E.ama-.2,{w:110})}
// ---------- S3: siglo y Dacia ----------
function s3(t,u){
  back(t,33);
  TX('SE DATA EN LOS',180,60,22,'#fff',t,E.dat-.2,{w:340});
  if(t>E.sig-.2)slam('SIGLOS II–III',180,150,40,BRZ2,t,E.sig,{st:INK,sw:8,sh:'rgba(224,176,102,.7)'});
  if(t>E.cri-.2)slam('D. C.',180,205,34,YEL,t,E.cri,{st:INK,sw:8,sh:'rgba(242,194,48,.7)'});
  const a=eb((t-E.dac+.5)/.6);if(a>0)tr(180,360,a,0,()=>{ctx.fillStyle='#8a2a1a';ctx.strokeStyle='#e0b066';ctx.lineWidth=4;rr(-90,-60,180,120,8);ctx.fill();ctx.stroke();ctx.fillStyle=BRZ2;ctx.fillRect(-60,-34,120,6);ctx.fillRect(-60,28,120,6);txt('SPQR',0,0,42,BRZ2,{wt:'900'})});
  if(t>E.dac-.8)TX('PROVINCIA ROMANA',180,480,22,'#fff',t,E.dac-.8,{w:340});
  if(t>E.dac-.2)slam('DE DACIA',180,520,34,RED2,t,E.dac,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'})}
// ---------- S4: cinturón y profesor ----------
function s4(t,u){
  back(t,44);
  const a=eb((t-E.pie+.2)/.5);
  strap(180,200,260,a);if(a>0)buckle(180,200,.45*a,t);
  TX('CON ELLA HABÍA',180,56,22,'#fff',t,T[4]+.2,{w:340});
  if(t>E.pie-.2)TX('OTRA PIEZA DEL CINTURÓN',180,120,20,BRZ2,t,E.pie-.2,{w:340});
  const b=eb((t-E.tres)/.5);if(b>0){disc(100,300,24,b);disc(180,300,24,b);disc(260,300,24,b)}
  if(t>E.tres-.2)slam('3 OBJETOS REDONDOS',180,360,26,YEL,t,E.tres,{st:INK,sw:7,sh:'rgba(242,194,48,.7)'});
  if(t>E.pro-.2)TX('PROF. ANTONII MOISEI',180,430,20,'#fff',t,E.pro-.2,{w:340});
  if(t>E.sar-.9)TX('PIENSA: GUERRERO',180,472,18,CYN,t,E.sar-.9,{w:340,out:E.sar+.0});
  if(t>E.sar-.2)slam('SÁRMATA',180,495,34,BRZ2,t,E.sar,{st:INK,sw:8,sh:'rgba(224,176,102,.7)'})}
// ---------- S5: quién ----------
function s5(t,u){
  back(t,55);
  TX('NO SE SABE',180,60,26,'#fff',t,E.sabe-.2,{w:340});
  const q=eb((t-E.qui)/.5);if(q>0)tr(180,210,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,130,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.qui-.2)slam('QUIÉN LA PERDIÓ',180,320,30,RED2,t,E.qui,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  if(t>E.tra-.2)TX('TRABAJO ROMANO',180,385,22,'#fff',t,E.tra-.2,{w:340});
  if(t>E.rom+.3)TX('PROVINCIAL',180,418,22,BRZ2,t,E.rom+.3,{w:340});
  if(t>E.com-.2)slam('COMERCIO',180,462,26,YEL,t,E.com,{st:INK,sw:7,sh:'rgba(242,194,48,.7)'});
  if(t>E.tro-.2)slam('TROFEO DE GUERRA',180,508,26,CYN,t,E.tro,{st:INK,sw:7,sh:'rgba(127,208,224,.6)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=BRZ;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(224,176,102,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(224,176,102,.35)');ctx.fillStyle=BRZ;rr(-120,-75,240,150,20);ctx.fill();buckle(0,0,.7,t)});
  TX('¿TÚ QUÉ CREES?',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.cre-.5)TX('¿DE QUIÉN FUE?',180,445,26,BRZ2,t,E.cre-.5,{w:330});
  btn(180,520,22,'COMENTA',t,E.cre+.3);if(t>E.cre+.3&&t<E.cre+.8)shock(180,520,t,E.cre+.3,BRZ2,120,4,.5);
  if(t>45.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,45.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:BRZ2}});
