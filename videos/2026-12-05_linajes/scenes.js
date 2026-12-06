// ===== Reserva 39 · Linajes — escenas =====
function s0(t,u){
  back(t,11);
  TX('4 DIENTES',180,52,32,'#fff',t,E.cua-.2+.2,{w:340});
  for(let i=0;i<4;i++){const k=eb((t-(E.die+i*.12))/.3);if(k>0)tooth(70+i*74,230+(i%2)*40,1.1*k,t,(i-1.5)*.15)}
  if(t>E.chi-.4)TX('DE DOS CUEVAS DEL SUR DE',180,420,18,'#fff',t,E.chi-1.6,{w:340,out:E.chi+.3});
  if(t>E.chi-.2)slam('CHINA',180,430,40,RED2,t,E.chi,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  if(t>E.dos-.2)TX('HABÍA AL MENOS',180,495,20,'#fff',t,E.dos-.5,{w:340,out:E.lin-.2});
  if(t>E.lin-.2)slam('2 LINAJES HUMANOS',180,500,28,GLD2,t,E.lin,{st:INK,sw:8,sh:'rgba(216,176,112,.7)'})}
// ---------- S1: cuevas ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,105,32,10],[3.5,110,25,32,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,110,25);
  if(t>E.cue-.2){ctx.strokeStyle=RED2;ctx.lineWidth=3;ctx.beginPath();ctx.arc(px,py,60+4*Math.sin(t*5),0,Math.PI*2);ctx.stroke();circ(px,py,7,RED2,'#fff',2)}
  TX('LAS CUEVAS DE',180,56,20,'#fff',t,E.cue-.2,{w:340});
  if(t>E.lon-.2)slam('LONGCHUAN',180,420,34,GLD2,t,E.lon,{st:INK,sw:8,sh:'rgba(216,176,112,.7)'});
  if(t>E.chu-.3)slam('Y CHUANSHAN',180,475,34,CYN,t,E.chu,{st:INK,sw:8,sh:'rgba(127,208,224,.7)'});
  if(t>E.sub-.2)TX('ZONA SUBTROPICAL',180,530,22,'#fff',t,E.sub-.2,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: edad ----------
function s2(t,u){
  back(t,22);
  TX('RECUPERADOS EN 2021',180,56,22,'#fff',t,T[2]+.3,{w:340});
  for(let i=0;i<4;i++){const k=eb((t-(T[2]+.4+i*.1))/.3);if(k>0)tooth(70+i*74,170,.8*k,t,(i-1.5)*.15)}
  if(t>E.c43-.2)slam('43.000',110,330,40,GLD2,t,E.c43,{st:INK,sw:8,sh:'rgba(216,176,112,.7)'});
  if(t>E.cien-.2){TX('A',180,330,20,'#fff',t,E.cien-.5,{});slam('+100.000',255,330,36,ORG,t,E.cien,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'})}
  if(t>E.ano-.2)TX('AÑOS',180,400,32,'#fff',t,E.ano-.2,{w:340})}
// ---------- S3: denisovanos ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,100,30,14],[6,108,27,22,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,110,25);circ(px,py,7,ORG,'#fff',2);
  TX('LONGCHUAN',180,56,26,GLD2,t,T[3]+.2,{w:340,out:E.den-.3});
  if(t>E.den-.3)slam('DENISOVANOS',180,56,32,ORG,t,E.den,{st:INK,sw:8,sh:'rgba(255,179,71,.7)'});
  if(t>E.amp-.2){ctx.strokeStyle=ORG;ctx.lineWidth=4;ctx.setLineDash([10,6]);const k=Math.min(1,(t-E.amp)/2);ctx.beginPath();ctx.arc(px,py,20+130*k,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])}
  if(t>E.amp-.2)TX('AMPLÍA SU TERRITORIO',180,450,22,'#fff',t,E.amp-.2,{w:340});
  if(t>E.ter+1.2)TX('HASTA EL SUR SUBTROPICAL',180,500,20,CYN,t,E.ter+1.2,{w:340})}
// ---------- S4: Chuanshan ----------
function s4(t,u){
  back(t,44);
  TX('LOS DE CHUANSHAN',180,56,26,CYN,t,E.chs-.2,{w:340});
  const a=eb((t-T[4]-.1)/.4);tooth(180,230,2.0*a,t,0,'#e6dcc0');
  if(t>E.enc-.2){const q=eb((t-E.enc+.2)/.4);tr(180,230,q*1.6,0,()=>{txt('?',0,0,100,'#fff',{wt:'900',st:RED2,sw:8})})}
  if(t>E.enc-.2)TX('NO ENCAJAN CON NINGUNA',180,400,20,'#fff',t,E.enc-.2,{w:340,out:E.ori-.3});
  if(t>E.ori-.3)TX('ESPECIE DE ASIA ORIENTAL',180,400,20,GLD2,t,E.ori-.3,{w:340});
  if(t>E.pro-.2)TX('SUS PROTEÍNAS NO TIENEN',180,460,20,'#fff',t,E.pro-.2,{w:340});
  if(t>E.var-.2)TX('LA VARIANTE DENISOVANA',180,500,22,RED2,t,E.var-.2,{w:340})}
// ---------- S5: dos linajes ----------
function s5(t,u){
  back(t,55);
  TX('LOS AUTORES HABLAN DE',180,56,20,'#fff',t,E.aut-.2,{w:340});
  const k=eb((t-E.l2)/.6);branch(180,230,1.6,t,k);
  if(t>E.l2-.2)slam('2 LINAJES DISTINTOS',180,380,25,GLD2,t,E.l2,{st:INK,sw:8,sh:'rgba(216,176,112,.7)'});
  if(t>E.pre-.2)slam('PERO ES PRELIMINAR',180,440,26,RED2,t,E.pre,{st:INK,sw:8,sh:'rgba(216,80,58,.7)'});
  if(t>E.esm-.2)TX('LAS PROTEÍNAS DEL ESMALTE',180,495,18,'#fff',t,E.esm-.2,{w:340,out:E.adn-.3});
  if(t>E.adn-.3)TX('DICEN MENOS QUE EL ADN',180,495,20,CYN,t,E.adn-.3,{w:340});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(216,176,112,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(216,176,112,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();tooth(0,0,1.4,t,0,'#8a7a5a')});
  TX('¿TÚ QUÉ CREES',180,400,26,'#fff',t,E.tu-.2,{w:330});if(t>E.era-.4)TX('QUE ERAN?',180,440,30,GLD2,t,E.era-.4,{w:330});
  btn(180,520,22,'COMENTA',t,E.era+.3);if(t>E.era+.3&&t<E.era+.8)shock(180,520,t,E.era+.3,GLD2,120,4,.5);
  if(t>48.4)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,48.4,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
