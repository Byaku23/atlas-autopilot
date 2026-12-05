// ===== Reserva 07 · Ormuz — escenas =====
// ---------- S0: paso de agua ----------
function s0(t,u){
  const c=mapaCam(t,[[0,52,25,11],[.4,52,25,11,eio],[4.6,HZ[0],HZ[1]+.2,26,(p)=>eio(eio(p))]]);
  mapBase(c);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  const [px,py]=mapaPunto(c,HZ[0],HZ[1]);
  if(t>E.cua-.3){const q=eb((t-E.cua+.3)/.4);ctx.save();ctx.globalAlpha=q;line(px-70,py-40,px+70,py+40,'rgba(0,0,0,0)',1);ctx.strokeStyle=AM;ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(px-14,py+34);ctx.lineTo(px+14,py-34);ctx.stroke();ctx.setLineDash([]);ctx.restore();tag('< 40 KM',px+60,py,18,AM,INK,t,E.cua,{})}
  TX('UN PASO DE AGUA',180,70,24,'#fff',t,.1,{out:E.est-.2,w:340});
  if(t>E.sgl-.1&&t<E.est-.3)TX('SIGLOS IMPORTANDO',180,104,18,AM,t,E.sgl-.1,{out:E.est-.3,w:340});
  if(t>E.est-.1)TX('ESTRECHO DE ORMUZ',180,70,28,AM,t,E.est-.1,{w:340,sh:'rgba(242,169,59,.6)'});
  if(t>E.orm){circ(px,py,6+2*Math.sin(t*6),RD,'#fff',2);shock(px,py,t,E.orm,RD,70,3,.6)}
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,285,lerp(30,50,fly),AM,'#fff',3);ctx.restore()}}
// ---------- S1: une el golfo con el mar ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,60,24.5,15],[3,60,24.5,15],[11,63,24,13,eio]]);
  mapBase(c);
  const k=1-eo(cl((t-T[1]-.1)/.5,0,1));if(k>0)circ(180,285,50*k,AM,'#fff',3);
  const [px,py]=mapaPunto(c,HZ[0],HZ[1]);circ(px,py,5+2*Math.sin(t*6),RD,'#fff',2);
  if(t>E.gol-.1)lab(c,51.8,27.0,'GOLFO PÉRSICO',13,AM,t,E.gol-.1,{w:140});
  if(t>E.mar-.1)lab(c,60.5,23.6,'MAR ABIERTO',13,TL,t,E.mar-.1,{w:130});
  if(t>E.mar-.1){const p=eo(cl((t-E.mar+.1)/1.3,0,1));route(c,[[53,27.3],[HZ[0],HZ[1]],[60,24.2]],p,TL,4)}
  TX('LO QUE PASA POR AQUÍ',180,60,20,'#fff',t,T[1]+.2,{out:E.ori-.2,w:340});
  if(t>E.ori-.1){TX('CONECTA ORIENTE MEDIO',180,60,18,AM,t,E.ori-.1,{out:E.ind+1.4,w:340});const p=eo(cl((t-E.ori)/2.0,0,1));const L=route(c,[[HZ[0],HZ[1]],[60,24.5],[66,22],[72.8,19.2]],p,AM,4);dhow(L[0],L[1]-10,.6,0)}
  if(t>E.ind-.1){lab(c,71.5,21.0,'INDIA',14,'#fff',t,E.ind-.1,{w:110});TX('CON LA INDIA',180,95,22,'#fff',t,E.ind-.1,{w:340})}
  // mercancías
  [[E.seda,'SEDA','#b57aff'],[E.esp,'ESPECIAS','#e0793b'],[E.prl,'PERLAS','#f4f4ff'],[E.cab,'CABALLOS','#c98b4e']].forEach(([te,l,col],i)=>{if(t>te-.2){const q=eb((t-te+.2)/.4);tr(50+i*87,490,q,0,()=>{ctx.fillStyle='rgba(4,16,27,.75)';rr(-38,-40,76,80,12);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2.4;ctx.stroke();
    if(i===0){ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();for(let x=-22;x<=22;x+=3)ctx.lineTo(x,-8+Math.sin(x*.3+t*4)*4);ctx.stroke()}
    if(i===1){poly([[-18,12],[0,-16],[18,12]],col)}
    if(i===2){circ(0,-6,13,col);glow(0,-6,26,'rgba(255,255,255,.3)')}
    if(i===3){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(-4,-2,16,10,0,0,TAU);ctx.fill();poly([[8,-6],[20,-22],[26,-16],[16,0]],col);circ(22,-18,2,'#fff')}
    txt(l,0,28,11,'#fff',{wt:'900'})})}})}
// ---------- S2: 1507, portugueses ----------
const RUTA=[[-9.1,38.7],[-17.5,22],[-14,5],[2,-8],[12,-26],[18.5,-34.4],[30,-31],[38,-20],[44,-6],[52,8],[63,15],[73,19]];
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,28,4,4.3],[6.6,28,4,4.3]]);
  mapaTextura(TEX,c,{dim:.3,sat:1.15});
  TX('1507',180,66,48,AM,t,E.mil-.1,{out:E.por-.2,sh:'rgba(242,169,59,.7)'});
  if(t>E.por-.1)TX('LLEGAN LOS PORTUGUESES',180,66,22,'#fff',t,E.por-.1,{w:340});
  if(t>E.nav-.2){const p=eo(cl((t-E.nav+.2)/(E.ind2-E.nav+.5),0,1));const L=route(c,RUTA,p,AM,4.5);dhow(L[0],L[1]-12,.7,0);const [lx,ly]=mapaPunto(c,RUTA[0][0],RUTA[0][1]);circ(lx,ly,5,'#fff')}
  if(t>E.afr-.1)lab(c,18,5,'ÁFRICA',20,'#fff',t,E.afr-.1,{w:140});
  if(t>E.ind2-.1)lab(c,76,22,'INDIA',16,AM,t,E.ind2-.1,{w:110})}
// ---------- S3: isla, fortaleza, peaje ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,HI[0]-1,HI[1]-.5,16],[7,HI[0],HI[1]-.3,38,(p)=>eio(eio(p))]]);
  mapBase(c);
  const [px,py]=mapaPunto(c,HI[0],HI[1]);
  TX('TOMARON LA ISLA',180,66,24,'#fff',t,E.tom-.1,{out:E.orm2+.5,w:340});
  if(t>E.orm2-.1){circ(px,py,7+2*Math.sin(t*6),RD,'#fff',2.2);shock(px,py,t,E.orm2,RD,60,3,.6);tag('ISLA DE ORMUZ',px,py-28,13,RD,'#fff',t,E.orm2-.1,{})}
  if(t>E.for-.2){const q=spring(t-E.for+.2,11,5.5);fort(180,365,1.4*q,1);TX('UNA FORTALEZA',180,66,24,AM,t,E.for-.1,{out:E.adu-.2,w:340})}
  if(t>E.adu-.2){const q=eb((t-E.adu+.2)/.4);tr(270,300,q,-.08,()=>{ctx.fillStyle=AM;rr(-48,-18,96,36,6);ctx.fill();txt('ADUANA',0,6,17,INK,{wt:'900'})});TX('Y UNA ADUANA',180,66,24,'#fff',t,E.adu-.1,{out:E.cob-.2,w:340})}
  if(t>E.cob-.1){TX('COBRARON PEAJE',180,66,24,AM,t,E.cob-.1,{w:340});for(let i=0;i<5;i++){const a=((t-E.pea)*1.1+i*.2)%1;if(t>E.pea-.2)coin(110+i*35,lerp(470,420,a),11,t+i)}}
  if(t>E.bar-.2){const q=eb((t-E.bar+.2)/.4);dhow(60+((t-E.bar)*18),500,.8*q,0);dhow(300-((t-E.bar)*14),520,.7*q,0,'#3a5a7a')}}
// ---------- S4: un siglo; 1622 ----------
function s4(t,u){
  back(t,18);
  TX('CERCA DE UN SIGLO',180,60,24,'#fff',t,E.dur-.1,{out:E.has-.2,w:340});
  const bar=eo(cl((t-E.sig1+.2)/1.8,0,1));ctx.fillStyle='rgba(245,236,208,.2)';rr(45,130,270,14,7);ctx.fill();ctx.fillStyle=AM;rr(45,130,Math.max(14,270*bar),14,7);ctx.fill();
  tag('1507',45,170,13,AM,INK,t,T[4]+.3,{});if(t>E.sei-.2)tag('1622',315,170,13,RD,'#fff',t,E.sei-.2,{});
  if(t>E.con-.2){const q=eb((t-E.con+.2)/.4);fort(180,290,1.2*q,1,'#2a6f3b');TX('CONTROLARON LA ENTRADA',180,360,19,'#fff',t,E.con-.1,{out:E.has-.2,w:340})}
  if(t>E.has-.1){TX('HASTA QUE...',180,60,26,'#fff',t,E.has-.1,{out:E.sei+.9,w:340})}
  if(t>E.vei-.1)slam('1622',180,60,44,RD,t,E.vei,{st:INK,sw:7});
  if(t>E.sha-.2){const q=spring(t-E.sha,11,5.5);tr(90,450,q,0,()=>{ctx.fillStyle='rgba(15,59,87,.85)';rr(-70,-62,140,124,14);ctx.fill();ctx.strokeStyle=TL;ctx.lineWidth=3;ctx.stroke();crownI(0,-8,1.0);txt('SHAH ABBÁS',0,40,13,'#fff',{wt:'900'});txt('DE PERSIA',0,54,11,TL,{wt:'800'})})}
  if(t>E.com-.2){const q=spring(t-E.com,11,5.5);tr(270,450,q,0,()=>{ctx.fillStyle='rgba(15,59,87,.85)';rr(-70,-62,140,124,14);ctx.fill();ctx.strokeStyle=AM;ctx.lineWidth=3;ctx.stroke();dhow(0,-4,.8,0,'#6b4a2c');txt('COMPAÑÍA INGLESA',0,38,10,'#fff',{wt:'900'});txt('DE LAS INDIAS ORIENTALES',0,52,8.5,AM,{wt:'800'})})}
  if(t>E.ech-.1){TX('LOS ECHARON',180,520,26,RD,t,E.ech-.1,{w:340});const a=eb((t-E.ech)/.3);ctx.save();ctx.globalAlpha=a;line(140,255,220,325,RD,8);line(220,255,140,325,RD,8);ctx.restore();shock(180,290,t,E.ech,RD,130,4,.6)}}
// ---------- S5: petróleo ----------
function s5(t,u){
  const c=mapaCam(t-T[5],[[0,54,25.5,22],[9.4,55.5,26,28,eio]]);
  mapBase(c);
  const [px,py]=mapaPunto(c,HZ[0],HZ[1]);
  TX('MÁS TARDE',180,60,24,'#fff',t,E.tar-.1,{out:E.pet-.2,w:340});
  if(t>E.pet-.1){TX('PETRÓLEO EN LA REGIÓN',180,60,22,AM,t,E.pet-.1,{out:E.estr-.2,w:340});[[200,180,0],[120,150,.2],[250,220,.4]].forEach(([x,y,d])=>{const q=eb((t-E.pet-d)/.4);barrel(x,y,1.1*q)})}
  if(t>E.vein-.1&&t<E.estr-.1)tag('SIGLO XX',180,110,16,AM,INK,t,E.vein-.1,{});
  if(t>E.estr-.1){TX('EL ESTRECHO GANÓ',180,60,22,'#fff',t,E.estr-.1,{out:E.imp+.5,w:340});const g=eo(cl((t-E.imp)/1.2,0,1));circ(px,py,12+30*g,'rgba(242,169,59,.0)',AM,3);shock(px,py,t,E.imp,AM,110,4,.8);TX('MÁS IMPORTANCIA',180,95,22,AM,t,E.imp-.1,{w:340})}
  if(t>E.hoy-.1){TX('HOY, UNA RUTA CLAVE',180,60,22,'#fff',t,E.hoy-.1,{w:340});const p=((t-E.hoy)*.3)%1;for(let i=0;i<3;i++){const a=(p+i/3)%1;tanker(lerp(px-90,px+90,a),lerp(py+40,py-40,a),.7,-.45)}}}
// ---------- S6: cambian los imperios ----------
function s6(t,u){
  back(t,26);
  const c={lon:HZ[0],lat:HZ[1],s:36};
  ctx.save();ctx.globalAlpha=.9;mapaTextura(TEX,c,{dim:.45,sat:1.1});ctx.restore();
  mapaPaises(c,['Iran','Oman','United Arab Emirates'],{fill:'rgba(255,255,255,.05)',borde:'rgba(255,255,255,.55)',lw:1.6});
  TX('CAMBIAN LOS IMPERIOS',180,60,24,'#fff',t,E.cam-.1,{out:E.geo-.2,w:340});
  if(t>E.cam-.1){const cols=['#2a6f3b','#e0793b','#3a5ab0','#b3202e'];const k=Math.floor((t-E.cam)*2.2)%4;[0,1,2,3].forEach(i=>{const a=i===k?1:.25;ctx.save();ctx.globalAlpha=a;tr(70+i*74,200,i===k?1.15:.9,0,()=>{line(0,30,0,-30,'#fff3d0',3);poly([[0,-30],[40,-18],[0,-6]],cols[i])});ctx.restore()})}
  if(t>E.geo-.1){TX('LA GEOGRAFÍA, NO',180,60,26,AM,t,E.geo-.1,{out:E.mapa-.2,w:340});const [px,py]=mapaPunto(c,HZ[0],HZ[1]);shock(px,py,t,E.geo,AM,100,4,.8);circ(px,py,6,RD,'#fff',2)}
  if(t>E.mapa-.1)TX('UN MAPA DE AGUA ESTRECHA',180,60,20,'#fff',t,E.mapa-.1,{out:E.mue-.2,w:340});
  if(t>E.mue-.1)TX('QUE MUEVE AL MUNDO',180,60,22,AM,t,E.mue-.1,{w:340});
  const ou=cl((t-(E.mue+.5))/.5,0,1);if(ou>0){ctx.save();ctx.globalAlpha=eo(ou);circ(180,300,70*eo(ou),'#0f3b57',AM,3);txt('?',180,322,90,CR,{wt:'900'});ctx.restore()}}
// ---------- S7: CTA ----------
function s7(t,u){
  back(t,30);
  const sh=1-eo(cl((t-T[7]-.1)/.6,0,1));if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#0f3b57',AM,3);ctx.restore()}
  TX('¿QUÉ OTRO PASO',180,56,26,'#fff',t,T[7]+.1,{w:340});TX('PESA TANTO EN LA HISTORIA?',180,88,20,AM,t,T[7]+.4,{w:340});
  const k=spring(t-T[7]-.5,10,5);
  tr(180,220,k,0,()=>{ctx.fillStyle='rgba(15,59,87,.8)';rr(-120,-70,240,140,16);ctx.fill();ctx.strokeStyle=AM;ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='rgba(46,196,182,.9)';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-90,-30);ctx.quadraticCurveTo(0,10,90,-30);ctx.stroke();ctx.beginPath();ctx.moveTo(-90,30);ctx.quadraticCurveTo(0,-10,90,30);ctx.stroke();ctx.fillStyle='rgba(201,164,90,.7)';ctx.fillRect(-120,-70,0,0);txt('?',0,18,64,AM,{wt:'900',st:INK,sw:6})});
  if(t>E.cmt-.2){const q=eb((t-E.cmt+.2)/.4);tr(180,380,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(242,169,59,.35)');ctx.fillStyle=AM;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,380,t,E.cmt,AM,120,4,.5)}
  if(t>E.sg)tag('SÍGUEME PARA MÁS',180,445,15,RD,'#fff',t,E.sg,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:AM}});
