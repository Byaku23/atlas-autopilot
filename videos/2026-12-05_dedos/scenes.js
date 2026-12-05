// ===== Reserva 03 · Dedos arrugados — escenas =====
// ---------- S0: hook ----------
function s0(t,u){
  back(t,2);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  const k=eb((t+.1)/.6);
  const w=eo(cl((t-1.6)/2.6,0,1));
  ctx.save();ctx.globalAlpha=1-fly;
  tr(180,285,1.0*k,-.05,()=>{finger(-120,120,0,62,w,t)});
  water(268,t,eo(cl((t-1.0)/.7,0,1)));
  ctx.restore();
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,280,lerp(30,50,fly),'#4fc3f7','#fff',3);ctx.restore()}
  for(let i=0;i<4;i++){const a=cl((t-1.3-i*.2)/.5,0,1);if(a>0&&a<1)drop(120+i*40,lerp(250,330,a),1,1-a)}
  TX('DEDOS ARRUGADOS',180,50,28,AQ,t,-.6,{out:E.hin+.4,sh:'rgba(79,195,247,.7)'});
  if(t>E.hin-.1){const a=win(t,E.hin-.1,E.ner-.1);ctx.save();ctx.globalAlpha=a;txt('¿PIEL HINCHADA?',180,470,24,'#fff',{st:INK,sw:6,wt:'900'});line(50,462,310,462,RD,5);ctx.restore()}
  if(t>E.ner-.1)slam('SISTEMA NERVIOSO',180,470,25,YL,t,E.ner,{st:INK,sw:6})}
// ---------- S1: nervios y vasos ----------
function s1(t,u){
  back(t,5);
  const k0=eo(cl((t-T[1])/.5,0,1));
  // dedo con nervio
  const wr=t>E.cor+.5?0:.1;
  finger(60,300,170,56,wr,t);
  const cutX=190,cut=t>E.cor;
  // nervio
  ctx.save();ctx.strokeStyle=YL;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(300,170);ctx.lineTo(cut?cutX+12:80,170);ctx.stroke();
  ctx.strokeStyle=cut?'rgba(255,213,74,.25)':YL;ctx.beginPath();ctx.moveTo(cut?cutX-12:300,170);ctx.lineTo(80,170);ctx.stroke();ctx.restore();
  if(!cut){const px=300-((t*120)%220);circ(px,170,6,'#fff');glow(px,170,24,'rgba(255,213,74,.5)')}
  if(cut){const a=eb((t-E.cor)/.3);tr(cutX,170,a,0,()=>{line(-14,-14,14,14,'#fff',4);line(-14,14,14,-14,'#fff',4);circ(-16,-16,6,null,'#fff',2.4);circ(-16,16,6,null,'#fff',2.4)});shock(cutX,170,t,E.cor,YL,70,3,.5)}
  tag('NERVIO',320,128,12,YL,INK,t,T[1]+.3,{});
  if(t>E.cor+.2&&t<E.vas-.2){water(250,t,1);}
  if(t>E.cor+.1){const a=win(t,E.cor+.1,E.vas-.3);ctx.save();ctx.globalAlpha=a;txt('SIN NERVIOS: NO SE ARRUGA',180,330,17,'#fff',{st:INK,sw:5,wt:'900'});ctx.restore()}
  if(t>E.tre-.2&&t<E.vas-.3)tag('DESDE LOS AÑOS 30',180,400,15,AQ,INK,t,E.tre-.2,{});
  // sección de piel con vasos
  if(t>E.vas-.2){const a=eo(cl((t-E.vas+.2)/.5,0,1));ctx.save();ctx.globalAlpha=a;
    const amp=eo(cl((t-E.enc+.3)/1.0,0,1))*9;skin(300,amp,t);
    const r=lerp(24,9,eo(cl((t-E.con)/.9,0,1)));[90,180,270].forEach(x=>vessel(x,380,r));
    if(t>E.con){[[90,1],[270,-1]].forEach(([x,d])=>{ctx.strokeStyle=CY;ctx.lineWidth=3;line(x+d*-34,380,x+d*-48,380,CY,3)})}
    ctx.restore();
    TX('VASOS SANGUÍNEOS',180,484,19,RD,t,E.vas-.1,{out:E.con-.2,w:320});
    TX('SE CONTRAEN',180,484,22,'#fff',t,E.con-.1,{out:E.enc-.2});
    TX('LA PIEL SE PLIEGA',180,484,22,YL,t,E.enc-.1,{})}
  TX('POR DENTRO',180,52,26,AQ,t,T[1]+.1,{})}
// ---------- S2: neumático ----------
function s2(t,u){
  back(t,9);
  if(t<E.teo+1.2){const k=spring(t-T[2]-.2,10,5);tr(180,260,k*(1+.03*Math.sin(t*6)),0,()=>{txt('¿PARA QUÉ?',0,0,46,'#fff',{wt:'900',st:INK,sw:8})})}
  if(t>E.teo-.1&&t<E.ran-.3)tag('UNA TEORÍA',180,360,16,AQ,INK,t,E.teo-.1,{});
  if(t>E.ran-.4&&t<E.est+.2){const a=eb((t-E.ran+.4)/.5);const hl=win(t,E.ran,E.ran+.6)>0?1:0;wheel(180,250,.95*a,t*.4,t>E.ran?1:0);
    if(t>E.neu-.1)TX('COMO UN NEUMÁTICO',180,420,19,'#fff',t,E.neu-.1,{out:E.sac-.2,w:330});
    if(t>E.sac-.1){TX('SACAN EL AGUA',180,420,22,AQ,t,E.sac-.1,{out:E.aga-.2});
      for(let i=0;i<8;i++){const a2=((t-E.sac)*1.4+i*.125)%1;const ang=i/8*TAU+t;drop(180+Math.cos(ang)*(90+a2*60),250+Math.sin(ang)*(90+a2*60),1,1-a2)}}
    if(t>E.aga-.1){TX('MEJOR AGARRE',180,420,24,YL,t,E.aga-.1,{out:E.est-.2});shock(180,250,t,E.aga,YL,120,4,.5)}}
  if(t>E.est-.2){const a=eb((t-E.est+.2)/.5);tr(180,290,a,0,()=>{ctx.beginPath();rr(-60,-90,120,180,60);ctx.fillStyle=SK;ctx.fill();ctx.strokeStyle=SKD;ctx.lineWidth=3;ctx.stroke();
    // canales: patrón
    ctx.strokeStyle='rgba(120,70,40,.8)';ctx.lineWidth=3;const g=eo(cl((t-E.est)/1.6,0,1));
    for(let i=0;i<6;i++){const yy=-62+i*26;ctx.beginPath();ctx.moveTo(-40,yy);ctx.lineTo(-40+80*g,yy+(i%2?6:-6)*g);ctx.stroke()}
    ctx.beginPath();ctx.moveTo(0,-80);ctx.lineTo(0,-80+160*g);ctx.stroke()});
    TX('SIEMPRE EL MISMO PATRÓN',180,486,19,'#fff',t,E.est,{out:E.can-.1,w:330});
    if(t>E.can-.1){slam('CANALES',180,486,28,CY,t,E.can,{st:INK,sw:6})}}
  TX('TEORÍA 1: AGARRE',180,52,24,AQ,t,T[2]+.6,{w:330})}
// ---------- S3: sin ventaja ----------
function s3(t,u){
  back(t,14);
  if(t<E.otro)slam('HAY UN PROBLEMA',180,300,34,RD,t,E.prob,{st:INK,sw:7});
  if(t>E.otro-.1)TX('OTRO ESTUDIO',180,52,26,AQ,t,E.otro-.1,{});
  if(t>E.otro){
    ctx.strokeStyle='rgba(155,231,255,.4)';ctx.lineWidth=2;line(40,430,320,430,'rgba(155,231,255,.4)',2);
    const g=eo(cl((t-E.des)/1.3,0,1));
    [[110,'CON ARRUGAS',SK],[250,'SIN ARRUGAS','#c5d4dc']].forEach(([x,l,c],i)=>{const a=eb((t-E.otro-.1-i*.15)/.4);ctx.fillStyle=c;rr(x-35,430-150*g*Math.min(1,a),70,150*g*Math.min(1,a)+1,8);ctx.fill();txt(l,x,452,12,'#fff',{wt:'800'})});
    if(t>E.des)txt('DESTREZA CON OBJETOS MOJADOS',180,120,13,'rgba(255,255,255,.85)',{wt:'800'})}
  if(t>E.ven-.2){const a=eb((t-E.ven+.2)/.35);tr(180,330,a,-.08,()=>{ctx.fillStyle='rgba(255,90,110,.95)';rr(-120,-30,240,60,10);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();txt('SIN VENTAJA',0,2,28,'#fff',{wt:'900'})});shock(180,330,t,E.ven,RD,130,4,.6)}}
// ---------- S4: accidente ----------
function s4(t,u){
  back(t,18);
  TX('ALGUNOS CIENTÍFICOS',180,52,23,AQ,t,T[4]+.1,{out:E.mec-.1,w:330});
  if(t>E.mec-.1)TX('EFECTO MECÁNICO',180,52,25,'#fff',t,E.mec-.1,{w:330});
  const a=eb((t-T[4]-.3)/.5);gear(180,230,.9*a,t*.8);
  if(t>E.vas2-.2){const b=eo(cl((t-E.vas2+.2)/.4,0,1));ctx.save();ctx.globalAlpha=b;const r=15+7*Math.sin(t*4);[110,180,250].forEach(x=>vessel(x,380,r));ctx.restore();TX('VASOS SANGUÍNEOS',180,445,17,RD,t,E.vas2-.1,{w:300})}
  if(t>E.pro-.1)slam('SIN PROPÓSITO',180,500,28,YL,t,E.pro,{st:INK,sw:6})}
// ---------- S5: debate ----------
function s5(t,u){
  back(t,22);
  TX('LA CIENCIA DISCUTE',180,52,24,AQ,t,T[5]+.1,{out:E.acc+.4,w:330});
  const off=1-win(t,E.acc+.2,E.acc+.7)*0; 
  const fade=1-cl((t-(T[6]-.9))/.4,0,1);
  ctx.save();ctx.globalAlpha=fade;
  const a1=eb((t-T[5]-.2)/.5),a2=eb((t-T[5]-.5)/.5);
  tr(95,230,.55*a1,0,()=>{wheel(0,0,1,t*.5,0)});tr(265,230,.55*a2,0,()=>{gear(0,0,.9,t*.7)});
  if(t>E.dis-.1){const k=eb((t-E.dis)/.4);tr(180,230,k,0,()=>{txt('VS',0,12,40,'#fff',{wt:'900',st:INK,sw:7})})}
  if(t>E.evo-.1){TX('VENTAJA EVOLUTIVA',95,330,14,AQ,t,E.evo-.1,{w:150});shock(95,230,t,E.evo,AQ,90,3,.5)}
  if(t>E.acc-.1){TX('SIMPLE ACCIDENTE',265,330,14,YL,t,E.acc-.1,{w:150});shock(265,230,t,E.acc,YL,90,3,.5)}
  ctx.restore();
  const ou=win(t,E.acc+.3,E.acc+.8);const q=cl((t-(E.acc+.4))/.5,0,1);
  if(t>E.acc+.4){ctx.save();ctx.globalAlpha=eo(q);circ(180,300,70*eo(q),'#0b3a52','#4fc3f7',3);txt('?',180,322,90,CY,{wt:'900'});ctx.restore()}}
// ---------- S6: CTA ----------
function s6(t,u){
  back(t,26);
  const sh=1-eo(cl((t-T[6]-.1)/.6,0,1));
  if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#0b3a52','#4fc3f7',3);ctx.restore()}
  TX('¿TÚ QUÉ PIENSAS?',180,52,28,'#fff',t,T[6]+.1,{w:330,hl:[1,2],hc:AQ});
  const k1=spring(t-T[6]-.5,10,5),k2=spring(t-T[6]-.8,10,5);
  tr(100,230,k1,0,()=>{ctx.fillStyle='rgba(79,195,247,.2)';rr(-70,-60,140,120,16);ctx.fill();ctx.strokeStyle=AQ;ctx.lineWidth=3;ctx.stroke();wheel(0,-12,.4,t*.5,0);txt('RANURAS',0,42,14,'#fff',{wt:'900'})});
  tr(260,230,k2,0,()=>{ctx.fillStyle='rgba(255,213,74,.2)';rr(-70,-60,140,120,16);ctx.fill();ctx.strokeStyle=YL;ctx.lineWidth=3;ctx.stroke();gear(0,-12,.4,t*.7);txt('ACCIDENTE',0,42,14,'#fff',{wt:'900'})});
  if(t>E.cmt-.2){const q=eb((t-E.cmt+.2)/.4);tr(180,400,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(79,195,247,.35)');ctx.fillStyle=AQ;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,400,t,E.cmt,AQ,120,4,.5)}
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,490,15,YL,INK,t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:AQ}});
