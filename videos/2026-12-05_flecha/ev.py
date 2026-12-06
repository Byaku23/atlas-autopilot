import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((46.486+1.2)*30)/30
T=[0,6.85,16.85,25.4,29.4,38.7,44.85,DUR]
RAW={
'ale':(wt('Alemania'),.3),'bro':(wt('Bronce'),.4),'fle':(wt('flecha'),.3),'pec':(wt('pecho.'),.4),
'bot':(wt('Bothenheilingen,'),.4),'cen':(wt('centro'),.3),'tum':(wt('túmulo'),.3),'tre':(wt('tres',after=12),.3),'obr':(wt('obra.'),.4),
'cin':(wt('cinco'),.3),'esq':(wt('esqueletos.'),.4),'rar':(wt('raro'),.3),'boc':(wt('boca'),.3),'esp':(wt('espaldas,'),.4),'nor':(wt('normal.'),.4),
'arq':(wt('arqueóloga'),.3),'end':(wt('Endrigkeit'),.3),'lla':(wt('llamativo.'),.4),
'cer':(wt('Cerca'),.3),'lan':(wt('lanza,'),.4),'pul':(wt('pulsera'),.3),'epa':(wt('espada',after=33),.3),'sig':(wt('siglos'),.3),'dud':(wt('dudosa.'),.4),
'sac':(wt('Sacaron'),.3),'caj':(wt('caja'),.3),'lab':(wt('laboratorio,'),.4),'rad':(wt('radiocarbono.'),.4),
'tu':(wt('¿Tú'),.3),'que':(wt('qué',after=45),.3),'pas':(wt('pasó?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a0c08','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#b86a3a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
