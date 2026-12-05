import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=58.8
T=[0,8.1,20.0,34.7,39.8,48.9,52.4,DUR]
RAW={
'ale':(wt('Alejandría'),.4),'egi':(wt('Egipto'),.4),'cim':(wt('cimientos'),.6),'enor':(wt('enorme'),.4),'tum':(wt('tumba'),.4),'per':(wt('perdida'),.6),
'mis':(wt('misión'),.3),'gri':(wt('griega'),.4),'exc':(wt('excavó'),.5),'jar':(wt('jardines'),.3),'sha':(wt('Shallalat'),.5),'bar':(wt('barrio'),.3),'bas':(wt('base'),.5),'blo':(wt('bloques'),.4),'tun':(wt('túnel'),.6),'mur':(wt('muro'),.6),
'exp':(wt('expertos'),.3),'alt':(wt('alto'),.6),'fun':(wt('funeraria'),.5),'pto':(wt('Ptolomeo'),.6),'dos':(wt('doscientos'),.4),'est':(wt('Estrabón'),.6),
'ojo':(wt('Ojo'),.8),'hip':(wt('hipótesis'),.7),'con':(wt('confirmado'),.4),'sig':(wt('sigue'),.5),
'tbs':(wt('tumbas'),.3),'ale2':(wt('Alejandría',n=2),.3),'sgl':(wt('siglos'),.4),'alj':(wt('Alejandro'),.6),'cue':(wt('cuerpo'),.4),'ciu':(wt('ciudad'),.5),'nad':(wt('Nadie'),.5),
'cfm':(wt('confirma'),.5),'cam':(wt('cambiaría'),.5),'map':(wt('mapa'),.5),
'cre':(wt('Crees'),.3),'alj2':(wt('Alejandro',n=2),.5),'cmt':(wt('Comenta'),.5),'sg2':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,235,100,100,50],'col':'#e8b84a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#1a1208','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#3a2a12','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
