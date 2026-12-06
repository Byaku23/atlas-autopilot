// ===== Reserva 33 · Armadura de hierro de Qin — escenas =====
function s0(t,u){
  back(t,11);
  TX('JUNTO A LA TUMBA',180,50,20,'#fff',t,.2,{w:340});
  if(t>E.pri-.2)TX('DEL PRIMER EMPERADOR',180,90,22,GLD2,t,E.pri-.2,{w:340});
  if(t>E.chi-.2)slam('CHINA',180,146,44,RED2,t,E.chi,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  const a=eb((t-E.esc+.1)/.4);if(a>0)armor(180,300,1.3*a,t,3);
  if(t>E.esc-.2)TX('ESCAMAS DE HIERRO',180,440,24,'#fff',t,E.esc-.2,{w:340,out:E.ant-.3});
  if(t>E.arm-.2)TX('UNA ARMADURA',180,478,28,GLD2,t,E.arm-.2,{w:340,out:E.ant-.3});
  if(t>E.ant-.3)slam('LA MÁS ANTIGUA',180,448,34,GLD2,t,E.ant,{st:INK,sw:8,sh:'rgba(201,162,74,.7)'});
  if(t>E.pai-.2)TX('ENCONTRADA EN EL PAÍS',180,500,20,'#fff',t,E.pai-.2,{w:340})}
// ---------- S1: la tumba ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,105,34,10],[3.5,109.25,34.38,30,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,109.25,34.38);
  if(t>E.tum-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.tum,RED2,100,3,.6)}
  TX('TUMBA M1',180,60,30,'#fff',t,E.m1-.3,{w:340});
  if(t>E.qui-.2){ctx.fillStyle='rgba(18,10,10,.7)';ctx.fillRect(0,300,360,340);const q=eb((t-E.qui)/.6);ctx.fillStyle='#6a4a30';ctx.fillRect(0,300,360,16);ctx.fillStyle='#2a1c12';ctx.fillRect(100,420,160,70);ctx.strokeStyle=GLD2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(60,310);ctx.lineTo(60,310+170*q);ctx.stroke();slam('15 METROS',180,360,34,GLD2,t,E.qui,{st:INK,sw:8,sh:'rgba(201,162,74,.7)'})}
  if(t>E.tie-.2)TX('BAJO TIERRA',180,520,24,'#fff',t,E.tie-.2,{w:340});
  if(t>E.mau-.2)TX('CERCA DEL MAUSOLEO',180,100,20,CYN,t,E.mau-.2,{w:340,out:E.hua-.3});
  if(t>E.qin-.2)slam('QIN SHI HUANG',180,100,26,GLD2,t,E.qin,{st:INK,sw:7,sh:'rgba(201,162,74,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: escamas y cifras ----------
function s2(t,u){
  back(t,22);
  TX('UNOS',180,60,20,'#fff',t,E.dos-.3,{w:340,out:E.cal-.3});
  if(t>E.dos-.2)slam('200 FRAGMENTOS',180,100,34,GLD2,t,E.dos,{st:INK,sw:8,sh:'rgba(201,162,74,.7)'});
  for(let i=0;i<6;i++){const k=eb((t-(E.fra+.1+i*.1))/.3);if(k>0)scl(60+(i%3)*120,220+Math.floor(i/3)*70,.9*k,(i%3-1)*.3)}
  if(t>E.cal-.2)TX('SE CALCULA QUE TUVO',180,380,20,'#fff',t,E.cal-.2,{w:340});
  if(t>E.och-.2)slam('800 A 1.200',180,430,38,RED2,t,E.och,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  if(t>E.es2-.2)TX('ESCAMAS',180,475,24,'#fff',t,E.es2-.2,{w:340,out:E.tre-.3});
  if(t>E.tre-.3){TX('DE UNOS 3 CM',180,475,24,CYN,t,E.tre-.3,{w:340});}
  if(t>E.agu-.2){const q=eb((t-E.agu)/.4);tr(180,545,q*1.6,0,()=>{scl(0,0,1);});TX('AGUJEROS PARA CORDONES',180,590,16,'#fff',t,E.agu-.2,{w:340})}}
// ---------- S3: materiales ----------
function s3(t,u){
  back(t,33);
  TX('CASI TODAS TENÍAN',180,56,22,'#fff',t,E.cas-.2,{w:340});
  const a=eb((t-E.cin+.2)/.4);if(a>0)scl(180,220,2.2*a,0,IRN,Math.min(1,(t-E.cin)/1.0));
  if(t>E.cin-.2)slam('CINABRIO',180,360,38,RED2,t,E.cin,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  if(t>E.roj-.2)TX('UN PIGMENTO ROJO',180,410,20,'#fff',t,E.roj-.2,{w:340});
  if(t>E.lac-.2)TX('Y ALGUNAS, LACA',180,450,22,GLD2,t,E.lac-.2,{w:340});
  if(t>E.ace-.2)TX('ACERO CON POCO CARBONO',180,520,20,CYN,t,E.ace-.2,{w:340})}
// ---------- S4: taller y dueño ----------
function s4(t,u){
  back(t,44);
  TX('UN TALLER PEQUEÑO',180,56,24,'#fff',t,E.tal-.2,{w:340});
  const a=eb((t-E.tal+.1)/.4);armor(180,230,1.0*a,t,3);
  if(t>E.ano-.2)slam('AL MENOS 1 AÑO',180,370,34,GLD2,t,E.ano,{st:INK,sw:8,sh:'rgba(201,162,74,.7)'});
  if(t>E.due-.2)TX('¿SU DUEÑO?',180,430,26,'#fff',t,E.due-.2,{w:340});
  if(t>E.alt-.2)TX('UN ALTO CARGO',180,478,22,CYN,t,E.alt-.2,{w:340,out:E.ofi-.3});
  if(t>E.ofi-.3)TX('UN OFICIAL IMPORTANTE',180,478,20,GLD2,t,E.ofi-.3,{w:340})}
// ---------- S5: lo que no se sabe ----------
function s5(t,u){
  back(t,55);
  TX('PERO NO SE SABE',180,60,26,'#fff',t,E.per-.2,{w:340});
  const q=eb((t-E.sab)/.5);if(q>0)tr(180,230,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,150,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.sab-.2)TX('QUIÉN ERA',180,360,30,GLD2,t,E.sab-.2,{w:340});
  if(t>E.aut-.2)TX('SOLO SE CONSERVA',180,430,20,'#fff',t,E.aut-.2,{w:340});
  if(t>E.par-.3)slam('UNA PARTE',180,480,36,RED2,t,E.par-.1,{st:INK,sw:8,sh:'rgba(216,69,47,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(201,162,74,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(201,162,74,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();scl(0,0,1.8,0,'#5a6068')});
  TX('¿TÚ QUÉ CREES?',180,400,30,'#fff',t,E.tu-.2,{w:330});
  btn(180,500,22,'COMENTA',t,E.cre+.3);if(t>E.cre+.3&&t<E.cre+.8)shock(180,500,t,E.cre+.3,GLD2,120,4,.5);
  if(t>49.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,49.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
