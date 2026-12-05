// ===== Reserva 10 · Bao — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,200,60,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: el choque ----------
function s0(t,u){
  space(t,6,'rgba(255,90,40,.14)');
  const gx=210,gy=290,gr=110;
  redgiant(gx,gy,gr*Math.min(1,spring(t-.1,10,5)),t);
  const k=cl((t-1.2)/(E.cho-1.2),0,1),px=lerp(-20,gx-gr+8,eio(k)),py=lerp(470,gy+40,eio(k));
  if(t<E.cho+.1){bluestar(px,py,10);ctx.save();ctx.globalAlpha=.35;for(let i=1;i<6;i++){bluestar(px-i*10*(1-k)-i*3,py+i*6*(1-k)+i*2,10-i)}ctx.restore()}
  if(t>E.cho){shock(gx-gr+8,gy+40,t,E.cho,'#fff',150,5,.8);burst(gx-gr+8,gy+40,t,E.cho,['#fff','#ffb347','#5ff3ff'],26,110,.9,3)}
  slam('2018',100,70,50,GLD,t,E.dm,{st:INK,sw:8,sh:'rgba(255,200,60,.8)'});
  if(t>E.peq-.2)TX('UNA ESTRELLA PEQUEÑA',180,470,22,'#fff',t,E.peq-.2,{w:340,hl:[2],hc:CYN});
  if(t>E.sup-.3)TX('CONTRA UNA SUPERGIGANTE',180,506,21,'#ff8a5c',t,E.sup-.3,{w:340})}
// ---------- S1: espiral hacia el núcleo ----------
function s1(t,u){
  space(t,16,'rgba(255,90,40,.14)');
  const cx=180,cy=320;
  [150,115,80,45].forEach((r,i)=>{circ(cx,cy,r,['#8c1f12','#c93a1c','#ee6a2a','#ffc06b'][i]);});
  glow(cx,cy,60,'rgba(255,230,160,.6)');
  const k=cl((t-T[1]-.2)/(E.nuc-T[1]-.2),0,1),ang=k*13,rad=lerp(150,6,eio(k));
  const x=cx+Math.cos(ang)*rad,y=cy+Math.sin(ang)*rad*.8;
  ctx.save();ctx.globalAlpha=.5;for(let i=1;i<14;i++){const kk=Math.max(0,k-i*.012),a2=kk*13,r2=lerp(150,6,eio(kk));circ(cx+Math.cos(a2)*r2,cy+Math.sin(a2)*r2*.8,5-i*.25,'#9be0ff')}ctx.restore();
  bluestar(x,y,8);
  TX('CAE EN ESPIRAL',180,66,26,'#fff',t,T[1]+.1,{w:340,out:E.sie-.3,hl:[2],hc:CYN});
  if(t>E.cor-.3)TX('HACIA EL CORAZÓN',180,106,20,'#ffb347',t,E.cor-.3,{w:340,out:E.sie-.3});
  if(t>E.sie-.2){const n=countV(2018,2025,t,E.sie,E.nuc-E.sie);TX(String(Math.round(n)),180,470,34,GLD,t,E.sie-.2,{sh:'rgba(255,138,61,.7)'});TX('CASI SIETE AÑOS',180,506,20,'#fff',t,E.sie+.1,{w:330})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: el estallido ----------
function s2(t,u){
  space(t,22,'rgba(255,138,61,.16)');
  const q=spring(t-E.est,12,4);
  if(t>E.est-.2){ctx.save();const a=cl((t-E.est)/1.2,0,1);glow(180,300,260*a+30,'rgba(255,200,100,'+(.6*(1-a*.5))+')');for(let i=0;i<30;i++){const aa=i*.21,rr_=lerp(10,170,eo(cl((t-E.est)/1.1,0,1)))*(.6+R(i)*.6);circ(180+Math.cos(aa)*rr_,300+Math.sin(aa)*rr_,3+R(i+3)*4,i%3?'#ffb347':'#fff')}ctx.restore();shock(180,300,t,E.est,'#fff',200,5,.9)}
  else circ(180,300,60,'#ee6a2a');
  TX('EL ESTALLIDO',180,64,30,'#fff',t,E.est-.3,{w:340,sh:'rgba(255,138,61,.7)'});
  if(t>E.neo-.3){const k=eb((t-E.neo+.3)/.5);tr(180,470,k*1.2,0,()=>sat(0,0,1,0,t));tag('TELESCOPIO NEOWISE',180,420,13,CYN,INK,t,E.neo-.2,{})}
  if(t>E.rar-.2)slam('ALGO RARO',180,160,30,GLD,t,E.rar,{st:INK,sw:7,sh:'rgba(255,200,60,.8)'})}
// ---------- S3: polvo y Webb ----------
function s3(t,u){
  space(t,31,'rgba(255,90,40,.12)');
  if(t<E.web-.2){
    for(let i=0;i<90;i++){const a=i*.5+t*.2,r=30+i*1.5;ctx.globalAlpha=.55*eb((t-E.pol+.3)/.5);circ(180+Math.cos(a)*r,260+Math.sin(a)*r*.6,2+R(i)*3,i%3?'#e8512b':'#ffb347');ctx.globalAlpha=1}
    TX('OTRO TELESCOPIO',180,64,24,'#fff',t,T[3]+.1,{w:340,out:E.pol-.3});TX('CONFIRMÓ EL POLVO CALIENTE',180,100,20,'#ffb347',t,E.pol-.3,{w:350});
    if(t>E.dic-.2){tag('DICIEMBRE 2025',180,470,18,PNK,'#fff',t,E.dic-.2,{})}
  }
  if(t>E.web-.5){const k=eb((t-E.web+.5)/.5);tr(180,260,k,0,()=>{glow(0,0,130,'rgba(255,200,60,.4)');for(let r=0;r<3;r++)for(let c=0;c<(r==1?3:2);c++){const hx=(c-(r==1?1:.5))*54,hy=(r-1)*46;ctx.fillStyle='#ffc83d';ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();for(let a=0;a<6;a++){const px=hx+Math.cos(a*Math.PI/3+Math.PI/6)*28,py=hy+Math.sin(a*Math.PI/3+Math.PI/6)*28;a?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fill();ctx.stroke()}});slam('JAMES WEBB',180,450,34,GLD,t,E.web,{st:INK,sw:7,sh:'rgba(255,200,60,.8)'})}}
// ---------- S4: Bao ----------
function s4(t,u){
  space(t,41,'rgba(255,79,163,.14)');
  redgiant(180,230,90,t);
  slam('BAO',180,110,70,GLD,t,E.bao,{st:INK,sw:10,sh:'rgba(255,200,60,.85)'});shock(180,110,t,E.bao,GLD,150,5,.8);
  if(t>E.bom-.4){ctx.fillStyle='rgba(5,3,15,.72)';rr(20,350,320,150,18);ctx.fill();ctx.strokeStyle=PNK;ctx.lineWidth=2.4;ctx.stroke();
    TX('«UNA BOMBA EXPLOTANDO',180,396,19,'#fff',t,E.bom-.3,{w:300});TX('DENTRO DE UNA',180,430,19,'#fff',t,E.bom+.7,{w:300});TX('ESTRELLA VIVA»',180,466,23,PNK,t,E.viv-.4,{w:300,sh:'rgba(255,79,163,.7)'});if(t>E.bom&&t<E.bom+.6)shock(180,230,t,E.bom,'#fff',150,4,.6)}}
// ---------- S5: se fundieron ----------
function s5(t,u){
  space(t,52,'rgba(95,243,255,.12)');
  TX('¿Y QUÉ QUEDÓ?',180,64,28,'#fff',t,T[5]+.1,{w:340,out:E.fun-.2});
  const k=eio(cl((t-E.fun+.5)/1.3,0,1)),x1=lerp(60,180,k),x2=lerp(300,180,k);
  const m=win(t,E.fun+.6,E.fun+1.1);
  if(m<1){ctx.save();ctx.globalAlpha=1-m;redgiant(x2,300,60,t);bluestar(x1,300,13);ctx.restore()}
  if(t>E.fun+.7){const q=spring(t-E.fun-.7,10,5);redgiant(180,300,64*q,t,1);shock(180,300,t,E.fun+.7,'#fff',150,4,.7)}
  if(t>E.sol-.2)TX('UNA SOLA ESTRELLA',180,420,26,GLD,t,E.sol-.3,{w:340,sh:'rgba(255,200,60,.7)'});
  if(t>E.fun-.4)tag('SEGÚN EL ESTUDIO',180,470,13,CYN,INK,t,E.fun-.5,{out:E.sie2});
  if(t>E.sie2){const q=eb((t-E.sie2)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#2a1a5a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=VIO;ctx.lineWidth=2.6;ctx.stroke();txt('CASI SIETE',0,-18,28,'#fff',{wt:'900'});txt('AÑOS',0,16,28,GLD,{wt:'900'})})}}
// ---------- S6: cierre ----------
function s6(t,u){
  space(t,74,'rgba(255,79,163,.16)');
  const s=1+.05*Math.sin(t*3);bluestar(80,150,8);redgiant(280,170,40,t,.9);
  tr(180,230,spring(t-T[6],12,5)*s,0,()=>{glow(0,0,110,'rgba(255,200,60,.4)');txt('?',0,14,140,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(255,200,60,.8)'})});
  TX('LAS ESTRELLAS TAMBIÉN',180,376,21,'#fff',t,T[6]+.3,{w:340,out:E.com2});TX('SE DEVORAN ENTRE ELLAS',180,410,21,GLD,t,E.dev-.4,{w:340,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
