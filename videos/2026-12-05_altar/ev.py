import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((45.001+1.2)*30)/30
T=[0,8.35,11.25,24.3,30.85,35.9,43.2,DUR]
RAW={
'alt':(wt('altar'),.3),'sto':(wt('Stonehenge'),.3),'hog':(wt('hogar.'),.4),'sei':(wt('seis'),.3),'ton':(wt('toneladas'),.3),'cin':(wt('cinco'),.3),'met':(wt('metros.'),.4),
'dur':(wt('Durante'),.3),'pen':(wt('pensó'),.3),'esc':(wt('Escocia.'),.4),
'est':(wt('estudio'),.3),'des':(wt('descarta'),.3),'cai':(wt('Caithness,'),.4),'sut':(wt('Sutherland,'),.4),'mor':(wt('Moray'),.3),'val':(wt('valle'),.3),'es2':(wt('Escocia.',after=23),.4),
'roc':(wt('roca'),.3),'are':(wt('arenisca'),.3),'qui':(wt('química'),.3),'hue':(wt('huella'),.3),'dig':(wt('digital.'),.4),
'pru':(wt('pruebas'),.3),'nor':(wt('norte'),.3),'bre':(wt('Bretaña,'),.4),'es3':(wt('Escocia',after=33),.3),'pro':(wt('probable.'),.4),
'nin':(wt('ningún'),.3),'coi':(wt('coincide,'),.4),'pir':(wt('Pirrie'),.3),'bus':(wt('búsqueda'),.3),'ter':(wt('terminado.'),.4),
'tu':(wt('¿Tú'),.3),'don':(wt('dónde'),.3),'vin':(wt('vino?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#10141a','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7a8a6a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
