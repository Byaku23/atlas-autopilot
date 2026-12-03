// ===== UNESCO 2026: tradiciones vivas — escenas =====
// S0 gancho: la alfombra que se pisa
function s0(t){
  fondo(t);
  const sc=eo(nb(E.a_pis+.05,E.a_pis+1.4,t))*.28;
  alfombra(180,334,140,t,{rot:t*.05,scat:sc});
  // dos pisadas que caen
  const paso=(x,y,fl,t0)=>{if(t<t0-.35)return;const k=eo(nb(t0-.35,t0,t));ctx.save();pie(x,lerp(y-200,y,k),lerp(2,1.15,k),fl,cl(k*2));ctx.restore();if(t>t0)shock(x,y,t,t0,'rgba(255,243,221,.9)',70,5,.6)};
  paso(138,356,1,E.a_pis);paso(224,300,-1,E.a_pis+.35);
  if(t>E.a_pis)burst(180,330,t,E.a_pis,[PNK,ORA,GOLD,TUR],30,150,1.2,4);
  TX('UNA ALFOMBRA',180,96,34,WHT,t,-.6,{w:340,out:E.a_ya-.25});
  TX('PARA PISARLA',180,142,40,GOLD,t,-.45,{w:340,out:E.a_ya-.25});
  TX('YA ES PATRIMONIO',180,96,32,WHT,t,E.a_ya-.05,{w:340});
  TX('DE LA HUMANIDAD',180,142,32,GOLD,t,E.a_pat+.3,{w:340});
  if(t>E.a_pat)sello('UNESCO 2026',180,492,24,GOLD,t,E.a_pat);
}
// S1 China; no pirámides ni catedrales
function s1(t){
  fondo(t,'#1d1240','#5a1f52',{seed:7});
  const a=1-nb(E.b_pir-.45,E.b_pir-.15,t);
  if(a>.01){ctx.save();ctx.globalAlpha=a;
    const k=pop_(E.b_une-.65,t);tr(180,310,k,0,()=>{circ(0,0,92,BLU,INK,4);ctx.strokeStyle='rgba(255,243,221,.45)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,0,Math.abs(Math.cos(t*.6+i*.8))*92,92,0,0,7);ctx.stroke()}line(-92,0,92,0,'rgba(255,243,221,.45)',2);line(-80,-46,80,-46,'rgba(255,243,221,.45)',2);line(-80,46,80,46,'rgba(255,243,221,.45)',2)});
    if(t>E.b_chi-.3){const d=eb(nb(E.b_chi-.3,E.b_chi+.1,t));pin(214,lerp(90,300,d),1.3,PNK);if(t>E.b_chi){shock(214,300,t,E.b_chi,'rgba(255,210,63,.9)',80,5,.8);T2('XIAMEN, CHINA',180,442,20,GOLD)}}
    if(t>E.b_sem)T2('DICIEMBRE 2026',180,476,18,CRM);
    ctx.restore()}
  const b=nb(E.b_pir-.4,E.b_pir-.1,t);
  if(b>.01){ctx.save();ctx.globalAlpha=b;
    const k1=pop_(E.b_pir-.3,t),k2=pop_(E.b_cat-.3,t);
    tr(96,330,k1,0,()=>{poly([[0,-76],[78,56],[-78,56]],'#e9b85a',INK,4);poly([[0,-76],[78,56],[16,56]],'#b9873a',INK,3);for(let i=1;i<5;i++){const w=i*15.6;line(-w,-76+i*26.4,w,-76+i*26.4,'rgba(28,6,32,.45)',2)}});
    if(k2>0)tr(266,330,k2,0,()=>{rr(-34,-20,68,76,3);ctx.fillStyle='#d8d3e8';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();[-46,30].forEach(x=>{rr(x,-54,16,110,2);ctx.fillStyle='#bdb6d6';ctx.fill();ctx.stroke();poly([[x-2,-54],[x+8,-88],[x+18,-54]],VIO,INK,3.4)});poly([[-34,-20],[0,-56],[34,-20]],VIO,INK,3.4);circ(0,-8,11,TUR,INK,3);rr(-12,22,24,34,11);ctx.fillStyle=INK;ctx.fill()});
    cruz(96,330,56,t,E.b_pir+.25);cruz(266,330,56,t,E.b_cat+.2);ctx.restore()}
  TX('LA UNESCO',180,96,36,GOLD,t,E.b_une-.15,{w:340,out:E.b_pir-.5});
  TX('LO DECIDIÓ',180,142,32,WHT,t,E.b_une+.5,{w:340,out:E.b_pir-.5});
  TX('NO SON PIRÁMIDES',180,96,30,WHT,t,E.b_pir-.35,{w:340});
  TX('NI CATEDRALES',180,142,34,PNK,t,E.b_cat-.2,{w:340});
}
// S2 patrimonio inmaterial + 4 ámbitos
function s2(t){
  fondo(t,'#2a0f33','#4a1a6b',{seed:9});
  const a=1-nb(E.c_fie-.45,E.c_fie-.1,t);
  if(a>.01){ctx.save();ctx.globalAlpha=a;
    const gone=nb(E.c_toc-.2,E.c_toc+.2,t);
    ctx.save();ctx.globalAlpha=a*(1-.55*gone);alfombra(180,318,70,t,{rot:t*.3});ctx.restore();
    glow(180,318,120,'rgba(46,230,200,'+(.18+.35*gone)+')');
    const hx=t<E.c_toc?lerp(20,128,eo(nb(E.c_inm,E.c_toc,t))):lerp(128,236,eio(nb(E.c_toc,E.c_toc+.6,t)));
    mano(hx,345,1.7,'#c98d63',1.5);
    if(t>E.c_toc)shock(180,318,t,E.c_toc,'rgba(46,230,200,.9)',120,5,.9);
    if(t>E.c_viv){for(let i=0;i<5;i++){const k=pop_(E.c_viv+i*.1,t);if(k>0)tr(72+i*54,455,k*.75,0,()=>persona(0,0,1,[PNK,TUR,GOLD,ORA,VIO][i],t,i))}}
    ctx.restore()}
  const it=[['FIESTAS',E.c_fie,100,262,PNK],['OFICIOS',E.c_ofi,260,262,TUR],['MÚSICA',E.c_mus,100,414,GOLD],['RECETAS',E.c_rec,260,414,ORA]];
  it.forEach((d,i)=>{const k=pop_(d[1]-.15,t,.35);if(k<=0)return;tr(d[2],d[3],k,wob(t-d[1],14,4)*.08,()=>{tarjeta(0,0,138,140,d[4]);
    if(i==0){alfombra(0,-16,40,t,{rot:t})}
    if(i==1){cesta(0,-12,.68)}
    if(i==2){nota(-24,-14,1.5,PNK);nota(24,-26+Math.sin(t*6)*5,1.5,VIO)}
    if(i==3){olla(0,-6,.72,t)}
    T2(d[0],0,58,19,WHT)});if(t>d[1])shock(d[2],d[3],t,d[1],'rgba(255,243,221,.8)',90,4,.6)});
  TX('ES PATRIMONIO',180,96,30,WHT,t,E.c_inm-.5,{w:340,out:E.c_toc-.5});
  TX('INMATERIAL',180,144,42,TUR,t,E.c_inm-.1,{w:340,out:E.c_toc-.5});
  TX('NO SE PUEDE TOCAR',180,96,30,WHT,t,E.c_toc-.35,{w:340,out:E.c_viv-.2});
  TX('VIVE EN LA GENTE',180,96,32,GOLD,t,E.c_viv-.1,{w:340,out:E.c_fie-.3});
  TX('PUEDE SER...',180,96,30,WHT,t,E.c_fie-.2,{w:340});
}
// S3 México: tres pueblos
function s3(t){
  fondo(t,'#0f3d2e','#6b1f4a',{seed:11});
  const D=[['HUAMANTLA','Tlaxcala',180,250,PNK],['URIANGATO','Guanajuato',96,366,ORA],['PATAMBAN','Michoacán',264,366,TUR]];
  D.forEach((d,i)=>{const t0=E.d_tres+i*.22;const k=eb(nb(t0,t0+.35,t));if(k<=0)return;alfombra(d[2],d[3]+12,38,t,{sq:.45,rot:t*.2+i});pin(d[2],lerp(d[3]-160,d[3]+8,k),1.25,d[4]);
    if(t>t0+.25){shock(d[2],d[3]+10,t,t0+.25,'rgba(255,243,221,.8)',60,4,.6);T2(d[0],d[2],d[3]+52,17,WHT);T2(d[1],d[2],d[3]+72,13,GOLD)}});
  TX('EN MÉXICO',180,96,36,WHT,t,E.d_mex-.2,{w:340});
  TX('TRES PUEBLOS',180,144,38,GOLD,t,E.d_tres-.15,{w:340});
}
// S4 la noche que nadie duerme y la procesión
function s4(t){
  const dawn=eio(nb(E.e_due+.4,E.e_paso+.6,t));
  bg(mixc('#0a0b2a','#5a2a5e',dawn),mixc('#22124a','#ff9a56',dawn));
  stars(t,50,5,1-dawn);
  glow(300,215,50,'rgba(255,243,221,'+(.5*(1-dawn))+')');circ(300,215,17,mixc('#fff3dd','#ffd23f',dawn),INK,2.4);
  // casas
  for(let i=0;i<6;i++){const x=i*64-6,h=60+R(i+2)*38;rr(x,300-h,60,h,3);ctx.fillStyle=mixc(['#7a2f5a','#2f5a7a','#7a5a2f'][i%3],'#000000',.15);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();rr(x+20,300-h+18,18,22,8);ctx.fillStyle=GOLD;ctx.fill();ctx.stroke()}
  // calle
  poly([[96,300],[264,300],[372,522],[-12,522]],'#4a3550',INK,3.4);
  const k=nb(E.e_tap-.8,E.e_due,t),sc=eo(nb(E.e_pro+.1,E.e_des+1.2,t))*.8;
  [[180,332,34],[180,388,52],[180,466,74]].forEach((a,i)=>alfombra(a[0],a[1],a[2],t,{sq:.46,k:cl(.12+k*1.5-(2-i)*.2),scat:i==2?sc:i==1?sc*.7:sc*.35,rot:i*.5}));
  // vecinos trabajando de noche
  if(dawn<.99){ctx.save();ctx.globalAlpha=1-dawn;persona(62,420,.95,TUR,t,0,{v:6});persona(300,430,.95,GOLD,t,2,{v:6});persona(86,340,.6,PNK,t,3,{v:6});persona(276,345,.6,ORA,t,4,{v:6});ctx.restore()}
  // procesión que avanza hacia el espectador
  if(t>E.e_paso-.35){const p=eio(nb(E.e_paso-.35,T[5]+.2,t));for(let i=0;i<4;i++){const dx=(i%2?1:-1)*(14+(i>1?26:0));const yy=lerp(268,430,p)-(i>1?24:0),s=lerp(.45,1.05,p)*(i>1?.85:1);persona(180+dx*lerp(.8,1.6,p),yy,s,['#fff3dd','#e63946','#8f5bd9','#fff3dd'][i],t,i,{v:5})}}
  if(t>E.e_des)burst(180,440,t,E.e_des,[PNK,ORA,GOLD,TUR],36,170,1.4,4.5);
  // reloj de la noche
  if(t<E.e_paso){const q=nb(E.e_tap,E.e_due,t);ctx.save();ctx.translate(58,216);circ(0,0,24,CRM,INK,3);line(0,0,Math.sin(q*12.6)*18,-Math.cos(q*12.6)*18,INK,3.4);line(0,0,Math.sin(q*1.05)*12,-Math.cos(q*1.05)*12,PNK,4);ctx.restore()}
  TX('HUAMANTLA',180,96,38,GOLD,t,E.e_hua-.15,{w:340,out:E.e_sola-.35});
  TX('HACE SUS TAPETES',180,142,28,WHT,t,E.e_tap-.35,{w:340,out:E.e_sola-.35});
  TX('EN UNA SOLA NOCHE',180,96,30,WHT,t,E.e_sola-.2,{w:340,out:E.e_noc-.3});
  TX('LA NOCHE QUE',180,96,32,WHT,t,E.e_noc-.15,{w:340,out:E.e_paso-.3});
  TX('NADIE DUERME',180,144,42,GOLD,t,E.e_nad-.15,{w:340,out:E.e_paso-.3});
  TX('Y AL PASAR LA PROCESIÓN',180,96,24,WHT,t,E.e_paso-.2,{w:344});
  TX('SE DESHACEN',180,144,40,GOLD,t,E.e_des-.25,{w:340});
}
// S5 España: alfombras + jota
function s5(t){
  fondo(t,'#4a0d16','#b8431c',{seed:13});
  rays(180,330,t,16,210,'rgba(255,210,63,.18)',1,.2,.09);
  const kj=pop_(E.f_jota-.6,t);
  const ya=lerp(340,436,eio(nb(E.f_jota-.6,E.f_jota-.1,t)));
  alfombra(180,ya,lerp(100,92,nb(E.f_jota-.6,E.f_jota,t)),t,{k:nb(E.f_esp-.3,E.f_alf+.5,t),sq:lerp(1,.45,eio(nb(E.f_jota-.6,E.f_jota-.1,t))),rot:t*.12});
  if(kj>0){const sw=Math.sin((t-E.f_jota)*7)*16;[[112,PNK,1],[248,'#1d3557',-1]].forEach((d,i)=>tr(d[0]+sw*d[2],310,kj*1.45,sw*.006*d[2],()=>persona(0,0,1,d[1],t,i*1.6,{arms:true,skirt:i==0,v:7})));
    for(let i=0;i<4;i++){const f=((t*.7)+i/4)%1;ctx.save();ctx.globalAlpha=(1-f)*kj;nota(60+i*80+Math.sin(t*3+i)*10,300-f*100,1,[GOLD,TUR,CRM,GOLD][i]);ctx.restore()}
    shock(180,320,t,E.f_jota,'rgba(255,210,63,.9)',150,5,.8)}
  TX('ESPAÑA SUMÓ',180,96,34,WHT,t,E.f_esp-.15,{w:340});
  TX('LAS ALFOMBRAS',180,142,32,GOLD,t,E.f_alf-.2,{w:340,out:E.f_jota-.3});
  TX('Y LA JOTA',180,142,42,GOLD,t,E.f_jota-.2,{w:340});
}
// S6 Colombia: río Magdalena
function s6(t){
  bg('#123a5c','#0d6b6b');picado(t,14);
  glow(290,225,60,'rgba(255,210,63,.55)');circ(290,225,20,GOLD,INK,2.4);
  poly([[-20,290],[50,236],[120,280],[200,230],[290,282],[380,244],[380,330],[-20,330]],'#1f6b3a',INK,3);
  rr(-20,318,400,360,0);ctx.fillStyle=BLU;ctx.fill();
  for(let i=0;i<9;i++){const y=332+i*24,o=(t*(30+i*4))%60;ctx.strokeStyle='rgba(255,243,221,.28)';ctx.lineWidth=2.4;ctx.beginPath();for(let x=-60+o;x<400;x+=60){ctx.moveTo(x,y);ctx.quadraticCurveTo(x+12,y-5,x+24,y)}ctx.stroke()}
  const bx=lerp(90,150,nb(T[6],E.g_pec,t)),by=392+Math.sin(t*2)*4;
  persona(bx-34,by-44,.9,CRM,t,0,{v:2});
  ctx.beginPath();ctx.moveTo(bx-86,by-6);ctx.quadraticCurveTo(bx,by+40,bx+88,by-12);ctx.quadraticCurveTo(bx,by+6,bx-86,by-6);ctx.closePath();ctx.fillStyle=BRN;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.6;ctx.stroke();
  // la red se teje
  const kr=nb(E.g_tej-.1,E.g_red+.7,t);
  if(kr>0){line(bx-20,by-50,262,312,INK,5);line(bx-20,by-50,262,312,BRN,2.4);ctx.save();ctx.beginPath();ctx.moveTo(200,330);ctx.lineTo(324,330);ctx.lineTo(296,452);ctx.lineTo(228,452);ctx.closePath();ctx.save();ctx.clip();ctx.fillStyle='rgba(28,6,32,.3)';ctx.fill();red(262,330,124,124,kr,t);ctx.restore();ctx.beginPath();ctx.moveTo(200,330);ctx.lineTo(324,330);ctx.lineTo(296,452);ctx.lineTo(228,452);ctx.closePath();ctx.strokeStyle=CRM;ctx.lineWidth=3;ctx.globalAlpha=cl(kr*2);ctx.stroke();ctx.restore()}
  // peces: crecen (ciclo)
  for(let i=0;i<5;i++){const t0=E.g_cua-.2+i*.18;if(t<t0)continue;const f=((t-t0)*.55+i*.19)%1;const x=30+f*300,y=486-Math.sin(f*Math.PI)*(i%2?26:12)-(i%3)*10;pez(x,y,.7+(i%3)*.18,-Math.cos(f*Math.PI)*.4,[ORA,GOLD,PNK,GOLD,ORA][i])}
  if(t>E.g_pec){pez(lerp(120,250,nb(E.g_pec,E.g_pec+.7,t)),430-Math.sin(nb(E.g_pec,E.g_pec+.7,t)*Math.PI)*120,1.5,lerp(-1,1,nb(E.g_pec,E.g_pec+.7,t)));shock(130,430,t,E.g_pec,'rgba(255,243,221,.9)',60,4,.6)}
  TX('COLOMBIA',180,96,40,GOLD,t,E.g_col-.15,{w:340});
  TX('PESCA DEL RÍO MAGDALENA',180,140,23,WHT,t,E.g_pes-.2,{w:344,out:E.g_tej-.3});
  TX('TEJER LAS REDES',180,140,28,WHT,t,E.g_tej-.15,{w:340,out:E.g_cua-.3});
  TX('Y CONOCER A LOS PECES',180,140,25,WHT,t,E.g_cua-.2,{w:344});
}
// S7 Guatemala: recados mayas
function s7(t){
  fondo(t,'#3a1c0c','#8a3a1c',{seed:17});
  rr(-20,440,400,260,0);ctx.fillStyle='#5a3418';ctx.fill();line(-20,440,380,440,INK,4);
  const kk=pop_(E.h_sal-.3,t);
  const ing=[['#e63946',0],['#9b1d20',1],['#5a3a1c',2],['#ffd23f',3],['#e63946',4]];
  ing.forEach((g,i)=>{const t0=E.h_rec-.1+i*.24;if(t<t0)return;const k=nb(t0,t0+.55,t);const x0=[40,320,60,300,180][i],y0=[240,250,200,210,180][i];const x=lerp(x0,180+(i-2)*8,eio(k)),y=lerp(y0,338,k*k);
    if(k<1){if(i==1){ctx.save();ctx.translate(x,y);ctx.rotate(k*5);poly([[-20,-6],[10,-9],[24,4],[4,8],[-18,6]],g[0],INK,2.6);line(-20,0,-28,-8,GRN,4);ctx.restore()}else if(i==2){ctx.save();ctx.translate(x,y);ctx.rotate(k*6);ctx.beginPath();ctx.ellipse(0,0,13,20,0,0,7);ctx.fillStyle=g[0];ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();line(0,-18,0,18,INK,2);ctx.restore()}else{circ(x,y,15,g[0],INK,3);poly([[x-7,y-14],[x,y-20],[x+7,y-14],[x,y-11]],GRN,INK,2)}}else shock(180,340,t,t0+.55,'rgba(255,210,63,.8)',60,4,.4)});
  olla(180,384,1.55+wob(t-E.h_sal,12,4)*.08,t);
  if(kk>0)glow(180,356,70*kk,'rgba(230,57,70,.5)');
  if(t>E.h_mad-.3){const k=pop_(E.h_mad-.3,t);tr(52,380,k,0,()=>persona(0,0,1.35,VIO,t,0,{skirt:true,v:2}));const k2=pop_(E.h_hij-.3,t);if(k2>0)tr(312,400,k2,0,()=>persona(0,0,1,TUR,t,2,{skirt:true,v:3}));
    const p=nb(E.h_mad,E.h_hij,t);if(p>0&&t<E.h_hij+.4){const x=lerp(60,306,p),y=300-Math.sin(p*Math.PI)*50;glow(x,y,26,'rgba(255,210,63,.9)');flor(x,y,13,GOLD,t*6,PNK)}if(t>E.h_hij)shock(312,376,t,E.h_hij,'rgba(255,210,63,.9)',70,5,.7)}
  TX('GUATEMALA',180,96,40,GOLD,t,E.h_gua-.15,{w:340});
  TX('LOS RECADOS MAYAS',180,140,28,WHT,t,E.h_rec-.2,{w:344,out:E.h_sal-.3});
  TX('SALSAS HEREDADAS',180,140,28,WHT,t,E.h_sal-.15,{w:344,out:E.h_mad-.3});
  TX('DE MADRES A HIJAS',180,140,28,WHT,t,E.h_mad-.15,{w:344});
}
// S8 Brasil: maracatú
function s8(t){
  fondo(t,'#0b3d2c','#1d1240',{seed:19});
  const beat=Math.max(0,Math.sin(t*Math.PI*3.2));
  rays(180,300,t,14,220,'rgba(255,210,63,.14)',1,.3,.1);
  const ks=pop_(E.i_mar-.25,t);if(ks>0)tr(180,258,ks,Math.sin(t*2.4)*.1,()=>sombrilla(0,0,86,t));
  const kp=pop_(E.i_per-.2,t);if(kp>0)tr(180,340,kp*1.25,0,()=>persona(0,0,1,PNK,t,0,{skirt:true,v:5}));
  [[66,432],[294,432],[130,462],[230,462]].forEach((d,i)=>{const k=pop_(E.i_mus-.3+i*.12,t);if(k<=0)return;const h=t>E.i_mus?(i%2?beat:Math.max(0,-Math.sin(t*Math.PI*3.2))):0;tr(d[0],d[1],k,0,()=>{tambor(0,0,.82,h);line(-30,-52+h*20,-6,-32,CRM,5);line(30,-52+h*20,6,-32,CRM,5)});if(h>.9)glow(d[0],d[1]-30,22,'rgba(255,243,221,.5)')});
  if(t>E.i_mar)burst(180,230,t,E.i_mar,[PNK,GOLD,TUR,VIO],30,170,1.2,4);
  if(t>E.i_dan){[52,308].forEach((x,i)=>tr(x,318,pop_(E.i_dan,t),Math.sin(t*5+i*3)*.14,()=>persona(0,0,.9,i?TUR:GOLD,t,i*2,{arms:true,v:7})))}
  TX('BRASIL',180,96,42,GOLD,t,E.i_bra-.15,{w:340});
  TX('EL MARACATÚ',180,142,34,WHT,t,E.i_mar-.2,{w:340,out:E.i_mus-.3});
  TX('MÚSICA Y DANZA',180,142,30,WHT,t,E.i_mus-.15,{w:340,out:E.i_afr-.3});
  TX('AFRICANA E INDÍGENA',180,142,27,WHT,t,E.i_afr-.2,{w:344});
}
// S9 no es concurso; que no desaparezcan
function s9(t){
  fondo(t,'#2a0f33','#1d1240',{seed:21});
  const a=1-nb(E.j_idea-.35,E.j_idea,t);
  if(a>.01){ctx.save();ctx.globalAlpha=a;tr(180,330,pop_(E.j_con-.35,t),wob(t-E.j_bel,12,3)*.2,()=>{poly([[-56,-74],[56,-74],[40,0],[14,20],[14,44],[38,62],[-38,62],[-14,44],[-14,20],[-40,0]],GOLD,INK,4);ctx.beginPath();ctx.arc(-56,-46,24,1.4,4.7);ctx.moveTo(56,-70);ctx.arc(56,-46,24,-1.7,1.7);ctx.strokeStyle=GOLD;ctx.lineWidth=9;ctx.stroke();flor(0,-36,22,CRM,t,ORA)});cruz(180,325,70,t,E.j_bel);ctx.restore()}
  const b=nb(E.j_idea-.2,E.j_idea+.2,t);
  if(b>.01){ctx.save();ctx.globalAlpha=b;
    const xs=[58,180,302],col=[PNK,TUR,GOLD],sz=[1.3,1.15,.95];
    const p=eio(nb(E.j_tra-.3,E.j_des+.4,t))*2;
    xs.forEach((x,i)=>{persona(x,378,sz[i],col[i],t,i*1.4,{v:3});if(p>=i-.05){glow(x,296,34,'rgba(255,210,63,.55)')}});
    const i0=Math.min(1,Math.floor(p)),f=p-i0;const x=lerp(xs[i0],xs[i0+1],f),y=296-Math.sin(f*Math.PI)*56;glow(x,y,40,'rgba(255,140,26,.9)');flor(x,y,20,ORA,t*4,GOLD);
    if(t>E.j_des)shock(302,296,t,E.j_des,'rgba(255,210,63,.9)',120,5,.9);
    T2('QUE PASEN A LA SIGUIENTE',180,478,17,CRM);T2('GENERACIÓN',180,500,17,CRM);ctx.restore()}
  TX('NO ES UN CONCURSO',180,96,30,WHT,t,E.j_con-.4,{w:344,out:E.j_idea-.3});
  TX('DE BELLEZA',180,142,38,PNK,t,E.j_bel-.2,{w:340,out:E.j_idea-.3});
  TX('LA IDEA: QUE NO',180,96,32,WHT,t,E.j_idea-.1,{w:340});
  TX('DESAPAREZCAN',180,144,40,GOLD,t,E.j_des-.3,{w:340});
}
// S10 esparto en urgencia
function s10(t){
  fondo(t,'#4a3410','#2a0f33',{seed:23,pic:false});
  for(let i=0;i<40;i++){const x=R(i+9)*400-20,sw=Math.sin(t*1.4+i)*6;line(x,540,x+sw+(R(i+30)-.5)*40,452-R(i+60)*40,'rgba(217,181,102,.55)',2.4)}
  tr(180,330,pop_(E.k_art-.5,t)*1.25,0,()=>cesta(0,0,1,nb(E.k_art-.3,E.k_urg,t)));
  // manos que tejen y van desapareciendo
  const M=[[62,266,1.9],[298,266,-1.9],[52,382,1.4],[308,382,-1.4]];
  M.forEach((m,i)=>{const gone=i<3?nb(E.k_menos+.15+i*.45,E.k_menos+.55+i*.45,t):0;ctx.save();ctx.globalAlpha=(1-gone)*pop_(E.k_art-.2+i*.1,t);mano(m[0]+Math.sin(t*5+i)*5,m[1]-gone*20,1.15,['#c98d63','#a86c46','#e0ac84','#8a5a3c'][i],m[2]);ctx.restore()});
  if(t>E.k_urg)sello('LISTA DE URGENCIA',180,462,23,PNK,t,E.k_urg,-.08);
  if(t>E.k_urg)shock(180,462,t,E.k_urg,'rgba(239,71,111,.9)',140,5,.9);
  TX('ESPAÑA Y MARRUECOS',180,96,28,WHT,t,E.k_esp-.15,{w:344,out:E.k_menos-.4});
  TX('EL ESPARTO',180,142,40,GOLD,t,E.k_par-.4,{w:340,out:E.k_menos-.4});
  TX('CADA VEZ HAY',180,96,30,WHT,t,E.k_menos-.3,{w:340});
  TX('MENOS MANOS',180,144,40,PNK,t,E.k_menos-.05,{w:340});
}
// S11 pregunta
function s11(t){
  fondo(t,'#2a0f33','#6b1f4a',{seed:25});
  alfombra(180,322,88,t,{rot:t*.18});
  const k=pop_(E.m_tra-.2,t);if(k>0)tr(180,322,k,wob(t-E.m_lis,12,3)*.2,()=>{circ(0,0,40,CRM,INK,4);txt('?',0,20,58,PNK,{wt:'900',al:'center',st:INK,sw:6})});
  if(t>E.m_lis)burst(180,322,t,E.m_lis,[PNK,GOLD,TUR,ORA],30,170,1.2,4.5);
  const C=[['fiesta',60,248,TUR,E.m_pais],['música',300,258,GOLD,E.m_mer],['comida',56,396,ORA,E.m_mer+.25],['oficio',304,402,PNK,E.m_lis]];
  C.forEach((c,i)=>{const q=pop_(c[4],t);if(q>0)tr(c[1],c[2]+Math.sin(t*2+i)*4,q,0,()=>{tarjeta(0,0,82,36,c[3]);txt('¿'+c[0]+'?',0,6,16,INK,{wt:'900',al:'center'})})});
  TX('¿QUÉ TRADICIÓN',180,96,34,WHT,t,E.m_aho,{w:340});
  TX('DE TU PAÍS',180,142,38,GOLD,t,E.m_pais-.3,{w:340});
  TX('MERECE ENTRAR?',180,188,32,WHT,t,E.m_mer-.1,{w:340});
  TG('ESCRÍBELA EN LOS COMENTARIOS',180,468,15,GOLD,INK,t,E.m_cue-.05);
  TG('SÍGUEME PARA MÁS',180,508,15,CRM,INK,t,E.m_sig-.05);
}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11],TRS,{cap:{acc:'#ffd23f'}});
