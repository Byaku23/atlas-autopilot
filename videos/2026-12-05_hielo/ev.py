import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((48.437+1.2)*30)/30
T=[0,6.4,19.45,25.2,31.62,39.1,45.4,DUR]
RAW={
'gen':(wt('genomas'),.3),'sei':(wt('seis'),.3),'caz':(wt('cazadores'),.3),'hie':(wt('Hielo'),.4),'fra':(wt('Francia.'),.4),
'viv':(wt('Vivieron'),.3),'vei':(wt('veintitrés'),.3),'tre':(wt('trece'),.3),'ref':(wt('refugio'),.3),'ais':(wt('aislado'),.4),'frio':(wt('frío.'),.4),'nat':(wt('Nature'),.4),'noa':(wt('aislada.'),.4),
'muj':(wt('mujer'),.3),'v2':(wt('veintitrés',after=20),.3),'asc':(wt('ascendencia'),.3),'sib':(wt('Siberia.'),.4),
'die':(wt('diecinueve'),.3),'per':(wt('personas'),.3),'bal':(wt('Balcanes'),.3),'ita':(wt('Italia.'),.4),
'cat':(wt('catorce'),.3),'mig':(wt('migración'),.3),'may':(wt('mayor,'),.4),'cal':(wt('calentamiento'),.3),'cli':(wt('clima.'),.4),
'eso':(wt('Eso'),.3),'sol':(wt('solo'),.3),'gn2':(wt('genomas,',after=39),.4),'vin':(wt('vínculo'),.3),'sb2':(wt('siberiano'),.3),'una':(wt('sola'),.3),'pers':(wt('persona.'),.4),
'cre':(wt('¿Crees'),.3),'via':(wt('viajeros'),.3),'pen':(wt('pensamos?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0a1018','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#8ab4d8','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
