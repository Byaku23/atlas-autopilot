import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((50.061+1.2)*30)/30
T=[0,5.7,9.95,17.2,24.3,29.1,36.5,42.2,48.6,DUR]
RAW={
'adr':(wt('Adriático,'),.4),'cro':(wt('Croacia,'),.4),'cim':(wt('cimientos'),.4),'pre':(wt('prehistórica.'),.4),
'pak':(wt('Pakoštane,'),.4),'cin':(wt('cinco'),.3),'met':(wt('metros'),.3),'pro':(wt('profundidad.'),.4),
'tro':(wt('troncos'),.3),'reg':(wt('regular,'),.4),'bas':(wt('base'),.3),'pie':(wt('piedra'),.4),'pes':(wt('pesada.'),.4),
'c15':(wt('ciento'),.3),'lar':(wt('largo'),.4),'tre':(wt('trece'),.3),'anc':(wt('ancho'),.4),'par':(wt('parte.'),.4),
'cca':(wt('Cerca',after=24),.3),'cer':(wt('cerámica'),.4),'sil':(wt('sílex.'),.4),
'cua':(wt('cuándo'),.3),'sab':(wt('sabe.'),.4),'mue':(wt('muestras'),.3),'mad':(wt('madera'),.4),'rad':(wt('radiocarbono.'),.4),
'cla':(wt('claro'),.3),'ser':(wt('servía:'),.4),'edi':(wt('edificio,'),.4),'pue':(wt('puente'),.4),'ter':(wt('terraplén.'),.4),
'dir':(wt('director'),.3),'pa2':(wt('Parica,'),.4),'imp':(wt('importante'),.4),'tec':(wt('técnicamente'),.4),'exi':(wt('exigente.'),.4),
'tu':(wt('¿Tú'),.3),'cre':(wt('crees'),.3),'era':(wt('era?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#04121c','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#d9b25a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
