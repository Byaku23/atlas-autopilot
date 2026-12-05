// ===== Reserva 05 · Alejandría — escenas =====
function plan(cx,cy,s,t,a=1){tr(cx,cy,s,0,()=>{ctx.globalAlpha*=a;ctx.beginPath();rr(-150,-150,300,300,14);ctx.fillStyle='#e9d9a8';ctx.fill();ctx.strokeStyle='#8a6a2a';ctx.lineWidth=3;ctx.stroke();ctx.save();ctx.clip();ctx.strokeStyle='rgba(138,106,42,.5)';ctx.lineWidth=2;for(let i=-3;i<=3;i++){line(-150,i*42,150,i*42,'rgba(138,106,42,.5)',2);line(i*42,-150,i*42,150,'rgba(138,106,42,.5)',2)}ctx.fillStyle='rgba(63,193,201,.45)';ctx.fillRect(-150,110,300,50);ctx.restore()})}
// ---------- S0: mapa Egipto -> Alejandría ----------
function s0(t,u){
  const c=mapaCam(t,[[0,29,29,9],[.5,29,29,9,eio],[4.6,AL[0],AL[1],70,(p)=>eio(eio(p))]]);
  mapBase(c,win(t,E.egi-.2,99));
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  const [px,py]=mapaPunto(c,AL[0],AL[1]);
  if(t>E.ale)pin(px,py,t,RD);
  if(t>E.ale)shock(px,py,t,E.ale,RD,60,3,.6);
  TX('ALEJANDRÍA, EGIPTO',180,70,24,GL,t,E.ale-.1,{out:E.cim-.2,w:330});
  if(t>E.cim-.1)TX('CIMIENTOS DE UN EDIFICIO ENORME',180,70,17,'#fff',t,E.cim-.1,{out:E.enor+.7,w:340});
  if(t>E.tum-.1){const q=eb((t-E.tum+.1)/.4)*(1-fly);crown_(180,160,1.6*q);TX('¿TUMBA REAL PERDIDA?',180,70,21,'#fff',t,E.tum-.1,{w:340})}
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,285,lerp(30,50,fly),GL,'#fff',3);ctx.restore()}}
function crown_(x,y,s,rot=0){tr(x,y,s,rot,()=>{poly([[-26,0],[-30,-28],[-14,-14],[0,-36],[14,-14],[30,-28],[26,0]],GL,'#fff3b0',1.6);ctx.fillStyle='#b8862a';ctx.fillRect(-26,-5,52,5);circ(0,-12,3.5,RD)})}
// ---------- S1: la excavación ----------
function s1(t,u){
  back(t,5);
  const k=1-eo(cl((t-T[1]-.1)/.5,0,1));if(k>0)circ(180,285,50*k,GL,'#fff',3);
  TX('MISIÓN ARQUEOLÓGICA',180,56,22,GL,t,E.mis-.1,{out:E.exc-.2,w:340});
  if(t>E.gri-.1){const q=eb((t-E.gri+.1)/.4);greekFlag(80,105,70,q)}
  if(t>E.exc-.1)TX('JARDINES DE SHALLALAT',180,56,20,'#fff',t,E.jar-.2,{out:E.bar-.2,w:340});
  if(t>E.bar-.1){const q=eb((t-E.bar+.1)/.4);crown_(290,110,1*q);TX('ANTIGUO BARRIO REAL',180,56,20,TQ,t,E.bar-.1,{out:E.bas-.2,w:340})}
  if(t>E.exc-.1&&t<E.mur){const q=eb((t-E.exc+.1)/.4);ctx.save();ctx.globalAlpha=q*.9;ctx.fillStyle='rgba(217,201,160,.12)';rr(70,230,220,220,10);ctx.fill();ctx.strokeStyle='rgba(232,184,74,.6)';ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.stroke();ctx.setLineDash([]);ctx.restore();if(t<E.bas)shovel(180,340,1.2*q,Math.sin(t*5)*.25)}
  // plano
  if(t>E.mur-.2){const q=eo(cl((t-E.mur+.2)/.8,0,1));ctx.strokeStyle=LMD;ctx.lineWidth=9;ctx.strokeRect(70+(1-q)*20,230+(1-q)*20,220-(1-q)*40,220-(1-q)*40);ctx.globalAlpha=1;ctx.strokeStyle=LM;ctx.lineWidth=3;ctx.strokeRect(70+(1-q)*20,230+(1-q)*20,220-(1-q)*40,220-(1-q)*40)}
  if(t>E.bas-.1){const q=eb((t-E.bas+.1)/.4);ctx.save();tr(180,340,q,0,()=>{blocks(-55,-55,110,110,1)});ctx.restore()}
  if(t>E.tun-.1){const q=eo(cl((t-E.tun+.1)/.7,0,1));ctx.fillStyle='#0d0a04';rr(40,334,(125-40)*q,18,3);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(40,343);ctx.lineTo(40+(125-40)*q,343);ctx.stroke();ctx.setLineDash([]);if(t<E.mur-.1)TX('TÚNEL',90,310,16,GL,t,E.tun,{w:120})}
  if(t>E.bas-.1&&t<E.tun-.2)TX('BASE CUADRADA',180,200,20,'#fff',t,E.bas-.1,{w:330});
  if(t>E.blo-.1&&t<E.tun-.2)TX('BLOQUES DE PIEDRA CALIZA',180,490,17,LM,t,E.blo-.1,{w:340});
  if(t>E.mur-.1)TX('Y UN MURO ALREDEDOR',180,490,18,'#fff',t,E.mur-.1,{w:340});
  if(t>E.mur)shock(180,340,t,E.mur,GL,140,4,.6)}
// ---------- S2: Ptolomeo IV ----------
function s2(t,u){
  back(t,9);
  TX('LO QUE CREEN LOS EXPERTOS',180,56,18,GL,t,T[2]+.1,{out:E.alt-.2,w:340});
  blocks(160,400,180,30,1);
  if(t>E.alt-.1){const g=eo(cl((t-E.alt+.1)/1.0,0,1));tower(250,400,150*g,70);TX('EDIFICIO ALTO',180,56,22,'#fff',t,E.alt-.1,{out:E.fun-.1,w:340})}
  if(t>E.fun-.1){TX('¿FUNERARIO?',180,56,24,TQ,t,E.fun-.1,{out:E.pto-.1,w:340});const q=eb((t-E.fun+.1)/.4);tr(250,385,q,0,()=>{ctx.fillStyle='#5b3a1a';rr(-12,-22,24,44,8);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=2;ctx.stroke()})}
  if(t>E.pto-.1){const q=spring(t-E.pto,11,5.5);bust(95,300,1.2*q);TX('PTOLOMEO IV',180,56,24,GL,t,E.pto-.1,{out:E.dos-.2,w:340});shock(95,290,t,E.pto,GL,80,3,.6)}
  if(t>E.dos-.2){const cnt=Math.round(2200*eo(cl((t-E.dos+.2)/1.2,0,1)));TX('+'+String(cnt).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' AÑOS',180,56,30,'#fff',t,E.dos-.2,{out:E.est-.3,w:340})}
  if(t>E.est-.2){const q=eb((t-E.est+.2)/.4);scroll(180,495,230,56,q);txt('ESTRABÓN',180,502,22,'#4a3416',{wt:'900',al:q});TX('HISTORIADOR GRIEGO',180,56,20,TQ,t,E.est-.1,{w:340})}}
// ---------- S3: hipótesis ----------
function s3(t,u){
  back(t,14);
  if(t>E.ojo-.1){const q=eb((t-E.ojo+.1)/.35);tr(180,150,q,0,()=>{poly([[0,-48],[46,34],[-46,34]],GL,INK,4);txt('!',0,26,50,INK,{wt:'900'})});shock(180,150,t,E.ojo,GL,110,4,.6)}
  if(t>E.hip-.1){const a=eb((t-E.hip+.1)/.35);tr(180,290,a,-.08,()=>{ctx.fillStyle='rgba(179,32,46,.93)';rr(-150,-34,300,68,10);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();txt('HIPÓTESIS',0,10,40,'#fff',{wt:'900'})});shock(180,290,t,E.hip,RD,150,5,.6)}
  if(t>E.con-.1)TX('SIN CONFIRMAR',180,390,26,'#fff',t,E.con-.1,{w:340});
  if(t>E.sig-.3){const q=eb((t-E.sig+.3)/.4);shovel(180,470,1*q,Math.sin(t*6)*.2);TX('LA EXCAVACIÓN SIGUE',180,540,18,GL,t,E.sig-.2,{w:340})}}
// ---------- S4: tumbas perdidas ----------
function s4(t,u){
  back(t,18);
  plan(180,280,1,t,eo(cl((t-T[4])/.4,0,1)));
  TX('TUMBAS REALES',180,56,26,GL,t,E.tbs-.1,{out:E.alj-.3,w:340});
  [[100,200,E.tbs+.3],[240,215,E.sgl-.2],[130,330,E.sgl+.2],[250,350,E.sgl+.5],[190,270,E.sgl+.8]].forEach(([x,y,te])=>{const q=eb((t-te)/.4);tr(x,y,q,0,()=>{txt('?',0,14,44,RD,{wt:'900',st:'#fff3d0',sw:5})})});
  if(t>E.sgl-.1&&t<E.alj-.3)TX('PERDIDAS HACE SIGLOS',180,470,20,'#fff',t,E.sgl-.1,{out:E.alj-.3,w:340});
  if(t>E.alj-.2){const k=spring(t-E.alj,11,5.5);ctx.save();ctx.globalAlpha=.97;ctx.fillStyle='rgba(26,18,8,.82)';rr(40,150,280,260,18);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.stroke();ctx.restore();bust(180,300,1.5*k,0);TX('ALEJANDRO MAGNO',180,56,24,GL,t,E.alj-.1,{w:340})}
  if(t>E.cue-.1&&t<E.nad-.2)TX('SU CUERPO LLEGÓ A ALEJANDRÍA',180,470,17,'#fff',t,E.cue-.1,{out:E.nad-.2,w:340});
  if(t>E.nad-.1)slam('¿DÓNDE ESTÁ?',180,480,32,RD,t,E.nad,{st:INK,sw:7})}
// ---------- S5: cambiaría el mapa ----------
function s5(t,u){
  back(t,22);
  plan(180,270,1,t,1);
  const g=eo(cl((t-E.cam+.2)/1.2,0,1));
  ctx.save();ctx.globalAlpha=1;ctx.beginPath();rr(120,180,110,110,8);ctx.fillStyle='rgba(232,184,74,'+(.35*g+.1*Math.sin(t*6)*g)+')';ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.setLineDash([8,5]);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  if(t>E.cfm-.1)TX('SI SE CONFIRMA',180,56,26,'#fff',t,E.cfm-.1,{out:E.cam-.2,w:340});
  if(t>E.cam-.1){TX('CAMBIARÍA EL MAPA',180,56,26,GL,t,E.cam-.1,{w:340});const q=eb((t-E.cam+.1)/.4);tag('NUEVO',175,235,15,RD,'#fff',t,E.cam,{})}
  if(t>E.map-.1&&t<E.map+1.5)TX('DE LA CIUDAD ANTIGUA',180,470,20,TQ,t,E.map-.1,{w:340});
  const ou=cl((t-(E.map+.8))/.5,0,1);if(ou>0){ctx.save();ctx.globalAlpha=eo(ou);circ(180,300,70*eo(ou),'#3a2a12',GL,3);txt('?',180,322,90,CR,{wt:'900'});ctx.restore()}}
// ---------- S6: CTA ----------
function s6(t,u){
  back(t,26);
  const sh=1-eo(cl((t-T[6]-.1)/.6,0,1));if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#3a2a12',GL,3);ctx.restore()}
  TX('¿APARECERÁ LA TUMBA?',180,56,21,'#fff',t,T[6]+.1,{w:340,hl:[1,2],hc:GL});
  const k=spring(t-T[6]-.5,10,5);
  ctx.save();ctx.fillStyle='rgba(26,18,8,.7)';rr(60,130,240,230,18);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.stroke();ctx.restore();
  bust(180,260,1.3*k,0);
  if(t>E.alj2-.1)TX('ALEJANDRO MAGNO',180,395,18,GL,t,E.alj2-.1,{w:340});
  tr(250,175,k,0,()=>{txt('?',0,18,60,RD,{wt:'900',st:'#fff3d0',sw:6})});
  if(t>E.cmt-.2){const q=eb((t-E.cmt+.2)/.4);tr(180,455,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(232,184,74,.35)');ctx.fillStyle=GL;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,455,t,E.cmt,GL,120,4,.5)}
  if(t>E.sg2)tag('SÍGUEME PARA MÁS',180,515,15,RD,'#fff',t,E.sg2,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GL}});
