// ===== Reserva 44 · Terremoto en Marte — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.mar+.3)/.6);planet(180,330,110*a,t);
  slam('TERREMOTO',180,70,40,RED2,t,E.ter,{st:INK,sw:8,sh:'rgba(255,77,61,.7)'});
  if(t>E.mar-.2)TX('EN MARTE',180,120,32,SND2,t,E.mar-.2,{w:340});
  if(t>E.can-.3)TX('EL MAYOR CAÑÓN',180,515,24,'#fff',t,E.can-.3,{w:340});
  if(t>E.can+.6)TX('DEL SISTEMA SOLAR',180,550,24,'#fff',t,E.can+.6,{w:340});
  if(t>E.act-.2)slam('SIGUE ACTIVO',180,595,30,YEL,t,E.act,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'})}
// ---------- S1: sismo, InSight, profundidad ----------
function s1(t,u){
  back(t,22);
  ground(300,t);
  // lander
  const la=eb((t-E.ins+.4)/.5);if(la>0)tr(110,300,la,0,()=>{ctx.fillStyle='#cfd6dc';ctx.fillRect(-22,-16,44,12);ctx.fillStyle='#8aa';rr(-10,-30,20,14,4);ctx.fill();ctx.strokeStyle='#cfd6dc';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-16,-4);ctx.lineTo(-24,0);ctx.moveTo(16,-4);ctx.lineTo(24,0);ctx.stroke();ctx.fillStyle=YEL;ctx.fillRect(-34,-26,12,8);ctx.fillRect(22,-26,12,8)});
  // foco
  const fy=300+Math.min(1,Math.max(0,(t-E.kil+.5)/1))*0+110;
  if(t>E.sis-.2){const p=eb((t-E.sis)/.5);circ(250,fy,9*p+1.5*Math.sin(t*8),RED2,'#fff',2);for(let k=0;k<3;k++)shock(250,fy,t,E.sis+k*.5,RED2,120,3,.9)}
  slam('SISMO DETECTADO',180,56,28,'#fff',t,.25,{st:INK,sw:7,sh:'rgba(255,210,77,.6)'});
  if(t>E.ins-.2)TX('POR LA SONDA INSIGHT · NASA',180,96,19,SND2,t,E.ins-.2,{w:340});
  if(t>E.vei-.2)slam('25 AGOSTO 2021',180,200,30,YEL,t,E.vei,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'});
  if(t>E.kil-.8){const q=eb((t-E.kil+.8)/.6);ctx.strokeStyle=SND2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,300);ctx.lineTo(300,300+(fy-300)*q);ctx.stroke();ctx.fillStyle=SND2;ctx.fillRect(292,300,16,3);ctx.fillRect(292,300+(fy-300)*q,16,3)}
  if(t>E.kil-.2)TX('20–40 KM',300,fy+26,17,SND2,t,E.kil-.2,{w:100,al:'center'});
  if(t>E.kil-.2)TX('DE PROFUNDIDAD',180,455,24,'#fff',t,E.kil-.2,{w:340});
  if(t>E.val-.2)TX('BAJO VALLES MARINERIS',180,500,22,YEL,t,E.val-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: tamaño del cañón ----------
function s2(t,u){
  back(t,33);
  TX('EL CAÑÓN',180,60,26,'#fff',t,.2+T[2],{w:340});
  const a=eb((t-T[2]-.1)/.5);planet(180,200,70*a,t);
  const q=eb((t-E.tres+.2)/.7);
  if(t>E.tres-.3){ctx.strokeStyle=SND2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(40,335);ctx.lineTo(40+280*q,335);ctx.stroke();ctx.fillRect;ctx.fillStyle=SND2;ctx.fillRect(38,327,4,16);ctx.fillRect(40+280*q-2,327,4,16);
    slam('3.900 KM',180,385,38,YEL,t,E.tres,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});TX('DE LARGO',180,430,22,'#fff',t,E.tres+.9,{w:340})}
  if(t>E.nue-.2){const d=eb((t-E.nue)/.6);ctx.fillStyle='#2a0c06';rr(60,450,240,50,6);ctx.fill();ctx.fillStyle=RUS;ctx.fillRect(60,450,240,10);ctx.strokeStyle=YEL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(320,450);ctx.lineTo(320,450+50*d);ctx.stroke();
    slam('+9 KM',180,520,34,SND2,t,E.nue,{st:INK,sw:8,sh:'rgba(232,164,104,.7)'})}
  if(t>E.pro-.1)TX('DE PROFUNDIDAD',180,550,20,'#fff',t,E.pro-.1,{w:340})}
// ---------- S3: estudio y falla ----------
function s3(t,u){
  back(t,44);
  TX('ESTUDIO EN',180,52,22,'#fff',t,T[3]+.1,{w:340});
  if(t>E.nat-.2)slam('NATURE COMMUNICATIONS',180,92,23,CYN,t,E.nat,{st:INK,sw:7,sh:'rgba(127,208,224,.6)'});
  if(t>E.mej-.2)TX('LA MEJOR EXPLICACIÓN',180,170,22,'#fff',t,E.mej-.2,{w:340});
  // corte con falla
  const a=eb((t-E.fal+.3)/.5);if(a>0){ctx.save();ctx.globalAlpha=a;
    ctx.fillStyle='#3a1a10';ctx.fillRect(40,270,280,200);ctx.fillStyle='#6a2e18';ctx.fillRect(40,270,280,10);
    const sl=Math.max(0,Math.min(1,(t-E.fal)/1.2))*22*Math.sin(t*5)*.0+Math.min(1,Math.max(0,(t-E.fal)/1.5))*24;
    ctx.fillStyle='#4a2214';ctx.beginPath();ctx.moveTo(180,270);ctx.lineTo(260,470);ctx.lineTo(320,470);ctx.lineTo(320,270);ctx.closePath();ctx.fill();
    ctx.strokeStyle=RED2;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(180,270);ctx.lineTo(260,470);ctx.stroke();
    ctx.strokeStyle=YEL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(290,330);ctx.lineTo(290-.0,330+sl);ctx.stroke();
    ctx.fillStyle=YEL;ctx.beginPath();ctx.moveTo(290,330+sl+10);ctx.lineTo(282,330+sl-2);ctx.lineTo(298,330+sl-2);ctx.closePath();ctx.fill();
    ctx.restore();if(t>E.fal)shock(220,370,t,E.fal,RED2,70,3,.8)}
  if(t>E.fal-.2)slam('FALLA',180,515,36,RED2,t,E.fal,{st:INK,sw:8,sh:'rgba(255,77,61,.7)'});
  if(t>E.ant-.2)TX('ANTIGUA Y PROFUNDA',180,565,24,SND2,t,E.ant-.2,{w:340})}
// ---------- S4: descartes ----------
function s4(t,u){
  back(t,55);
  TX('NO ENCAJAN',180,56,28,'#fff',t,T[4]+.1,{w:340});
  const row=(y,lab,k,col)=>{if(t>E[k]-.2){TX(lab,180,y,22,col,t,E[k]-.2,{w:340});const q=eb((t-E[k]-.6)/.3);if(q>0)cross(180,y+52,28*q,RED2,9)}};
  row(150,'IMPACTOS DE METEORITOS','imp','#fff');
  row(290,'DESPRENDIMIENTOS','des','#fff');
  if(t>E.cra-.8){TX('IMÁGENES: CRÁTER NUEVO',180,430,20,CYN,t,E.cra-.8,{w:340});}
  if(t>E.cra-.2)slam('NINGUNO',180,500,44,RED2,t,E.cra,{st:INK,sw:9,sh:'rgba(255,77,61,.7)'})}
// ---------- S5: no certeza ----------
function s5(t,u){
  back(t,66);
  slam('MEJOR EXPLICACIÓN',180,90,30,SND2,t,E.eso,{st:INK,sw:7,sh:'rgba(232,164,104,.7)'});
  if(t>E.mej2-.2)TX('NO UNA CERTEZA',180,150,30,YEL,t,E.mej2-.2,{w:340});
  const q=eb((t-E.cer)/.5);if(q>0)tr(180,300,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,150,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.mar2-.2)TX('MARTE NO TIENE',180,440,24,'#fff',t,E.mar2-.2,{w:340});
  if(t>E.pla-.2)slam('PLACAS MÓVILES',180,495,32,RED2,t,E.pla,{st:INK,sw:8,sh:'rgba(255,77,61,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=SND;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(232,164,104,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(232,164,104,.35)');ctx.fillStyle=SND;rr(-120,-75,240,150,20);ctx.fill();planet(0,0,48,t)});
  TX('¿TÚ CREES QUE MARTE',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.vivo-.5)TX('SIGUE VIVO',180,440,30,SND2,t,E.vivo-.5,{w:330});
  if(t>E.geo-.4)TX('GEOLÓGICAMENTE?',180,478,24,'#fff',t,E.geo-.4,{w:330});
  btn(180,540,22,'COMENTA',t,E.geo+.3);if(t>E.geo+.3&&t<E.geo+.8)shock(180,540,t,E.geo+.3,SND2,120,4,.5);
  if(t>47.3)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,47.3,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:SND2}});
