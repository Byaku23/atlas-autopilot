// ===== Reserva 48 · Gorilas y escalera viva — escenas =====
function s0(t,u){
  back(t,11);
  const a=eb((t-E.esc+.4)/.6);gor4(150,360,1.5*a,1);const b=eb((t-E.esc)/.6);gorUp(150,236,1.0*b,.8);
  slam('DOS GORILAS',180,62,36,GRN2,t,E.gor,{st:INK,sw:8,sh:'rgba(127,208,138,.7)'});
  if(t>E.esc-.2)TX('UNA ESCALERA VIVA',180,110,26,YEL,t,E.esc-.2,{w:340});
  if(t>E.cue-.2)TX('CON SUS PROPIOS CUERPOS',180,490,20,'#fff',t,E.cue-.2,{w:340});
  if(t>E.com-.2)slam('PARA ALCANZAR COMIDA',180,530,22,YEL,t,E.com,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'})}
// ---------- S1: mapa ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,25,30,9],[3.2,34.81,32.07,40,eio]]);
  mapaTextura(TEX,c,{dim:.38,sat:1.1});mapaPaises(c,['Israel'],{fill:'rgba(127,208,138,.15)',borde:'rgba(127,208,138,.9)',lw:2});
  const [px,py]=mapaPunto(c,34.81,32.07);
  circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);if(t>E.ram-.5)shock(px,py,t,E.ram-.5,RED2,100,3,.6);
  slam('SAFARI DE RAMAT GAN',180,60,26,'#fff',t,E.saf-.2,{st:INK,sw:7,sh:'rgba(127,208,138,.7)'});
  if(t>E.isr-.4)slam('ISRAEL',180,500,36,YEL,t,E.isr-.2,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: rama y barrera ----------
function s2(t,u){
  back(t,22);
  const a=eb((t-E.ram2+.3)/.5);tree(130,250,1.0*a,t);
  if(t>E.cua-.2){ctx.strokeStyle=YEL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,210);ctx.lineTo(300,450);ctx.moveTo(292,210);ctx.lineTo(308,210);ctx.moveTo(292,450);ctx.lineTo(308,450);ctx.stroke();slam('4,5 M',305,330,26,YEL,t,E.cua,{st:INK,sw:7,sh:'rgba(255,210,77,.7)'})}
  if(t>E.bar-.3)fence(20,430,320,t);
  TX('UNA RAMA MUY ALTA',180,56,22,'#fff',t,T[2]+.2,{w:340});
  if(t>E.bar-.2)slam('BARRERA ELÉCTRICA',180,522,26,RED2,t,E.bar,{st:INK,sw:8,sh:'rgba(255,90,77,.7)'});
  if(t>E.tre-.2)TX('NO PUEDEN TREPAR',180,488,18,'#fff',t,E.tre-.2,{w:340})}
// ---------- S3: la escalera ----------
function s3(t,u){
  back(t,33);
  tree(230,230,.9,t,t<E.arr+.5?1:0);
  const la=eb((t-E.lis+.2)/.5);gor4(190,420,1.4*la);
  if(t>E.ame-.2){const q=Math.min(1,(t-E.ame)/1.8);const yy=320-(1-eb(q))*90;gorUp(190,yy,.95,Math.max(0,(t-E.esp)/1.2>1?1:(t-E.esp)/1.2),1)}
  TX('ENTONCES...',180,50,22,'#fff',t,T[3]+.1,{w:340});
  if(t>E.lis-.2)slam('LISHA',95,500,28,GRN2,t,E.lis,{st:INK,sw:8,sh:'rgba(127,208,138,.7)'});
  if(t>E.pat-.2)TX('A CUATRO PATAS',95,530,14,'#fff',t,E.pat-.2,{w:150});
  if(t>E.ame-.2)slam('AMELIA',265,500,28,YEL,t,E.ame,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  if(t>E.her-.2)TX('MEDIA HERMANA',265,530,14,CYN,t,E.her-.2,{w:150});
  if(t>E.arr-.2)slam('ARRANCA LA RAMA',180,100,26,GRN2,t,E.arr,{st:INK,sw:7,sh:'rgba(127,208,138,.7)'})}
// ---------- S4: tres veces ----------
function s4(t,u){
  back(t,44);
  TX('INVESTIGADORES DE LA',180,52,19,'#fff',t,E.inv-.2,{w:340});
  if(t>E.tel-.2)slam('U. DE TEL AVIV',180,100,32,CYN,t,E.tel,{st:INK,sw:8,sh:'rgba(127,208,224,.6)'});
  if(t>E.tres-.2)slam('3 VECES',180,185,40,YEL,t,E.tres,{st:INK,sw:9,sh:'rgba(255,210,77,.7)'});
  [['v21','2021',250],['v24','2024',330],['v25','2025',410]].forEach(([k,l,y])=>{if(t>E[k]-.2){const q=eb((t-E[k]+.2)/.4);tr(180,y,q,0,()=>{ctx.fillStyle='rgba(127,208,138,.2)';rr(-110,-26,220,52,12);ctx.fill();txt(l,0,2,34,GRN2,{wt:'900'})})}});
  if(t>E.hem-.8)TX('SIEMPRE LAS MISMAS',180,490,20,'#fff',t,E.hem-.8,{w:340});
  if(t>E.hem-.2)slam('DOS HEMBRAS',180,530,28,GRN2,t,E.hem,{st:INK,sw:8,sh:'rgba(127,208,138,.7)'})}
// ---------- S5: cooperación y cautela ----------
function s5(t,u){
  back(t,55);
  TX('REVISTA PRIMATES',180,60,26,'#fff',t,E.pri-.2,{w:340});
  if(t>E.coo-.2)slam('COOPERACIÓN',180,150,38,GRN2,t,E.coo,{st:INK,sw:9,sh:'rgba(127,208,138,.7)'});
  if(t>E.pero-.2)slam('PERO...',180,250,40,RED2,t,E.pero,{st:INK,sw:9,sh:'rgba(255,90,77,.7)'});
  if(t>E.obs-.2){const q=eb((t-E.obs)/.5);tr(180,350,q,0,()=>{txt('3',-90,0,80,YEL,{wt:'900',st:INK,sw:8});txt('observaciones',40,0,22,'#fff',{wt:'900',st:INK,sw:5})})}
  if(t>E.cau-.8)TX('DE UNA PAREJA',180,440,22,'#fff',t,E.cau-.8,{w:340});
  if(t>E.cau-.2)slam('EN CAUTIVERIO',180,485,32,YEL,t,E.cau,{st:INK,sw:8,sh:'rgba(255,210,77,.7)'});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GRN;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,88,'rgba(127,208,138,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(127,208,138,.35)');ctx.fillStyle=GRN;rr(-120,-75,240,150,20);ctx.fill();gor4(-6,18,.7);gorUp(-6,-14,.5,.8)});
  TX('¿TÚ CREES QUE LOS GORILAS',180,400,20,'#fff',t,E.tu-.2,{w:330});if(t>E.pla-.5)TX('PUEDEN PLANEAR',180,440,28,GRN2,t,E.pla-.5,{w:330});
  if(t>E.jun-.4)TX('JUNTOS?',180,480,28,'#fff',t,E.jun-.4,{w:330});
  btn(180,525,22,'COMENTA',t,E.jun+.3);if(t>E.jun+.3&&t<E.jun+.8)shock(180,525,t,E.jun+.3,YEL,120,4,.5);
  if(t>46.3)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,46.3,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:YEL}});
