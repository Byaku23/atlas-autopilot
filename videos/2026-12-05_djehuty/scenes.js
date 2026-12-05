// ===== Reserva 08 · Djehuty — escenas =====
// ---------- S0: sueño de jardín ----------
function s0(t,u){
  back(t,2);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  const k=spring(t-.1,10,5);
  const real=eo(cl((t-E.ver+.3)/.5,0,1));
  ctx.save();ctx.globalAlpha=1-fly;
  mural(180,280,1.4*k*(1-.08*real),1-.55*real);
  if(real>0){const q=spring(t-E.ver,10,5);tamarisco(180,360,1.3*q,1,t);ctx.fillStyle='#8a6a3a';rr(90,360,180,10,5);ctx.fill();}
  ctx.restore();
  TX('LOS EGIPCIOS SOÑABAN',180,60,22,OC,t,E.egi-.2,{out:E.otra+.8,w:340});
  if(t>E.jar-.1)TX('CON UN JARDÍN EN LA OTRA VIDA',180,92,16,'#fff',t,E.jar-.1,{w:340});
  if(t>E.enc-.1)TX('¡Y LO ENCONTRARON!',180,490,24,GR,t,E.enc-.1,{out:E.ver-.1,w:340});
  if(t>E.ver-.1)slam('DE VERDAD',180,490,34,'#fff',t,E.ver,{st:INK,sw:7});
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,285,lerp(30,50,fly),OC,'#fff',3);ctx.restore()}}
// ---------- S1: Luxor ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,30,27,8],[1,30,27,8,eio],[6.5,LX[0],LX[1],34,(p)=>eio(eio(p))]]);
  mapaTextura(TEX,c,{dim:.3,sat:1.15});mapaPaises(c,['Egypt','Libya','Sudan','Israel','Saudi Arabia'],{fill:'rgba(255,255,255,.04)',borde:'rgba(255,255,255,.55)',lw:1.2});mapaPaises(c,['Egypt'],{fill:'rgba(217,160,74,.22)',borde:OC,lw:2});
  const k=1-eo(cl((t-T[1]-.1)/.5,0,1));if(k>0)circ(180,285,50*k,OC,'#fff',3);
  const [px,py]=mapaPunto(c,LX[0],LX[1]);
  TX('UN JARDÍN FUNERARIO',180,60,24,OC,t,E.fun-.1,{out:E.col-.2,w:340});
  if(t>E.cua-.1){const cnt=Math.round(4000*eo(cl((t-E.cua)/1.0,0,1)));tag('~'+String(cnt).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' AÑOS',180,110,18,GR,INK,t,E.cua-.1,{})}
  if(t>E.col-.1)TX('COLINA DE DRA ABU EL-NAGA',180,60,19,'#fff',t,E.col-.1,{out:E.lux-.2,w:340});
  if(t>E.lux-.2){circ(px,py,6+2*Math.sin(t*6),RD,'#fff',2.2);shock(px,py,t,E.lux,RD,70,3,.6);TX('LUXOR',180,60,28,OC,t,E.lux-.1,{out:E.teb-.2,w:340})}
  if(t>E.teb-.2)TX('LA ANTIGUA TEBAS',180,60,24,'#fff',t,E.teb-.2,{w:340})}
// ---------- S2: Proyecto Djehuty ----------
function s2(t,u){
  back(t,9);
  TX('LO DESCUBRIÓ',180,56,22,'#fff',t,E.des-.1,{out:E.esp-.2,w:340});
  if(t>E.esp-.1){const q=spring(t-E.esp+.1,11,5.5);flagES(180,170,110*q,1);TX('MISIÓN ESPAÑOLA',180,56,24,OC,t,E.esp-.1,{out:E.dje+.3,w:340})}
  if(t>E.dje-.1){const q=eb((t-E.dje+.1)/.4);tr(180,300,q,0,()=>{ctx.fillStyle='rgba(18,11,3,.7)';rr(-140,-40,280,80,14);ctx.fill();ctx.strokeStyle=OC;ctx.lineWidth=3;ctx.stroke();txt('PROYECTO',0,-8,16,CR,{wt:'800'});txt('DJEHUTY',0,24,34,OC,{wt:'900'})});shock(180,300,t,E.dje,OC,140,4,.6)}
  if(t>E.jose-.2){const q=spring(t-E.jose,11,5.5);bustI(95,445,1.0*q);tr(230,440,q,0,()=>{txt('JOSÉ MANUEL GALÁN',0,-10,17,'#fff',{wt:'900'});txt('CSIC',0,18,22,OC,{wt:'900',al:1})});TX('DIRIGIDA POR',180,380,16,'#fff',t,E.jose-.1,{w:340})}
  if(t>E.csic-.1)shock(235,458,t,E.csic,OC,70,3,.6)}
// ---------- S3: tumba, patio, bancales ----------
function s3(t,u){
  back(t,14);
  const toPlan=eo(cl((t-E.mid+.2)/.5,0,1));
  ctx.save();ctx.globalAlpha=1-toPlan;
  // colina de roca
  ctx.beginPath();ctx.moveTo(0,420);ctx.lineTo(0,250);ctx.quadraticCurveTo(100,170,180,190);ctx.quadraticCurveTo(270,170,360,250);ctx.lineTo(360,420);ctx.closePath();const g=ctx.createLinearGradient(0,180,0,420);g.addColorStop(0,'#c9a06a');g.addColorStop(1,'#8a6a3a');ctx.fillStyle=g;ctx.fill();
  ctx.fillStyle='#2a1a0a';rr(150,300,60,80,6);ctx.fill();ctx.strokeStyle='#f0d9a0';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#b8925a';ctx.fillRect(0,420,360,220);
  if(t>E.pat-.2){const q=eb((t-E.pat+.2)/.4);ctx.save();ctx.globalAlpha*=q;ctx.strokeStyle=OC;ctx.lineWidth=4;ctx.setLineDash([8,6]);ctx.strokeRect(95,395,170,110);ctx.setLineDash([]);ctx.restore();tag('PATIO DE ENTRADA',180,520,14,OC,INK,t,E.pat-.1,{})}
  ctx.restore();
  TX('UNA TUMBA EN LA ROCA',180,60,22,'#fff',t,E.tum-.1,{out:E.mid-.2,w:340});
  // plano
  if(toPlan>0){ctx.save();ctx.globalAlpha=toPlan;ctx.fillStyle='#8a6a3a';rr(60,230,240,160,8);ctx.fill();ctx.strokeStyle=SAND;ctx.lineWidth=3;ctx.stroke();
    if(t>E.cua2-.2){const q=eo(cl((t-E.cua2+.2)/1.2,0,1));for(let i=1;i<6;i++){ctx.strokeStyle='rgba(232,208,154,'+q+')';ctx.lineWidth=2;line(60+i*40,230,60+i*40,230+160*q,'rgba(232,208,154,'+q+')',2)}for(let j=1;j<4;j++)line(60,230+j*40,60+240*q,230+j*40,'rgba(232,208,154,'+q+')',2)}
    if(t>E.ban-.1){const q=eo(cl((t-E.ban)/1.0,0,1));for(let i=0;i<6;i++)for(let j=0;j<4;j++){if((i*7+j*3)%4===0||q>.5){ctx.fillStyle='rgba(106,168,79,'+(.55*q)+')';rr(64+i*40,234+j*40,32,32,4);ctx.fill()}}}
    ctx.restore();
    if(t>E.mid-.1){const q=eo(cl((t-E.mid)/.5,0,1));line(60,215,60+240*q,215,OC,3);if(q>.9)txt('3 m',180,205,18,OC,{wt:'900'})}
    if(t>E.dos-.1){const q=eo(cl((t-E.dos)/.5,0,1));line(318,230,318,230+160*q,OC,3);if(q>.9)txt('2 m',340,318,16,OC,{wt:'900'})}}
  if(t>E.mid-.1&&t<E.cua2-.2)TX('MIDE 3 M POR 2 M',180,470,22,'#fff',t,E.mid-.1,{w:340});
  if(t>E.cua2-.2)TX('CUADRÍCULA DE BANCALES',180,470,20,GRL,t,E.cua2-.2,{w:340})}
// ---------- S4: tamarisco ----------
function s4(t,u){
  back(t,18);
  TX('EN UN RINCÓN',180,56,22,'#fff',t,E.rin-.1,{out:E.tam-.2,w:340});
  ctx.fillStyle='#8a6a3a';ctx.fillRect(0,330,360,310);ctx.fillStyle='#b5976a';ctx.fillRect(0,330,360,8);
  if(t>E.tam-.2){const g=spring(t-E.tam+.2,9,5);tamarisco(130,330,1.45*g,Math.min(1,g),t);TX('UN ARBUSTO DE TAMARISCO',180,56,19,GR,t,E.tam-.1,{out:E.rai-.2,w:340})}
  if(t>E.rai-.2){const p=eo(cl((t-E.rai+.2)/.9,0,1));roots(130,332,1.8,p);TX('CON RAÍCES',180,56,24,'#fff',t,E.rai-.1,{out:E.tron-.2,w:340})}
  if(t>E.tron-.1){TX('Y TRONCO',180,56,24,'#fff',t,E.tron-.1,{w:340});const a=win(t,E.tron,E.tron+1);ctx.save();ctx.globalAlpha=.8*a;ctx.strokeStyle=OC;ctx.lineWidth=4;ctx.strokeRect(112,260,40,72);ctx.restore()}
  if(t>E.cue-.2){const q=spring(t-E.cue+.2,10,5);bowl(280,350,1.6*q);TX('CUENCO DE DÁTILES',180,445,20,OC,t,E.cue-.1,{out:E.fru-.2,w:340})}
  if(t>E.fru-.1)TX('Y OTRAS FRUTAS',180,445,22,'#fff',t,E.fru-.1,{w:340})}
// ---------- S5: dibujos vs tocar ----------
function s5(t,u){
  back(t,22);
  TX('HASTA ENTONCES',180,56,22,'#fff',t,E.has-.1,{out:E.dib-.2,w:340});
  if(t>E.dib-.2){TX('SOLO DIBUJOS',180,56,24,OC,t,E.dib-.2,{out:E.pri-.2,w:340});[[90,200],[270,200],[90,330],[270,330]].forEach(([x,y],i)=>{const q=eb((t-E.dib-i*.2)/.4);mural(x,y,.5*q)})}
  if(t>E.par-.1&&t<E.pri-.2)TX('EN LAS PAREDES DE LAS TUMBAS',180,480,17,'#fff',t,E.par-.1,{out:E.pri-.2,w:340});
  if(t>E.pri-.2){const f=eo(cl((t-E.pri+.2)/.4,0,1));ctx.save();ctx.fillStyle='rgba(42,26,10,'+(.78*f)+')';ctx.fillRect(0,0,360,640);ctx.restore();ctx.save();ctx.globalAlpha=f;tamarisco(180,430,1.5,1,t);ctx.restore();
    TX('EL PRIMERO',180,56,28,GR,t,E.pri-.1,{out:E.toc-.2,w:340});
    const h=eo(cl((t-E.toc+.8)/.8,0,1));hand(lerp(300,200,h),lerp(250,330,h),1.2,-.3-(1-h)*.5)}
  if(t>E.toc-.1){slam('SE PUDO TOCAR',180,480,30,'#fff',t,E.toc,{st:INK,sw:6});burst(205,335,t,E.toc,[GR,OC,'#fff'],18,90,.7,3)}}
// ---------- S6: 4000 años ----------
function s6(t,u){
  back(t,26);
  TX('4.000 AÑOS DESPUÉS',180,56,26,'#fff',t,E.cua3-.1,{out:E.tie-.2,w:340});
  const layers=['#c9a06a','#b5835a','#9a6e44','#7a4a1f'];
  const d=eo(cl((t-E.tie)/1.6,0,1));
  layers.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(40,200+i*55,280,55)});
  const rev=eo(cl((t-E.gua+.2)/.8,0,1));
  ctx.fillStyle='#2a1a0a';ctx.fillRect(40,200,280,(1-d)*0+0);
  if(t>E.tie-.2){TX('LA TIERRA AÚN GUARDABA',180,56,20,OC,t,E.tie-.1,{out:E.gua+.6,w:340});ctx.save();ctx.globalAlpha=rev;ctx.fillStyle='rgba(18,11,3,.55)';rr(80,300,200,110,10);ctx.fill();ctx.strokeStyle=OC;ctx.lineWidth=3;ctx.stroke();tamarisco(130,400,.7*rev,1,t);bowl(230,385,.8*rev);ctx.restore()}
  if(t>E.gua+.4)TX('UN JARDÍN PARA LOS MUERTOS',180,56,20,'#fff',t,E.gua+.4,{w:340});
  if(t>E.mue-.1){const q=eb((t-E.mue+.1)/.4);ankh(180,450,.9*q);shock(180,360,t,E.mue,OC,120,4,.7)}
  const ou=cl((t-(E.mue+.4))/.5,0,1);if(ou>0){ctx.save();ctx.globalAlpha=eo(ou);circ(180,300,70*eo(ou),'#4a3216',OC,3);txt('?',180,322,90,CR,{wt:'900'});ctx.restore()}}
// ---------- S7: CTA ----------
function s7(t,u){
  back(t,30);
  const sh=1-eo(cl((t-T[7]-.1)/.6,0,1));if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#4a3216',OC,3);ctx.restore()}
  TX('¿QUÉ TE LLEVARÍAS',180,56,26,'#fff',t,E.llev-.4,{w:340});TX('A LA OTRA VIDA?',180,88,26,OC,t,E.llev-.2,{w:340});
  [[90,'#6aa84f'],[180,OC],[270,'#e0793b']].forEach(([x,c],i)=>{const q=spring(t-T[7]-.4-i*.2,10,5);tr(x,230,q,0,()=>{ctx.fillStyle='rgba(18,11,3,.55)';rr(-40,-56,80,112,14);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=3;ctx.stroke();if(i===0)tamarisco(0,36,.45,1,t);if(i===1)ankh(0,0,.9);if(i===2){bowl(0,16,1.1)}})});
  if(t>E.cmt-.2){const q=eb((t-E.cmt+.2)/.4);tr(180,380,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(217,160,74,.35)');ctx.fillStyle=OC;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,380,t,E.cmt,OC,120,4,.5)}
  if(t>E.sg)tag('SÍGUEME PARA MÁS',180,445,15,GR,INK,t,E.sg,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:OC}});
