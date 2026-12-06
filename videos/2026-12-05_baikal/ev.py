import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.433
T=[0,7.5,17.5,22.15,29.15,33.65,38.05,45.7,53.05,DUR]
RAW={
'sie':(wt('siete'),.4),'bai':(wt('Baikal'),.4),'sib':(wt('Siberia'),.4),'pez':(wt('pez'),.3),
'piz':(wt('pizarra'),.4),'cin':(wt('cinco'),.4),'bo':(wt('boca'),.3),'oj':(wt('ojos'),.4),'ran':(wt('ranura'),.4),'cue':(wt('cuerda'),.4),
'obj':(wt('Objetos'),.3),'sen':(wt('señuelos'),.4),'pes':(wt('pesca'),.4),'art':(wt('artificiales'),.4),
'tum':(wt('tumba'),.4),'olk':(wt('Olkhon'),.4),'cue2':(wt('cuerpo'),.3),'lad':(wt('lado'),.4),'ocr':(wt('ocre'),.4),'pie':(wt('piedras'),.4),
'mal':(wt('mal'),.3),'hom':(wt('hombre'),.4),'muj':(wt('mujer'),.4),
'doc':(wt('doce'),.4),'her':(wt('herramienta'),.4),'hue':(wt('hueso'),.4),
'imp':(wt('importante'),.4),'cie':(wt('ciento'),.3),'dos':(wt('doscientos'),.4),'ant':(wt('antiguo'),.4),'con':(wt('conocidos'),.4),
'est':(wt('esta'),.3),'dej':(wt('dejó'),.3),'pro':(wt('propósito'),.4),'dif':(wt('difunto'),.4),'inv':(wt('investigadores'),.4),'sim':(wt('simbólico'),.4),'rit':(wt('ritual'),.4),
'qu':(wt('crees'),.4),'com':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#070d1a','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7fb8d8','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
