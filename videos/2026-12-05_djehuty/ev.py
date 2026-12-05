import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.467
T=[0,6.6,15.1,22.4,32.1,40.9,48.7,53.7,DUR]
RAW={
'egi':(wt('egipcios'),.3),'jar':(wt('jardín'),.4),'otra':(wt('otra'),.4),'enc':(wt('encontraron'),.4),'ver':(wt('verdad'),.8),
'fun':(wt('funerario'),.5),'cua':(wt('cuatro'),.3),'mil':(wt('mil'),.6),'col':(wt('colina'),.4),'dra':(wt('Dra'),.4),'lux':(wt('Luxor'),.6),'teb':(wt('Tebas'),.5),
'des':(wt('descubrió'),.4),'esp':(wt('española'),.4),'dje':(wt('Djehuty'),.7),'jose':(wt('José'),.4),'csic':(wt('CSIC'),.5),
'pat':(wt('patio'),.4),'tum':(wt('tumba'),.4),'roc':(wt('roca'),.5),'mid':(wt('Mide'),.4),'tre':(wt('tres'),.4),'dos':(wt('dos'),.4),'cua2':(wt('cuadrícula'),.5),'ban':(wt('bancales'),.6),
'rin':(wt('rincón'),.3),'tam':(wt('tamarisco'),.7),'pie':(wt('pie'),.3),'rai':(wt('raíces'),.5),'tron':(wt('tronco'),.4),'cue':(wt('cuenco'),.4),'dat':(wt('dátiles'),.5),'fru':(wt('frutas'),.4),
'has':(wt('Hasta'),.3),'dib':(wt('dibujos'),.4),'par':(wt('paredes'),.3),'pri':(wt('primero'),.6),'toc':(wt('tocar'),.9),
'cua3':(wt('Cuatro',after=48),.5),'tie':(wt('tierra'),.4),'gua':(wt('guardaba'),.4),'mue':(wt('muertos'),.7),
'llev':(wt('llevarte'),.4),'otra2':(wt('otra',n=2),.4),'cmt':(wt('Comenta'),.5),'sg':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,235,100,100,50],'col':'#d9a04a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#2a1a0a','dur':.5},
 {'type':'ink','x':180,'y':320,'col':'#6aa84f','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#4a3216','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
