import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((46.207+1.2)*30)/30
T=[0,7.6,16.15,23.4,28.55,33.45,43.5,DUR]
RAW={
'tel':(wt('telescopio'),.3),'swi':(wt('Swift'),.3),'nas':(wt('NASA'),.3),'tie':(wt('Tierra'),.3),'sum':(wt('Sumatra,'),.4),'ind':(wt('Indonesia.'),.4),
'pes':(wt('Pesaba'),.3),'cua':(wt('cuatrocientos'),.3),'kil':(wt('kilos'),.4),'vei':(wt('veintidós'),.3),'orb':(wt('órbita,'),.4),'ini':(wt('inicial'),.3),'dos':(wt('dos.'),.4),
'det':(wt('Detectaba'),.3),'ray':(wt('rayos'),.3),'gam':(wt('gamma,'),.4),'sie':(wt('siete'),.3),'art':(wt('artículos'),.3),
'nav':(wt('nave'),.3),'pri':(wt('privada'),.3),'sub':(wt('subirlo'),.3),'fal':(wt('falló.'),.4),
'fri':(wt('fricción'),.3),'atm':(wt('atmósfera,'),.4),'sol':(wt('Sol,'),.4),'res':(wt('resto.'),.4),
'na2':(wt('NASA',after=33),.3),'que':(wt('quemara,'),.4),'ent':(wt('entre'),.3),'cie':(wt('cien'),.3),'pob':(wt('poblada.'),.4),'dan':(wt('daños.'),.4),
'tu':(wt('¿Tú'),.3),'sal':(wt('salvarlo?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#060a14','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#4a7ac8','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
