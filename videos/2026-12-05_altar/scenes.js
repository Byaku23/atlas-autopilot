// ===== Reserva 37 · Piedra del altar — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.alt+.1)/.5);stone(180,290,1.5*a,t);
  TX('LA PIEDRA DEL ALTAR',180,52,24,'#fff',t,E.alt-.2,{w:340});
  if(t>E.sto-.2)slam('STONEHENGE',180,100,38,GLD2,t,E.sto,{st:INK,sw:8,sh:'rgba(184,200,160,.7)'});
  if(t>E.hog-.3)TX('SIGUE SIN HOGAR',180,470,28,RED2,t,E.hog-.3,{w:340});
  if(t>E.sei-.2)slam('6 TONELADAS',100,530,24,'#fff',t,E.sei,{st:INK,sw:7,sh:'rgba(184,200,160,.7)'});
  if(t>E.cin-.2)slam('~5 METROS',265,530,24,GLD2,t,E.cin,{st:INK,sw:7,sh:'rgba(184,200,160,.7)'})}
// ---------- S1: se pensó Escocia ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-3,55,12],[2.8,-4,57,22,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['United Kingdom'],{fill:'rgba(184,200,160,.14)',borde:'rgba(184,200,160,.85)',lw:2});
  TX('DURANTE AÑOS',180,56,22,'#fff',t,E.dur-.2,{w:340});
  if(t>E.pen-.2)TX('SE PENSÓ QUE VENÍA DE',180,420,20,'#fff',t,E.pen-.2,{w:340});
  if(t>E.esc-.3)slam('ESCOCIA',180,480,44,GLD2,t,E.esc,{st:INK,sw:9,sh:'rgba(184,200,160,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: lugares descartados ----------
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,-4,57,36],[10,-3.8,57.6,56,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['United Kingdom'],{fill:'rgba(184,200,160,.12)',borde:'rgba(184,200,160,.85)',lw:2});
  TX('UN NUEVO ESTUDIO',180,50,20,'#fff',t,E.est-.2,{w:340,out:E.des-.3});
  if(t>E.des-.3)slam('DESCARTA LUGARES',180,50,26,RED2,t,E.des,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  const P=[['CAITHNESS',-3.4,58.4,E.cai],['SUTHERLAND',-4.5,58.0,E.sut],['MORAY',-3.5,57.6,E.mor],['VALLE CENTRAL',-3.9,56.1,E.val]];
  P.forEach(([nm,lo,la,tt],i)=>{if(t>tt-.2){const [px,py]=mapaPunto(c,lo,la);const q=eb((t-tt+.2)/.3);xmark(px,py,q*1.1,t);}});
  if(t>E.cai-.2)TX('CAITHNESS',180,500,18,'#fff',t,E.cai-.2,{w:340,out:E.sut-.2});
  if(t>E.sut-.2)TX('SUTHERLAND',180,500,18,'#fff',t,E.sut-.2,{w:340,out:E.mor-.2});
  if(t>E.mor-.2)TX('COSTA DE MORAY',180,500,18,'#fff',t,E.mor-.2,{w:340,out:E.val-.2});
  if(t>E.val-.2)TX('VALLE CENTRAL',180,500,18,'#fff',t,E.val-.2,{w:340})}
// ---------- S3: la roca ----------
function s3(t,u){
  back(t,33);
  const a=eb((t-E.roc+.1)/.4);stone(110,250,1.1*a,t,'#9a8a6a');
  TX('LA ROCA',180,56,26,'#fff',t,E.roc-.2,{w:340});
  if(t>E.are-.2)TX('ARENISCA DE GRANO FINO',180,430,20,GLD2,t,E.are-.2,{w:340});
  if(t>E.qui-.3){const b=eb((t-E.qui+.3)/.4);print_(265,250,b*1.0,t)}
  if(t>E.qui-.2)TX('SU QUÍMICA',180,490,22,'#fff',t,E.qui-.2,{w:340,out:E.hue-.3});
  if(t>E.hue-.3)slam('HUELLA DIGITAL',180,490,30,CYN,t,E.hue,{st:INK,sw:8,sh:'rgba(127,208,224,.7)'})}
// ---------- S4: norte de GB ----------
function s4(t,u){
  const c=mapaCam(t-T[4],[[0,-2,54,14],[4,-2.5,54.5,17,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['United Kingdom'],{fill:'rgba(184,200,160,.14)',borde:'rgba(184,200,160,.85)',lw:2});
  const k=eio(Math.min(1,Math.max(0,(t-E.nor)/2.6)));
  if(t>E.nor-.2)arrowMap(c,[-3.5,57.5],[-1.83,51.18],k,ORG);
  TX('LAS PRUEBAS APUNTAN',180,50,20,'#fff',t,E.pru-.2,{w:340});
  if(t>E.nor-.2)TX('AL NORTE DE GRAN BRETAÑA',180,90,18,CYN,t,E.nor-.2,{w:340});
  if(t>E.es3-.3)slam('¿ESCOCIA?',180,500,38,GLD2,t,E.es3,{st:INK,sw:8,sh:'rgba(184,200,160,.7)'});
  if(t>E.pro-.3)TX('LA MÁS PROBABLE',180,555,20,'#fff',t,E.pro-.3,{w:340})}
// ---------- S5: no coincide ----------
function s5(t,u){
  back(t,55);
  TX('PERO NINGÚN SITIO',180,56,24,'#fff',t,E.nin-.2,{w:340});
  const a=eb((t-E.nin)/.4);stone(110,250,.9*a,t);if(t>E.coi-.2){const q=eb((t-E.coi+.2)/.3);stone(250,250,.9*q,t,'#a89a7a');xmark(180,250,q*1.4,t)}
  if(t>E.coi-.2)slam('COINCIDE',180,400,36,RED2,t,E.coi,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  if(t>E.pir-.2)TX('DUNCAN PIRRIE, GEÓLOGO:',180,455,18,'#fff',t,E.pir-.2,{w:340});
  if(t>E.bus-.2)TX('"LA BÚSQUEDA',180,500,22,GLD2,t,E.bus-.2,{w:340,out:E.ter-.4});
  if(t>E.ter-.3)slam('NO HA TERMINADO"',180,500,26,GLD2,t,E.ter,{st:INK,sw:8,sh:'rgba(184,200,160,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(184,200,160,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(184,200,160,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();stone(0,0,.6,t,'#5a6058')});
  TX('¿TÚ DE DÓNDE CREES',180,400,24,'#fff',t,E.tu-.2,{w:330});if(t>E.vin-.5)TX('QUE VINO?',180,440,30,GLD2,t,E.vin-.5,{w:330});
  btn(180,520,22,'COMENTA',t,E.vin+.3);if(t>E.vin+.3&&t<E.vin+.8)shock(180,520,t,E.vin+.3,GLD2,120,4,.5);
  if(t>44.9)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,44.9,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
