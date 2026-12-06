// ===== Reserva 27 · Cuencos de Ramla — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-E.cue+.2)/.5);bowlTop(95,200,.85*a,t,{});const b=eb((t-E.cue+.1)/.5);bowlTop(265,200,.85*b,t,{});
  TX('EN ISRAEL',180,56,24,'#fff',t,E.isr-.2,{w:340});
  if(t>E.cue-.2)TX('2 CUENCOS',180,330,36,GLD2,t,E.cue-.2,{w:340,hl:[0],hc:'#fff'});
  if(t>E.hec-.2)TX('CON UN HECHIZO',180,380,24,'#fff',t,E.hec-.2,{w:340});
  if(t>E.pro-.2)TX('DE PROTECCIÓN',180,418,28,CYN,t,E.pro-.2,{w:340,sh:'rgba(127,224,208,.6)'});
  if(t>E.mil-.2)slam('~1.000 AÑOS',180,490,40,GLD2,t,E.mil,{st:INK,sw:8,sh:'rgba(232,168,74,.7)'})}
// ---------- S1: Ramla ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,35,32,22],[6.5,34.87,31.93,60,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Israel','Palestine'],{fill:'rgba(232,168,74,.12)',borde:'rgba(232,168,74,.8)',lw:2});
  const [rx,ry]=mapaPunto(c,34.87,31.93);
  if(t>E.ram-.2){circ(rx,ry,7+2*Math.sin(t*6),RED2,'#fff',2);shock(rx,ry,t,E.ram,RED2,90,3,.6);slam('RAMLA',180,70,38,'#fff',t,E.ram,{st:INK,sw:8,sh:'rgba(232,168,74,.7)'})}
  if(t>E.apa-.2&&t<E.ram-.2)TX('APARECIERON EN',180,70,22,'#fff',t,E.apa-.2,{w:340});
  if(t>E.edi-.2)TX('EDIFICIO',180,430,22,'#fff',t,E.edi-.2,{w:340,out:E.uno-.3});
  if(t>E.aba-.2)TX('ÉPOCA ABASÍ',180,470,28,GLD2,t,E.aba-.2,{w:340,sh:'rgba(232,168,74,.6)',out:E.uno-.3});
  if(t>E.uno-.3)TX('UNO AL LADO DEL OTRO',180,440,20,'#fff',t,E.uno-.3,{w:340});
  if(t>E.cas-.2)TX('CASI ENTEROS',180,480,26,CYN,t,E.cas-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: la palabra ----------
function s2(t,u){
  back(t,22);
  TX('EN EL CENTRO DE CADA UNO',180,50,19,'#fff',t,E.cen-.2,{w:340,out:E.cir-.3});
  const a=eb((t-T[2]-.2)/.5);const wd=eo(cl((t-E.cir)/.6,0,1))>0;
  bowlTop(180,230,2.0*a,t,{word:t>E.cir-.1});
  if(t>E.cir-.2)TX('DENTRO DE UN CÍRCULO',180,50,19,CYN,t,E.cir-.3,{w:340,out:E.pal-.3});
  if(t>E.pal-.3)TX('UNA PALABRA EN ÁRABE',180,50,20,'#fff',t,E.pal-.3,{w:340});
  if(t>E.jau-.2){slam('ḤAWṬ',180,430,44,GLD2,t,E.jau,{st:INK,sw:8,sh:'rgba(232,168,74,.7)'});shock(180,230,t,E.jau,GLD2,160,4,.6)}
  if(t>E.pr2-.3)TX('= PROTECCIÓN',180,490,28,CYN,t,E.pr2-.3,{w:340,sh:'rgba(127,224,208,.6)'})}
// ---------- S3: pseudoescritura ----------
function s3(t,u){
  back(t,33);
  TX('EL RESTO DEL TEXTO',180,50,22,'#fff',t,E.res-.2,{w:340,out:E.pse-.3});
  const a=eb((t-T[3]-.2)/.5);bowlTop(180,200,1.5*a,t,{word:true,pseudo:eo(cl((t-E.pse)/.8,0,1))});
  if(t>E.hoy-.2)TX('SEGÚN ROBERT HOYLAND',180,88,17,CYN,t,E.hoy-.3,{w:340,out:E.pse-.3});
  if(t>E.pse-.3)slam('PSEUDOESCRITURA',180,370,28,GLD2,t,E.pse,{st:INK,sw:7,sh:'rgba(232,168,74,.7)'});
  if(t>E.com-.2)TX('LETRAS REPETIDAS',180,420,22,'#fff',t,E.com-.2,{w:340,out:E.abr-.3});
  if(t>E.abr-.3){TX('COMO EL',180,420,20,'#fff',t,E.abr-.3,{w:340});slam('"ABRACADABRA"',180,470,34,CYN,t,E.abr,{st:INK,sw:7,sh:'rgba(127,224,208,.7)'})}
  if(t>E.rom-.2)TX('DE LOS ROMANOS',180,520,20,GLD2,t,E.rom-.3,{w:340})}
// ---------- S4: talismanes ----------
function s4(t,u){
  back(t,44,'rgba(127,224,208,.12)');
  TX('LOS USABAN COMO',180,50,22,'#fff',t,E.inv-.2,{w:340});if(t>E.tal-.2)slam('TALISMANES',180,100,36,GLD2,t,E.tal,{st:INK,sw:8,sh:'rgba(232,168,74,.7)'});
  const a=eb((t-E.enf+.2)/.4);if(a>0){cross(70,250,a*1.2,t);if(t>E.enf-.2)TX('ENFERMEDADES',70,320,13,'#fff',t,E.enf-.2,{w:120})}
  const b=eb((t-E.mal+.2)/.4);if(b>0){dice(180,250,b*1.2,t);if(t>E.mal-.2)TX('MALA SUERTE',180,320,13,'#fff',t,E.mal-.2,{w:120})}
  const c=eb((t-E.mdo+.2)/.4);if(c>0){eye(290,250,c*1.2,t);if(t>E.mdo-.2)TX('MAL DE OJO',290,320,13,'#fff',t,E.mdo-.2,{w:120})}
  if(t>E.ojo-.2)shock(290,250,t,E.ojo,CYN,80,3,.5);
  if(t>E.fam-.2&&t<E.enf-.2)TX('FAMILIAS',180,250,28,CYN,t,E.fam-.2,{w:340})}
// ---------- S5: dato clave ----------
function s5(t,u){
  back(t,55,'rgba(232,168,74,.14)');
  TX('DATO CLAVE',180,56,26,'#fff',t,E.dat-.2,{w:340,out:E.exc-.3,hl:[1],hc:GLD2});
  if(t>E.exc-.3)TX('SEGÚN LOS EXCAVADORES',180,56,18,CYN,t,E.exc-.3,{w:340});
  const a=eb((t-T[5]-.2)/.5);bowlTop(180,210,1.4*a,t,{word:true});
  if(t>E.pri-.2){slam('LOS PRIMEROS',180,380,38,GLD2,t,E.pri,{st:INK,sw:8,sh:'rgba(232,168,74,.7)'});shock(180,210,t,E.pri,GLD2,140,4,.6)}
  if(t>E.cie-.3)TX('EN UNA EXCAVACIÓN CIENTÍFICA',180,440,17,'#fff',t,E.cie-.3,{w:340});
  if(t>E.isr2-.2)TX('EN ISRAEL',180,480,28,CYN,t,E.isr2-.2,{w:340,sh:'rgba(127,224,208,.6)'})}
// ---------- S6: el mercado ----------
function s6(t,u){
  back(t,66);
  TX('LOS DEMÁS',180,56,24,'#fff',t,E.dem-.2,{w:340});
  if(t>E.ven-.2)TX('VENÍAN DEL',180,100,22,'#fff',t,E.ven-.2,{w:340,out:E.mer-.2});
  for(let i=0;i<3;i++){const k=eb((t-(E.dem+.1+i*.15))/.3);if(k>0)bowlSide(70+i*110,250,.8*k,t)}
  if(t>E.mer-.2)slam('MERCADO',180,400,40,RED2,t,E.mer,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'});
  if(t>E.ant-.2)TX('DE ANTIGÜEDADES',180,450,24,'#fff',t,E.ant-.2,{w:340});
  const ou=win(t,T[7]-.7,T[7]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,88,'rgba(232,168,74,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(232,168,74,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();ctx.save();ctx.scale(.55,.55);ctx.translate(-130,0);bowlTop(0,0,1,t,{word:true});bowlTop(260,0,1,t,{word:true});ctx.restore()});
  TX('¿TÚ USARÍAS',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.amu-.2)TX('UN AMULETO ASÍ?',180,440,28,GLD2,t,E.amu-.2,{w:330});
  btn(180,505,22,'COMENTA',t,E.asi+.2);if(t>E.asi+.2&&t<E.asi+.7)shock(180,505,t,E.asi+.2,GLD2,120,4,.5);
  if(t>52.2)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,52.2,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
