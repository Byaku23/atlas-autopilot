// ===== Reserva 19 · Cleopatra — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,176,74,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: la leyenda ----------
function s0(t,u){
  back(t,3);
  const q=spring(t-.2,12,5);snake(180,330,2.4*Math.min(1,q),t,Math.min(1,.4+t*.4));
  if(t>E.cle-.2){slam('CLEOPATRA',180,80,44,GLD,t,E.cle,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});shock(180,80,t,E.cle,GLD,140,4,.7)}
  if(t>E.ser-.3)TX('MURIÓ POR UNA SERPIENTE',180,420,21,'#fff',t,E.ser-.3,{w:340,hl:[3],hc:GRN});
  if(t>E.fue-.3)TX('LAS FUENTES ANTIGUAS',180,462,20,'#fff',t,E.fue-.3,{w:340});
  if(t>E.acu-.3)TX('NO COINCIDEN',180,502,28,RED,t,E.acu-.3,{w:340,sh:'rgba(200,57,43,.6)'})}
// ---------- S1: cuándo y dónde ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,31,27,8],[2.8,29.9,31.2,22,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Egypt'],{fill:'rgba(232,176,74,.2)',borde:'rgba(232,176,74,.95)',lw:2});
  const [ax,ay]=mapaPunto(c,29.9,31.2);
  if(t>E.ago-.2)TX('AGOSTO',180,60,32,GLD,t,E.ago-.2,{w:340,sh:'rgba(232,176,74,.7)'});
  if(t>E.tre-.2){slam('30 a.C.',180,115,46,'#fff',t,E.tre,{st:INK,sw:8,sh:'rgba(232,176,74,.7)'});shock(180,115,t,E.tre,GLD,130,4,.6)}
  if(t>E.ale-.2){circ(ax,ay,7+2*Math.sin(t*6),RED,'#fff',2);shock(ax,ay,t,E.ale,RED,90,3,.6);TX('ALEJANDRÍA',180,420,26,'#fff',t,E.ale-.2,{w:340,sh:'rgba(200,57,43,.6)'})}
  if(t>E.t39-.2){TX('39 AÑOS',180,468,34,GLD,t,E.t39-.2,{w:340,sh:'rgba(232,176,74,.7)'});if(t>E.nue&&t<E.nue+.6)shock(180,468,t,E.nue,GLD,110,3,.5)}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: Estrabón ----------
function s2(t,u){
  back(t,12);
  TX('ESTRABÓN',180,56,28,'#fff',t,E.est-.3,{w:340,sh:'rgba(232,176,74,.5)'});
  const k=eb((t-E.est+.3)/.4);if(k>0)scroll(180,170,1.2*k);
  TX('EL RELATO MÁS ANTIGUO',180,260,17,CYN,t,E.est-.1,{w:340});
  if(t>E.asp-.2){const q=eb((t-E.asp+.2)/.4);snake(95,430,1.3*q,t,Math.min(1,.5+(t-E.asp)));TX('ÁSPID',95,470,22,GRN,t,E.asp-.2,{w:150})}
  if(t>E.asp+.4)TX('O',180,400,26,'#fff',t,E.asp+.4,{});
  if(t>E.ung-.2){const q=eb((t-E.ung+.2)/.4);jar(265,420,1.5*q,t);TX('UNGÜENTO',265,470,19,GLD,t,E.ung-.2,{w:160});shock(265,420,t,E.ung,GLD,70,3,.5)}}
// ---------- S3: Plutarco ----------
function s3(t,u){
  back(t,21,'rgba(232,176,74,.12)');
  TX('PLUTARCO',180,56,28,'#fff',t,T[3]+.1,{w:340,sh:'rgba(232,176,74,.5)'});
  if(t<E.otr-.2){const k=eb((t-E.ces+.3)/.4);if(k>0){snake(180,240,1.6*k,t,cl((t-E.ces)*.8,0,1));basket(180,250,2.1*k,t)}
    if(t>E.fam-.4)TX('LA VERSIÓN FAMOSA',180,420,22,GLD,t,E.fam-.4,{w:340,out:E.otr-.3});
    if(t>E.hig-.2)TX('CESTA DE HIGOS',180,462,24,'#fff',t,E.ces-.2,{w:340,out:E.otr-.3})}
  if(t>E.otr-.2){TX('OTRA VERSIÓN',180,410,22,PNK,t,E.otr-.3,{w:340,sh:'rgba(255,111,168,.6)'});
    if(t>E.hue-.2)TX('OBJETO HUECO',180,448,24,'#fff',t,E.hue-.2,{w:340});
    const k=eb((t-E.hor+.3)/.4);if(k>0)hairpin(180,220,1.6*k,t,.25);
    if(t>E.hor-.2)tag('¿UNA HORQUILLA?',180,490,14,GLD,INK,t,E.hor-.2,{});
    if(t>E.vnn-.2){TX('VENENO EN LA PIEL',180,100,20,RED,t,E.vnn-.3,{w:340});shock(180,220,t,E.vnn,RED,110,3,.6)}}}
// ---------- S4: Dion Casio ----------
function s4(t,u){
  back(t,31);
  TX('DION CASIO',180,56,28,'#fff',t,T[4]+.1,{w:340,sh:'rgba(232,176,74,.5)'});
  const k=eb((t-T[4]-.3)/.4);arm(170,230,1.25*Math.min(1,k),t,Math.max(0,t-E.pin+.1));
  if(t>E.pin-.2){shock(170,225,t,E.pin,RED,70,3,.6);TX('PEQUEÑOS PINCHAZOS',180,380,22,RED,t,E.pin-.3,{w:340,sh:'rgba(200,57,43,.6)'})}
  if(t>E.bra-.2)TX('EN EL BRAZO',180,420,24,'#fff',t,E.bra-.2,{w:340});
  if(t>E.agu-.3){slam('¿UNA AGUJA?',180,490,32,GLD,t,E.agu,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'});hairpin(285,330,.8,t,.8)}}
// ---------- S5: Suetonio ----------
function s5(t,u){
  back(t,42,'rgba(255,111,168,.1)');
  TX('SUETONIO',180,56,28,'#fff',t,T[5]+.1,{w:340,sh:'rgba(232,176,74,.5)'});
  const k=eb((t-T[5]-.2)/.4);if(k>0){scroll(95,200,.9*k);snake(265,260,1.4*k,t,1)}
  if(t>E.asp3-.3)TX('CONTÓ LO DEL ÁSPID',180,400,22,'#fff',t,E.asp3-.3,{w:340});
  if(t>E.dud-.2){slam('PERO DUDABA',180,460,36,PNK,t,E.dud,{st:INK,sw:7,sh:'rgba(255,111,168,.7)'});shock(180,460,t,E.dud,PNK,130,4,.6);
    tr(265,160,eb((t-E.dud)/.3),0,()=>{txt('?',0,30,100,PNK,{wt:'900',st:INK,sw:8})})}}
// ---------- S6: no cabe ----------
function s6(t,u){
  back(t,53,'rgba(200,57,43,.1)');
  if(t>E.inv-.3)TX('UNA SERPIENTE GRANDE',180,56,22,'#fff',t,E.inv-.3,{w:340,out:E.cab-.2});
  const k=eb((t-T[6]-.1)/.4);if(k>0){snake(180,300,2.6*k,t,1);basket(180,290,2.1*k,t)}
  if(t>E.gra)shock(180,150,t,E.gra,GRN,100,3,.6);
  if(t>E.cab-.2){TX('NO CABE EN LA CESTA',180,430,24,RED,t,E.cab-.2,{w:340,sh:'rgba(200,57,43,.6)'});const q=eb((t-E.cab)/.3);tr(180,250,q,0,()=>{line(-50,-50,50,50,RED,10);line(50,-50,-50,50,RED,10)});if(t<E.cab+.6)shock(180,250,t,E.cab,RED,120,4,.6)}}
// ---------- S7: suicidio ----------
function s7(t,u){
  back(t,64,'rgba(47,208,192,.14)');
  TX('CASI TODAS LAS FUENTES',180,56,20,'#fff',t,T[7]+.1,{w:340,out:E.sui+.8});
  const k=eb((t-T[7]-.2)/.4);if(k>0)crown(180,170,2.2*k);
  if(t>E.sui-.2){slam('SUICIDIO',180,300,44,GLD,t,E.sui,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});shock(180,300,t,E.sui,GLD,140,4,.7)}
  if(t>E.cmo-.2)slam('¿CÓMO?',180,400,40,PNK,t,E.cmo,{st:INK,sw:8,sh:'rgba(255,111,168,.7)'});
  if(t>E.sab-.3)TX('SIGUE SIN SABERSE',180,470,24,'#fff',t,E.sab-.3,{w:340})}
// ---------- S8: la tumba ----------
function s8(t,u){
  back(t,75,'rgba(232,176,74,.14)');
  TX('OCTAVIO LA ENTERRÓ',180,56,22,'#fff',t,E.oct-.2,{w:340,out:E.tum-.2});
  const a=eb((t-E.oct-.3)/.4),b=eb((t-E.ant+.1)/.4);
  if(a>0)sarc(105,230,1.5*a,t,'#2a8f86');if(b>0)sarc(255,230,1.5*b,t,'#b8862a');
  if(t>E.oct)TX('CLEOPATRA',105,350,14,GLD,t,E.oct+.2,{w:150});
  if(t>E.ant-.2){TX('JUNTO A MARCO ANTONIO',180,100,19,CYN,t,E.ant-.3,{w:340,out:E.tum-.2});TX('MARCO ANTONIO',255,350,14,GLD,t,E.ant,{w:150})}
  if(t>E.tum-.2)slam('SU TUMBA',180,440,34,'#fff',t,E.tum,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'});
  if(t>E.con-.3){const q=eb((t-E.con+.3)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#0f3a40';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=CYN;ctx.lineWidth=2.6;ctx.stroke();txt('SIN',0,-18,26,'#fff',{wt:'900'});txt('CONFIRMAR',0,16,26,GLD,{wt:'900'})});if(t<E.con+.4)shock(180,235,t,E.con,CYN,130,4,.6)}}
// ---------- S9: cierre ----------
function s9(t,u){
  back(t,86,'rgba(232,176,74,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[9],12,5)*s,0,()=>{glow(0,0,110,'rgba(232,176,74,.4)');txt('?',0,14,140,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(232,176,74,.8)'})});
  TX('¿TÚ QUÉ CREES',180,376,24,'#fff',t,T[9]+.3,{w:330,out:E.cmt});TX('QUE PASÓ?',180,412,26,GLD,t,E.tu-.3,{w:330,out:E.cmt});
  btn(180,470,22,'COMENTA',t,E.cmt);if(t>E.cmt&&t<E.cmt+.5)shock(180,470,t,E.cmt,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9],TRS,{cap:{acc:GLD}});
