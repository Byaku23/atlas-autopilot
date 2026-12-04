// ===== El Niño 2026 — escenas =====
const PAC=(t,keys)=>mapaCam(t,keys);

// S0 gancho: el Pacífico se enciende; estrella de Navidad
function s0(t,u){
  const c=PAC(t,[[0,215,2,2.5],[3.0,222,3,3.1],[5.5,262,-4,4.6]]);
  base(c);bordes(c);
  mancha(c,226,0,48,9,t,.7+.3*nb(0,E.h_jam+.4,t));
  shock(...mapaPunto(c,235,0),t,E.h_fue,'rgba(255,150,50,.9)',150,6,.9);
  shock(...mapaPunto(c,235,0),t,E.h_jam,'rgba(255,90,54,.9)',190,7,1);
  TX('EL NIÑO',180,102,52,ORG,t,-.6,{w:340,out:E.h_nom-.3});
  TX('MÁS FUERTE',180,162,38,'#fff',t,-.6,{w:340,out:E.h_nom-.3});
  TX('JAMÁS REGISTRADO',180,208,27,YEL,t,E.h_jam-.4,{w:340,out:E.h_nom-.3});
  TG('YA ESTÁ AQUÍ',180,430,20,HOT,'#fff',t,E.h_aqui-.1,{out:E.h_nom-.2});
  TX('SU NOMBRE VIENE',180,102,30,'#fff',t,E.h_nom-.1,{w:340});
  TX('DE LA NAVIDAD',180,150,36,YEL,t,E.h_nav-.3,{w:340});
  const k=eb(nb(E.h_nav-.1,E.h_nav+.35,t));estrella(180,330,24,t,k);burst(180,330,t,E.h_nav,[YEL,'#fff',ORG],22,110,.9,3);
}

// S1 OMM: el más intenso desde 1950
function s1(t,u){
  bg('#07182c','#0d2f50');stars(t,50,3,.5);
  TG('ORGANIZACIÓN METEOROLÓGICA MUNDIAL',180,82,12.5,ICE,INK,t,E.a_org-.1,{out:E.a_mil-.5});
  TX('LO CONFIRMÓ',180,126,32,'#fff',t,E.a_org+.7,{w:340,out:E.a_int-.4});
  TG('JUEVES 3 DE DICIEMBRE',180,170,14,CRM,INK,t,E.a_jue-.2,{out:E.a_int-.3});
  TX('EL MÁS INTENSO',180,122,34,ORG,t,E.a_int-.3,{w:340,out:E.a_mil-.5});
  TX('DESDE QUE EMPEZARON',180,162,22,'#fff',t,E.a_reg-.7,{w:340,out:E.a_mil-.5});
  TX('LOS REGISTROS EN',180,100,28,'#fff',t,E.a_mil-.4,{w:340});
  const n=Math.round(lerp(2026,1950,eio(nb(E.a_mil-.3,E.a_cin+.2,t))));
  if(t>E.a_mil-.4)sl(String(n),180,164,62,YEL,t,E.a_mil-.35);
  // globo terráqueo con termómetro
  const k=eb(nb(E.a_org-.3,E.a_org+.3,t));
  tr(112,338,k,0,()=>{circ(0,0,72,DEEP,ICE,4);ctx.save();ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.clip();const o=(t*26)%190;
    for(let j=-1;j<2;j++){const x=o+j*190-95;poly([[x,-48],[x+34,-40],[x+26,-12],[x+4,-4],[x-14,-28]],GRN,null,0);poly([[x+24,4],[x+50,14],[x+38,48],[x+28,56],[x+18,24]],GRN,null,0);poly([[x+88,-30],[x+120,-22],[x+112,6],[x+92,0]],GRN,null,0)}ctx.restore();
    circ(0,0,72,null,'#fff',2.5)});
  const lv=.25+.3*nb(E.a_org,E.a_jue,t)+.55*eb(nb(E.a_int-.1,E.a_int+.7,t));
  if(k>0){termo(262,408,170,Math.min(lv,1.04));
    line(246,262,292,262,'#fff',2.5);txt('récord previo',312,280,11,'#fff',{wt:'800',al:'center'})}
  shock(262,258,t,E.a_int+.35,'rgba(255,90,54,.95)',110,6,.8);burst(262,258,t,E.a_int+.35,[HOT,ORG,YEL],20,100,.8,3);
  // línea de tiempo
  const q=nb(E.a_mil-.3,E.a_cin+.2,t);if(q>0){line(40,470,320,470,'rgba(255,255,255,.35)',5);line(320,470,320-280*eio(q),470,ORG,5);
    circ(320,470,7,ORG,'#fff',2);txt('2026',320,495,13,'#fff',{wt:'900',al:'center'});circ(320-280*eio(q),470,8,YEL,'#fff',2);if(q>.97)txt('1950',40,495,13,YEL,{wt:'900',al:'center'})}
}

// S2 pescadores del Perú → El Niño
function s2(t,u){
  const hot=eio(nb(E.b_mar-.2,E.b_mar+.8,t));
  bg('#050d22',mixc('#143a5e','#6a2b2b',hot));stars(t,90,7,.8);
  const kn=eb(nb(E.b_dic-.2,E.b_dic+.3,t)),kl=eb(nb(E.b_nino-.2,E.b_nino+.3,t));
  estrella(lerp(298,180,eio(nb(E.b_llam-.2,E.b_nino,t))),lerp(236,225,nb(E.b_llam,E.b_nino,t)),17+9*kl,t,kn);
  // costa
  poly([[250,330],[285,282],[312,305],[345,262],[390,300],[390,360],[250,360]],'#1b2340',null,0);
  olas(350,mixc('#10507f','#a8452e',hot),t,5,2);
  const bx=lerp(70,150,eio(nb(E.b_sig-.5,E.b_dic,t)));bote(bx,348,1.15,t);
  olas(372,mixc('#0b3d6e','#7c2b25',hot),t,6,2.6);
  // peces que se van
  const flee=ei(nb(E.b_pec-.1,E.b_pec+1.0,t));
  [[60,418,ICE,0],[110,452,'#9fe6ff',1.3],[170,426,ICE,2.1],[232,462,'#9fe6ff',3],[285,430,ICE,4.2]].forEach(([x,y,col,ph],i)=>pez(x-flee*(380+i*20)+Math.sin(t*1.3+ph)*8,y+Math.sin(t*2+ph)*5,1.15,col,t,ph,flee>.01?-1:1));
  if(hot>0)for(let i=0;i<7;i++){const f=(t*.55+i*.29)%1;ctx.save();ctx.globalAlpha=hot*(1-f);line(30+i*48,500-f*90,36+i*48,486-f*90,ORG,4);ctx.restore()}
  TX('HACE MÁS DE UN SIGLO',180,88,24,'#fff',t,E.b_sig-.7,{w:340,out:E.b_dic-.4});
  TX('PESCADORES DEL PERÚ',180,130,26,ORG,t,E.b_pes-.1,{w:340,out:E.b_dic-.4});
  TX('CERCA DE DICIEMBRE',180,90,27,YEL,t,E.b_dic-.3,{w:340,out:E.b_llam-.2});
  TX('EL MAR SE CALENTABA',180,132,25,ORG,t,E.b_mar-.2,{w:340,out:E.b_llam-.2});
  TX('Y LOS PECES SE IBAN',180,174,24,'#fff',t,E.b_pec-.3,{w:340,out:E.b_llam-.2});
  TX('LO LLAMARON',180,86,28,'#fff',t,E.b_llam-.1,{w:340});
  if(t>E.b_nino-.2)sl('EL NIÑO',180,142,58,YEL,t,E.b_nino-.1);
  TG('POR EL NIÑO JESÚS',180,192,16,CRM,INK,t,E.b_jes-.4);
  burst(180,225,t,E.b_nino,[YEL,'#fff'],24,130,.9,3);
}

// corte del océano Pacífico: Asia (izq) — América/Perú (der). w = 0 normal, 1 El Niño
function corte(t,w,vk,fria){
  bg('#0a2140','#123a63');
  // mar profundo
  ctx.fillStyle='#0a3a66';ctx.fillRect(-20,300,400,190);
  // agua caliente: gruesa a la izquierda (normal) o corrida hacia América
  const hl=lerp(105,34,w),hm=lerp(52,76,w),hr=lerp(6,100,w);
  ctx.beginPath();ctx.moveTo(34,300);ctx.lineTo(326,300);ctx.lineTo(326,300+hr);
  ctx.bezierCurveTo(250,300+lerp(14,100,w)+Math.sin(t*2)*3,130,300+hm+Math.sin(t*2.3)*4,34,300+hl);ctx.closePath();
  const g=ctx.createLinearGradient(34,0,326,0);g.addColorStop(0,mixc(HOT,ORG,w));g.addColorStop(1,mixc(ORG,HOT,w));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=YEL;ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.beginPath();for(let x=34;x<=326;x+=6){const y=300+Math.sin(x*.07+t*3)*2.5;x>34?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore();
  // orillas
  poly([[-20,276],[22,268],[44,300],[34,360],[50,490],[-20,490]],'#3f7a4a',INK,3);
  poly([[380,226],[352,252],[338,236],[316,300],[326,370],[300,490],[380,490]],'#8a6a45',INK,3);
  txt('ASIA',24,398,15,'#fff',{wt:'900',al:'center',st:INK,sw:4});txt('PERÚ',326,212,17,'#fff',{wt:'900',al:'center',st:INK,sw:4});
  // surgencia fría
  if(fria>0)for(let i=0;i<8;i++){const f=(t*.42+i/8)%1,x=lerp(238,302,f)+Math.sin(i*2)*8,y=lerp(478,322,f);ctx.save();ctx.globalAlpha=fria*Math.sin(f*Math.PI);flecha(x-6,y+8,10,1,ICE,5,0,t);circ(x-14,y+22,3,'#bff3ff',null,0);ctx.restore()}
  // vientos
  for(let i=0;i<3;i++){const x=300-((t*(70*vk+6)+i*95)%215);ctx.save();ctx.globalAlpha=.25+.75*vk;flecha(x,244+i%2*28,26+34*vk,-1,'#eaf6ff',3+4*vk,3+(1-vk)*7,t+i);ctx.restore()}
}

// S3 cómo funciona normalmente
function s3(t,u){
  const emp=eio(nb(E.c_emp-.3,E.c_asia+.2,t));
  corte(t,lerp(.45,0,emp),nb(E.c_vie-.4,E.c_vie+.2,t),nb(E.c_sube-.2,E.c_sube+.4,t));
  const k=nb(E.c_ali-.2,E.c_ali+.3,t);
  [[210,430,0],[252,452,1.5],[232,405,2.8],[190,462,4]].forEach(([x,y,ph],i)=>{const e=eb(nb(E.c_ali-.2+i*.1,E.c_ali+.3+i*.1,t));tr(x+Math.sin(t*1.5+ph)*10,y,e,0,()=>pez(0,0,1,'#9fe6ff',t,ph,1))});
  TX('¿CÓMO FUNCIONA?',180,100,32,YEL,t,E.c_como-.4,{w:340,out:E.c_vie-.3});
  TX('NORMALMENTE',180,86,24,ICE,t,E.c_vie-.2,{w:340});
  TX('LOS VIENTOS EMPUJAN',180,124,24,'#fff',t,E.c_vie-.1,{w:340,out:E.c_sube-.4});
  TX('EL CALOR HACIA ASIA',180,162,25,ORG,t,E.c_emp+.2,{w:340,out:E.c_sube-.4});
  TX('Y FRENTE A PERÚ',180,124,26,'#fff',t,E.c_sube-.5,{w:340});
  TX('SUBE AGUA FRÍA',180,164,30,ICE,t,E.c_sube,{w:340});
  TG('LLENA DE ALIMENTO',200,506,13,ICE,INK,t,E.c_ali-.2);
}

// S4 los vientos se debilitan: el calor regresa a América
function s4(t,u){
  const deb=eio(nb(E.d_deb-.5,E.d_deb+.3,t)),w=eio(nb(E.d_reg-.3,E.d_ame+.9,t));
  corte(t,w,1-.9*deb,1-w);
  const f=ei(nb(E.d_reg,E.d_reg+1.6,t));
  [[210,430,0],[252,452,1.5],[232,405,2.8],[190,462,4]].forEach(([x,y,ph],i)=>pez(x-f*(330+i*20)+Math.sin(t*1.5+ph)*10,y+f*20,1,'#9fe6ff',t,ph,f>.02?-1:1));
  shock(320,318,t,E.d_ame+.4,'rgba(255,213,74,.95)',150,7,.9);
  TX('CADA POCOS AÑOS',180,86,27,YEL,t,E.d_pocos-.4,{w:340,out:E.d_reg-.3});
  TX('LOS VIENTOS FLAQUEAN',180,128,24,'#fff',t,E.d_deb-.6,{w:340,out:E.d_reg-.3});
  TX('EL CALOR REGRESA',180,86,29,ORG,t,E.d_reg-.2,{w:340,out:E.d_cli-.2});
  TX('HACIA AMÉRICA',180,128,32,'#fff',t,E.d_ame-.3,{w:340,out:E.d_cli-.2});
  TX('Y EL CLIMA DEL PLANETA',180,86,22,'#fff',t,E.d_cli-.2,{w:340});
  if(t>E.d_des-.15)sl('SE DESORDENA',180,134,36,HOT,t,E.d_des-.1);
}

// S5 +3,6 °C
function s5(t,u){
  const c=PAC(t,[[43.87,230,6,2.7],[47.2,226,4,3.0],[50.2,232,2,3.25]]);
  base(c,{dim:.34});bordes(c);
  const k=nb(E.e_pac-.5,E.e_gra,t);mancha(c,225,0,lerp(25,52,k),lerp(5,11,k),t,.5+.5*k);
  const q=nb(E.e_cen-.2,E.e_cen+.3,t);if(q>0){const [x0,y0]=mapaPunto(c,180,11),[x1,y1]=mapaPunto(c,280,-11);ctx.save();ctx.globalAlpha=q;ctx.setLineDash([8,6]);ctx.lineDashOffset=-t*14;ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.strokeRect(Math.max(14,x0),y0,Math.min(346,x1)-Math.max(14,x0),y1-y0);ctx.restore()}
  TX('PACÍFICO CENTRAL',180,86,27,'#fff',t,E.e_pac-.5,{w:340});
  TX('Y ORIENTAL',180,124,27,ICE,t,E.e_cen,{w:340});
  if(t>E.e_tres-.2){const v=countV(0,3.6,t,E.e_tres-.2,1.0);sl('+'+v.toFixed(1).replace('.',',')+' °C',180,186,62,YEL,t,E.e_tres-.2)}
  shock(180,186,t,E.e_gra,'rgba(255,90,54,.9)',160,6,.9);
  TG('SOBRE LO NORMAL',180,446,17,HOT,'#fff',t,E.e_nor-.5);
  TG('PRONÓSTICO: DIC – FEB',180,482,13,CRM,INK,t,E.e_gra);
}

const NSUD=['Colombia','Venezuela','Guyana','Suriname'],SCA=['Panama','Costa Rica','Nicaragua','El Salvador','Honduras'],SE=['Uruguay','Paraguay'];
// S6 lluvias
function s6(t,u){
  const c=PAC(t,[[50.13,284,8,8.2],[54.4,292,-2,6.6],[55.9,298,-14,6.2],[56.6,281,-4,10],[59.5,281,-4,11]]);
  base(c);bordes(c,.55);
  const a=eo(nb(E.f_cam-.3,E.f_cam+.2,t)),b=eo(nb(E.f_sud-.3,E.f_sud+.2,t)),m=eo(nb(E.f_mas,E.f_sur+.2,t)),pe=eo(nb(E.f_peru-.2,E.f_peru+.2,t)),ec=eo(nb(E.f_ecu-.2,E.f_ecu+.2,t));
  pais(c,SCA,DRY,.8*a);pais(c,NSUD,DRY,.8*b);pais(c,SE,'#2f8fd0',.8*m);
  const P=(lo,la)=>mapaPunto(c,lo,la),out=1-nb(E.f_peru-.4,E.f_peru-.1,t),outS=1-nb(E.f_mas-.3,E.f_mas,t);
  if(out>0){if(outS>0){sol(...P(274,12),.9,t,eb(a)*outS);sol(...P(293,5),1.1,t,eb(b)*outS)}lluvia(...P(305,-27),1.1,t,eb(m)*out)}
  pais(c,'Peru','#2f8fd0',.85*pe);pais(c,'Ecuador','#2f8fd0',.85*ec);
  if(pe>0){lluvia(...P(284,-9),1.2,t,eb(pe));TG('PERÚ',...P(285,-13),14,'#fff',INK,t,E.f_peru)}
  if(ec>0){lluvia(...P(281.5,1),1,t,eb(ec));TG('ECUADOR',P(281.5,0)[0]+84,P(281.5,0)[1],14,'#fff',INK,t,E.f_ecu)}
  if(t>E.f_inu-.2){const k=eo(nb(E.f_inu-.2,E.f_inu+.9,t));ctx.save();ctx.globalAlpha=.55;olas(640-k*170,'#1f7fc4',t,7,3);ctx.restore()}
  TX('SE ESPERA',180,82,22,'#fff',t,E.f_menos-.6,{w:340,out:E.f_mas-.2});
  TX('MENOS LLUVIA',180,124,38,DRY,t,E.f_menos-.1,{w:340,out:E.f_mas-.2});
  TX('SUR DE CENTROAMÉRICA',180,166,20,'#fff',t,E.f_cam-.4,{w:340,out:E.f_mas-.2});
  TX('Y NORTE DE SUDAMÉRICA',180,196,20,'#fff',t,E.f_sud-.4,{w:340,out:E.f_mas-.2});
  TX('MÁS LLUVIA',180,100,40,ICE,t,E.f_mas-.1,{w:340,out:E.f_peru-.3});
  TX('EN EL SURESTE',180,144,26,'#fff',t,E.f_sur-.3,{w:340,out:E.f_peru-.3});
  TX('YA HAY',180,90,26,'#fff',t,E.f_peru-.1,{w:340});
  if(t>E.f_inu-.2)sl('INUNDACIONES',180,134,38,ICE,t,E.f_inu-.15);
}

// S7 falta de agua + hasta marzo
function s7(t,u){
  const c=PAC(t,[[59.44,280,9,10.5],[62.3,278,9.5,11.5],[64.6,278,9,11],[67.5,277,8,9.5]]);
  base(c);bordes(c,.6);
  const L=[['Colombia','COLOMBIA',E.g_col,286,3.5,0,0],['Panama','PANAMÁ',E.g_pan,279.9,8.6,16,40],['Honduras','HONDURAS',E.g_hon,273.4,14.8,26,-36],['El Salvador','EL SALVADOR',E.g_sal,271.1,13.7,-14,50]];
  const cal=nb(E.g_casi-.3,E.g_casi+.2,t);
  for(const [n,lab,t0,lo,la,dx,dy] of L){const k=eo(nb(t0-.2,t0+.2,t));pais(c,n,HOT,.8*k,2);if(k<=0)continue;const [x,y]=mapaPunto(c,lo,la);
    const e=eb(nb(t0-.1,t0+.3,t)),wo=wob(t-E.g_agua,18,5);
    if(cal<1){ctx.save();ctx.globalAlpha=1-cal;gota(x,y-6+(t>E.g_agua?wo*8:0),1.1*e,t>E.g_med?DRY:ICE);TG(lab,cx_(x+dx,62,298),y+dy+(dy?0:24),12,'#fff',INK,t,t0);ctx.restore()}}
  TX('YA TOMARON MEDIDAS',180,92,27,'#fff',t,E.g_med-.4,{w:340,out:E.g_casi-.4});
  TX('POR FALTA DE AGUA',180,138,29,ORG,t,E.g_agua-.6,{w:340,out:E.g_casi-.4});
  TX('CASI SEGURO QUE DURE',180,88,24,'#fff',t,E.g_casi-.2,{w:340});
  TX('AL MENOS HASTA',180,124,24,YEL,t,E.g_casi+.5,{w:340});
  if(cal>0){const mes=t<E.g_marzo-.9?'DICIEMBRE':t<E.g_marzo-.6?'ENERO':t<E.g_marzo-.3?'FEBRERO':'MARZO';
    tr(180,316,eb(cal)*(1+.06*Math.max(0,wob(t-E.g_marzo,14,5))),0,()=>{rr(-92,-92,184,184,16);ctx.fillStyle=CRM;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();rr(-92,-92,184,50,16);ctx.fillStyle=HOT;ctx.fill();ctx.stroke();
      txt('2027',0,-66,28,'#fff',{wt:'900',al:'center'});txt(mes,0,26,mes==='MARZO'?44:mes==='DICIEMBRE'?27:36,INK,{wt:'900',al:'center'});if(mes==='DICIEMBRE'){ctx.fillStyle=CRM;ctx.fillRect(-60,-84,120,34);ctx.fillStyle=HOT;ctx.fillRect(-60,-84,120,34);txt('2026',0,-66,28,'#fff',{wt:'900',al:'center'})}});
    burst(180,316,t,E.g_marzo,[YEL,HOT,'#fff'],24,150,.9,3)}
}

// S8 pregunta
function s8(t,u){
  bg('#241238','#0b2a44');stars(t,70,11,.6);rays(180,320,t,18,420,rgba(ORG,.07),1,.15,3);
  TX('¿YA LO ESTÁS',180,92,36,'#fff',t,E.i_ya-.2,{w:340});
  TX('SINTIENDO DONDE VIVES?',180,138,23,ORG,t,E.i_sin-.2,{w:340});
  const k=eb(nb(E.i_ya-.1,E.i_ya+.4,t));
  tr(180,290,k,0,()=>{const hot=Math.sin(t*2.4)*.5+.5;sol(-82,0,2.1,t,1);lluvia(82,-14,2.1,t,1);txt('?',0,4,70,YEL,{wt:'900',al:'center',st:INK,sw:8,rot:Math.sin(t*3)*.12})});
  TX('CUÉNTAME TU PAÍS',180,406,28,YEL,t,E.i_cue-.2,{w:340});
  TG('EN LOS COMENTARIOS',180,446,16,CRM,INK,t,E.i_com-.4);
  TG('SÍGUEME PARA MÁS',180,496,18,HOT,'#fff',t,E.i_sig-.1);
  burst(180,496,t,E.i_sig,[YEL,ORG,'#fff'],20,110,.8,3);
}
boot([s0,s1,s2,s3,s4,s5,s6,s7,s8],TRS,{cap:{acc:'#ff9a3d'}});
