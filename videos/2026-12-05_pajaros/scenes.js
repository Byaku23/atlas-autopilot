// ===== Reserva 21 · Pajaritos de marfil — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(241,230,200,.35)');ctx.fillStyle=IVO;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: la figura ----------
function s0(t,u){
  back(t,3,'rgba(241,230,200,.1)');
  if(t>E.cua-.2){const n=countV(0,40000,t,E.cua,1.0);TX(fmtN(Math.round(n))+' AÑOS',180,64,36,IVO,t,E.cua-.2,{w:340,sh:'rgba(241,230,200,.6)'})}
  if(t>E.art-.2)TX('ARTISTA DE LA',180,130,20,'#fff',t,E.art-.2,{w:340,out:E.dos-.3});if(t>E.hie-.3)TX('EDAD DEL HIELO',180,166,26,CYN,t,E.hie-.3,{w:340,out:E.dos-.3,sh:'rgba(127,216,240,.6)'});
  const a=eb((t-E.paj+.1)/.4),b=eb((t-E.paj+.3)/.4);
  if(a>0)ivbird(100,300,1.5*a,t,'nido',{glow:true,eggs:true});if(b>0)ivbird(250,320,1.2*b,t,'vuelo',{glow:true,broken:true});
  if(t>E.dos-.3)TX('DOS PAJARITOS',180,430,28,'#fff',t,E.dos-.3,{w:340});
  if(t>E.mar-.2)TX('DE MARFIL',180,472,24,IVO,t,E.mar-.2,{w:340});
  if(t>E.mam-.2)TX('DE MAMUT',180,508,24,GLD,t,E.mam-.2,{w:340})}
// ---------- S1: Hohle Fels ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,10,50,9],[5,9.8,48.4,26,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Germany'],{fill:'rgba(241,230,200,.14)',borde:'rgba(241,230,200,.8)',lw:2});
  const [hx,hy]=mapaPunto(c,9.76,48.38);
  if(t>E.hal-.2)TX('HALLADOS EN',180,60,20,'#fff',t,E.hal-.2,{w:340,out:E.v25+1.4});if(t>E.v25-.2)slam('2025',180,115,44,GLD,t,E.v25,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});
  if(t>E.hoh-.2){circ(hx,hy,7+2*Math.sin(t*6),RED2,'#fff',2);shock(hx,hy,t,E.hoh,GLD,90,3,.6);TX('CUEVA HOHLE FELS',180,430,24,'#fff',t,E.hoh-.2,{w:340,sh:'rgba(232,176,74,.5)'})}
  if(t>E.ale-.2)TX('SUR DE ALEMANIA',180,470,22,CYN,t,E.ale-.3,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
const RED2='#e0503a';
// ---------- S2: tamaño y peso ----------
function s2(t,u){
  back(t,21);
  TX('MIDEN',180,56,24,'#fff',t,E.mid-.2,{w:340,out:E.pes-.3});
  const q=eb((t-E.mid+.2)/.4);if(q>0){ivbird(180,200,2.2*q,t,'nido',{eggs:false});}
  if(t>E.cen-.5){const L=eo(cl((t-E.cen+.5)/.5,0,1));ruler(120,330,120*L,2,t);tag('≈ 2 CM',180,368,16,GLD,INK,t,E.cen-.2,{})}
  if(t>E.pes-.2)TX('PESAN',180,420,22,'#fff',t,E.pes-.3,{w:340});
  if(t>E.gra-.2){TX('1,3 g',100,470,34,GLD,t,E.gra-.2,{sh:'rgba(232,176,74,.6)'});if(t<E.gra+.6)shock(100,470,t,E.gra,GLD,90,3,.5)}
  if(t>E.dec-.2){TX('0,7 g',260,470,34,IVO,t,E.dec-.2,{sh:'rgba(241,230,200,.6)'});if(t<E.dec+.6)shock(260,470,t,E.dec,IVO,90,3,.5)}}
// ---------- S3: la mayoría ----------
function s3(t,u){
  back(t,31,'rgba(127,216,240,.1)');
  TX('LA MAYORÍA DE FIGURAS',180,56,21,'#fff',t,E.may-.3,{w:340});TX('DE ESA ÉPOCA',180,90,21,CYN,t,E.may+.1,{w:340});
  const k=eo(cl((t-T[3]-.2)/.6,0,1));
  ctx.fillStyle='rgba(255,255,255,.1)';rr(40,230,280,26,13);ctx.fill();
  const w2=Math.max(6,28*k);ctx.fillStyle=GLD;rr(40,170,w2,26,13);ctx.fill();TX('2 CM',180,160,16,GLD,t,T[3]+.5,{w:200});
  if(t>E.tre-.2){const q=eo(cl((t-E.tre)/.9,0,1));ctx.fillStyle='#7d9bd8';rr(40+28*0,230,20+250*q,26,13);ctx.fill();TX('3 A 9 CM',180,305,28,'#bcd0ff',t,E.tre-.2,{w:340,sh:'rgba(120,160,255,.6)'});if(t>E.nue&&t<E.nue+.6)shock(300,243,t,E.nue,'#bcd0ff',90,3,.5)}
  if(t>E.tre-.2)TX('NUESTROS PÁJAROS',180,420,20,IVO,t,E.tre+.4,{w:340});if(t>E.tre+.6)TX('SON MUY PEQUEÑOS',180,456,22,'#fff',t,E.tre+.6,{w:340})}
// ---------- S4: las dos poses ----------
function s4(t,u){
  back(t,42);
  const a=eb((t-E.uno+.2)/.4);if(a>0&&t<E.otr-.2)ivbird(180,200,2.0*a,t,'nido',{glow:true,eggs:true});
  if(t>E.uno-.2)TX('UNO PARECE UN AVE',180,60,20,'#fff',t,E.uno-.3,{w:340,out:E.otr-.3});if(t>E.hue-.2)TX('CUIDANDO SUS HUEVOS',180,420,22,IVO,t,E.hue-.3,{w:340,out:E.otr-.3});
  if(t>E.otr-.2){ctx.save();ctx.globalAlpha=eo(cl((t-E.otr+.2)/.3,0,1))*0+1;ctx.restore()}
  if(t>E.otr-.3){const w=eo(cl((t-E.otr+.3)/.4,0,1));if(w<1){ctx.save();ctx.globalAlpha=1-w;ctx.restore()}}
  if(t>E.otr-.2){const q=eb((t-E.otr+.2)/.4);ivbird(180,260,1.9*q,t,'vuelo',{glow:true,broken:t>E.inc});
    TX('EL OTRO, INCOMPLETO',180,60,19,'#fff',t,E.otr-.3,{w:340});if(t>E.ala-.2)TX('ALAS EXTENDIDAS',180,420,24,CYN,t,E.ala-.2,{w:340,out:E.vol-.3})}
  if(t>E.vol-.3)TX('¿VOLANDO?',100,420,20,GLD,t,E.vol-.3,{});if(t>E.ate-.3)TX('¿ATERRIZANDO?',255,420,19,GLD,t,E.ate-.3,{});if(t>E.cor-.3)TX('¿CORTEJO?',180,462,24,PNK,t,E.cor-.3,{w:340})}
// ---------- S5: la especie ----------
function s5(t,u){
  back(t,53,'rgba(255,111,168,.08)');
  TX('QUIZÁ SEAN',180,60,22,'#fff',t,T[5]+.15,{w:340});
  const k=eb((t-E.lag+.3)/.4);if(k>0){tr(180,220,1.6*k,0,()=>{ctx.fillStyle='#b8a88a';ctx.strokeStyle='#7a6a4a';ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(0,10,44,30,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(36,-16,16,14,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#e0503a';ctx.beginPath();ctx.ellipse(36,-30,9,3,0,0,TAU);ctx.fill();ctx.fillStyle='#8a7a5a';ctx.beginPath();ctx.moveTo(48,-16);ctx.lineTo(60,-12);ctx.lineTo(48,-8);ctx.closePath();ctx.fill();circ(40,-18,2.4,'#222');ctx.fillStyle='#b8a88a';ctx.beginPath();ctx.moveTo(-40,14);ctx.lineTo(-70,6);ctx.lineTo(-62,28);ctx.closePath();ctx.fill();ctx.stroke()})}
  if(t>E.lag-.2)TX('LAGÓPODOS',180,380,30,GLD,t,E.lag-.2,{w:340,sh:'rgba(232,176,74,.6)'});
  if(t>E.uro-.2)TX('UN TIPO DE UROGALLO',180,420,20,'#fff',t,E.uro-.4,{w:340});
  if(t>E.ojo-.2){slam('OJO',180,480,34,RED2,t,E.ojo,{st:'#fff',sw:6,sh:'rgba(224,80,58,.7)'});if(t>E.int-.2)TX('ES UNA INTERPRETACIÓN',180,516,18,'#fff',t,E.int-.3,{w:340})}}
// ---------- S6: 1,5 m, misma capa ----------
function s6(t,u){
  back(t,64);
  TX('ESTABAN A',180,56,22,'#fff',t,T[6]+.15,{w:340});
  ctx.fillStyle='#4a3a2a';ctx.fillRect(0,300,360,160);ctx.fillStyle='#6a5338';ctx.fillRect(0,300,360,34);
  const a=eb((t-T[6]-.2)/.4),b=eb((t-E.met+.1)/.4);
  if(a>0)ivbird(80,285,.8*a,t,'nido',{});if(b>0)ivbird(280,285,.7*b,t,'vuelo',{});
  if(t>E.met-.2){const L=eo(cl((t-E.met+.2)/.6,0,1));line(80,235,lerp(80,280,L),235,GLD,4);line(80,225,80,245,GLD,3);line(lerp(80,280,L),225,lerp(80,280,L),245,GLD,3);TX('1,5 METROS',180,200,26,GLD,t,E.met-.2,{w:340,sh:'rgba(232,176,74,.6)'})}
  if(t>E.cap-.2){ctx.save();ctx.strokeStyle='rgba(232,217,168,.9)';ctx.setLineDash([8,6]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(10,318);ctx.lineTo(350,318);ctx.stroke();ctx.restore();TX('MISMA CAPA',180,420,28,'#fff',t,E.cap-.2,{w:340})}
  if(t>E.per-.3){TX('¿LOS HIZO LA MISMA PERSONA?',180,470,17,CYN,t,E.per-.4,{w:340,sh:'rgba(127,216,240,.5)'})}}
// ---------- S7: ¿qué significan? ----------
function s7(t,u){
  back(t,75,'rgba(127,216,240,.1)');
  TX('SU SIGNIFICADO',180,56,26,'#fff',t,E.sgf-.2,{w:340,out:E.des+1});
  const q=spring(t-T[7],12,5);ivbird(180,200,1.7*Math.min(1,q),t,'nido',{glow:true,eggs:true});
  if(t>E.des-.2){slam('SE DESCONOCE',180,360,36,PNK,t,E.des,{st:INK,sw:7,sh:'rgba(255,111,168,.7)'});shock(180,360,t,E.des,PNK,130,4,.6)}
  if(t>E.amu-.3)TX('¿AMULETOS PERSONALES?',180,430,20,IVO,t,E.amu-.3,{w:340});
  if(t>E.hip-.3){tag('SOLO UNA HIPÓTESIS',180,480,15,GLD,INK,t,E.hip-.3,{})}}
// ---------- S8: museo ----------
function s8(t,u){
  back(t,86,'rgba(232,176,74,.12)');
  TX('HOY, EN UN MUSEO',180,56,22,'#fff',t,E.hoy-.2,{w:340});
  const k=eb((t-E.mus+.2)/.4);if(k>0){vitrina(180,190,1.9*k,t);ivbird(180,185,.9*k,t,'nido',{})}
  if(t>E.bla-.2)TX('BLAUBEUREN',180,330,28,GLD,t,E.bla-.2,{w:340,sh:'rgba(232,176,74,.6)'});
  if(t>E.abr-.4)TX('HASTA EL 4 DE ABRIL',180,400,20,'#fff',t,E.abr-.4,{w:340});
  if(t>E.v27-.3){const q=eb((t-E.v27+.3)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#2a2f50';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=IVO;ctx.lineWidth=2.6;ctx.stroke();txt('ABRIL',0,-18,26,'#fff',{wt:'900'});txt('2027',0,18,34,GLD,{wt:'900'})});if(t<E.v27+.5)shock(180,235,t,E.v27,IVO,130,4,.6)}}
// ---------- S9: cierre ----------
function s9(t,u){
  back(t,97,'rgba(241,230,200,.14)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[9],12,5)*s,0,()=>{glow(0,0,110,'rgba(241,230,200,.4)');ivbird(0,10,2.0,t,'nido',{eggs:true})});
  TX('¿QUÉ TE DICEN',180,376,24,'#fff',t,T[9]+.3,{w:330,out:E.com});TX('A TI?',180,412,28,IVO,t,E.qd-.3,{w:330,out:E.com});
  btn(180,470,22,'COMENTA',t,E.com);if(t>E.com&&t<E.com+.5)shock(180,470,t,E.com,IVO,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9],TRS,{cap:{acc:IVO}});
