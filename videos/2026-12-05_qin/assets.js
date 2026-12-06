// ===== Reserva 33 · Armadura de hierro de Qin — recursos =====
const GLD='#c9a24a',GLD2='#e8c872',RED2='#d8452f',CYN='#7fd0e0',INK='#120a0a',CRM='#f5ecd0',PNK='#ff6fa8',IRN='#8a929a',CIN='#c8392b';
CAP.acc=GLD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(18,10,10,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2,tint='rgba(200,120,70,.14)'){bg('#120c0a','#3a2a24');glow(80,140,260,tint);glow(300,520,240,'rgba(201,162,74,.08)');dust(t,40,'rgba(240,220,200,.3)',seed,6,1.2,.35)}
function scl(x,y,s,rot=0,col=IRN,red=0){tr(x,y,s,rot,()=>{ctx.fillStyle=col;ctx.strokeStyle='#4a5058';ctx.lineWidth=3;rr(-22,-30,44,60,8);ctx.fill();ctx.stroke();if(red>0){ctx.save();ctx.globalAlpha=red;ctx.fillStyle=CIN;rr(-22,-30,44,60,8);ctx.fill();ctx.restore()}[[-12,-20],[12,-20],[-12,20],[12,20]].forEach(p=>circ(p[0],p[1],3.5,'#120a0a'))})}
function armor(x,y,s,t,n=3){tr(x,y,s,0,()=>{for(let r=0;r<n;r++)for(let c=0;c<4;c++)scl(-66+c*44+(r%2)*22,-50+r*46,.9,0,r%2?'#7d858d':IRN)})}
function btn(x,y,s,lab,t,t0){if(t<t0)return;const q=eb((t-t0)/.4),w=Math.sin((t-t0)*8);tr(x,y,q*(1+.03*w),0,()=>{glow(0,0,110,'rgba(201,162,74,.35)');ctx.fillStyle=GLD;rr(-96,-24,192,48,24);ctx.fill();txt(lab,0,1,s,INK,{wt:'900'})})}
