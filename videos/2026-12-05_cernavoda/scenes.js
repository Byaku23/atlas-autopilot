// ===== Reserva 13 · Pensadores de Cernavodă — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(224,149,63,.35)');ctx.fillStyle=AC;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: el hombre ----------
function s0(t,u){
  back(t,3);
  thinker(180,290,2.0*Math.min(1,spring(t-.1,10,5)),t);
  if(t>E.hom-.2)TX('ESTE HOMBRE LLEVA',180,70,24,'#fff',t,E.hom-.2,{w:340,out:E.sie-.45});
  if(t>E.sie-.2){const n=countV(0,7000,t,E.sie,E.sie+.9-E.sie);TX(fmtN(Math.round(n))+' AÑOS',180,70,36,AC,t,E.sie-.2,{sh:'rgba(224,149,63,.7)',out:E.cab-.5})}
  if(t>E.cab-.2){TX('CON LA CABEZA',180,70,26,'#fff',t,E.cab-.2,{w:340});TX('ENTRE LAS MANOS',180,106,28,AC,t,E.man-.4,{w:340,sh:'rgba(224,149,63,.7)'})}}
// ---------- S1: barro y tamaño ----------
function s1(t,u){
  back(t,9);
  TX('BARRO COCIDO',180,66,30,AC,t,E.bar-.3,{w:340,sh:'rgba(224,149,63,.6)'});
  const sc=1.9;thinker(150,280,sc,t,{glow:false});
  // regla
  if(t>E.onc-.3){const q=eo(cl((t-E.onc+.3)/.6,0,1));const y0=200,y1=380;line(300,y0,300,y0+(y1-y0)*q,TQ,3);line(290,y0,310,y0,TQ,3);line(290,y0+(y1-y0)*q,310,y0+(y1-y0)*q,TQ,3);
    if(q>.9){TX('11,5 CM',180,470,38,TQ,t,E.onc-.2,{sh:'rgba(95,201,176,.6)'})}}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(224,149,63,.8)');circ(180,320,70*ou,AC)}}
// ---------- S2: 1956, Rumanía ----------
function s2(t,u){
  const c=mapaCam(t-T[2],[[0,25,46,10],[7,27,45.2,17,eio]]);
  mapaTextura(TEX,c,{dim:.32,sat:1.1});
  mapaPaises(c,['Romania'],{fill:'rgba(224,149,63,.22)',borde:'rgba(224,149,63,.95)',lw:2});
  if(t>E.nov-.4)slam('1956',180,70,52,AC,t,E.nov,{st:INK,sw:9,sh:'rgba(224,149,63,.8)'});
  if(t>E.cer-.3){const [px,py]=mapaPunto(c,28.03,44.34);circ(px,py,6+2*Math.sin(t*6),RD,'#fff',2);shock(px,py,t,E.cer,RD,90,3,.6);TX('CERNAVODĂ',px-70,py+30,18,'#fff',t,E.cer-.2,{w:160})}
  if(t>E.tum-.3&&t<E.cer-.3)TX('UNA TUMBA',180,470,26,'#fff',t,E.tum-.3,{w:340,out:E.cem+.5});
  if(t>E.cem-.2&&t<E.cer-.3)TX('EN UN CEMENTERIO',180,506,20,AC,t,E.cem-.2,{w:340});
  if(t>E.sur-.3)TX('SURESTE DE RUMANÍA',180,470,22,'#fff',t,E.sur-.3,{w:340})}
// ---------- S3: Hamangia ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,27,44.6,17],[4.5,27.5,44.4,19,eio]]);
  mapaTextura(TEX,c,{dim:.3,sat:1.1});
  mapaPaises(c,['Romania','Bulgaria'],{fill:'rgba(224,149,63,.14)',borde:'rgba(224,149,63,.85)',lw:1.8});
  TX('CULTURA HAMANGIA',180,66,28,AC,t,E.ham-.3,{w:340,sh:'rgba(224,149,63,.6)'});
  const [px,py]=mapaPunto(c,28.4,44.2);ctx.save();ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*20;ctx.strokeStyle=TQ;ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(px,py,70,46,0,0,TAU);ctx.stroke();ctx.restore();
  if(t>E.dan-.3){const [dx,dy]=mapaPunto(c,25.5,44.0);TX('DANUBIO',dx,dy-26,20,TQ,t,E.dan-.3,{w:160})}
  if(t>E.neg-.4){const [bx,by]=mapaPunto(c,31.6,43.6);TX('MAR NEGRO',bx,by,20,'#9fd8ff',t,E.neg-.4,{w:160})}}
// ---------- S4: la mujer ----------
function s4(t,u){
  back(t,22);
  TX('JUNTO A ÉL',180,66,24,'#fff',t,T[4]+.1,{w:340,out:E.muj-.55});
  seatedWoman(180,290,2.0*Math.min(1,spring(t-E.muj+.1,10,5)),t);
  if(t>E.muj-.3)TX('UNA MUJER SENTADA',180,66,26,TQ,t,E.muj-.3,{w:340,sh:'rgba(95,201,176,.6)'});
  if(t>E.pier-.2)tag('UNA PIERNA DOBLADA',180,470,14,AC,INK,t,E.pier-.2,{out:E.man2});
  if(t>E.man2-.2)tag('MANOS SOBRE LA RODILLA',180,470,14,TQ,INK,t,E.man2-.2,{})}
// ---------- S5: figuras raras ----------
function s5(t,u){
  back(t,31);
  TX('DOCENAS DE FIGURAS',180,66,24,'#fff',t,E.arq-.2,{w:340,out:E.ras-.3,hl:[1],hc:AC});
  const n=Math.floor(countV(0,24,t,E.doc,2.6));
  for(let i=0;i<n;i++){const x=40+(i%8)*40,y=170+Math.floor(i/8)*80;const k=eb((t-(E.doc+i*2.6/24))/.3);if(k>0)tr(x,y,k,0,()=>standingFig(0,0,.9,'#8a5a36'))}
  if(t>E.ras-.2){TX('ESTAS DOS SON RARAS',180,66,24,AC,t,E.ras-.2,{w:340,sh:'rgba(224,149,63,.6)'})}
  if(t>E.sen-.3){const k=eb((t-E.sen+.3)/.4);tr(95,400,k,0,()=>thinker(0,0,.9,t));tr(265,400,k,0,()=>seatedWoman(0,0,.9,t));if(t<E.sen+.7)shock(180,400,t,E.sen,AC,120,3,.6);TX('SENTADAS',180,490,26,TQ,t,E.sen-.3,{w:340})}
  if(t>E.pie-.1)TX('NO DE PIE',180,520,18,'#fff',t,E.pie-.1,{w:340})}
// ---------- S6: tres ideas ----------
function s6(t,u){
  back(t,41);
  TX('¿QUÉ ERAN?',180,60,32,'#fff',t,T[6]+.1,{w:340});
  const ideas=[[E.rito-.4,'1','UN RITO, QUIZÁ DEL SOL',AC,170],[E.par-.4,'2','UNA PAREJA O FAMILIA',TQ,280],[E.dol-.4,'3','DOLIENTES CON EL DIFUNTO','#d98fe0',390]];
  ideas.forEach((a,i)=>{const k=eb((t-a[0])/.4);if(k>0)tr(180,a[4],k,0,()=>{ctx.fillStyle='rgba(20,16,12,.8)';rr(-165,-40,330,80,16);ctx.fill();ctx.strokeStyle=a[3];ctx.lineWidth=2.4;ctx.stroke();circ(-130,0,18,a[3]);txt(a[1],-130,8,22,INK,{wt:'900'});txt(a[2],20,6,16,'#fff',{wt:'900',w:260})})});
  if(t>E.sol-.1&&t<E.sol+.7){rays(300,170,t,10,40,AC,.5,.2,.08)}
  if(t>E.dif)TX('TODO SON HIPÓTESIS',180,490,20,RD,t,E.dif,{w:340})}
// ---------- S7: nadie lo sabe ----------
function s7(t,u){
  back(t,52);
  thinker(180,290,1.7,t);
  TX('NADIE LO SABE',180,66,32,RD,t,E.nad-.2,{w:340,out:E.mus-.2,sh:'rgba(224,74,74,.6)'});
  if(t>E.mus-.3){TX('EL PROPIO MUSEO',180,66,22,'#fff',t,E.mus-.3,{w:340,out:E.sie2-.55});TX('LO ADMITE',180,100,28,AC,t,E.mus+.2,{w:340,out:E.sie2-.55});if(t>E.cla-.2)tag('SU SIGNIFICADO NO ESTÁ CLARO',180,470,13,TQ,INK,t,E.cla-.2,{out:E.sie2-.55})}
  if(t>E.sie2-.3){TX('SIETE MIL AÑOS DESPUÉS',180,66,22,'#fff',t,E.sie2-.3,{w:340});if(t>E.pien-.3)TX('¿EN QUÉ PIENSA?',180,100,28,AC,t,E.pien-.3,{w:340,sh:'rgba(224,149,63,.7)'})}
  if(t>E.pien-.1){const q=eb((t-E.pien+.1)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#0f4a40';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=TQ;ctx.lineWidth=2.6;ctx.stroke();txt('SIETE MIL',0,-18,28,'#fff',{wt:'900'});txt('AÑOS',0,16,28,AC,{wt:'900'})})}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,74);
  thinker(80,170,.7,t,{glow:false});seatedWoman(285,175,.7,t,{glow:false});
  const s=1+.05*Math.sin(t*3);tr(180,250,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,110,'rgba(224,149,63,.4)');txt('?',0,14,130,AC,{wt:'900',st:INK,sw:10,sh:'rgba(224,149,63,.8)'})});
  TX('¿TÚ QUÉ CREES',180,396,24,'#fff',t,T[8]+.3,{w:340,out:E.com2});TX('QUE SIGNIFICA?',180,430,24,AC,t,E.tu+.3,{w:340,out:E.com2});
  btn(180,480,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,480,t,E.com2,AC,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,TQ,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:AC}});
