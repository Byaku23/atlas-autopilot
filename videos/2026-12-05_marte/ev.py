import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((47.973+1.2)*30)/30
T=[0,5.1,15.3,21.9,29.9,39.0,45.0,DUR]
RAW={
'ter':(wt('terremoto'),.3),'mar':(wt('Marte'),.3),'can':(wt('cañón'),.3),'act':(wt('activo.'),.4),
'sis':(wt('sismo'),.3),'ins':(wt('InSight'),.3),'nas':(wt('NASA'),.3),'vei':(wt('veinticinco'),.3),'kil':(wt('kilómetros'),.3),'val':(wt('Valles'),.3),
'tres':(wt('tres',after=15),.3),'nov':(wt('novecientos'),.3),'nue':(wt('nueve'),.3),'pro':(wt('profundidad.'),.4),
'nat':(wt('Nature'),.3),'mej':(wt('mejor'),.3),'fal':(wt('falla'),.3),'ant':(wt('antigua'),.3),
'imp':(wt('impactos'),.3),'des':(wt('desprendimientos'),.3),'cra':(wt('cráter'),.3),
'eso':(wt('Eso'),.3),'mej2':(wt('mejor',after=40),.3),'cer':(wt('certeza.'),.4),'mar2':(wt('Marte',after=42),.3),'pla':(wt('placas'),.3),
'tu':(wt('¿Tú'),.3),'vivo':(wt('vivo'),.3),'geo':(wt('geológicamente?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a0b08','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#e8a468','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
