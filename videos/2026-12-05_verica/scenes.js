// ===== Reserva 18 · Verica — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(232,176,74,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
function mapBase(c,names,fill,borde){mapaTextura(TEX,c,{dim:.36,sat:1.1});mapaPaises(c,names,{fill:fill,borde:borde,lw:2})}
// ---------- S0: Roma invade Britania ----------
function s0(t,u){
  const c=mapaCam(t,[[0,5,47,6.2],[5.5,2,50,6.8,eio]]);
  mapBase(c,['Italy','United Kingdom','France'],'rgba(200,57,43,.18)','rgba(232,176,74,.8)');
  const [rx,ry]=mapaPunto(c,12.5,41.9),[bx,by]=mapaPunto(c,-1.2,51.0);
  if(t>E.rom-.2){circ(rx,ry,7,RED,'#fff',2);TX('ROMA',rx,ry+24,18,'#fff',t,E.rom-.2,{})}
  if(t>E.bri-.2){const p=eo(cl((t-E.bri)/1.0,0,1));arrowTo(rx,ry,bx,by,p,RED,5);circ(bx,by,6,GLD,'#fff',2)}
  if(t>E.bri-.2)TX('BRITANIA',bx,by-26,18,GLD,t,E.bri-.2,{});
  if(t>E.c43-.4)slam('AÑO 43',180,80,46,GLD,t,E.c43,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});if(t>E.c43&&t<E.c43+.7)shock(180,80,t,E.c43,GLD,140,4,.7);
  if(t>E.muj-.8)TX('¿Y SI EMPEZÓ',180,468,22,'#fff',t,E.muj-.8,{w:330});if(t>E.muj-.2)TX('CON UNA MUJER?',180,506,26,PNK,t,E.muj-.2,{w:340,sh:'rgba(255,111,168,.6)'})}
// ---------- S1: Verica huye a Roma ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,-1,51.5,16],[3.2,-1,51.5,16],[7.2,6,46.5,6.2,eio],[9,12.2,43.5,8.5,eio]]);
  mapBase(c,['United Kingdom','France','Italy'],'rgba(95,168,255,.2)','rgba(232,176,74,.9)');
  const [bx,by]=mapaPunto(c,-1.2,51.0),[rx,ry]=mapaPunto(c,12.5,41.9);
  if(t>E.ver-.2){circ(bx,by,7+2*Math.sin(t*6),GLD,'#fff',2);shock(bx,by,t,E.ver,GLD,90,3,.6);TX('VERICA',180,60,34,GLD,t,E.ver-.2,{w:340,out:E.c40-.4,sh:'rgba(232,176,74,.7)'})}
  if(t>E.atr-.2)TX('LOS ATREBATES',180,106,22,'#fff',t,E.atr-.3,{w:340,out:E.c40-.4});
  if(t>E.c40-.2)slam('AÑO 40',180,70,38,GLD,t,E.c40,{st:INK,sw:7,sh:'rgba(232,176,74,.7)',out:E.huy-.3});
  if(t>E.pod-.3&&t<E.huy)TX('PIERDE EL PODER',180,125,24,RED,t,E.pod-.3,{w:340,out:E.huy-.3});
  if(t>E.huy-.1){const p=eo(cl((t-E.huy)/1.8,0,1));arrowTo(bx,by,rx,ry,p,RED,5)}
  if(t>E.rom2-.1){circ(rx,ry,7,RED,'#fff',2);TX('ROMA',rx,ry+26,18,'#fff',t,E.rom2-.1,{})}
  if(t>E.ayu-.2)TX('PIDE AYUDA',180,470,26,'#fff',t,E.ayu-.2,{w:330,hl:[1],hc:GLD});
  if(t>E.cla-.2)TX('AL EMPERADOR CLAUDIO',180,512,19,GLD,t,E.cla-.3,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: Dion Casio ----------
function s2(t,u){
  back(t,12);
  TX('DION CASIO',180,60,26,'#fff',t,E.dio-.2,{w:340,sh:'rgba(232,176,74,.5)'});
  const k=eb((t-E.dio+.2)/.4);if(k>0)scroll(180,200,1.5*k);
  if(t>E.rue-.2){const a=eo(cl((t-E.rue+.2)/.5,0,1));ctx.save();ctx.globalAlpha=a;txt('RUEGO',180,205,22,'#8a5a14',{wt:'900'});ctx.restore();TX('SU RUEGO...',180,330,24,'#fff',t,E.rue-.2,{w:330})}
  if(t>E.inv-.3){const q=spring(t-E.inv+.3,12,5);shield(105,450,1.25*Math.min(1,q));shield(255,450,1.25*Math.min(1,q));slam('INVASIÓN',180,450,34,RED,t,E.inv,{st:'#fff',sw:6,sh:'rgba(200,57,43,.8)'});shock(180,450,t,E.inv,RED,140,4,.6)}}
// ---------- S3: ¿rey? ----------
function s3(t,u){
  back(t,21,'rgba(95,168,255,.14)');
  const q=spring(t-T[3],12,5);tr(180,170,q,0,()=>{crown(0,-36,1.6);txt('VERICA',0,34,40,'#fff',{wt:'900',st:INK,sw:8})});
  if(t>E.rey1-.2&&t<E.rus-.4){slam('REY',180,300,54,GLD,t,E.rey1,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});}
  if(t>E.rus-.2){TX('MILES RUSSELL',180,300,26,'#fff',t,E.rus-.2,{w:340,sh:'rgba(95,168,255,.6)'});if(t>E.bou-.2)TX('UNIV. DE BOURNEMOUTH',180,338,17,CYN,t,E.bou-.3,{w:340})}
  if(t>E.muj2-.3){slam('¿UNA MUJER?',180,450,38,PNK,t,E.muj2,{st:INK,sw:7,sh:'rgba(255,111,168,.7)'});shock(180,450,t,E.muj2,PNK,140,4,.6)}}
// ---------- S4: el nombre ----------
function s4(t,u){
  back(t,31);
  TX('PISTA 1: EL NOMBRE',180,60,24,'#fff',t,E.pis-.2,{w:340});
  const L='VERICA'.split('');L.forEach((ch,i)=>{const k=eb((t-(E.nom+i*.06))/.3);if(k<=0)return;const last=i==5;tr(48+i*53,230,k*(last&&t>E.ter?1+.25*Math.sin(Math.min(1,(t-E.ter)*4)*Math.PI)*0+.3*Math.min(1,(t-E.ter)*3):1),0,()=>{ctx.fillStyle=last&&t>E.ter?GLD:'#16264f';rr(-24,-34,48,68,10);ctx.fill();ctx.strokeStyle=last&&t>E.ter?'#fff':BLU;ctx.lineWidth=2.4;ctx.stroke();txt(ch,0,14,46,last&&t>E.ter?INK:'#fff',{wt:'900'})})});
  if(t>E.ter){shock(48+5*53,230,t,E.ter,GLD,100,4,.6)}
  if(t>E.ter-.2)TX('TERMINA EN «A»',180,350,26,GLD,t,E.ter-.2,{w:340,sh:'rgba(232,176,74,.6)'});
  if(t>E.fem-.3){TX('COMO MUCHOS',180,420,22,'#fff',t,E.fem-.8,{w:330});TX('NOMBRES FEMENINOS',180,458,24,PNK,t,E.fem-.3,{w:340,sh:'rgba(255,111,168,.6)'})}}
// ---------- S5: las monedas ----------
function s5(t,u){
  back(t,42);
  TX('PISTA 2: LAS MONEDAS',180,60,23,'#fff',t,E.mon-.3,{w:340});
  const k=eb((t-E.mon+.2)/.5);if(k>0)coin(180,250,95,t,{s:k,flip:false});
  if(t>E.jin-.2)TX('UNA JINETE DELGADA',180,400,24,CYN,t,E.jin-.2,{w:340,out:E.gue-.4,sh:'rgba(95,243,255,.6)'});
  if(t>E.del&&t<E.gue-.3)shock(180,250,t,E.del,CYN,120,3,.6);
  if(t>E.gue-.3){TX('DISTINTA DE LOS',180,400,22,'#fff',t,E.gue-.3,{w:330});TX('GUERREROS DE OTRAS',180,436,22,GLD,t,E.gue-.1,{w:340});TX('MONEDAS',180,470,22,GLD,t,E.gue,{})}}
// ---------- S6: rex ----------
function s6(t,u){
  back(t,53,'rgba(200,57,43,.14)');
  if(t>E.rex-.2){slam('REX = REY',180,90,44,GLD,t,E.rex,{st:INK,sw:8,sh:'rgba(232,176,74,.8)'});shock(180,90,t,E.rex,GLD,140,4,.7)}
  const k=eb((t-E.rex+.2)/.4);if(k>0)tr(180,230,k,0,()=>{crown(0,0,2.2)});
  if(t>E.sol-.3){TX('NO SOLO DE',180,370,22,'#fff',t,E.sol-.3,{w:330});TX('HOMBRES',180,412,34,PNK,t,E.hom-.2,{w:340,sh:'rgba(255,111,168,.6)'})}
  if(t>E.cle-.3){tag('SE USÓ CON CLEOPATRA',180,490,15,GLD,INK,t,E.cle-.3,{})}}
// ---------- S7: otras gobernantes ----------
function s7(t,u){
  back(t,64,'rgba(255,111,168,.12)');
  TX('OTRAS GOBERNANTES',180,60,24,'#fff',t,E.gob-.4,{w:340,sh:'rgba(255,111,168,.5)'});
  const a=eb((t-E.car+.1)/.4),b=eb((t-E.bdc+.1)/.4);
  if(a>0){queen(100,250,2.2*a,'#7a5cff',t);tag('CARTIMANDUA',100,370,14,'#7a5cff','#fff',t,E.car-.1,{});if(t<E.car+.6)shock(100,250,t,E.car,'#7a5cff',90,3,.5)}
  if(b>0){queen(260,250,2.2*b,RED,t);tag('BOUDICA',260,370,14,RED,'#fff',t,E.bdc-.1,{});if(t<E.bdc+.6)shock(260,250,t,E.bdc,RED,90,3,.5)}
  if(t>E.car-.2)TX('MISMA ÉPOCA',180,450,22,GLD,t,E.car-.3,{w:330})}
// ---------- S8: cuidado ----------
function s8(t,u){
  back(t,75);
  if(t>E.cui-.2){slam('CUIDADO',180,90,46,RED,t,E.cui,{st:'#fff',sw:8,sh:'rgba(200,57,43,.8)'});shock(180,90,t,E.cui,RED,140,4,.7)}
  if(t>E.int-.2)TX('ES UNA INTERPRETACIÓN',180,200,21,'#fff',t,E.int-.3,{w:340,hl:[2],hc:GLD});
  if(t>E.rus2-.2)TX('DE RUSSELL',180,240,28,GLD,t,E.rus2-.2,{w:340,sh:'rgba(232,176,74,.6)'});
  if(t>E.acu-.2){TX('NO UN ACUERDO',180,330,24,'#fff',t,E.acu-.3,{w:340,out:E.exp-.1});}
  if(t>E.exp-.2){const q=eb((t-E.exp+.2)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#4a1710';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=RED;ctx.lineWidth=2.6;ctx.stroke();txt('NO HAY',0,-18,26,'#fff',{wt:'900'});txt('CONSENSO',0,16,26,GLD,{wt:'900'})});if(t<E.exp+.6)shock(180,235,t,E.exp,RED,130,4,.6)}}
// ---------- S9: cierre ----------
function s9(t,u){
  back(t,86,'rgba(232,176,74,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[9],12,5)*s,0,()=>{glow(0,0,110,'rgba(232,176,74,.4)');txt('?',0,14,140,GLD,{wt:'900',st:INK,sw:10,sh:'rgba(232,176,74,.8)'})});
  TX('¿TÚ QUÉ CREES?',180,376,26,'#fff',t,T[9]+.3,{w:330,out:E.com});
  btn(180,470,22,'COMENTA',t,E.com);if(t>E.com&&t<E.com+.5)shock(180,470,t,E.com,GLD,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8,s9],TRS,{cap:{acc:GLD}});
