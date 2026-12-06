// ===== Reserva 42 · Swift — escenas =====
function s0(t,u){
  const c=mapaCam(t,[[0,60,10,6],[6.5,97,3.5,24,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  const [px,py]=mapaPunto(c,97.5,3.8);
  const f=Math.min(1,Math.max(0,(t-E.tie+.5)/1.5));
  if(f>0&&t<E.sum+1.5){sat(180-80*(1-f)+30*f,60+240*f,.8,t,.4,f)}
  if(t>E.sum-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.sum,RED2,100,3,.6)}
  TX('EL TELESCOPIO SWIFT',180,50,22,'#fff',t,E.tel-.2,{w:340});
  if(t>E.nas-.2)slam('DE LA NASA',180,92,30,GLD2,t,E.nas,{st:INK,sw:8,sh:'rgba(122,176,240,.7)'});
  if(t>E.tie-.2)TX('ACABA DE CAER',180,460,26,ORG,t,E.tie-.2,{w:340});
  if(t>E.sum-.2)slam('NORTE DE SUMATRA',180,515,26,'#fff',t,E.sum,{st:INK,sw:7,sh:'rgba(122,176,240,.7)'});
  const ou=0}
// ---------- S1: peso y años ----------
function s1(t,u){
  back(t,22);
  const a=eb((t-T[1]-.1)/.4);sat(180,150,1.4*a,t);
  if(t>E.pes-.2)TX('PESABA UNOS',180,260,20,'#fff',t,E.pes-.2,{w:340});
  if(t>E.cua-.2)slam('1.450 KILOS',180,310,38,GLD2,t,E.cua,{st:INK,sw:8,sh:'rgba(122,176,240,.7)'});
  if(t>E.vei-.2){TX('CASI',90,400,20,'#fff',t,E.vei-.4,{w:100});slam('22 AÑOS',230,400,36,ORG,t,E.vei,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});TX('EN ÓRBITA',180,445,22,'#fff',t,E.orb-.2,{w:340})}
  if(t>E.ini-.2)TX('MISIÓN INICIAL: SOLO',180,510,20,'#fff',t,E.ini-.2,{w:340,out:E.dos-.3});
  if(t>E.dos-.3)slam('2 AÑOS',180,520,38,RED2,t,E.dos,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: rayos gamma ----------
function s2(t,u){
  back(t,33);
  TX('DETECTABA ESTALLIDOS',180,56,22,'#fff',t,E.det-.2,{w:340});
  const a=eb((t-E.ray+.2)/.4);burst(180,240,2.0*a,t);
  if(t>E.ray-.2)slam('DE RAYOS GAMMA',180,380,32,ORG,t,E.ray,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.sie-.3)slam('~7.000',110,470,40,GLD2,t,E.sie,{st:INK,sw:8,sh:'rgba(122,176,240,.7)'});
  if(t>E.art-.2)TX('ARTÍCULOS CIENTÍFICOS',250,470,15,'#fff',t,E.art-.2,{w:150})}
// ---------- S3: rescate fallido ----------
function s3(t,u){
  back(t,44);
  TX('UNA NAVE ROBÓTICA',180,56,24,'#fff',t,E.nav-.2,{w:340});
  const a=eb((t-E.nav+.2)/.4);tr(110,220,a,0,()=>{ctx.fillStyle='#c0c8d0';ctx.strokeStyle='#505860';ctx.lineWidth=3;rr(-26,-20,52,40,6);ctx.fill();ctx.stroke();ctx.fillStyle='#e0a030';rr(-8,20,16,14,2);ctx.fill();ctx.strokeStyle='#8ab0f0';ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(-52,0);ctx.moveTo(26,0);ctx.lineTo(52,0);ctx.stroke()});
  sat(250,330,.6*a,t);
  if(t>E.pri-.2)TX('PRIVADA',180,330,20,CYN,t,E.pri-.2,{w:340});
  if(t>E.sub-.2)TX('IBA A SUBIRLO DE ÓRBITA',180,400,18,'#fff',t,E.sub-.2,{w:340});
  if(t>E.fal-.2){slam('LA MISIÓN FALLÓ',180,470,30,RED2,t,E.fal,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'});const q=eb((t-E.fal)/.3);tr(110,220,q,0,()=>{ctx.strokeStyle=RED2;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-40,-40);ctx.lineTo(40,40);ctx.moveTo(40,-40);ctx.lineTo(-40,40);ctx.stroke()})}}
// ---------- S4: fricción ----------
function s4(t,u){
  back(t,55,'rgba(255,140,60,.14)');
  earth(180,560,2.2,t);
  const k=eio(Math.min(1,Math.max(0,(t-T[4])/4.5)));sat(180,120+200*k,.8,t,.3,Math.min(1,k*1.4));
  TX('LA FRICCIÓN CON LA ATMÓSFERA',180,52,18,'#fff',t,E.fri-.2,{w:340});
  if(t>E.sol-1.5){const sa=eb((t-E.sol+1.5)/.4);tr(60,130,sa,0,()=>{glow(0,0,60,'rgba(255,200,60,.5)');circ(0,0,22,'#ffd040')});TX('MÁS FUERTE POR EL SOL',180,500,18,ORG,t,E.sol-1.5,{w:340})}
  if(t>E.res-.3)slam('HIZO EL RESTO',180,550,30,RED2,t,E.res,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'})}
// ---------- S5: riesgo ----------
function s5(t,u){
  back(t,66);
  TX('LA NASA ESPERABA',180,56,22,'#fff',t,E.na2-.2,{w:340});
  const f=Math.min(1,Math.max(0,(t-E.na2)/3));sat(180,150,1.0,t,0,f);
  if(t>E.que-.3)slam('QUE SE QUEMARA',180,300,32,ORG,t,E.que,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.ent-.3){TX('PROBABILIDAD DE RESTOS EN ZONA POBLADA',180,380,16,'#fff',t,E.ent-.6,{w:340});slam('1 EN 2.100',180,430,40,GLD2,t,E.cie,{st:INK,sw:8,sh:'rgba(122,176,240,.7)'})}
  if(t>E.dan-.3)slam('SIN DAÑOS REPORTADOS',180,500,24,'#6be08a',t,E.dan,{st:INK,sw:7,sh:'rgba(107,224,138,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(122,176,240,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(122,176,240,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();sat(0,0,.9,t)});
  TX('¿TÚ QUÉ CREES?',180,390,26,'#fff',t,E.tu-.2,{w:330});if(t>E.sal-.8)TX('¿HABÍA QUE SALVARLO?',180,435,24,GLD2,t,E.sal-.8,{w:330});
  btn(180,520,22,'COMENTA',t,E.sal+.3);if(t>E.sal+.3&&t<E.sal+.8)shock(180,520,t,E.sal+.3,GLD2,120,4,.5);
  if(t>46.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,46.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
