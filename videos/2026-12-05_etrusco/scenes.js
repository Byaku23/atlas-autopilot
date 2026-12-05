// ===== Reserva 12 · Tintero etrusco — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,176,74,.35)');ctx.fillStyle=GL;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: el gallo ----------
function s0(t,u){
  back(t,3);
  rooster(180,290,2.2*Math.min(1,spring(t-.1,10,5)),t,{});
  if(t>E.gal-.2)TX('ESTE GALLO DE BARRO',180,70,24,'#fff',t,E.gal-.2,{w:340,out:E.tin-.2});
  if(t>E.tin-.2){slam('ES UN TINTERO',180,76,32,GL,t,E.tin,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'});shock(180,300,t,E.tin,GL,150,4,.7)}
  if(t>E.dos-.2){const n=countV(0,2600,t,E.dos,E.a26-E.dos+.2);TX(fmtN(Math.round(n))+' AÑOS',180,470,36,GL,t,E.dos-.2,{sh:'rgba(232,176,74,.7)'})}}
// ---------- S1: Italia y la fecha ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,12.5,43,10.5],[3.5,12.5,42.5,14,eio]]);
  mapaTextura(TEX,c,{dim:.34,sat:1.1});
  mapaPaises(c,['Italy'],{fill:'rgba(232,176,74,.22)',borde:'rgba(232,176,74,.95)',lw:2});
  if(t>E.cen-.2){const [px,py]=mapaPunto(c,12.3,42.8);circ(px,py,6+2*Math.sin(t*6),TC,'#fff',2);shock(px,py,t,E.cen,TC,90,3,.6);TX('CENTRO DE ITALIA',180,70,24,'#fff',t,E.cen-.2,{w:340,sh:'rgba(232,176,74,.5)'})}
  if(t>E.s650-.3){TX('650 – 600',180,470,38,GL,t,E.s650-.3,{sh:'rgba(232,176,74,.7)'});if(t>E.cri-.3)TX('ANTES DE CRISTO',180,506,18,'#fff',t,E.cri-.3,{w:330})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(232,176,74,.8)');circ(180,320,70*ou,GL)}}
// ---------- S2: bucchero y tapón ----------
function s2(t,u){
  back(t,12);
  TX('BUCCHERO',180,64,34,GL,t,T[2]+.1,{w:340,sh:'rgba(232,176,74,.6)'});if(t>E.buc)tag('CERÁMICA NEGRA',180,104,13,GL,INK,t,E.buc+.4,{});
  if(t>E.poc-.2){tr(180,260,1,0,()=>{ctx.fillStyle='#3a2a1a';ctx.strokeStyle=GL;ctx.lineWidth=2.4;rr(-110,-70,220,140,14);ctx.fill();ctx.stroke();glow(0,40,70,'rgba(255,140,40,.55)');ctx.fillStyle='#ff9a3a';ctx.beginPath();ctx.moveTo(-14,60);ctx.quadraticCurveTo(-20,30+Math.sin(t*9)*4,0,18);ctx.quadraticCurveTo(20,30,14,60);ctx.closePath();ctx.fill();txt('HORNO',0,-40,18,GL,{wt:'900'})});TX('POCO OXÍGENO',180,370,26,'#fff',t,E.poc-.2,{w:340,hl:[1],hc:TQ,out:E.cab-.3});
    if(t>E.oxi-.1){for(let i=0;i<3;i++){const ph=(t*.5+i/3)%1;ctx.save();ctx.globalAlpha=(1-ph)*.7;circ(120+i*60,330-ph*40,8,null,TQ,2);ctx.restore()}}}
  if(t>E.cab-.3){ctx.save();ctx.globalAlpha=eo(cl((t-E.cab+.3)/.3,0,1));ctx.fillStyle=BK;ctx.fillRect(0,100,360,420);back(t,12);ctx.restore();rooster(180,300,2.0,t,{lift:Math.max(0,Math.sin(Math.min(1,(t-E.tap+.4)/1.4)*Math.PI))*38*(t>E.tap-.4?1:0)});
    TX('LA CABEZA SERVÍA',180,70,22,'#fff',t,E.cab-.3,{w:340});TX('DE TAPÓN',180,104,28,GL,t,E.tap-.3,{w:340,sh:'rgba(232,176,74,.6)'});if(t>E.tap&&t<E.tap+.6)shock(200,270,t,E.tap,GL,100,3,.5)}}
// ---------- S3: el alfabeto ----------
function s3(t,u){
  back(t,21);
  TX('LAS 26 LETRAS',180,64,30,'#fff',t,E.vei-.4,{w:340,hl:[1],hc:GL});if(t>E.alf-.2)TX('DEL ALFABETO ETRUSCO',180,100,17,GL,t,E.alf-.2,{w:340});
  const nn=Math.min(26,Math.floor(countV(0,27,t,E.vei,E.ord-E.vei)));
  for(let i=0;i<nn;i++){const x=45+(i%6)*54,y=170+Math.floor(i/6)*54;const k=eb((t-(E.vei+i*(E.ord-E.vei)/27))/.3);if(k>0)tr(x,y,k,0,()=>glyph(0,0,44,i+3))}
  if(t>E.ord-.2)TX('EN ORDEN',180,450,26,'#fff',t,E.ord-.2,{w:340});
  if(t>E.cua-.2){TX('COMO UN CUADERNO',180,486,20,GL,t,E.cua-.2,{w:340});if(t>E.esc-.1)tag('PARA APRENDER A ESCRIBIR',180,518,12,TC,'#fff',t,E.esc-.1,{})}}
// ---------- S4: el error ----------
function s4(t,u){
  back(t,30);
  TX('UN ERROR',180,64,34,RD,t,E.err-.3,{w:340,sh:'rgba(224,74,74,.6)'});
  const lt=['P','Q','R','S','Ś','T','U','X'],base=['Q','R','S','T','U','V','X','S'];
  // fila final del abecedario
  const row=['…','R','S','T','U','V','X','S'];
  row.forEach((ch,i)=>{const x=36+i*41,k=eb((t-(T[4]+.1+i*.08))/.3);if(k>0){const last=i==7,bad=last&&t>E.rep-.2;tr(x,230,k,0,()=>lbox(0,0,36,ch,bad&&t<E.deb?RD:(last&&t>=E.deb?TQ:GL)))}});
  if(t>E.rep-.2){TX('REPITE LA S',180,320,26,'#fff',t,E.rep-.2,{w:340,out:E.deb-.2});if(t<E.deb)shock(36+7*41,230,t,E.rep,RD,60,3,.5)}
  if(t>E.deb-.2){const q=eb((t-E.deb+.2)/.4);tr(36+7*41,150,q,0,()=>lbox(0,0,36,'X',TQ));line(36+7*41,172,36+7*41,205,TQ,3);TX('DEBÍA IR UNA X',180,320,26,TQ,t,E.deb-.2,{w:340,sh:'rgba(79,209,197,.6)'})}
  rooster(180,430,.8,t,{letras:26})}
// ---------- S5: griego → etrusco, inscripciones ----------
function s5(t,u){
  back(t,41);
  if(t<E.diez-.3){TX('TOMADO DE UNA',180,64,22,'#fff',t,T[5]+.2,{w:340});TX('VERSIÓN GRIEGA',180,98,28,GL,t,E.gri-.4,{w:340,sh:'rgba(232,176,74,.6)'});
    ['Α','Β','Γ','Δ'].forEach((ch,i)=>{const k=eb((t-(E.gri-.2+i*.1))/.3);if(k>0)tr(60+i*80,240,k,0,()=>lbox(0,0,52,ch,TQ))});
    const q=eo(cl((t-E.gri-.4)/.6,0,1));if(q>0){line(100,290,100,290+80*q,GL,3);line(260,290,260,290+80*q,GL,3);ctx.save();ctx.globalAlpha=q;[0,1,2,3].forEach(i=>glyph(60+i*80,420,50,i+5));ctx.restore()}
    if(t>E.pro-.2)tag('PODEMOS PRONUNCIARLAS',180,490,13,TQ,INK,t,E.pro-.2,{})}
  if(t>E.diez-.3){const n=countV(0,10000,t,E.diez,E.ins-E.diez+.7);TX('+'+fmtN(Math.round(n)),180,90,40,GL,t,E.diez-.3,{sh:'rgba(232,176,74,.7)'});TX('INSCRIPCIONES',180,128,22,'#fff',t,E.ins-.2,{w:340});
    for(let i=0;i<24;i++){const x=40+(i%6)*55,y=190+Math.floor(i/6)*60,k=eb((t-(E.diez+i*.03))/.3);if(k>0)tr(x,y,k,0,()=>{ctx.fillStyle='rgba(245,236,208,.9)';rr(-18,-12,36,24,3);ctx.fill();line(-12,-4,12,-4,'#5a4a3a',1.6);line(-12,3,6,3,'#5a4a3a',1.6)})}
    if(t>E.cor-.2)slam('PERO CORTAS',180,470,34,RD,t,E.cor,{st:INK,sw:7,sh:'rgba(224,74,74,.7)'})}}
// ---------- S6: entendido en parte ----------
function s6(t,u){
  back(t,52);
  TX('EL IDIOMA SIGUE',180,64,24,'#fff',t,T[6]+.2,{w:340,out:E.v2-.3});TX('ENTENDIÉNDOSE SOLO',180,98,22,GL,t,T[6]+.8,{w:340,out:E.v2-.3});if(t>E.par-.2)TX('EN PARTE',180,132,30,TC,t,E.par-.3,{w:340,out:E.v2-.3,sh:'rgba(200,85,61,.6)'});
  if(t<E.v2-.2){const q=eo(cl((t-T[6]-1)/1.5,0,1));ctx.fillStyle='rgba(255,255,255,.15)';rr(40,250,280,26,13);ctx.fill();ctx.fillStyle=GL;rr(40,250,Math.max(26,280*.4*q),26,13);ctx.fill();txt('?',255,271,22,'#fff',{wt:'900'})}
  if(t>E.v2-.3){rooster(180,290,1.5,t,{letras:26});TX('UN ERROR DE HACE',180,70,22,'#fff',t,E.v2-.3,{w:340});TX('26 SIGLOS',180,104,32,GL,t,E.v2-.1,{w:340,sh:'rgba(232,176,74,.6)'});
    if(t>E.apr-.3)TX('QUIZÁ DE UN APRENDIZ',180,440,22,TQ,t,E.apr-.3,{w:340})}
  if(t>E.mus-.2){const q=eb((t-E.mus+.2)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#5a2418';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=TC;ctx.lineWidth=2.6;ctx.stroke();txt('MUSEO DE',0,-18,26,'#fff',{wt:'900'});txt('NUEVA YORK',0,16,26,GL,{wt:'900'})})}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,74);
  glyph(70,150,44,3);glyph(290,170,44,7);glyph(60,330,40,11);glyph(300,350,40,13);
  const s=1+.05*Math.sin(t*3);tr(180,230,spring(t-T[7],12,5)*s,0,()=>{glow(0,0,110,'rgba(232,176,74,.4)');txt('?',0,14,140,GL,{wt:'900',st:INK,sw:10,sh:'rgba(232,176,74,.8)'})});
  TX('¿QUÉ IDIOMA ANTIGUO',180,376,22,'#fff',t,T[7]+.3,{w:340,out:E.com2});TX('TE GUSTARÍA DESCIFRAR?',180,410,22,GL,t,E.des-.7,{w:340,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,GL,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,TC,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GL}});
