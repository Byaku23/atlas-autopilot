import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((45.744+1.2)*30)/30
T=[0,4.4,10.45,16.4,26.5,39.2,42.68,DUR]
RAW={
'met':(wt('meteorito'),.3),'mar':(wt('Marte'),.3),'sah':(wt('Sahara'),.3),'ant':(wt('antiguos'),.3),
'teg':(wt('Teghaza'),.3),'sal':(wt('salina'),.3),'mal':(wt('Malí'),.3),'v22':(wt('veintidós.'),.4),
'pes':(wt('Pesa'),.3),'och':(wt('ochocientos'),.3),'gra':(wt('gramos'),.3),'for':(wt('formó'),.3),'cua':(wt('cuatro'),.3),'mil':(wt('millones'),.3),
'yan':(wt('Yang'),.3),'lab':(wt('Laboratorio'),.3),'nas':(wt('NASA,'),.4),'sci':(wt('Science'),.3),'oct':(wt('octubre'),.3),'v26':(wt('veintiséis.'),.4),
'roc':(wt('roca'),.3),'agu':(wt('agua'),.3),'liq':(wt('líquida'),.3),'ori':(wt('origen'),.3),'des':(wt('desconoce:'),.4),'tre':(wt('trece'),.3),'alt':(wt('altas'),.3),
'hab':(wt('habla'),.3),'vid':(wt('vida,'),.4),'sol':(wt('sola'),.3),
'tu':(wt('¿Tú'),.3),'vida2':(wt('vida',after=44),.3),'mar2':(wt('Marte?',after=45),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0e0a10','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#e0b070','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
