import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((47.0+1.2)*30)/30
T=[0,7.2,16.7,22.85,34.55,39.45,43.6,DUR]
RAW={
'pro':(wt('programa'),.3),'inf':(wt('informático'),.3),'pla':(wt('planeta'),.3),'esc':(wt('escondido'),.3),'web':(wt('Webb.'),.4),
'eri':(wt('Eridani'),.3),'gig':(wt('gigante'),.3),'tie':(wt('tierra,'),.4),'dis':(wt('distinguía'),.3),
'bri':(wt('brillo'),.3),'tap':(wt('tapaba:'),.4),'exo':(wt('exoplaneta'),.3),'cien':(wt('cien'),.3),'ten':(wt('tenue'),.3),
'equ':(wt('equipo'),.3),'nor':(wt('Northwestern,'),.4),'jas':(wt('Jason'),.3),'fli':(wt('FLIP,'),.4),'fis':(wt('física'),.3),'apr':(wt('aprendizaje'),.3),'res':(wt('resplandor.'),.4),
'nat':(wt('Nature'),.3),'nov':(wt('noviembre'),.3),'dic':(wt('dicen'),.3),'qui':(wt('quince'),.3),
'tu':(wt('¿Tú'),.3),'des':(wt('descubriremos'),.3),'mun':(wt('mundos'),.3),'esco':(wt('escondidos?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#070a1c','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#6fd0ff','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
