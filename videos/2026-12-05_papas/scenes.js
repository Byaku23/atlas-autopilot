// ===== Reserva 28 · Papas lunares — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-.1)/.5);moon(180,200,90*a,t);if(t>E.lun-.2){const q=eb((t-E.lun)/.4);potato(180,190,1.6*q,t*.5)}
  TX('¿PAPAS EN LA LUNA?',180,60,28,'#fff',t,.1,{w:340,sh:'rgba(120,140,220,.6)'});
  if(t>E.ore-.2)TX('UNIVERSIDAD ESTATAL',180,340,18,'#fff',t,E.ore-.5,{w:340});if(t>E.ore-.2)slam('OREGÓN',180,385,38,GLD2,t,E.ore,{st:INK,sw:8,sh:'rgba(232,199,106,.7)'});
  if(t>E.sim-.2)TX('TIERRA LUNAR SIMULADA',180,450,22,CYN,t,E.sim-.2,{w:340,sh:'rgba(127,224,208,.6)'});
  if(t>E.rea-.2)TX('NO LA REAL',180,490,26,RED2,t,E.rea-.2,{w:340})}
// ---------- S1 ----------
function s1(t,u){
  back(t,22);
  TX('5 TIPOS DE SUELO',180,56,26,'#fff',t,E.cin-.2,{w:340,hl:[0],hc:GLD2});
  for(let i=0;i<5;i++){const k=eb((t-(E.pla+.1+i*.15))/.3);if(k>0){const g=eo(cl((t-E.rqt)/.8,0,1));pot(40+i*70,260,.9*k,t,{h:t>E.rqt?.9:.9*eo(cl((t-E.pla)/2,0,1)),raq:t>E.rqt-.1,col:['#a5a8b3','#9a9da9','#b0b3be','#8f929e','#a0a3ae'][i]})}}
  if(t>E.sue-.2)TX('QUE IMITAN AL LUNAR',180,370,20,CYN,t,E.sue-.2,{w:340,out:E.rqt-.3});
  if(t>E.rqt-.3){TX('SOLO CON ESE POLVO:',180,370,20,'#fff',t,E.rqt-.3,{w:340});slam('RAQUÍTICAS',180,425,40,RED2,t,E.rqt,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'})}
  if(t>E.rai-.2)TX('CASI SIN RAÍCES',180,475,24,'#fff',t,E.rai-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: mezcla ----------
function s2(t,u){
  back(t,33);
  TX('LA SOLUCIÓN: MEZCLAR',180,50,22,'#fff',t,E.sol-.2,{w:340});
  const a=eb((t-E.set+.2)/.5);if(a>0)pie(180,200,90*a,.7,'#a5a8b3','#8a5a2a',t);
  if(t>E.set-.2)TX('70% POLVO',110,330,20,'#fff',t,E.set-.2,{w:160});
  if(t>E.tre-.2)TX('30% COMPOST',250,330,20,GLD2,t,E.tre-.2,{w:160});
  if(t>E.ver-.2)TX('VERMICOMPOST',180,400,30,GLD2,t,E.ver-.2,{w:340,sh:'rgba(232,199,106,.6)'});
  if(t>E.lom-.2){const q=eb((t-E.lom+.2)/.4);worm(180,470,1.4*q,t);TX('HECHO POR LOMBRICES',180,520,20,CYN,t,E.lom-.3,{w:340})}}
// ---------- S3: resultado ----------
function s3(t,u){
  back(t,44);
  TX('CON ESA MEZCLA',180,56,24,'#fff',t,E.mez-.2,{w:340,out:E.par-.3});
  const a=eb((t-T[3]-.2)/.4);pot(100,250,1.3*a,t,{h:eo(cl((t-T[3])/1.5,0,1)),col:'#7a6a50'});
  if(t>E.par-.2){const b=eb((t-E.par+.2)/.4);pot(260,250,1.3*b,t,{h:eo(cl((t-E.par)/1.2,0,1)),col:'#5a4a30'});TX('SE PARECEN A LAS DE',180,380,20,'#fff',t,E.par-.2,{w:340})}
  if(t>E.ore2-.5)slam('OREGÓN',180,430,40,GLD2,t,E.ore2-.2,{st:INK,sw:8,sh:'rgba(232,199,106,.7)'})}
// ---------- S4: letra pequeña ----------
function s4(t,u){
  back(t,55,'rgba(224,80,58,.10)');
  TX('PERO HAY LETRA PEQUEÑA',180,56,22,'#fff',t,E.per-.2,{w:340,out:E.res-.3});
  const a=eb((t-E.cob+.2)/.4);if(a>0)tr(110,230,a,0,()=>{ctx.fillStyle='#c46a2a';rr(-50,-50,100,100,14);ctx.fill();txt('Cu',0,0,44,'#fff',{wt:'900'});txt('29',-34,-34,14,'#fff',{wt:'900'})});
  const b=eb((t-E.zin+.2)/.4);if(b>0)tr(250,230,b,0,()=>{ctx.fillStyle='#5a7aa6';rr(-50,-50,100,100,14);ctx.fill();txt('Zn',0,0,44,'#fff',{wt:'900'});txt('30',-34,-34,14,'#fff',{wt:'900'})});
  if(t>E.let-.2)TX('ALGUNAS PAPAS',180,360,20,'#fff',t,E.let-.3,{w:340,out:E.res-.3});
  if(t>E.cob-.2&&t<E.res-.3)TX('ACUMULARON MÁS',180,400,24,GLD2,t,E.cob-.2,{w:340});
  if(t>E.res-.3){TX('EL RESULTADO CAMBIÓ',180,400,22,'#fff',t,E.res-.3,{w:340});}
  if(t>E.tip-.2)TX('SEGÚN EL TIPO DE POLVO',180,450,22,CYN,t,E.tip-.2,{w:340,sh:'rgba(127,224,208,.6)'})}
// ---------- S5: toxinas ----------
function s5(t,u){
  back(t,66,'rgba(107,191,89,.12)');
  const a=eb((t-T[5]-.2)/.4);potato(180,200,2.4*a,t*.3);
  TX('EL LADO BUENO',180,56,24,'#fff',t,T[5]+.1,{w:340,out:E.tox-.3});
  if(t>E.tox-.3)TX('LAS TOXINAS NATURALES',180,330,22,'#fff',t,E.tox-.3,{w:340});
  if(t>E.sub-.2){slam('NO SUBIERON',180,390,38,GRN,t,E.sub,{st:INK,sw:8,sh:'rgba(107,191,89,.7)'});shock(180,200,t,E.sub,GRN,140,4,.6)}
  if(t>E.sig-.2)TX('DE FORMA SIGNIFICATIVA',180,440,20,CYN,t,E.sig-.2,{w:340})}
// ---------- S6: futuro ----------
function s6(t,u){
  back(t,77);
  TX('LOS AUTORES LO VEN',180,56,22,'#fff',t,E.aut-.2,{w:340,out:E.pas-.3});
  moon(180,220,70,t);const k=eb((t-E.pas+.1)/.4);potato(180,140,1.2*k,t*.4);
  if(t>E.pas-.3)TX('COMO UN PASO HACIA',180,56,22,'#fff',t,E.pas-.3,{w:340});
  if(t>E.com-.2)slam('LA COMIDA',180,380,38,GLD2,t,E.com,{st:INK,sw:8,sh:'rgba(232,199,106,.7)'});
  if(t>E.lun2-.2)TX('EN LA LUNA',180,430,28,CYN,t,E.lun2-.2,{w:340});
  const ou=win(t,T[7]-.7,T[7]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,88,'rgba(232,199,106,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(232,199,106,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();moon(-40,0,48,t);potato(55,5,1.1,t*.4)});
  TX('¿TÚ COMERÍAS',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.pap-.2)TX('UNA PAPA LUNAR?',180,440,28,GLD2,t,E.pap-.2,{w:330});
  btn(180,505,22,'COMENTA',t,E.lnr+.2);if(t>E.lnr+.2&&t<E.lnr+.7)shock(180,505,t,E.lnr+.2,GLD2,120,4,.5);
  if(t>52.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,52.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
