// ===== Reserva 16 · Mira A — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(255,200,60,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: la gigante roja ----------
function s0(t,u){
  space(t,5,'rgba(255,90,40,.14)');
  earth(50,450,18);
  const k=eo(cl((t-.3)/1.6,0,1));line(70,440,lerp(70,250,k),340-0*k,'rgba(255,255,255,.45)',1.8,'butt');
  redgiant(250,330,50*Math.min(1,spring(t-.2,10,5)),t);
  TX('A UNOS',180,60,20,'#fff',t,E.tre-.6,{w:340,out:E.luz+1.0});
  if(t>E.tre-.3){const n=countV(0,330,t,E.tre,E.luz-E.tre);TX(Math.round(n)+' AÑOS LUZ',180,100,34,GLD,t,E.tre-.3,{sh:'rgba(255,200,60,.7)'})}
  if(t>E.roj-.3)TX('GIGANTE ROJA',180,430,22,'#ff8a5c',t,E.roj-.3,{w:340});
  if(t>E.mir-.3)slam('MIRA A',180,490,34,GLD,t,E.mir,{st:INK,sw:7,sh:'rgba(255,200,60,.8)'});
  if(t>E.con-.3){const st=[[70,200],[110,170],[160,190],[210,160],[260,185],[300,215]];ctx.save();ctx.globalAlpha=.8*eo(cl((t-E.con+.3)/.6,0,1));ctx.strokeStyle='rgba(95,243,255,.6)';ctx.lineWidth=1.4;ctx.beginPath();st.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();st.forEach(p=>circ(p[0],p[1],3,CYN));ctx.restore();if(t>E.bal-.2)tag('CONSTELACIÓN DE LA BALLENA',180,150,12,CYN,INK,t,E.bal-.2,{})}}
// ---------- S1: llamarada 2023 ----------
function s1(t,u){
  space(t,14,'rgba(255,90,40,.16)');
  const fl=eo(cl((t-E.lla+.3)/.8,0,1));
  redgiant(180,300,80,t);
  if(t>E.lla-.3){glow(250,230,180*fl+20,'rgba(255,230,160,'+(.8*(1-fl*.3))+')');for(let i=0;i<16;i++){const a=-.9+i*.12,r=lerp(80,190,fl);line(180+Math.cos(a)*80,300+Math.sin(a)*80,180+Math.cos(a)*r,300+Math.sin(a)*r,'#ffe9b0',2.4)}shock(250,230,t,E.lla,'#fff',140,4,.8)}
  slam('2023',180,70,48,GLD,t,E.y23,{st:INK,sw:8,sh:'rgba(255,200,60,.8)'});
  if(t>E.lla-.2)TX('LLAMARADA MAGNÉTICA',180,450,24,'#fff',t,E.lla-.2,{w:340});
  if(t>E.rec-.3)tag('BRILLO RÉCORD',180,490,16,PNK,'#fff',t,E.rec-.3,{});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: ALMA y el bucle ----------
function s2(t,u){
  space(t,22,'rgba(95,243,255,.12)');
  // antena ALMA
  const ak=eb((t-T[2]-.1)/.4);tr(70,160,ak,0,()=>{ctx.fillStyle='#e8e8f0';ctx.strokeStyle='#9aa0c0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,34,12,-.5,0,TAU);ctx.fill();ctx.stroke();line(0,10,0,40,'#9aa0c0',4);line(-14,40,14,40,'#9aa0c0',4);line(8,-8,22,-28,'#9aa0c0',2);circ(22,-28,3,CYN)});
  TX('RADIOTELESCOPIO ALMA',180,70,19,'#fff',t,E.alm-.3,{w:340,out:E.buc-.3});if(t>E.v25-.3)slam('2025',250,120,40,GLD,t,E.v25,{st:INK,sw:7,sh:'rgba(255,200,60,.8)'});
  // diagrama sistema solar: sol, órbita de Saturno, bucle de gas
  const cx=180,cy=360,R=110;
  sun(cx,cy,12,t);ctx.save();ctx.setLineDash([4,5]);ctx.globalAlpha=.6;circ(cx,cy,R,null,'#fff',1.4);ctx.restore();
  planetS(cx+R*Math.cos(.6),cy+R*Math.sin(.6),6,'#e6cf8a',true);
  if(t>E.buc-.3){const g=eo(cl((t-E.buc+.3)/(E.sat-E.buc+.2),0,1));ctx.save();ctx.strokeStyle='rgba(255,138,92,.85)';ctx.lineWidth=7;ctx.shadowColor='#ff8a5c';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(cx,cy,R*g,0,TAU);ctx.stroke();ctx.restore();TX('BUCLE DE GAS',180,200,22,'#ff8a5c',t,E.buc-.3,{w:340})}
  if(t>E.sat-.3){TX('HASTA SATURNO',180,500,26,GLD,t,E.sat-.3,{w:340,sh:'rgba(255,200,60,.6)'});shock(cx+R*Math.cos(.6),cy+R*Math.sin(.6),t,E.sat,GLD,50,3,.6)}}
// ---------- S3: campos magnéticos ----------
function s3(t,u){
  space(t,31,'rgba(122,92,255,.2)');
  redgiant(180,290,56,t);
  TX('LOS CAMPOS MAGNÉTICOS',180,66,22,'#fff',t,E.cam-.3,{w:340,out:E.vie-.3,hl:[1],hc:VIO});
  if(t>E.cam-.3){ctx.save();ctx.globalAlpha=eo(cl((t-E.cam+.3)/.6,0,1));ctx.strokeStyle='#b7a3ff';ctx.lineWidth=2.2;for(let i=0;i<6;i++){const rx=80+i*22;ctx.beginPath();ctx.ellipse(180,290,rx,rx*.55,i*.35+t*.15,0,TAU);ctx.stroke()}ctx.restore()}
  if(t>E.vie-.3){TX('DAN FORMA AL VIENTO',180,66,22,GLD,t,E.vie-.3,{w:340});for(let i=0;i<30;i++){const ph=(t*.35+i/30)%1,a=i*.7;circ(180+Math.cos(a)*(60+ph*150),290+Math.sin(a)*(60+ph*150)*.8,2,'rgba(255,200,120,'+(1-ph)+')')}}}
// ---------- S4: carbono, oxígeno, nitrógeno ----------
function s4(t,u){
  space(t,40,'rgba(95,243,255,.12)');
  redgiant(180,200,40,t);
  TX('EL VIENTO ESPARCE',180,66,22,'#fff',t,E.esp-.4,{w:340});
  const at=[['C','#5fc9b0',E.car,100],['O','#ff4fa3',E.oxi,180],['N','#7fa0ff',E.nit,260]];
  at.forEach((a,i)=>{const k=eb((t-a[2]+.3)/.4);if(k>0)tr(a[3],360,k,0,()=>{glow(0,0,40,a[1]+'66');circ(0,0,26,a[1],'#fff',2);txt(a[0],0,10,28,INK,{wt:'900'});shock(0,0,t,a[2],a[1],60,3,.5)});
    const nm=['CARBONO','OXÍGENO','NITRÓGENO'][i];if(k>0)TX(nm,a[3],420,13,a[1],t,a[2]-.3,{w:110})});
  for(let i=0;i<24;i++){const ph=(t*.3+i/24)%1,a=i*.9+.6;circ(180+Math.cos(a)*(50+ph*160),200+Math.sin(a)*(50+ph*150),2,'rgba(255,200,120,'+(1-ph)+')')}}
// ---------- S5: planetas y nosotros ----------
function s5(t,u){
  space(t,52,'rgba(255,79,163,.14)');
  TX('ESOS ELEMENTOS FORMAN',180,66,20,'#fff',t,E.ele-.3,{w:340});
  if(t>E.pla-.3){const k=eb((t-E.pla+.3)/.4);tr(110,250,k,0,()=>{planetS(0,0,30,'#3fae62',false);circ(-8,-8,12,'#1c6fd1')});TX('PLANETAS',110,320,18,CYN,t,E.pla-.3,{w:160})}
  if(t>E.nos-.3){const k=eb((t-E.nos+.3)/.4);tr(250,250,k,0,()=>{circ(0,-34,16,'#ffd2a8','#fff',2);ctx.fillStyle='#ffd2a8';rr(-16,-16,32,60,8);ctx.fill();ctx.fillRect(-14,44,10,36);ctx.fillRect(4,44,10,36);for(let i=0;i<10;i++)circ(-10+R(i)*20,-10+R(i+5)*50,2,[GLD,CYN,PNK][i%3])});TX('Y NOSOTROS',250,350,18,GLD,t,E.nos-.3,{w:160})}
  if(t>E.sem-.3){const q=eb((t-E.sem+.3)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#2a1a5a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=VIO;ctx.lineWidth=2.6;ctx.stroke();txt('SEMBRAR',0,-18,28,'#fff',{wt:'900'});txt('EL COSMOS',0,18,28,GLD,{wt:'900'})})}}
// ---------- S6: cierre ----------
function s6(t,u){
  space(t,74,'rgba(255,79,163,.16)');
  redgiant(90,160,34,t,.9);starS(280,180,9,'#ffc83d');
  const s=1+.05*Math.sin(t*3);tr(180,250,spring(t-T[6],12,5)*s,0,()=>{glow(0,0,110,'rgba(255,200,60,.4)');txt('?',0,14,130,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(255,200,60,.8)'})});
  TX('¿SABÍAS QUE TU CUERPO',180,396,21,'#fff',t,T[6]+.3,{w:340,out:E.com2});TX('VIENE DE UNA ESTRELLA?',180,430,22,GLD,t,E.est-.5,{w:340,out:E.com2});
  btn(180,480,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,480,t,E.com2,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
