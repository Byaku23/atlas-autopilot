// ===== Reserva 20 · Pez de piedra del Baikal — escenas =====
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(127,216,240,.35)');ctx.fillStyle=CYN;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
const BAI=[[103.9,51.6],[105.3,52.0],[106.7,53.0],[108.2,54.4],[109.5,55.5],[109.9,55.8]];
// ---------- S0: Baikal, Siberia ----------
function s0(t,u){
  const c=mapaCam(t,[[0,100,57,4.6],[6.2,106.5,53.5,10,eio]]);
  mapaTextura(TEX,c,{dim:.38,sat:1.1});mapaPaises(c,['Russia'],{fill:'rgba(127,216,240,.14)',borde:'rgba(127,216,240,.6)',lw:1.5});
  ctx.save();ctx.strokeStyle='rgba(95,200,255,.95)';ctx.lineWidth=Math.max(4,c.z?c.z*.5:6);ctx.lineCap='round';ctx.beginPath();BAI.forEach((p,i)=>{const [x,y]=mapaPunto(c,p[0],p[1]);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.restore();
  if(t>E.sie-.2){const n=countV(0,7600,t,E.sie,1.4);TX(fmtN(Math.round(n))+' AÑOS',180,64,36,CYN,t,E.sie-.2,{w:340,sh:'rgba(127,216,240,.7)'})}
  if(t>E.bai-.2){const [bx,by]=mapaPunto(c,106.7,53.0);shock(bx,by,t,E.bai,CYN,100,3,.6);TX('LAGO BAIKAL',180,430,26,'#fff',t,E.bai-.2,{w:340,out:E.pez-.3})}
  if(t>E.sib-.2)TX('SIBERIA',180,470,24,'#bfe8ff',t,E.sib-.2,{w:340,out:E.pez-.3});
  if(t>E.pez-.3){TX('UN PEZ',180,430,28,'#fff',t,E.pez-.3,{w:340});TX('DE PIEDRA',180,470,32,GLD,t,E.pez+.1,{w:340,sh:'rgba(232,176,74,.6)'})}}
// ---------- S1: el pez ----------
function s1(t,u){
  back(t,12);
  const q=spring(t-T[1],12,5);const gr=t>E.ran;stonefish(180,230,2.6*Math.min(1,q),t,{glow:true,groove:gr&&t<E.cue,cord:t>E.cue?eo(cl((t-E.cue)/.8,0,1)):0});
  if(t>E.piz-.2)TX('PIZARRA GRIS',180,60,24,'#fff',t,E.piz-.2,{w:340,out:E.cin+1.2});
  if(t>E.cin-.2){const L=eo(cl((t-E.cin)/.5,0,1));line(180-160*L*.5,360,180+160*L*.5,360,CYN,3);tag('≈ 5 CM',180,392,15,CYN,INK,t,E.cin-.2,{});}
  if(t>E.bo-.2)TX('BOCA TALLADA',180,440,22,'#fff',t,E.bo-.2,{w:340,out:E.ran-.3});
  if(t>E.oj-.2){TX('OJOS PEQUEÑOS',180,476,20,CYN,t,E.oj-.2,{w:340,out:E.ran-.3});shock(142,223,t,E.oj,CYN,60,3,.5)}
  if(t>E.ran-.2){TX('UNA RANURA',180,440,26,GLD,t,E.ran-.2,{w:340,sh:'rgba(232,176,74,.6)',out:E.cue+1});shock(182,230,t,E.ran,GLD,80,3,.6)}
  if(t>E.cue-.2)TX('PARA UNA CUERDA',180,478,22,'#fff',t,E.cue-.4,{w:340});
  const ou=win(t,T[2]-.7,T[2]-.05);if(ou>0){glow(180,320,90*ou,'rgba(255,179,71,.8)');circ(180,320,70*ou,'#ffb347')}}
// ---------- S2: señuelos ----------
function s2(t,u){
  back(t,21,'rgba(95,200,255,.2)');
  ctx.fillStyle='rgba(30,90,160,.35)';ctx.fillRect(0,230,360,410);for(let i=0;i<5;i++){ctx.strokeStyle='rgba(180,230,255,.25)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=360;x+=12)ctx.lineTo(x,232+Math.sin(x*.06+t*2+i)*3+i*0);ctx.stroke()}
  const k=eb((t-T[2]-.1)/.4);if(k>0){line(255,0,255,lerp(40,330,k),'#e8d9a8',2);lure(255,lerp(40,330,k)+10,1.6*k,t+k,1.57+Math.sin(t*3)*.1)}
  const f=eb((t-E.sen+.4)/.5);if(f>0){const fx=lerp(60,200,eo(cl((t-E.sen)/.8,0,1)));tr(fx,360,f,0,()=>{ctx.fillStyle='#e6a04a';ctx.beginPath();ctx.ellipse(0,0,26,12,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(-38,-10);ctx.lineTo(-38,10);ctx.closePath();ctx.fill();circ(14,-3,2.4,'#111')})}
  TX('OBJETOS PARECIDOS',180,56,22,'#fff',t,E.obj-.2,{w:340,out:E.sen-.3});
  if(t>E.sen-.3)TX('SEÑUELOS',180,70,30,GLD,t,E.sen-.3,{w:340,sh:'rgba(232,176,74,.6)'});
  if(t>E.pes-.2)TX('DE PESCA',180,480,26,'#fff',t,E.pes-.2,{w:340});
  if(t>E.art-.2)TX('ARTIFICIALES',180,516,22,CYN,t,E.art-.2,{w:340})}
// ---------- S3: la tumba ----------
function s3(t,u){
  back(t,31,'rgba(181,69,42,.12)');
  TX('LA TUMBA',180,56,26,'#fff',t,E.tum-.2,{w:340,out:E.cue2+.5});
  if(t>E.olk-.2)TX('REGIÓN DE OLKHON',180,92,17,CYN,t,E.olk-.3,{w:340});
  const k=eb((t-E.tum+.2)/.5);if(k>0)grave(180,250,1.35*k,t,{ochre:eo(cl((t-E.ocr)/.6,0,1)),stones:eo(cl((t-E.pie+.2)/.8,0,1))});
  if(t>E.cue2-.2)TX('CUERPO DE LADO',180,420,22,'#fff',t,E.cue2-.2,{w:340,out:E.ocr-.3});
  if(t>E.ocr-.3)TX('OCRE ROJO',180,420,26,'#e06a4a',t,E.ocr-.3,{w:340,out:E.pie-.3,sh:'rgba(181,69,42,.7)'});
  if(t>E.pie-.3)TX('PIEDRAS GRANDES',180,420,24,'#d8dde6',t,E.pie-.3,{w:340})}
// ---------- S4: ¿quién era? ----------
function s4(t,u){
  back(t,42);
  TX('MUY MAL CONSERVADO',180,60,22,'#fff',t,T[4]+.1,{w:340});
  const q=eb((t-T[4]-.2)/.4);tr(180,230,q,0,()=>{glow(0,0,90,'rgba(127,216,240,.25)');ctx.strokeStyle='rgba(232,220,192,.55)';ctx.setLineDash([6,6]);ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(0,30);ctx.moveTo(-30,-20);ctx.lineTo(30,-20);ctx.moveTo(0,30);ctx.lineTo(-22,80);ctx.moveTo(0,30);ctx.lineTo(22,80);ctx.stroke();circ(0,-68,16,null,'rgba(232,220,192,.55)',3)});
  if(t>E.hom-.3)TX('¿HOMBRE',100,400,28,CYN,t,E.hom-.3,{});
  if(t>E.muj-.3)TX('O MUJER?',255,400,28,PNK,t,E.muj-.3,{});
  if(t>E.muj){tr(180,230,eb((t-E.muj)/.3),0,()=>{txt('?',0,40,130,GOLDQ,{wt:'900',st:INK,sw:9})});shock(180,230,t,E.muj,PNK,120,4,.6)}}
const GOLDQ='#e8b04a';
// ---------- S5: el ajuar ----------
function s5(t,u){
  back(t,53);
  if(t>T[5]+.1)TX('JUNTO A ÉL',180,56,24,'#fff',t,T[5]+.1,{w:340});
  for(let i=0;i<12;i++){const k=eb((t-(E.doc+.1+i*.06))/.3);if(k>0)tr(60+(i%4)*80,150+Math.floor(i/4)*70,k,0,()=>{circ(0,0,17,SHL,'#d8dde6',2);circ(-4,-4,5,'rgba(255,255,255,.25)')})}
  if(t>E.doc-.2){TX('12 OBJETOS DE PIEDRA',180,400,24,'#fff',t,E.doc-.2,{w:340,sh:'rgba(127,216,240,.5)'});}
  const b=eb((t-E.her+.1)/.4);if(b>0){bone(180,450,1.5*b,-.15);if(t>E.hue-.2)TX('UNA HERRAMIENTA DE HUESO',180,500,19,GLD,t,E.her-.3,{w:340})}}
// ---------- S6: más antiguo ----------
function s6(t,u){
  back(t,64,'rgba(232,176,74,.12)');
  TX('LO IMPORTANTE',180,56,26,'#fff',t,E.imp-.2,{w:340,out:E.cie-.3});
  const L=eo(cl((t-E.imp)/.8,0,1));line(30,300,30+300*L,300,'#cfd8e8',4);
  // marcas: 7.600 (nuevo hallazgo) y 7.400 (otros)
  if(t>E.imp+.3){circ(60,300,9,GLD,'#fff',2);stonefish(60,240,.8,t,{});TX('7.600',60,350,18,GLD,t,E.imp+.3,{w:120});}
  if(t>E.cie-.2){circ(260,300,9,SHL,'#fff',2);lure(260,240,1.1,t,0);TX('7.400',260,350,18,'#cfd8e8',t,E.cie-.2,{w:120})}
  if(t>E.cie-.2){const q=eo(cl((t-E.cie)/.7,0,1));line(60,300,lerp(60,260,q),300,CYN,6)}
  if(t>E.cie-.2)TX('150 A 200 AÑOS',180,430,28,CYN,t,E.cie-.2,{w:340,sh:'rgba(127,216,240,.6)'});
  if(t>E.ant-.3)TX('MÁS ANTIGUO',180,470,26,'#fff',t,E.ant-.3,{w:340});
  if(t>E.con-.3){tag('EL MÁS ANTIGUO DE LA ZONA',180,515,13,GLD,INK,t,E.con-.3,{})}}
// ---------- S7: a propósito ----------
function s7(t,u){
  back(t,75,'rgba(181,69,42,.12)');
  TX('ESTA VEZ',180,56,22,'#fff',t,E.est-.2,{w:340,out:E.pro+1});
  const k=eb((t-T[7]-.1)/.4);if(k>0)grave(180,240,1.15*k,t,{ochre:.9,stones:1});
  const f=eb((t-E.dej+.1)/.4);if(f>0){const p=eo(cl((t-E.dej)/.8,0,1));stonefish(lerp(180,205,p),lerp(100,215,p),1.1*f,t,{glow:true})}
  if(t>E.pro-.2)TX('A PROPÓSITO',180,400,26,GLD,t,E.pro-.2,{w:340,out:E.inv-.3,sh:'rgba(232,176,74,.6)'});
  if(t>E.dif-.3)TX('CON UN DIFUNTO',180,440,22,'#fff',t,E.dif-.3,{w:340,out:E.inv-.3});
  if(t>E.inv-.2)TX('NO SE SABE SI ERA',180,400,20,'#fff',t,E.inv-.3,{w:340});
  if(t>E.sim-.2)TX('SIMBÓLICO',100,440,22,CYN,t,E.sim-.2,{});
  if(t>E.rit-.2)TX('O RITUAL',255,440,22,PNK,t,E.rit-.2,{});
  if(t>E.rit){const q=eb((t-E.rit)/.35);tr(180,235,q,0,()=>{ctx.fillStyle='#10304a';rr(-120,-75,240,150,20);ctx.fill();ctx.strokeStyle=CYN;ctx.lineWidth=2.6;ctx.stroke();txt('SU SENTIDO',0,-18,24,'#fff',{wt:'900'});txt('¿?',0,24,38,GLD,{wt:'900'})});shock(180,235,t,E.rit,CYN,130,4,.6)}}
// ---------- S8: cierre ----------
function s8(t,u){
  back(t,86,'rgba(127,216,240,.16)');
  const s=1+.05*Math.sin(t*3);tr(180,190,spring(t-T[8],12,5)*s,0,()=>{glow(0,0,110,'rgba(127,216,240,.4)');stonefish(0,0,2.4,t,{})});
  TX('¿QUÉ CREES QUE',180,376,24,'#fff',t,T[8]+.3,{w:330,out:E.com});TX('QUISO DECIR?',180,412,26,CYN,t,E.qu+.3,{w:330,out:E.com});
  btn(180,470,22,'COMENTA',t,E.com);if(t>E.com&&t<E.com+.5)shock(180,470,t,E.com,CYN,120,4,.5);
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,60,16,PNK,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:CYN}});
