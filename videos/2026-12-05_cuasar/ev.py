import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=75.367
T=[0,4.1,7.5,13.73,24.02,33.84,44.94,58.25,68.55,DUR]
RAW={
'tre':(wt('trece'),.4),'anos':(wt('años'),.3),
'tie':(wt('Tierra'),.7),'sol':(wt('Sol'),.8),
'cua':(wt('cuásar'),.6),'agu':(wt('agujero'),.5),
'euc':(wt('Euclid'),.5),'fue':(wt('fuerte'),.3),'aon':(wt('Aonghasa'),.8),
'sei':(wt('seiscientos'),.5),'cin':(wt('cinco'),.7),
'rar':(wt('raro'),.5),'tres':(wt('trescientas'),.4),'sols':(wt('Sol',after=40),.7),'com':(wt('Cómo',after=40),.6),
'sab':(wt('saben'),.5),'des':(wt('despacio'),0),'arr':(wt('arranques'),.7),'mod':(wt('modelos'),0),'mon':(wt('monstruos'),.8),
'lej':(wt('lejano'),.6),'och':(wt('ocho'),1.0),'pre':(wt('preguntas'),.4),
'cre':(wt('Crees'),0),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#05030f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7a5cff','dur':.5},
 {'type':'ink','x':180,'y':330,'col':'#ff4fa3','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-8s %.3f'%(k,E[k]),end=' | ')
