// ===== Reserva 25 · Candado — escenas =====
// ---------- S0 ----------
function s0(t,u){
  back(t,11);
  const a=eb((t-.1)/.5);
  if(t<E.bar-.3){padlock(180,190,1.7*a,t,{letras:null});
    TX('UN CANDADO',180,60,24,'#fff',t,.1,{w:340,out:E.bar-.3});
    if(t>E.cua-.2)slam('+400 AÑOS',180,350,44,GLD2,t,E.cua,{st:INK,sw:8,sh:'rgba(217,164,65,.7)'});
    if(t>E.abr-.2&&t<E.bar-.3)TX('ACABA DE ABRIRSE',180,410,22,CYN,t,E.abr-.3,{w:340})}
  if(t>E.bar-.3){const q=eb((t-E.bar+.3)/.5);ship(180,300,1.3*q,t);waves(345,t);
    if(t>E.tor-.2)TX('TORMENTA',180,420,30,'#fff',t,E.tor-.2,{w:340,sh:'rgba(95,170,230,.6)'});
    if(t>E.gal-.2)TX('COSTA DE GALES',180,466,22,CYN,t,E.gal-.2,{w:340});
    if(t>E.mil-.2)slam('1583',180,530,54,GLD2,t,E.mil,{st:INK,sw:9,sh:'rgba(217,164,65,.7)'})}}
// ---------- S1: Gales ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-3.5,53,12],[9,-3.75,51.57,21,eio]]);
  mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,['United Kingdom'],{fill:'rgba(217,164,65,.12)',borde:'rgba(217,164,65,.8)',lw:2});
  const [mx,my]=mapaPunto(c,-3.75,51.57);
  if(t>E.ann-.2){TX('ANN FRANCIS',180,60,32,'#fff',t,E.ann-.2,{w:340,sh:'rgba(217,164,65,.6)',out:E.bus-.3});}
  if(t>E.fra-.2)TX('BARCO MERCANTE · 1583',180,98,16,CYN,t,E.fra-.3,{w:340,out:E.bus-.3});
  if(t>E.bus-.3){TX('UN BUSCADOR CON',180,60,20,'#fff',t,E.bus-.3,{w:340});}
  if(t>E.det-.2)TX('DETECTOR DE METALES',180,92,22,GLD2,t,E.det-.3,{w:340});
  if(t>E.pla-.2){circ(mx,my,7+2*Math.sin(t*6),RED2,'#fff',2);shock(mx,my,t,E.pla,RED2,90,3,.6);TX('PLAYA DE MARGAM',180,160,18,'#fff',t,E.pla-.3,{w:340})}
  if(t>E.tes-.2){for(let i=0;i<9;i++){const k=eb((t-(E.tes+i*.06))/.25);if(k>0)coin(70+(i%5)*55+((i>4)?25:0),400+Math.floor(i/5)*44,20*k,t)}TX('TESORO DE MONEDAS',180,350,22,GLD2,t,E.tes-.2,{w:340});}
  if(t>E.ope-.3)TX('ORO Y PLATA',180,500,24,'#fff',t,E.ope-.4,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: escáner ----------
function s2(t,u){
  back(t,22);
  TX('NADIE SABÍA',180,50,24,'#fff',t,T[2]+.2,{w:340,out:E.inv-.3});if(t>E.com-.2)TX('LA COMBINACIÓN',180,88,26,GLD2,t,E.com-.2,{w:340,out:E.inv-.3});
  const a=eb((t-T[2]-.3)/.5);const xr=eo(cl((t-E.ray)/.8,0,1));
  padlock(180,250,2.1*a,t,{xray:xr});
  if(t>E.inv-.3)TX('UNIVERSIDAD DE CARDIFF',180,58,18,'#fff',t,E.inv-.3,{w:340});
  if(t>E.esc-.2){const sy=140+((t-E.esc)*90)%200;if(t<E.mec+.8){ctx.fillStyle='rgba(95,224,255,.35)';ctx.fillRect(50,sy,260,5);glow(180,sy,90,'rgba(95,224,255,.25)')}TX('ESCÁNER',180,440,26,CYN,t,E.esc-.2,{w:340,sh:'rgba(95,224,255,.6)'})}
  if(t>E.ray-.2)TX('RAYOS X',180,480,30,'#fff',t,E.ray-.2,{w:340,out:E.dim+.0});
  if(t>E.dim-.2)TX('EN 3D',180,480,30,GLD2,t,E.dim-.3,{w:340});
  if(t>E.mec-.2)TX('VIERON EL MECANISMO',180,524,20,'#fff',t,E.mec-.3,{w:340})}
// ---------- S3: el código ----------
function s3(t,u){
  back(t,33,'rgba(95,224,255,.14)');
  TX('MUESCAS ↔ LETRAS',180,56,26,'#fff',t,E.cas-.2,{w:340,out:E.cod-.3,hl:[0],hc:CYN});
  const xr=1-eo(cl((t-E.let)/.6,0,1))*.7;
  padlock(180,200,1.7,t,{xray:xr});
  if(t>E.mue-.2)TX('LAS MARCAS DE ADENTRO',180,380,20,CYN,t,E.mue-.3,{w:340,out:E.cod-.3});
  if(t>E.let-.2)TX('CON LAS LETRAS DE FUERA',180,418,20,'#fff',t,E.let-.3,{w:340,out:E.cod-.3});
  if(t>E.cod-.3)TX('EL CÓDIGO',180,370,22,'#fff',t,E.cod-.3,{w:340});
  const L=[['A',E.la],['N',E.ln],['C',E.lc],['E',E.le]];
  L.forEach(([ch,tt],i)=>{if(t>tt-.1){const q=eb((t-tt)/.35);tr(75+i*70,470,q,0,()=>{glow(0,0,60,'rgba(217,164,65,.4)');ctx.fillStyle=GLD;rr(-30,-36,60,72,10);ctx.fill();txt(ch,0,2,46,INK,{wt:'900'})});if(t<tt+.5)shock(75+i*70,470,t,tt,GLD2,70,3,.5)}})}
// ---------- S4: se abre ----------
function s4(t,u){
  back(t,44,'rgba(217,164,65,.14)');
  const op=eo(cl((t-E.abi)/.6,0,1));
  padlock(180,255,2.1,t,{open:op,letras:['A','N','C','E']});
  TX('CUATRO LETRAS',180,56,26,'#fff',t,T[4]+.1,{w:340,out:E.abi-.3,hl:[1],hc:GLD2});
  if(t>E.abi-.2){slam('¡ABIERTO!',180,450,44,GLD2,t,E.abi,{st:INK,sw:8,sh:'rgba(217,164,65,.7)'});shock(180,255,t,E.abi,GLD2,150,4,.6)}
  if(t>E.sig-.3)TX('POR PRIMERA VEZ EN SIGLOS',180,500,20,CYN,t,E.sig-.3,{w:340})}
// ---------- S5: misterio ----------
function s5(t,u){
  back(t,55);
  TX('PERO QUEDA UN',180,56,22,'#fff',t,E.per-.2,{w:340});if(t>E.mis-.2)slam('MISTERIO',180,110,40,RED2,t,E.mis,{st:INK,sw:8,sh:'rgba(224,80,58,.6)'});
  padlock(180,300,1.5,t,{open:1,letras:['A','N','C','E']});
  const q=eb((t-E.mis)/.5);if(q>0)tr(262,215,q*(1+.05*Math.sin(t*4)),0,()=>{txt('?',0,0,80,'#fff',{wt:'900',st:RED2,sw:8})});
  if(t>E.cur-.2)TX('LOS CURADORES NO SABEN',180,400,20,'#fff',t,E.cur-.2,{w:340,out:E.due-.3});
  if(t>E.due-.3)TX('¿SIGNIFICABA ALGO',180,400,22,'#fff',t,E.due-.3,{w:340});if(t>E.due-.2)TX('PARA SU DUEÑO?',180,440,24,GLD2,t,E.due-.2,{w:340});
  const ou=win(t,T[6]-.7,T[6]-.05);if(ou>0){ctx.save();ctx.globalAlpha=ou;ctx.fillStyle=GLD;rr(60,160,240,150,20);ctx.fill();ctx.restore()}}
// ---------- S6: cierre ----------
function s6(t,u){
  back(t,66,'rgba(217,164,65,.16)');
  const s=1+.03*Math.sin(t*3);tr(180,235,s,0,()=>{glow(0,0,130,'rgba(217,164,65,.35)');ctx.fillStyle=GLD;rr(-120,-75,240,150,20);ctx.fill();['A','N','C','E'].forEach((ch,i)=>txt(ch,-90+i*60,2,52,INK,{wt:'900'}))});
  TX('¿TÚ QUÉ',180,400,24,'#fff',t,E.que-.2,{w:330,out:E.ele+3});TX('PALABRA ELEGIRÍAS?',180,440,28,GLD2,t,E.pal-.2,{w:330});
  btn(180,500,22,'COMENTA',t,E.ele);if(t>E.ele&&t<E.ele+.5)shock(180,500,t,E.ele,GLD2,120,4,.5);
  if(t>48.6)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,48.6,{})}
boot([s0,s1,s2,s3,s4,s5,s6],TRS,{cap:{acc:GLD}});
