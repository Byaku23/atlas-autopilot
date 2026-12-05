// ===== Reserva 15 · Wētāpunga — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(242,169,59,.35)');ctx.fillStyle=AM;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function nzmap(c,a=1){ctx.fillStyle=SEA;ctx.fillRect(0,0,360,640);mapaPaises(c,['New Zealand'],{fill:'rgba(127,209,106,.35)',borde:'rgba(190,255,170,.95)',lw:2})}
// ---------- S0: el insecto más pesado ----------
function s0(t,u){
  back(t,3);
  weta(150,300,1.55*Math.min(1,spring(t-.1,10,5)),t);
  TX('EN NUEVA ZELANDA',180,70,24,'#fff',t,E.nz-.4,{w:340,out:E.ins+.5});
  if(t>E.ins-.2)TX('EL INSECTO MÁS PESADO',180,70,22,AM,t,E.ins-.2,{w:340,out:E.wet-.3,sh:'rgba(242,169,59,.6)'});
  if(t>E.gru-.3)TX('DE SU GRUPO EN EL MUNDO',180,110,17,'#fff',t,E.gru-.3,{w:340,out:E.wet-.3});
  if(t>E.wet-.3){slam('WĒTĀPUNGA',180,70,36,AM,t,E.wet-.1,{st:INK,sw:8,sh:'rgba(242,169,59,.8)'});shock(180,300,t,E.wet,AM,150,4,.7)}}
// ---------- S1: depredadores ----------
function s1(t,u){
  back(t,9);
  for(let i=0;i<8;i++){const x=50+(i%4)*80,y=230+Math.floor(i/4)*80,gone=cl((t-(E.des+i*.1))/.4,0,1);ctx.save();ctx.globalAlpha=1-gone;weta(x,y,.55,t);ctx.restore()}
  TX('LLEGAN LOS COLONOS',180,66,24,'#fff',t,E.col-.3,{w:340,out:E.rat-.3});
  if(t>E.rat-.3){for(let i=0;i<7;i++){const k=eo(cl((t-E.rat-i*.12)/.7,0,1));rat(lerp(-40,60+i*45,k),380+(i%3)*30,.9,t)}TX('CON RATAS Y OTROS',180,66,22,RD,t,E.rat-.3,{w:340,out:E.dep+1.0});if(t>E.dep-.2)TX('DEPREDADORES',180,100,26,RD,t,E.dep-.2,{w:340,out:E.des+.8,sh:'rgba(224,74,74,.6)'})}
  if(t>E.des-.2)slam('DESAPARECIERON',180,100,26,'#fff',t,E.des,{st:INK,sw:7,sh:'rgba(255,255,255,.4)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(242,169,59,.8)');circ(180,320,70*ou,AM)}}
// ---------- S2: una sola población ----------
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,174,-39,14],[3.8,175,-36.6,40,eio]]);
  nzmap(c);
  const [px,py]=mapaPunto(c,175.07,-36.2);
  if(t>E.pob-.3){circ(px,py,5+2*Math.sin(t*6),AM,'#fff',2);shock(px,py,t,E.pob,AM,90,3,.6);slam('1 SOLA POBLACIÓN',180,70,26,AM,t,E.pob-.1,{st:INK,sw:7,sh:'rgba(242,169,59,.7)'})}
  if(t>E.lit-.3)TX('ISLA LITTLE BARRIER',180,480,22,'#fff',t,E.lit-.3,{w:340})}
// ---------- S3: cautiverio ----------
function s3(t,u){
  back(t,21);
  TX('CRIADOS EN CAUTIVERIO',180,66,24,'#fff',t,E.cri-.3,{w:340,hl:[2],hc:AM});
  if(t>E.cdr-.3){const k=eb((t-E.cdr+.3)/.4);tr(100,280,k,0,()=>{ctx.fillStyle='#2b5a3a';ctx.strokeStyle=GR;ctx.lineWidth=2.4;rr(-60,-40,120,90,10);ctx.fill();ctx.stroke();for(let i=0;i<3;i++)weta(-30+i*30,12,.22,t);txt('CRIADERO',0,-48,14,GR,{wt:'900'})})}
  if(t>E.zoo-.3){const k=eb((t-E.zoo+.3)/.4);tr(260,280,k,0,()=>{ctx.fillStyle='#5a3a1a';ctx.strokeStyle=AM;ctx.lineWidth=2.4;rr(-60,-30,120,80,6);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-70,-30);ctx.lineTo(0,-70);ctx.lineTo(70,-30);ctx.closePath();ctx.fill();ctx.stroke();weta(-8,20,.3,t);txt('ZOO',0,-4,16,AM,{wt:'900'})})}
  if(t>E.auc-.3)tag('ZOOLÓGICO DE AUCKLAND',260,400,12,AM,INK,t,E.auc-.3,{});
  if(t>E.cdr-.2)tag('UN CRIADERO',100,400,12,GR,INK,t,E.cdr-.2,{})}
// ---------- S4: las sueltas ----------
function s4(t,u){
  back(t,30);
  if(t>E.q15-.2){TX('QUINCE AÑOS',180,66,26,'#fff',t,E.q15-.3,{w:340,out:E.sol-.2})}
  if(t>E.sol-.2){const n=countV(0,11000,t,E.sol,E.diez-E.sol-.3);TX('≈ '+fmtN(Math.round(n)),180,70,38,AM,t,E.sol-.2,{sh:'rgba(242,169,59,.7)'});TX('LIBERADOS',180,108,20,'#fff',t,E.once-.2,{w:340})}
  if(t>E.diez-.3){TX('EN 10 LUGARES NUEVOS',180,160,22,GR,t,E.diez-.3,{w:340})}
  const isl=[[60,260],[130,230],[210,250],[290,230],[90,330],[170,320],[250,330],[310,310]];
  isl.forEach((p,i)=>{const k=eb((t-(E.ocho+i*.14))/.3);if(k>0)tr(p[0],p[1],k,0,()=>islet(0,0,14,'#5fc9e0'))});
  if(t>E.ocho-.2)TX('8 ISLAS SIN DEPREDADORES',180,400,18,'#5fc9e0',t,E.ocho-.2,{w:340});
  [[120,450],[240,450]].forEach((p,i)=>{const k=eb((t-(E.san+i*.2))/.3);if(k>0)tr(p[0],p[1],k,0,()=>{ctx.fillStyle='rgba(127,209,106,.4)';ctx.strokeStyle=GR;ctx.lineWidth=2.4;rr(-20,-16,40,32,5);ctx.fill();ctx.stroke()})});
  if(t>E.dos-.2)TX('2 SANTUARIOS EN TIERRA FIRME',180,495,16,GR,t,E.dos-.2,{w:350})}
// ---------- S5: generaciones ----------
function s5(t,u){
  back(t,41);
  TX('PRIMERAS SUELTAS',180,66,24,'#fff',t,E.pri-.3,{w:340});
  if(t>E.d10-.3){slam('2010',100,150,38,AM,t,E.d10,{st:INK,sw:7,sh:'rgba(242,169,59,.7)'})}
  if(t>E.o11-.3){slam('2011',260,150,38,AM,t,E.o11,{st:INK,sw:7,sh:'rgba(242,169,59,.7)'})}
  if(t>E.cua-.3){TX('AL MENOS',180,230,18,'#fff',t,E.cua-.3,{w:340});for(let i=0;i<4;i++){const k=eb((t-(E.cua+i*.18))/.3);if(k>0)tr(60+i*80,330,k,0,()=>{weta(0,0,.5-i*.0,t);txt('GEN '+(i+1),0,52,14,GR,{wt:'900'})})}
    if(t>E.gen-.2)TX('4 GENERACIONES',180,440,28,GR,t,E.gen-.2,{w:340,sh:'rgba(127,209,106,.6)'})}
  if(t>E.dosi-.2)tag('EN DOS ISLAS',180,490,16,'#5fc9e0',INK,t,E.dosi-.2,{})}
// ---------- S6: estado de conservación ----------
function s6(t,u){
  back(t,52);
  TX('SU ESTADO',180,66,28,'#fff',t,E.est-.3,{w:340});
  if(t>E.peli-.3){const k=eb((t-E.peli+.3)/.4);tr(180,190,k,0,()=>{ctx.fillStyle='#5a1a1a';rr(-140,-34,280,68,14);ctx.fill();ctx.strokeStyle=RD;ctx.lineWidth=2.4;ctx.stroke();txt('EN PELIGRO',0,-2,26,'#fff',{wt:'900'});txt('2004',0,26,18,RD,{wt:'900'})})}
  if(t>E.aum-.4){const q=eo(cl((t-E.aum+.4)/.5,0,1));line(180,240,180,240+70*q,'#fff',4);poly([[168,300],[192,300],[180,320]],'#fff')}
  if(t>E.aum-.3){const k=eb((t-E.aum+.3)/.4);tr(180,380,k,0,()=>{ctx.fillStyle='#1a5a2a';rr(-140,-34,280,68,14);ctx.fill();ctx.strokeStyle=GR;ctx.lineWidth=2.4;ctx.stroke();txt('EN AUMENTO',0,-2,26,'#fff',{wt:'900'});txt('2022',0,26,18,GR,{wt:'900'})})}
  if(t>E.aum&&t<E.aum+.7)shock(180,380,t,E.aum,GR,130,4,.6)}
// ---------- S7: más invertebrados ----------
function s7(t,u){
  back(t,63);
  TX('EL CIENTÍFICO DEL ESTUDIO',180,66,20,'#fff',t,E.cie-.3,{w:340});if(t>E.inv-.3)TX('MÁS INVERTEBRADOS',180,104,24,AM,t,E.inv-.3,{w:340,sh:'rgba(242,169,59,.6)'});if(t>E.inv+.5)tag('EN PELIGRO',180,140,14,RD,'#fff',t,E.inv+.5,{});
  const bugs=[[70,260,'b'],[180,240,'w'],[290,260,'s'],[110,340,'w'],[250,340,'b']];
  bugs.forEach((b,i)=>{const k=eb((t-(E.inv+.2+i*.15))/.3);if(k>0)tr(b[0],b[1],k,0,()=>{if(b[2]=='w')weta(0,0,.55,t);else if(b[2]=='b'){circ(0,0,16,'#2f8a3a','#9be88a',2);line(-10,-14,-18,-24,'#9be88a',2);line(10,-14,18,-24,'#9be88a',2);line(0,-16,0,16,'#1a5a22',2)}else{circ(0,0,15,'#c87a3a','#f0c090',2);ctx.beginPath();ctx.arc(0,0,8,0,Math.PI*1.6);ctx.strokeStyle='#7a4a1a';ctx.lineWidth=2;ctx.stroke()}})});
  if(t>E.sal-.3){const q=eb((t-E.sal+.3)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#145a2a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=GR;ctx.lineWidth=2.6;ctx.stroke();txt('PODRÍAN',0,-18,26,'#fff',{wt:'900'});txt('SALVARSE',0,18,28,AM,{wt:'900'})})}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,74);
  weta(100,150,.8,t);weta(270,170,.7,t);
  const s=1+.05*Math.sin(t*3);tr(180,260,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,110,'rgba(242,169,59,.4)');txt('?',0,14,130,AM,{wt:'900',st:INK,sw:10,sh:'rgba(242,169,59,.8)'})});
  TX('¿SALVARÍAS UN',180,396,24,'#fff',t,T[8]+.3,{w:340,out:E.com2});TX('INSECTO GIGANTE?',180,430,26,AM,t,E.gig-.4,{w:340,out:E.com2});
  btn(180,480,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,480,t,E.com2,AM,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,GR,INK,t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:AM}});
