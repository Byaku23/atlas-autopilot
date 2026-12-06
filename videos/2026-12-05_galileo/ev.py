import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((51.176+1.2)*30)/30
T=[0,5.8,15.3,20.4,27.8,34.0,43.1,48.75,DUR]
RAW={
'man':(wt('manuscrito'),.4),'s66':(wt('sesenta'),.3),'tel':(wt('telescopio'),.4),
'esc':(wt('escribió'),.3),'fra':(wt('fraile'),.3),'dom':(wt('dominico'),.4),'ign':(wt('Ignacio'),.3),'muz':(wt('Muñoz,'),.4),'des':(wt('describe'),.3),'cua':(wt('cuatro'),.3),'len':(wt('lentes'),.4),'fab':(wt('fabricado'),.3),'gal':(wt('Galileo.'),.4),
'vir':(wt('virrey'),.3),'nue':(wt('Nueva'),.3),'esp':(wt('España'),.4),'pru':(wt('prueba'),.3),'con':(wt('conocimientos'),.4),'cie':(wt('científicos'),.4),
'reg':(wt('registros'),.3),'pri':(wt('primeros'),.3),'c4':(wt('cuatro',after=20),.3),'c43':(wt('cuarenta'),.4),
'si':(wt('Si'),.3),'gal2':(wt('Galileo',after=28),.4),'hiz':(wt('hizo,'),.4),'t30':(wt('treinta'),.4),'tar':(wt('tarde.'),.4),
'lim':(wt('límite:'),.4),'bas':(wt('basa'),.3),'noc':(wt('confirmado,'),.4),'otr':(wt('otro'),.3),'doc':(wt('documento'),.4),'dis':(wt('diseño.'),.4),
'est':(wt('estudio,'),.3),'lme':(wt('Limerick,'),.4),'rev':(wt('revista'),.3),'ann':(wt('Annals'),.4),
'tu':(wt('¿Tú'),.3),'cre':(wt('crees'),.3),'gal3':(wt('Galileo',after=49.5),.4),'cns':(wt('construyó?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#08141f','dur':.5},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#d9a441','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
