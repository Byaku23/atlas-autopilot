import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=47.133
T=[0,6.35,10.7,17.8,23.3,28.2,34.55,41.0,DUR]
RAW={
'tre':(wt('tres'),.3),'dic':(wt('diciembre'),.4),'son':(wt('sonda'),.3),'cli':(wt('Clipper'),.4),'nas':(wt('NASA'),.4),'cer':(wt('cerca'),.4),'tie':(wt('Tierra'),.4),
'oes':(wt('oeste'),.3),'afr':(wt('África'),.4),'t33':(wt('tres',after=8),.3),'kil':(wt('kilómetros'),.4),'alt':(wt('altura'),.4),
'par':(wt('qué'),.3),'gra':(wt('gravedad'),.4),'imp':(wt('impulso'),.4),'rum':(wt('rumbo'),.4),'jup':(wt('Júpiter'),.4),'com':(wt('combustible'),.4),
'nav':(wt('nave'),.3),'gr2':(wt('grande'),.4),'pro':(wt('profundo'),.4),'sei':(wt('seis'),.3),'kg':(wt('kilos'),.4),
'apr':(wt('Aprovecharon'),.3),'cal':(wt('calibrar'),.4),'nue':(wt('nueve'),.3),'ins':(wt('instrumentos'),.4),'dat':(wt('datos'),.4),
'lan':(wt('lanzaron'),.3),'cat':(wt('catorce'),.3),'v24':(wt('veinticuatro'),.4),'lle':(wt('Llegará'),.3),'jup2':(wt('Júpiter',after=32),.4),'abr':(wt('abril'),.4),'t30':(wt('treinta'),.4),
'mis':(wt('misión'),.3),'ave':(wt('averiguar'),.4),'oce':(wt('océano'),.4),'hie':(wt('hielo'),.4),'eur2':(wt('Europa',after=38),.4),'ing':(wt('ingredientes'),.4),'vid':(wt('vida'),.4),
'cre':(wt('crees'),.4),'cmt':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#04060f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#5fa8ff','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
