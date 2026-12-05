// ===== Reserva 17 · Artemis II — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(143,196,255,.35)');ctx.fillStyle=BLU;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: vuelta a la Luna ----------
function s0(t,u){
  space(t,5);
  earth(70,500,34);moon(270,190,38);
  // trayectoria alrededor de la Luna
  const p=eo(cl((t-.1)/4.2,0,1));ctx.save();ctx.setLineDash([5,6]);ctx.strokeStyle='rgba(207,216,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(95,480);ctx.bezierCurveTo(200,420,300,330,330,200);ctx.bezierCurveTo(345,130,260,110,230,190);ctx.bezierCurveTo(210,250,150,330,100,470);ctx.stroke();ctx.restore();
  const a=p*TAU*.5,ox=lerp(100,330,Math.min(1,p*1.7)),oy=lerp(480,200,Math.min(1,p*1.7));
  orion(ox,oy,.9,-.6+p*1.4,t);
  slam('ABRIL 2026',180,80,40,BLU,t,E.abr,{st:INK,sw:7,sh:'rgba(95,168,255,.8)'});shock(180,80,t,E.abr,BLU,130,4,.7);
  if(t>E.cua-.2)TX('4 ASTRONAUTAS',180,400,26,'#fff',t,E.cua-.2,{w:330,hl:[0],hc:GLD});
  if(t>E.lun-.2)TX('VUELTA A LA LUNA',180,444,24,CYN,t,E.lun-.35,{w:340,sh:'rgba(95,243,255,.6)'})}
// ---------- S1: la tripulación ----------
function s1(t,u){
  space(t,14,'rgba(207,216,255,.1)');
  TX('LA TRIPULACIÓN',180,50,22,'#fff',t,T[1]+.1,{w:330,out:E.ori-.3});
  const cr=[['WISEMAN',95,130,E.wis,GLD],['GLOVER',265,130,E.glo,CYN],['KOCH',95,260,E.koc,PNK],['HANSEN',265,260,E.han,'#9be564']];
  cr.forEach(c=>{const k=eb((t-c[3]+.1)/.4);if(k>0){helmet(c[1],c[2],.85*k,t,c[4]);tag(c[0],c[1],c[2]+58,13,c[4],INK,t,c[3],{});if(t<c[3]+.6)shock(c[1],c[2],t,c[3],c[4],70,3,.5)}});
  if(t>E.ori-.2){const q=spring(t-E.ori+.2,12,5);orion(180,405,1.7*Math.min(1,q),0,t);TX('NAVE ORION',180,478,22,'#fff',t,E.ori-.1,{w:330});}
  if(t>E.int-.2){slam('INTEGRITY',180,515,30,BLU,t,E.int,{st:INK,sw:6,sh:'rgba(95,168,255,.7)'})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: fechas ----------
function s2(t,u){
  space(t,22,'rgba(95,168,255,.2)');
  TX('DESPEGUE',95,150,17,'#fff',t,E.des-.1,{w:150});TX('REGRESO',265,150,17,'#fff',t,E.reg-.1,{w:150});
  const k1=eb((t-E.uno+.2)/.35),k2=eb((t-E.die+.2)/.35);
  if(k1>0)tr(95,260,k1,0,()=>{ctx.fillStyle='#16275a';rr(-70,-70,140,140,16);ctx.fill();ctx.strokeStyle=BLU;ctx.lineWidth=2.6;ctx.stroke();ctx.fillStyle=BLU;rr(-70,-70,140,30,16);ctx.fill();txt('ABRIL',0,-54,16,INK,{wt:'900'});txt('1',0,18,84,'#fff',{wt:'900'})});
  if(k2>0)tr(265,260,k2,0,()=>{ctx.fillStyle='#16275a';rr(-70,-70,140,140,16);ctx.fill();ctx.strokeStyle=GLD;ctx.lineWidth=2.6;ctx.stroke();ctx.fillStyle=GLD;rr(-70,-70,140,30,16);ctx.fill();txt('ABRIL',0,-54,16,INK,{wt:'900'});txt('10',0,18,84,'#fff',{wt:'900'})});
  if(t>E.reg-.1){const L=eo(cl((t-E.reg+.1)/.5,0,1));line(168,260,lerp(168,192,L),260,'#fff',3);}
  if(t>E.uno)shock(95,260,t,E.uno,BLU,90,3,.5);if(t>E.die)shock(265,260,t,E.die,GLD,90,3,.5);
  if(t>E.reg){const q=eb((t-E.reg)/.4);orion(180,420,1.3*q,0,t)}}
// ---------- S3: récord de distancia ----------
function s3(t,u){
  space(t,31,'rgba(95,168,255,.14)');
  const n=countV(0,252756,t,E.dsc,E.mi3-E.dsc+.5);
  if(t>E.dsc-.2){TX(fmtN(Math.round(n)),180,56,32,GLD,t,E.dsc-.2,{sh:'rgba(255,138,61,.7)'});TX('MILLAS DE LA TIERRA',180,92,16,'#fff',t,E.mi3-.1,{w:330})}
  earth(180,470,26);moon(180,215,28);
  const L=eo(cl((t-E.dsc)/(E.mi3-E.dsc+.5),0,1));const oy=lerp(440,125,L);
  line(180,444,180,oy,'rgba(207,216,255,.5)',2);
  if(t>E.dsc-.2)orion(180,oy,.8,0,t);
  if(t>E.kil-.2){TX('≈ 407.000 KM',180,528,26,CYN,t,E.kil-.2,{w:330,sh:'rgba(95,243,255,.6)'});if(t<E.kil+.6)shock(180,528,t,E.kil,CYN,120,3,.5)}
  if(t>E.may-.2){tag('RÉCORD HUMANO',180,330,18,GLD,INK,t,E.may-.2,{})}
  if(t>E.hum-.2&&t<E.hum+.7)shock(180,125,t,E.hum,GLD,100,4,.6)}
// ---------- S4: la Luna de cerca ----------
function s4(t,u){
  space(t,40,'rgba(207,216,255,.12)');
  const zk=eo(cl((t-T[4])/1.2,0,1));const r=lerp(40,115,zk);moon(180,310,r);
  if(t>E.sei-.2)tag('6 DE ABRIL',180,60,18,BLU,INK,t,E.sei-.2,{out:E.c4-.3});
  if(t>E.sol-.2)TX('A SOLO',180,100,24,'#fff',t,E.sol-.3,{w:330,out:E.kil2+.6});
  const ang=-1.2+cl((t-T[4])/6,0,1)*1.8;const ox=180+Math.cos(ang)*(r+40),oy=310+Math.sin(ang)*(r+40);
  orion(ox,oy,.85,ang+1.57,t);
  if(t>E.c4-.1){const n=countV(0,4067,t,E.c4,E.mi4-E.c4+.4);TX(fmtN(Math.round(n))+' MILLAS',180,470,30,GLD,t,E.c4-.1,{w:340,sh:'rgba(255,200,60,.6)'});if(t<E.c4+.6)shock(180,470,t,E.c4,GLD,110,3,.5)}
  if(t>E.kil2-.2)TX('≈ 6.500 KM',180,512,24,CYN,t,E.kil2-.3,{w:330,sh:'rgba(95,243,255,.6)'})}
// ---------- S5: el viaje total y las fotos ----------
function s5(t,u){
  space(t,52,'rgba(95,168,255,.16)');
  const n=countV(0,695081,t,E.rec,E.mi5-E.rec+.4);
  if(t>E.tot-.2){TX('RECORRIERON',180,44,18,'#fff',t,E.tot-.2,{w:330});TX(fmtN(Math.round(n)),180,86,34,GLD,t,E.rec-.1,{sh:'rgba(255,138,61,.7)'});TX('MILLAS',180,118,18,'#fff',t,E.mi5-.2,{})}
  // trayectoria en ocho
  const p=cl((t-E.tot)/(E.mll-E.tot),0,1);const N=Math.floor(p*120);ctx.save();ctx.strokeStyle='rgba(143,196,255,.8)';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=N;i++){const a=i/120*TAU;const x=180+105*Math.sin(a),y=225+55*Math.sin(2*a);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
  earth(75,225,15);moon(285,225,13);
  {const a=p*TAU;orion(180+105*Math.sin(a),225+55*Math.sin(2*a),.55,0,t)}
  if(t>E.mll-.2){TX('> 1 MILLÓN DE KM',180,330,24,CYN,t,E.mll-.2,{w:340,sh:'rgba(95,243,255,.6)'});if(t<E.mll+.6)shock(180,330,t,E.mll,CYN,110,3,.5)}
  for(let i=0;i<8;i++){const k=eb((t-(E.tra+.1+i*.07))/.3);if(k>0)camS(52+i*36,400,k,t,i%2?GLD:CYN)}
  if(t>E.sie-.2){const m=countV(0,7000,t,E.sie,E.ima-E.sie+.3);TX('+'+fmtN(Math.round(m)),180,462,32,PNK,t,E.sie-.2,{sh:'rgba(255,79,163,.6)'});if(t>E.ima-.2)TX('IMÁGENES',180,500,22,'#fff',t,E.ima-.2,{})}}
// ---------- S6: primera vez en 50 años ----------
function s6(t,u){
  space(t,63,'rgba(95,168,255,.2)');
  if(t>T[6]+.1)TX('PRIMERA VEZ EN',180,70,22,'#fff',t,E.pri-.2,{w:340,out:E.all-.2});
  if(t>E.cin-.2){slam('50+',180,150,92,GLD,t,E.cin,{st:INK,sw:10,sh:'rgba(255,200,60,.8)'});shock(180,150,t,E.cin,GLD,150,4,.7)}
  if(t>E.ani-.2)TX('AÑOS',180,225,28,'#fff',t,E.ani-.2,{out:E.all-.2});
  const p=eo(cl((t-T[6])/4.6,0,1));earth(70,470,28);moon(270,400,24);
  line(95,465,lerp(95,246,p),420,'rgba(207,216,255,.5)',2);orion(lerp(95,246,p),lerp(465,420,p),.7,.7,t);
  if(t>E.all){const q=eb((t-E.all)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#14246a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=BLU;ctx.lineWidth=2.6;ctx.stroke();txt('HASTA',0,-18,26,'#fff',{wt:'900'});txt('ALLÍ',0,16,26,GLD,{wt:'900'})});if(t<E.all+.6)shock(180,235,t,E.all,BLU,130,4,.6)}}
// ---------- S7: cierre ----------
function s7(t,u){
  space(t,74,'rgba(143,196,255,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[7],12,5)*s,0,()=>{glow(0,0,110,'rgba(95,168,255,.4)');orion(0,20,2.2,0,t);});
  TX('¿TE SUBIRÍAS',180,376,24,'#fff',t,T[7]+.3,{w:330,out:E.com2});TX('A ESA NAVE?',180,412,26,BLU,t,E.nav-.3,{w:330,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,BLU,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:BLU}});
