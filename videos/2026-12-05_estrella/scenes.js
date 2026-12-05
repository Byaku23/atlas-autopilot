// ===== Reserva 06 · Estrella de Belén — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,3);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  if(t>E.est-.2){const q=spring(t-E.est+.2,9,5);ctx.save();ctx.globalAlpha=1-fly;star(180,250,60*q,t*.2);ctx.restore();shock(180,250,t,E.est,GL,150,4,.8);burst(180,250,t,E.est,[GL,'#fff'],18,100,.8,3)}
  if(t>E.ast-.2&&t<E.est-.2){const q=eb((t-E.ast+.2)/.4);telescope(180,320,1.4*q,-.6)}
  TX('ASTRÓNOMOS FAMOSOS',180,70,22,PL,t,E.ast-.1,{out:E.est-.3,w:340});
  if(t>E.est-.1)TX('LA ESTRELLA DE BELÉN',180,70,26,GL,t,E.est-.1,{w:340,sh:'rgba(255,213,74,.6)'});
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,285,lerp(30,50,fly),GL,'#fff',3);ctx.restore()}}
// ---------- S1: 1604 ----------
function s1(t,u){
  back(t,5);
  const k=1-eo(cl((t-T[1]-.1)/.5,0,1));if(k>0)circ(180,285,50*k,GL,'#fff',3);
  const b=spring(t-T[1]-.5,10,5);keplerBust(90,160,1.1*b);telescope(275,170,1.1*b,-.6);
  TX('JOHANNES KEPLER',180,56,22,GL,t,T[1]+.6,{out:E.sei-.2,w:340});
  if(t>E.sei-.1)slam('1604',180,56,40,'#fff',t,E.sei,{st:INK,sw:7});
  // planetas
  const a=eo(cl((t-E.ace)/1.8,0,1));
  if(t>E.jup-.2){const q=eb((t-E.jup+.2)/.4);planet(lerp(60,150,a),330,26*q,'#d9a066',0,1);if(t<E.ace+.3||true)TX('JÚPITER',lerp(60,150,a),380,13,'#d9a066',t,E.jup,{w:110,out:E.mar-.1})}
  if(t>E.sat-.2){const q=eb((t-E.sat+.2)/.4);planet(lerp(300,210,a),330,22*q,'#e6d29a',1);TX('SATURNO',lerp(300,210,a),380,13,'#e6d29a',t,E.sat,{w:110,out:E.mar-.1})}
  if(t>E.mar-.2){const q=eb((t-E.mar+.2)/.4);planet(255,400,11*q,'#ff6b4a');TX('MARTE',255,430,12,'#ff8a6a',t,E.mar,{w:100})}
  if(t>E.pds-.1&&t<E.nue-.2)TX('POCO DESPUÉS...',180,500,22,'#fff',t,E.pds-.1,{out:E.nue-.2,w:340});
  if(t>E.nue-.1){const q=spring(t-E.nue,9,5);star(195,255,38*q,t*.3);shock(195,255,t,E.nue,GL,150,4,.7);burst(195,255,t,E.nue,[GL,'#fff'],20,110,.8,3);TX('ESTRELLA NUEVA',180,500,24,GL,t,E.nue-.1,{w:340})}}
// ---------- S2: antes ----------
function s2(t,u){
  back(t,9);
  TX('¿Y SI PASÓ ANTES?',180,56,26,'#fff',t,E.pre-.1,{out:E.cal-.2,w:340,hl:[2],hc:GL});
  if(t<E.cal){const q=spring(t-E.pre,9,5);ctx.save();ctx.globalAlpha=.9;tr(180,180,q,0,()=>{txt('?',0,40,130,GL,{wt:'900',st:INK,sw:9})});ctx.restore()}
  if(t>E.cal-.1){TX('KEPLER HIZO CÁLCULOS',180,56,20,PL,t,E.cal-.1,{out:E.conj-.2,w:340});for(let i=0;i<4;i++){const a=eb((t-E.cal-i*.18)/.3);ctx.save();ctx.globalAlpha=a;line(70,150+i*18,70+(150-i*22)*a,150+i*18,'rgba(159,180,255,.7)',3);ctx.restore()}}
  // eje del tiempo
  const ax=eo(cl((t-T[2]-.3)/.6,0,1));line(40,300,40+280*ax,300,'rgba(245,236,208,.6)',3);
  if(t>T[2]+.5){circ(280,300,7,GL);tag('1604',280,330,14,GL,INK,t,T[2]+.5,{})}
  if(t>E.conj-.2){const a=eo(cl((t-E.conj+.2)/1.4,0,1));const cx=90;planet(lerp(40,cx-12,a),250,16,'#d9a066',0,1);planet(lerp(140,cx+12,a),250,14,'#e6d29a',1);planet(lerp(90,cx,a),225+10*(1-a),8,'#ff6b4a');shock(cx,250,t,E.conj+1.2,GL,70,3,.6);TX('CONJUNCIONES',180,490,22,GL,t,E.conj-.1,{out:E.sie-.2,w:340})}
  if(t>E.sie-.1){circ(90,300,8,GL);tag('7 A 5 ANTES DE LA ERA',90,330,12,GL,INK,t,E.sie-.1,{w:200});TX('AÑOS 7 Y 5 A. C.',180,490,22,'#fff',t,E.sie-.1,{out:E.mag-.2,w:340});
    // arco
    const q=eo(cl((t-E.sie)/1.2,0,1));ctx.save();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();ctx.moveTo(90,296);ctx.quadraticCurveTo(180,200,lerp(90,280,q),lerp(296,296,q));ctx.stroke();ctx.restore()}
  if(t>E.mag-.1){TX('LO QUE VIERON LOS MAGOS',180,490,20,GL,t,E.mag-.1,{w:340});[110,180,250].forEach((x,i)=>{const q=eb((t-E.mag-i*.15)/.4);magi(x,410,1.2*q)});star(180,380-20,0,0);const q=eb((t-E.mag)/.5);star(180,372,22*q,t*.3)}}
// ---------- S3: calendario ----------
function s3(t,u){
  back(t,14);
  TX('KEPLER DEFENDIÓ:',180,60,22,PL,t,T[3]+.1,{out:E.cor-.3,w:340});TX('CORREGIR EL CALENDARIO',180,60,22,'#fff',t,E.cor-.1,{w:340});
  for(let i=0;i<4;i++){const te=E.cor+.2+i*.45;const q=eb((t-te)/.35);tr(60+i*80,290,q,0,()=>{ctx.fillStyle=CR;rr(-30,-45,60,90,8);ctx.fill();ctx.fillStyle='#b3202e';rr(-30,-45,60,20,8);ctx.fill();txt('AÑO',0,-30,11,'#fff',{wt:'900'});txt(String(i+1),0,20,36,'#1a1f4a',{wt:'900'})})}
  if(t>E.cua-.1){slam('+4 AÑOS',180,480,34,GL,t,E.cua,{st:INK,sw:7})}}
// ---------- S4: ciencia de verdad ----------
function s4(t,u){
  back(t,18);
  TX('KEPLER: CIENCIA DE VERDAD',180,56,20,GL,t,T[4]+.1,{out:E.fij-.2,w:340});
  const a=eb((t-E.dem+.2)/.5)*(1-.65*cl((t-E.sep)/.4,0,1));
  ctx.save();ctx.globalAlpha=a;circ(180,235,92,'rgba(159,180,255,.08)',PL,2.4);for(let i=0;i<34;i++){const an=R(i*1.3)*TAU,r=30+R(i*2.7)*58;circ(180+Math.cos(an)*r,235+Math.sin(an)*r,1.6+R(i)*1.6,'#fff')}circ(180,235,9,'#3f8cff','#fff',2);ctx.restore();
  if(t>E.fij-.2){const q=eb((t-E.fij+.2)/.4);star(228,185,20*q,t*.3);TX('ENTRE LAS ESTRELLAS FIJAS',180,56,18,PL,t,E.fij-.1,{out:E.sep-.2,w:340})}
  if(t>E.tie-.1&&t<E.sep){const q=eb((t-E.tie+.1)/.4);ctx.save();ctx.globalAlpha=q;ctx.strokeStyle=RD;ctx.lineWidth=4;ctx.setLineDash([6,5]);ctx.beginPath();ctx.arc(180,235,28,0,TAU);ctx.stroke();ctx.setLineDash([]);line(200,255,160,215,RD,5);ctx.restore();TX('NO CERCA DE LA TIERRA',180,500,18,RD,t,E.tie-.1,{out:E.sep-.2,w:340})}
  if(t>E.sep-.1)TX('NO LAS SEPARABA',180,56,22,'#fff',t,E.sep-.1,{w:340});
  [[70,E.astro,'ASTRONOMÍA',()=>telescope(0,0,.9,-.5)],[180,E.astrol,'ASTROLOGÍA',()=>zodiac(0,0,.9,t*.5)],[290,E.teol,'TEOLOGÍA',()=>bookI(0,0,.9)]].forEach(([x,te,l,fn])=>{if(t>te-.2){const q=eb((t-te+.2)/.4);tr(x,400,q,0,fn);TX(l,x,448,12,GL,t,te-.1,{w:110})}})}
// ---------- S5: otras explicaciones ----------
function s5(t,u){
  back(t,22);
  TX('HOY',180,60,26,PL,t,T[5]+.1,{out:E.otr-.2,w:340});
  if(t>E.otr-.2)TX('OTRAS EXPLICACIONES',180,60,24,'#fff',t,E.otr-.2,{w:340});
  const ou=cl((t-(E.prb+.5))/.5,0,1);
  ctx.save();ctx.globalAlpha=1-ou;
  [[90,230,E.otr],[180,160,E.otr+.25],[270,235,E.otr+.5]].forEach(([x,y,te])=>{const q=eb((t-te+.2)/.4);tr(x,y+Math.sin(t*2+x)*4,q,0,()=>{circ(0,0,38,'rgba(159,180,255,.15)',PL,3);txt('?',0,16,48,PL,{wt:'900'})})});
  if(t>E.nin-.1)TX('NINGUNA',180,400,30,'#fff',t,E.nin-.1,{out:E.prb-.1,w:340});
  if(t>E.prb-.1){const a=eb((t-E.prb+.1)/.35);tr(180,445,a,-.07,()=>{ctx.fillStyle='rgba(255,123,138,.93)';rr(-130,-32,260,64,10);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();txt('SIN PROBAR',0,10,32,'#fff',{wt:'900'})});shock(180,445,t,E.prb,RD,140,5,.6)}
  ctx.restore();
  if(ou>0){ctx.save();ctx.globalAlpha=eo(ou);circ(180,300,70*eo(ou),'#1a1f4a',PL,3);txt('?',180,322,90,CR,{wt:'900'});ctx.restore()}}
// ---------- S6: CTA ----------
function s6(t,u){
  back(t,26);
  const sh=1-eo(cl((t-T[6]-.1)/.6,0,1));if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#1a1f4a',PL,3);ctx.restore()}
  TX('¿FENÓMENO DEL CIELO',180,56,22,GL,t,T[6]+.1,{w:340});TX('O HISTORIA SIMBÓLICA?',180,88,22,PL,t,T[6]+.3,{w:340});
  const k1=spring(t-T[6]-.5,10,5),k2=spring(t-T[6]-.8,10,5);
  tr(100,230,k1,0,()=>{ctx.fillStyle='rgba(255,213,74,.15)';rr(-70,-60,140,120,16);ctx.fill();ctx.strokeStyle=GL;ctx.lineWidth=3;ctx.stroke();star(0,-12,24,t*.3);txt('CIELO',0,42,14,'#fff',{wt:'900'})});
  tr(260,230,k2,0,()=>{ctx.fillStyle='rgba(159,180,255,.15)';rr(-70,-60,140,120,16);ctx.fill();ctx.strokeStyle=PL;ctx.lineWidth=3;ctx.stroke();bookI(0,-12,.9);txt('SÍMBOLO',0,42,14,'#fff',{wt:'900'})});
  if(t>E.cue-.2){const q=eb((t-E.cue+.2)/.4);tr(180,390,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(255,213,74,.3)');ctx.fillStyle=GL;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,390,t,E.cue,GL,120,4,.5)}
  if(t>E.res-.1)tag('CON RESPETO',180,452,15,PL,INK,t,E.res-.1,{});
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,505,15,GL,INK,t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GL}});
