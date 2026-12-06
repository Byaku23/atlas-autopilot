// ===== Reserva 35 · Genomas Edad de Hielo — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.gen+.1)/.5);dna(180,280,1.9*a,t);
  TX('LOS GENOMAS DE',180,52,22,'#fff',t,E.gen-.2,{w:340});
  if(t>E.sei-.2)slam('6 CAZADORES',180,96,34,GLD2,t,E.sei,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'});
  if(t>E.hie-.3)TX('DE LA EDAD DE HIELO',180,450,26,'#fff',t,E.hie-.3,{w:340,sh:'rgba(159,200,232,.6)'});
  if(t>E.fra-.3)slam('SUROESTE DE FRANCIA',180,505,20,ORG,t,E.fra-.1,{st:INK,sw:7,sh:'rgba(255,179,71,.7)'})}
// ---------- S1: Francia, refugio ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,5,45,16],[5,1,44.8,34,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['France'],{fill:'rgba(159,200,232,.14)',borde:'rgba(159,200,232,.85)',lw:2});
  const [px,py]=mapaPunto(c,1,44.8);
  if(t>E.viv-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.viv,RED2,100,3,.6)}
  if(t>E.viv-.2)TX('ENTRE HACE',180,56,20,'#fff',t,E.viv-.2,{w:340});
  if(t>E.vei-.2)slam('23.000',100,110,36,GLD2,t,E.vei,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'});
  if(t>E.tre-.2){TX('Y',180,110,24,'#fff',t,E.tre-.3,{});slam('13.000',250,110,36,GLD2,t,E.tre,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'})}
  if(t>E.ref-.2)TX('¿UN REFUGIO AISLADO?',180,470,22,'#fff',t,E.ref-.2,{w:340,out:E.nat-.3});
  if(t>E.nat-.3)TX('PUBLICADO EN NATURE',180,470,22,CYN,t,E.nat-.3,{w:340,out:E.noa-.3});
  if(t>E.noa-.3)slam('NO ESTABA AISLADA',180,470,30,ORG,t,E.noa,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: Siberia ----------
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,40,52,9],[5,55,54,8,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['France','Russia'],{fill:'rgba(159,200,232,.1)',borde:'rgba(159,200,232,.7)',lw:2});
  const k=eio(Math.min(1,Math.max(0,(t-E.asc)/2.2)));
  if(t>E.asc-.2)arrowMap(c,[1,44.8],[90,62],k,ORG);
  TX('UNA MUJER DE HACE',180,56,20,'#fff',t,E.muj-.2,{w:340});
  if(t>E.v2-.2)slam('23.000 AÑOS',180,104,34,GLD2,t,E.v2,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'});
  if(t>E.asc-.2)TX('SU ASCENDENCIA...',180,470,22,'#fff',t,E.asc-.2,{w:340,out:E.sib-.3});
  if(t>E.sib-.3)slam('LLEGA A SIBERIA',180,470,30,ORG,t,E.sib,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
// ---------- S3: Balcanes e Italia ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,10,46,16],[5,15,43,26,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['France','Italy','Croatia','Serbia'],{fill:'rgba(159,200,232,.12)',borde:'rgba(159,200,232,.75)',lw:2});
  const k=eio(Math.min(1,Math.max(0,(t-E.per)/2.2)));
  if(t>E.per-.2)arrowMap(c,[17,43],[1,44.8],k,ORG);
  TX('HACE UNOS',180,56,20,'#fff',t,E.die-.3,{w:340});
  if(t>E.die-.2)slam('19.000 AÑOS',180,104,34,GLD2,t,E.die,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'});
  if(t>E.per-.2)TX('LLEGARON PERSONAS',180,470,22,'#fff',t,E.per-.2,{w:340});
  if(t>E.bal-.2)TX('DE LOS BALCANES',180,510,26,CYN,t,E.bal-.2,{w:340,out:E.ita-.3});
  if(t>E.ita-.3)slam('E ITALIA',180,510,32,ORG,t,E.ita,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
// ---------- S4: gran migración ----------
function s4(t,u){
  back(t,44,'rgba(255,179,71,.14)');
  TX('HACE UNOS',180,56,20,'#fff',t,E.cat-.4,{w:340});
  if(t>E.cat-.2)slam('14.200 AÑOS',180,100,36,GLD2,t,E.cat,{st:INK,sw:8,sh:'rgba(159,200,232,.7)'});
  if(t>E.mig-.2)for(let i=0;i<9;i++){const k=eb((t-(E.mig+i*.1))/.3);if(k>0)person(50+(i%5)*65,260+Math.floor(i/5)*110,1.0*k,t)}
  if(t>E.mig-.2)TX('UNA MIGRACIÓN',180,430,22,'#fff',t,E.mig-.2,{w:340,out:E.may-.3});
  if(t>E.may-.3)slam('MUCHO MAYOR',180,430,28,ORG,t,E.may,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.cal-.2)TX('CON UN CALENTAMIENTO',180,500,20,'#fff',t,E.cal-.2,{w:340});
  if(t>E.cal+.9)TX('RÁPIDO DEL CLIMA',180,540,24,GLD2,t,E.cal+.9,{w:340})}
// ---------- S5: advertencia ----------
function s5(t,u){
  back(t,55);
  TX('OJO: LA MUESTRA',180,60,24,'#fff',t,E.eso-.2,{w:340});
  if(t>E.sol-.2)slam('SOLO 6 GENOMAS',180,120,34,RED2,t,E.sol,{st:INK,sw:8,sh:'rgba(224,96,63,.7)'});
  for(let i=0;i<6;i++){const k=eb((t-(E.sol+.1+i*.12))/.3);if(k>0)person(45+i*54,260,.8*k,t,i==0?ORG:'#e8d8c0')}
  if(t>E.vin-.2)TX('EL VÍNCULO SIBERIANO',180,400,22,CYN,t,E.vin-.2,{w:340});
  if(t>E.una-.2)TX('SALE DE UNA SOLA PERSONA',180,450,22,'#fff',t,E.una-.2,{w:340,hl:[2,3],hc:ORG});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(159,200,232,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(159,200,232,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();dna(0,0,.8,t,'#0a1018')});
  TX('¿CREES QUE ÉRAMOS',180,400,22,'#fff',t,E.cre-.2,{w:330});if(t>E.via-.3)TX('MÁS VIAJEROS DE LO QUE PENSAMOS?',180,440,20,GLD2,t,E.via-.3,{w:340});
  btn(180,520,22,'COMENTA',t,E.pen+.3);if(t>E.pen+.3&&t<E.pen+.8)shock(180,520,t,E.pen+.3,GLD2,120,4,.5);
  if(t>47.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,47.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
