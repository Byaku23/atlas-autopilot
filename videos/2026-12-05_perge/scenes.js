// ===== Reserva 34 · Estatua de Perge — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.est+.1)/.5);statue(180,300,1.15*a,t);
  TX('UNA ESTATUA DE MÁRMOL',180,52,22,'#fff',t,E.est-.2,{w:340});
  if(t>E.muj-.2)TX('DE UNA MUJER',180,92,28,GLD2,t,E.muj-.2,{w:340});
  if(t>E.mil-.2)slam('1.800 AÑOS',180,475,40,GLD2,t,E.mil,{st:INK,sw:8,sh:'rgba(217,184,106,.7)'});
  if(t>E.per-.2)TX('PERGE',180,535,24,'#fff',t,E.per-.2,{w:340,out:E.ant-.3});
  if(t>E.ant-.3)TX('CERCA DE ANTALYA, TURQUÍA',180,535,18,CYN,t,E.ant-.3,{w:340})}
// ---------- S1: mapa y profundidad ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,32,38,10],[3.2,30.85,36.96,30,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Turkey'],{fill:'rgba(217,184,106,.12)',borde:'rgba(217,184,106,.8)',lw:2});
  const [px,py]=mapaPunto(c,30.85,36.96);
  circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);if(t>E.tre-1.2)shock(px,py,t,E.tre-1.2,RED2,100,3,.6);
  slam('PERGE',180,66,34,'#fff',t,.3,{st:INK,sw:7,sh:'rgba(217,184,106,.7)'});
  if(t>E.tre-.2){ctx.fillStyle='rgba(20,15,10,.72)';ctx.fillRect(0,330,360,310);ctx.fillStyle='#6a4a30';ctx.fillRect(0,330,360,14);const q=eb((t-E.tre)/.6);ctx.strokeStyle=GLD2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(60,344);ctx.lineTo(60,344+130*q);ctx.stroke();slam('3 METROS',180,390,34,GLD2,t,E.tre,{st:INK,sw:8,sh:'rgba(217,184,106,.7)'});TX('BAJO TIERRA',180,440,22,'#fff',t,E.met-.2,{w:340})}
  if(t>E.pat-.2)TX('PATIO DE EJERCICIO',180,500,20,CYN,t,E.pat-.2,{w:340,out:E.ban-.3});
  if(t>E.ban-.3)TX('DE LOS BAÑOS DEL NORTE',180,500,20,GLD2,t,E.ban-.3,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: tamaño y siglo ----------
function s2(t,u){
  back(t,22);
  const a=eb((t-E.cie+.1)/.4);statue(110,300,1.0*a,t);
  if(a>0){ctx.strokeStyle=GLD2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(220,134*(1)+0);ctx.lineTo(220,476);ctx.moveTo(210,134);ctx.lineTo(230,134);ctx.moveTo(210,476);ctx.lineTo(230,476);ctx.stroke()}
  if(t>E.cie-.2)slam('174 CM',280,300,34,GLD2,t,E.cie,{st:INK,sw:8,sh:'rgba(217,184,106,.7)'});
  if(t>E.per2-.2)TX('TAMAÑO REAL',180,56,26,'#fff',t,E.per2-.2,{w:340});
  if(t>E.sig-.2)TX('SIGLO II',180,540,34,'#fff',t,E.sig-.2,{w:340,out:E.cri-.2});
  if(t>E.cri-.2)slam('D. C.',180,540,38,GLD2,t,E.cri,{st:INK,sw:8,sh:'rgba(217,184,106,.7)'})}
// ---------- S3: el ministro ----------
function s3(t,u){
  back(t,33);
  TX('EL MINISTRO DE CULTURA',180,56,20,'#fff',t,E.min-.2,{w:340});
  if(t>E.min+1.8)TX('Y TURISMO DE TURQUÍA',180,92,20,'#fff',t,E.min+1.8,{w:340});
  if(t>E.ers-.2)slam('MEHMET NURI ERSOY',180,170,26,GLD2,t,E.ers,{st:INK,sw:7,sh:'rgba(217,184,106,.7)'});
  const a=eb((t-E.mar2+.1)/.4);if(a>0){statue(180,360,.8*a,t,Math.min(1,(t-E.mar2)))}
  if(t>E.mar2-.2)TX('AÚN SE VEN LAS MARCAS',180,250,18,'#fff',t,E.mar2-.2,{w:340,out:E.esc-.3});
  if(t>E.esc-.3)slam('DE LOS ESCULTORES',180,250,26,GLD2,t,E.esc,{st:INK,sw:7,sh:'rgba(217,184,106,.7)'})}
// ---------- S4: detalles ----------
function s4(t,u){
  back(t,44);
  TX('SE APRECIAN',180,56,24,'#fff',t,.2+T[4]-.2,{w:340});
  const a=eb((t-T[4]-.1)/.5);statue(180,330,1.2*a,t);
  if(t>E.tren-.2)TX('LAS TRENZAS',100,160,22,GLD2,t,E.tren-.2,{w:180});
  if(t>E.pli-.2)TX('LOS PLIEGUES',260,330,20,CYN,t,E.pli-.2,{w:150});
  if(t>E.san-.2)TX('LAS SANDALIAS',100,490,20,'#fff',t,E.san-.2,{w:180});
  if(t>E.ded-.2)slam('Y LOS DEDOS',250,535,26,GLD2,t,E.ded,{st:INK,sw:7,sh:'rgba(217,184,106,.7)'})}
// ---------- S5: quién era ----------
function s5(t,u){
  back(t,55);
  TX('POR AHORA',180,60,26,'#fff',t,E.ahora-.2,{w:340});
  const q=eb((t-E.qui)/.5);if(q>0)tr(180,250,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,160,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.dic-.2)TX('NO SE HA DICHO',180,380,26,GLD2,t,E.dic-.2,{w:340});
  if(t>E.qui-.2)slam('QUIÉN ERA',180,450,38,RED2,t,E.qui,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(217,184,106,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(217,184,106,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();statue(0,0,.4,t)});
  TX('¿TÚ QUÉ CREES QUE',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.rep-.5)TX('REPRESENTABA?',180,440,28,GLD2,t,E.rep-.5,{w:330});
  btn(180,520,22,'COMENTA',t,E.rep+.3);if(t>E.rep+.3&&t<E.rep+.8)shock(180,520,t,E.rep+.3,GLD2,120,4,.5);
  if(t>42.5)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,42.5,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
