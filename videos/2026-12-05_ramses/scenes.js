// ===== Reserva 14 · Ramsés II en el Delta — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(224,176,74,.35)');ctx.fillStyle=GD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: el aldeano y el bloque ----------
function s0(t,u){
  back(t,3);
  ctx.fillStyle='#8c7040';ctx.beginPath();ctx.moveTo(0,640);for(let x=0;x<=360;x+=12)ctx.lineTo(x,470-18*Math.sin(x/60)-8*Math.sin(x/17));ctx.lineTo(360,640);ctx.closePath();ctx.fill();
  const k=eb((t-E.blo+.3)/.5);if(k>0)tr(230,430,k,0,()=>{ctx.fillStyle='#8a8a8a';ctx.strokeStyle='#cfcfcf';ctx.lineWidth=2.4;rr(-70,-60,140,90,6);ctx.fill();ctx.stroke();glyphs(0,-14,110,64,1,'#e8e8e8');});
  const a=eb((t-.3)/.5);tr(90,450,a,0,()=>{person(0,0,130,'#e8cfa0');const sw=t>E.ald?Math.sin(t*5)*.15:0;ctx.save();ctx.rotate(-.6+sw);line(0,-70,40,-95,'#e8cfa0',7);ctx.restore()});
  TX('UN ALDEANO AVISÓ',180,70,26,'#fff',t,E.ald-.3,{w:340,out:E.blo-.45,hl:[1],hc:GD});
  if(t>E.blo-.2)TX('DE UN BLOQUE DE GRANITO',180,70,22,GD,t,E.blo-.2,{w:340});
  if(t>E.ins-.2)tag('CON INSCRIPCIONES',180,110,14,TQ,INK,t,E.ins-.2,{})}
// ---------- S1: mapa ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,31,28,9],[3.2,31,30.5,24,eio]]);
  mapaTextura(TEX,c,{dim:.3,sat:1.1});
  mapaPaises(c,['Egypt'],{fill:'rgba(224,176,74,.2)',borde:'rgba(224,176,74,.9)',lw:2});
  if(t>E.gha-.3){const [px,py]=mapaPunto(c,31.0,30.8);circ(px,py,6+2*Math.sin(t*6),RD,'#fff',2);shock(px,py,t,E.gha,RD,90,3,.6);TX('PROVINCIA DE GHARBIA',180,70,22,'#fff',t,E.gha-.3,{w:340})}
  if(t>E.del-.3)TX('DELTA DEL NILO',180,470,28,TQ,t,E.del-.3,{w:340,sh:'rgba(47,181,176,.6)'});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(224,176,74,.8)');circ(180,320,70*ou,GD)}}
// ---------- S2: excavación ----------
function s2(t,u){
  back(t,12);
  // arena y foso
  ctx.fillStyle='#8c7040';ctx.fillRect(0,300,360,340);ctx.fillStyle='#2b2010';ctx.beginPath();ctx.moveTo(40,300);ctx.lineTo(320,300);ctx.lineTo(290,470);ctx.lineTo(70,470);ctx.closePath();ctx.fill();
  const rise=eo(cl((t-E.dos+.3)/1.4,0,1));
  if(t>E.dos-.3){ctx.save();ctx.beginPath();ctx.rect(0,0,360,470);ctx.clip();pharaoh(110,470-rise*140,.9,t,{crown:true});pharaoh(250,470-rise*110,.9,t,{dmg:true});ctx.restore()}
  const dg=t>E.exc-.3?Math.sin(t*9)*3:0;if(t>E.arq-.3)tr(180,250,1,0,()=>{line(-6,0,-6+dg,-40,'#e8cfa0',6);circ(-6,-50,9,'#e8cfa0')});
  TX('LOS ARQUEÓLOGOS',180,66,24,'#fff',t,E.arq-.3,{w:340,out:E.dos-.3});TX('EXCAVARON',180,100,28,GD,t,E.exc-.3,{w:340,out:E.dos-.3});
  if(t>E.dos-.3){slam('DOS ESTATUAS',180,66,34,GD,t,E.dos-.2,{st:INK,sw:7,sh:'rgba(224,176,74,.7)'});if(t>E.col-.2)TX('COLOSALES',180,110,24,TQ,t,E.col-.2,{w:340,sh:'rgba(47,181,176,.6)'})}}
// ---------- S3: tamaños ----------
function s3(t,u){
  back(t,21);
  const P=90,base=440; // 90 px = 1 m
  line(30,base,330,base,'rgba(255,255,255,.5)',2);
  TX('ALTURA DE UNA PERSONA',180,66,14,'#fff',t,T[3]+.1,{w:340,out:E.cab-.3});
  const pk=eb((t-T[3]-.1)/.4);if(pk>0){tr(50,base,pk,0,()=>person(0,0,1.7*P,'#fff'))}
  if(t>E.cab-.3){const k=eo(cl((t-E.cab+.3)/.8,0,1));ctx.fillStyle=GD;rr(140,base-1.5*P*k,50,1.5*P*k,6);ctx.fill();TX('CASI 1,5 M',165,base+30,16,GD,t,E.met-.3,{w:140});TX('UNA CABEZA',180,66,26,'#fff',t,E.cab-.3,{w:340,out:E.otra-.3})}
  if(t>E.otra-.3){const k=eo(cl((t-E.otra+.3)/.9,0,1));ctx.fillStyle=TQ;rr(250,base-2.4*P*k,50,2.4*P*k,6);ctx.fill();TX('LA OTRA PIEZA',180,66,26,'#fff',t,E.otra-.3,{w:340});if(t>E.dos2-.3)TX('CASI 2,4 M',275,base+30,16,TQ,t,E.dos2-.3,{w:140})}
  TX('1,7 M',50,base+30,14,'#fff',t,T[3]+.5,{w:80})}
// ---------- S4: la primera ----------
function s4(t,u){
  back(t,30);
  pharaoh(180,300,2.0*Math.min(1,spring(t-T[4],10,5)),t,{crown:true});
  TX('LA PRIMERA LLEVA',180,66,22,'#fff',t,T[4]+.2,{w:340,out:E.dob+1.2});
  if(t>E.dob-.2){TX('LA DOBLE CORONA',180,66,26,GD,t,E.dob-.2,{w:340,out:E.pil-.3,sh:'rgba(224,176,74,.6)'});if(t<E.dob+.8)shock(180,130,t,E.dob,GD,90,3,.6)}
  if(t>E.pil-.3){ctx.save();ctx.globalAlpha=eo(cl((t-E.pil+.3)/.4,0,1));ctx.fillStyle='rgba(27,20,9,.9)';rr(0,60,360,500,0);ctx.fill();ctx.restore();glyphs(180,300,150,250,3,GD);TX('PILAR DE LA ESPALDA',180,66,22,'#fff',t,E.pil-.3,{w:340})}
  if(t>E.ins2-.2)tag('INSCRIPCIÓN',180,470,16,TQ,INK,t,E.ins2-.2,{});
  if(t>E.tit-.2)TX('UN TÍTULO REAL DE RAMSÉS II',180,505,18,GD,t,E.tit-.2,{w:340})}
// ---------- S5: la segunda ----------
function s5(t,u){
  back(t,41);
  TX('LA SEGUNDA',180,66,28,'#fff',t,E.seg-.3,{w:340});
  ctx.save();ctx.beginPath();ctx.rect(0,100,360,300);ctx.clip();pharaoh(180,300,1.7,t,{dmg:true});ctx.restore();
  // piernas y base que faltan (punteado)
  if(t>E.pie-.3){ctx.save();ctx.setLineDash([6,6]);ctx.lineDashOffset=-t*14;ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2.4;rr(120,400,120,90,6);ctx.stroke();ctx.restore();TX('SIN PIERNAS',180,440,20,RD,t,E.pie-.3,{w:340,out:E.bas+.5});if(t>E.bas-.2)TX('NI BASE',180,470,20,RD,t,E.bas-.2,{w:340})}
  if(t>E.toc-.2)tag('TOCADO DAÑADO',180,420,14,GD,INK,t,E.toc-.2,{});
  if(t>E.cree-.2)TX('SE CREE QUE TAMBIÉN LO REPRESENTA',180,500,15,'#fff',t,E.cree-.2,{w:350,out:E.con-.3});
  if(t>E.con-.3){slam('NO CONFIRMADO',180,500,28,RD,t,E.con,{st:INK,sw:7,sh:'rgba(224,74,74,.7)'});}}
// ---------- S6: reinado ----------
function s6(t,u){
  back(t,52);
  TX('RAMSÉS II GOBERNÓ',180,66,24,'#fff',t,E.ram2-.3,{w:340});
  const X0=40,X1=320,Y=300;line(X0,Y,X1,Y,'rgba(255,255,255,.5)',3);
  if(t>E.set-.3){const k=eo(cl((t-E.set+.3)/.5,0,1));tr(X0+30,Y,k,0,()=>{glow(0,0,26,'rgba(224,176,74,.8)');circ(0,0,10,GD,'#fff',2)});TX('1279',X0+30,Y-44,26,GD,t,E.set-.3,{w:120});}
  if(t>E.tre-.3){const k=eo(cl((t-E.tre+.3)/.6,0,1));line(X0+30,Y,lerp(X0+30,X1-30,k),Y,GD,5);tr(X1-30,Y,k,0,()=>{glow(0,0,26,'rgba(224,176,74,.8)');circ(0,0,10,GD,'#fff',2)});TX('1213',X1-30,Y-44,26,GD,t,E.tre-.3,{w:120})}
  if(t>E.cri-.3)tag('ANTES DE CRISTO',180,400,16,TQ,INK,t,E.cri-.3,{});
  if(t>E.cri)TX('≈ 66 AÑOS DE REINADO',180,460,22,'#fff',t,E.cri,{w:340})}
// ---------- S7: seguirán investigando ----------
function s7(t,u){
  back(t,63);
  TX('LAS AUTORIDADES',180,66,24,'#fff',t,E.aut-.3,{w:340});if(t>E.inv-.3)TX('SEGUIRÁN INVESTIGANDO',180,100,22,GD,t,E.inv-.3,{w:340,sh:'rgba(224,176,74,.6)'});
  for(let r=0;r<3;r++)for(let c2=0;c2<4;c2++){const x=60+c2*80,y=210+r*70,k=eb((t-(E.aut+.4+(r*4+c2)*.07))/.3);if(k>0)tr(x,y,k,0,()=>{ctx.fillStyle='#8c7040';rr(-30,-24,60,48,6);ctx.fill();ctx.strokeStyle=GD;ctx.lineWidth=1.6;ctx.stroke();if((r*4+c2)%5==1)txt('?',0,9,24,GD,{wt:'900'})})}
  if(t>E.inv){tr(180+Math.sin(t*1.4)*60,300+Math.cos(t*1.1)*50,1,0,()=>{circ(0,0,26,'rgba(224,176,74,.12)',GD,4);line(18,18,44,44,GD,7)})}
  if(t>E.hab-.2){const q=eb((t-E.hab+.2)/.35);tr(180,235,q*0+q,0,()=>{});}
  if(t>E.hab-.3){const q=eb((t-E.hab+.3)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#0f4a47';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=TQ;ctx.lineWidth=2.6;ctx.stroke();txt('PUEDE HABER',0,-18,26,'#fff',{wt:'900'});txt('MÁS',0,18,30,GD,{wt:'900'})})}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,74);
  pharaoh(80,170,.7,t,{crown:true});pharaoh(285,175,.7,t,{dmg:true});
  const s=1+.05*Math.sin(t*3);tr(180,250,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,110,'rgba(224,176,74,.4)');txt('?',0,14,130,GD,{wt:'900',st:INK,sw:10,sh:'rgba(224,176,74,.8)'})});
  TX('¿QUÉ CREES QUE HAY',180,396,22,'#fff',t,T[8]+.3,{w:340,out:E.com2});TX('ENTERRADO AHÍ?',180,430,26,GD,t,E.ent-.4,{w:340,out:E.com2});
  btn(180,480,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,480,t,E.com2,GD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,TQ,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:GD}});
