// ===== UNESCO: tradiciones vivas — fiesta de noche: ciruela, cempasúchil, magenta y turquesa =====
const TM=tema({acc:'#ffd23f',ink:'rgba(28,6,32,.93)',sw:4,bg0:'#2a0f33',bg1:'#6b1f4a'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const GOLD='#ffd23f',ORA='#ff8c1a',PNK='#ef476f',TUR='#2ee6c8',GRN='#52c41a',VIO='#8f5bd9',CRM='#fff3dd',INK='#1c0620',WHT='#ffffff',BRN='#8a5a2b',BLU='#1c7c8c';
const nb=(a,b,t)=>cl((t-a)/(b-a));
const pop_=(t0,t,d=.4)=>eb(nb(t0,t0+d,t));
const T2=(s,x,y,sz,col,o={})=>txt(s,x,y,sz,col,Object.assign({wt:'900',al:'center',st:INK,sw:Math.max(3,sz*.18)},o));
function fondo(t,a='#2a0f33',b='#6b1f4a',o={}){bg(a,b);if(o.pic!==false)picado(t,o.y||14);dust(t,o.n||30,'rgba(255,210,63,.55)',o.seed||4,8,1.6,.7)}
// papel picado arriba
function picado(t,y=14){const C=[PNK,TUR,GOLD,ORA,VIO,GRN];ctx.save();for(let i=-1;i<9;i++){const x=i*46+8,w=40,sw=Math.sin(t*2+i)*.06;ctx.save();ctx.translate(x+w/2,y+Math.sin(i*.9)*4);ctx.rotate(sw);ctx.globalAlpha=.9;ctx.fillStyle=C[(i+6)%6];ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(w/2,0);ctx.lineTo(w/2,26);for(let k=3;k>=-3;k--)ctx.lineTo(k*w/7,(k%2?34:26));ctx.lineTo(-w/2,26);ctx.closePath();ctx.fill();
  ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(28,6,32,.55)';circ(0,12,4.5,'rgba(28,6,32,.55)',null,0);circ(-11,14,2.4,'rgba(28,6,32,.55)',null,0);circ(11,14,2.4,'rgba(28,6,32,.55)',null,0);ctx.restore()}line(-10,y,370,y,'rgba(255,243,221,.7)',1.2);ctx.restore()}
function flor(x,y,r,col,rot=0,cen=GOLD){for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.55,r*.34,a,0,7);ctx.fillStyle=col;ctx.fill()}circ(x,y,r*.3,cen,null,0)}
// alfombra floral redonda (vista cenital); k = 0..1 cuánto está construida; scat = deshecha
function alfombra(x,y,R0,t,o={}){const k=o.k===undefined?1:o.k,sc=o.scat||0,C=[PNK,ORA,TUR,GOLD,VIO,'#e63946'];
  ctx.save();ctx.translate(x,y);if(o.sq)ctx.scale(1,o.sq);ctx.rotate(o.rot||0);
  if(sc<.6){ctx.globalAlpha=(1-sc/.6)*cl(k*3);circ(0,0,R0*1.06,'#2d6a2f',INK,3);ctx.globalAlpha=1}
  const rings=6;let n=0;for(let j=0;j<rings;j++){const rr_=R0*(j+.55)/rings,m=Math.max(1,Math.round(2*Math.PI*rr_/(R0*.15)));
    for(let i=0;i<m;i++,n++){const a=i/m*Math.PI*2+j*.2,order=(j+i/m)/rings;if(order>k)continue;
      const rnd=R(n*7+3),rnd2=R(n*13+5);let px=Math.cos(a)*rr_,py=Math.sin(a)*rr_;
      if(sc>0){px+=sc*(rnd-.35)*220;py+=sc*(rnd2-.5)*150}
      const petal=(i%Math.max(1,Math.round(m/8))<Math.max(1,Math.round(m/16)));const col=C[(j*2+(petal?1:0))%6];
      flor(px,py,R0*.092*(1+(petal?.12:0)),col,a+sc*8*(rnd-.5),petal?CRM:GOLD)}}
  if(k>.05){flor(0,0,R0*.17*(1-sc),CRM,t*.15,ORA)}ctx.restore()}
// pie / huella que pisa
function pie(x,y,s,flip=1,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s*flip,s);ctx.beginPath();ctx.moveTo(-14,-34);ctx.bezierCurveTo(14,-44,22,-8,12,10);ctx.bezierCurveTo(8,20,14,34,2,40);ctx.bezierCurveTo(-14,46,-20,26,-14,12);ctx.bezierCurveTo(-8,-2,-24,-24,-14,-34);ctx.closePath();ctx.fillStyle=CRM;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();line(-12,10,12,6,INK,3);ctx.restore()}
function persona(x,y,s,col,t=0,ph=0,o={}){const b=Math.abs(Math.sin(t*(o.v||3)+ph))*3;ctx.save();ctx.translate(x,y-b);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
  if(o.arms){const w=Math.sin(t*6+ph)*6;ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-12,10);ctx.lineTo(-30,-20+w);ctx.moveTo(12,10);ctx.lineTo(30,-20-w);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=5.5;ctx.stroke();circ(-30,-22+w,5,GOLD,INK,2);circ(30,-22-w,5,GOLD,INK,2)}
  const wd=o.skirt?30:20;ctx.beginPath();ctx.moveTo(-wd,56);ctx.quadraticCurveTo(-wd*.5,4,0,2);ctx.quadraticCurveTo(wd*.5,4,wd,56);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  if(o.skirt){line(-wd+6,44,wd-6,44,CRM,3)}circ(0,-12,13,o.head||'#c98d63',INK,3);ctx.restore()}
function sello(s,x,y,sz,col,t,t0,rot=-.1){if(t<t0)return;const k=nb(t0,t0+.25,t),sc=lerp(2.4,1,eo(k));ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.globalAlpha=k;ctx.font='900 '+sz+'px '+DISP;
  const w=tw(s,sz)+26;rr(-w/2,-sz*.82,w,sz*1.66,9);ctx.fillStyle='rgba(28,6,32,.88)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();txt(s,0,sz*.33,sz,col,{wt:'900',al:'center'});ctx.restore()}
function cruz(x,y,r,t,t0){if(t<t0)return;const k=eo(nb(t0,t0+.22,t));ctx.save();ctx.lineCap='round';const L=(a,b,c,d,p)=>{if(p<=0)return;line(a,b,lerp(a,c,p),lerp(b,d,p),INK,15);line(a,b,lerp(a,c,p),lerp(b,d,p),PNK,9)};L(x-r,y-r,x+r,y+r,cl(k*2));L(x+r,y-r,x-r,y+r,cl(k*2-1));ctx.restore()}
function nota(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(-6,12,9,7,-.4,0,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();line(2,10,2,-22,INK,5);line(2,10,2,-22,col,2.4);poly([[2,-24],[17,-16],[17,-8],[2,-15]],col,INK,2.4);ctx.restore()}
function olla(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-42,-18);ctx.bezierCurveTo(-60,30,-30,46,0,46);ctx.bezierCurveTo(30,46,60,30,42,-18);ctx.closePath();ctx.fillStyle='#b5562f';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
  line(-46,8,46,8,GOLD,4);ctx.beginPath();ctx.ellipse(0,-18,44,10,0,0,7);ctx.fillStyle='#7a2f1c';ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,243,221,.55)';ctx.lineWidth=4;ctx.lineCap='round';for(let i=0;i<3;i++){const f=((t*.5)+i/3)%1;ctx.globalAlpha=(1-f)*.8;ctx.beginPath();const bx=(i-1)*20;ctx.moveTo(bx,-30-f*34);ctx.quadraticCurveTo(bx+10,-40-f*34,bx,-50-f*34);ctx.quadraticCurveTo(bx-10,-60-f*34,bx,-68-f*34);ctx.stroke()}ctx.restore()}
function tambor(x,y,s,hit=0){ctx.save();ctx.translate(x,y);ctx.scale(s*(1+hit*.08),s*(1-hit*.06));rr(-32,-30,64,66,8);ctx.fillStyle=PNK;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
  ctx.beginPath();for(let i=0;i<=8;i++){const px=-32+i*8,py=i%2?26:-20;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.strokeStyle=CRM;ctx.lineWidth=2.6;ctx.stroke();
  rr(-35,-36,70,11,4);ctx.fillStyle=GOLD;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();rr(-35,30,70,11,4);ctx.fill();ctx.stroke();ctx.restore()}
function sombrilla(x,y,r,t){ctx.save();ctx.translate(x,y);line(0,0,0,r*1.7,INK,7);line(0,0,0,r*1.7,GOLD,3.4);const C=[PNK,GOLD,TUR,VIO];const o=(t*30)%(r*.5);
  ctx.beginPath();ctx.moveTo(-r,0);ctx.bezierCurveTo(-r,-r*.9,r,-r*.9,r,0);ctx.closePath();ctx.save();ctx.clip();for(let i=-6;i<8;i++){ctx.fillStyle=C[(i+8)%4];ctx.fillRect(i*r*.25+o,-r,r*.25,r)}ctx.restore();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
  for(let i=0;i<9;i++){const px=-r+i*r/4,sw=Math.sin(t*7+i)*3;line(px,0,px+sw,16,GOLD,2.4);circ(px+sw,19,3.4,CRM,INK,1.6)}circ(0,-r*.68,6,GOLD,INK,2.4);ctx.restore()}
function pez(x,y,s,rot=0,col='#ffb703'){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);poly([[-16,0],[-30,-11],[-30,11]],col,INK,2.6);ctx.beginPath();ctx.ellipse(0,0,20,10,0,0,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();circ(10,-2,2.4,INK,null,0);ctx.restore()}
function red(x,y,w,h,k,t){ctx.save();ctx.translate(x,y);const n=9;ctx.lineCap='round';for(let i=0;i<=n*2;i++){const p=cl(k*(n*2+3)-i,0,1);if(p<=0)continue;const a=i/(n*2);
  const dir=(s)=>{const x0=-w/2+(a*2-.5*1)*w*s;return x0};const sx=-w/2+(a*2-1)*w;line(sx,0,sx+w*p,h*p,CRM,1.6);const sx2=w/2-(a*2-1)*w;line(sx2,0,sx2-w*p,h*p,CRM,1.6)}ctx.restore()}
function cesta(x,y,s,k=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.arc(0,-26,42,Math.PI,0);ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.stroke();ctx.strokeStyle='#d9b566';ctx.lineWidth=6;ctx.stroke();
  const P=()=>{ctx.beginPath();ctx.moveTo(-62,-26);ctx.lineTo(62,-26);ctx.lineTo(44,48);ctx.lineTo(-44,48);ctx.closePath()};P();ctx.fillStyle='#8a6a30';ctx.fill();ctx.save();P();ctx.clip();
  for(let r=0;r<8;r++)for(let c=-5;c<5;c++){if((r*10+c+5)/80>k)continue;rr(c*14+(r%2)*7,-26+r*9.4,13,8,3);ctx.fillStyle=(r+c)%2?'#e8c87a':'#c9a04e';ctx.fill();ctx.strokeStyle='rgba(28,6,32,.5)';ctx.lineWidth=1.2;ctx.stroke()}ctx.restore();P();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();ctx.restore()}
function mano(x,y,s,col='#c98d63',rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);for(let i=0;i<4;i++){rr(-17+i*9,-34+(i==0||i==3?6:0),8,30,4);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.stroke()}ctx.save();ctx.translate(-18,6);ctx.rotate(-.8);rr(-5,-20,10,24,5);ctx.fillStyle=col;ctx.fill();ctx.stroke();ctx.restore();rr(-18,-10,37,34,10);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();ctx.restore()}
function pin(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-22,-24,-20,-52,0,-52);ctx.bezierCurveTo(20,-52,22,-24,0,0);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.2;ctx.stroke();circ(0,-33,7,CRM,INK,2.4);ctx.restore()}
function tarjeta(x,y,w,h,col){rr(x-w/2,y-h/2,w,h,14);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke()}
