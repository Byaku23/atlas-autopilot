// ===== Reserva 25 · Candado del Ann Francis — recursos (marino / latón) =====
const GLD='#d9a441',GLD2='#e8b04a',RED2='#e0503a',CYN='#5fe0ff',INK='#08141f',CRM='#f5ecd0',PNK='#ff6fa8',BRS='#c58b2c';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(8,20,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(40,120,170,.18)'){bg('#050f1a','#10304a');glow(80,140,260,tint);glow(300,520,240,'rgba(217,164,65,.10)');dust(t,40,'rgba(245,236,208,.3)',seed,6,1.2,.35)}
// candado de combinación. o:{open:0..1, xray:0..1, letras:['A','N','C','E'] (cuántas se ven)}
function padlock(x,y,s,t,o={}){const op=o.open||0,xr=o.xray||0;tr(x,y,s,0,()=>{
  ctx.strokeStyle='#b9c2cc';ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-30,-8);ctx.lineTo(-30,-44-op*24);ctx.arc(0,-44-op*24,30,Math.PI,0);ctx.lineTo(30,op>0.5?-8-op*12:-8);ctx.stroke();
  ctx.fillStyle=BRS;ctx.strokeStyle='#ffe29a';ctx.lineWidth=3;rr(-52,-10,104,84,12);ctx.fill();ctx.stroke();
  for(let i=0;i<4;i++){const bx=-44+i*23;ctx.fillStyle=xr>0?'rgba(8,20,31,.85)':'#3a2a0c';rr(bx,18,20,34,5);ctx.fill();
    if(o.letras&&o.letras[i])txt(o.letras[i],bx+10,36,22,'#fff3b0',{wt:'900'});
    if(xr>0){ctx.strokeStyle='rgba(95,224,255,'+(.9*xr)+')';ctx.lineWidth=2;for(let k=0;k<3;k++){const ny=22+((i*7+k*11)%24);line(bx+3,ny,bx+17,ny,'rgba(95,224,255,'+(.9*xr)+')',2)}}}
  if(xr>0){ctx.fillStyle='rgba(95,224,255,'+(.12*xr)+')';rr(-52,-10,104,84,12);ctx.fill()}
  circ(0,2,4,'#3a2a0c')})}
function ship(x,y,s,t){tr(x,y+Math.sin(t*2)*4,s,Math.sin(t*1.6)*.06,()=>{
  ctx.fillStyle='#5a3a1c';ctx.strokeStyle='#2a1a0a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-70,0);ctx.lineTo(70,0);ctx.lineTo(50,32);ctx.lineTo(-50,32);ctx.closePath();ctx.fill();ctx.stroke();
  line(0,0,0,-86,'#2a1a0a',5);ctx.fillStyle=CRM;ctx.beginPath();ctx.moveTo(4,-82);ctx.lineTo(58,-20);ctx.lineTo(4,-12);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-4,-76);ctx.lineTo(-44,-24);ctx.lineTo(-4,-14);ctx.closePath();ctx.fill()})}
function waves(y,t){ctx.strokeStyle='rgba(95,170,230,.55)';ctx.lineWidth=3;for(let r=0;r<3;r++){ctx.beginPath();for(let x=-10;x<=370;x+=10){const yy=y+r*14+Math.sin(x*.05+t*2+r)*5;x<=-10?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke()}}
function coin(x,y,r,t){circ(x,y,r,'#f0c24a','#a87a1a',2);circ(x,y,r*.6,'rgba(0,0,0,0)','#a87a1a',1.5)}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(217,164,65,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
