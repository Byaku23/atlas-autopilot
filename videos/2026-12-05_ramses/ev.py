import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=53.467
T=[0,5.0,8.3,13.2,19.5,27.2,35.3,43.0,47.4,DUR]
RAW={
'ald':(wt('aldeano'),.4),'blo':(wt('bloque'),.4),'gra':(wt('granito'),.4),'ins':(wt('inscripciones'),.4),
'gha':(wt('Gharbia'),.5),'del':(wt('Delta'),.4),'nil':(wt('Nilo'),.4),
'arq':(wt('arqueólogos'),.4),'exc':(wt('excavaron'),.4),'dos':(wt('dos'),.3),'est':(wt('estatuas'),.4),'col':(wt('colosales'),.5),
'cab':(wt('cabeza'),.4),'met':(wt('metro'),.4),'otra':(wt('otra'),.4),'dos2':(wt('dos',after=17),.4),
'dob':(wt('doble'),.4),'pil':(wt('pilar'),.4),'ins2':(wt('inscripción'),.4),'tit':(wt('títulos'),.4),'ram':(wt('Ramsés'),.5),
'seg':(wt('segunda'),.4),'pie':(wt('piernas'),.4),'bas':(wt('base'),.4),'toc':(wt('tocado'),.4),'cree':(wt('cree'),.3),'con':(wt('confirmado'),.5),
'ram2':(wt('Ramsés',after=35),.5),'set':(wt('setenta'),.4),'tre':(wt('trece'),.4),'cri':(wt('Cristo'),.5),
'aut':(wt('autoridades'),.4),'inv':(wt('investigando'),.4),'hab':(wt('haber'),.4),'mas':(wt('más'),.5),
'cre':(wt('crees'),.3),'ent':(wt('enterrado'),.4),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#e0b04a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1b1409','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'push','dir':'right','dur':.45},
 {'type':'morph','a':[60,160,240,150,20],'col':'#2fb5b0','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
