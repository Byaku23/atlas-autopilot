// ===== Reserva 14 · Ramsés II en el Delta — recursos (arena / oro / turquesa) =====
const GD='#e0b04a',TQ='#2fb5b0',SA='#c9a063',INK='#1b1409',CR='#f5ecd0',RD='#e04a4a',WH='#fff';
CAP.acc=GD;
const TEX=mapaCargar('../../catalogo/mapa/blue_marble.jpg',[-182.76,172.6,90,-62.97]);
const TX=(s,x,y,sz,col,t,t0,o={})=>mtext(s,x,y,sz,col,t,t0,Object.assign({stroke:'rgba(27,20,9,.92)',sw:Math.max(3.5,sz*.2)},o));
function back(t,seed=2){bg('#1b1409','#5a3d12');glow(180,150,260,'rgba(224,176,74,.16)');glow(180,600,240,'rgba(47,181,176,.08)');dust(t,40,'rgba(245,236,208,.45)',seed,6,1.2,.35)}
// cabeza colosal con nemes y doble corona. crown: 1 con corona; dmg: tocado dañado; crack
function pharaoh(x,y,s,t,o={}){tr(x,y,s,0,()=>{
  const st='#b99a63',sd='#8c7040',ln='#f1dca6';
  ctx.fillStyle=st;ctx.strokeStyle=ln;ctx.lineWidth=2.4;
  if(o.crown){ // doble corona: blanca arriba + roja detrás
    ctx.fillStyle='#d9c9a0';ctx.beginPath();ctx.moveTo(-14,-52);ctx.quadraticCurveTo(-18,-100,0,-112);ctx.quadraticCurveTo(18,-100,14,-52);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-114,6,'#d9c9a0',ln,2);
    ctx.fillStyle='#b5523c';ctx.beginPath();ctx.moveTo(-26,-50);ctx.lineTo(-26,-84);ctx.lineTo(-14,-84);ctx.lineTo(-14,-52);ctx.closePath();ctx.fill();ctx.stroke()}
  // nemes
  ctx.fillStyle=sd;ctx.beginPath();ctx.moveTo(-54,-40);ctx.quadraticCurveTo(0,-72,54,-40);ctx.lineTo(62,60);ctx.lineTo(34,60);ctx.lineTo(30,-10);ctx.lineTo(-30,-10);ctx.lineTo(-34,60);ctx.lineTo(-62,60);ctx.closePath();ctx.fill();ctx.stroke();
  // cara
  ctx.fillStyle=st;ctx.beginPath();ctx.ellipse(0,0,32,44,0,0,TAU);ctx.fill();ctx.stroke();
  ctx.fillStyle='#4a3a1c';ctx.fillRect(-18,-12,12,4);ctx.fillRect(6,-12,12,4);
  line(0,-4,-3,14,sd,2.4);line(-12,28,12,28,sd,2.6);
  ctx.fillStyle=sd;ctx.fillRect(-6,40,12,16);
  if(o.dmg){ctx.fillStyle='rgba(27,20,9,.8)';ctx.beginPath();ctx.moveTo(-54,-40);ctx.lineTo(-30,-48);ctx.lineTo(-40,-20);ctx.closePath();ctx.fill()}
})}
function glyphs(x,y,w,h,seed,col){ctx.save();ctx.fillStyle='rgba(60,45,20,.9)';ctx.strokeStyle=col||GD;ctx.lineWidth=2;rr(x-w/2,y-h/2,w,h,8);ctx.fill();ctx.stroke();ctx.lineWidth=1.8;for(let i=0;i<5;i++){const gx=x-w/2+14+i*(w-28)/4;for(let j=0;j<Math.floor(h/26);j++){const gy=y-h/2+14+j*24;ctx.beginPath();const k=seed+i*7+j*3;if(k%3==0){ctx.arc(gx,gy,5,0,TAU)}else if(k%3==1){ctx.moveTo(gx-5,gy+5);ctx.lineTo(gx,gy-6);ctx.lineTo(gx+5,gy+5)}else{ctx.moveTo(gx-6,gy);ctx.lineTo(gx+6,gy);ctx.moveTo(gx,gy-6);ctx.lineTo(gx,gy+6)}ctx.stroke()}}ctx.restore()}
function person(x,y,h,col){ctx.fillStyle=col||'#fff';circ(x,y-h+10,10,col||'#fff');rr(x-9,y-h+22,18,h*.5,4);ctx.fill();ctx.fillRect(x-8,y-h*.3,6,h*.3);ctx.fillRect(x+2,y-h*.3,6,h*.3)}
