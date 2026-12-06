// ===== Reserva 31 · Pictos — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-E.pic+.1)/.5);slab(180,200,1.8*a,t,()=>{fish(0,0,1.1,t,'#c9b27a')});
  TX('LOS PICTOS',180,56,30,'#fff',t,E.pic-.2,{w:340,sh:'rgba(201,178,122,.6)'});
  if(t>E.tal-.2)TX('TALLABAN SALMONES',180,380,26,GLD2,t,E.tal-.2,{w:340});
  const b=eb((t-E.pie+.2)/.4);if(b>0&&t>E.com-.5){}
  if(t>E.com-.3){TX('PERO CASI NO',180,430,22,'#fff',t,E.com-.5,{w:340});slam('LOS COMÍAN',180,478,34,RED2,t,E.com,{st:INK,sw:8,sh:'rgba(224,80,58,.7)'})}}
// ---------- S1: Escocia ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-3,55,14],[5,-2.8,57.3,40,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['United Kingdom'],{fill:'rgba(201,178,122,.12)',borde:'rgba(201,178,122,.8)',lw:2});
  const [px,py]=mapaPunto(c,-2.8,57.3);
  if(t>E.esc-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.esc,RED2,100,3,.6);slam('NORESTE DE ESCOCIA',180,66,26,'#fff',t,E.esc,{st:INK,sw:7,sh:'rgba(201,178,122,.7)'})}
  TX('UN PUEBLO',180,300,0,'#fff',t,99,{w:1});
  if(t>E.tre-.2)TX('ENTRE LOS AÑOS',180,430,20,'#fff',t,E.tre-.3,{w:340});
  if(t>E.tre-.2)slam('300',110,480,44,GLD2,t,E.tre,{st:INK,sw:8,sh:'rgba(201,178,122,.7)'});
  if(t>E.nov-.2){TX('Y',180,480,24,'#fff',t,E.nov-.3,{});slam('900',250,480,44,GLD2,t,E.nov,{st:INK,sw:8,sh:'rgba(201,178,122,.7)'})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: las piedras ----------
function s2(t,u){
  back(t,22);
  TX('UNAS 200 PIEDRAS',180,56,26,'#fff',t,E.dos-.2,{w:340,hl:[1],hc:GLD2});
  for(let i=0;i<8;i++){const k=eb((t-(E.dos+.1+i*.08))/.3);if(k>0)slab(40+(i%4)*92,150+Math.floor(i/4)*110,.42*k,t,null)}
  if(t>E.sim-.2)TX('CON SÍMBOLOS',180,360,22,CYN,t,E.sim-.2,{w:340,out:E.sa2-.3});
  if(t>E.sa2-.3){TX('EL SALMÓN Y LAS CRIATURAS',180,360,18,'#fff',t,E.sa2-.3,{w:340})}
  if(t>E.cri-.2){fish(90,440,.9,t);fish(270,440,.9,t,'#7fd0e0',Math.PI*0)}
  if(t>E.mit-.2)slam('+ DE LA MITAD',180,500,36,GLD2,t,E.mit,{st:INK,sw:8,sh:'rgba(201,178,122,.7)'});
  if(t>E.gra-.2)TX('DE LOS ANIMALES GRABADOS',180,540,15,'#fff',t,E.gra-.3,{w:340})}
// ---------- S3: el estudio ----------
function s3(t,u){
  back(t,33);
  TX('UNIVERSIDAD DE',180,56,20,'#fff',t,E.est-.2,{w:340});if(t>E.abe-.2)slam('ABERDEEN',180,104,36,GLD2,t,E.abe,{st:INK,sw:8,sh:'rgba(201,178,122,.7)'});
  const a=eb((t-E.hue+.2)/.4);if(a>0){bone(110,230,1.6*a,t,-.3);bone(250,250,1.4*a,t,.4)}
  if(t>E.hue-.2)TX('HUESOS DE PERSONAS',180,330,20,'#fff',t,E.hue-.2,{w:340,out:E.iso-.3});
  if(t>E.an2-.2)TX('Y DE ANIMALES',180,368,20,CYN,t,E.an2-.2,{w:340,out:E.iso-.3});
  if(t>E.iso-.3)TX('ISÓTOPOS DE',180,350,20,'#fff',t,E.iso-.3,{w:340});
  [['C','CARBONO',E.car],['N','NITRÓGENO',E.nit],['S','AZUFRE',E.azu]].forEach(([l,nm,tt],i)=>{if(t>tt-.2){const q=eb((t-tt+.2)/.35);tr(60+i*120,450,q,0,()=>{circ(0,0,34,'#1f3a3a',GLD,3);txt(l,0,2,36,GLD2,{wt:'900'});txt(nm,0,52,13,'#fff',{wt:'900'})})}})}
// ---------- S4: la tierra ----------
function s4(t,u){
  back(t,44,'rgba(107,191,89,.12)');
  TX('EL RESULTADO',180,56,24,'#fff',t,E.res-.2,{w:340,out:E.cer-.3});
  if(t>E.tie-.5){ctx.fillStyle='#4a6a2a';ctx.fillRect(0,300,360,340);ctx.fillStyle='#5a8a34';ctx.fillRect(0,300,360,10)}
  if(t>E.res+.6)TX('CASI TODA SU COMIDA',180,110,20,'#fff',t,E.res+.5,{w:340,out:E.cer-.3});
  if(t>E.tie-.2)slam('DE LA TIERRA',180,200,40,'#6be08a',t,E.tie,{st:INK,sw:8,sh:'rgba(107,224,138,.7)'});
  if(t>E.cer-.3)TX('SOBRE TODO',180,56,22,'#fff',t,E.cer-.3,{w:340});
  const a=eb((t-E.cer+.1)/.4);pig(110,380,1.5*a,t);const b=eb((t-E.jab+.1)/.4);if(b>0)tr(250,380,b,0,()=>{pig(0,0,1.5,t);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-18,18);ctx.lineTo(-30,6);ctx.lineTo(-10,10);ctx.fill();ctx.beginPath();ctx.moveTo(18,18);ctx.lineTo(30,6);ctx.lineTo(10,10);ctx.fill()});
  if(t>E.cer-.2)TX('CERDO O JABALÍ',180,470,22,GLD2,t,E.cer-.2,{w:340});
  const c=eb((t-E.ave+.1)/.4);if(c>0){bird(180,540,1.1*c,t);TX('Y AVES',270,545,20,'#fff',t,E.ave-.2,{w:100})}}
// ---------- S5: pescado ----------
function s5(t,u){
  back(t,55,'rgba(127,208,224,.14)');
  const a=eb((t-T[5]-.1)/.4);fish(180,200,2.0*a,t);
  if(t>E.pes-.2){ctx.strokeStyle=RED2;ctx.lineWidth=0}
  TX('PESCADO',180,56,32,'#fff',t,E.pes-.2,{w:340});
  if(t>E.oca-.2)slam('SOLO A VECES',180,360,38,GLD2,t,E.oca,{st:INK,sw:8,sh:'rgba(201,178,122,.7)'});
  if(t>E.cos-.2)TX('EN LA COSTA',180,420,26,CYN,t,E.cos-.2,{w:340,sh:'rgba(127,208,224,.6)'})}
// ---------- S6: la pregunta ----------
function s6(t,u){
  back(t,66);
  TX('¿POR QUÉ GRABABAN',180,56,24,'#fff',t,E.por-.2,{w:340});if(t>E.ape-.2)TX('LO QUE APENAS COMÍAN?',180,98,22,GLD2,t,E.ape-.2,{w:340});
  const a=eb((t-E.por)/.5);slab(180,230,1.5*a,t,()=>{fish(0,0,1.0,t,'#c9b27a')});
  const q=eb((t-E.abi)/.5);if(q>0)tr(270,150,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,90,'#fff',{wt:'900',st:RED2,sw:8})});
  if(t>E.abi-.2)TX('PREGUNTA ABIERTA',180,400,26,RED2,t,E.abi-.2,{w:340});
  if(t>E.sbm-.2)TX('SIMBOLISMO',180,450,28,CYN,t,E.sbm-.2,{w:340,out:E.crn-.2});if(t>E.crn-.2)TX('Y CREENCIAS',180,450,28,GLD2,t,E.crn-.3,{w:340});
  const ou=win(t,T[7]-.7,T[7]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,88,'rgba(201,178,122,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(201,178,122,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();fish(0,0,1.8,t,'#7a2a1a')});
  TX('¿TÚ QUÉ CREES QUE',180,400,22,'#fff',t,E.tu-.2,{w:330});if(t>E.rep-.2)TX('REPRESENTABA',180,438,26,GLD2,t,E.rep-.2,{w:330});if(t>E.sa3-.3)TX('EL SALMÓN?',180,478,30,'#fff',t,E.sa3-.3,{w:330});
  btn(180,535,22,'COMENTA',t,E.sa3+.5);if(t>E.sa3+.5&&t<E.sa3+1)shock(180,535,t,E.sa3+.5,GLD2,120,4,.5);
  if(t>46.6)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,46.6,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
