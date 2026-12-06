// ===== Reserva 49 · Planeta oculto en imágenes del Webb — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-.2)/.7);mirror(180,300,1.5*a,t);
  slam('UN PROGRAMA',180,62,34,CYN2,t,E.pro,{st:INK,sw:8,sh:'rgba(111,208,255,.7)'});
  if(t>E.inf-.2)TX('INFORMÁTICO',180,108,28,'#fff',t,E.inf-.2,{w:340});
  if(t>E.pla-.2)TX('SACÓ A LA LUZ UN PLANETA',180,465,20,'#fff',t,E.pla-.2,{w:340});
  if(t>E.esc-.2)slam('ESCONDIDO',180,505,34,GLD,t,E.esc,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  if(t>E.web-.5)TX('EN IMÁGENES DEL JAMES WEBB',180,540,17,CYN,t,E.web-.5,{w:340})}
// ---------- S1: el planeta ----------
function s1(t,u){
  back(t,22);
  star(120,300,1,t);planetOrb(250,300,14,Math.max(0,Math.min(.9,(t-E.eri)/.6))*(t>E.dis+.2?0.15:1));
  slam('51 ERIDANI B',180,60,34,CYN2,t,E.eri,{st:INK,sw:8,sh:'rgba(111,208,255,.7)'});
  if(t>E.gig-.2)TX('PLANETA GIGANTE',180,115,24,GLD,t,E.gig-.2,{w:340});
  if(t>E.tie-.8)TX('YA VISTO DESDE TIERRA',180,430,20,'#fff',t,E.tie-.8,{w:340});
  if(t>E.dis-.2)slam('PERO NO EN EL WEBB',180,480,26,RED2,t,E.dis,{st:INK,sw:7,sh:'rgba(255,90,106,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: brillo ----------
function s2(t,u){
  back(t,33);
  TX('EL BRILLO DE SU ESTRELLA',180,56,20,'#fff',t,E.bri-.2,{w:340});
  if(t>E.tap-.2)slam('LO TAPABA',180,100,34,RED2,t,E.tap,{st:INK,sw:8,sh:'rgba(255,90,106,.7)'});
  const a=eb((t-E.exo+.3)/.5);star(120,300,a,t);if(a>0)planetOrb(270,300,10,.8*a);
  if(t>E.cien-.2)slam('100.000 VECES',180,430,36,GLD,t,E.cien,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  if(t>E.ten-.2)TX('MÁS TENUE QUE SU ESTRELLA',180,480,20,'#fff',t,E.ten-.2,{w:340})}
// ---------- S3: FLIP ----------
function s3(t,u){
  back(t,44);
  TX('UNIVERSIDAD NORTHWESTERN',180,50,19,'#fff',t,E.nor-.2,{w:340});
  if(t>E.jas-.2)slam('JASON WANG',180,100,32,CYN2,t,E.jas,{st:INK,sw:8,sh:'rgba(111,208,255,.7)'});
  if(t>E.fli-.2)slam('MÉTODO FLIP',180,170,38,GLD,t,E.fli,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'});
  if(t>E.fis-.2)TX('FÍSICA',100,240,22,VIO,t,E.fis-.2,{w:150});
  if(t>E.apr-.4)TX('+ APRENDIZAJE AUTOMÁTICO',250,240,14,CYN,t,E.apr-.4,{w:200});
  const g=t<E.res-.3?1:Math.max(0,1-(t-E.res+.3)/1.2);star(120,360,Math.max(0,g),t);planetOrb(270,360,14,1-g*.85);
  if(t>E.res-.2)slam('QUITA EL RESPLANDOR',180,490,26,GLD,t,E.res,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'})}
// ---------- S4: Nature ----------
function s4(t,u){
  back(t,55);
  TX('PUBLICADO EN LA REVISTA',180,70,20,'#fff',t,T[4]+.2,{w:340});
  if(t>E.nat-.2){const q=eb((t-E.nat)/.5);tr(180,200,q,0,()=>{ctx.fillStyle=CYN;rr(-110,-42,220,84,12);ctx.fill();txt('NATURE',0,2,46,INK,{wt:'900'})})}
  if(t>E.nov-.2)slam('NOVIEMBRE 2026',180,330,32,GLD,t,E.nov,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'})}
// ---------- S5: quince veces ----------
function s5(t,u){
  back(t,66);
  TX('SEGÚN SUS AUTORES',180,70,22,'#fff',t,E.dic-.2,{w:340});
  TX('PODRÍA MEJORAR LA SENSIBILIDAD',180,115,18,CYN,t,E.dic+.4,{w:340});
  if(t>E.qui-.2)slam('HASTA 15 VECES',180,260,40,GLD,t,E.qui,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=CYN;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(111,208,255,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(111,208,255,.35)');ctx.fillStyle=CYN;rr(-120,-75,240,150,20);ctx.fill();mirror(0,0,.9,t)});
  TX('¿TÚ CREES QUE ASÍ',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.des-.4)TX('DESCUBRIREMOS MÁS',180,440,26,CYN2,t,E.des-.4,{w:330});
  if(t>E.mun-.3)TX('MUNDOS ESCONDIDOS?',180,480,26,'#fff',t,E.mun-.3,{w:330});
  btn(180,525,22,'COMENTA',t,E.esco+.3);if(t>E.esco+.3&&t<E.esco+.8)shock(180,525,t,E.esco+.3,CYN2,120,4,.5);
  if(t>47.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,47.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:CYN2}});
