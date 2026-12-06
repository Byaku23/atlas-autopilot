import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((42.4+1.2)*30)/30
T=[0,8.05,16.7,26.2,32.4,37.05,40.15,DUR]
RAW={
'cam':(wt('cambio'),.3),'jap':(wt('Japón'),.4),'gra':(wt('Gran'),.3),'can':(wt('Cañón,'),.4),'nue':(wt('nueve'),.3),'km':(wt('kilómetros'),.3),
'est':(wt('estudio'),.3),'sci':(wt('Science'),.4),'diez':(wt('diez'),.3),'doble':(wt('doble'),.3),'sub':(wt('subducción'),.3),'jap2':(wt('Japón.',after=15),.4),
'ten':(wt('tensiones'),.3),'pac':(wt('Pacífico'),.3),'ace':(wt('aceleró'),.3),'gol':(wt('golfo'),.3),'cal':(wt('California,'),.4),'baj':(wt('Baja'),.3),'mex':(wt('México.'),.4),
'rio':(wt('río'),.3),'col':(wt('Colorado'),.3),'sal':(wt('salida'),.3),'exc':(wt('excavar'),.3),'can2':(wt('cañón.',after=31),.4),
'tar':(wt('tardó'),.3),'seis':(wt('seis'),.3),'tre':(wt('trece'),.3),'hab':(wt('habitual.'),.4),
'eso':(wt('Eso',after=37),.3),'mod':(wt('modelo'),.3),'inf':(wt('informático.'),.4),
'te':(wt('¿Te'),.3),'jp3':(wt('Japón',after=41),.3),'inl':(wt('influyera?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a0c08','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c8683a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
