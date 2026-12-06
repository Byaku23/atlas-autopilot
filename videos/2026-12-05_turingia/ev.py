import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=64.867
T=[0,9.15,17.65,21.5,27.35,32.45,37.35,45.85,49.25,54.45,58.5,DUR]
RAW={
'tur':(wt('Turingia'),.4),'ale':(wt('Alemania'),.4),'par':(wt('parque'),.3),'eol':(wt('eólico'),.4),'des':(wt('destapó'),.3),'cem':(wt('cementerio'),.4),'pre':(wt('prehistórico'),.5),'tum':(wt('túmulo'),.4),'arr':(wt('arrasado'),.4),
'exc':(wt('excavan'),.4),'jul':(wt('julio'),.4),'v25':(wt('veinticinco'),.4),'res':(wt('restos'),.4),'neo':(wt('Neolítico'),.4),'med':(wt('Media',after=16),.4),
'zan':(wt('zanjas'),.4),'ent':(wt('entierros'),.4),'rar':(wt('raros'),.4),
'hom':(wt('hombre'),.3),'boc':(wt('boca'),.3),'fle':(wt('flecha'),.4),'cla':(wt('clavada'),.4),'cos':(wt('costilla'),.4),
'vio':(wt('violenta'),.4),'ana':(wt('análisis'),.4),'dat':(wt('datado'),.4),
'ide':(wt('idea'),.3),'cas':(wt('castigo'),.4),'pos':(wt('posibilidad'),.4),
'muj':(wt('mujer'),.3),'bro':(wt('Bronce'),.4),'alf':(wt('alfileres'),.4),'rue':(wt('rueda'),.4),'rar2':(wt('raros',after=42),.4),'pul':(wt('pulsera'),.4),'esp':(wt('espiral'),.4),
'lug':(wt('lugar'),.4),'don':(wt('dónde'),.4),
'epa':(wt('espada'),.4),'bra':(wt('brazalete'),.4),'lan':(wt('lanza'),.4),
'pro':(wt('preliminar'),.4),'rest':(wt('restauran'),.4),'ana2':(wt('analizan'),.4),
'cre':(wt('crees'),.4),'hm':(wt('hombre',after=59),.4),'cmt':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c140c','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#9bbf7a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
