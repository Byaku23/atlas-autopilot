import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=64.767
T=[0,8.05,14.2,20.88,32.2,38.45,43.4,48.5,54.3,59.2,DUR]
RAW={
'cle':(wt('Cleopatra'),.4),'ser':(wt('serpiente'),.4),'fue':(wt('fuentes'),.4),'acu':(wt('acuerdo'),.4),
'ago':(wt('agosto'),.4),'tre':(wt('treinta'),.4),'ale':(wt('Alejandría'),.4),'t39':(wt('treinta',after=12),.3),'nue':(wt('nueve'),.3),
'est':(wt('Estrabón'),.4),'asp':(wt('áspid'),.4),'ung':(wt('ungüento'),.4),
'plu':(wt('Plutarco'),.3),'fam':(wt('famosa'),.4),'ces':(wt('cesta'),.4),'hig':(wt('higos'),.4),'otr':(wt('otra'),.3),'hue':(wt('hueco'),.4),'hor':(wt('horquilla'),.4),'vnn':(wt('veneno'),.4),
'dio':(wt('Dion'),.3),'pin':(wt('pinchazos'),.4),'bra':(wt('brazo'),.4),'agu':(wt('aguja'),.4),
'sue':(wt('Suetonio'),.4),'asp3':(wt('áspid',after=40),.4),'dud':(wt('dudaba'),.4),
'inv':(wt('investigadores'),.4),'gra':(wt('grande'),.4),'cab':(wt('cabría'),.4),'hig2':(wt('higos',after=47),.4),
'sui':(wt('suicidio'),.4),'cmo':(wt('Cómo'),.3),'sab':(wt('saberse'),.4),
'oct':(wt('Octavio'),.4),'ant':(wt('Antonio'),.4),'tum':(wt('tumba'),.4),'con':(wt('confirmado'),.4),
'tu':(wt('crees'),.4),'cmt':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0d0a14','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#2fd0c0','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
