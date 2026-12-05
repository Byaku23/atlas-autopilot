// ===== Reserva 01 · El cuásar más lejano — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,200,60,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: la luz que ves ----------
function s0(t,u){
  const c=camAt(t,[[0,180,330,1.7],[E.tre,180,330,1.7,0,'lin'],[E.tre+.9,180,320,1.0,0,'eio']]);
  space(t,3);
  world(c,()=>{
    for(let i=0;i<26;i++){const ph=(t*.55+i/26)%1;const y=330+ph*260,x=180+Math.sin(i*2.3)*6*ph;circ(x,y,1.2+ph*1.6,'rgba(255,230,170,'+(1-ph)*.9+')')}
    quasar(180,200,2.0,t);shock(180,200,t,E.tre,GLD,140,4,.8);shock(180,200,t,E.anos,'#fff',170,3,.8)});
  TX('LA LUZ QUE VES',180,52,28,'#fff',t,-.6,{sh:'rgba(255,200,60,.6)'});
  const n=countV(0,13100,t,E.tre,E.anos-E.tre+.2);
  if(t>E.tre-.1){TX(fmtN(Math.round(n)),180,430,42,GLD,t,E.tre-.1,{sh:'rgba(255,138,61,.7)'});TX('MILLONES DE AÑOS',180,474,22,'#fff',t,E.tre+.2,{})}}
// ---------- S1: antes de la Tierra y del Sol ----------
function s1(t,u){
  space(t,8,'rgba(255,200,60,.12)');
  const bx=lerp(30,330,eo(cl((t-T[1]+.1)/3.2,0,1)));
  quasar(30,320,.7,t);
  line(30,320,bx,320,'rgba(255,230,170,.7)',2.2);circ(bx,320,4,'#fff');glow(bx,320,22,'rgba(255,230,170,.7)');
  const ge=win(t,E.tie-.3,E.tie+.3),gs=win(t,E.sol-.3,E.sol+.3);
  if(ge>0){ghost(250,430,34*ge,t,'',CYN);if(t>E.tie+.2)TX('AÚN NO EXISTÍA',250,490,15,CYN,t,E.tie+.1,{w:140})}
  if(gs>0){ghost(250,200,30*gs,t,'',ORG);if(t>E.sol+.2)TX('NI EL SOL',250,252,15,ORG,t,E.sol+.1,{w:140})}
  if(t>E.tie-.1&&t<E.tie+.5)shock(250,430,t,E.tie,CYN,80,3,.5);if(t>E.sol-.1)shock(250,200,t,E.sol,ORG,80,3,.5);
  TX('ANTES DE LA TIERRA',180,66,25,'#fff',t,T[1]+.2,{out:E.sol-.3});TX('ANTES DEL SOL',180,66,25,GLD,t,E.sol-.1,{});
  // orbe final para el morph
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: qué es un cuásar ----------
function s2(t,u){
  space(t,12,'rgba(255,138,61,.16)');
  const c=camAt(t,[[0,180,320,1.0],[E.agu-.2,180,320,1.0,0,'lin'],[E.agu+.5,180,320,1.35,0,'eo']]);
  world(c,()=>{
    for(let i=0;i<70;i++){const a=i*.45+t*.25,r=14+i*1.7;ctx.globalAlpha=.7;circ(180+Math.cos(a)*r,320+Math.sin(a)*r*.4,1.2+R(i)*1.4,i%3?'#ffe9b0':PNK);ctx.globalAlpha=1}
    const sp=spring(t-E.cua,14,5);blackhole(180,320,.8+.4*sp+.3*win(t,E.agu,E.agu+.6),t,{jet:true,r:20});
    shock(180,320,t,E.cua,GLD,150,4,.7);shock(180,320,t,E.agu,'#fff',160,4,.7)});
  TX('UN CUÁSAR',180,66,30,'#fff',t,T[2]+.1,{hl:[1],hc:GLD,sh:'rgba(255,200,60,.7)',out:E.agu-.3});
  tag('NÚCLEO BRILLANTE DE UNA GALAXIA',180,108,12,'rgba(255,200,60,.9)',INK,t,T[2]+1.4,{out:E.agu-.3});
  TX('ALIMENTADO POR UN',180,60,20,'#fff',t,E.agu-.4,{});TX('AGUJERO NEGRO GIGANTE',180,92,22,GLD,t,E.agu+.1,{w:320})}
// ---------- S3: Euclid y Dún Aonghasa ----------
function s3(t,u){
  space(t,21,'rgba(95,243,255,.12)');
  const sy=200+Math.sin(t*1.5)*5;
  if(t>E.euc-.4){ctx.save();ctx.globalAlpha=.25*win(t,E.euc-.4,E.euc+.2);ctx.fillStyle=CYN;ctx.beginPath();ctx.moveTo(180,sy+14);ctx.lineTo(60,60);ctx.lineTo(300,60);ctx.closePath();ctx.fill();ctx.restore()}
  sat(180,sy,1.5,0,t);shock(180,sy,t,E.euc,CYN,110,3,.7);
  TX('TELESCOPIO EUCLID',180,70,24,'#fff',t,T[3]+.1,{out:E.aon-.5});tag('AGENCIA ESPACIAL EUROPEA',180,100,12,CYN,INK,t,T[3]+.9,{out:E.aon-.5});
  // acantilado + fuerte
  if(t>E.fue-.4){const k=eb((t-E.fue+.4)/.6);tr(180,440-(1-k)*120,k*1.7,0,()=>{
    ctx.fillStyle='#0b1b3a';ctx.fillRect(-190,50,380,200);ctx.fillStyle='#173a6b';poly([[-190,40],[-60,40],[-30,30],[60,30],[90,60],[190,70],[190,120],[-190,120]],'#1d2a4d');
    ctx.fillStyle='#08051a';poly([[-60,-40],[-60,-70],[-48,-70],[-48,-62],[-36,-62],[-36,-70],[-24,-70],[-24,-62],[-12,-62],[-12,-70],[0,-70],[0,-62],[12,-62],[12,-70],[24,-70],[24,-62],[36,-62],[36,-70],[48,-70],[48,-40]],'#08051a','#ffc83d',1.4);
    rr(-8,-56,16,16,8);ctx.fillStyle='#ffc83d';ctx.fill();for(let i=0;i<5;i++)line(-190,40+i*14+Math.sin(t*2+i)*2,190,40+i*14+Math.sin(t*2+i+1)*2,'rgba(95,243,255,.25)',1)})}
  if(t>E.aon-.2)slam('DÚN AONGHASA',180,262,25,GLD,t,E.aon,{st:INK,sw:6,sh:'rgba(255,200,60,.7)'});
  if(t>E.fue)tag('FUERTE IRLANDÉS SOBRE UN ACANTILADO',180,490,11,'rgba(255,255,255,.9)',INK,t,E.fue+.2,{})}
// ---------- S4: línea de tiempo ----------
function s4(t,u){
  space(t,30,'rgba(122,92,255,.2)');
  const X0=30,X1=330,Y=300,xm=X0+(630/13800)*(X1-X0)*3.2;
  const grow=eo(cl((t-T[4]+.1)/1.2,0,1));
  line(X0,Y,lerp(X0,X1,grow),Y,'rgba(255,255,255,.55)',3);
  circ(X0,Y,8,'#fff');burst(X0,Y,t,T[4]+.1,[GLD,'#fff'],18,80,.8,3);
  tag('BIG BANG',X0+22,Y+34,12,GLD,INK,t,T[4]+.4,{});if(t>T[4]+.7)tag('HOY',X1-12,Y+34,12,'#fff',INK,t,T[4]+.7,{});circ(X1,Y,7,'#5ff3ff');
  const mk=eb((t-E.sei)/.4);if(t>E.sei){tr(xm,Y,mk,0,()=>{glow(0,0,30,'rgba(255,200,60,.8)');circ(0,0,9,GLD,'#fff',2)});shock(xm,Y,t,E.sei,GLD,70,3,.6);line(xm,Y-12,xm,Y-60,GLD,2)}
  TX('630 MILLONES',180,Y-110,32,GLD,t,E.sei-.2,{sh:'rgba(255,200,60,.6)'});TX('DE AÑOS DESPUÉS',180,Y-74,20,'#fff',t,E.sei+.3,{w:300});
  if(t>E.cin-.4){const q=eo(cl((t-E.cin+.2)/.8,0,1));ctx.fillStyle='rgba(255,255,255,.18)';rr(40,400,280,22,11);ctx.fill();ctx.fillStyle=GLD;rr(40,400,Math.max(20,280*.05*q+14),22,11);ctx.fill();
    txt('5 %',40+Math.max(20,280*.05*q+14)+10,412,20,GLD,{a:'left',st:INK,sw:4,wt:'900'});TX('EDAD ACTUAL = 100 %',180,448,15,'#fff',t,E.cin+.2,{});if(t>E.cin&&t<E.cin+.6)shock(60,411,t,E.cin,GLD,70,3,.6)}}
// ---------- S5: la masa del agujero negro ----------
function s5(t,u){
  space(t,41,'rgba(255,138,61,.14)');
  const sp=spring(t-E.rar,14,5);blackhole(180,230,.9+.4*sp,t,{r:24});
  TX('Y AQUÍ VIENE LO RARO',180,66,25,'#fff',t,T[5]+.2,{out:E.tres-.3,hl:[3],hc:GLD});
  if(t>E.tres-.2){const n=countV(0,360000000,t,E.tres,E.sols-E.tres);TX(fmtN(Math.round(n)),165,382,34,GLD,t,E.tres-.2,{sh:'rgba(255,138,61,.7)'});
    TX('VECES LA MASA DEL SOL',180,424,19,'#fff',t,E.tres+.2,{w:320});if(t>E.sols-.1)sun(322,382,11,t)}
  if(t>E.com-.1){TX('¿CÓMO CRECIÓ TAN RÁPIDO?',180,480,21,'#fff',t,E.com-.1,{w:320,hl:[2,3],hc:PNK,sh:'rgba(255,79,163,.6)'});shock(180,480,t,E.com,PNK,120,3,.6)}}
// ---------- S6: crecimiento a saltos ----------
function s6(t,u){
  space(t,52,'rgba(255,79,163,.12)');
  const X0=45,X1=315,Y0=330,Y1=130;line(X0,Y0,X1,Y0,'rgba(255,255,255,.5)',2);line(X0,Y0,X0,Y1,'rgba(255,255,255,.5)',2);
  txt('TIEMPO',X1,Y0+16,11,'rgba(255,255,255,.7)',{a:'right'});txt('MASA',X0,Y1-10,11,'rgba(255,255,255,.7)',{a:'left'});
  const pts=[];const N=60;for(let i=0;i<=N;i++){const k=i/N;let y;const f=k<.45?k*.18:(k<.5?.08+(k-.45)*7:(k<.62?.43+(k-.5)*.2:(k<.68?.45+(k-.62)*5:(k<.8?.75+(k-.68)*.15:.77+(k-.8)*.9))));pts.push([X0+k*(X1-X0),Y0-f*(Y0-Y1)])}
  const prog=cl((t-T[6]-.3)/(E.arr+3.2-T[6]),0,1),n=Math.floor(prog*N),fade=1-win(t,E.mod-.1,E.mod+.3);
  ctx.save();ctx.globalAlpha=fade;ctx.strokeStyle=CYN;ctx.lineWidth=3.2;ctx.lineJoin='round';ctx.shadowColor=CYN;ctx.shadowBlur=10;ctx.beginPath();for(let i=0;i<=n;i++)i?ctx.lineTo(pts[i][0],pts[i][1]):ctx.moveTo(pts[i][0],pts[i][1]);ctx.stroke();ctx.restore();
  if(n>0&&fade>.01)circ(pts[n][0],pts[n][1],5,GLD);
  if(t>E.arr&&t<E.arr+2.5){[.5,.62,.68].forEach((k,j)=>{const p=pts[Math.floor(k*N)];burst(p[0],p[1],t,E.arr+j*.35,[GLD,'#fff'],12,70,.6,3)})}
  if(t<E.mod)TX('AHORA SE ALIMENTA DESPACIO',180,70,19,'#fff',t,E.des-.5,{w:330,out:E.arr-.3});
  if(t>E.arr-.2&&t<E.mod+.2)TX('¿CRECIÓ A SALTOS RÁPIDOS?',180,70,20,GLD,t,E.arr-.1,{w:330,out:E.mod-.1});
  // tarjeta que se rompe (para el morph de salida)
  if(t>E.mod){const q=eb((t-E.mod)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#2a1a5a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=VIO;ctx.lineWidth=2.6;ctx.stroke();
    const cr=cl((t-E.mod-.5)/1.2,0,1);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-75);const seg=[[-2,-45],[-18,-20],[6,5],[-8,35],[10,75]];seg.forEach((p,i)=>{if(i/seg.length<cr)ctx.lineTo(p[0],p[1])});ctx.stroke();
    txt('MODELOS',0,-18,26,'#fff',{wt:'900'});txt('ACTUALES',0,16,26,GLD,{wt:'900'})});if(t>E.mon-.1)shock(180,235,t,E.mon,PNK,130,4,.6)}}
// ---------- S7: el más lejano ----------
function s7(t,u){
  space(t,63,'rgba(122,92,255,.22)');
  for(let i=0;i<4;i++){const ph=(t*.35+i/4)%1;ctx.save();ctx.globalAlpha=(1-ph)*.5;circ(180,430,20+ph*320,null,CYN,2);ctx.restore()}
  earth(180,430,20);
  const q=eo(cl((t-T[7]-.1)/1.0,0,1));quasar(180,430-q*300,.9+.4*q,t);
  line(180,410,180,430-q*300+16,'rgba(255,255,255,.4)',1.6,'butt');
  TX('EL CUÁSAR MÁS LEJANO',180,64,25,'#fff',t,E.lej-.4,{w:330,hl:[2],hc:GLD,out:E.och-.5});
  if(t>E.och-.1){slam('z > 8',180,330,56,GLD,t,E.och,{st:INK,sw:8,sh:'rgba(255,200,60,.8)'});shock(180,330,t,E.och,GLD,150,5,.7);TX('CORRIMIENTO AL ROJO',180,376,17,'#fff',t,E.och+.3,{w:320});TX('EL PRIMERO CON MÁS DE OCHO',180,402,14,CYN,t,E.och+.5,{w:330})}
  if(t>E.pre-.2)tag('MÁS PREGUNTAS QUE RESPUESTAS',180,486,13,PNK,'#fff',t,E.pre-.2,{})}
// ---------- S8: cierre ----------
function s8(t,u){
  space(t,74,'rgba(255,79,163,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,250,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,130,'rgba(255,200,60,.4)');txt('?',0,16,170,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(255,200,60,.8)'})});
  quasar(70,130,.45,t,.9);quasar(300,370,.4,t,.8);
  TX('¿ALGÚN DÍA SABREMOS',180,404,22,'#fff',t,T[8]+.3,{w:330,out:E.com2});TX('CÓMO SE FORMÓ?',180,436,22,GLD,t,T[8]+.7,{w:330,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:GLD}});
