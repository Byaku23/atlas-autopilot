import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((42.864+1.2)*30)/30
T=[0,10.0,15.85,23.7,31.75,37.85,40.95,DUR]
RAW={
'est':(wt('estatua'),.3),'mar':(wt('mármol'),.3),'muj':(wt('mujer,'),.4),'mil':(wt('mil'),.3),'ano':(wt('años,'),.4),'per':(wt('Perge,'),.4),'ant':(wt('Antalya,'),.4),'tur':(wt('Turquía.'),.4),
'tre':(wt('tres',after=10),.3),'met':(wt('metros'),.3),'pat':(wt('patio'),.3),'ban':(wt('baños'),.3),
'cie':(wt('ciento'),.3),'cen':(wt('centímetros,'),.4),'per2':(wt('persona'),.3),'sig':(wt('siglo'),.3),'dos':(wt('dos',after=21),.3),'cri':(wt('Cristo.'),.4),
'min':(wt('ministro'),.3),'ers':(wt('Ersoy,'),.4),'mar2':(wt('marcas'),.3),'man':(wt('manos'),.3),'esc':(wt('escultores.'),.4),
'tren':(wt('trenzas,'),.4),'pli':(wt('pliegues'),.3),'san':(wt('sandalias'),.3),'ded':(wt('dedos'),.3),
'ahora':(wt('ahora'),.3),'dic':(wt('dicho'),.3),'qui':(wt('quién'),.3),'ret':(wt('retratada.'),.4),
'tu':(wt('¿Tú'),.3),'que':(wt('qué',after=41),.3),'rep':(wt('representaba?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a1008','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#d8c8a8','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
