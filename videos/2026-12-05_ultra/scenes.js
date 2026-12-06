// ===== Reserva 46 · Ultraprocesados y cerebro — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.cer+.4)/.6);brain(180,320,1.25*a,t,.6+.4*Math.sin(t*3));
  slam('2 SEMANAS',180,66,40,ORG,t,.1,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.ult-.2)TX('DE ULTRAPROCESADOS',180,115,26,'#fff',t,E.ult-.2,{w:340});
  if(t>E.cer-.2)TX('CAMBIAN LA ACTIVIDAD CEREBRAL',180,470,19,'#fff',t,E.cer-.2,{w:340});
  if(t>E.jov-.2)slam('EN JÓVENES',180,505,32,PKB,t,E.jov,{st:INK,sw:8,sh:'rgba(255,143,176,.7)'});
  if(t>E.peq-.2)TX('SEGÚN UN ESTUDIO PEQUEÑO',180,540,17,CYN,t,E.peq-.2,{w:340})}
// ---------- S1: participantes ----------
function s1(t,u){
  back(t,22);
  slam('VIRGINIA TECH',180,60,32,'#fff',t,E.vir,{st:INK,sw:8,sh:'rgba(127,208,224,.6)'});
  if(t>E.v22-.2)slam('22 ADULTOS',180,120,34,ORG,t,E.v22,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  dots(62,215,22,0,t,E.v22);
  if(t>E.die-.2)TX('DE 18 A 25 AÑOS',180,480,26,'#fff',t,E.die-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: dos dietas ----------
function s2(t,u){
  back(t,33);
  slam('2 DIETAS',180,56,34,'#fff',t,E.dos2,{st:INK,sw:8,sh:'rgba(255,255,255,.4)'});
  if(t>E.dts+.4)TX('DE 2 SEMANAS CADA UNA',180,100,20,CYN,t,E.dts+.4,{w:340});
  const a=eb((t-E.och+.3)/.5);bag(100,260,1.2*a);
  if(t>E.och-.2)slam('+80 %',100,370,32,RED2,t,E.och,{st:INK,sw:8,sh:'rgba(255,77,93,.7)'});
  if(t>E.ult2-.2)TX('ULTRAPROCESADOS',100,415,15,'#fff',t,E.ult2-.2,{w:170});
  const b=eb((t-E.nin+.3)/.5);apple(260,260,1.2*b);
  if(t>E.nin-.2)slam('NINGUNO',260,370,30,GRN,t,E.nin,{st:INK,sw:8,sh:'rgba(127,224,160,.7)'});
  if(t>E.mis-.2)TX('MISMOS NUTRIENTES',180,490,24,YEL,t,E.mis-.2,{w:340})}
// ---------- S3: resonancia y cerebro ----------
function s3(t,u){
  back(t,44);
  TX('RESONANCIA MIENTRAS',180,50,20,'#fff',t,E.res-.2,{w:340});
  if(t>E.bat-.2)TX('BEBÍAN UN BATIDO',180,82,20,'#fff',t,E.bat-.2,{w:340});
  if(t>E.die3-.2)slam('18–21 AÑOS',180,140,34,ORG,t,E.die3,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  const a=eb((t-E.cor+.3)/.5);const act=t>E.men?Math.max(.05,1-(t-E.men)*1.4):1;brain(180,310,1.3*a,t,act);
  if(t>E.orb-.2)TX('CORTEZA ORBITOFRONTAL',180,430,20,YEL,t,E.orb-.2,{w:340});
  if(t>E.rec-.2)TX('VALORA LA RECOMPENSA DE LA COMIDA',180,462,15,'#fff',t,E.rec-.2,{w:340});
  if(t>E.men-.2)slam('MENOS ACTIVA',180,510,34,RED2,t,E.men,{st:INK,sw:8,sh:'rgba(255,77,93,.7)'})}
// ---------- S4: el otro grupo y el tamaño ----------
function s4(t,u){
  back(t,55);
  TX('DE 22 A 25 AÑOS',180,56,24,'#fff',t,E.v22b-.2,{w:340});
  const a=eb((t-T[4]-.2)/.5);brain(180,170,.9*a,t,1);
  if(t>E.no-.2)slam('NO',180,285,44,GRN,t,E.no,{st:INK,sw:9,sh:'rgba(127,224,160,.7)'});
  if(t>E.sie-1.5)TX('ESE GRUPO JOVEN:',180,340,18,CYN,t,E.sie-1.5,{w:340});
  dots(62,385,22,7,t,E.sie-1.2);
  if(t>E.sie-.2)slam('SOLO 7',180,520,36,RED2,t,E.sie,{st:INK,sw:8,sh:'rgba(255,77,93,.7)'})}
// ---------- S5: autores ----------
function s5(t,u){
  back(t,66);
  TX('LOS PROPIOS AUTORES DICEN',180,70,19,'#fff',t,E.aut-.2,{w:340});
  const q=eb((t-E.peq2)/.5);if(q>0)tr(180,230,q*(1+.04*Math.sin(t*4)),0,()=>{txt('?',0,0,150,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.peq2-.2)slam('PEQUEÑO',180,370,40,ORG,t,E.peq2,{st:INK,sw:9,sh:'rgba(255,179,71,.7)'});
  if(t>E.exp-.2)slam('EXPLORATORIO',180,430,34,YEL,t,E.exp,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=PKB;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(255,143,176,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(255,143,176,.35)');ctx.fillStyle=PKB;rr(-120,-75,240,150,20);ctx.fill();brain(0,0,.6,t,1)});
  TX('¿TÚ CREES QUE LO QUE COMES',180,400,19,'#fff',t,E.tu-.2,{w:330});if(t>E.cam-.5)TX('CAMBIA TU CEREBRO?',180,445,28,ORG,t,E.cam-.5,{w:330});
  btn(180,520,22,'COMENTA',t,E.cer2+.3);if(t>E.cer2+.3&&t<E.cer2+.8)shock(180,520,t,E.cer2+.3,ORG,120,4,.5);
  if(t>51.6)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,51.6,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:ORG}});
