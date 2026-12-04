// ===== El Niño 2026: naranja = agua caliente, celeste = agua fría =====
const TM=tema({acc:'#ff9a3d',ink:'rgba(6,14,28,.92)',sw:4,bg0:'#061426',bg1:'#0b2a44'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const HOT='#ff5a36',ORG='#ff9a3d',YEL='#ffd54a',ICE='#59d6ff',DEEP='#0b3d6e',INK='#06101f',GRN='#6fe08a',DRY='#e0a13a',CRM='#f6efdc';
// textura mundial dibujada dos veces para cruzar el Pacífico (longitudes 0..360)
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const nb=(a,b,t)=>cl((t-a)/(b-a));
function texPart(img,c,off){const G=[-182.76+off,172.6+off,90,-62.97],W=img.naturalWidth,H=img.naturalHeight,hl=180/(MAPA_K*c.s),ha=320/c.s;
  const K=(v,a,b)=>Math.max(a,Math.min(b,v)),L0=K(c.lon-hl,G[0],G[1]),L1=K(c.lon+hl,G[0],G[1]),A0=K(c.lat+ha,G[3],G[2]),A1=K(c.lat-ha,G[3],G[2]);
  if(L1<=L0||A0<=A1)return;const fx=W/(G[1]-G[0]),fy=H/(G[2]-G[3]);
  ctx.drawImage(img,(L0-G[0])*fx,(G[2]-A0)*fy,(L1-L0)*fx,(A0-A1)*fy,180+(L0-c.lon)*MAPA_K*c.s,320-(A0-c.lat)*c.s,(L1-L0)*MAPA_K*c.s+.8,(A0-A1)*c.s)}
function base(c,o={}){ctx.fillStyle='#0a1a33';ctx.fillRect(0,0,360,640);
  if(TEX.complete&&TEX.naturalWidth){ctx.save();ctx.imageSmoothingQuality='high';
    texPart(TEX,c,0);texPart(TEX,c,360);
    // franja de unión en el Pacífico (océano), encima de los bordes de la textura
    const [x0]=mapaPunto(c,170.5,0),[x1]=mapaPunto(c,179.5,0);ctx.drawImage(TEX,TEX.naturalWidth-60,0,4,TEX.naturalHeight,x0,320-(90-c.lat)*c.s,x1-x0,152.97*c.s);
    ctx.restore()}
  ctx.fillStyle='rgba(2,10,28,'+(o.dim===undefined?.28:o.dim)+')';ctx.fillRect(0,0,360,640);
  const g=ctx.createLinearGradient(0,0,0,240);g.addColorStop(0,'rgba(4,14,26,.82)');g.addColorStop(1,'rgba(4,14,26,0)');ctx.fillStyle=g;ctx.fillRect(0,0,360,240);
  const g2=ctx.createLinearGradient(0,470,0,640);g2.addColorStop(0,'rgba(4,14,26,0)');g2.addColorStop(1,'rgba(4,14,26,.7)');ctx.fillStyle=g2;ctx.fillRect(0,470,360,170)}
const pais=(c,n,col,a,lw=1.4)=>{if(a<=0)return;ctx.save();ctx.globalAlpha=a;mapaPaises(c,Array.isArray(n)?n:[n],{fill:col,borde:'#fff',lw});ctx.restore()};
const bordes=(c,a=.35)=>{ctx.save();ctx.globalAlpha=a;mapaPaises(c,null,{borde:'#fff',lw:.7});ctx.restore()};
// mancha de agua caliente en el Pacífico ecuatorial
function mancha(c,lon,lat,rx,ry,t,a){if(a<=0)return;const [x,y]=mapaPunto(c,lon,lat),w=rx*MAPA_K*c.s,h=ry*c.s;
  ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='source-over';
  [[1.35,'255,213,74',.34],[1,'255,150,50',.5],[.66,'255,80,40',.65],[.34,'214,20,40',.75]].forEach((L,i)=>{ctx.beginPath();for(let k=0;k<=60;k++){const an=k/60*6.2832,r=1+.07*Math.sin(an*5+t*2.2+i*2)+.04*Math.sin(an*9-t*3);const px=Math.cos(an)*w*L[0]*r,py=Math.sin(an)*h*L[0]*r;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}
    ctx.fillStyle='rgba('+L[1]+','+(L[2]*a)+')';ctx.fill()});ctx.restore()}
function pez(x,y,s,col,t,ph=0,dir=1){ctx.save();ctx.translate(x,y+Math.sin(t*5+ph)*2.4);ctx.scale(s*dir,s);const c=Math.sin(t*11+ph)*4;
  ctx.beginPath();ctx.ellipse(0,0,13,7,0,0,7);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-11,0);ctx.lineTo(-22,-7+c);ctx.lineTo(-22,7+c);ctx.closePath();ctx.fill();ctx.stroke();circ(7,-2,2,INK,null,0);ctx.restore()}
function flecha(x,y,len,dir,col,lw,wavy,t){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';const P=[];for(let i=0;i<=20;i++){const f=i/20;P.push([x+dir*len*f,y+Math.sin(f*9+t*7)*wavy])}
  for(const [c,w] of [[INK,lw+4],[col,lw]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}
  const e=P[20];ctx.beginPath();ctx.moveTo(e[0]+dir*13,e[1]);ctx.lineTo(e[0]-dir*3,e[1]-10);ctx.lineTo(e[0]-dir*3,e[1]+10);ctx.closePath();ctx.fillStyle=col;ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.fill();ctx.stroke();ctx.restore()}
function nube(x,y,s,col='#dfe9f5'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.arc(-14,2,11,0,7);ctx.arc(0,-6,15,0,7);ctx.arc(16,2,11,0,7);ctx.rect(-14,2,30,11);ctx.fillStyle=col;ctx.fill();ctx.restore()}
function lluvia(x,y,s,t,k){if(k<=0)return;tr(x,y,s*k,0,()=>{for(let i=0;i<7;i++){const f=(t*1.7+i*.37)%1,px=-24+i*8;line(px,12+f*26,px-4,20+f*26,rgba(ICE,1-f*.7),3)}nube(0,0,1.15)})}
function sol(x,y,s,t,k){if(k<=0)return;tr(x,y,s*k,0,()=>{for(let i=0;i<10;i++){const a=i*.628+t*.8;line(Math.cos(a)*18,Math.sin(a)*18,Math.cos(a)*27,Math.sin(a)*27,YEL,4)}circ(0,0,15,YEL,INK,2.4);
  line(-7,-3,-3,-3,INK,2.5);line(3,-3,7,-3,INK,2.5);line(-5,6,5,6,INK,2.5)})}
function gota(x,y,s,col=ICE){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-14);ctx.bezierCurveTo(11,0,11,12,0,12);ctx.bezierCurveTo(-11,12,-11,0,0,-14);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.stroke();ctx.restore()}
function estrella(x,y,r,t,k){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);glow(0,0,r*3.4,YEL,.5);const P=[];for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.sin(t)*.08,q=i%2?r*.32:(i%4?r*.62:r*1.35);P.push([Math.cos(a-Math.PI/2)*q,Math.sin(a-Math.PI/2)*q])}poly(P,'#fff3b0',INK,2);ctx.restore()}
function termo(x,y,h,k,col=HOT){ctx.save();ctx.translate(x,y);rr(-11,-h,22,h,11);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  rr(-5,-6-(h-14)*cl(k),10,(h-14)*cl(k)+6,5);ctx.fillStyle=col;ctx.fill();circ(0,8,19,col,INK,3);ctx.restore()}
function bote(x,y,s,t){const b=Math.sin(t*2.1)*3;ctx.save();ctx.translate(x,y+b);ctx.rotate(Math.sin(t*1.7)*.05);ctx.scale(s,s);
  poly([[-52,0],[52,0],[34,20],[-38,20]],'#8a5a2b',INK,3);line(-4,0,-4,-58,INK,4);poly([[0,-56],[38,-14],[0,-10]],CRM,INK,2.6);
  circ(-26,-22,8,'#c98a5e',INK,2.4);poly([[-36,0],[-34,-13],[-18,-13],[-14,0]],ORG,INK,2.4);poly([[-40,-27],[-26,-38],[-12,-27]],'#e9d28a',INK,2);line(-18,-8,18,18,INK,2.4);ctx.restore()}
function olas(y,col,t,amp,sp){ctx.save();ctx.beginPath();ctx.moveTo(-60,720);for(let x=-60;x<=420;x+=10)ctx.lineTo(x,y+Math.sin(x*.045+t*sp)*amp);ctx.lineTo(420,720);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.restore()}
const cx_=(x,a=14,b=346)=>Math.max(a,Math.min(b,x));
const sl=(s,x,y,sz,col,t,ts,o={})=>slam(s,x,y,sz,col,t,ts,Object.assign({st:INK,sw:Math.max(6,sz*.18),sh:'rgba(255,90,54,.5)'},o));
