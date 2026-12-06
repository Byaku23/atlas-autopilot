// ===== Reserva 29 · Homo erectus — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-E.dien+.1)/.5);tooth(110,230,1.6*a,t,-.2);tooth(250,250,1.3*a,t,.25);
  TX('DIENTES FÓSILES',180,60,28,'#fff',t,E.dien-.2,{w:340,sh:'rgba(79,174,90,.6)'});
  if(t>E.cam-.2)TX('CAMBIAN LO QUE SABÍAMOS',180,380,20,'#fff',t,E.cam-.2,{w:340});
  if(t>E.ant-.2)TX('DE UN ANTEPASADO',180,430,24,GLD2,t,E.ant-.2,{w:340});
  if(t>E.hum-.2)TX('HUMANO',180,480,34,CYN,t,E.hum-.2,{w:340,sh:'rgba(127,224,208,.6)'})}
// ---------- S1: Guangxi ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,100,30,10],[5.5,108,23.2,28,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,108,23.2);
  if(t>E.cue-.2){circ(px,py,7+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.cue,RED2,90,3,.6);TX('2 CUEVAS',180,60,26,'#fff',t,E.cue-.2,{w:340,out:E.gua-.3})}
  if(t>E.gua-.3)slam('GUANGXI',180,66,38,GLD2,t,E.gua,{st:INK,sw:8,sh:'rgba(240,192,96,.7)'});
  if(t>E.sur-.2)TX('SUR DE CHINA',180,112,22,CYN,t,E.sur-.2,{w:340});
  if(t>E.ere-.3)slam('HOMO ERECTUS',180,470,36,'#fff',t,E.ere,{st:INK,sw:8,sh:'rgba(79,174,90,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: edades ----------
function s2(t,u){
  back(t,22);
  TX('EDAD DE LOS DIENTES',180,56,22,'#fff',t,T[2]+.2,{w:340});
  const a=eb((t-E.c18+.2)/.5);if(a>0){tr(180,200,a,0,()=>{ctx.fillStyle='#1f3d2a';rr(-150,-24,300,48,24);ctx.fill();const g=ctx.createLinearGradient(-150,0,150,0);g.addColorStop(0,GLD);g.addColorStop(1,'#e07a2a');ctx.fillStyle=g;rr(-150,-24,300*eo(cl((t-E.c32+.2)/.8,0,1)+.0001),48,24);ctx.fill()})}
  if(t>E.c18-.2){const n=countV(0,184000,t,E.c18,.9);TX('DESDE '+fmtN(Math.round(n/1000)*1000),180,300,34,GLD2,t,E.c18-.2,{w:340,sh:'rgba(240,192,96,.6)'})}
  if(t>E.c32-.2){const n=countV(0,324000,t,E.c32,.9);TX('HASTA '+fmtN(Math.round(n/1000)*1000),180,360,34,'#e07a2a',t,E.c32-.2,{w:340})}
  if(t>E.ano-.2)slam('AÑOS',180,430,38,'#fff',t,E.ano,{st:INK,sw:8,sh:'rgba(79,174,90,.7)'})}
// ---------- S3: más recientes ----------
function s3(t,u){
  back(t,33,'rgba(240,192,96,.12)');
  TX('LOS MÁS RECIENTES',180,56,28,'#fff',t,E.rec-.7,{w:340,sh:'rgba(240,192,96,.6)',hl:[1],hc:GLD2});
  const a=eb((t-T[3]-.2)/.5);tooth(180,200,2.0*a,t,0);
  if(t>E.chi2-.2)TX('DE TODA CHINA',180,330,26,CYN,t,E.chi2-.2,{w:340});
  if(t>E.dat-.2)TX('CON DATACIÓN',180,400,24,'#fff',t,E.dat-.2,{w:340});
  if(t>E.seg-.2){slam('SEGURA',180,450,40,'#6be08a',t,E.seg,{st:INK,sw:8,sh:'rgba(107,224,138,.7)'});shock(180,200,t,E.seg,'#6be08a',140,4,.6)}}
// ---------- S4: praderas ----------
function s4(t,u){
  back(t,44,'rgba(240,192,96,.14)');
  ctx.fillStyle='#b9a24a';ctx.fillRect(0,330,360,310);
  TX('HASTA AHORA SE PENSABA',180,56,20,'#fff',t,E.has-.2,{w:340});
  const a=eb((t-E.pra+.2)/.5);acacia(90,330,1.6*a,t);acacia(250,340,1.3*a,t);acacia(180,325,1.0*a,t);
  if(t>E.pra-.2)TX('PRADERAS ABIERTAS',180,420,28,GLD2,t,E.pra-.2,{w:340,sh:'rgba(240,192,96,.6)'});
  if(t>E.abi-.2)TX('SU HOGAR PREFERIDO',180,470,20,'#fff',t,E.abi-.3,{w:340})}
// ---------- S5: selva ----------
function s5(t,u){
  back(t,55,'rgba(79,174,90,.22)');
  TX('PERO LA QUÍMICA',180,56,24,'#fff',t,E.per-.2,{w:340,out:E.viv-.3});if(t>E.qui-.2)TX('DE LOS DIENTES',180,92,22,CYN,t,E.qui-.2,{w:340,out:E.viv-.3});
  const n=Math.min(7,Math.floor(cl((t-E.viv+.3)/.2,0,7)));for(let i=0;i<7;i++){if(i<n||t>E.sel)palm(30+i*50,400+(i%2)*20,1.2+(i%3)*.1,t,i%2?'#3f9a4a':GRN)}
  if(t>E.hu2-.2&&t<E.viv-.3)TX('HUMANOS Y ANIMALES',180,200,24,'#fff',t,E.hu2-.2,{w:340});
  if(t>E.viv-.3)TX('VIVÍAN EN UNA',180,60,22,'#fff',t,E.viv-.3,{w:340});
  if(t>E.sel-.2)slam('SELVA TROPICAL',180,110,38,'#6be08a',t,E.sel,{st:INK,sw:8,sh:'rgba(107,224,138,.7)'});
  if(t>E.den-.2)TX('DENSA',180,160,30,GLD2,t,E.den-.2,{w:340})}
// ---------- S6: técnicas y movimiento ----------
function s6(t,u){
  back(t,66);
  TX('5 TÉCNICAS DE DATACIÓN',180,56,24,'#fff',t,E.inv-.2,{w:340,out:E.alg-.3,hl:[0],hc:GLD2});
  for(let i=0;i<5;i++){const k=eb((t-(E.cin+.05+i*.12))/.3);if(k>0)tr(50+i*65,200,k,0,()=>{circ(0,0,26,'#1f3d2a',GLD,3);txt(String(i+1),0,2,28,GLD2,{wt:'900'})})}
  if(t>E.dt2-.2)TX('DISTINTAS',180,290,22,CYN,t,E.dt2-.2,{w:340,out:E.alg-.3});
  if(t>E.alg-.3){TX('ALGUNOS INDIVIDUOS',180,330,22,'#fff',t,E.alg-.3,{w:340});}
  if(t>E.ind-.2){const p=eo(cl((t-E.mov)/1.8,0,1));ctx.strokeStyle=GLD;ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(40,470);ctx.quadraticCurveTo(180,400,320,470);ctx.stroke();ctx.setLineDash([]);const px=lerp(40,320,p),py=470-Math.sin(p*Math.PI)*35;circ(px,py,9,GLD2,'#fff',2)}
  for(let i=0;i<5&&t>E.alg;i++)palm(40+i*70,545,.7,t)
  if(t>E.mov-.2)TX('SE MOVÍAN POR LOS BOSQUES',180,410,18,CYN,t,E.mov-.2,{w:340});
  if(t>E.nin-.2)slam('DESDE NIÑOS',180,355,32,GLD2,t,E.nin,{st:INK,sw:7,sh:'rgba(240,192,96,.7)'})}
// ---------- S7: la cita ----------
function s7(t,u){
  back(t,77);
  TX('UNA DE LAS AUTORAS',180,56,22,'#fff',t,E.aut-.2,{w:340});
  const a=eb((t-E.aut+.1)/.4);tr(180,230,a,0,()=>{ctx.fillStyle='#1f3d2a';rr(-140,-90,280,180,20);ctx.fill();ctx.strokeStyle=GLD;ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.moveTo(-20,90);ctx.lineTo(-40,120);ctx.lineTo(10,90);ctx.fill();txt('“',-110,-45,70,GLD,{wt:'900'})});
  if(t>E.fle-.2)TX('MÁS FLEXIBLE',180,200,32,GLD2,t,E.fle-.2,{w:300,sh:'rgba(240,192,96,.6)'});
  if(t>E.ada-.2)TX('Y ADAPTABLE',180,250,32,'#fff',t,E.ada-.2,{w:300});
  if(t>E.cre-.3)TX('DE LO QUE SE CREÍA',180,420,24,CYN,t,E.cre-.4,{w:340});
  const ou=win(t,T[8]-.7,T[8]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,88,'rgba(240,192,96,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(240,192,96,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();tooth(-45,0,1.3,t,-.2);tooth(50,8,1.0,t,.25)});
  TX('¿SE PARECÍAN MÁS',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.nos-.2)TX('A NOSOTROS DE LO',180,436,24,GLD2,t,E.nos-.2,{w:330});if(t>E.pen-.3)TX('QUE PENSAMOS?',180,474,28,'#fff',t,E.pen-.3,{w:330});
  btn(180,535,22,'COMENTA',t,E.pen+.5);if(t>E.pen+.5&&t<E.pen+1)shock(180,535,t,E.pen+.5,GLD2,120,4,.5);
  if(t>49.1)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,49.1,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:GLD}});
