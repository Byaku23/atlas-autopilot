const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
// S0 gancho: descenso con cuerda por un hueco hasta la tumba
function s0(t){
  bg('#06231c','#13503a');selva(t,214);frondas(t);
  box(-20,214,400,440,0,TIERRA);for(let i=0;i<44;i++)circ(R(i)*360,232+R(i+50)*390,2+R(i+9)*4,'#6f4b30',null,0);
  // hueco estrecho y cámara
  box(156,212,48,150,4,'#1d120b');
  box(46,350,268,158,26,'#2a1a10',4);
  const luz=nb(E.a_aba-.2,E.a_aba+.4,t);glow(180,440,150,'rgba(255,190,80,'+(.2+.35*luz)+')');
  // ofrendas en banqueta
  box(66,470,228,18,4,STD);[[92,452,.75],[128,456,.6],[236,453,.7],[270,455,.62]].forEach((v,i)=>vasija(v[0],v[1],v[2]*(1+wob(t-E.a_tum,12,4)*.15),i%2?'#a8532c':CLAY));
  colgante(180,458,.45+.12*pop_(E.a_tum,t),t);
  const p=eio(nb(-.4,E.a_aba+.5,t)),y=lerp(232,384,p),sw=Math.sin(t*2.6)*.07*(1-p*.6);
  line(180,200,180+sw*40,y-30,INK,6);line(180,200,180+sw*40,y-30,AMB,3);exploradora(180+sw*40,y,1.05,sw);

  if(t>E.a_tum){shock(180,440,t,E.a_tum,'rgba(255,209,102,.9)',180,7,.8);burst(180,450,t,E.a_tum,[AMB,CRM,JADE],26,130,1,3.5)}
  TX('UNA ESTUDIANTE',180,80,33,AMB,t,-.6,{w:344,out:E.a_aba-.2});
  TX('BAJÓ POR UN HUECO',180,122,28,WHT,t,-.4,{w:344,out:E.a_aba-.2});
  TX('TUMBA REAL MAYA',180,84,34,WHT,t,E.a_aba-.02,{w:344});
  if(t>E.a_int-.1)sello('INTACTA',180,134,34,AMB,t,E.a_int);
  TG('MÁS DE 1.500 AÑOS',180,534-24,16,CRM,INK,t,E.a_mil-.1);
}
function s1(t,u){
  const z=eio(nb(T[1]-.3,E.b_gua+.6,t));
  const c={lon:lerp(-86,-89.6,z),lat:lerp(16,17,z),s:Math.exp(lerp(Math.log(6),Math.log(24),z))};
  mapaTextura(TEX,c,{dim:.12,sat:1.25});
  const [px,py]=mapaPunto(c,-89.4,17.4);
  const d=eb(nb(E.b_gua-.5,E.b_gua-.05,t));
  if(d>0){pin(px,lerp(py-230,py,d),1.35,ROJ);if(t>E.b_gua){shock(px,py,t,E.b_gua,'rgba(255,209,102,.95)',100,5,.8);circ(px,py,5+Math.sin(t*6)*2,AMB,INK,2)}}
  TX('LA SELVA DE',180,90,30,WHT,t,E.b_gua-.9,{w:344});
  TX('GUATEMALA',180,138,46,AMB,t,E.b_gua-.15,{w:344});
  const k=pop_(E.b_anu-.2,t);if(k>0)tr(180,450,k,wob(t-E.b_sem,12,4)*.09,()=>{box(-95,-53,190,106,14,CRM);box(-95,-53,190,34,12,ROJ);T2('SE ANUNCIÓ',0,-29,18,WHT);txt('3 DIC 2026',0,28,30,INK,{wt:'900',al:'center'})});
}
// S2 saqueadores rondan; las tumbas siguen selladas abajo
function s2(t){
  bg('#0a1f33','#134a3c');stars(t,30,5,.5);selva(t,300);
  box(-20,300,400,360,0,TIERRA);
  box(70,262,220,40,3,STONE);box(98,226,164,38,3,'#a7a288');[130,180,230].forEach(x=>box(x-12,238,24,26,10,INK,0));
  const p=nb(E.c_saq-.3,E.c_nun+.6,t);
  [[0,-40,100],[1,400,262]].forEach(a=>{const x=lerp(a[1],a[2],eo(p))+(a[0]?1:-1)*Math.max(0,t-E.c_nun-.8)*26;persona(x,288,1.7,'#2b2b3a');antorcha(x+(a[0]?-20:20),262,t)});
  // túnel que no llega
  const tn=eo(nb(E.c_saq,E.c_nun,t));if(tn>0){line(112,306,112+tn*60,306+tn*52,'#1d120b',16)}
  if(t>E.c_nun){line(160,336,184,360,ROJ,7);line(184,336,160,360,ROJ,7)}
  [[96,452],[264,452]].forEach((c,i)=>{const k=pop_(E.c_dos-.15+i*.15,t);box(c[0]-66,c[1]-52,132,104,18,'#2a1a10',4);if(k>0){glow(c[0],c[1],86,'rgba(255,209,102,.5)');tr(c[0],c[1],k,0,()=>{box(-52,20,104,12,3,STD);vasija(-24,2,.8);vasija(22,3,.7,'#a8532c')});if(t>E.c_dos)shock(c[0],c[1],t,E.c_dos+i*.15,'rgba(255,209,102,.9)',80,5,.7)}else T2('?',c[0],c[1]+16,44,'#8a6a4a')});
  TX('LOS SAQUEADORES',180,80,30,WHT,t,E.c_saq-.1,{w:344,out:E.c_nun-.2});
  TX('RONDARON EL LUGAR',180,120,27,AMB,t,E.c_saq+.6,{w:344,out:E.c_nun-.2});
  TX('PERO NUNCA',180,80,34,ROJ,t,E.c_nun-.05,{w:344,out:E.c_dos-.2});
  TX('LAS HALLARON',180,122,32,WHT,t,E.c_nun+.3,{w:344,out:E.c_dos-.2});
  TX('2 TUMBAS REALES',180,90,34,AMB,t,E.c_dos-.05,{w:344});
  TG('LA HONRADEZ',180,140,24,CRM,INK,t,E.c_hon-.2);
}
// S3 ofrendas
function s3(t){
  fondo(t,'#06231c','#1d5a45',{seed:11});rays(180,262,t,14,200,'#ffd166',.09,18,.15);
  const k=pop_(E.d_col-.35,t);if(k>0){glow(180,262,120,'rgba(47,191,143,.5)');tr(180,270,k*1.55,wob(t-E.d_cha,10,3.5)*.12,()=>colgante(0,0,1,t))}
  if(t>E.d_cha)burst(180,270,t,E.d_cha,[JADE,CRM,AMB],24,140,1,3.4);
  if(t>E.d_llu)for(let i=0;i<46;i++){const x=R(i+3)*360,y=(R(i+60)*400+(t-E.d_llu)*260)%330+170,a=1-nb(E.d_con-.2,E.d_con+.4,t);if(a>0)withA(a,()=>line(x,y,x-3,y+13,'#8fd8ff',2.2))}
  const c=pop_(E.d_con-.25,t);if(c>0){for(let i=0;i<9;i++){const a=Math.PI*(.12+i*.095);concha(180-Math.cos(a)*128,262+Math.sin(a)*128,c*1.05,(i-4)*-.2)}}
  const n=Math.round(13*eo(nb(E.d_tre-.15,E.d_tre+.8,t)));
  for(let i=0;i<n;i++){const row=i<7?0:1,col=row?i-7:i;vasija(row?66+col*46:44+col*45.5,440+row*52,.82,i%2?'#a8532c':CLAY)}
  TX('UN COLGANTE',180,80,32,WHT,t,E.d_col-.5,{w:344,out:E.d_con-.25});
  TX('DE JADE',180,124,40,JADE,t,E.d_col+.2,{w:344,out:E.d_con-.25});
  TG('CHAAC, DIOS DE LA LLUVIA',180,164,16,AMB,INK,t,E.d_cha-.1,{out:E.d_con-.2});
  TX('COLLAR DE CONCHAS',180,96,29,AMB,t,E.d_con-.15,{w:344,out:E.d_tre-.3});
  if(t>E.d_tre-.15){T2(String(n),180,108,66,AMB);TG('PIEZAS DE CERÁMICA',180,146,17,CRM,INK,t,E.d_tre)}
}
function comal(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,10,126,56,0,0,7);ctx.fillStyle='#7a3d24';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,126,52,0,0,7);ctx.fillStyle=CLAY;ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,108,42,0,0,7);ctx.strokeStyle='#8f4a28';ctx.lineWidth=3;ctx.stroke();ctx.restore()}
// S4 el comal
function s4(t){
  fondo(t,'#2a1408','#6a3318',{seed:14});
  glow(180,420,170,'rgba(255,140,50,.45)');for(let i=0;i<9;i++){const x=82+i*24.5,h=34+Math.sin(t*11+i*2)*9;path([[x-13,442],[x,442-h],[x+13,442]],i%2?'#ff9a3c':AMB,2)}
  for(let i=0;i<3;i++)box(70+i*85,436,50,34,10,STD);
  const d=t<E.e_com?-300*(1-nb(E.e_com-.5,E.e_com,t)):-Math.abs(wob(t-E.e_com,12,5))*22;
  if(t>E.e_com-.5)comal(180,372+d,1.05,t); else{T2('?',180,330,110,CRM)}
  const k=pop_(E.e_tor-.3,t);if(k>0){const j=Math.abs(wob(t-E.e_tor,9,3))*30;tr(180,368-j,k,0,()=>{ctx.beginPath();ctx.ellipse(0,0,72,27,0,0,7);ctx.fillStyle='#f6d98f';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();for(let i=0;i<11;i++)circ((R(i)-.5)*100,(R(i+30)-.5)*30,2.5+R(i+7)*3,'#c98f3c',null,0)});smoke(150,350,t,E.e_tor,16,'255,240,220',4);smoke(216,350,t,E.e_tor+.25,16,'255,240,220',4)}
  if(t>E.e_com)shock(180,385,t,E.e_com,'rgba(255,209,102,.9)',180,7,.7);
  TX('ALGO MUY COTIDIANO',180,86,28,WHT,t,E.e_cot-.9,{w:344,out:E.e_com-.2});
  TX('¡UN COMAL!',180,96,46,AMB,t,E.e_com-.05,{w:344,out:E.e_ant-.3});
  TG('PARA HACER TORTILLAS',180,146,17,CRM,INK,t,E.e_tor-.2,{out:E.e_ant-.3});
  if(t>E.e_ant-.2)sello('EL MÁS ANTIGUO',180,100,31,AMB,t,E.e_ant);
  TX('DE LAS TIERRAS BAJAS MAYAS',180,164,19,WHT,t,E.e_ant+.4,{w:344});
}
// S5 mapa: de Petén a Teotihuacán
function s5(t){
  const z=eio(nb(E.f_teo-.9,E.f_teo+.4,t));
  const c={lon:lerp(-90,-94.2,z),lat:lerp(17.4,18.8,z),s:Math.exp(lerp(Math.log(22),Math.log(24),z))};
  c.s=lerp(22,23,z);
  mapaTextura(TEX,c,{dim:.18,sat:1.2});
  const A=mapaPunto(c,-89.4,17.4),B=mapaPunto(c,-98.84,19.69);
  pin(A[0],A[1],1.05,JADE);TG('PETÉN',cl(A[0],50,310),A[1]+24,13,JADE,INK,t,T[5]);
  const p=eio(nb(E.f_teo-.4,E.f_teo+.5,t));
  if(p>0){let prev=A;for(let i=1;i<=24;i++){const q=i/24;if(q>p)break;const pt=[lerp(A[0],B[0],q),lerp(A[1],B[1],q)-Math.sin(q*Math.PI)*70];if(i%2)line(prev[0],prev[1],pt[0],pt[1],AMB,5);prev=pt}}
  const k=pop_(E.f_teo+.25,t);if(k>0){tr(B[0],B[1],k,0,()=>{circ(0,0,7,AMB,INK,3);piramide(0,-6,86,4,STONE,{sinTemplo:1})});shock(B[0],B[1],t,E.f_teo+.35,'rgba(255,209,102,.95)',90,5,.8)}
  // viajero por la ruta
  if(t>E.f_qui){const q=1-eio(nb(E.f_qui,E.f_pro-.2,t));persona(lerp(A[0],B[0],q),lerp(A[1],B[1],q)-Math.sin(q*Math.PI)*70-8,1.5,ROJ)}
  TX('¿POR QUÉ IMPORTA?',180,86,31,WHT,t,E.f_imp-.5,{w:344,out:E.f_teo-.3});
  TX('TEOTIHUACÁN',180,92,40,AMB,t,E.f_teo-.1,{w:344,out:E.f_qui-.2});
  TG('LA GRAN CIUDAD DEL CENTRO DE MÉXICO',180,136,12.5,CRM,INK,t,E.f_teo+.5,{out:E.f_qui-.2});
  TX('¿VENÍA DE ALLÍ?',180,100,36,WHT,t,E.f_qui-.05,{w:344});
  if(t>E.f_pro-.15)sello('SIN PROBAR',180,470,32,ROJ,t,E.f_pro);
}
// S6 pirámide en corte y pozo
function s6(t){
  fondo(t,'#10182e','#2a2440',{seed:17});stars(t,36,8,.6);
  box(-20,430,400,230,0,'#3d2a1c');
  const hit=wob(t-E.g_pir,20,5)*6;piramide(180+hit,430,316,5,STONE);
  const c=eo(nb(E.g_poz-.4,E.g_poz+.3,t));
  if(c>0){box(150,268,60,4+c*228,8,'#160d08',4);if(c>.9){glow(180,430,90,'rgba(255,150,60,.35)')}}
  const k=eo(nb(E.g_cie-.35,E.g_cie+.8,t)),n=Math.round(100*k);
  if(t>E.g_cie-.35){box(34,438,292,76,12,'rgba(4,22,15,.94)');for(let i=0;i<n;i++)persona(48+(i%25)*11,452+Math.floor(i/25)*17,.5,CRM)}
  TX('A 8 KILÓMETROS',180,80,32,AMB,t,E.g_och-.15,{w:344,out:E.g_poz-.25});
  TX('DENTRO DE UNA PIRÁMIDE',180,120,23,WHT,t,E.g_pir-.4,{w:344,out:E.g_poz-.25});
  TX('UN POZO',180,86,40,WHT,t,E.g_poz-.1,{w:344,out:E.g_cie-.3});
  TX('RESTOS DE UNAS',180,80,26,WHT,t,E.g_cie-.25,{w:344});
  TX('100 PERSONAS',180,122,40,AMB,t,E.g_cie-.05,{w:344});
  if(t>E.g_poz)shock(180,340,t,E.g_poz,'rgba(255,209,102,.8)',150,5,.7);
}
// S7 debate de expertos: balanza
function s7(t){
  fondo(t,'#06231c','#13503a',{seed:19});
  const a=pop_(E.h_cnq-.3,t),b=pop_(E.h_cop-.3,t);
  const ang=(t>E.h_cnq?-.14*nb(E.h_cnq,E.h_cnq+.3,t):0)+(t>E.h_cop?.28*eo(nb(E.h_cop,E.h_cop+.4,t)):0)+Math.sin(t*2.4)*.035;
  line(180,240,180,470,INK,14);line(180,240,180,470,STONE,8);box(130,466,100,22,6,STONE);
  const L=[180-Math.cos(ang)*104,240-Math.sin(ang)*104],Rr=[180+Math.cos(ang)*104,240+Math.sin(ang)*104];
  line(L[0],L[1],Rr[0],Rr[1],INK,12);line(L[0],L[1],Rr[0],Rr[1],AMB,6);circ(180,240,11,AMB,INK,3);
  [[L,a,ROJ,'¿CONQUISTA?'],[Rr,b,JADE,'¿COPIA?']].forEach((d,i)=>{const P=d[0];line(P[0],P[1],P[0]-44,P[1]+106,CRM,2);line(P[0],P[1],P[0]+44,P[1]+106,CRM,2);box(P[0]-54,P[1]+104,108,14,7,CRM);
    if(d[1]>0)tr(P[0],P[1]+72,d[1],0,()=>{if(i==0){line(-20,28,16,-34,INK,8);line(-20,28,16,-34,'#a97c4a',4);path([[16,-34],[30,-52],[26,-28]],STONE);circ(6,8,24,ROJ,INK,3);circ(6,8,8,AMB,INK,2)}else{piramide(-20,30,52,4,STONE,{sinTemplo:1});piramide(24,30,44,4,JADE,{sinTemplo:1,col2:JD})}});
    if(d[1]>0)TG(d[3],cl(P[0],84,276),P[1]+144,17,d[2],INK,t,i?E.h_cop-.05:E.h_cnq-.05)});
  TX('LOS EXPERTOS',180,86,32,WHT,t,E.h_exp-.2,{w:344});
  TX('AÚN DISCUTEN',180,128,34,AMB,t,E.h_exp+.35,{w:344});
  TG('TEOTIHUACÁN Y LOS MAYAS',180,170,15,CRM,INK,t,E.h_teo-.1);
}
// S8 pregunta final
function s8(t){
  fondo(t,'#06231c','#5a3318',{seed:23});
  const a=pop_(T[8]-.2,t),sa=1+.07*Math.max(0,wob(t-E.i_abr,10,3)),sb=1+.09*Math.max(0,wob(t-E.i_paz,10,3));
  tr(96,312,a*sa,0,()=>{box(-74,-112,148,224,18,JD);glow(0,-20,70,'rgba(255,209,102,.55)');box(-46,-10,92,66,6,'#1d120b');path([[-52,-10],[-30,-58],[56,-44],[46,-14]],STONE);colgante(0,26,.55,t);T2('¿ABRIRLA',0,86,21,WHT);T2('Y APRENDER?',0,106,16,AMB)});
  tr(264,312,a*sb,0,()=>{box(-74,-112,148,224,18,'#4a3a6a');circ(30,-76,16,'#ffe9a8',null,0);box(-50,-4,100,60,6,'#2a1a10');box(-56,-24,112,22,5,STONE);T2('z z',-8,-42,26,CRM);T2('¿DEJARLA',0,86,21,WHT);T2('EN PAZ?',0,106,18,AMB)});
  TX('¿TÚ QUÉ HARÍAS?',180,110,36,WHT,t,E.i_abr-.5,{w:344});
  TG('COMENTA TU RESPUESTA',180,462,18,AMB,INK,t,E.i_com-.05);
  TG('SÍGUEME PARA MÁS',180,505,15,CRM,INK,t,E.i_sig-.05);
}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:'#ffd166'}});
