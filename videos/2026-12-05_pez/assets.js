// ===== Reserva 50 · Pez de 130 años (matalote azul) — recursos =====
const AQU='#5ad0e0',AQU2='#b8f0f8',GLD='#ffd24d',RED2='#ff5a5a',INK='#08171f',PNK='#ff6fa8',FSH='#6a8fa8';
CAP.acc=AQU2;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(8,23,31,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(90,208,224,.14)'){bg('#06141b','#0f2c3a');glow(80,140,260,tint);glow(300,520,240,'rgba(255,210,77,.06)');
 ctx.strokeStyle='rgba(184,240,248,.08)';ctx.lineWidth=2;for(let i=0;i<8;i++){ctx.beginPath();for(let x=0;x<=360;x+=20)ctx.lineTo(x,80+i*75+Math.sin(x/40+t*1.5+i)*6);ctx.stroke()}dust(t,30,'rgba(220,245,255,.3)',seed,6,1.2,.35)}
function fish(x,y,s,t,flip=1){tr(x,y+Math.sin(t*2)*4,s*flip,0,()=>{ctx.fillStyle=FSH;ctx.strokeStyle='#3a5a70';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(-80,0);ctx.quadraticCurveTo(-30,-34,40,-18);ctx.quadraticCurveTo(70,-8,78,6);ctx.quadraticCurveTo(40,30,-30,26);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#4a6f88';ctx.beginPath();ctx.moveTo(-80,0);ctx.lineTo(-112,-26+Math.sin(t*5)*5);ctx.lineTo(-112,26+Math.sin(t*5)*5);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(-20,-28);ctx.quadraticCurveTo(10,-52,34,-18);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#d8e8f0';ctx.beginPath();ctx.ellipse(70,12,9,6,.4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(52,-4,5,0,Math.PI*2);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(53,-4,2.4,0,Math.PI*2);ctx.fill()})}
function otolith(x,y,s,t,rings=10){tr(x,y,s,0,()=>{ctx.fillStyle='#f0e6d0';ctx.strokeStyle='#8a7a5a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,70,48,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.strokeStyle='#8a7a5a';ctx.lineWidth=2;for(let i=1;i<=rings;i++){ctx.beginPath();ctx.ellipse(0,0,70*i/(rings+1),48*i/(rings+1),0,0,Math.PI*2);ctx.stroke()}})}
function atom(x,y,s,t){tr(x,y,s,0,()=>{ctx.strokeStyle=GLD;ctx.lineWidth=4;for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*Math.PI/3+t*.8);ctx.beginPath();ctx.ellipse(0,0,50,18,0,0,Math.PI*2);ctx.stroke();ctx.restore()}ctx.fillStyle=RED2;ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.fill()})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(90,208,224,.35)');ctx.fillStyle=AQU;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
