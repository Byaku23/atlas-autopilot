import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((52.199+1.2)*30)/30
T=[0,5.6,12.6,20.6,32.6,39.3,47.4,50.2,DUR]
RAW={
'isr':(wt('Israel'),.3),'cue':(wt('cuencos'),.3),'hec':(wt('hechizo'),.3),'pro':(wt('protección'),.3),'mil':(wt('mil'),.3),
'apa':(wt('Aparecieron'),.3),'ram':(wt('Ramla,'),.4),'edi':(wt('edificio'),.3),'aba':(wt('abasí,'),.4),'uno':(wt('uno'),.3),'cas':(wt('casi'),.3),'ent':(wt('enteros.'),.4),
'cen':(wt('centro'),.3),'cir':(wt('círculo,'),.4),'pal':(wt('palabra'),.3),'ara':(wt('árabe:'),.4),'jau':(wt('jaut,'),.4),'sig':(wt('significa'),.3),'pr2':(wt('protección.',after=19),.4),
'res':(wt('resto'),.3),'tex':(wt('texto,'),.3),'hoy':(wt('Hoyland,'),.4),'pse':(wt('pseudoescritura:'),.4),'com':(wt('combinaciones'),.3),'poc':(wt('pocas'),.3),'abr':(wt('abracadabra'),.4),'rom':(wt('romanos.'),.4),
'inv':(wt('investigadores'),.3),'fam':(wt('familias'),.3),'tal':(wt('talismanes'),.4),'enf':(wt('enfermedades,'),.4),'mal':(wt('mala'),.3),'sue':(wt('suerte'),.4),'mdo':(wt('mal',after=38),.3),'ojo':(wt('ojo.'),.4),
'dat':(wt('dato'),.3),'cla':(wt('clave:'),.4),'exc':(wt('excavadores,'),.4),'pri':(wt('primeros'),.4),'cie':(wt('científica'),.4),'isr2':(wt('Israel.',after=46),.4),
'dem':(wt('demás'),.3),'ven':(wt('venían'),.3),'mer':(wt('mercado'),.4),'ant':(wt('antigüedades.'),.4),
'tu':(wt('¿Tú'),.3),'usa':(wt('usarías'),.3),'amu':(wt('amuleto'),.4),'asi':(wt('así?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#150d07','dur':.5},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#e8a84a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
