// ===== Reserva 23 · Turingia — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(143,191,106,.35)');ctx.fillStyle=GRS;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: parque eólico y túmulo ----------
function s0(t,u){
  if(t<5.6){const c=mapaCam(t,[[0,10,50,8],[4.5,10.8,51.0,22,eio]]);mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['Germany'],{fill:'rgba(143,191,106,.14)',borde:'rgba(143,191,106,.8)',lw:2});
    const [tx,ty]=mapaPunto(c,11.0,50.9);if(t>E.tur-.2){circ(tx,ty,6+2*Math.sin(t*6),'#e0503a','#fff',2);shock(tx,ty,t,E.tur,GRS,90,3,.6);TX('TURINGIA',180,64,32,GRS,t,E.tur-.2,{w:340,out:5.3,sh:'rgba(143,191,106,.6)'})}
    if(t>E.ale-.2)TX('ALEMANIA',180,106,20,'#fff',t,E.ale-.2,{w:340,out:5.3});
    if(t>E.par-.2){const k=eb((t-E.par+.2)/.4);turbine(95,300,1.3*k,t,t*1.4);turbine(265,320,1.1*k,t,t*1.2+1);TX('PARQUE EÓLICO',180,430,26,'#fff',t,E.par-.2,{w:340,out:5.3})}
  }else{back(t,3,'rgba(143,191,106,.12)');
    mound(180,300,1.15,t,{flat:t>E.arr,layers:true});TX('UN TÚMULO FUNERARIO',180,430,22,'#fff',t,5.7,{w:340});if(t>E.arr-.2)TX('HOY, ARRASADO',180,470,26,GLD2,t,E.arr-.2,{w:340,sh:'rgba(232,176,74,.6)'})}
  if(t>E.des-.2&&t<5.5){slam('DESTAPÓ',180,520,28,'#fff',t,E.des,{st:INK,sw:6,sh:'rgba(143,191,106,.6)'})}
  if(t>E.cem-.2&&t<5.5)TX('UN CEMENTERIO',180,480,22,GRS,t,E.cem-.2,{w:340,out:5.4});}
const GLD2='#e8b04a';
// ---------- S1: excavación en el tiempo ----------
function s1(t,u){
  back(t,12);
  TX('EXCAVAN DESDE',180,56,20,'#fff',t,E.exc-.2,{w:340,out:E.res-.3});if(t>E.jul-.2)slam('JULIO 2025',180,110,36,GLD2,t,E.jul,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'});
  const k=eo(cl((t-E.res)/.6,0,1));
  if(t>E.res-.3){TX('RESTOS DESDE...',180,56,20,'#fff',t,E.res-.3,{w:340});ctx.fillStyle=SOIL;rr(60,200,240,180,8);ctx.fill();const labs=['EDAD MEDIA','EDAD DEL BRONCE','NEOLÍTICO'];for(let i=0;i<3;i++){ctx.fillStyle=['#6a5238','#5a4632','#4a3826'][i];ctx.fillRect(60,200+i*60,240,60)}
    const nn=(t>E.neo-.2?2:0);const a=eb((t-E.neo+.2)/.4);if(a>0){tr(180,350,a,0,()=>{txt('NEOLÍTICO',0,0,22,'#fff',{wt:'900',st:INK,sw:5})});tr(310,350,a,0,()=>{})}
    if(t>E.med-.2){const b=eb((t-E.med+.2)/.4);tr(180,230,b,0,()=>{txt('EDAD MEDIA',0,0,22,'#fff',{wt:'900',st:INK,sw:5})});line(60,170,300,170,GLD2,0);shock(180,230,t,E.med,GLD2,90,3,.5)}
    TX('HASTA',180,120,18,'#fff',t,E.med-.8,{w:340,out:E.med+2})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: las zanjas ----------
function s2(t,u){
  back(t,21);
  mound(180,250,1.15,t,{flat:true,ditches:true});
  if(t>E.zan-.2)TX('EN LAS ZANJAS',180,60,24,'#fff',t,E.zan-.2,{w:340,sh:'rgba(143,191,106,.5)'});
  const a=eb((t-E.ent+.2)/.4);if(a>0){[[-88,282],[88,282]].forEach(p=>{tr(180+p[0]*1.15,p[1],a,0,()=>{circ(0,0,14,'#e0503a','#fff',2);txt('?',0,6,18,'#fff',{wt:'900'})})});shock(180,280,t,E.ent,'#e0503a',130,3,.6)}
  if(t>E.ent-.2)TX('2 ENTIERROS',180,420,28,'#fff',t,E.ent-.2,{w:340,out:E.rar});
  if(t>E.rar-.2)slam('MUY RAROS',180,420,36,GLD2,t,E.rar,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'})}
// ---------- S3: el hombre ----------
function s3(t,u){
  back(t,31,'rgba(224,80,58,.1)');
  ctx.fillStyle=SOIL;rr(70,110,220,290,16);ctx.fill();
  const a=eb((t-E.hom+.1)/.5);if(a>0)skel(180,250,1.35*a,t,{arrow:cl((t-E.fle+.2)/.5,0,1)});
  TX('UN HOMBRE',180,56,26,'#fff',t,E.hom-.2,{w:340,out:E.boc-.3});
  if(t>E.boc-.3){TX('BOCA ABAJO',180,56,30,GLD2,t,E.boc-.3,{w:340,sh:'rgba(232,176,74,.6)'})}
  if(t>E.fle-.2)TX('CON UNA FLECHA',180,440,24,'#fff',t,E.fle-.2,{w:340,out:E.cos-.3});
  if(t>E.cla-.2&&t<E.cos-.3)TX('¡CLAVADA!',180,480,28,RED2,t,E.cla-.2,{w:340,out:E.cos-.3});
  if(t>E.cos-.3){TX('EN UNA COSTILLA',180,440,24,'#fff',t,E.cos-.3,{w:340});shock(198,241,t,E.cos,RED2,60,3,.5)}}
const RED2='#e0503a';
// ---------- S4: ¿violencia? ----------
function s4(t,u){
  back(t,42,'rgba(224,80,58,.12)');
  const q=spring(t-T[4],12,5);skel(180,200,.95*Math.min(1,q),t,{arrow:1});
  TX('QUIZÁ MURIÓ DE FORMA',180,370,20,'#fff',t,T[4]+.3,{w:340,out:E.ana-.3});if(t>E.vio-.2&&t<E.ana-.35)slam('VIOLENTA',180,420,38,RED2,t,E.vio,{st:'#fff',sw:6,sh:'rgba(224,80,58,.7)',out:E.ana-.3});
  if(t>E.ana-.2)TX('EL ANÁLISIS SIGUE',180,400,24,'#fff',t,E.ana-.2,{w:340,hl:[2],hc:GRS});
  if(t>E.dat-.3){tag('AÚN SIN DATAR',180,462,16,GLD2,INK,t,E.dat-.3,{})}}
// ---------- S5: castigo ----------
function s5(t,u){
  back(t,53);
  TX('UNA IDEA',180,60,24,'#fff',t,E.ide-.2,{w:340});
  const k=eb((t-E.cas+.4)/.5);skel(180,230,1.0,t,{arrow:0});
  if(k>0){tr(180,230,k,0,()=>{ctx.fillStyle='rgba(224,80,58,.18)';ctx.beginPath();ctx.arc(0,0,110,0,TAU);ctx.fill();txt('¿CASTIGO?',0,160,34,RED2,{wt:'900',st:INK,sw:7})})}
  if(t>E.cas-.2)shock(180,230,t,E.cas,RED2,120,4,.6);
  if(t>E.pos-.3)tag('SOLO UNA POSIBILIDAD',180,490,15,GLD2,INK,t,E.pos-.3,{})}
// ---------- S6: la mujer ----------
function s6(t,u){
  back(t,64,'rgba(201,128,58,.12)');
  TX('UNA MUJER',180,56,26,'#fff',t,E.muj-.2,{w:340,out:E.alf-.3});if(t>E.bro-.2)TX('EDAD DEL BRONCE MEDIA',180,92,16,GLD2,t,E.bro-.3,{w:340,out:E.alf-.3});
  if(t>E.alf-.3)TX('2 ALFILERES DE RUEDA',180,56,20,'#fff',t,E.alf-.3,{w:340});
  const a=eb((t-E.alf+.2)/.4);if(a>0){wheelpin(110,200,1.5*a,t,0);wheelpin(250,200,1.5*a,t,0)}
  if(t>E.rue)shock(180,200,t,E.rue,BRZ,130,3,.6);
  if(t>E.rar2-.2)TX('MUY RAROS EN LA REGIÓN',180,380,20,GLD2,t,E.rar2-.3,{w:340,sh:'rgba(232,176,74,.5)'});
  const b=eb((t-E.pul+.2)/.4);if(b>0){spiral(180,450,1.5*b,t+0);TX('¿PULSERA EN ESPIRAL?',180,515,17,'#fff',t,E.pul-.3,{w:340})}}
// ---------- S7: ¿de dónde? ----------
function s7(t,u){
  back(t,75);
  TX('QUIZÁ VENÍA DE OTRO LUGAR',180,60,20,'#fff',t,T[7]+.3,{w:340});
  const q=eb((t-T[7]-.2)/.4);tr(180,230,q,0,()=>{glow(0,0,90,'rgba(143,191,106,.25)');ctx.strokeStyle='rgba(232,220,192,.55)';ctx.setLineDash([6,6]);ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(0,40);ctx.moveTo(-26,-10);ctx.lineTo(26,-10);ctx.moveTo(0,40);ctx.lineTo(-20,84);ctx.moveTo(0,40);ctx.lineTo(20,84);ctx.stroke();circ(0,-48,15,null,'rgba(232,220,192,.55)',3)});
  if(t>E.lug-.2)TX('¿DE DÓNDE?',180,400,36,GRS,t,E.lug-.2,{w:340,sh:'rgba(143,191,106,.6)',out:E.don});
  if(t>E.don-.3){slam('NO SE SABE',180,420,36,GLD2,t,E.don,{st:INK,sw:7,sh:'rgba(232,176,74,.7)'});tr(180,230,eb((t-E.don)/.3),0,()=>{txt('?',0,40,120,GLD2,{wt:'900',st:INK,sw:9})})}}
// ---------- S8: la tumba de la espada ----------
function s8(t,u){
  back(t,86,'rgba(201,128,58,.12)');
  TX('OTRA TUMBA',180,56,26,'#fff',t,T[8]+.2,{w:340});
  const a=eb((t-E.epa+.2)/.4),b=eb((t-E.bra+.2)/.4),c=eb((t-E.lan+.2)/.4);
  if(a>0)sword(70,230,1.4*a,0);if(b>0)ring(180,260,1.8*b,t);if(c>0)spear(290,230,1.4*c,0);
  if(t>E.epa-.2)TX('UNA ESPADA',70,410,16,'#fff',t,E.epa-.2,{w:130});if(t>E.bra-.2)TX('UN BRAZALETE',180,410,16,'#fff',t,E.bra-.2,{w:130});if(t>E.lan-.2)TX('PUNTA DE LANZA',290,410,15,'#fff',t,E.lan-.2,{w:130});
  if(t>E.epa)shock(70,230,t,E.epa,BRZ,80,3,.5);if(t>E.lan)shock(290,230,t,E.lan,BRZ,80,3,.5)}
// ---------- S9: preliminar ----------
function s9(t,u){
  back(t,97);
  TX('TODO ES',180,80,24,'#fff',t,E.pro-.3,{w:340});if(t>E.pro-.2){slam('PRELIMINAR',180,140,40,GLD2,t,E.pro,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});shock(180,140,t,E.pro,GLD2,140,4,.7)}
  if(t>E.rest-.3)TX('AÚN RESTAURAN',180,420,24,'#fff',t,E.rest-.3,{w:340,out:E.ana2-.3});if(t>E.ana2-.3)TX('Y ANALIZAN',180,420,26,GRS,t,E.ana2-.3,{w:340,sh:'rgba(143,191,106,.6)'});
  const k=eb((t-E.rest+.3)/.4);if(k>0){tr(130,270,k,0,()=>{ctx.fillStyle='#d9a47c';ctx.strokeStyle='#a87650';ctx.lineWidth=3;rr(-50,-14,100,28,14);ctx.fill();ctx.stroke()});sword(220,270,.9*k,.8)}
  if(t>E.ana2){const q=eb((t-E.ana2)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#1d2b18';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=GRS;ctx.lineWidth=2.6;ctx.stroke();txt('SE SIGUE',0,-18,26,'#fff',{wt:'900'});txt('ANALIZANDO',0,16,24,GLD2,{wt:'900'})});if(t<E.ana2+.5)shock(180,235,t,E.ana2,GRS,130,4,.6)}}
// ---------- S10: cierre ----------
function s10(t,u){
  back(t,108,'rgba(143,191,106,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,200,spring(t-T[10],12,5)*s,0,()=>{glow(0,0,110,'rgba(143,191,106,.4)');skel(0,0,.85,t,{arrow:1})});
  TX('¿QUÉ CREES QUE',180,376,22,'#fff',t,T[10]+.3,{w:330,out:E.cmt});TX('LE PASÓ?',180,412,28,GRS,t,E.hm-.4,{w:330,out:E.cmt});
  btn(180,470,22,'COMENTA',t,E.cmt);if(t>E.cmt&&t<E.cmt+.5)shock(180,470,t,E.cmt,GRS,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10],TRS,{cap:{acc:GRS}});
