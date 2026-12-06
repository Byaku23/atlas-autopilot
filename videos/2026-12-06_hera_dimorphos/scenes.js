// ===== Gemínidas — escenas =====
// S0 gancho: no es cometa, es asteroide
function s0(t){
  cielo(t,{seed:2});lluvia(t+3,180,250,16,{R:240,per:1.4});cerros(t,478);
  const kc=nb(E.h_com,E.h_com+.4,t),fuera=eio(nb(E.h_ast-.35,E.h_ast+.1,t));
  if(fuera<1){const cx=lerp(150,-120,fuera)+Math.sin(t*2)*4,cy=300+wob(t-E.h_com,18,6)*10;cometa(cx,cy,1.5,t);equis(cx,cy,42,kc)}
  if(t>E.h_ast-.4){const k=eo(nb(E.h_ast-.4,E.h_ast,t));const x=lerp(440,180,k),y=lerp(180,310,k);
    if(k<1)meteoro(x,y,2.52,150,1,OR,10);roca(x,y,70*(1+wob(t-E.h_ast,16,5)*.12),t*.5,{glow:true})}
  if(t>E.h_ast){shock(180,310,t,E.h_ast,'rgba(255,154,61,.95)',150,6,.9);burst(180,310,t,E.h_ast,[OR,GOLD,'#fff'],30,130,.9,3)}
  if(t>E.h_emp)sl('¡YA EMPEZÓ!',180,440,40,MINT,t,E.h_emp);
  TX('ESTA LLUVIA DE',180,92,32,'#fff',t,-.6,{w:340,out:E.h_ast-.4});
  TX('ESTRELLAS NO VIENE',180,132,30,'#fff',t,-.5,{w:340,out:E.h_ast-.4});
  TX('DE UN COMETA',180,176,36,MINT,t,E.h_com-.5,{w:340,out:E.h_ast-.4});
  TX('VIENE DE UN',180,96,30,'#fff',t,E.h_ast-.3,{w:340});
  TX('ASTEROIDE',180,146,48,OR,t,E.h_ast-.15,{w:340});
}
// S1 Géminis + fechas
function s1(t){
  cielo(t,{seed:6});
  const k=nb(T[1]-.1,E.g_gem+.3,t);
  if(t>E.g_gem)lluvia(t-E.g_gem,158,226,12,{R:190,per:1.3});
  geminis(180,290,1.15,k);cerros(t,478);
  if(t>E.g_cons){const a=ap(t,E.g_cons);ctx.save();ctx.globalAlpha=a;T2('GÉMINIS',270,230,18,MINT);ctx.restore()}
  if(t>E.g_gem)shock(158,226,t,E.g_gem,'rgba(255,240,200,.9)',90,4,.8);
  if(t>E.g_4-.2){const a=ap(t,E.g_4-.2),b=t>E.g_13-.2;tr(180,454,a*(1+wob(t-E.g_14,16,5)*.12),0,()=>{tarjeta(0,0,220,72,b?MINT:CRM);
      txt(b?'13 → 14':'4 DIC',0,5,34,INK,{wt:'900',al:'center'});txt(b?'DICIEMBRE · MEJOR NOCHE':'YA ACTIVAS',0,26,12,'#3b1d6a',{wt:'900',al:'center'})})}
  if(t>E.g_14)shock(180,454,t,E.g_14,'rgba(125,255,200,.9)',150,5,.9);
  TX('SE LLAMAN LAS',180,96,28,'#fff',t,E.g_nom-.4,{w:340,out:E.g_act-.3});
  TX('GEMÍNIDAS',180,146,46,GOLD,t,E.g_nom-.1,{w:340,out:E.g_act-.3});
  TX('ACTIVAS DESDE EL',180,96,28,'#fff',t,E.g_act-.15,{w:340,out:E.g_mej-.3});
  TX('4 DE DICIEMBRE',180,142,34,MINT,t,E.g_4-.2,{w:340,out:E.g_mej-.3});
  TX('SU MEJOR NOCHE',180,96,30,'#fff',t,E.g_mej-.15,{w:340});
  TX('DEL 13 AL 14',180,146,42,GOLD,t,E.g_13-.15,{w:340});
}
// S2 ritmo: hasta 120 por hora
function s2(t){
  cielo(t,{seed:9});
  const baja=nb(E.r_real,E.r_menos+.4,t);
  const n=Math.round(lerp(lerp(4,30,nb(E.r_cielo,E.r_hora,t)),9,baja));
  lluvia(t,180,170,n,{R:300,per:1.1,w:3});cerros(t,478);
  const v=countV(0,120,t,E.r_120-.2,1.2);const a=ap(t,E.r_120-.3);
  if(a>0){ctx.save();ctx.globalAlpha=a*(1-baja*.55);txt(String(Math.round(v)),180,318,96,'#fff',{wt:'900',al:'center',st:INK,sw:12,sh:'rgba(255,154,61,.7)'});T2('POR HORA (MÁXIMO)',180,356,18,OR);ctx.restore()}
  if(t>E.r_hora)shock(180,290,t,E.r_hora,'rgba(255,154,61,.9)',160,6,.9);
  if(t>E.r_menos-.1){const b=ap(t,E.r_menos-.1);tr(180,414,b,-.04,()=>{tarjeta(0,0,214,52,CRM);txt('VERÁS MENOS',0,9,24,INK,{wt:'900',al:'center'})})}
  if(t>E.r_ano)sl('TOP DEL AÑO',180,486,30,MINT,t,E.r_ano);
  TX('CIELO PERFECTO:',180,96,30,'#fff',t,E.r_cielo-.2,{w:340,out:E.r_real-.3});
  TX('HASTA 120 METEOROS',180,142,28,GOLD,t,E.r_120-.2,{w:340,out:E.r_real-.3});
  TX('EN LA VIDA REAL',180,96,30,'#fff',t,E.r_real-.15,{w:340});
  TX('IGUAL VALE LA PENA',180,142,28,MINT,t,E.r_menos+.4,{w:340});
}
// S3 Faetón: órbita, Sol, Mercurio, rastro y la Tierra que lo cruza
const SX=130,SY=330;
const orb=a=>[SX+78+Math.cos(a)*108,SY+Math.sin(a)*64];
function s3(t){
  cielo(t,{seed:12});
  const aA=1-nb(E.f_83-.2,E.f_83+.2,t),aB=1-aA;
  if(aA>.01){ctx.save();ctx.globalAlpha=aA;roca(180,310,92*(1+wob(t-E.f_nom,14,4)*.14),t*.45,{glow:true});ctx.restore();
    if(t>E.f_nom){shock(180,310,t,E.f_nom,'rgba(255,154,61,.95)',160,6,.9);sl('FAETÓN',180,450,52,OR,t,E.f_nom)}}
  if(aB>.01){ctx.save();ctx.globalAlpha=aB;
    ctx.beginPath();for(let i=0;i<=60;i++){const p=orb(i/60*Math.PI*2);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.setLineDash([6,5]);ctx.strokeStyle='rgba(255,154,61,.7)';ctx.lineWidth=2.4;ctx.stroke();ctx.setLineDash([]);
    sol(SX,SY,17,t);
    if(t>E.f_sol-.1){const k=ap(t,E.f_sol-.1);ctx.beginPath();ctx.arc(SX,SY,62*k,0,7);ctx.strokeStyle='rgba(125,255,200,.8)';ctx.lineWidth=2;ctx.stroke();
      const m=t*1.1;circ(SX+Math.cos(m)*62*k,SY+Math.sin(m)*62*k,7,'#c9b8a6',INK,2);T2('MERCURIO',SX-2,SY-72,13,MINT)}
    // rastro de pedacitos
    if(t>E.f_cam){const k=eo(nb(E.f_cam,E.f_ras+.6,t));for(let i=0;i<150*k;i++){const a=i/150*Math.PI*2+t*.12,p=orb(a);circ(p[0]+(R(i)-.5)*14,p[1]+(R(i+90)-.5)*14,1+R(i+5)*1.8,i%3?OR:GOLD)}}
    // Faetón recorriendo su órbita
    const af=Math.PI*.25+(t-E.f_83)*.75,pf=orb(af);roca(pf[0],pf[1],13,t,{glow:true});T2('FAETÓN',pf[0],pf[1]-20,12,OR);
    // la Tierra llega a cruzar el rastro (punto derecho de la órbita)
    if(t>E.f_dic-.3){const k=eio(nb(E.f_dic-.3,E.f_tie+.5,t));const tx=lerp(330,316,k),ty=lerp(500,SY,k);tierra(tx,ty,19,t);T2('TIERRA',tx-4,ty+40,12,'#9fd0ff')}
    if(t>E.f_atr){shock(316,SY,t,E.f_atr,'rgba(125,255,200,.95)',90,5,.8);burst(316,SY,t,E.f_atr,[OR,MINT,'#fff'],26,80,.9,2.6)}
    ctx.restore()}
  if(t>E.f_83-.1&&t<E.f_cam-.1){const a=ap(t,E.f_83-.1);tr(180,456,a,0,()=>{tarjeta(0,0,200,54,CRM);txt('DESCUBIERTO 1983',0,7,18,INK,{wt:'900',al:'center'})})}
  TX('SU ORIGEN',180,96,30,'#fff',t,T[3]-.1,{w:340,out:E.f_83-.3});
  TX('UNA ROCA ESPACIAL',180,142,30,OR,t,E.f_nom,{w:340,out:E.f_83-.3});
  TX('SE ACERCA AL SOL',180,96,28,'#fff',t,E.f_sol-.5,{w:340,out:E.f_cam-.25});
  TX('MÁS QUE MERCURIO',180,140,28,MINT,t,E.f_merc-.4,{w:340,out:E.f_cam-.25});
  TX('HAY UN RASTRO',180,96,30,'#fff',t,E.f_cam-.1,{w:340,out:E.f_dic-.3});
  TX('DE PEDACITOS',180,140,34,OR,t,E.f_ras-.1,{w:340,out:E.f_dic-.3});
  TX('Y CADA DICIEMBRE',180,96,30,'#fff',t,E.f_dic-.15,{w:340});
  TX('LO CRUZAMOS',180,142,36,MINT,t,E.f_tie-.1,{w:340});
}
// S4 entran al aire y se queman
function s4(t){
  cielo(t,{seed:15});
  const R0=520,cy=900;
  glow(180,cy-R0,220,'rgba(94,180,255,.3)');
  circ(180,cy,R0+66,'rgba(94,180,255,.16)','rgba(150,210,255,.7)',2);circ(180,cy,R0,BLU,INK,3);
  [[80,420,60,18],[270,440,80,22],[170,500,70,20]].forEach(b=>{ctx.beginPath();ctx.ellipse(b[0],b[1],b[2],b[3],.1,0,7);ctx.fillStyle='#4fcf7a';ctx.fill()});
  T2('ATMÓSFERA',58,352,12,'#bfe2ff');
  // meteoro protagonista
  const p=nb(T[4]-.2,E.q_que,t);const ang=Math.atan2(150,230);
  const x=lerp(10,220,p),y=lerp(180,316,p);
  if(t<E.q_que){if(p<.55)roca(x,y,13,t*5);else{meteoro(x,y,ang,40+p*60,1,OR,6);roca(x,y,11*(1.5-p),t*5)}}
  else{const k=nb(E.q_que,E.q_raya+.5,t);meteoro(lerp(220,320,eo(k)),lerp(316,381,eo(k)),ang,60+200*k,1-nb(E.q_luz+.6,E.q_luz+1.2,t)*.7,OR,7)}
  if(t>E.q_que){shock(220,316,t,E.q_que,'rgba(255,209,102,.95)',110,6,.8);burst(220,316,t,E.q_que,[OR,GOLD,'#fff'],28,100,.9,3)}
  for(let i=0;i<5;i++){const t0=E.q_raya+i*.14;const k=nb(t0,t0+.6,t);if(k>0&&k<1)meteoro(40+i*66+k*70,220+R(i)*60+k*46,ang,60,Math.sin(k*Math.PI),i%2?MINT:OR,3)}
  if(t>E.q_35-.2){const v=countV(0,35,t,E.q_35-.2,.9),a=ap(t,E.q_35-.2);tr(180,460,a,0,()=>{tarjeta(0,0,236,70,CRM);txt(String(Math.round(v))+' km/s',0,13,38,INK,{wt:'900',al:'center'})})}
  if(t>E.q_seg)shock(180,460,t,E.q_seg,'rgba(255,209,102,.9)',150,5,.8);
  TX('ENTRAN AL AIRE',180,96,32,'#fff',t,E.q_ped-.1,{w:340,out:E.q_que-.3});
  TX('A TODA VELOCIDAD',180,142,28,MINT,t,E.q_35-.2,{w:340,out:E.q_que-.3});
  TX('SE QUEMAN Y',180,96,30,'#fff',t,E.q_que-.1,{w:340});
  TX('DIBUJAN LUZ',180,146,40,GOLD,t,E.q_raya-.15,{w:340});
}
// S5 roca o cometa apagado
function s5(t){
  cielo(t,{seed:18});cerros(t,490);
  const k1=ap(t,E.x_roca-.3),k2=ap(t,E.x_com-.4);
  const ti=wob(t-E.x_disc,18,4)*.14;
  if(k1>0)tr(94,316,k1,-.04-ti,()=>{tarjeta(0,0,148,180,'#3a1f66',{st:OR});roca(0,-14,46,t*.4);txt('¿ROCA?',0,70,24,'#fff',{wt:'900',al:'center'})});
  if(k2>0)tr(266,316,k2,.04+ti,()=>{tarjeta(0,0,148,180,'#123e4a',{st:MINT});ctx.save();ctx.globalAlpha=k2*.55;cometa(-22,8,.85,t*.3);ctx.restore();txt('¿COMETA',0,56,22,'#fff',{wt:'900',al:'center'});txt('APAGADO?',0,80,22,'#fff',{wt:'900',al:'center'})});
  if(t>E.x_astr){const a=ap(t,E.x_astr);tr(180,444,a*(1+wob(t-E.x_disc,16,5)*.15),0,()=>{tarjeta(0,0,196,54,GOLD);txt('SIGUE ABIERTO',0,8,22,INK,{wt:'900',al:'center'})})}
  if(t>E.x_disc)shock(180,330,t,E.x_disc,'rgba(255,93,143,.95)',150,6,.8);
  TX('¿QUÉ ES FAETÓN?',180,96,32,'#fff',t,T[5]-.1,{w:340,out:E.x_astr-.3});
  TX('LOS ASTRÓNOMOS',180,96,30,'#fff',t,E.x_astr-.15,{w:340});
  TX('AÚN LO DISCUTEN',180,142,32,PINK,t,E.x_disc-.3,{w:340});
}
// S6 la Luna se esconde temprano
function s6(t){
  cielo(t,{seed:21});
  const k=eio(nb(E.m_ocu-.2,E.m_tem+.7,t));
  luna(lerp(150,262,k),lerp(268,500,k),52);
  if(k>.5)lluvia(t,120,220,Math.round((k-.5)*24),{R:220,per:1.2});
  cerros(t,470);
  if(t>E.m_sue){shock(150,268,t,E.m_sue,'rgba(255,240,200,.9)',120,5,.9);burst(150,268,t,E.m_sue,[GOLD,'#fff',MINT],22,90,1,2.6)}
  if(t>E.m_tem)sl('CIELO OSCURO',180,206,32,MINT,t,E.m_tem);
  TX('ESTE AÑO',180,96,30,'#fff',t,T[6]-.1,{w:340,out:E.m_luna-.3});
  TX('HAY SUERTE',180,146,42,GOLD,t,E.m_sue-.25,{w:340,out:E.m_luna-.3});
  TX('LA LUNA DELGADA',180,96,30,'#fff',t,E.m_luna-.1,{w:340});
  TX('SE VA TEMPRANO',180,142,32,GOLD,t,E.m_ocu-.15,{w:340});
}
// S7 cómo verlas
function s7(t){
  cielo(t,{seed:24,n:120});
  lluvia(t,230,170,Math.round(3+9*nb(E.v_ojos,E.v_dos,t)),{R:230,per:1.3});
  cerros(t,486);
  const vt=(a,b)=>ap(t,a)*(1-nb(b-.25,b,t));
  const a1=vt(T[7]-.2,E.v_osc-.2);if(a1>.01){tr(180,300,a1,0,()=>{telescopio(0,0,1.6)});equis(180,310,56,nb(E.v_tel,E.v_tel+.45,t))}
  const a2=vt(E.v_osc-.2,E.v_cel-.15);if(a2>.01){const k=eo(nb(E.v_acu-.3,E.v_acu+.3,t));ctx.save();ctx.globalAlpha=a2;acostado(180,lerp(300,380,k)+wob(t-E.v_acu-.3,18,6)*8,1.35,t);ctx.restore();if(t>E.v_acu+.3)shock(180,400,t,E.v_acu+.3,'rgba(255,93,143,.8)',120,4,.7)}
  const a3=vt(E.v_cel-.15,E.v_20-.15);if(a3>.01){const g=eo(nb(E.v_cel,E.v_cel+.6,t));tr(180,lerp(300,380,g),a3,g*.5,()=>celular(0,0,1.6,1-g))}
  const a4=vt(E.v_20-.15,E.v_mej-.15);if(a4>.01){ctx.save();ctx.globalAlpha=a4;const k=nb(E.v_20,E.v_ojos+.5,t);ojo(112,310,1.5,.35+.65*k,lerp(4,12,k));ojo(248,310,1.5,.35+.65*k,lerp(4,12,k));
    T2(String(Math.round(countV(0,20,t,E.v_20,1.2)))+' MIN',180,420,40,GOLD);ctx.restore()}
  const a5=ap(t,E.v_mej-.1);if(a5>.01){const h=lerp(10.5,14,eio(nb(E.v_mej,E.v_dos+.1,t)));tr(180,290,a5*(1+wob(t-E.v_dos,16,5)*.1),0,()=>reloj(0,0,86,h));
    if(t>E.v_dos-.1){const b=ap(t,E.v_dos-.1);tr(180,453,b,0,()=>{tarjeta(0,0,160,66,GOLD);txt('2 A. M.',0,12,34,INK,{wt:'900',al:'center'})})}}
  if(t>E.v_dos)shock(180,290,t,E.v_dos,'rgba(255,209,102,.95)',160,6,.9);
  TX('SIN TELESCOPIO',180,96,34,'#fff',t,E.v_tel-.5,{w:340,out:E.v_osc-.4});
  TX('LUGAR OSCURO',180,96,34,MINT,t,E.v_osc-.3,{w:340,out:E.v_cel-.3});
  TX('Y ACUÉSTATE',180,142,32,'#fff',t,E.v_acu-.15,{w:340,out:E.v_cel-.3});
  TX('GUARDA EL CELULAR',180,96,30,'#fff',t,E.v_cel-.25,{w:340,out:E.v_20-.3});
  TX('DEJA QUE TUS OJOS',180,96,30,'#fff',t,E.v_20-.2,{w:340,out:E.v_mej-.3});
  TX('SE ACOSTUMBREN',180,142,32,MINT,t,E.v_ojos-.3,{w:340,out:E.v_mej-.3});
  TX('LO MEJOR, CERCA',180,96,30,'#fff',t,E.v_mej-.1,{w:340});
  TX('DE LAS 2 A. M.',180,142,36,GOLD,t,E.v_dos-.3,{w:340});
}
// S8 cierre
function s8(t){
  cielo(t,{seed:27});lluvia(t,180,220,14,{R:240,per:1.4});cerros(t,486);
  const k1=ap(t,E.z_sal-.2),k2=ap(t,E.z_dor-.4);
  if(k1>0)tr(96,316,k1*(1+wob(t-E.z_sal,14,5)*.08),-.03,()=>{tarjeta(0,0,144,150,MINT);meteoro(30,-18,.6,70,1,OR,5);txt('SALGO',0,46,30,INK,{wt:'900',al:'center'})});
  if(k2>0)tr(264,316,k2*(1+wob(t-E.z_dor,14,5)*.08),.03,()=>{tarjeta(0,0,144,150,'#b9a4ff');luna(-4,-20,30);txt('z z',34,-34,20,INK,{wt:'900',al:'center'});txt('DUERMO',0,46,28,INK,{wt:'900',al:'center'})});
  if(t>E.z_gua)burst(180,150,t,E.z_gua,[GOLD,MINT,'#fff'],24,110,1,2.8);
  TX('GUARDA ESTE VIDEO',180,96,30,GOLD,t,T[8]-.1,{w:340});
  TX('¿SALES A VERLAS',180,150,30,'#fff',t,E.z_sal-.2,{w:340});
  TX('O DUERMES?',180,192,32,MINT,t,E.z_dor-.4,{w:340});
  TG('COMENTA TU RESPUESTA',180,430,16,GOLD,INK,t,E.z_dor+.1);
  TG('SÍGUEME PARA MÁS',180,474,15,'#fff',INK,t,E.z_sig-.05);
}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:'#7dffc8'}});
