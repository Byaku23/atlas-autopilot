// ===== Gemínidas — recursos. Noche violeta, horizonte coral, menta (rastros) y naranja (meteoros) =====
const TM=tema({acc:'#7dffc8',ink:'rgba(14,6,30,.92)',sw:4,bg0:'#0d0722',bg1:'#2a1148'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const MINT='#7dffc8',OR='#ff9a3d',GOLD='#ffd166',PINK='#ff5d8f',BLU='#3d7bff',INK='#12081f',CRM='#fdf3e0';
const nb=(a,b,t)=>cl((t-a)/(b-a));
const ap=(t,a,d=.4)=>eb(nb(a,a+d,t));
const T2=(s,x,y,sz,col,o={})=>txt(s,x,y,sz,col,Object.assign({wt:'900',al:'center',st:INK,sw:Math.max(3,sz*.18)},o));
const sl=(s,x,y,sz,col,t,ts)=>slam(s,x,y,sz,col,t,ts,{st:INK,sw:Math.max(6,sz*.18),sh:'rgba(255,154,61,.55)'});
function cielo(t,o={}){bg('#0d0722','#2a1148');stars(t,o.n||90,o.seed||3,1);
  const g=ctx.createLinearGradient(0,0,0,210);g.addColorStop(0,'rgba(8,3,22,.75)');g.addColorStop(1,'rgba(8,3,22,0)');ctx.fillStyle=g;ctx.fillRect(0,0,360,210)}
function cerros(t,y=470){glow(180,y+20,260,'rgba(255,110,130,.35)');
  poly([[-40,y],[40,y-34],[108,y-8],[180,y-52],[262,y-12],[320,y-40],[400,y],[400,700],[-40,700]],'#241040','#ff7a9c',2);
  poly([[-40,y+34],[60,y+2],[150,y+30],[250,y+4],[400,y+40],[400,700],[-40,700]],'#12081f');
  for(let i=0;i<9;i++){const x=14+i*43,h=14+R(i+7)*16;poly([[x-7,y+34],[x,y+34-h],[x+7,y+34]],'#0a0414')}}
// un meteoro: cabeza en (x,y), viene en dirección ang
function meteoro(x,y,ang,len,a=1,col=OR,w=3){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.lineCap='round';const x0=x-Math.cos(ang)*len,y0=y-Math.sin(ang)*len;
  const g=ctx.createLinearGradient(x0,y0,x,y);g.addColorStop(0,rgba(col,0));g.addColorStop(.7,rgba(col,.8));g.addColorStop(1,'#ffffff');ctx.strokeStyle=g;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();glow(x,y,w*4,rgba(col,.7));circ(x,y,w*.8,'#fff');ctx.restore()}
// lluvia que sale de un radiante (rx,ry)
function lluvia(t,rx,ry,n,o={}){for(let i=0;i<n;i++){const per=(o.per||1.5)*(.7+R(i*3+1)*.8);const f=((t/per)+R(i*5+2))%1;const cyc=Math.floor((t/per)+R(i*5+2));
  const a=R(i*11+cyc*17+4)*Math.PI*2,d0=14+R(i+cyc*7)*50,d=d0+f*(o.R||230);const x=rx+Math.cos(a)*d,y=ry+Math.sin(a)*d;
  if(y>520)continue;meteoro(x,y,a,Math.min(d-8,24+f*50),Math.sin(f*Math.PI)*(o.a||1),i%4===0?MINT:OR,o.w||2.6)}}
function roca(x,y,r,rot=0,o={}){ctx.save();ctx.translate(x,y);if(o.glow)glow(0,0,r*2.2,'rgba(255,154,61,.4)');ctx.rotate(rot);const P=[];for(let i=0;i<11;i++){const a=i/11*Math.PI*2,k=.8+R(i+31)*.32;P.push([Math.cos(a)*r*k,Math.sin(a)*r*k])}
  poly(P,'#9a8a98',INK,Math.max(2,r*.07));ctx.save();ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.clip();circ(r*.35,r*.4,r*.95,'rgba(40,20,50,.45)');
  [[-.35,-.3,.22],[.3,-.1,.16],[-.1,.42,.2],[.45,.42,.1],[-.55,.15,.09]].forEach(c=>{circ(c[0]*r,c[1]*r,c[2]*r,'#6c5c6e');circ(c[0]*r+r*.03,c[1]*r+r*.04,c[2]*r*.7,'#83728a')});ctx.restore();ctx.restore()}
function cometa(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<5;i++){const g=ctx.createLinearGradient(0,0,90,-60);g.addColorStop(0,'rgba(125,255,200,.75)');g.addColorStop(1,'rgba(125,255,200,0)');ctx.strokeStyle=g;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,(i-2)*4);ctx.quadraticCurveTo(44,-22+(i-2)*9,86+Math.sin(t*4+i)*6,-52+(i-2)*16);ctx.stroke()}glow(0,0,44,'rgba(190,255,230,.8)');circ(0,0,17,'#e9fff6',INK,2.6);ctx.restore()}
function tierra(x,y,r,t=0){ctx.save();glow(x,y,r*2.2,'rgba(94,180,255,.4)');ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=BLU;ctx.fill();ctx.clip();
  [[-.3,-.35,.42,.26],[.35,.25,.3,.4],[-.5,.45,.22,.18]].forEach(b=>{ctx.beginPath();ctx.ellipse(x+b[0]*r+Math.sin(t*.5)*r*.1,y+b[1]*r,b[2]*r,b[3]*r,.4,0,7);ctx.fillStyle='#4fcf7a';ctx.fill()});
  const g=ctx.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.1);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(0,0,30,.55)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke()}
function sol(x,y,r,t){glow(x,y,r*3.4,'rgba(255,200,80,.5)');ctx.save();rays(x,y,t,14,r*2,'rgba(255,209,102,.5)',1,.25,.1);ctx.restore();circ(x,y,r,GOLD,'#fff3b0',2)}
// constelación de Géminis (esquemática)
const GEM=[[-62,-70],[-20,-86],[-52,-22],[-62,36],[-82,80],[-34,76],[2,-36],[22,18],[14,76],[56,62]];
const GEML=[[0,1],[0,2],[2,3],[3,4],[3,5],[1,6],[6,7],[7,8],[7,9]];
function geminis(x,y,s,k){const P=GEM.map(p=>[x+p[0]*s,y+p[1]*s]);GEML.forEach((l,i)=>{const q=cl(k*GEML.length-i);if(q>0)line(P[l[0]][0],P[l[0]][1],lerp(P[l[0]][0],P[l[1]][0],q),lerp(P[l[0]][1],P[l[1]][1],q),'rgba(125,255,200,.75)',2.4)});
  P.forEach((p,i)=>{const a=cl(k*10-i*.8);if(a>0){const r=(i<2?6:3.6)*eb(a);glow(p[0],p[1],r*4,'rgba(255,240,200,.65)');circ(p[0],p[1],r,'#fff8e0')}})}
function tarjeta(x,y,w,h,col,o={}){rr(x-w/2,y-h/2,w,h,14);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=o.st||INK;ctx.lineWidth=3.4;ctx.stroke()}
function luna(x,y,r){glow(x,y,r*2.6,'rgba(255,240,200,.35)');ctx.save();ctx.beginPath();ctx.arc(x,y,r,-Math.PI*.5,Math.PI*.5);ctx.ellipse(x,y,r*.62,r,0,Math.PI*.5,-Math.PI*.5,true);ctx.closePath();ctx.fillStyle='#fdf0c4';ctx.fill();ctx.restore();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1.4;ctx.stroke()}
// persona acostada mirando al cielo (silueta con borde de luz)
function acostado(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';ctx.lineJoin='round';
  rr(-88,10,176,16,8);ctx.fillStyle=PINK;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  const seg=(P,w,c)=>{ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)ctx.lineTo(P[i][0],P[i][1]);ctx.strokeStyle=INK;ctx.lineWidth=w+6;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
  seg([[2,0],[36,-24],[66,6]],13,'#5b6ad8');seg([[-38,0],[8,0]],24+Math.sin(t*2),MINT);seg([[-34,-6],[-58,4],[-62,-8]],9,MINT);circ(-62,-6,15,'#f2c29a',INK,3);circ(-58,-11,2.2,INK);ctx.restore()}
function telescopio(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);line(0,0,-20,48,'#cfd3de',5);line(0,0,20,48,'#cfd3de',5);line(0,0,0,50,'#cfd3de',5);ctx.rotate(-.55);rr(-40,-13,76,26,6);ctx.fillStyle='#8f96c4';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();rr(30,-17,16,34,4);ctx.fillStyle=GOLD;ctx.fill();ctx.stroke();ctx.restore()}
function celular(x,y,s,on){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(on>0)glow(0,0,60*on,'rgba(140,190,255,.8)');rr(-22,-40,44,80,9);ctx.fillStyle='#2b2440';ctx.fill();ctx.strokeStyle='#cfd3de';ctx.lineWidth=3;ctx.stroke();rr(-17,-33,34,62,4);ctx.fillStyle=mixc('#140c26','#bcdcff',on);ctx.fill();ctx.restore()}
function ojo(x,y,s,abre,pup){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-34,0);ctx.quadraticCurveTo(0,-30*abre,34,0);ctx.quadraticCurveTo(0,30*abre,-34,0);ctx.fillStyle=CRM;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();ctx.save();ctx.clip();circ(0,0,14,'#6b4bd0',INK,2);circ(0,0,pup,INK);circ(-4,-5,3,'#fff');ctx.restore();ctx.restore()}
function reloj(x,y,r,hora){circ(x,y,r,CRM,INK,3.4);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;line(x+Math.cos(a)*(r-3),y+Math.sin(a)*(r-3),x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9),INK,2)}
  const a=hora/12*Math.PI*2-Math.PI/2,m=(hora%1)*Math.PI*2-Math.PI/2;line(x,y,x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,INK,5);line(x,y,x+Math.cos(m)*r*.75,y+Math.sin(m)*r*.75,PINK,3);circ(x,y,4,INK)}
function equis(x,y,r,k,col=PINK){if(k<=0)return;const a=cl(k*2),b=cl(k*2-1);ctx.save();ctx.lineCap='round';line(x-r,y-r,x-r+2*r*a,y-r+2*r*a,INK,13);line(x-r,y-r,x-r+2*r*a,y-r+2*r*a,col,7);if(b>0){line(x+r,y-r,x+r-2*r*b,y-r+2*r*b,INK,13);line(x+r,y-r,x+r-2*r*b,y-r+2*r*b,col,7)}ctx.restore()}
