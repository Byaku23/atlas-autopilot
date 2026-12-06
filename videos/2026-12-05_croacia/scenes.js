// ===== Reserva 30 · Croacia sumergida — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);waves(120,t,.6);
  TX('BAJO EL MAR ADRIÁTICO',180,60,24,'#fff',t,.1,{w:340,sh:'rgba(40,140,190,.6)'});
  const k=eo(cl((t-E.cim+.4)/1.2,0,1));logs(180,300,1.2,t,6,k);
  if(t>E.cro-.2)TX('CROACIA',180,170,30,GLD2,t,E.cro-.2,{w:340});
  if(t>E.cim-.2)TX('LOS CIMIENTOS',180,430,24,'#fff',t,E.cim-.2,{w:340});
  if(t>E.pre-.2)slam('PREHISTÓRICOS',180,480,34,CYN,t,E.pre,{st:INK,sw:8,sh:'rgba(111,216,232,.7)'})}
// ---------- S1: Pakoštane ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,15,44,14],[4,15.5,43.9,38,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Croatia'],{fill:'rgba(217,178,90,.12)',borde:'rgba(217,178,90,.8)',lw:2});
  const [px,py]=mapaPunto(c,15.51,43.91);
  if(t>E.pak-.2){circ(px,py,7+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.pak,RED2,90,3,.6);slam('PAKOŠTANE',180,66,34,'#fff',t,E.pak,{st:INK,sw:8,sh:'rgba(217,178,90,.7)'})}
  if(t>E.cca-.1&&t<E.pak-.2)TX('CERCA DE',180,66,22,'#fff',t,E.cca-.1,{w:340});
  if(t>E.cin-.2){const n=countV(0,5,t,E.cin,.5);TX('~'+Math.round(n)+' METROS',180,440,34,CYN,t,E.cin-.2,{w:340,sh:'rgba(111,216,232,.6)'})}
  if(t>E.pro-.2)TX('DE PROFUNDIDAD',180,486,22,'#fff',t,E.pro-.3,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: troncos y piedra ----------
function s2(t,u){
  back(t,22);waves(70,t,.35);
  TX('TRONCOS COLOCADOS',180,50,22,'#fff',t,E.tro-.2,{w:340,out:E.bas-.3});if(t>E.reg-.2)TX('DE FORMA REGULAR',180,88,24,GLD2,t,E.reg-.2,{w:340,out:E.bas-.3});
  logs(180,300,1.2,t,6,eo(cl((t-E.tro)/1.5,0,1)));
  if(t>E.bas-.3)TX('UNA BASE ESTABLE',180,60,24,'#fff',t,E.bas-.3,{w:340});
  if(t>E.pie-.3){stoneBlocks(180,250,1.1,t,eo(cl((t-E.pie)/1.2,0,1)));TX('PARA UNA ESTRUCTURA',180,420,20,'#fff',t,E.pie-.3,{w:340})}
  if(t>E.pes-.2)slam('DE PIEDRA PESADA',180,470,30,GLD2,t,E.pes,{st:INK,sw:8,sh:'rgba(217,178,90,.7)'})}
// ---------- S3: medidas ----------
function s3(t,u){
  back(t,33);
  TX('SUS MEDIDAS',180,56,24,'#fff',t,T[3]+.2,{w:340});
  const a=eo(cl((t-E.c15+.2)/.8,0,1));ctx.fillStyle='rgba(138,90,42,.9)';rr(40,200,280*a,30,6);ctx.fill();ctx.strokeStyle='#4a2a0a';ctx.lineWidth=3;rr(40,200,280*a,30,6);ctx.stroke();
  if(t>E.c15-.2){const n=countV(0,150,t,E.c15,.9);slam('~'+Math.round(n)+' M',180,290,44,GLD2,t,E.c15,{st:INK,sw:8,sh:'rgba(217,178,90,.7)'})}
  if(t>E.lar-.2)TX('DE LARGO',180,340,22,'#fff',t,E.lar-.2,{w:340});
  if(t>E.tre-.2){const b=eo(cl((t-E.tre)/.6,0,1));tr(300,215,1,0,()=>{});ctx.fillStyle='rgba(111,216,232,.35)';rr(300,200-0,20,30*0+30,4);ctx.fill();TX('13 M DE ANCHO',180,400,26,CYN,t,E.tre-.2,{w:340,out:E.par-.3})}
  if(t>E.anc-.2)TX('DE MEDIA',180,440,18,'#fff',t,E.anc-.2,{w:340,out:E.par-.3});
  if(t>E.par-.3){TX('SOLO SE HA EXAMINADO',180,400,20,'#fff',t,E.par-.3,{w:340});slam('UNA PARTE',180,450,36,RED2,t,E.par,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'})}}
// ---------- S4: hallazgos ----------
function s4(t,u){
  back(t,44);
  TX('CERCA APARECIERON',180,56,24,'#fff',t,E.cca-.2,{w:340});
  const a=eb((t-E.cer+.3)/.4);shard(110,230,1.8*a,t,-.2);
  if(t>E.cer-.2)TX('FRAGMENTOS DE CERÁMICA',180,350,20,GLD2,t,E.cer-.2,{w:340});
  const b=eb((t-E.sil+.3)/.4);blade(250,240,1.6*b,t,.3);
  if(t>E.sil-.2){TX('Y LÁMINAS DE SÍLEX',180,400,22,CYN,t,E.sil-.2,{w:340,sh:'rgba(111,216,232,.6)'});shock(250,240,t,E.sil,CYN,100,3,.6)}}
// ---------- S5: ¿de cuándo? ----------
function s5(t,u){
  back(t,55,'rgba(217,178,90,.12)');
  TX('¿DE CUÁNDO ES?',180,56,28,'#fff',t,E.cua-.2,{w:340,out:E.mue-.3,hl:[2],hc:GLD2});
  const q=eb((t-E.cua)/.5);tr(180,200,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,150,GLD2,{wt:'900',st:INK,sw:10})});
  if(t>E.sab-.2)TX('TODAVÍA NO SE SABE',180,360,24,RED2,t,E.sab-.2,{w:340,out:E.mue-.3});
  if(t>E.mue-.3)TX('MUESTRAS DE MADERA',180,330,22,'#fff',t,E.mue-.3,{w:340});
  if(t>E.mad-.2){const k=eb((t-E.mad+.2)/.4);tr(180,420,k,0,()=>{ctx.fillStyle='#1c4a62';rr(-80,-34,160,68,12);ctx.fill();ctx.strokeStyle=CYN;ctx.lineWidth=3;ctx.stroke();txt('LABORATORIO',0,0,22,'#fff',{wt:'900'})})}
  if(t>E.rad-.2){slam('RADIOCARBONO',180,500,34,GLD2,t,E.rad,{st:INK,sw:8,sh:'rgba(217,178,90,.7)'});}}
// ---------- S6: ¿para qué? ----------
function s6(t,u){
  back(t,66);
  TX('¿PARA QUÉ SERVÍA?',180,56,26,'#fff',t,E.cla-.2,{w:340,hl:[2],hc:GLD2});
  const a=eb((t-E.edi+.2)/.4);if(a>0){tr(70,250,a,0,()=>{ctx.fillStyle=STN;rr(-36,-30,72,60,4);ctx.fill();ctx.fillStyle='#8a1f1f';ctx.beginPath();ctx.moveTo(-44,-30);ctx.lineTo(0,-62);ctx.lineTo(44,-30);ctx.closePath();ctx.fill();txt('EDIFICIO',0,52,14,'#fff',{wt:'900'})})}
  const b=eb((t-E.pue+.2)/.4);if(b>0){tr(180,250,b,0,()=>{ctx.strokeStyle=STN;ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,24,44,Math.PI,0);ctx.stroke();ctx.fillStyle=STN;rr(-60,-24,120,14,4);ctx.fill();txt('PUENTE',0,52,14,'#fff',{wt:'900'})})}
  const c=eb((t-E.ter+.2)/.4);if(c>0){tr(290,250,c,0,()=>{ctx.fillStyle='#8a7a4a';ctx.beginPath();ctx.moveTo(-56,30);ctx.lineTo(-24,-30);ctx.lineTo(24,-30);ctx.lineTo(56,30);ctx.closePath();ctx.fill();txt('TERRAPLÉN',0,52,14,'#fff',{wt:'900'})})}
  if(t>E.ser-.2)TX('NO ESTÁ CLARO',180,380,28,RED2,t,E.ser-.2,{w:340})}
// ---------- S7: la cita ----------
function s7(t,u){
  back(t,77);
  TX('EL DIRECTOR DEL ESTUDIO',180,56,20,'#fff',t,E.dir-.2,{w:340});if(t>E.pa2-.2)slam('MATE PARICA',180,100,32,GLD2,t,E.pa2,{st:INK,sw:7,sh:'rgba(217,178,90,.7)'});
  const a=eb((t-E.dir+.1)/.4);tr(180,260,a,0,()=>{ctx.fillStyle='#0f3a52';rr(-140,-80,280,160,20);ctx.fill();ctx.strokeStyle=GLD;ctx.lineWidth=3;ctx.stroke();txt('“',-110,-40,70,GLD,{wt:'900'})});
  if(t>E.imp-.2)TX('IMPORTANTE',180,235,28,'#fff',t,E.imp-.2,{w:300});
  if(t>E.tec-.2)TX('Y TÉCNICAMENTE',180,275,22,CYN,t,E.tec-.2,{w:300});if(t>E.exi-.2)TX('MUY EXIGENTE',180,313,26,GLD2,t,E.exi-.2,{w:300,sh:'rgba(217,178,90,.6)'});
  const ou=win(t,T[8]-.7,T[8]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,88,'rgba(217,178,90,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(217,178,90,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();ctx.save();ctx.scale(.7,.7);logs(0,0,1,t,4,1);ctx.restore()});
  TX('¿TÚ QUÉ CREES',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.era-.3)TX('QUE ERA?',180,444,30,GLD2,t,E.era-.3,{w:330});
  btn(180,505,22,'COMENTA',t,E.era+.3);if(t>E.era+.3&&t<E.era+.8)shock(180,505,t,E.era+.3,GLD2,120,4,.5);
  if(t>50.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,50.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:GLD}});
