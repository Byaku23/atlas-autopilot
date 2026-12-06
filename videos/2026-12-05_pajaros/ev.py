import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.133
T=[0,6.3,12.15,17.55,22.05,31.35,36.3,41.7,48.2,53.4,DUR]
RAW={
'cua':(wt('cuarenta'),.4),'art':(wt('artista'),.4),'hie':(wt('Hielo'),.4),'dos':(wt('dos'),.3),'paj':(wt('pajaritos'),.4),'mar':(wt('marfil'),.4),'mam':(wt('mamut'),.4),
'hal':(wt('hallaron'),.4),'v25':(wt('veinticinco'),.4),'hoh':(wt('Hohle'),.4),'ale':(wt('Alemania'),.4),
'mid':(wt('Miden'),.3),'cen':(wt('centímetros'),.4),'pes':(wt('pesan'),.3),'gra':(wt('gramo'),.4),'sie':(wt('siete'),.3),'dec':(wt('décimas'),.4),
'may':(wt('mayoría'),.4),'tre':(wt('tres',after=20),.3),'nue':(wt('nueve'),.4),
'uno':(wt('Uno'),.3),'hue':(wt('huevos'),.4),'otr':(wt('otro'),.3),'inc':(wt('incompleto'),.4),'ala':(wt('alas'),.4),'vol':(wt('volando'),.4),'ate':(wt('aterrizando'),.4),'cor':(wt('cortejo'),.4),
'lag':(wt('lagópodos'),.4),'uro':(wt('urogallo'),.4),'ojo':(wt('Ojo'),.3),'int':(wt('interpretación'),.4),
'met':(wt('metro'),.3),'cap':(wt('capa'),.4),'per':(wt('persona'),.4),
'sgf':(wt('significado'),.4),'des':(wt('desconoce'),.4),'amu':(wt('amuletos'),.4),'hip':(wt('hipótesis'),.4),
'hoy':(wt('Hoy'),.3),'mus':(wt('museo'),.4),'bla':(wt('Blaubeuren'),.4),'abr':(wt('abril'),.4),'v27':(wt('veintisiete'),.4),
'qd':(wt('dicen'),.4),'com':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c1224','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#e8d9a8','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
