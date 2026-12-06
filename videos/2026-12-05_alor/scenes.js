// ===== Reserva 32 · Alor — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  TX('ISLA DE INDONESIA',180,56,24,'#fff',t,E.ind-.5,{w:340});
  for(let i=0;i<4;i++){const k=eb((t-(E.cua+.05+i*.15))/.3);if(k>0)person(60+i*80,220,1.2*k,t,i<2?'#e0b890':'#d8a0a0')}
  if(t>E.cua-.2)TX('4 PERSONAS',180,330,32,GLD2,t,E.cua-.2,{w:340,sh:'rgba(224,160,80,.6)'});
  if(t>E.d23-.2)TX('ENTRE 2.300 Y 3.700',180,400,24,'#fff',t,E.d23-.2,{w:340});
  if(t>E.ano-.2)slam('AÑOS ATRÁS',180,450,36,CYN,t,E.ano,{st:INK,sw:8,sh:'rgba(111,224,200,.7)'})}
// ---------- S1: Alor ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,115,-3,12],[6,124.6,-8.3,36,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});
  const [px,py]=mapaPunto(c,124.6,-8.3);
  if(t>E.ten-.2)TX('DIENTES SANOS',180,56,26,'#fff',t,E.ten-.2,{w:340,out:E.pas-.3,hl:[1],hc:GLD2});
  if(t>E.arr-.2)TX('ARRANCADOS A PROPÓSITO',180,96,18,CYN,t,E.arr-.3,{w:340,out:E.pas-.3});
  if(t>E.pas-.3)TX('CEMENTERIO',180,56,22,'#fff',t,E.pas-.3,{w:340});
  if(t>E.kol-.2){slam('KOLANA',180,104,36,GLD2,t,E.kol,{st:INK,sw:8,sh:'rgba(224,160,80,.7)'})}
  if(t>E.alo-.2){circ(px,py,8+2*Math.sin(t*6),RED2,'#fff',2);shock(px,py,t,E.alo,RED2,100,3,.6);TX('ISLA DE ALOR',180,470,26,'#fff',t,E.alo-.2,{w:340})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: los dientes que faltaban ----------
function s2(t,u){
  back(t,22);
  TX('2 HOMBRES Y 2 MUJERES',180,56,22,'#fff',t,E.hom-.2,{w:340,out:E.tod-.3});
  const arch=[['C',46],['L',100],['M',152],['M',208],['L',260],['C',314]];
  const xs=[48,100,152,208,260,312];
  const sty=i=>{const k=['C','L','M','M','L','C'][i];if(k=='C'&&t>E.can)return 1;if(k=='L'&&t>E.inc)return 1;return 0};
  xs.forEach((x,i)=>{const w=[40,34,40,40,34,40][i],h=[56,50,62,62,50,56][i];const a=eb((t-T[2]-.1-i*.06)/.3);if(a>0)tr(x,230,a,0,()=>{tth(0,0,w,h,sty(i),t)})});
  if(t>E.tod-.3)TX('A TODOS LES FALTABAN',180,56,20,'#fff',t,E.tod-.3,{w:340});
  if(t>E.can-.2)TX('LOS CANINOS SUPERIORES',180,340,20,RED2,t,E.can-.2,{w:340});
  if(t>E.inc-.2)TX('Y DOS INCISIVOS',180,380,20,RED2,t,E.inc-.2,{w:340});
  if(t>E.cen-.2){TX('LOS 2 CENTRALES',180,450,24,'#6be08a',t,E.cen-.2,{w:340});[152,208].forEach(x=>shock(x,230,t,E.cen,'#6be08a',60,3,.5))}}
// ---------- S3: en vida ----------
function s3(t,u){
  back(t,33,'rgba(107,191,89,.12)');
  TX('LAS ENCÍAS',180,56,26,'#fff',t,E.enc-.2,{w:340});
  const a=eb((t-T[3]-.1)/.4);tr(180,200,a,0,()=>{tth(-60,0,40,56,0,t);tth(0,0,40,56,1,t);tth(60,0,40,56,0,t)});
  if(t>E.cic-.2){TX('CICATRIZADAS',180,320,28,'#6be08a',t,E.cic-.2,{w:340,sh:'rgba(107,224,138,.6)'});shock(180,200,t,E.cic,'#6be08a',90,3,.5)}
  if(t>E.enf-.2)TX('SIN ENFERMEDAD',180,370,22,'#fff',t,E.enf-.2,{w:340});
  if(t>E.qui-.2)TX('SE LOS QUITARON',180,430,22,'#fff',t,E.qui-.2,{w:340,out:E.vid-.2});
  if(t>E.vid-.2)slam('EN VIDA',180,450,40,GLD2,t,E.vid,{st:INK,sw:8,sh:'rgba(224,160,80,.7)'})}
// ---------- S4: betel ----------
function s4(t,u){
  back(t,44,'rgba(192,80,42,.14)');
  TX('UNA DE LAS MUJERES',180,56,22,'#fff',t,T[4]+.2,{w:340});
  const a=eb((t-E.mnc+.3)/.4);tr(180,200,a,0,()=>{[-60,-20,20,60].forEach(x=>tth(x,0,36,52,t>E.mnc?2:0,t))});
  if(t>E.mnc-.2)TX('DIENTES MANCHADOS',180,320,24,GLD2,t,E.mnc-.2,{w:340});
  if(t>E.mas-.2)TX('PROBABLEMENTE POR MASCAR',180,380,18,'#fff',t,E.mas-.3,{w:340,out:E.bet-.3});
  if(t>E.bet-.2){slam('NUEZ DE BETEL',180,400,34,'#c0502a',t,E.bet,{st:INK,sw:8,sh:'rgba(192,80,42,.7)'})}}
// ---------- S5: Yuwono ----------
function s5(t,u){
  back(t,55);
  TX('SEGÚN LA INVESTIGADORA',180,56,20,'#fff',t,E.seg-.2,{w:340});if(t>E.yuw-.2)slam('PRATIWI YUWONO',180,102,32,GLD2,t,E.yuw,{st:INK,sw:8,sh:'rgba(224,160,80,.7)'});
  if(t>E.sou-.2)TX('UNIVERSIDAD SOUTHERN CROSS',180,150,16,CYN,t,E.sou-.3,{w:340});
  if(t>E.lin-.8)TX('PUDO SER UNA MARCA VISIBLE DE',180,230,18,'#fff',t,E.lin-.9,{w:340});
  [['LINAJE',E.lin,70],['CLAN',E.cla,180],['ESTATUS',E.est,290]].forEach(([l,tt,x])=>{if(t>tt-.2){const q=eb((t-tt+.2)/.35);tr(x,330,q,0,()=>{ctx.fillStyle='#1c3a40';rr(-50,-26,100,52,14);ctx.fill();ctx.strokeStyle=GLD;ctx.lineWidth=3;ctx.stroke();txt(l,0,2,17,GLD2,{wt:'900'})})}});
  if(t>E.soc-.2)TX('SOCIAL',180,420,26,CYN,t,E.soc-.2,{w:340})}
// ---------- S6: identidad ----------
function s6(t,u){
  back(t,66,'rgba(224,160,80,.12)');
  TX('UNA MARCA ELEGIDA',180,56,28,'#fff',t,E.mar-.2,{w:340,hl:[2],hc:GLD2});
  const a=eb((t-E.mar)/.5);tooth(180,190,1.8*a,t,0);
  if(t>E.ide-.2)slam('IDENTIDAD',180,320,40,CYN,t,E.ide,{st:INK,sw:8,sh:'rgba(111,224,200,.7)'});
  if(t>E.eso-.2)TX('EL LÍMITE: SOLO',180,400,22,'#fff',t,E.eso-.2,{w:340});
  for(let i=0;i<4;i++){const k=eb((t-(E.cu2-.1+i*.1))/.3);if(k>0)person(90+i*60,500,.8*k,t,'#9aa')}
  if(t>E.cu2-.2)TX('4 INDIVIDUOS',180,445,26,RED2,t,E.cu2-.2,{w:340});
  const ou=win(t,T[7]-.7,T[7]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,88,'rgba(224,160,80,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(224,160,80,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();tooth(0,-5,1.7,t,0)});
  TX('¿TÚ TE QUITARÍAS',180,400,24,'#fff',t,E.tu-.2,{w:330});if(t>E.die-.2)TX('UN DIENTE POR',180,438,26,GLD2,t,E.die-.2,{w:330});if(t>E.id2-.3)TX('TU IDENTIDAD?',180,478,30,'#fff',t,E.id2-.3,{w:330});
  btn(180,535,22,'COMENTA',t,E.id2+.5);if(t>E.id2+.5&&t<E.id2+1)shock(180,535,t,E.id2+.5,GLD2,120,4,.5);
  if(t>52.5)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,52.5,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
