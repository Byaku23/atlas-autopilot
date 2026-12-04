// ===== Cartagena: 390 cráneos bajo el anfiteatro =====
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
function s0(t){
  fondo(t,'#121634','#6b3140');
  // suelo en corte
  rr(-20,318,400,340,0);ctx.fillStyle=EARTH;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();
  line(-10,356,370,350,'rgba(255,200,87,.25)',5);
  ctx.beginPath();ctx.ellipse(180,430,160,82,0,0,7);ctx.fillStyle='#2b160f';ctx.fill();ctx.stroke();
  glow(180,430,170,'rgba(255,200,87,'+(.16+.2*nb(E.a_cra,E.a_cra+.3,t))+')');
  const k=1+wob(t-E.a_cra,13,4)*.07;tr(180,430,k,0,()=>{monton(-130,-52,260,40,16,.95,11);monton(-135,-18,270,48,22,1.15,23)});
  // el anfiteatro cae encima al decir "construyera"
  const d=t<E.a_con?0:spring(t-E.a_con,14,6);
  const yA=t<E.a_est?318:t<E.a_con?lerp(318,180,eio(nb(E.a_est,E.a_con-.1,t))):lerp(180,318,Math.min(1.05,d));
  anfiteatro(180,yA,300);
  if(t>E.a_con){shock(180,320,t,E.a_con,'rgba(241,230,204,.9)',190,7,.7);burst(60,320,t,E.a_con,['#a8765a',BONE],18,120,.9,3.4);burst(300,320,t,E.a_con,['#a8765a',BONE],18,120,.9,3.4)}
  TX('CASI 400 CRÁNEOS',180,78,34,GOLD,t,-.6,{w:344,out:E.a_est-.2});
  TX('BAJO UN ANFITEATRO',180,118,27,WHT,t,-.4,{w:344,out:E.a_est-.2});
  TX('YA ESTABAN AHÍ',180,78,34,WHT,t,E.a_est-.05,{w:344});
  TX('ANTES QUE ÉL',180,120,36,GOLD,t,E.a_ant,{w:344});
}
function s1(t,u){
  const z=eio(nb(T[1]-.2,E.b_car+.7,t));
  const c={lon:lerp(-3.5,-.98,z),lat:lerp(40,37.6,z),s:Math.exp(lerp(Math.log(9),Math.log(22),z))};
  mapaTextura(TEX,c,{dim:.16,sat:1.2});
  const [px,py]=mapaPunto(c,-.98,37.6);
  const d=eb(nb(E.b_car-.2,E.b_car+.15,t));
  if(d>0){pin(px,lerp(py-220,py,d),1.35,RED);if(t>E.b_car){shock(px,py,t,E.b_car,'rgba(255,200,87,.95)',90,5,.8);circ(px,py,5+Math.sin(t*6)*2,GOLD,INK,2)}}
  TX('CARTAGENA',180,90,44,GOLD,t,E.b_car-.1,{w:344});
  TX('ESPAÑA',180,134,30,WHT,t,E.b_esp-.1,{w:340});
  // hoja de calendario
  const k=pop_(E.b_anu-.3,t);if(k>0)tr(180,448,k,wob(t-E.b_sem,12,4)*.09,()=>{tarjeta(0,0,190,106,BONE);rr(-95,-53,190,34,12);ctx.fillStyle=RED;ctx.fill();ctx.stroke();T2('SE ANUNCIÓ',0,-29,18,WHT);txt('2 DIC 2026',0,28,32,INK,{wt:'900',al:'center'})});
}
function s2(t){
  fondo(t,'#2b160f','#5a3322',{s:0,seed:8});
  // cuadrícula de excavación
  const x0=55,y0=178,w=250,h=200;rr(x0,y0,w,h,6);ctx.fillStyle='#432416';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();
  const rv=nb(E.c_jun-.2,E.c_acc+.5,t);ctx.save();rr(x0,y0,w,h,6);ctx.clip();monton(x0+20,y0+22,w-40,h-44,44,1.05,41,rv);ctx.restore();
  for(let i=1;i<5;i++)line(x0+i*w/5,y0,x0+i*w/5,y0+h,'rgba(241,230,204,.55)',1.4);for(let j=1;j<4;j++)line(x0,y0+j*h/4,x0+w,y0+j*h/4,'rgba(241,230,204,.55)',1.4);
  // brocha que barre
  if(t<E.c_cin-.2){const bx=x0+30+rv*190+Math.sin(t*9)*20,by=y0+50+rv*100;ctx.save();ctx.translate(bx,by);ctx.rotate(-.6+Math.sin(t*9)*.25);rr(-7,-56,14,50,6);ctx.fillStyle='#b9763a';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();rr(-16,-8,32,26,3);ctx.fillStyle=GOLD;ctx.fill();ctx.stroke();for(let i=-2;i<3;i++)line(i*6,2,i*6,18,INK,1.4);ctx.restore()}
  // cotas
  const a=eo(nb(E.c_cin-.15,E.c_cin+.3,t)),b=eo(nb(E.c_cua-.15,E.c_cua+.3,t));
  if(a>0){line(x0,y0-16,x0+w*a,y0-16,GOLD,4);line(x0,y0-24,x0,y0-8,GOLD,4);if(a>.9){line(x0+w,y0-24,x0+w,y0-8,GOLD,4);T2('5 m',180,y0-24,24,GOLD)}}
  if(b>0){line(x0+w+16,y0,x0+w+16,y0+h*b,GOLD,4);line(x0+w+8,y0,x0+w+24,y0,GOLD,4);if(b>.9){line(x0+w+8,y0+h,x0+w+24,y0+h,GOLD,4);T2('4 m',x0+w+22,y0+h+28,22,GOLD)}}
  // capas
  const C=['#8a5236','#6e3f2a','#573022'];C.forEach((c,i)=>{const k=pop_(E.c_cap-.2+i*.18,t);if(k<=0)return;tr(180,422+i*34,k,0,()=>{rr(-125,-15,250,30,6);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();for(let j=0;j<7;j++)craneo(-102+j*34,1,.52,(R(j+i*9)-.5))})});
  TX('SALIERON EN JUNIO',180,86,31,WHT,t,E.c_jun-.7,{w:344,out:E.c_acc-.15});
  TX('CASI POR ACCIDENTE',180,86,30,GOLD,t,E.c_acc-.05,{w:344,out:E.c_cin-.6});
  TX('VARIAS CAPAS DE HUESOS',180,86,25,WHT,t,E.c_cin-.2,{w:344});
}
function s3(t){
  fondo(t,'#121634','#4a2236',{seed:12});
  // mosaico de 390 puntos
  const k=eo(nb(E.d_390-.1,E.d_hum+.2,t)),n=Math.round(390*k);
  for(let i=0;i<n;i++){const x=24+(i%26)*12.5,y=190+Math.floor(i/26)*12.2;circ(x,y,4.6,BONE,INK,1.2);circ(x-1.6,y-.6,1.1,INK,null,0);circ(x+1.6,y-.6,1.1,INK,null,0)}
  T2(fmtN(Math.round(390*k),0),180,134,76,GOLD);
  if(t>E.d_hum-.2)TG('CRÁNEOS HUMANOS',180,164,17,BONE,INK,t,E.d_hum-.2);
  const h=pop_(E.d_22-.2,t);if(h>0)tr(180,430,h,wob(t-E.d_cab,13,4)*.07,()=>{tarjeta(0,0,260,90,TER);craneoCaballo(-70,0,1.35,.15);T2('22',34,8,48,WHT);T2('DE CABALLO',40,32,15,BONE)});
  if(t>E.d_con){const p=Math.floor(t*3)%4;sello('EL CONTEO SIGUE'+'.'.repeat(p),180,502,20,GOLD,t,E.d_ter-.35)}
  if(t>E.d_390)shock(180,300,t,E.d_390,'rgba(255,200,87,.7)',200,5,.8);
}
function s4(t){
  fondo(t,'#10243a','#3a1f2e',{seed:15});
  for(let i=0;i<5;i++){const k=pop_(T[4]-.15+i*.14,t);if(k<=.02)continue;const x=56+i*62;tr(x,320+(i%2)*10+wob(t-E.e_hom,12,4)*9,k*1.35,0,()=>soldado(0,0,1,[TER,'#8a5a9a','#2f6f8f','#9a7a2a','#7a3a3a'][i],{sinCasco:true}))}
  TX('LA MAYORÍA ERAN',180,92,31,WHT,t,E.e_obs-.7,{w:344});
  TX('HOMBRES JÓVENES',180,140,34,GOLD,t,E.e_hom-.1,{w:344});
  const a=pop_(E.e_20-.15,t);if(a>0)tr(96,454,a,0,()=>{tarjeta(0,0,100,76,BONE);txt('20',0,17,46,INK,{wt:'900',al:'center'})});
  const b=pop_(E.e_35-.15,t);if(b>0)tr(264,454,b,0,()=>{tarjeta(0,0,100,76,BONE);txt('35',0,17,46,INK,{wt:'900',al:'center'})});
  if(b>.05){line(150,454,lerp(150,210,eo(b)),454,GOLD,6);T2('AÑOS',180,500,20,WHT)}
  TG('PRIMERAS OBSERVACIONES',180,196,13,TER,WHT,t,E.e_obs-.1);
}
function s5(t){
  fondo(t,'#1a1030','#5a2a24',{seed:17});
  const q=pop_(E.f_cua-.3,t);
  if(t<E.f_mon-.25){if(q>0)tr(180,300,q,Math.sin(t*3)*.08,()=>{circ(0,0,86,TER,INK,5);T2('?',0,36,104,BONE)})}
  else{const k=nb(E.f_mon-.25,E.f_mon+.5,t);glow(180,270,150,'rgba(255,200,87,.35)');rays(180,270,t,12,150,'#ffc857',.14,16,.2);tr(180,270,eb(k),0,()=>moneda(0,0,70,t,{sx:Math.cos((1-eo(k))*9)}));if(t>E.f_mon)burst(180,270,t,E.f_mon,[GOLD,BONE],24,150,1,3.6)}
  const a=pop_(E.f_pie-.15,t);if(a>0){tr(52,300,a*1.2,-.18,()=>anfora(0,0,1));tr(308,300,a*1.2,.18,()=>anfora(0,0,1))}
  // línea del tiempo
  if(t>E.f_2200-.4){const p=eo(nb(E.f_2200-.4,E.f_2200+.5,t));line(36,438,36+288*p,438,BONE,5);circ(324,438,8,TUR,INK,3);T2('HOY',324,466,15,TUR);if(p>.9){circ(36,438,10,GOLD,INK,3);T2('HACE ~2.200 AÑOS',116,482,17,GOLD)}}
  TX('¿CUÁNDO PASÓ?',180,98,36,WHT,t,E.f_cua-.1,{w:344,out:E.f_mon-.45});
  TX('UNA MONEDA',180,92,34,WHT,t,E.f_mon-.2,{w:344});
  TX('DE CARTAGO',180,140,38,GOLD,t,E.f_car-.1,{w:344});
}
function ciudad(t){
  bg('#233a6e','#d98a55');circ(290,180,26,'#ffe3a0',null,0);
  ctx.fillStyle='#1c5a7a';ctx.fillRect(-20,420,400,240);for(let i=0;i<6;i++)line(20+i*62+Math.sin(t*2+i)*8,440+(i%3)*22,50+i*62+Math.sin(t*2+i)*8,440+(i%3)*22,'rgba(241,230,204,.55)',3);
  poly([[-20,424],[60,300],[180,270],[300,310],[380,424]],'#8a5236',INK,3.4);
  for(let i=0;i<6;i++){const x=76+i*36,h=34+R(i+4)*30,y=292+Math.abs(i-2.5)*8;rr(x,y-h,30,h+18,2);ctx.fillStyle=i%2?'#e8c88a':'#d9a066';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();rr(x+11,y-h+10,8,13,3);ctx.fillStyle=INK;ctx.fill()}
  // muralla
  rr(22,352,316,62,3);ctx.fillStyle='#c9a574';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();for(let i=0;i<13;i++){rr(24+i*24.4,340,15,14,2);ctx.fill();ctx.stroke()}
  rr(160,374,40,40,18);ctx.fillStyle='#3a1a18';ctx.fill();ctx.stroke();
}
function s6(t){
  const hit=wob(t-E.g_tom,22,5)*7;ctx.save();ctx.translate(hit,0);ciudad(t);ctx.restore();
  // tropas romanas que avanzan
  if(t>E.g_gen-.4){const p=eo(nb(E.g_gen-.4,E.g_tom,t));for(let i=0;i<4;i++)soldado(lerp(-90,138,p)-i*36,458+(i%2)*10,.9,'#a3262c',{arma:true,escudo:'#7a1a22'})}
  if(t>E.g_tom){burst(180,386,t,E.g_tom,['#ff9a3c','#ffd23f','#a8765a'],34,170,1.3,5);smoke(150,330,t,E.g_tom,24,'60,40,40',3);smoke(235,320,t,E.g_tom+.2,22,'60,40,40',3)}
  TX('ERA LA GRAN CAPITAL',180,86,28,WHT,t,E.g_cap-.9,{w:344,out:E.g_209-.45});
  TX('DE CARTAGO EN ESPAÑA',180,126,26,GOLD,t,E.g_cap-.1,{w:344,out:E.g_209-.45});
  if(t>E.g_209-.15)sello('209 a. C.',180,100,42,GOLD,t,E.g_209);
  TX('ESCIPIÓN LA TOMA',180,176,30,WHT,t,E.g_esc-.1,{w:344});
}
function s7(t){
  fondo(t,'#2b160f','#5a3322',{s:0,seed:19});
  const k=eo(nb(T[7]-.3,E.h_his+.5,t)),h=270*k;
  rr(58,170,244,Math.max(20,h),6);ctx.fillStyle='#efdfb4';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
  for(let i=0;i<10;i++){const y=202+i*23;if(y>170+h-14)break;line(80,y,80+190+R(i+3)*22-12,y,'rgba(60,30,15,.55)',5)}
  [170,170+h].forEach(y=>{rr(44,y-12,272,24,12);ctx.fillStyle=TER;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke()});
  if(t>E.h_bru-.15)sello('¡BRUTAL!',180,306,48,RED,t,E.h_bru);
  if(t>E.h_bru)shock(180,306,t,E.h_bru,'rgba(229,72,77,.9)',190,7,.7);
  TX('LOS HISTORIADORES',180,86,29,WHT,t,E.h_his-.3,{w:344});
  TX('ANTIGUOS CUENTAN',180,126,29,GOLD,t,E.h_his+.5,{w:344});
  TG('POLIBIO Y TITO LIVIO',180,484,17,BONE,INK,t,E.h_his+.9);
}
function lupa(x,y,r){ctx.save();line(x+r*.7,y+r*.7,x+r*1.6,y+r*1.6,INK,20);line(x+r*.7,y+r*.7,x+r*1.6,y+r*1.6,'#b9763a',12);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle='rgba(120,200,255,.22)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.stroke();ctx.strokeStyle=GOLD;ctx.lineWidth=6;ctx.stroke();ctx.restore()}
function s8(t){
  fondo(t,'#10243a','#2a1a40',{seed:21});
  const g=1-nb(E.i_fec-.45,E.i_fec-.1,t);
  if(g>.01){ctx.save();ctx.globalAlpha=g;craneo(180,300,4.2,Math.sin(t)*.05);lupa(150+Math.sin(t*2)*60,286+Math.cos(t*1.6)*30,54);ctx.restore();if(t>E.i_pro)sello('SIN PROBAR',180,430,34,RED,t,E.i_pro)}
  const it=[['¿FECHA DE LOS CRÁNEOS?',E.i_fec,250],['¿CÓMO MURIERON?',E.i_mur-.5,372]];
  it.forEach((d,i)=>{const k=pop_(d[1]-.15,t);if(k<=0)return;tr(180,d[2],k,0,()=>{tarjeta(0,0,310,92,BONE);if(i==0)craneo(-112,2,1.5);else{T2('?',-112,18,52,TER)}txt(d[0],30,-4,i?18:15,INK,{wt:'900',al:'center'});txt('AÚN NO SE SABE',30,26,17,RED,{wt:'900',al:'center'})})});
  TX('ES LA PRINCIPAL',180,86,31,WHT,t,E.i_hip-.9,{w:344,out:E.i_ojo-.2});
  TX('HIPÓTESIS',180,132,40,GOLD,t,E.i_hip-.1,{w:344,out:E.i_ojo-.2});
  TX('PERO OJO:',180,86,34,RED,t,E.i_ojo-.05,{w:344});
  TX('NO ESTÁ PROBADA',180,132,32,WHT,t,E.i_pro-.4,{w:344});
}
function s9(t){
  fondo(t,'#121634','#6b3140',{seed:25});
  const a=pop_(E.j_cai-.25,t),b=pop_(E.j_pri-.25,t);
  if(a>0)tr(96,316,a,wob(t-E.j_cai,12,4)*.07,()=>{tarjeta(0,0,150,228,TER);soldado(0,-8,1.35,'#2f6f8f',{arma:true,escudo:'#9a7a2a'});T2('¿CAÍDOS',0,86,21,WHT);T2('EN BATALLA?',0,108,19,GOLD)});
  if(b>0)tr(264,316,b,wob(t-E.j_pri,12,4)*.07,()=>{tarjeta(0,0,150,228,'#4b3a7a');soldado(0,-8,1.35,'#8a7a6a',{sinCasco:true});line(-20,12,20,12,'#d9b566',6);circ(0,12,5,'#d9b566',INK,2);T2('¿PRISIONEROS',0,86,17,WHT);T2('EJECUTADOS?',0,108,19,GOLD)});
  if(t<E.j_cai)craneo(180,320,3.4,wob(t-E.j_cre,10,3)*.2);
  TX('¿TÚ QUÉ CREES?',180,110,38,WHT,t,E.j_cre-.5,{w:344});
  TG('COMENTA TU RESPUESTA',180,468,18,GOLD,INK,t,E.j_com-.05);
  TG('SÍGUEME PARA MÁS',180,506,15,BONE,INK,t,E.j_sig-.05);
}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9],TRS,{cap:{acc:'#ffc857'}});
