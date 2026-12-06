// ===== Reserva 24 · Tumbas mayas — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(63,191,138,.35)');ctx.fillStyle=JAD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
const GLD2='#e8b04a',RED2='#e0503a';
// ---------- S0: norte de Guatemala ----------
function s0(t,u){
  const c=mapaCam(t,[[0,-92,19,6],[5.2,-90,17.4,14,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Mexico','Guatemala'],{fill:'rgba(63,191,138,.14)',borde:'rgba(63,191,138,.8)',lw:2});
  const [gx,gy]=mapaPunto(c,-89.9,17.3);
  if(t>E.nor-.2)TX('NORTE DE',180,56,20,'#fff',t,E.nor-.2,{w:340});if(t>E.gua-.2){slam('GUATEMALA',180,104,38,JAD,t,E.gua,{st:INK,sw:7,sh:'rgba(63,191,138,.7)'});shock(gx,gy,t,E.gua,JAD,100,3,.6)}
  if(t>E.tum-.2){const a=eb((t-E.tum+.2)/.4),b=eb((t-E.rea+.2)/.4);tr(gx-14,gy,a,0,()=>{ctx.fillStyle=GLD2;rr(-10,-8,20,16,4);ctx.fill();crownIc()});tr(gx+14,gy+6,b,0,()=>{ctx.fillStyle=GLD2;rr(-10,-8,20,16,4);ctx.fill()});TX('2 TUMBAS REALES',180,400,26,'#fff',t,E.tum-.2,{w:340,hl:[0],hc:GLD2})}
  if(t>E.may-.2)TX('MAYAS',180,440,34,JAD,t,E.may-.2,{w:340,sh:'rgba(63,191,138,.6)'});
  if(t>E.mil-.2)TX('+1.500 AÑOS',180,490,30,GLD2,t,E.mil-.2,{w:340,sh:'rgba(232,176,74,.6)'})}
function crownIc(){}
// ---------- S1: La Honradez ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-89.9,17.3,16],[6,-89.9,17.3,22,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Guatemala'],{fill:'rgba(63,191,138,.14)',borde:'rgba(63,191,138,.8)',lw:2});
  const [hx,hy]=mapaPunto(c,-89.9,17.3);
  if(t>E.hon-.2){circ(hx,hy,7+2*Math.sin(t*6),RED2,'#fff',2);shock(hx,hy,t,E.hon,RED2,90,3,.6);TX('LA HONRADEZ',180,64,32,'#fff',t,E.hon-.2,{w:340,sh:'rgba(63,191,138,.6)',out:E.tre-.3})}
  if(t>E.ciu-.2)TX('ANTIGUA CIUDAD MAYA',180,104,18,JAD,t,E.ciu-.3,{w:340,out:E.tre-.3});
  if(t>E.tre-.3)TX('ENTRE LOS AÑOS',180,64,20,'#fff',t,E.tre-.3,{w:340});
  if(t>E.tre-.2){const n=countV(0,300,t,E.tre,.7);slam('300',110,430,56,GLD2,t,E.tre,{st:INK,sw:9,sh:'rgba(232,176,74,.7)'})}
  if(t>E.cua-.2){TX('Y',180,430,26,'#fff',t,E.cua-.3,{});slam('400',250,430,56,GLD2,t,E.cua,{st:INK,sw:9,sh:'rgba(232,176,74,.7)'})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: el ajuar ----------
function s2(t,u){
  back(t,21);
  TX('DENTRO HABÍA',180,50,20,'#fff',t,T[2]+.2,{w:340});
  const a=eb((t-E.col+.1)/.4);if(a>0){pendant(180,170,1.5*a,t);}
  if(t>E.jad-.2)TX('COLGANTE DE JADE',180,270,22,JAD,t,E.col-.2,{w:340,out:E.cll-.3});
  if(t>E.cha-.2){tag('CHAAK · DIOS DE LA LLUVIA',180,310,14,JAD,INK,t,E.cha-.2,{out:E.cll-.3})}
  if(t>E.cll-.3){ctx.save();ctx.globalAlpha=eo(cl((t-E.cll+.3)/.4,0,1));ctx.restore()}
  const b=eb((t-E.cll+.1)/.4);if(b>0&&t>E.cll-.1){ctx.save();ctx.fillStyle='rgba(4,16,12,.0)';ctx.restore();shells(180,360,1.5*b,t);TX('COLLAR DE CONCHAS',180,440,22,'#fff',t,E.cll-.2,{w:340})}
  if(t>E.trc-.2){for(let i=0;i<13;i++){const k=eb((t-(E.trc+.05+i*.04))/.25);if(k>0)vessel(36+i*24.5,500+(i%2)*10,.7*k,t,['#c0743a','#a85a30','#d99a5a'][i%3])}TX('13 VASIJAS',180,470,22,GLD2,t,E.trc-.2,{w:340})}}
// ---------- S3: el comal ----------
function s3(t,u){
  back(t,31,'rgba(201,128,58,.12)');
  TX('Y UN COMAL',180,56,28,'#fff',t,E.cma-.2,{w:340,sh:'rgba(201,128,58,.6)'});
  const a=eb((t-E.cma+.2)/.5);if(a>0)comal(180,210,2.2*a,t);
  if(t>E.pla-.2)TX('PLANCHA DE COCINA',180,340,22,GLD2,t,E.pla-.2,{w:340});
  if(t>E.aut-.2)TX('SEGÚN LAS AUTORIDADES',180,400,17,CYN,t,E.aut-.3,{w:340});
  if(t>E.ant-.2)TX('EL MÁS ANTIGUO CONOCIDO',180,440,19,'#fff',t,E.ant-.2,{w:340,hl:[2],hc:GLD2});
  if(t>E.baj-.3)TX('DE LAS TIERRAS BAJAS MAYAS',180,480,16,JAD,t,E.baj-.4,{w:340})}
// ---------- S4: Chochkitam ----------
function s4(t,u){
  back(t,42);
  TX('A 8 KM: CHOCHKITAM',180,56,22,'#fff',t,E.och-.2,{w:340});
  const a=eb((t-E.cho+.2)/.5);if(a>0)pyramid(180,330,1.1*a,t,{shaft:eo(cl((t-E.poz)/1.2,0,1))});
  if(t>E.poz-.2)TX('POZO DE 9 METROS',180,420,22,GLD2,t,E.poz-.2,{w:340,out:E.cie-.3});
  if(t>E.pir-.3&&t<E.cie-.3)TX('DENTRO DE UNA PIRÁMIDE',180,462,18,'#fff',t,E.pir-.4,{w:340});
  if(t>E.cie-.2){const n=countV(0,100,t,E.cie,.7);TX('+'+Math.round(n)+' PERSONAS',180,430,34,RED2,t,E.cie-.2,{w:340,sh:'rgba(224,80,58,.6)'});if(t<E.cie+.6)shock(180,430,t,E.cie,RED2,130,4,.6)}}
// ---------- S5: cráneos ----------
function s5(t,u){
  back(t,53,'rgba(232,176,74,.08)');
  TX('AL MENOS 12 CRÁNEOS',180,56,22,'#fff',t,E.doc-.2,{w:340,out:E.cdr-.3});
  for(let i=0;i<12;i++){const k=eb((t-(E.doc+.05+i*.05))/.3);if(k>0)skull(60+(i%4)*80,140+Math.floor(i/4)*85,.75*k,t,t>E.cdr)}
  if(t>E.cdr-.2){TX('DEFORMACIÓN',180,56,22,'#fff',t,E.cdr-.3,{w:340});TX('CUADRADA',180,420,30,GLD2,t,E.cdr-.2,{w:340,sh:'rgba(232,176,74,.6)'});shock(180,230,t,E.cdr,GLD2,150,4,.6)}
  if(t>E.teo-.2)TX('ASOCIADA CON TEOTIHUACAN',180,466,18,CYN,t,E.teo-.3,{w:340,out:E.mex+1});
  if(t>E.mex-.3)TX('CIUDAD DEL CENTRO DE MÉXICO',180,500,15,'#fff',t,E.mex-.4,{w:340})}
// ---------- S6: ¿influencia o contacto? ----------
function s6(t,u){
  back(t,64);
  TX('AÚN SE ESTUDIA',180,56,24,'#fff',t,E.est-.2,{w:340});
  const a=eb((t-E.teo2+.1)/.4);if(a>0){tr(90,230,a,0,()=>{ctx.fillStyle='#c9a05a';ctx.beginPath();ctx.moveTo(-40,30);ctx.lineTo(0,-40);ctx.lineTo(40,30);ctx.closePath();ctx.fill();ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.stroke();txt('TEOTIHUACAN',0,52,13,'#fff',{wt:'900'})});tr(270,230,a,0,()=>{ctx.fillStyle=JAD;ctx.beginPath();ctx.moveTo(-40,30);ctx.lineTo(0,-40);ctx.lineTo(40,30);ctx.closePath();ctx.fill();ctx.strokeStyle='#bff5dc';ctx.lineWidth=2;ctx.stroke();txt('MAYAS',0,52,13,'#fff',{wt:'900'})})}
  if(t>E.inf-.2){const L=eo(cl((t-E.inf+.2)/.6,0,1));line(130,230,lerp(130,230,L),230,GLD2,5);ctx.fillStyle=GLD2;if(L>.9){ctx.beginPath();ctx.moveTo(232,230);ctx.lineTo(218,222);ctx.lineTo(218,238);ctx.fill()}TX('¿INFLUYÓ',180,370,26,GLD2,t,E.inf-.2,{w:340,out:E.ctc-.4});TX('DIRECTAMENTE?',180,408,26,'#fff',t,E.dir-.2,{w:340,out:E.ctc-.4})}
  if(t>E.ctc-.3){TX('¿O FUE POR CONTACTO?',180,400,24,CYN,t,E.ctc-.3,{w:340,sh:'rgba(95,224,176,.6)'})}}
// ---------- S7: el anuncio ----------
function s7(t,u){
  back(t,75,'rgba(232,176,74,.1)');
  TX('MINISTERIO DE CULTURA',180,56,20,'#fff',t,E.min-.2,{w:340});if(t>E.gua2-.2)TX('DE GUATEMALA',180,92,22,JAD,t,E.gua2-.3,{w:340});
  const k=eb((t-T[7]-.2)/.4);if(k>0)tr(180,230,k,0,()=>{ctx.fillStyle='#16352a';rr(-100,-60,200,120,14);ctx.fill();ctx.strokeStyle=JAD;ctx.lineWidth=2.6;ctx.stroke();ctx.fillStyle=JAD;rr(-100,-60,200,28,14);ctx.fill();txt('ANUNCIADO',0,-45,14,INK,{wt:'900'});txt('3 DIC',0,22,50,'#fff',{wt:'900'})});
  if(t>E.anu-.2)shock(180,230,t,E.anu,JAD,110,3,.6);
  if(t>E.dic-.3){const q=eb((t-E.dic+.3)/.35);tr(180,400,q,0,()=>{txt('2026',0,0,34,GLD2,{wt:'900',st:INK,sw:7})})}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,86,'rgba(63,191,138,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,200,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,110,'rgba(63,191,138,.4)');pendant(0,0,1.7,t)});
  TX('¿QUÉ TE GUSTARÍA',180,376,22,'#fff',t,T[8]+.3,{w:330,out:E.com});TX('DESCUBRIR AHÍ?',180,412,26,JAD,t,E.des-.3,{w:330,out:E.com});
  btn(180,470,22,'COMENTA',t,E.com);if(t>E.com&&t<E.com+.5)shock(180,470,t,E.com,JAD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:JAD}});
