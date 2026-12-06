import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((44.21+1.2)*30)/30
T=[0,5.98,13.47,19.0,29.95,35.72,41.98,DUR]
RAW={
'par':(wt('paredes'),.3),'cher':(wt('Chernóbil'),.4),'hon':(wt('hongo'),.3),'neg':(wt('negro'),.4),'rad':(wt('radiación.'),.4),
'lla':(wt('llama'),.3),'cla':(wt('Cladosporium'),.3),'mel':(wt('melanina,'),.4),'pie':(wt('piel.'),.4),
'nov':(wt('noventa,'),.4),'tre':(wt('treinta'),.3),'esp':(wt('especies'),.3),
'ocho':(wt('ocho,'),.4),'cloro':(wt('clorofila'),.3),'fot':(wt('fotosíntesis,'),.4),'rs':(wt('radiosíntesis.'),.4),
'est':(wt('Estación'),.3),'men':(wt('menos',after=32),.3),'cul':(wt('cultivo'),.3),'sin':(wt('hongo.',after=35),.4),
'ojo':(wt('ojo:'),.4),'rs2':(wt('radiosíntesis',after=37),.3),'dem':(wt('demostrada,'),.4),'tod':(wt('todos'),.3),'hos':(wt('hongos.',after=41),.4),
'tu':(wt('¿Tú'),.3),'com':(wt('comer'),.3),'rad2':(wt('radiación?',after=43),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0a1208','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7ac05a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
