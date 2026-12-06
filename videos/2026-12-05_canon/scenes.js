// ===== Reserva 43 · Gran Cañón y Japón — escenas =====
function s0(t,u){
  const c=mapaCam(t,[[0,138,36,10],[7.5,137,37,26,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  const [px,py]=mapaPunto(c,138,36);
  if(t>E.jap-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.jap,RED2,100,3,.6)}
  TX('UN CAMBIO TECTÓNICO',180,50,22,'#fff',t,E.cam-.2,{w:340});
  if(t>E.jap-.2)slam('CERCA DE JAPÓN',180,95,30,CYN,t,E.jap,{st:INK,sw:8,sh:'rgba(127,208,224,.7)'});
  if(t>E.gra-.3){ctx.fillStyle='rgba(18,10,6,.7)';ctx.fillRect(0,330,360,310);const a=eb((t-E.gra+.3)/.4);canyon(180,440,1.0*a,t);TX('AYUDÓ A FORMAR EL',180,360,20,'#fff',t,E.gra-.3,{w:340});slam('GRAN CAÑÓN',180,400,32,GLD2,t,E.can,{st:INK,sw:8,sh:'rgba(224,160,96,.7)'})}
  if(t>E.nue-.2)slam('+ 9.600 KM',180,290,34,ORG,t,E.nue,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
// ---------- S1: estudio ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,138,36,22],[7,138,36,30,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  TX('UN ESTUDIO EN',180,50,20,'#fff',t,E.est-.2,{w:340});
  if(t>E.sci-.2)slam('SCIENCE',180,92,36,GLD2,t,E.sci,{st:INK,sw:8,sh:'rgba(224,160,96,.7)'});
  if(t>E.diez-.2){TX('HACE 10-12 MILLONES DE AÑOS',180,420,18,'#fff',t,E.diez-.2,{w:340})}
  if(t>E.doble-.2)slam('DOBLE SUBDUCCIÓN',180,480,30,ORG,t,E.doble,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.jap2-.2)TX('JUNTO A JAPÓN',180,530,24,'#fff',t,E.jap2-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: golfo de California ----------
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,-125,30,6],[3.5,-112.5,27,16,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  TX('CAMBIAN LAS TENSIONES',180,50,20,'#fff',t,E.ten-.2,{w:340,out:E.ace-.3});
  if(t>E.pac-.2)TX('EN TODA LA PLACA DEL PACÍFICO',180,90,16,CYN,t,E.pac-.2,{w:340,out:E.ace-.3});
  if(t>E.ace-.3)slam('SE ACELERA LA APERTURA',180,60,22,ORG,t,E.ace,{st:INK,sw:7,sh:'rgba(255,179,71,.7)'});
  const [px,py]=mapaPunto(c,-112.5,27);
  if(t>E.gol-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2)}
  if(t>E.gol-.2)TX('GOLFO DE CALIFORNIA',180,450,24,'#fff',t,E.gol-.2,{w:340});
  if(t>E.baj-.2)slam('BAJA CALIFORNIA',180,505,30,GLD2,t,E.baj,{st:INK,sw:8,sh:'rgba(224,160,96,.7)'});
  if(t>E.mex-.8)TX('SE SEPARA DE MÉXICO',180,555,22,'#fff',t,E.mex-.8,{w:340})}
// ---------- S3: río Colorado ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,-114,33,10],[4,-112.1,36.1,26,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  TX('EL RÍO COLORADO',180,56,26,'#fff',t,E.rio-.2,{w:340});
  if(t>E.sal-.2)TX('ENCONTRÓ UNA SALIDA AL MAR',180,100,20,CYN,t,E.sal-.2,{w:340});
  const a=eb((t-E.exc+.3)/.5);if(a>0){ctx.fillStyle='rgba(18,10,6,.7)';ctx.fillRect(0,330,360,310);canyon(180,450,1.0*a,t)}
  if(t>E.exc-.2)slam('AYUDÓ A EXCAVAR',180,370,28,GLD2,t,E.exc,{st:INK,sw:8,sh:'rgba(224,160,96,.7)'});
  if(t>E.can2-.2)slam('EL CAÑÓN',180,560,34,ORG,t,E.can2,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
// ---------- S4: rapidez ----------
function s4(t,u){
  back(t,44);
  TX('LA APERTURA TARDÓ',180,56,22,'#fff',t,E.tar-.2,{w:340});
  if(t>E.seis-.2)slam('6 A 13 MILLONES',180,110,32,GLD2,t,E.seis,{st:INK,sw:8,sh:'rgba(224,160,96,.7)'});
  const k=eio(Math.min(1,Math.max(0,(t-E.tre)/2)));plates(180,280,1.1,t,k);
  if(t>E.hab-1.6)TX('MUCHO MENOS DE LO HABITUAL',180,430,20,'#fff',t,E.hab-1.6,{w:340});
  if(t>E.hab-.3)TX('(SUELE SER 30-80 MILLONES)',180,480,16,CYN,t,E.hab-.3,{w:340})}
// ---------- S5: modelo ----------
function s5(t,u){
  back(t,55);
  TX('OJO: ES LA CONCLUSIÓN',180,60,22,'#fff',t,E.eso-.2,{w:340});
  if(t>E.mod-.2)slam('DE UN MODELO',180,200,36,RED2,t,E.mod,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  if(t>E.inf-.2)slam('INFORMÁTICO',180,260,36,ORG,t,E.inf,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(224,160,96,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(224,160,96,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();canyon(0,10,.4,t)});
  TX('¿TE IMAGINABAS QUE',180,400,22,'#fff',t,E.te-.2,{w:330});if(t>E.jp3-.3)TX('JAPÓN INFLUYERA?',180,440,28,GLD2,t,E.jp3-.3,{w:330});
  btn(180,520,22,'COMENTA',t,E.inl+.3);if(t>E.inl+.3&&t<E.inl+.8)shock(180,520,t,E.inl+.3,GLD2,120,4,.5);
  if(t>42.5)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,42.5,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
