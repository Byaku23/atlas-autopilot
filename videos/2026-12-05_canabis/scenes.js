// ===== Reserva 38 · Cannabis en tumba siberiana — escenas =====
function s0(t,u){
  back(t,11);
  TX('LA PRUEBA MÁS ANTIGUA',180,50,22,'#fff',t,E.pru-.2,{w:340});
  if(t>E.can-.2)TX('DE CONSUMO DE CANNABIS',180,90,20,GLD2,t,E.can-.2,{w:340});
  const a=eb((t-E.can+.1)/.5);leaf(180,300,2.3*a,t);
  if(t>E.tum-.2)TX('EN UNA TUMBA DE',180,440,22,'#fff',t,E.tum-.2,{w:340,out:E.sib+1.5});
  if(t>E.sib-.2)slam('SIBERIA',180,490,40,GLD2,t,E.sib,{st:INK,sw:8,sh:'rgba(143,200,106,.7)'});
  if(t>E.dos-.2)slam('2.800 AÑOS',180,545,30,ORG,t,E.dos,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
// ---------- S1: Tunnug ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,90,58,6],[4,94.5,51.5,30,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Russia'],{fill:'rgba(143,200,106,.12)',borde:'rgba(143,200,106,.85)',lw:2});
  const [px,py]=mapaPunto(c,94.5,51.5);
  if(t>E.tun-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.tun,RED2,100,3,.6);slam('TÚMULO DE TUNNUG',180,66,26,'#fff',t,E.tun,{st:INK,sw:7,sh:'rgba(143,200,106,.7)'})}
  if(t>E.sur-.2)TX('SUR DE SIBERIA',180,110,20,CYN,t,E.sur-.2,{w:340});
  if(t>E.mil-.2){ctx.fillStyle='rgba(12,20,10,.75)';ctx.fillRect(0,330,360,310);slam('+ DE 1.000',180,380,36,GLD2,t,E.mil,{st:INK,sw:8,sh:'rgba(143,200,106,.7)'});for(let i=0;i<14;i++){const k=eb((t-(E.sem+i*.05))/.25);if(k>0)seed(40+(i%7)*46,450+Math.floor(i/7)*36,1.3*k,i)}}
  if(t>E.sem-.2)TX('SEMILLAS ENTERAS',180,515,22,'#fff',t,E.sem-.2,{w:340,out:E.pel-.3});
  if(t>E.pel-.3)TX('EN EL PELO: RESTOS DE',180,515,20,'#fff',t,E.pel-.3,{w:340});
  if(t>E.thc-.2)slam('THC',180,560,30,RED2,t,E.thc,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: fecha ----------
function s2(t,u){
  back(t,22);
  TX('LAS SEMILLAS SE DATAN',180,56,20,'#fff',t,E.dat-.2,{w:340});
  if(t>E.och-.2)slam('800–760',180,120,44,GLD2,t,E.och,{st:INK,sw:9,sh:'rgba(143,200,106,.7)'});
  if(t>E.ses-.2)TX('ANTES DE CRISTO',180,170,22,'#fff',t,E.ses-.2,{w:340});
  const k=eio(Math.min(1,Math.max(0,(t-E.sig+.5)/1.2)));
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(40,360);ctx.lineTo(320,360);ctx.stroke();
  if(t>E.sig-.5){circ(70,360,10,GLD);TX('SIBERIA',70,330,15,GLD2,t,E.sig-.4,{w:120});circ(250,360,10,RED2);TX('CHINA',250,330,15,'#fff',t,E.sig-.4,{w:120});ctx.strokeStyle=ORG;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(250,360);ctx.lineTo(250-180*k,360);ctx.stroke()}
  if(t>E.sig-.2)slam('3 SIGLOS ANTES',180,440,32,ORG,t,E.sig,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.chi-.3)TX('QUE EL REGISTRO DE CHINA',180,495,20,'#fff',t,E.chi-.5,{w:340});
  const ou=0}
// ---------- S3: sacrificios ----------
function s3(t,u){
  back(t,33);
  TX('SACRIFICIOS',180,56,28,'#fff',t,E.sac-.2,{w:340});
  const a=eb((t-E.cab+.2)/.4);horse(110,260,1.5*a,t);const b=eb((t-E.cab-.2)/.4);if(b>0)horse(250,320,1.2*b,t);
  if(t>E.cab-.2)TX('DE CABALLOS',180,420,26,GLD2,t,E.cab-.2,{w:340});
  if(t>E.pro-.3)TX('Y PROBABLEMENTE',180,480,22,'#fff',t,E.pro-.3,{w:340,out:E.hum-.3});
  if(t>E.hum-.3)slam('HUMANOS',180,490,38,RED2,t,E.hum,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'})}
// ---------- S4: hipótesis ----------
function s4(t,u){
  back(t,44);
  TX('UNA HIPÓTESIS',180,56,28,'#fff',t,E.hip-.2,{w:340});
  const a=eb((t-E.cal+.2)/.4);leaf(180,230,1.6*a,t);
  if(t>E.cal-.2)TX('¿CALMAR A LAS VÍCTIMAS?',180,370,22,GLD2,t,E.cal-.2,{w:340});
  if(t>E.sal-.3)TX('SALE DEL CONTEXTO',180,440,22,'#fff',t,E.sal-.3,{w:340,out:E.dir-.3});
  if(t>E.dir-.3)slam('SIN PRUEBA DIRECTA',180,440,28,RED2,t,E.dir,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  const ou=win(t,T[5]-.7,T[5]-.05);if(ou>0){ctx.fillStyle=`rgba(12,26,16,${ou})`;ctx.fillRect(0,0,360,640)}}
// ---------- S5: cantidad ----------
function s5(t,u){
  back(t,55);
  TX('TAMPOCO SE PUEDE SABER',180,100,22,'#fff',t,E.tam-.2,{w:340});
  const q=eb((t-E.can2+.2)/.5);if(q>0)tr(180,280,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,150,'#fff',{wt:'900',st:RED2,sw:10})});
  if(t>E.can2-.2)slam('CUÁNTA CANTIDAD',180,430,30,GLD2,t,E.can2,{st:INK,sw:8,sh:'rgba(143,200,106,.7)'});
  if(t>E.con-.2)TX('CONSUMÍAN',180,480,26,'#fff',t,E.con-.3,{w:340});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(143,200,106,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(143,200,106,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();leaf(0,10,1.1,t,0,'#2a5a22')});
  TX('¿TÚ QUÉ CREES?',180,400,32,'#fff',t,E.tu-.2,{w:330});
  btn(180,500,22,'COMENTA',t,E.cre+.3);if(t>E.cre+.3&&t<E.cre+.8)shock(180,500,t,E.cre+.3,GLD2,120,4,.5);
  if(t>45.0)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,45.0,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
