// ===== Reserva 41 · Lepra en barco funerario — escenas =====
function s0(t,u){
  back(t,11);
  TX('UN HOMBRE ENTERRADO',180,52,22,'#fff',t,E.hom-.2,{w:340});
  const a=eb((t-E.bar+.1)/.4);boat(180,270,1.5*a,t);
  if(t>E.bar-.2)TX('EN UN BARCO DE ROBLE',180,420,24,GLD2,t,E.bar-.2,{w:340});
  if(t>E.cep-.2)TX('CON UNA CEPA MUY RARA',180,480,22,'#fff',t,E.cep-.2,{w:340});
  if(t>E.lep-.3)slam('DE LEPRA',180,535,40,RED2,t,E.lep,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'})}
// ---------- S1: Fallward ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,10,50,10],[3.5,8.55,53.6,36,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Germany'],{fill:'rgba(200,168,96,.12)',borde:'rgba(200,168,96,.85)',lw:2});
  const [px,py]=mapaPunto(c,8.55,53.6);
  if(t>E.fal-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.fal,RED2,100,3,.6);slam('FALLWARD',180,66,34,'#fff',t,E.fal,{st:INK,sw:7,sh:'rgba(200,168,96,.7)'})}
  if(t>E.nor-.2)TX('NOROESTE DE ALEMANIA',180,110,18,CYN,t,E.nor-.2,{w:340});
  if(t>E.c425-.3){TX('ENTRE LOS AÑOS',180,450,20,'#fff',t,E.c425-.4,{w:340});slam('425',110,515,44,GLD2,t,E.c425,{st:INK,sw:8,sh:'rgba(200,168,96,.7)'})}
  if(t>E.c450-.5){TX('Y',180,515,24,'#fff',t,E.c450-.8,{});slam('450',250,515,44,GLD2,t,E.c450-.3,{st:INK,sw:8,sh:'rgba(200,168,96,.7)'})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: el ajuar ----------
function s2(t,u){
  back(t,22);
  TX('EL BARCO MEDÍA',180,50,22,'#fff',t,E.ba2-.2,{w:340});
  const b=eb((t-E.ba2+.1)/.4);boat(180,130,1.1*b,t);
  if(t>E.cua-.2)slam('+ DE 4 METROS',180,200,30,GLD2,t,E.cua,{st:INK,sw:8,sh:'rgba(200,168,96,.7)'});
  if(t>E.tum-.2)TX('EN LA TUMBA HABÍA',180,260,20,'#fff',t,E.tum-.2,{w:340});
  const it=[[E.tro,throne,70,340,'TRONO DE ALISO'],[E.pal,basin,180,340,'PALANGANA'],[E.tab,stool,290,340,'TABURETE RÚNICO'],[E.cin,belt,180,470,'CINTURÓN MILITAR ROMANO']];
  it.forEach(([tt,fn,x,y,lab])=>{if(t>tt-.2){const q=eb((t-tt+.2)/.35);fn(x,y,1.0*q,t);TX(lab,x,y+60,13,'#fff',t,tt-.2,{w:130})}})}
// ---------- S3: ADN ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,12,49,12],[3,14,48,13,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Germany','Italy'],{fill:'rgba(200,168,96,.1)',borde:'rgba(200,168,96,.7)',lw:2});
  const k=eio(Math.min(1,Math.max(0,(t-E.dan+1.6)/1.8)));
  if(t>E.adn-.2)arrowMap(c,[19,47],[8.55,53.6],k,ORG);
  TX('SU ADN INDICA',180,56,24,'#fff',t,E.adn-.2,{w:340});
  if(t>E.dan-1.2)TX('QUE VENÍA DE LA REGIÓN DEL',180,470,18,'#fff',t,E.dan-1.6,{w:340,out:E.dan-.2});
  if(t>E.dan-.2)slam('DANUBIO',180,480,40,GLD2,t,E.dan,{st:INK,sw:8,sh:'rgba(200,168,96,.7)'})}
// ---------- S4: cepa nunca vista ----------
function s4(t,u){
  back(t,44);
  TX('ESA CEPA DE LA BACTERIA',180,56,22,'#fff',t,E.bac-.2,{w:340});
  for(let i=0;i<6;i++){const k=eb((t-(E.bac+i*.08))/.3);if(k>0)tr(60+(i%3)*120,190+Math.floor(i/3)*70,k,i,()=>{ctx.fillStyle='#8aa860';rr(-26,-8,52,16,8);ctx.fill();ctx.strokeStyle='#4a6a30';ctx.lineWidth=2;ctx.stroke()})}
  if(t>E.nun-.2)slam('NUNCA SE HABÍA VISTO',180,370,26,RED2,t,E.nun,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  if(t>E.eur-.2)TX('EN EUROPA CENTRAL',180,430,24,'#fff',t,E.eur-.2,{w:340});
  if(t>E.nrt-.4)TX('NI DEL NORTE',180,480,24,GLD2,t,E.nrt-.4,{w:340})}
// ---------- S5: hipótesis ----------
function s5(t,u){
  back(t,55);
  TX('LOS INVESTIGADORES',180,56,22,'#fff',t,E.esp-.5,{w:340});
  if(t>E.esp-.2)TX('ESPECULAN QUE PUDO SER',180,96,20,'#fff',t,E.esp-.2,{w:340});
  const a=eb((t-E.mer+.2)/.4);if(a>0)tr(180,260,a,0,()=>{ctx.fillStyle='#8a929a';ctx.strokeStyle='#3a4048';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-60);ctx.lineTo(40,-30);ctx.lineTo(30,30);ctx.lineTo(0,50);ctx.lineTo(-30,30);ctx.lineTo(-40,-30);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#c0392b';rr(-6,-60,12,40,3);ctx.fill()});
  if(t>E.mer-.2)slam('UN MERCENARIO ROMANO',180,380,24,GLD2,t,E.mer,{st:INK,sw:8,sh:'rgba(200,168,96,.7)'});
  if(t>E.hip-.8)slam('SOLO UNA HIPÓTESIS',180,450,28,RED2,t,E.hip-.4,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(200,168,96,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(200,168,96,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();boat(0,0,.9,t)});
  TX('¿QUIÉN CREES QUE FUE?',180,400,22,'#fff',t,E.qui-.2,{w:330});
  btn(180,500,22,'COMENTA',t,E.fue+.3);if(t>E.fue+.3&&t<E.fue+.8)shock(180,500,t,E.fue+.3,GLD2,120,4,.5);
  if(t>42.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,42.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
