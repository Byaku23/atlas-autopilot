// ===== Voyager 1: un día luz — escenas =====
const lineaPunt=(x0,y0,x1,y1,col,k,lw=2.4,dash=[6,5],t=0)=>{ctx.save();ctx.setLineDash(dash);ctx.lineDashOffset=-t*10;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(lerp(x0,x1,k),lerp(y0,y1,k));ctx.stroke();ctx.restore()};

// S0 gancho: la nave que se quedó muda
function s0(t){
  cielo(t,{seed:2});
  const EX=64,EY=330,VX=292,VY=330;
  const k=eio(nb(E.h_grit,E.h_lleg+.3,t));
  tierra(EX,EY,28,t);
  const mudo=t>E.h_muda;
  // la sonda: grande al inicio, se aleja a su sitio
  const e0=eo(nb(0,1.6,t));
  const sx=lerp(180,VX,e0),sy=lerp(300,VY,e0),ss=lerp(1.9,.95,e0);
  const flick=mudo?(Math.sin(t*60)>.2?1:.35):1;
  ctx.save();ctx.globalAlpha=flick;sonda(sx,sy,ss,0,t,{glow:!mudo});ctx.restore();
  if(!mudo&&t>1.4)ondas(VX-26,VY,t,rgba(GOLD,.9),-1,3,1,50);
  if(t>E.h_grit-.2){lineaPunt(EX+34,EY,VX-40,VY,rgba(CY,.55),eo(nb(E.h_grit-.2,E.h_grit+.6,t)),2,[6,5],t);
    const px=lerp(EX+34,VX-40,k);if(k>0&&k<1)pulso(px,EY,CY,6,40)}
  if(t>E.h_dia-.2){reloj(180,236,36,nb(E.h_dia-.2,E.h_lleg+.2,t),'24 h',CY)}
  if(mudo){shock(VX,VY,t,E.h_muda,'rgba(255,93,108,.9)',90,5,.9);
    const a=eb(nb(E.h_muda,E.h_muda+.35,t));ctx.save();ctx.globalAlpha=a;ctx.translate(VX,VY-62);ctx.rotate(-.1);ctx.fillStyle=rgba(RED,.95);rr(-34,-14,68,28,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.stroke();txt('. . .',0,6,22,'#fff',{wt:'900',al:'center'});ctx.restore()}
  TX('18 DE NOVIEMBRE',180,96,30,'#fff',t,-.6,{w:340,out:E.h_grit-.3});
  TX('LLEGÓ TAN LEJOS',180,146,34,GOLD,t,E.h_nave-.2,{w:340,out:E.h_grit-.3});
  TX('SI LE GRITAS...',180,96,32,'#fff',t,E.h_grit-.1,{w:340,out:E.h_just-.3});
  TX('TARDA UN DÍA',180,146,40,CY,t,E.h_dia-.2,{w:340,out:E.h_just-.3});
  TX('Y JUSTO ENTONCES',180,96,30,'#fff',t,E.h_just-.1,{w:340});
  TX('SE QUEDÓ MUDA',180,146,40,RED,t,E.h_muda-.25,{w:340});
}

// S1 lanzamiento 1977
function s1(t){
  cielo(t,{seed:5});
  const sx=lerp(120,200,eo(nb(T1_,E.l_77+1,t)));
  const a=eb(nb(E.l_voy-.3,E.l_voy+.4,t));
  ctx.save();ctx.globalAlpha=a;sonda(sx,290,1.9,-.12,t,{glow:true});ctx.restore();
  if(t>E.l_uno)burst(sx-30,290,t,E.l_uno,[GOLD,'#fff',CY],18,70,.8,2.4);
  if(t>E.l_mil-.1){const k=eb(nb(E.l_mil-.1,E.l_mil+.35,t));ctx.save();ctx.globalAlpha=k;rr(96,420,168,52,10);ctx.fillStyle=GOLD;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();ctx.restore();
    const v=Math.round(countV(1960,1977,t,E.l_mil,.9));ctx.save();ctx.globalAlpha=k;txt(String(v),180,456,34,INK,{wt:'900',al:'center'});ctx.restore()}
  if(t>E.l_77)shock(180,446,t,E.l_77,'rgba(255,209,102,.9)',110,5,.9);
  TX('SE LLAMA',180,96,30,'#fff',t,E.l_voy-.3,{w:340});
  TX('VOYAGER 1',180,146,44,GOLD,t,E.l_voy-.1,{w:340});
  TG('LANZADA EN 1977',180,200,16,CY,INK,t,E.l_mil-.15);
}
const T1_=9.85;

// S2 un día luz: reloj + 26 mil millones de km
function s2(t){
  cielo(t,{seed:8});
  streaks(t,10,'rgba(94,224,255,.5)',0,700,70,.35,4);
  const k=nb(E.d_24-.2,E.d_hor+.6,t);
  if(t>E.d_cruz)reloj(180,300,64,t>E.d_24-.2?k:eio(nb(E.d_cruz,E.d_dist,t))*.12,t>E.d_24?'24 h':'',CY);
  if(t>E.d_hor)shock(180,300,t,E.d_hor,'rgba(94,224,255,.9)',120,5,.9);
  if(t>E.d_luz){const a=eb(nb(E.d_luz-.1,E.d_luz+.4,t));ctx.save();ctx.globalAlpha=a*(1-nb(E.d_26-.3,E.d_26,t));rays(180,300,t,12,120,'rgba(94,224,255,.3)',1,.4,.1);ctx.restore()}
  if(t>E.d_26-.1){const v=countV(0,26,t,E.d_26-.1,1.4),a=eb(nb(E.d_26-.1,E.d_26+.3,t));ctx.save();ctx.globalAlpha=a;txt(fmtN(Math.round(v*1000)),180,400,34,'#fff',{wt:'900',al:'center',st:INK,sw:7,sh:'rgba(255,209,102,.6)'});ctx.restore();
    T2('MILLONES DE KM',180,432,20,GOLD)}
  if(t>E.d_km)shock(180,400,t,E.d_km,'rgba(255,209,102,.9)',110,5,.9);
  if(t>E.d_ning)sello('NINGUNO HABÍA LLEGADO',180,476,15,GOLD,t,E.d_ning);
  TX('ACABA DE CRUZAR',180,96,28,'#fff',t,E.d_cruz-.2,{w:340,out:E.d_dist-.3});
  TX('UN DÍA LUZ',180,146,44,CY,t,E.d_luz-.2,{w:340,out:E.d_dist-.3});
  TX('LO QUE RECORRE LA LUZ',180,96,22,'#fff',t,E.d_dist-.15,{w:340});
  TX('EN 24 HORAS',180,140,36,CY,t,E.d_24-.2,{w:340});
}

// S3 escala REAL: Tierra -> Neptuno (4 h) -> Voyager (+20 h)
function s3(t){
  cielo(t,{seed:11});
  const X0=44,XN=44+272*4/24,XV=316,Y=330;
  const px=t<E.e_luna?X0:t<E.e_nep?lerp(X0,XN,eio(nb(E.e_luna,E.e_nep,t))):lerp(XN,XV,eio(nb(E.e_nep,E.e_voy,t)));
  // barra
  const k1=nb(E.e_luna,E.e_nep,t),k2=nb(E.e_nep,E.e_voy,t);
  line(X0,Y,lerp(X0,XN,k1),Y,CY,5);if(k2>0)line(XN,Y,lerp(XN,XV,k2),Y,GOLD,5);
  lineaPunt(X0,Y+14,XV,Y+14,'rgba(255,255,255,.2)',1,1.4,[3,5],t);
  tierra(X0,Y,13,t);
  // Luna casi pegada a la Tierra
  if(t>E.e_luna-.2){const a=eb(nb(E.e_luna-.2,E.e_luna+.3,t));ctx.save();ctx.globalAlpha=a;line(X0+3,Y-14,X0+3,Y-62,'rgba(255,255,255,.6)',1.6);T2('LUNA',X0+6,Y-92,13,'#fff');T2('1,3 s',X0+6,Y-72,16,CY);ctx.restore()}
  // Neptuno
  if(t>E.e_cua-.1){const a=eb(nb(E.e_cua-.1,E.e_cua+.3,t));ctx.save();ctx.globalAlpha=a;planeta(XN,Y,9,'#4d7cff');ctx.restore();T2('NEPTUNO',XN,Y+36,13,'#fff',{a:a});}
  if(t>E.e_nep)T2('4 h',lerp(X0,XN,.5)+2,Y-22,22,CY);
  if(t>E.e_20-.1){T2('+ 20 h',lerp(XN,XV,.5),Y-22,24,GOLD)}
  // Voyager al final de la barra
  const av=.4+.6*eb(nb(E.e_tod-.1,E.e_tod+.4,t));ctx.save();ctx.globalAlpha=av;sonda(XV,Y,.5,0,t,{glow:true});ctx.restore();
  // pulso de luz
  if(t>E.e_luna-.1&&t<E.e_voy+.3)pulso(px,Y,CY,5.5,Math.min(50,(px-X0)));
  if(t>E.e_voy)shock(XV,Y,t,E.e_voy,'rgba(255,209,102,.9)',70,5,.8);
  TX('LA LUZ VIAJA...',180,96,30,'#fff',t,E.e_img-.1,{w:340,out:E.e_cua-.3});
  TX('Y TARDA...',180,146,40,CY,t,E.e_seg-.2,{w:340,out:E.e_cua-.3});
  TX('4 HORAS A NEPTUNO',180,96,28,'#fff',t,E.e_cua-.1,{w:340,out:E.e_tod-.3});
  TX('¿Y A VOYAGER?',180,96,32,'#fff',t,E.e_tod-.1,{w:340});
  TX('20 HORAS MÁS',180,146,40,GOLD,t,E.e_20-.25,{w:340});
  T2('(ESCALA REAL)',180,486,13,'rgba(255,255,255,.55)');
}

// S4 2012 interestelar, 61.000 km/h, 23 W
function s4(t){
  cielo(t,{seed:14});
  const aA=vent(t,E.f_2012-.2,E.f_va-.1),aB=vent(t,E.f_va-.1,E.f_radio-.1),aC=vent(t,E.f_radio-.1,T[5]+1);
  if(aA>.01){ctx.save();ctx.globalAlpha=aA;
    const HX=140,HY=320;heliosfera(HX,HY,118,96,t);sol(HX,HY,13,t);
    const kk=eio(nb(E.f_2012,E.f_int+.3,t));const vx=lerp(HX+10,330,kk),vy=lerp(HY,240,kk);
    sonda(vx,vy,.62,-.3,t,{glow:true});
    if(t>E.f_prim)T2('BURBUJA DEL SOL',HX,HY+118,13,VIO);
    ctx.restore();
    if(t>E.f_int)shock(300,258,t,E.f_int,'rgba(155,123,255,.9)',100,5,.9);
    const y=eb(nb(E.f_2012-.2,E.f_2012+.4,t));if(y>0)sl('2012',270,436,44,GOLD,t,E.f_2012,{});}
  if(aB>.01){ctx.save();ctx.globalAlpha=aB;streaks(t,14,'rgba(255,255,255,.55)',0,1100,90,.6,9);sonda(200,300,1.1,-.05,t,{glow:true});
    const v=countV(0,61000,t,E.f_60-.1,.9);txt(fmtN(Math.round(v)),180,420,40,'#fff',{wt:'900',al:'center',st:INK,sw:7,sh:'rgba(94,224,255,.6)'});T2('KM/H',180,452,20,CY);ctx.restore()}
  if(aC>.01){ctx.save();ctx.globalAlpha=aC;nevera(110,330,1.55);
    const on=eb(nb(E.f_bomb,E.f_bomb+.4,t));bombilla(110,296,1.4,on,t);
    if(t>E.f_nev)shock(110,310,t,E.f_nev,'rgba(255,230,140,.9)',90,5,.8);
    ondas(190,330,t,rgba(GOLD,.9),1,3,1,50);sonda(262,330,.62,0,t,{});
    T2('23 W',250,420,30,GOLD);ctx.restore()}
  TX('LA PRIMERA NAVE EN',180,96,24,'#fff',t,E.f_prim-.2,{w:340,out:E.f_va-.3});
  TX('ESPACIO INTERESTELAR',180,140,26,VIO,t,E.f_int-.35,{w:340,out:E.f_va-.3});
  TX('MÁS DE 60.000 KM/H',180,96,30,'#fff',t,E.f_va-.1,{w:340,out:E.f_radio-.3});
  TX('SU RADIO TIENE LA',180,96,26,'#fff',t,E.f_radio-.1,{w:340});
  TX('POTENCIA DE LA BOMBILLA',180,136,24,GOLD,t,E.f_bomb-.2,{w:340});
  TX('DE UNA NEVERA',180,172,30,'#fff',t,E.f_nev-.25,{w:340});
}

// S5 dos días: pregunta y respuesta
function s5(t){
  cielo(t,{seed:17});
  const EX=60,VX=296,Y=330;
  tierra(EX,Y,26,t);sonda(VX,Y,.8,0,t,{glow:true});
  lineaPunt(EX+32,Y,VX-34,Y,'rgba(255,255,255,.25)',1,1.6,[3,5],t);
  const k1=eio(nb(E.g_preg-.1,E.g_resp-.15,t)),k2=eio(nb(E.g_resp,E.g_dias+.3,t));
  if(t>E.g_preg-.1&&k1<1)pulso(lerp(EX+34,VX-34,k1),Y-14,CY,6,40);
  if(t>E.g_resp&&k2<1)pulso(lerp(VX-34,EX+34,k2),Y+14,GOLD,6,-40);
  if(t>E.g_preg){const a=eb(nb(E.g_preg,E.g_preg+.35,t));ctx.save();ctx.globalAlpha=a;T2('PREGUNTA',130,Y-54,15,CY);T2('24 h',130,Y-34,20,'#fff');ctx.restore()}
  if(t>E.g_resp+.2){const a=eb(nb(E.g_resp+.2,E.g_resp+.55,t));ctx.save();ctx.globalAlpha=a;T2('RESPUESTA',230,Y+60,15,GOLD);T2('24 h',230,Y+82,20,'#fff');ctx.restore()}
  if(t>E.g_dos)sl('2 DÍAS',180,448,48,GOLD,t,E.g_dos);
  if(t>E.g_dias)shock(180,440,t,E.g_dias,'rgba(255,209,102,.9)',120,5,.9);
  TX('HACERLE UNA PREGUNTA',180,96,26,'#fff',t,E.g_hoy-.1,{w:340});
  TX('Y RECIBIR RESPUESTA',180,140,28,CY,t,E.g_resp-.25,{w:340});
}

// S6 sin datos: 14 de noviembre, solo la señal, ingenieros, 2024
function s6(t){
  cielo(t,{seed:20});
  const aA=vent(t,E.i_14-.3,E.i_solo-.1),aB=vent(t,E.i_solo-.1,E.i_ing-.1),aC=eb(nb(E.i_ing-.1,E.i_ing+.4,t));
  if(aA>.01){ctx.save();ctx.globalAlpha=aA;calendario(96,320,.62,1,'14','NOV','2026',RED);
    // panel de datos: barras vivas que se aplanan
    rr(168,248,160,150,10);ctx.fillStyle='rgba(8,14,40,.9)';ctx.fill();ctx.strokeStyle=CY;ctx.lineWidth=2.4;ctx.stroke();
    const dead=nb(E.i_dejo,E.i_dejo+.5,t);
    for(let i=0;i<8;i++){const h=lerp(18+Math.abs(Math.sin(t*5+i*1.7))*80,3,dead);rr(180+i*18,386-h,12,h,2);ctx.fillStyle=dead>.9?'#59607a':CY;ctx.fill()}
    T2('DATOS',248,274,13,dead>.9?'#8a90aa':CY);
    if(t>E.i_dejo)sello('SIN DATOS',248,322,17,RED,t,E.i_dejo,-.1);ctx.restore()}
  if(aB>.01){ctx.save();ctx.globalAlpha=aB;tierra(56,330,24,t);sonda(296,330,.8,0,t,{glow:false});
    // portadora: onda senoidal constante
    ctx.beginPath();for(let x=92;x<=250;x+=2){const y=330+Math.sin(x*.28-t*9)*9;x===92?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.strokeStyle=GRN;ctx.lineWidth=3.4;ctx.stroke();
    T2('SEÑAL',172,296,15,GRN);
    if(t>E.i_apu){const k=eb(nb(E.i_apu,E.i_apu+.4,t));ctx.save();ctx.globalAlpha=k;ctx.strokeStyle=GOLD;ctx.lineWidth=3;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(56,330,38,0,7);ctx.stroke();ctx.restore();T2('APUNTA A LA TIERRA',100,392,14,GOLD)}
    ctx.restore()}
  if(aC>.01){const out=1-nb(T[7]-.6,T[7]-.2,t);ctx.save();ctx.globalAlpha=aC*out;chip(180,300,2.2,1,t>E.i_log?GRN:RED);llave(70,332,1.5,.5+Math.sin(t*5)*.2,t);llave(290,332,1.5,-.5-Math.sin(t*5)*.2,t);
    if(t>E.i_24){const k=eb(nb(E.i_24,E.i_24+.4,t));ctx.save();ctx.globalAlpha=k;rr(110,400,140,46,10);ctx.fillStyle=GRN;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();txt('2024 ✓',180,434,30,INK,{wt:'900',al:'center'});ctx.restore();shock(180,424,t,E.i_24,'rgba(111,224,138,.9)',100,5,.8)}ctx.restore()}
  TX('DESDE EL 14 DE NOVIEMBRE',180,96,24,'#fff',t,E.i_14-.1,{w:340,out:E.i_solo-.3});
  TX('NO ENVÍA DATOS',180,140,34,RED,t,E.i_dejo-.2,{w:340,out:E.i_solo-.3});
  TX('SOLO MANDA UNA SEÑAL',180,96,26,'#fff',t,E.i_solo-.1,{w:340,out:E.i_ing-.3});
  TX('"SIGO AQUÍ"',180,140,38,GRN,t,E.i_sigo-.2,{w:340,out:E.i_ing-.3});
  TX('LOS INGENIEROS LO',180,96,26,'#fff',t,E.i_ing-.1,{w:340});
  TX('INTENTAN REPARAR',180,140,32,GOLD,t,E.i_rep-.25,{w:340});
}

// S7 Voyager 2 llegará en 2035
function s7(t){
  cielo(t,{seed:23});
  const LX=250;
  lineaPunt(LX,214,LX,500,'rgba(94,224,255,.8)',1,2.4,[7,5],t);T2('1 DÍA LUZ',LX,206,13,CY);
  sonda(300,250,.62,0,t,{glow:true});T2('VOYAGER 1',300,300,13,GOLD);
  const k=eio(nb(E.j_lleg,E.j_35,t));const v2x=lerp(100,LX-34,k);
  const a=eb(nb(E.j_gem-.2,E.j_gem+.4,t));ctx.save();ctx.globalAlpha=a;sonda(v2x,400,.62,0,t,{});T2('VOYAGER 2',v2x,452,13,'#fff');ctx.restore();
  if(t>E.j_35){sl('2035',150,300,50,GOLD,t,E.j_35);shock(LX,400,t,E.j_35,'rgba(255,209,102,.9)',90,5,.8)}
  TX('SU GEMELA',180,96,30,'#fff',t,E.j_gem-.15,{w:340});
  TX('VOYAGER 2',180,142,40,'#fff',t,E.j_dos-.2,{w:340,out:E.j_lleg-.2});
  TX('LLEGARÁ A UN DÍA LUZ',180,142,26,CY,t,E.j_lleg-.1,{w:340});
}

// S8 40 000 años
function s8(t){
  cielo(t,{seed:26,n:110});
  const vx=lerp(40,150,eio(nb(T[8],E.k_est,t)));
  streaks(t,8,'rgba(255,255,255,.3)',0,500,60,.3,2);
  sonda(vx,300,.62,0,t,{glow:true});
  if(t>E.k_pas){const a=eb(nb(E.k_pas,E.k_pas+.5,t));ctx.save();ctx.globalAlpha=a;glow(300,290,60,'rgba(255,230,170,.6)');circ(300,290,10,'#fff6d6','#fff',2);T2('ESTRELLA',300,330,13,'#fff');ctx.restore()}
  if(t>E.k_dos){const a=eb(nb(E.k_dos,E.k_dos+.4,t));ctx.save();ctx.globalAlpha=a;line(190,284,288,284,GOLD,2.4);T2('1,7 AÑOS LUZ',240,264,15,GOLD);ctx.restore()}
  if(t>E.k_40-.1){const v=countV(0,40000,t,E.k_40-.1,1.2),a=eb(nb(E.k_40-.1,E.k_40+.3,t));ctx.save();ctx.globalAlpha=a;txt(fmtN(Math.round(v)),180,408,44,'#fff',{wt:'900',al:'center',st:INK,sw:7,sh:'rgba(255,209,102,.6)'});T2('AÑOS',180,438,22,GOLD);ctx.restore()}
  if(t>E.k_anos)shock(180,408,t,E.k_anos,'rgba(255,209,102,.9)',110,5,.9);
  if(t>E.k_nos){for(let i=0;i<4;i++){const f=1-nb(E.k_ver+i*.08,E.k_ver+.5+i*.08,t);ctx.save();ctx.globalAlpha=f*eb(nb(E.k_nos,E.k_nos+.4,t));persona(76+i*34,498,.5,'#8f96aa',t,i);ctx.restore()}}
  if(t>E.k_ver-.2){const k=eb(nb(E.k_ver-.2,E.k_ver+.3,t));ctx.save();ctx.globalAlpha=k;rr(60,424,240,56,10);ctx.fillStyle=GOLD;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();txt('NADIE LO VERÁ',180,462,28,INK,{wt:'900',al:'center'});ctx.restore()}
  TX('DENTRO DE',180,96,28,'#fff',t,E.k_den-.1,{w:340,out:E.k_pas-.3});
  TX('40.000 AÑOS',180,146,42,GOLD,t,E.k_40-.2,{w:340,out:E.k_pas-.3});
  TX('PASARÁ A MENOS DE 2',180,96,26,'#fff',t,E.k_pas-.1,{w:340,out:E.k_nin-.3});
  TX('AÑOS LUZ DE UNA ESTRELLA',180,140,21,CY,t,E.k_dos-.2,{w:344,out:E.k_nin-.3});
  TX('NINGUNO DE NOSOTROS',180,96,26,'#fff',t,E.k_nin-.1,{w:340});
  TX('ESTARÁ AQUÍ',180,140,36,RED,t,E.k_nos+.05,{w:340});
}

// S9 debate
function s9(t){
  cielo(t,{seed:29});
  const f=t-T[9];
  sonda(lerp(300,330,nb(0,8,f)),210,.62,0.12,t,{glow:true});
  const k1=eb(nb(E.m_vale,E.m_vale+.5,t)),k2=eb(nb(E.m_nun,E.m_nun+.5,t));
  if(k1>0)tr(96,330,k1,0,()=>{rr(-72,-70,144,140,16);ctx.fillStyle=rgba(GOLD,.95);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();txt('SÍ',0,-4,50,INK,{wt:'900',al:'center'});txt('explorar',0,34,17,INK,{wt:'900',al:'center'});txt('es el sentido',0,54,13,'#5a3d00',{wt:'900',al:'center'})});
  if(k2>0)tr(264,330,k2,0,()=>{rr(-72,-70,144,140,16);ctx.fillStyle=rgba(CY,.95);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();txt('NO',0,-4,50,INK,{wt:'900',al:'center'});txt('muy lejos',0,34,17,INK,{wt:'900',al:'center'});txt('para verlo',0,54,13,'#14507a',{wt:'900',al:'center'})});
  if(t>E.m_lle)shock(180,330,t,E.m_lle,'rgba(255,209,102,.9)',120,5,.9);
  TX('¿VALE LA PENA ENVIAR',180,96,26,'#fff',t,E.m_ent-.05,{w:340});
  TX('ALGO QUE NUNCA',180,134,28,GOLD,t,E.m_nun-.2,{w:340});
  TX('VEREMOS LLEGAR?',180,172,28,GOLD,t,E.m_lle-.25,{w:340});
  TG('CUÉNTAME EN LOS COMENTARIOS',180,474,15,GOLD,INK,t,E.m_cue-.05);
  TG('SÍGUEME PARA MÁS',180,508,14,'#fff',INK,t,E.m_sig-.05);
}

boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9],TRS,{cap:{acc:'#ffd166'}});
