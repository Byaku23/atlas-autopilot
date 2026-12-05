import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.2
T=[0,4.0,7.8,16.0,21.0,26.7,34.5,44.55,53.1,DUR]
RAW={
'hom':(wt('hombre'),.4),'sie':(wt('siete'),.4),'cab':(wt('cabeza'),.4),'man':(wt('manos'),.4),
'bar':(wt('barro'),.4),'onc':(wt('once'),.4),'cm':(wt('centímetros'),.4),
'nov':(wt('novecientos'),.5),'tum':(wt('tumba'),.4),'cem':(wt('cementerio'),.4),'cer':(wt('Cernavodă'),.5),'sur':(wt('sureste'),.4),'rum':(wt('Rumanía'),.4),
'ham':(wt('Hamangia'),.5),'dan':(wt('Danubio'),.5),'neg':(wt('Negro'),.4),
'muj':(wt('mujer'),.4),'pier':(wt('pierna'),.4),'man2':(wt('manos',after=24),.4),'rod':(wt('rodilla'),.4),
'arq':(wt('arqueólogo'),.4),'doc':(wt('docenas'),.4),'ras':(wt('raras'),.5),'sen':(wt('sentadas'),.4),'pie':(wt('pie'),.4),
'rito':(wt('rito'),.4),'sol':(wt('Sol'),.4),'par':(wt('pareja'),.4),'fam':(wt('familia'),.4),'dol':(wt('dolientes'),.4),'dif':(wt('difunto'),.5),
'nad':(wt('Nadie'),.4),'mus':(wt('museo'),.4),'cla':(wt('claro'),.5),'sie2':(wt('Siete',after=49),.4),'pien':(wt('piensa'),.5),
'tu':(wt('crees'),.3),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#e0953f','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#14100c','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'push','dir':'right','dur':.45},
 {'type':'morph','a':[60,160,240,150,20],'col':'#5fc9b0','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
