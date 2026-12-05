import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=64.267
T=[0,7.3,21.5,35.0,39.6,50.7,56.1,DUR]
RAW={
'ast':(wt('astrónomos'),.3),'est':(wt('Estrella'),.7),'bel':(wt('Belén'),.5),
'kep':(wt('Kepler'),.6),'sei':(wt('seiscientos'),.7),'jup':(wt('Júpiter'),.4),'sat':(wt('Saturno'),.4),'ace':(wt('acercarse'),.5),'mar':(wt('Marte'),.5),'pds':(wt('después'),.3),'nue':(wt('nueva'),.9),
'pre':(wt('preguntó'),.4),'cal':(wt('cálculos'),.5),'conj':(wt('conjunciones'),.6),'sie':(wt('siete'),.5),'cin':(wt('cinco'),.5),'era':(wt('era'),.3),'mag':(wt('Magos'),.7),
'cor':(wt('corregir'),.5),'cua':(wt('cuatro',after=37),.7),
'kep2':(wt('Kepler',n=3),.4),'cie':(wt('ciencia'),.5),'dem':(wt('demostró'),.4),'fij':(wt('fijas'),.5),'tie':(wt('Tierra'),.5),'sep':(wt('separaba'),.3),'astro':(wt('astronomía'),.5),'astrol':(wt('astrología'),.5),'teol':(wt('teología'),.5),
'otr':(wt('explicaciones'),.4),'nin':(wt('Ninguna'),.4),'prb':(wt('probada'),.9),
'cie2':(wt('cielo',n=2),.5),'sim':(wt('simbólica'),.5),'cue':(wt('Cuéntame'),.5),'res':(wt('respeto'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,235,100,100,50],'col':'#ffd54a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#050818','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#1a1f4a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
