// ===== Voyager 1: un día luz — recursos. Espacio profundo, oro (disco dorado) y cian (luz) =====
const TM=tema({acc:'#ffd166',ink:'rgba(3,3,14,.92)',sw:4,bg0:'#03030c',bg1:'#0b1238'});
const TX=(s,x,y,sz,col,t,t0,oo={})=>TM.TX(s,x,y,sz,col,t,t0,Object.assign({od:.22},oo)),TG=TM.TAG;
const GOLD='#ffd166',CY='#5ee0ff',VIO='#9b7bff',RED='#ff5d6c',GRN='#6fe08a',INK='#050510',CRM='#f3ead2',BLU='#2f7bff';
const nb=(a,b,t)=>cl((t-a)/(b-a));
const vent=(t,a,b,fi=.35,fo=.3)=>eb(nb(a,a+fi,t))*(1-nb(b-fo,b,t));   // aparece en a, sale en b
const sl=(s,x,y,sz,col,t,ts,o={})=>slam(s,x,y,sz,col,t,ts,Object.assign({st:INK,sw:Math.max(6,sz*.18),sh:'rgba(255,209,102,.55)'},o));
const T2=(s,x,y,sz,col,o={})=>txt(s,x,y,sz,col,Object.assign({wt:'900',al:'center',st:INK,sw:Math.max(3,sz*.16)},o));
function cielo(t,o={}){bg('#03030c','#0b1238');stars(t,o.n||70,o.seed||3,o.a===undefined?1:o.a);
  const g=ctx.createLinearGradient(0,0,0,230);g.addColorStop(0,'rgba(2,2,12,.7)');g.addColorStop(1,'rgba(2,2,12,0)');ctx.fillStyle=g;ctx.fillRect(0,0,360,230)}
function tierra(x,y,r,t=0){ctx.save();glow(x,y,r*2.4,'rgba(94,224,255,.35)');ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=BLU;ctx.fill();ctx.clip();
  const o=(t*6)%(r*2);ctx.fillStyle='#4fcf7a';[[-.3,-.35,.42,.26],[.35,.25,.3,.4],[-.5,.45,.22,.18]].forEach(b=>{ctx.beginPath();ctx.ellipse(x+b[0]*r+Math.sin(t*.5)*r*.1,y+b[1]*r,b[2]*r,b[3]*r,.4,0,7);ctx.fill()});
  const g=ctx.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.1);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(0,0,30,.55)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke()}
function planeta(x,y,r,col,t=0){ctx.save();glow(x,y,r*2,rgba(col,.3));circ(x,y,r,col,INK,2.6);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();const g=ctx.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.1);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(0,0,30,.5)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}
function sol(x,y,r,t){glow(x,y,r*3.4,'rgba(255,200,80,.45)');ctx.save();rays(x,y,t,14,r*2,'rgba(255,209,102,.5)',1,.25,.1);ctx.restore();circ(x,y,r,'#ffd166','#fff3b0',2)}
// sonda Voyager (disco hacia la izquierda = apunta a la Tierra). s=escala, rot=giro
function sonda(x,y,s,rot=0,t=0,o={}){ctx.save();ctx.translate(x,y+Math.sin(t*1.6)*1.6*s);ctx.rotate(rot);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
  if(o.glow)glow(0,0,60,'rgba(255,209,102,.4)');
  ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(6,-4);ctx.lineTo(70,-18);ctx.stroke();ctx.strokeStyle='#cfd3de';ctx.lineWidth=1.6;ctx.stroke();
  rr(66,-26,16,13,2);ctx.fillStyle='#8f96aa';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.stroke();
  ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(6,6);ctx.lineTo(48,34);ctx.stroke();ctx.strokeStyle='#cfd3de';ctx.lineWidth=1.6;ctx.stroke();
  rr(42,28,16,10,3);ctx.fillStyle='#b58f4a';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.stroke();
  const P=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;P.push([Math.cos(a)*11+2,Math.sin(a)*11])}poly(P,'#c9ccd6',INK,2.8);
  ctx.beginPath();ctx.ellipse(-12,0,9,30,0,0,7);ctx.fillStyle='#f1f3f8';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.ellipse(-12,0,4.5,18,0,0,7);ctx.strokeStyle='rgba(60,70,100,.45)';ctx.lineWidth=1.6;ctx.stroke();
  circ(-4,0,3,'#8f96aa',INK,1.6);circ(7,13,5.4,GOLD,INK,2);circ(7,13,2,'#a8741a',null,0);ctx.restore()}
function ondas(x,y,t,col,dir=1,n=4,sp=1,R0=60){for(let i=0;i<n;i++){const f=((t*sp*.8)+i/n)%1;ctx.save();ctx.globalAlpha=(1-f)*.7;ctx.strokeStyle=col;ctx.lineWidth=2.4*(1-f)+.6;ctx.beginPath();ctx.arc(x,y,6+f*R0,dir>0?-.9:Math.PI-.9,dir>0?.9:Math.PI+.9);ctx.stroke();ctx.restore()}}
function pulso(x,y,col=CY,r=6,tail=0){if(tail){const g=ctx.createLinearGradient(x-tail,y,x,y);g.addColorStop(0,'rgba(94,224,255,0)');g.addColorStop(1,rgba(col,.85));ctx.fillStyle=g;ctx.fillRect(x-tail,y-r*.5,tail,r)}glow(x,y,r*4,rgba(col,.55));circ(x,y,r,'#fff',col,2)}
function reloj(x,y,r,k,lab,col=GOLD){ctx.save();ctx.translate(x,y);circ(0,0,r,CRM,INK,3.4);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r-4,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.closePath();ctx.fillStyle=rgba(col,.9);ctx.fill();
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;line(Math.cos(a)*(r-4),Math.sin(a)*(r-4),Math.cos(a)*(r-9),Math.sin(a)*(r-9),INK,1.6)}circ(0,0,r*.5,CRM,INK,2.4);if(lab)txt(lab,0,r*.14,r*.4,INK,{wt:'900',al:'center'});ctx.restore()}
function calendario(x,y,s,k,dia,mes,anio,col=RED){tr(x,y,k,0,()=>{ctx.save();ctx.scale(s,s);rr(-70,-78,140,156,12);ctx.fillStyle=CRM;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();
  rr(-70,-78,140,36,12);ctx.fillStyle=col;ctx.fill();ctx.stroke();txt(mes,0,-60,20,'#fff',{st:INK,sw:3,wt:'900',al:'center'});txt(dia,0,-4,64,'#2a2236',{wt:'900',al:'center'});txt(anio,0,52,26,'#3b2f8a',{wt:'900',al:'center'});ctx.restore()})}
function sello(s,x,y,sz,col,t,t0,rot=-.12){if(t<t0)return;const k=nb(t0,t0+.25,t),sc=lerp(2.4,1,eo(k));ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.globalAlpha=k;
  const w=tw(s,sz)+22;rr(-w/2,-sz*.8,w,sz*1.6,8);ctx.fillStyle='rgba(3,3,14,.7)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();txt(s,0,sz*.1,sz,col,{wt:'900',al:'center'});ctx.restore()}
function bombilla(x,y,s,on=1,t=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(on>0)glow(0,-6,46*on,'rgba(255,230,140,.85)');ctx.beginPath();ctx.arc(0,-10,16,Math.PI*.8,Math.PI*2.2);ctx.lineTo(7,14);ctx.lineTo(-7,14);ctx.closePath();ctx.fillStyle=on>0?mixc('#9a9fb5','#fff2a8',on):'#9a9fb5';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  rr(-8,14,16,10,2);ctx.fillStyle='#8f96aa';ctx.fill();ctx.stroke();ctx.restore()}
function nevera(x,y,s,open=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);rr(-34,-62,68,124,8);ctx.fillStyle='#e9edf5';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.stroke();
  if(open>0){rr(-28,-56,56,112,5);ctx.fillStyle='#232a44';ctx.fill()}else{line(-34,-8,34,-8,INK,3);rr(20,-40,5,22,2);ctx.fillStyle='#8f96aa';ctx.fill();rr(20,2,5,26,2);ctx.fill()}ctx.restore()}
function heliosfera(x,y,rx,ry,t,a=1){ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(x,y,4,x,y,rx);g.addColorStop(0,'rgba(255,200,90,.35)');g.addColorStop(.6,'rgba(155,123,255,.3)');g.addColorStop(1,'rgba(155,123,255,.5)');ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=g;ctx.fill();
  ctx.setLineDash([7,5]);ctx.lineDashOffset=-t*8;ctx.strokeStyle=VIO;ctx.lineWidth=3;ctx.stroke();ctx.restore()}
function persona(x,y,s,col,t=0,ph=0){const b=Math.sin(t*2+ph)*1.2;ctx.save();ctx.translate(x,y+b);ctx.scale(s,s);ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-24,56);ctx.quadraticCurveTo(-26,6,0,4);ctx.quadraticCurveTo(26,6,24,56);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();circ(0,-14,15,mixc(col,'#000000',.2),INK,3);ctx.restore()}
function llave(x,y,s,rot,t=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(0,34);ctx.strokeStyle=INK;ctx.lineWidth=14;ctx.stroke();ctx.strokeStyle='#cfd3de';ctx.lineWidth=8;ctx.stroke();
  ctx.beginPath();ctx.arc(0,-38,14,Math.PI*.15,Math.PI*.85,true);ctx.strokeStyle=INK;ctx.lineWidth=14;ctx.stroke();ctx.strokeStyle='#cfd3de';ctx.lineWidth=8;ctx.stroke();ctx.restore()}
function chip(x,y,s,k=1,col=GRN){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);for(let i=0;i<5;i++){rr(-26+i*11-2,-34,5,68,1);ctx.fillStyle='#b9bfd0';ctx.fill()}rr(-30,-22,60,44,6);ctx.fillStyle='#232a44';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();circ(0,0,7,col,INK,2);ctx.restore()}
