// ===== Reserva 11 · Puntas envenenadas — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(233,180,95,.35)');ctx.fillStyle=SD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
// ---------- S0: un lago en el desierto ----------
function s0(t,u){
  back(t,3);dunes(t,430);
  const L=eo(cl((t-E.lag+.3)/.8,0,1));
  if(L>0){ctx.save();ctx.globalAlpha=L;ctx.fillStyle='#1f9aa6';ctx.beginPath();ctx.ellipse(180,500,150*L,36*L,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1.5;ctx.stroke();for(let i=0;i<3;i++)line(80+i*70,492+i*8,120+i*70+Math.sin(t*3+i)*6,492+i*8,'rgba(255,255,255,.4)',1.6);ctx.restore();if(t<E.lag+.7)shock(180,500,t,E.lag,TQ,120,3,.6)}
  TX('EL MAYOR DESIERTO',180,70,24,'#fff',t,E.des-.4,{w:340,out:E.lag-.1});TX('DE ARENA DEL PLANETA',180,104,20,SD,t,E.des+.2,{w:340,out:E.lag-.1});
  if(t>E.lag-.2)TX('HUBO UN LAGO',180,70,30,TQ,t,E.lag-.2,{w:340,out:E.env-.2,sh:'rgba(46,196,182,.6)'});
  if(t>E.env-.3){spear(180,250,1.7*eb((t-E.env+.3)/.5),.4,t,true);TX('ALGUIEN ENVENENÓ',180,70,24,'#fff',t,E.env-.3,{w:340});TX('SUS ARMAS',180,104,28,GRN,t,E.env+.1,{w:340,sh:'rgba(139,224,78,.6)'})}}
// ---------- S1: mapa ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,46,24,9],[4.4,46,23,13,eio]]);
  mapaTextura(TEX,c,{dim:.32,sat:1.15});
  mapaPaises(c,['Saudi Arabia'],{fill:'rgba(233,180,95,.22)',borde:'rgba(233,180,95,.95)',lw:2});
  if(t>E.uru-.3)slam('URUQ ALJELIBAH',180,80,26,SD,t,E.uru,{st:INK,sw:6,sh:'rgba(233,180,95,.7)'});
  if(t>E.ara-.3){TX('ARABIA SAUDITA',180,500,26,'#fff',t,E.ara-.3,{w:340});const [sx,sy]=mapaPunto(c,45.5,19);ctx.save();ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*20;ctx.strokeStyle=GRN;ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(sx+40,sy,70,38,0,0,TAU);ctx.stroke();ctx.restore();tag('SUR DEL PAÍS',sx+40,sy+60,12,GRN,INK,t,E.ara,{})}
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(233,180,95,.8)');circ(180,320,70*ou,SD)}}
// ---------- S2: el lago y sus animales ----------
function s2(t,u){
  back(t,12);
  ctx.fillStyle='#1f9aa6';ctx.beginPath();ctx.ellipse(180,180,130,48,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.stroke();
  for(let i=0;i<4;i++)line(100+i*40,170+i*8,125+i*40+Math.sin(t*3+i)*5,170+i*8,'rgba(255,255,255,.4)',1.6);
  TX('EL LAGO',180,70,28,'#fff',t,T[2]+.1,{w:340});
  if(t>E.tre-.2){const n=countV(0,340,t,E.tre,E.vei-E.tre-.4);TX(Math.round(n)+' KM²',180,266,30,SD,t,E.tre-.2,{sh:'rgba(233,180,95,.6)'})}
  if(t>E.vei-.2){TX('29 M DE PROFUNDIDAD',180,310,20,TQ,t,E.vei-.2,{w:340});line(335,150,335,150+eo(cl((t-E.vei+.2)/.6,0,1))*60,TQ,3)}
  const an=[[hippo,90,380,'hip','HIPOPÓTAMOS'],[buffalo,270,380,'buf','BÚFALOS'],[ostrich,90,460,'ave','AVESTRUCES'],[camel,270,460,'cam','CAMELLOS']];
  an.forEach(a=>{const k=eb((t-E[a[3]]+.2)/.4);if(k>0){a[0](a[1],a[2],1.3*k);TX(a[4],a[1],a[2]+36,13,'#fff',t,E[a[3]]-.2,{w:150})}})}
// ---------- S3: las piezas y el árbol ----------
function s3(t,u){
  back(t,21);
  TX('MÁS DE',180,66,20,'#fff',t,E.cin-.6,{});
  if(t>E.cin-.2){const n=countV(0,5500,t,E.cin,E.pie-E.cin+.4);TX(fmtN(Math.round(n)),180,110,38,SD,t,E.cin-.2,{sh:'rgba(233,180,95,.7)'});TX('PIEZAS DE PIEDRA',180,148,20,'#fff',t,E.pie-.2,{w:330})}
  const nd=Math.floor(countV(0,60,t,E.cin,E.pie-E.cin+.4));for(let i=0;i<nd;i++){const x=30+(i%10)*33,y=200+Math.floor(i/10)*18;circ(x,y,5,'#bdb3a2','#5a5246',1)}
  if(t>E.pun-.3){const k=eb((t-E.pun+.3)/.5);spear(100,380,1.3*k,0,t,t>E.arb);if(t>E.pun-.1&&t<E.pun+.6)shock(100,380,t,E.pun,SD,80,3,.5);TX('PUNTAS CON',100,488,15,'#fff',t,E.pun-.2,{w:170});TX('RESTOS QUÍMICOS',100,508,15,GRN,t,E.pun+.3,{w:170})}
  if(t>E.arb-.3){const k=eb((t-E.arb+.3)/.5);tree(265,370,1.7*k,t,true);if(t>E.aco-.3)slam('ACOKANTHERA',180,430,25,GRN,t,E.aco,{st:INK,sw:6,sh:'rgba(139,224,78,.7)'});TX('ÁRBOL VENENOSO',265,508,14,'#fff',t,E.arb-.2,{w:180})}}
// ---------- S4: la edad ----------
function s4(t,u){
  back(t,30);
  if(t>T[4]){tag('¡CUIDADO!',180,70,22,RD,'#fff',t,T[4]+.1,{out:E.cie-.2})}
  if(t>E.cie-.3){TX('EL LAGO',180,130,22,'#fff',t,E.cie-.3,{w:340});const n=countV(0,125000,t,E.cie,.9);TX(fmtN(Math.round(n))+' AÑOS',180,180,38,TQ,t,E.cie-.3,{sh:'rgba(46,196,182,.6)'});
    const L=eo(cl((t-E.cie)/.8,0,1));ctx.fillStyle=TQ;rr(40,215,280*L,22,11);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;rr(40,215,280,22,11);ctx.stroke()}
  if(t>E.max-1.6){TX('LAS HERRAMIENTAS',180,300,22,'#fff',t,E.max-1.6,{w:340});const q=eo(cl((t-E.max+1.4)/.6,0,1));ctx.fillStyle=SD;rr(40,335,280*q,22,11);ctx.fill();
    if(t>E.max-.3){ctx.save();const g=ctx.createLinearGradient(40,0,320,0);g.addColorStop(0,'rgba(233,180,95,0)');g.addColorStop(1,'rgba(233,180,95,.0)');ctx.restore();ctx.fillStyle='rgba(26,13,5,.85)';ctx.fillRect(40+280*.6,330,280*.4+4,32);ctx.setLineDash([5,5]);ctx.strokeStyle=SD;ctx.lineWidth=2;ctx.strokeRect(40+280*.6,335,280*.4,22);ctx.setLineDash([]);txt('?',250,356,22,SD,{wt:'900'})}}
  if(t>E.max-.2)slam('EDAD MÁXIMA',180,440,34,SD,t,E.max,{st:INK,sw:7,sh:'rgba(233,180,95,.7)'})}
// ---------- S5: lo que no se sabe ----------
function s5(t,u){
  back(t,41);
  TX('¿CÓMO LO PREPARABAN?',180,70,22,'#fff',t,E.ven-.5,{w:340,out:E.fun-.3,hl:[2],hc:GRN});
  if(t>E.ven-.3){tr(180,270,eb((t-E.ven+.3)/.4),0,()=>{ctx.fillStyle='#4a3216';ctx.strokeStyle=SD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-50,-30);ctx.lineTo(50,-30);ctx.quadraticCurveTo(70,40,0,60);ctx.quadraticCurveTo(-70,40,-50,-30);ctx.fill();ctx.stroke();ctx.fillStyle='#8be04e';ctx.beginPath();ctx.ellipse(0,-30,50,10,0,0,TAU);ctx.fill();for(let i=0;i<4;i++){const ph=(t*.7+i/4)%1;circ(-30+i*20,-30-ph*50,4+ph*5,'rgba(139,224,78,'+(.8-ph*.8)+')')}})}
  if(t>E.fun-.3){TX('¿FUNCIONABA?',180,70,28,RD,t,E.fun-.3,{w:340,out:E.evi-.3,sh:'rgba(224,74,74,.6)'});tag('NO SE SABE',180,390,15,RD,'#fff',t,E.fun,{out:E.evi-.3})}
  if(t>E.evi-.3){TX('POSIBLE EVIDENCIA',180,70,24,'#fff',t,E.evi-.3,{w:340});TX('MÁS ANTIGUA',180,104,26,SD,t,E.evi+.1,{w:340})}
  if(t>E.fir-.2){slam('NO UN HECHO FIRME',180,450,25,RD,t,E.fir,{st:INK,sw:7,sh:'rgba(224,74,74,.7)'})}}
// ---------- S6: sin restos humanos ----------
function s6(t,u){
  back(t,52);
  TX('SIN RESTOS',180,70,30,'#fff',t,T[6]+.1,{w:340});if(t>E.hum-.2)TX('HUMANOS',180,108,30,SD,t,E.hum-.2,{w:340,sh:'rgba(233,180,95,.6)'});
  ctx.save();ctx.setLineDash([6,6]);ctx.lineDashOffset=-t*10;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2.4;circ(180,250,24,null,'rgba(255,255,255,.7)',2.4);ctx.beginPath();ctx.moveTo(180,274);ctx.lineTo(180,380);ctx.moveTo(130,300);ctx.lineTo(230,300);ctx.moveTo(180,380);ctx.lineTo(150,450);ctx.moveTo(180,380);ctx.lineTo(210,450);ctx.stroke();ctx.restore();
  if(t>E.qui-.1){const q=eb((t-E.qui)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#0f4a4f';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=TQ;ctx.lineWidth=2.6;ctx.stroke();txt('¿QUIÉNES',0,-18,28,'#fff',{wt:'900'});txt('ERAN?',0,16,28,SD,{wt:'900'})})}}
// ---------- S7: cierre ----------
function s7(t,u){
  back(t,74);
  spear(90,180,1.0,-.5,t,true);spear(270,170,1.0,.5,t,true);
  const s=1+.05*Math.sin(t*3);tr(180,230,spring(t-T[7],12,5)*s,0,()=>{glow(0,0,110,'rgba(233,180,95,.4)');txt('?',0,14,140,SD,{wt:'900',st:INK,sw:10,sh:'rgba(233,180,95,.8)'})});
  TX('¿TE ATREVERÍAS',180,376,24,'#fff',t,T[7]+.3,{w:330,out:E.com2});TX('A CAZAR CON ESO?',180,410,24,GRN,t,E.ate+.5,{w:330,out:E.com2});
  btn(180,470,22,'COMENTA',t,E.com2);if(t>E.com2&&t<E.com2+.5)shock(180,470,t,E.com2,SD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,TQ,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:SD}});
