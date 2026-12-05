// ===== Reserva 02 · Iván el Terrible — escenas =====
// ---------- S0: seis seguras, dos dudosas ----------
function s0(t,u){
  back(t,2);
  const k=eb((t+.1)/.6);crownI(180,122,1.4*(1+.04*Math.sin(t*3)),Math.sin(t*2)*.05);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  for(let i=0;i<8;i++){const cx=70+(i%4)*73,cy=250+Math.floor(i/4)*150;
    const sure=i<6,a=sure?cl((t-.3-i*.18+(i>=1?E.seis-1.27:0)*0)/.3,0,1):win(t,E.dud-.1+(i-6)*.25,E.dud+.4+(i-6)*.25);
    let X=cx,Y=cy,S=1;if(i===0){X=lerp(cx,180,fly);Y=lerp(cy,285,fly);S=lerp(1,1.5,fly)}
    if(i>0&&fly>0)a2=0;
    ctx.save();ctx.globalAlpha=(i>0?1-fly:1);card(X,Y,i===0?lerp(64,120,fly):64,i===0?lerp(110,170,fly):110,sure?GL:'rgba(232,184,74,.5)',sure?'#2a0a12':'rgba(42,10,18,.5)');
    ctx.save();ctx.globalAlpha*=a;wife(X,Y+4,i===0?lerp(.6,.9,fly):.6,{dash:!sure,rim:sure?GL:'#c9a45a'});ctx.restore();
    txt(sure?roman(i):'?',X,Y-44*(i===0?lerp(1,1.45,fly):1)+0,i===0?lerp(13,18,fly):13,sure?GL:CR,{wt:'900'});ctx.restore();
    if(sure&&t>E.seis+.1+i*.0&&t<E.seis+.9&&i===0)burst(X,Y,t,E.seis,[GL,'#fff'],14,70,.6,3)}
  TX('IVÁN EL TERRIBLE',180,34,24,GL,t,-.6,{out:E.seis+.8,sh:'rgba(179,32,46,.8)'});
  TX('6 ESPOSAS SEGURAS',180,486,22,'#fff',t,E.seis-.1,{out:E.dud-.2,hl:[0],hc:GL});TX('2 MÁS, DUDOSAS',180,486,22,'#fff',t,E.dud-.1,{out:E.cor-.2,hl:[0],hc:'#ff7b8a'});
  TX('LA HISTORIA MÁS CORTA',180,486,22,GL,t,E.cor-.1,{w:330})}
// ---------- S1: Anastasia ----------
function s1(t,u){
  back(t,5);
  const k=spring(t-T[1]-.2,12,5);card(180,285,120,170,GL);wife(180,290,.9*k,{hero:true});txt('I',180,246,18,GL,{wt:'900'});
  TX('ANASTASIA',180,66,30,GL,t,T[1]+.2,{out:E.sie-.3,sh:'rgba(179,32,46,.8)'});
  TX('1547',180,66,34,'#fff',t,E.sie-.2,{});
  // barra de 13 años
  if(t>E.sie+.2){const q=eo(cl((t-E.tre+.2)/1.2,0,1));ctx.fillStyle='rgba(245,230,200,.2)';rr(45,420,270,16,8);ctx.fill();ctx.fillStyle=GL;rr(45,420,Math.max(16,270*q),16,8);ctx.fill();TX('13 AÑOS',180,462,22,'#fff',t,E.tre-.1,{});}
  if(t>E.mer-.3){const a=win(t,E.mer-.3,E.mer+.2);flask(285,170,1.5*a,t,a);shock(285,170,t,E.mer,'#cfd8dc',80,3,.6);TX('MERCURIO',285,230,17,'#cfd8dc',t,E.mer,{w:140})}
  if(t>E.env-.1){const q=eb((t-E.env)/.4);tr(75,170,q,0,()=>{txt('?',0,16,90,'#ff7b8a',{wt:'900',st:INK,sw:7})});TX('¿VENENO O',75,240,16,'#fff',t,E.env,{w:140});TX('TRATAMIENTO?',75,262,16,'#ff7b8a',t,E.tra-.8,{w:140})}}
// ---------- S2: María Temriukovna ----------
function s2(t,u){
  back(t,9);
  const k=spring(t-T[2]-.2,12,5);card(180,230,110,150,GL);wife(180,236,.8*k,{hero:true});txt('II',180,196,17,GL,{wt:'900'});
  TX('MARÍA',180,66,30,GL,t,T[2]+.2,{sh:'rgba(179,32,46,.8)'});
  const X0=40,X1=320,Y=410;line(X0,Y,X1,Y,'rgba(245,230,200,.5)',3);
  const q=eo(cl((t-E.enf+.2)/1.8,0,1));line(X0,Y,lerp(X0,X1,q),Y,GL,3.5);circ(X0,Y,6,GL);
  tag('1561',X0+8,Y+26,13,GL,INK,t,T[2]+.6,{});if(t>E.nue-.4){circ(lerp(X0,X1,q),Y,7,'#ff7b8a');tag('1569',X1-10,Y+26,13,'#ff7b8a',INK,t,E.nue-.1,{})}
  if(t>E.enf-.1){const w=Math.sin(t*10);tr(285,200,eb((t-E.enf)/.4),w*.03,()=>{circ(0,0,26,null,GR,2.4);txt('+',0,8,36,GR,{wt:'900'})});TX('ENFERMÓ',285,246,15,GR,t,E.enf,{w:120})}
  if(t>E.acu-.1)TX('¿LO ACUSARON?',180,478,20,'#fff',t,E.acu-.1,{out:E.est-.2,w:320});
  if(t>E.est-.1){slam('SIN PRUEBAS',180,478,24,'#ff7b8a',t,E.est,{st:INK,sw:6})}}
// ---------- S3: Marfa ----------
function s3(t,u){
  back(t,14);
  const k=spring(t-T[3]-.2,12,5);wife(90,170,.8*k,{hero:true});txt('III',90,118,17,GL,{wt:'900'});
  TX('MARFA',230,100,30,GL,t,T[3]+.2,{sh:'rgba(179,32,46,.8)'});
  // calendario 14 días (centro, para el dive)
  ctx.save();card(180,330,230,170,GL,'#2a0a12');
  for(let i=0;i<14;i++){const cx=82+(i%7)*32,cy=300+Math.floor(i/7)*44;const on=t>E.sem-.5+i*.07;ctx.fillStyle=on?GL:'rgba(245,230,200,.2)';rr(cx-12,cy-14,24,28,6);ctx.fill();txt(String(i+1),cx,cy+1,12,on?INK:CR,{wt:'800'})}
  ctx.restore();
  if(t>E.sem-.1)TX('2 SEMANAS',180,462,26,'#fff',t,E.sem-.1,{out:E.con-.2});
  if(t>E.con-.1){TX('CONVULSIONES',180,462,24,'#ff7b8a',t,E.con-.1,{});const sh=Math.sin(t*40)*(t<E.con+1?3:0);shock(180,330,t,E.con,'#ff7b8a',130,4,.6)}}
// ---------- S4: cuarta y quinta ----------
function s4(t,u){
  back(t,18);
  [[90,'IV',E.cua],[270,'V',E.qui]].forEach(([x,n,te])=>{const k=spring(t-te,12,5);tr(x,230,k,0,()=>{card(0,0,120,160,GL);wife(0,10,.8,{hero:true});txt(n,0,-62,17,GL,{wt:'900'})})});
  TX('CUARTA Y QUINTA',180,66,25,GL,t,T[4]+.2,{sh:'rgba(179,32,46,.8)'});
  if(t>E.conv-.2){const k=eb((t-E.conv+.2)/.5);church(90,385,1.25*k);church(270,385,1.25*k);TX('CONVENTOS',180,485,24,'#fff',t,E.conv-.1,{out:E.igl-.3})}
  if(t>E.igl-.1&&t<E.apr+3){TX('LA IGLESIA',180,485,22,CR,t,E.igl-.1,{out:E.apr-.1});}
  if(t>E.apr-.1){tr(180,300,eb((t-E.apr)/.35),-.12,()=>{ctx.fillStyle='rgba(179,32,46,.92)';rr(-110,-26,220,52,8);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();txt('SIN APROBAR',0,2,26,'#fff',{wt:'900'})});shock(180,300,t,E.apr,'#ff7b8a',130,4,.6)}}
// ---------- S5: María Nagaya ----------
function s5(t,u){
  back(t,22);
  const k=spring(t-T[5]-.2,12,5);card(110,250,120,170,GL);wife(110,255,.9*k,{hero:true});txt('VI',110,208,18,GL,{wt:'900'});
  TX('MARÍA NAGAYA',180,66,26,GL,t,T[5]+.2,{sh:'rgba(179,32,46,.8)'});
  if(t>E.ult-.2)tag('LA ÚLTIMA',250,170,14,GL,INK,t,E.ult-.2,{});
  if(t>E.cuat-.2){TX('1584',250,230,34,'#fff',t,E.cuat-.2,{});tag('MUERE IVÁN',250,262,12,'#ff7b8a',INK,t,E.cuat+.1,{})}
  if(t>E.exi-.6){const q=eo(cl((t-E.exi+.6)/1.2,0,1));ctx.save();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(110,420);ctx.lineTo(lerp(110,300,q),lerp(420,430,q));ctx.stroke();ctx.restore();
    circ(lerp(110,300,q),lerp(420,430,q),6,GL);church(300,420,.9,CR,q);TX('EXILIO',180,478,26,'#fff',t,E.exi-.1,{})}}
// ---------- S6: otras dos mujeres ----------
function s6(t,u){
  back(t,26);
  TX('OTRAS DOS MUJERES',180,66,24,GL,t,T[6]+.2,{});
  [[100,E.muj],[260,E.muj+.35]].forEach(([x,te],i)=>{const k=eb((t-te)/.5);wife(x,230,.9*k,{dash:true,rim:'#c9a45a',a:.9});if(k>0)txt('?',x,150,34,CR,{wt:'900',al:.8})});
  if(t>E.dud2-.1)TX('LOS HISTORIADORES DUDAN',180,370,19,'#fff',t,E.dud2-.1,{w:330});
  // círculo ? final (para el morph)
  const ou=win(t,E.esp-.2,E.esp+.4);if(ou>0){ctx.save();ctx.globalAlpha=ou;circ(180,300,70*ou,'#7a1f2a','#e8b84a',3);txt('?',180,322,90,GL,{wt:'900'});ctx.restore()}
  if(t>E.esp-.2)TX('¿ESPOSAS?',180,430,24,'#fff',t,E.esp-.2,{})}
// ---------- S7: CTA ----------
function s7(t,u){
  back(t,30);
  TX('¿MONSTRUO O LEYENDA?',180,66,26,'#fff',t,T[7]+.1,{w:330,hl:[1,3],hc:GL,sh:'rgba(179,32,46,.8)'});
  const k=spring(t-T[7],10,5);
  wife(100,260,.0,{});
  tr(180,260,1,0,()=>{const tilt=Math.sin(t*1.6)*.1;ctx.rotate(tilt);line(-110,0,110,0,GL,4);line(0,0,0,90,GL,4);poly([[-14,90],[14,90],[22,100],[-22,100]],GL);
    [-1,1].forEach(d=>{tr(d*100,0,1,-tilt,()=>{line(0,0,-30,40,CR,1.5);line(0,0,30,40,CR,1.5);ctx.fillStyle=d<0?'rgba(179,32,46,.9)':'rgba(232,184,74,.9)';ctx.beginPath();ctx.ellipse(0,44,38,10,0,0,TAU);ctx.fill();txt(d<0?'MONSTRUO':'LEYENDA',0,76,13,'#fff',{wt:'900'})})});circ(0,92,8,GL)});
  if(t>E.cmt){const q=eb((t-E.cmt)/.4);tr(180,440,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(232,184,74,.35)');ctx.fillStyle=GL;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,440,t,E.cmt,GL,120,4,.5)}
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,500,15,RD,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GL}});
