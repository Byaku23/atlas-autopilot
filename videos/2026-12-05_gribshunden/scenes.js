// ===== Reserva 04 · Gribshunden — escenas =====
const SK=[-7,3],GP=[15.9,56.1];   // punto aproximado: Stora Ekö (Blekinge)
const NOMB=['Denmark','Sweden','Germany','Poland','Norway','Finland','Estonia','Latvia','Lithuania','Russia'];
function mapBase(t,c,o={}){mapaTextura(TEX,c,{dim:.35,sat:1.1});
  mapaPaises(c,NOMB,{fill:'rgba(255,255,255,.05)',borde:'rgba(255,255,255,.5)',lw:1.2});
  if(o.den){mapaPaises(c,['Denmark'],{fill:'rgba(179,32,46,'+(.42*o.den)+')',borde:'#ff7b8a',lw:2})}
  if(o.sue){mapaPaises(c,['Sweden'],{fill:'rgba(255,179,71,'+(.38*o.sue)+')',borde:AM,lw:2})}}
// ---------- S0: explosión ----------
function s0(t,u){
  back(t,2);
  const fly=eio(cl((t-(T[1]-.8))/.7,0,1));
  const sink=eo(cl((t-E.hun)/1.6,0,1));
  seaB(380,t,1);
  ctx.save();ctx.globalAlpha=1-fly;
  const bob=Math.sin(t*2)*3;
  ship(180,330+bob+sink*130,1.1,sink*.35,{fire:t>E.inc?eb((t-E.inc)/.4)*(1-sink*.7):0,t});
  if(t<E.hun+1.2&&t>E.anc-.6){}
  ctx.restore();
  // explosión
  if(t>E.exp){const q=cl((t-E.exp)/.6,0,1);ctx.save();ctx.globalAlpha=(1-q)*.9;circ(180,300,30+q*150,AM);ctx.restore();ctx.save();ctx.globalAlpha=(1-q)*.5;ctx.fillStyle='#fff';ctx.fillRect(0,0,360,640);ctx.restore();shock(180,300,t,E.exp,'#fff',170,5,.6);burst(180,300,t,E.exp,[FR,AM,'#fff'],26,120,.8,4)}
  TX('1495',180,70,48,AM,t,.1,{out:E.din+.5,sh:'rgba(255,122,47,.8)'});
  if(t>E.din-.1)TX('DINAMARCA',180,70,28,'#fff',t,E.din-.1,{out:E.exp-.2});
  if(t>E.exp-.1)slam('¡EXPLOTÓ!',180,500,34,FR,t,E.exp,{st:INK,sw:7});
  if(t>E.inc)TX('SE INCENDIÓ',180,500,28,AM,t,E.inc,{out:E.hun-.4,w:330});
  if(t>E.hun)TX('SE HUNDIÓ',180,500,30,'#fff',t,E.hun,{out:E.anc,w:330});
  if(t>E.anc-.1){const a=eb((t-E.anc+.1)/.4);anchorI(180,150,1.2*a*(1-fly));TX('ANCLADO',180,500,28,CR,t,E.anc-.1,{w:330})}
  if(t>T[1]-.8){ctx.save();ctx.globalAlpha=fly;circ(180,285,lerp(30,50,fly),FR,'#fff',3);ctx.restore()}}
// ---------- S1: mapa Báltico ----------
function s1(t,u){
  const c=mapaCam(t-T[1],[[0,15,59,17],[3,16,58.5,19,eio]]);
  mapBase(t,c,{den:win(t,T[1]+.5,99),sue:win(t,T[1]+.9,99)});
  const k=1-eo(cl((t-T[1]-.1)/.5,0,1));if(k>0){ctx.save();circ(180,285,50*k,FR,'#fff',3);ctx.restore()}
  const [px,py]=mapaPunto(c,GP[0],GP[1]);const a=eb((t-E.balt+.6)/.4);
  circ(px,py,5+2*Math.sin(t*6),FR,'#fff',2);
  TX('MAR BÁLTICO',180,86,26,'#fff',t,E.balt-.1,{w:330,sh:'rgba(28,90,134,.9)'});
  if(t>T[1]+.3)tag('HOY, EN EL FONDO',180,495,16,FR,'#fff',t,T[1]+.3,{})}
// ---------- S2: el barco ----------
function s2(t,u){
  back(t,9);seaB(430,t,1);
  const bob=Math.sin(t*2)*3;const cas=win(t,E.cas-.1,E.flo+1.2)>0?1:0;
  const k=spring(t-T[2]-.1,10,5);
  ship(180,390+bob,1.5*k,0,{castle:t>E.cas,t});
  TX('GRIBSHUNDEN',180,70,32,AM,t,E.gri-.1,{sh:'rgba(255,122,47,.8)'});
  if(t>E.grifo-.1)TX('"EL GRIFO"',180,110,22,'#fff',t,E.grifo-.1,{});
  if(t>E.ins-.1&&t<E.juan-.2)tag('BUQUE INSIGNIA',180,500,16,AM,INK,t,E.ins-.1,{});
  if(t>E.juan-.1){const q=eb((t-E.juan+.1)/.4);crown(180,215,1.3*q);TX('REY JUAN',180,500,24,'#fff',t,E.juan-.1,{out:E.cas-.2})}
  if(t>E.cas-.1){TX('UN CASTILLO FLOTANTE',180,500,20,GD,t,E.cas-.1,{w:330});shock(180,310,t,E.cas,GD,130,4,.6)}}
// ---------- S3: mapa zoom ----------
function s3(t,u){
  const c=mapaCam(t-T[3],[[0,15,58.5,17],[3.5,GP[0]-.3,GP[1]+.5,62,(p)=>eio(eio(p))]]);
  mapBase(t,c,{sue:win(t,E.sue-.1,99)});
  const [px,py]=mapaPunto(c,GP[0],GP[1]);
  if(t>E.sto-.2){const q=spring(t-E.sto,12,6);ctx.save();ctx.globalAlpha=cl((t-E.sto+.2)*6);shock(px,py,t,E.sto,FR,60,3,.6);circ(px,py,7+3*Math.sin(t*6),FR,'#fff',2.4);line(px,py-6,px,py-60*q,'rgba(255,255,255,.85)',2);ctx.restore();tag('STORA EKÖ',px,py-72*q,15,FR,'#fff',t,E.sto,{})}
  TX('FRENTE A SUECIA',180,70,26,AM,t,E.hun2-.1,{out:E.sto-.3,w:330});
  if(t>E.sto-.1)TX('AGUAS DEL BÁLTICO',180,70,22,'#fff',t,E.sto-.1,{w:330});
  if(t>E.cons-.1&&t<E.arq-.1){const a=win(t,E.cons-.1,E.arq-.1);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#7a4a24';rr(60,470,240,26,6);ctx.fill();ctx.strokeStyle='#d9a066';ctx.lineWidth=2;ctx.stroke();for(let i=0;i<5;i++)line(90+i*45,474,90+i*45,492,'#d9a066',1.5);ctx.restore();TX('LA MADERA SE CONSERVA',180,530,18,'#fff',t,E.cons-.1,{out:E.arq-.1,w:330})}
  if(t>E.arq-.1)TX('ARQUEÓLOGOS LO ESTUDIAN',180,530,18,GD,t,E.arq-.1,{w:330})}
// ---------- S4: cota de malla ----------
function s4(t,u){
  back(t,18);
  const ch=[['SOUTHAMPTON',E.sou],['SÖDERTÖRN',E.sod],['ESTOCOLMO',E.est]];
  const gone=1-cl((t-E.hal+.1)/.4,0,1);
  ctx.save();ctx.globalAlpha=gone;
  TX('INVESTIGADORES DE',180,60,18,AM,t,T[4]+.1,{w:330});
  ch.forEach(([n,te],i)=>{const k=eb((t-te+.2)/.4);tr(180,150+i*70,k,0,()=>{ctx.fillStyle='rgba(28,90,134,.65)';rr(-110,-24,220,48,12);ctx.fill();ctx.strokeStyle=AM;ctx.lineWidth=2.4;ctx.stroke();txt(n,0,2,20,'#fff',{wt:'900'})})});
  ctx.restore();
  if(t>E.hal-.1){TX('HALLARON ALGO',180,60,26,'#fff',t,E.hal-.1,{w:330})}
  if(t>E.cota-.2){const k=spring(t-E.cota,11,5.5);glow(180,290,150,'rgba(217,138,82,.3)');mail(180,290,230,160,k);shock(180,290,t,E.cota,CU,130,4,.6)}
  if(t>E.cota-.2&&t<E.cobre-.2)TX('COTA DE MALLA',180,430,26,CR,t,E.cota-.1,{out:E.cobre-.2,w:330});
  if(t>E.cobre-.1&&t<E.proa-.3)TX('ALEACIÓN DE COBRE',180,430,24,CU,t,E.cobre-.1,{out:E.cal+.1,w:330});
  if(t>E.cal-.1&&t<E.proa-.3)TX('CALIDAD EXCEPCIONAL',180,480,22,'#fff',t,E.cal-.1,{out:E.proa-.3,w:330});
  if(t>E.proa-.3){const a=eb((t-E.proa+.3)/.4);ship(180,425,.55*a,0,{});TX('JUSTO BAJO LA PROA',180,495,20,AM,t,E.proa-.2,{w:330})}}
// ---------- S5: ¿de quién? ----------
function s5(t,u){
  back(t,22);
  mail(110,170,120,85,.9,1);
  const k=spring(t-E.sab,10,5);
  tr(250,180,k,0,()=>{txt('?',0,30,100,AM,{wt:'900',st:INK,sw:8})});
  TX('NO SE SABE DE QUIÉN ERA',180,70,20,'#fff',t,E.sab-.1,{w:330});
  if(t>E.equ-.1){TX('¿EQUIPO ANTIGUO',180,330,22,'#fff',t,E.equ-.1,{out:E.rep-.2,w:330})}
  if(t>E.rep-.1){const q=eb((t-E.rep+.1)/.4);recycle(180,400,1.4*q,t*1.5);TX('REPARADO Y REUTILIZADO',180,480,20,AM,t,E.rep-.1,{out:E.ana-.2,w:330})}
  if(t>E.ana-.1){TX('LOS ANÁLISIS DIRÁN',180,480,22,'#fff',t,E.ana-.1,{w:330});const q=eb((t-E.ana+.1)/.4);tr(180,400,q,0,()=>{circ(-6,-6,24,null,CR,5);line(12,12,30,30,CR,7)})}
  const ou=cl((t-(E.vie-.1))/.5,0,1);if(ou>0){ctx.save();ctx.globalAlpha=eo(ou);circ(180,300,70*eo(ou),'#12304f',AM,3);txt('?',180,322,90,CR,{wt:'900'});ctx.restore()}}
// ---------- S6: guerra naval ----------
function s6(t,u){
  back(t,26);
  const sh=1-eo(cl((t-T[6]-.1)/.6,0,1));if(sh>0){ctx.save();ctx.globalAlpha=sh;circ(180,300,70*sh,'#12304f',AM,3);ctx.restore()}
  TX('FINALES DE LA EDAD MEDIA',180,66,22,AM,t,E.edad-.5,{w:330});
  const a1=eb((t-E.pie-.1)/.4);
  if(t>E.pie-.1)tag('CADA PIEZA',180,120,16,FR,'#fff',t,E.pie-.1,{});
  seaB(430,t,.8);
  if(t>E.gue-.2){const q=eb((t-E.gue+.2)/.4);ship(80,380+Math.sin(t*2)*3,.6*q,0,{});ship(280,380+Math.cos(t*2)*3,.6*q,0,{});TX('GUERRA NAVAL',180,520,24,'#fff',t,E.gue-.2,{out:E.arm-.2,w:330})}
  if(t>E.arm-.2){const q=eb((t-E.arm+.2)/.4);tr(180,260,q,0,()=>{sword(-70,0,1,-.6);txt('→',0,12,34,AM,{wt:'900'});});const rc=t>E.fue?Math.max(0,1-(t-E.fue)*4):0;cannon(250,260,.9*q,rc);TX('LLEGAN LAS ARMAS DE FUEGO',180,510,18,FR,t,E.arm-.2,{w:330})}
  if(t>E.fue){burst(312,255,t,E.fue,[FR,AM,'#fff'],18,90,.6,4);shock(312,255,t,E.fue,AM,80,4,.5)}}
// ---------- S7: CTA ----------
function s7(t,u){
  back(t,30);seaB(400,t,1);
  TX('¿QUÉ OTRO BARCO?',180,66,28,'#fff',t,T[7]+.1,{w:330,hl:[2],hc:AM,sh:'rgba(255,122,47,.7)'});
  const rise=eo(cl((t-E.res)/1.4,0,1));
  ship(180,lerp(520,330,rise),1.1,0,{castle:rise>.5});
  if(t>E.res-.1)TX('RESCATADO DEL FONDO',180,150,20,AM,t,E.res-.1,{w:330});
  if(t>E.cmt){const q=eb((t-E.cmt)/.4);tr(180,450,q*(1+.03*Math.sin(t*8)),0,()=>{glow(0,0,110,'rgba(255,179,71,.35)');ctx.fillStyle=AM;rr(-96,-24,192,48,24);ctx.fill();txt('COMENTA',0,1,22,INK,{wt:'900'})});shock(180,450,t,E.cmt,AM,120,4,.5)}
  if(t>E.sig)tag('SÍGUEME PARA MÁS',180,510,15,FR,'#fff',t,E.sig,{})}
boot([s0,s1,s2,s3,s4,s5,s6,s7],TRS,{cap:{acc:AM}});
