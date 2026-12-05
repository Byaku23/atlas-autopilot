import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=66.867
T=[0,7.0,19.0,25.6,33.5,46.0,55.4,60.8,DUR]
RAW={
'cua':(wt('cuarenta'),.5),'sgl':(wt('siglos'),.3),'est':(wt('Estrecho'),.6),'orm':(wt('Ormuz'),.5),
'gol':(wt('golfo'),.4),'per':(wt('Pérsico'),.4),'mar':(wt('mar'),.3),'abi':(wt('abierto'),.4),'ori':(wt('Oriente'),.4),'ind':(wt('India'),.5),
'seda':(wt('seda'),.4),'esp':(wt('especias'),.4),'prl':(wt('perlas'),.4),'cab':(wt('caballos'),.4),
'mil':(wt('mil'),.3),'sie':(wt('siete'),.7),'por':(wt('portugueses'),.5),'nav':(wt('navegando'),.3),'afr':(wt('África'),.4),'ind2':(wt('India',n=2),.5),
'tom':(wt('Tomaron'),.4),'isl':(wt('isla'),.3),'orm2':(wt('Ormuz',n=2),.5),'for':(wt('fortaleza'),.6),'adu':(wt('aduana'),.5),'cob':(wt('cobraron'),.3),'pea':(wt('peaje'),.5),'bar':(wt('barcos'),.3),
'dur':(wt('Durante'),.3),'sig1':(wt('siglo'),.4),'con':(wt('controlaron'),.4),'has':(wt('Hasta'),.4),'sei':(wt('seiscientos'),.3),'vei':(wt('veintidós'),.7),'sha':(wt('shah'),.4),'per2':(wt('Persia'),.4),'com':(wt('Compañía'),.4),'ing':(wt('Inglesa'),.3),'ech':(wt('echaron'),.8),
'tar':(wt('tarde'),.3),'pet':(wt('petróleo'),.6),'vein':(wt('veinte'),.5),'estr':(wt('estrecho',n=2),.4),'imp':(wt('importancia'),.5),'hoy':(wt('hoy'),.4),'rut':(wt('ruta'),.3),'cla':(wt('clave'),.6),
'cam':(wt('Cambian'),.4),'imps':(wt('imperios'),.4),'geo':(wt('geografía'),.6),'mapa':(wt('mapa'),.4),'agua':(wt('agua',n=2),.3),'mue':(wt('mueve'),.5),
'otro':(wt('otro'),.3),'paso':(wt('paso',n=2),.5),'pesa':(wt('pesa'),.5),'cmt':(wt('Comenta'),.5),'sg':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,235,100,100,50],'col':'#f2a93b','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#071a2b','dur':.5},
 {'type':'ink','x':180,'y':320,'col':'#f2a93b','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#0f3b57','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
