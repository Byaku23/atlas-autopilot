// ===== Reserva 26 · Telescopio de Galileo — escenas =====
const X=y=>30+(y-1600)/70*300;
function tline(t,upto){ctx.strokeStyle='#a98b4a';ctx.lineWidth=5;line(30,300,330,300,'#a98b4a',5);[1600,1630,1643,1666].forEach(y=>{line(X(y),292,X(y),308,'#a98b4a',3)});}
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-.1)/.5);scroll(180,210,1.8*a,t,t>E.s66?'1666':null);
  TX('UN MANUSCRITO',180,60,28,'#fff',t,E.man-.2,{w:340,sh:'rgba(217,164,65,.6)'});
  if(t>E.s66-.2)slam('AÑO 1666',180,390,40,GLD2,t,E.s66,{st:INK,sw:8,sh:'rgba(217,164,65,.7)'});
  if(t>E.tel-.2)TX('HISTORIA DEL TELESCOPIO',180,450,22,CYN,t,E.tel-.3,{w:340})}
// ---------- S1 ----------
function s1(t,u){
  back(t,22);
  const a=eb((t-T[1]-.1)/.5);friar(100,170,1.5*a,t);scroll(260,170,.9*a,t);
  TX('FRAILE DOMINICO',180,60,22,'#fff',t,E.fra-.2,{w:340,out:E.fab-.3});
  if(t>E.ign-.2)slam('IGNACIO MUÑOZ',180,300,32,GLD2,t,E.ign,{st:INK,sw:7,sh:'rgba(217,164,65,.7)'});
  const b=eb((t-E.des+.1)/.4);if(b>0)scope(180,390,1.2*b,t,t>E.cua?(t>E.len?4:2):0);
  if(t>E.cua-.2)TX('CUATRO LENTES',180,460,24,CYN,t,E.cua-.2,{w:340,out:E.fab-.3});
  if(t>E.fab-.3){TX('"FABRICADO POR',180,460,22,'#fff',t,E.fab-.3,{w:340});}
  if(t>E.gal-.2){slam('GALILEO"',180,510,40,GLD2,t,E.gal,{st:INK,sw:8,sh:'rgba(217,164,65,.7)'});shock(180,390,t,E.gal,GLD2,140,4,.6)}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: el virrey ----------
function s2(t,u){
  back(t,33);
  TX('EL VIRREY',180,50,26,'#fff',t,E.vir-.2,{w:340,out:E.pru-.3});
  const a=eb((t-E.vir+.1)/.4);crownI(180,140,1.6*a);
  if(t>E.nue-.2)TX('DE NUEVA ESPAÑA',180,230,24,GLD2,t,E.nue-.2,{w:340,out:E.pru-.3});
  const b=eb((t-E.vir-.5)/.4);if(b>0){scope(180,350,1.1*b,t,4)}
  if(t>E.pru-.3){TX('PARA PROBAR SUS',180,50,20,'#fff',t,E.pru-.3,{w:340});}
  if(t>E.con-.2)TX('CONOCIMIENTOS',180,440,24,CYN,t,E.con-.2,{w:340});
  if(t>E.cie-.2)TX('CIENTÍFICOS',180,478,26,'#fff',t,E.cie-.2,{w:340,sh:'rgba(95,224,255,.6)'})}
// ---------- S3: 1643 ----------
function s3(t,u){
  back(t,44,'rgba(95,224,255,.12)');
  TX('REGISTROS CONOCIDOS',180,56,22,'#fff',t,E.reg-.2,{w:340,out:E.c4-.3});
  tline(t);[1600,1630,1643,1666].forEach(y=>txt(String(y),X(y),330,y==1643?14:11,y==1643?GLD2:'#a98b4a',{wt:'900'}));
  if(t>E.pri-.2)TX('LOS PRIMEROS TELESCOPIOS',180,100,18,CYN,t,E.pri-.3,{w:340,out:E.c4-.3});
  if(t>E.c4-.3)TX('CON CUATRO LENTES',180,70,24,'#fff',t,E.c4-.3,{w:340});
  const k=eb((t-E.c43+.2)/.4);if(k>0){tr(X(1643),300,k,0,()=>{glow(0,0,40,'rgba(217,164,65,.6)');circ(0,0,11,GLD2,'#fff',3)});tr(X(1643),240,k,0,()=>{scope(0,0,.6,t,4)})}
  if(t>E.c43-.2){slam('~1643',180,420,48,GLD2,t,E.c43,{st:INK,sw:9,sh:'rgba(217,164,65,.7)'});shock(X(1643),300,t,E.c43,GLD2,90,3,.6)}}
// ---------- S4: 1630 ----------
function s4(t,u){
  back(t,55,'rgba(217,164,65,.12)');
  TX('SI GALILEO LO HIZO...',180,56,24,'#fff',t,E.si-.2,{w:340,out:E.t30-.3});
  tline(t);[1600,1630,1643,1666].forEach(y=>txt(String(y),X(y),330,y==1630?14:11,y==1630?GLD2:'#a98b4a',{wt:'900'}));
  circ(X(1643),300,8,'#6b5a3a','#a98b4a',2);
  const m=eo(cl((t-E.t30+.2)/.8,0,1));const px=lerp(X(1643),X(1630),m);
  tr(px,300,1,0,()=>{glow(0,0,38,'rgba(217,164,65,.6)');circ(0,0,12,GLD2,'#fff',3)});
  if(t>E.gal2-.2){const q=eb((t-E.gal2+.2)/.4);tr(px,230,q,0,()=>{scope(0,0,.65,t,4)})}
  if(t>E.t30-.2){slam('1630',180,420,52,GLD2,t,E.t30,{st:INK,sw:9,sh:'rgba(217,164,65,.7)'});shock(X(1630),300,t,E.t30,GLD2,100,3,.6)}
  if(t>E.tar-.3)TX('COMO MUY TARDE',180,480,24,CYN,t,E.tar-.3,{w:340})}
// ---------- S5: límite ----------
function s5(t,u){
  back(t,66,'rgba(224,80,58,.10)');
  TX('PERO HAY UN LÍMITE',180,56,24,'#fff',t,E.lim-.2,{w:340,out:E.noc-.3,hl:[3],hc:RED2});
  scroll(180,200,1.7,t,null);
  if(t>E.bas-.2)TX('TODO SE BASA EN EL TEXTO',180,360,20,CYN,t,E.bas-.3,{w:340,out:E.noc-.3});
  if(t>E.noc-.2){const q=eb((t-E.noc+.2)/.3);tr(180,210,q,-.18,()=>{ctx.strokeStyle=RED2;ctx.lineWidth=7;rr(-110,-30,220,60,8);ctx.stroke();txt('NO CONFIRMADO',0,2,26,RED2,{wt:'900'})});shock(180,210,t,E.noc,RED2,130,4,.6)}
  if(t>E.otr-.2)TX('NINGÚN OTRO DOCUMENTO',180,400,22,'#fff',t,E.otr-.2,{w:340,out:E.dis-.3});
  if(t>E.doc-.2)TX('MENCIONA ESTE DISEÑO',180,440,22,GLD2,t,E.doc-.2,{w:340,out:E.dis-.3});
  if(t>E.dis-.3){TX('NI RASTRO DEL DISEÑO',180,420,24,RED2,t,E.dis-.3,{w:340})}}
// ---------- S6: el estudio ----------
function s6(t,u){
  back(t,77);
  TX('UNIVERSIDAD',180,56,22,'#fff',t,E.est-.2,{w:340});if(t>E.lme-.2)slam('LIMERICK',180,110,38,GLD2,t,E.lme,{st:INK,sw:8,sh:'rgba(217,164,65,.7)'});
  const k=eb((t-E.rev+.2)/.4);if(k>0)tr(180,260,k,0,()=>{ctx.fillStyle='#16324a';rr(-110,-70,220,140,12);ctx.fill();ctx.strokeStyle=CYN;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=CYN;rr(-110,-70,220,28,12);ctx.fill();txt('REVISTA',0,-56,14,INK,{wt:'900'});txt('ANNALS',0,-8,34,'#fff',{wt:'900'});txt('OF SCIENCE',0,30,24,GLD2,{wt:'900'})});
  if(t>E.ann-.2)shock(180,260,t,E.ann,CYN,120,3,.6);
  const ou=win(t,T[7]-.7,T[7]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,88,'rgba(217,164,65,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(217,164,65,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();scope(0,0,.9,t,4);});
  TX('¿TÚ CREES QUE',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.gal3-.2)TX('GALILEO LO',180,436,28,GLD2,t,E.gal3-.2,{w:330});if(t>E.cns-.3)TX('CONSTRUYÓ?',180,474,30,'#fff',t,E.cns-.3,{w:330});
  btn(180,535,22,'COMENTA',t,E.cns+.4);if(t>E.cns+.4&&t<E.cns+.9)shock(180,535,t,E.cns+.4,GLD2,120,4,.5);
  if(t>50.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,50.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
