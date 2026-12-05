// ===== Reserva 09 · Gaia — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,200,60,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: la nave Gaia ----------
function s0(t,u){
  space(t,5);
  const sy=250+Math.sin(t*1.4)*6;
  // barrido
  for(let k=0;k<3;k++){const ph=(t*.6+k/3)%1;ctx.save();ctx.globalAlpha=(1-ph)*.5;circ(180,sy,30+ph*330,null,CYN,2);ctx.restore()}
  ctx.save();ctx.globalAlpha=.16;ctx.fillStyle=CYN;const a=t*1.1;ctx.beginPath();ctx.moveTo(180,sy);ctx.arc(180,sy,400,a,a+.35);ctx.closePath();ctx.fill();ctx.restore();
  const q=spring(t-.1,12,5);sat(180,sy,1.9*Math.min(1,q),0,t);
  slam('GAIA',180,110,56,GLD,t,E.gai,{st:INK,sw:8,sh:'rgba(255,200,60,.8)'});shock(180,110,t,E.gai,GLD,140,4,.7);
  if(t>E.cie-.2)TX('MIDIENDO EL CIELO',180,420,24,'#fff',t,E.cie-.2,{w:330,hl:[1],hc:CYN});
  if(t>E.cat-.2)TX('SU MAYOR CATÁLOGO',180,462,22,GLD,t,E.cat-.2,{w:330,sh:'rgba(255,200,60,.6)'})}
// ---------- S1: las cifras ----------
function s1(t,u){
  space(t,14,'rgba(95,243,255,.12)');
  const nd=Math.floor(countV(0,420,t,E.tre,E.est-E.tre));
  for(let i=0;i<nd;i++){const x=15+R(i*7)*330,y=140+R(i*13+1)*330;ctx.globalAlpha=.7;circ(x,y,.8+R(i*5)*1.6,i%9?'#ffe9b0':CYN);ctx.globalAlpha=1}
  if(t>E.tre-.2){const n=countV(0,2800000000,t,E.tre,E.obj-E.tre+.6);TX(fmtN(Math.round(n)),180,66,34,GLD,t,E.tre-.2,{sh:'rgba(255,138,61,.7)'});TX('OBJETOS',180,104,22,'#fff',t,E.obj-.1,{})}
  if(t>E.dos-.2){const n2=countV(0,2000000000,t,E.dos,E.est-E.dos+.6);TX('≈ '+fmtN(Math.round(n2)),180,160,28,CYN,t,E.dos-.2,{});TX('ESTRELLAS',180,194,20,'#fff',t,E.est-.1,{});if(t>E.est&&t<E.est+.6)shock(180,160,t,E.est,CYN,120,3,.6)}
  if(t>E.bil-.2){TX('1,5 BILLONES',180,430,30,PNK,t,E.bil-.2,{sh:'rgba(255,79,163,.6)'});TX('DE OBSERVACIONES',180,462,19,'#fff',t,E.obs-.1,{w:330})}
  if(t>E.mit-.2){const q=eo(cl((t-E.mit+.2)/.8,0,1));ctx.fillStyle='rgba(255,255,255,.18)';rr(40,490,280,18,9);ctx.fill();ctx.fillStyle=GLD;rr(40,490,Math.max(18,140*q),18,9);ctx.fill();
    if(t>E.onc-.2)TX('MITAD DE 11 AÑOS',180,526,14,GLD,t,E.onc-.2,{})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: agujeros negros dormidos ----------
function s2(t,u){
  space(t,22,'rgba(122,92,255,.2)');
  TX('AGUJEROS NEGROS',180,56,26,'#fff',t,T[2]+.1,{w:340});TX('DORMIDOS',180,92,28,GLD,t,E.dor-.2,{sh:'rgba(255,200,60,.7)'});
  for(let i=0;i<26;i++){const c=i%6,r=Math.floor(i/6),x=50+c*52,y=190+r*58;const k=eb((t-(E.agu+.15+i*.055))/.35);
    if(k<=0)continue;const nuevo=i<23&&t>E.v23;
    tr(x,y,k,0,()=>{dormant(0,0,12,t,nuevo?CYN:null)});if(nuevo&&t<E.v23+.9)shock(x,y,t,E.v23+i*.02,CYN,40,2,.5)}
  if(t>E.v26-.2)TX('26 CONOCIDOS',180,480,24,'#fff',t,E.v26-.2,{w:330});
  if(t>E.v23-.2)slam('23 NUEVOS',180,520,30,CYN,t,E.v23,{st:INK,sw:6,sh:'rgba(95,243,255,.7)'})}
// ---------- S3: su masa ----------
function s3(t,u){
  space(t,31,'rgba(255,138,61,.14)');
  TX('CADA UNO PESA',180,56,24,'#fff',t,T[3]+.1,{w:330,out:E.may-.4});
  for(let i=0;i<5;i++){const k=eb((t-(E.cin-.2+i*.1))/.3);if(k>0)tr(50+i*65,150,k,0,()=>sun(0,0,13,t))}
  if(t>E.cin-.1){TX('MÁS DE 5 SOLES',180,208,26,GLD,t,E.cin-.1,{w:340,sh:'rgba(255,200,60,.6)'})}
  if(t>E.may-.2){const sp=spring(t-E.may,14,5);blackhole(180,300,.7+.35*sp,t,{r:20});TX('EL MAYOR',180,368,22,'#fff',t,E.may-.1,{});
    const n=countV(5,37,t,E.t37-.2,.9);TX('≈ '+Math.round(n)+' SOLES',180,408,30,GLD,t,E.t37-.2,{sh:'rgba(255,138,61,.7)'});if(t>E.t37&&t<E.t37+.6)shock(180,408,t,E.t37,GLD,110,3,.6)}
  if(t>E.cer-.2){ctx.save();ctx.globalAlpha=eo(cl((t-E.cer+.2)/.4,0,1));earth(60,500,16);ctx.restore();
    const L=eo(cl((t-E.sei+.4)/1.0,0,1));line(78,500,lerp(78,290,L),500,'rgba(255,255,255,.6)',2);dormant(305,500,11,t,null,eo(cl((t-E.cer+.2)/.4,0,1)));
    if(t>E.sei-.2)TX('650 AÑOS LUZ',185,468,20,CYN,t,E.sei-.2,{w:260})}}
// ---------- S4: cómo los delatan ----------
function s4(t,u){
  space(t,40,'rgba(122,92,255,.18)');
  TX('¿POR QUÉ DORMIDOS?',180,60,24,'#fff',t,T[4]+.1,{w:340,out:E.del-.3});
  const cx=180,cy=300,wob=win(t,E.del,E.del+9)>0?1:0;
  const ang=t*1.3,rx=95,ry=60;
  const bx=cx+Math.sin(t*1.3)*7*wob,by=cy+Math.cos(t*1.3)*5*wob;
  if(t>E.dev-.2){const k=eb((t-E.dev+.2)/.4);ctx.save();ctx.globalAlpha=k;ctx.restore()}
  dormant(bx,by,24,t,null);
  const sx=cx+Math.cos(ang)*rx,sy=cy+Math.sin(ang)*ry;
  ctx.save();ctx.setLineDash([4,6]);ctx.globalAlpha=.4;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,TAU);ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke();ctx.restore();
  starS(sx,sy,11,'#ffc83d');
  if(t>E.tir-.1){line(sx,sy,bx,by,'rgba(95,243,255,.7)',2,'butt');shock(bx,by,t,E.tir,CYN,90,3,.6)}
  if(t>E.dev-.2)TX('NO DEVORAN NADA',180,430,22,'#fff',t,E.dev-.2,{w:330,out:E.del-.3});
  if(t>E.bri-.2){tag('NO BRILLAN',180,470,14,PNK,'#fff',t,E.bri-.2,{out:E.del-.3});}
  if(t>E.del-.2){TX('LOS DELATA SU',180,440,22,'#fff',t,E.del-.2,{w:330});TX('ESTRELLA COMPAÑERA',180,476,24,CYN,t,E.com-.3,{w:340,sh:'rgba(95,243,255,.6)'});if(t>E.com&&t<E.com+.6)shock(sx,sy,t,E.com,CYN,70,3,.5)}}
// ---------- S5: planetas y espectros ----------
function s5(t,u){
  space(t,52,'rgba(95,243,255,.14)');
  TX('POSIBLES PLANETAS',180,56,25,'#fff',t,T[5]+.1,{w:340,out:E.cts-.3});TX('FUERA DEL SISTEMA SOLAR',180,92,15,CYN,t,E.sol-.6,{w:340,out:E.cts-.3});
  const cx=180,cy=230;starS(cx,cy,16,'#ffc83d');
  const cols=['#ff8a3d','#5ff3ff','#ff4fa3','#7fa0ff','#9be564','#ffd54f'];
  for(let i=0;i<6;i++){const r=40+i*22,k=eb((t-(E.mil+.1+i*.12))/.4);if(k<=0)continue;ctx.save();ctx.globalAlpha=.3*k;circ(cx,cy,r,null,'#fff',1);ctx.restore();const a=t*(.9-i*.1)+i*1.7;planetS(cx+Math.cos(a)*r*k,cy+Math.sin(a)*r*.55*k,3.5+(i%3)*1.5,cols[i],i==3)}
  if(t>E.mil-.2)TX('VARIOS MILES',180,330,24,GLD,t,E.mil-.2,{w:330,out:E.cts+3,sh:'rgba(255,200,60,.6)'});
  if(t>E.cts-.2){TX('CIENTOS',100,372,22,'#fff',t,E.cts-.2,{});if(t>E.con-.2)TX('CASI CONFIRMADOS',230,372,15,GLD,t,E.con-.2,{w:200});
    if(t>E.con){for(let i=0;i<4;i++){const k=eb((t-(E.con+i*.1))/.3);if(k>0)tr(60+i*60,408,k,0,()=>{circ(0,0,11,'#1c6a3a','#9be564',2);line(-5,0,-1,5,'#fff',2.4);line(-1,5,6,-5,'#fff',2.4)})}}}
  if(t>E.sie-.2){const n=countV(0,7000000000,t,E.sie,E.esp-E.sie+.4);TX(fmtN(Math.round(n)),180,458,27,PNK,t,E.sie-.2,{sh:'rgba(255,79,163,.6)'});
    const g=ctx.createLinearGradient(40,0,320,0);['#7a00ff','#2a6bff','#2fe0ff','#4cff7a','#ffe23a','#ff8a3a','#ff2a2a'].forEach((c,i)=>g.addColorStop(i/6,c));
    const w=280*eo(cl((t-E.esp+.3)/.6,0,1));ctx.fillStyle=g;rr(40,486,Math.max(2,w),16,6);ctx.fill();TX('ESPECTROS DE LUZ',180,526,14,'#fff',t,E.esp-.2,{})}}
// ---------- S6: solo la mitad ----------
function s6(t,u){
  space(t,63,'rgba(122,92,255,.22)');
  const cx=180,cy=300;
  spiral(cx,cy,1.15,t,1,300);
  // mitad derecha en sombra
  ctx.save();ctx.globalAlpha=.7*eo(cl((t-E.mit2+.2)/.5,0,1));ctx.fillStyle='#05030f';ctx.fillRect(cx,0,200,640);ctx.restore();
  if(t>E.mit2-.2){ctx.save();ctx.setLineDash([5,5]);line(cx,130,cx,470,'rgba(255,255,255,.55)',2);ctx.restore()}
  if(t>E.mit2-.2)slam('SOLO LA MITAD',180,70,34,GLD,t,E.mit2,{st:INK,sw:7,sh:'rgba(255,200,60,.8)'});if(t>E.gai2)TX('DE LO QUE GAIA VIO',180,112,18,'#fff',t,E.gai2-.1,{w:330});
  if(t>E.map-.2)tag('UN MAPA ENORME',180,500,15,CYN,INK,t,E.map-.2,{out:E.cam+.3});
  if(t>E.cam){const q=eb((t-E.cam)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#2a1a5a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=VIO;ctx.lineWidth=2.6;ctx.stroke();txt('NUESTRA',0,-18,26,'#fff',{wt:'900'});txt('GALAXIA',0,16,26,GLD,{wt:'900'})});if(t<E.cam+.6)shock(180,235,t,E.cam,VIO,130,4,.6)}}
// ---------- S7: cierre ----------
function s7(t,u){
  space(t,74,'rgba(255,79,163,.16)');
  spiral(180,200,.6,t,.9,200);
  const s=1+.05*Math.sin(t*3);tr(180,200,spring(t-T[7],12,5)*s,0,()=>{glow(0,0,110,'rgba(255,200,60,.4)');txt('?',0,14,140,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(255,200,60,.8)'})});
  TX('¿QUÉ TE GUSTARÍA',180,376,22,'#fff',t,T[7]+.3,{w:330,out:E.com2});TX('QUE ENCONTRARAN?',180,410,23,GLD,t,E.enc-.3,{w:330,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:GLD}});
