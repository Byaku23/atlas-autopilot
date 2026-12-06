import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((46.301+1.2)*30)/30
T=[0,4.0,9.2,18.25,27.2,34.2,37.4,43.65,DUR]
RAW={
'pic':(wt('pictos'),.3),'tal':(wt('tallaban'),.3),'sal':(wt('salmones'),.4),'pie':(wt('piedras,'),.4),'com':(wt('comían.'),.4),
'esc':(wt('Escocia,'),.4),'tre':(wt('trescientos'),.4),'nov':(wt('novecientos.'),.4),
'dos':(wt('doscientas'),.3),'sim':(wt('símbolos,'),.4),'sa2':(wt('salmón',after=12),.4),'cri':(wt('criaturas'),.3),'mit':(wt('mitad'),.4),'gra':(wt('grabados.'),.4),
'est':(wt('estudio'),.3),'abe':(wt('Aberdeen'),.4),'hue':(wt('huesos'),.3),'per':(wt('personas'),.3),'an2':(wt('animales,',after=22),.4),'iso':(wt('isótopos'),.3),'car':(wt('carbono,'),.4),'nit':(wt('nitrógeno'),.4),'azu':(wt('azufre.'),.4),
'res':(wt('resultado:'),.4),'tie':(wt('tierra.'),.4),'cer':(wt('cerdo'),.3),'jab':(wt('jabalí,'),.4),'ave':(wt('aves.'),.4),
'pes':(wt('Pescado,'),.4),'oca':(wt('ocasional'),.4),'cos':(wt('costa.'),.4),
'por':(wt('Por',after=37),.3),'grb':(wt('grababan'),.3),'ape':(wt('apenas'),.3),'abi':(wt('abierta'),.4),'sbm':(wt('simbolismo'),.4),'crn':(wt('creencias.'),.4),
'tu':(wt('¿Tú'),.3),'rep':(wt('representaba'),.4),'sa3':(wt('salmón?',after=45),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c1418','dur':.5},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c9b27a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
