import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((45.42+1.2)*30)/30
T=[0,7.2,11.8,17.55,24.3,34.55,44.15,DUR]
RAW={
'heb':(wt('hebilla'),.3),'mil':(wt('mil'),.3),'och':(wt('ochocientos'),.3),'bos':(wt('bosque'),.3),'ucr':(wt('Ucrania,'),.4),'gue':(wt('guerrero'),.3),'nom':(wt('nómada'),.3),'cab':(wt('caballo.'),.4),
'vec':(wt('vecinos'),.3),'tse':(wt('Tsetsyn,'),.4),'sur':(wt('sureste'),.3),
'mid':(wt('Mide'),.3),'dos':(wt('dos',after=12),.3),'cen':(wt('centímetros'),.3),'esm':(wt('esmalte'),.3),'ver':(wt('verde'),.3),'azu':(wt('azul'),.3),'ama':(wt('amarillo.'),.4),
'dat':(wt('data'),.3),'sig':(wt('siglos'),.3),'cri':(wt('Cristo,'),.4),'dac':(wt('Dacia.'),.4),
'pie':(wt('pieza'),.3),'cin':(wt('cinturón',after=26),.3),'tres':(wt('tres',after=26),.3),'obj':(wt('objetos'),.3),'pro':(wt('profesor'),.3),'moi':(wt('Moisei,'),.4),'sar':(wt('sármata.'),.4),
'sabe':(wt('sabe'),.3),'qui':(wt('quién'),.3),'tra':(wt('trabajo'),.3),'rom':(wt('romana',after=38),.3),'com':(wt('comercio'),.3),'tro':(wt('trofeo'),.3),'gue2':(wt('guerra.'),.4),
'tu':(wt('¿Tú'),.3),'cre':(wt('crees?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0d1512','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#b5803a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
