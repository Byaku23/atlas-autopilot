// ===== Reserva 40 · Hongo de Chernóbil — escenas =====
function s0(t,u){
  back(t,11);
  TX('EN LAS PAREDES DEL REACTOR',180,50,18,'#fff',t,E.par-.2,{w:340});
  const a=eb((t-E.cher+.2)/.4);reactor(180,250,1.3*a,t);
  if(t>E.cher-.2)slam('CHERNÓBIL',180,95,34,ORG,t,E.cher,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  const b=eb((t-E.hon+.1)/.4);if(b>0)fungus(180,430,1.6*b,t);
  if(t>E.hon-.2)TX('VIVE UN HONGO NEGRO',180,520,24,'#fff',t,E.hon-.2,{w:340});
  if(t>E.rad-.3)slam('¿COME RADIACIÓN?',180,570,28,GLD2,t,E.rad,{st:INK,sw:8,sh:'rgba(154,208,74,.7)'});
  const ou=0}
// ---------- S1: nombre y melanina ----------
function s1(t,u){
  back(t,22);
  TX('SE LLAMA',180,50,22,'#fff',t,E.lla-.2,{w:340});
  if(t>E.cla-.2)slam('Cladosporium',180,100,28,GLD2,t,E.cla,{st:INK,sw:7,sh:'rgba(154,208,74,.7)'});
  if(t>E.cla+.9)slam('sphaerospermum',180,140,22,GLD2,t,E.cla+1.3,{st:INK,sw:6,sh:'rgba(154,208,74,.7)'});
  fungus(180,280,1.8*eb((t-T[1])/.5),t);
  if(t>E.mel-.2)slam('RICO EN MELANINA',180,430,28,'#fff',t,E.mel,{st:INK,sw:8,sh:'rgba(154,208,74,.7)'});
  if(t>E.pie-1.5)TX('EL PIGMENTO DE NUESTRA PIEL',180,490,18,CYN,t,E.pie-1.5,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: años 90 ----------
function s2(t,u){
  back(t,33);
  TX('EN LOS AÑOS 90',180,56,26,'#fff',t,E.nov-.3,{w:340});
  for(let i=0;i<12;i++){const k=eb((t-(E.tre+i*.07))/.25);if(k>0)fungus(40+(i%4)*92,190+Math.floor(i/4)*90,.55*k,t+i)}
  if(t>E.tre-.2)slam('37 ESPECIES',180,480,36,GLD2,t,E.tre,{st:INK,sw:8,sh:'rgba(154,208,74,.7)'});
  if(t>E.esp-.2)TX('DE HONGOS CATALOGADAS',180,535,20,'#fff',t,E.esp-.2,{w:340})}
// ---------- S3: radiosíntesis ----------
function s3(t,u){
  back(t,44);
  TX('EN 2008, UNA PROPUESTA',180,56,22,'#fff',t,E.ocho-.2,{w:340});
  sunleaf(90,230,1.4*eb((t-E.cloro+.2)/.4),t);fungus(270,230,1.2*eb((t-E.cloro-.2)/.4),t,1);
  if(t>E.cloro-.2){ctx.fillStyle='#fff';txt('≈',180,230,60,'#fff',{wt:'900'});TX('CLOROFILA',90,320,16,'#fff',t,E.cloro-.2,{w:150});TX('MELANINA',270,320,16,'#fff',t,E.cloro,{w:150})}
  if(t>E.fot-.2)TX('COMO LA FOTOSÍNTESIS',180,400,22,CYN,t,E.fot-.2,{w:340,out:E.rs-.3});
  if(t>E.rs-.3)slam('RADIOSÍNTESIS',180,440,38,ORG,t,E.rs,{st:INK,sw:9,sh:'rgba(255,179,71,.7)'})}
// ---------- S4: ISS ----------
function s4(t,u){
  back(t,55,'rgba(127,208,224,.12)');
  TX('EN LA ESTACIÓN ESPACIAL',180,56,22,'#fff',t,E.est-.2,{w:340});
  ctx.fillStyle='#8a929a';rr(120,160,120,50,8);ctx.fill();ctx.fillStyle='#5a7ab0';ctx.fillRect(30,172,80,26);ctx.fillRect(250,172,80,26);
  if(t>E.men-.2){const q=eb((t-E.men+.2)/.4);fungus(110,360,1.3*q,t);ctx.fillStyle='#caa';tr(250,360,q,0,()=>{ctx.fillStyle='#d8c8a0';rr(-34,-20,68,40,8);ctx.fill();txt('AGAR',0,2,16,'#4a3a1a',{wt:'900'})})}
  if(t>E.men-.2)slam('MENOS RADIACIÓN',180,450,30,GLD2,t,E.men,{st:INK,sw:8,sh:'rgba(154,208,74,.7)'});
  if(t>E.cul-.2)TX('QUE UN CULTIVO SIN HONGO',180,500,18,'#fff',t,E.cul-.2,{w:340})}
// ---------- S5: advertencia ----------
function s5(t,u){
  back(t,66);
  TX('PERO OJO',180,60,30,'#fff',t,E.ojo-.4,{w:340});
  if(t>E.rs2-.2)TX('LA RADIOSÍNTESIS',180,200,24,'#fff',t,E.rs2-.2,{w:340});
  if(t>E.dem-.3)slam('NO ESTÁ DEMOSTRADA',180,260,25,RED2,t,E.dem,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'});
  if(t>E.tod-.4){TX('Y EL EFECTO NO SE DA',180,380,20,'#fff',t,E.tod-.4,{w:340});slam('EN TODOS LOS HONGOS',180,430,26,ORG,t,E.tod,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(154,208,74,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(154,208,74,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();fungus(0,0,1.8,t)});
  TX('¿TÚ CREES QUE PUEDE',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.com-.3)TX('COMER RADIACIÓN?',180,440,28,GLD2,t,E.com-.3,{w:330});
  btn(180,520,22,'COMENTA',t,E.rad2+.3);if(t>E.rad2+.3&&t<E.rad2+.8)shock(180,520,t,E.rad2+.3,GLD2,120,4,.5);
  if(t>43.6)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,43.6,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
