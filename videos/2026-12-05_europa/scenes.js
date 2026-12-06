// ===== Reserva 22 · Europa Clipper — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(143,196,255,.35)');ctx.fillStyle=BLU;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: pasa cerca de la Tierra ----------
function s0(t,u){
  space(t,5);
  earth(180,380,78);
  const p=eo(cl((t-.3)/5.6,0,1));clipper(lerp(-80,440,p),lerp(260,150,p)+Math.sin(t*2)*4,1.3,.15,t);
  if(t>E.tre-.2){slam('3 DIC 2026',180,70,42,BLU,t,E.tre,{st:INK,sw:7,sh:'rgba(95,168,255,.8)'});shock(180,70,t,E.tre,BLU,130,4,.7)}
  if(t>E.son-.2)TX('SONDA EUROPA CLIPPER',180,520,18,'#fff',t,E.son-.2,{w:340,hl:[1,2],hc:CYN});
  if(t>E.nas-.2)tag('NASA',45,130,14,BLU,'#fff',t,E.nas-.2,{});
  if(t>E.cer-.2)TX('MUY CERCA DE LA TIERRA',180,470,19,GLD,t,E.cer-.2,{w:340,out:E.son+9})}
// ---------- S1: oeste de África ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-5,18,5.5],[3.6,-18,14,9,eio]]);
  mapaTextura(TEX,c,{dim:.4,sat:1.1});
  const [mx,my]=mapaPunto(c,-24,13);
  if(t>E.oes-.2){circ(mx,my,8+2*Math.sin(t*6),BLU,'#fff',2);shock(mx,my,t,E.oes,BLU,100,3,.6);ctx.save();ctx.setLineDash([5,5]);ctx.strokeStyle='rgba(143,196,255,.8)';ctx.lineWidth=2.4;circ(mx,my,34,null,'rgba(143,196,255,.8)',2);ctx.restore();TX('AL OESTE DE ÁFRICA',180,430,22,'#fff',t,E.oes-.2,{w:340})}
  if(t>E.t33-.2){const n=countV(0,3300,t,E.t33,E.kil-E.t33+.3);TX('≈ '+fmtN(Math.round(n))+' KM',180,70,36,CYN,t,E.t33-.2,{w:340,sh:'rgba(95,243,255,.6)'});if(t>E.kil&&t<E.kil+.6)shock(180,70,t,E.kil,CYN,120,3,.5)}
  if(t>E.alt-.3)TX('DE ALTURA',180,110,20,'#fff',t,E.alt-.3,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: la honda gravitatoria ----------
function s2(t,u){
  space(t,22,'rgba(95,168,255,.2)');
  earth(120,380,46);jupiter(300,150,46,t);
  const p=eo(cl((t-T[2]-.3)/6,0,1));
  // trayectoria curva alrededor de la Tierra hacia Júpiter
  ctx.save();ctx.setLineDash([5,6]);ctx.strokeStyle='rgba(207,216,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,470);ctx.bezierCurveTo(70,470,60,320,150,330);ctx.bezierCurveTo(230,340,230,260,270,190);ctx.stroke();ctx.restore();
  const k=p,bx=(1-k)**3*10+3*(1-k)**2*k*70+3*(1-k)*k*k*60+k**3*150;
  const px=lerp(10,270,p),py=lerp(470,190,p);clipper(px,py,.5,-.5+p*.6,t);
  if(t>E.par-.2)TX('¿PARA QUÉ?',180,56,24,'#fff',t,E.par-.2,{w:340,out:E.gra-.3});
  if(t>E.gra-.2){TX('LA GRAVEDAD',180,56,24,'#fff',t,E.gra-.2,{w:340,out:E.rum-.3,sh:'rgba(95,168,255,.6)'});shock(120,380,t,E.gra,BLU,90,3,.6)}
  if(t>E.imp-.2)TX('COMO IMPULSO',180,96,26,GLD,t,E.imp-.2,{w:340,out:E.rum-.3,sh:'rgba(255,200,60,.6)'});
  if(t>E.rum-.3)TX('NUEVO RUMBO:',180,56,20,'#fff',t,E.rum-.3,{w:340});if(t>E.jup-.2)TX('JÚPITER',180,96,28,ORGC,t,E.jup-.2,{w:340,sh:'rgba(255,138,61,.6)'});
  if(t>E.com-.3){tag('SIN GASTAR COMBUSTIBLE',180,520,14,CYN,INK,t,E.com-.3,{})}}
const ORGC='#ffb36a';
// ---------- S3: la más grande ----------
function s3(t,u){
  space(t,31,'rgba(207,216,255,.1)');
  const q=spring(t-T[3],12,5);clipper(180,200,2.0*Math.min(1,q),0,t);
  if(t>E.nav-.2)TX('LA NAVE MÁS GRANDE',180,60,22,'#fff',t,E.nav-.3,{w:340});
  if(t>E.pro-.5)TX('DE LA NASA EN EL ESPACIO PROFUNDO',180,96,14,CYN,t,E.pro-.7,{w:340});
  if(t>E.sei-.2){const n=countV(0,6000,t,E.sei,E.kg-E.sei+.4);TX(fmtN(Math.round(n))+' KG',180,420,40,GLD,t,E.sei-.2,{w:340,sh:'rgba(255,200,60,.7)'});if(t>E.kg&&t<E.kg+.6)shock(180,420,t,E.kg,GLD,130,4,.6)}}
// ---------- S4: nueve instrumentos ----------
function s4(t,u){
  space(t,42,'rgba(95,243,255,.12)');
  TX('PROBAR Y CALIBRAR',180,56,24,'#fff',t,E.apr-.2,{w:340,out:E.nue-.3});
  const cols=['#ff8a3d','#5ff3ff','#ff4fa3','#7fa0ff','#9be564','#ffd54f','#ff6f6f','#bd8aff','#5fa8ff'];
  if(t>E.nue-.3)TX('9 INSTRUMENTOS',180,56,26,'#fff',t,E.nue-.3,{w:340,sh:'rgba(95,168,255,.6)'});
  for(let i=0;i<9;i++){const k=eb((t-(E.nue+.05+i*.12))/.3);if(k>0)tr(70+(i%3)*110,160+Math.floor(i/3)*90,k,0,()=>{glow(0,0,38,cols[i]+'55');ctx.fillStyle='#1b2a55';rr(-26,-26,52,52,10);ctx.fill();ctx.strokeStyle=cols[i];ctx.lineWidth=2.4;ctx.stroke();circ(0,0,9,cols[i])})}
  if(t>E.dat-.3){earth(180,470,26);const L=eo(cl((t-E.dat+.3)/.6,0,1));line(180,440,180,lerp(440,420,L),'#fff',3);TX('DATOS DE LA TIERRA',180,525,17,CYN,t,E.dat-.3,{w:340})}
  if(t>E.cal-.3&&t<E.nue)TX('PARA COMPROBARLOS',180,100,16,CYN,t,E.cal-.3,{w:340})}
// ---------- S5: lanzamiento y llegada ----------
function s5(t,u){
  space(t,53,'rgba(255,138,61,.08)');
  TX('LANZADA',90,60,18,'#fff',t,E.lan-.2,{w:150});TX('LLEGADA',270,60,18,'#fff',t,E.lle-.2,{w:150});
  if(t>E.cat-.2){slam('14 OCT',90,130,34,BLU,t,E.cat,{st:INK,sw:6,sh:'rgba(95,168,255,.7)'});}
  if(t>E.v24-.2)TX('2024',90,180,34,GLD,t,E.v24-.2,{w:150,sh:'rgba(255,200,60,.6)'});
  if(t>E.abr-.2){slam('ABRIL',270,130,34,ORGC,t,E.abr,{st:INK,sw:6,sh:'rgba(255,138,61,.7)'});}
  if(t>E.t30-.2)TX('2030',270,180,34,GLD,t,E.t30-.2,{w:150,sh:'rgba(255,200,60,.6)'});
  earth(70,330,22);jupiter(290,330,34,t);
  const p=eo(cl((t-E.lan)/5.4,0,1));line(95,330,lerp(95,250,p),330,'rgba(207,216,255,.6)',3);clipper(lerp(95,250,p),330,.45,0,t);
  if(t>E.jup2-.2)TX('JÚPITER',290,385,16,ORGC,t,E.jup2-.2,{w:150});
  if(t>E.t30)tag('¡6 AÑOS DE VIAJE!',180,450,16,PNK,'#fff',t,E.t30,{});}
// ---------- S6: la misión ----------
function s6(t,u){
  space(t,64,'rgba(95,168,255,.2)');
  TX('LA MISIÓN',180,56,22,'#fff',t,E.mis-.2,{w:340});
  const k=eb((t-E.oce+.4)/.5);europa(180,230,100*Math.min(1,.7+k*.3),t,{cut:t>E.oce});
  if(t>E.ave-.2)TX('AVERIGUAR SI HAY',180,400,20,'#fff',t,E.ave-.3,{w:340,out:E.hie-.45});
  if(t>E.oce-.2)TX('UN OCÉANO',180,436,28,'#7fc3ff',t,E.oce-.2,{w:340,out:E.hie-.45,sh:'rgba(95,168,255,.7)'});
  if(t>E.hie-.3){TX('BAJO EL HIELO',180,400,22,'#fff',t,E.hie-.3,{w:340,out:E.ing-.45});TX('DE EUROPA',180,436,24,GLD,t,E.eur2-.3,{w:340,out:E.ing-.45})}
  if(t>E.ing-.3){TX('¿INGREDIENTES',180,410,22,'#fff',t,E.ing-.3,{w:340});}
  if(t>E.vid-.2){slam('PARA LA VIDA?',180,452,32,'#9be564',t,E.vid,{st:INK,sw:7,sh:'rgba(155,229,100,.7)'});}
  if(t>E.vid-.1){const q=eb((t-E.vid+.1)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#10304a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=BLU;ctx.lineWidth=2.6;ctx.stroke();txt('¿VIDA',0,-18,30,'#fff',{wt:'900'});txt('EN EUROPA?',0,18,26,GLD,{wt:'900'})});if(t<E.vid+.5)shock(180,235,t,E.vid,BLU,130,4,.6)}}
// ---------- S7: cierre ----------
function s7(t,u){
  space(t,74,'rgba(143,196,255,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[7],12,5)*s,0,()=>{europa(0,0,70,t,{cut:true});});
  TX('¿CREES QUE',180,376,24,'#fff',t,T[7]+.3,{w:330,out:E.cmt});TX('HAY VIDA ALLÍ?',180,412,26,BLU,t,E.cre+.2,{w:330,out:E.cmt});
  btn(180,470,22,'COMENTA',t,E.cmt);if(t>E.cmt&&t<E.cmt+.5)shock(180,470,t,E.cmt,BLU,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:BLU}});
