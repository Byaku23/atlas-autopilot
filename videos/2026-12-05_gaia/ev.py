import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=64.733
T=[0,5.4,17.3,24.5,33.7,41.1,51.0,58.2,DUR]
RAW={
'gai':(wt('Gaia'),.4),'cie':(wt('cielo'),.4),'cat':(wt('catálogo'),.5),
'tre':(wt('tres'),.3),'obj':(wt('objetos'),.4),'dos':(wt('dos'),.3),'est':(wt('estrellas'),.4),'bil':(wt('billón'),.3),'obs':(wt('observaciones'),.4),'mit':(wt('mitad'),.3),'onc':(wt('once'),.4),
'agu':(wt('agujeros'),.3),'dor':(wt('dormidos'),.4),'v26':(wt('veintiséis'),.4),'v23':(wt('veintitrés'),.4),'nue':(wt('nuevos'),.4),
'cad':(wt('Cada'),.3),'cin':(wt('cinco'),.4),'may':(wt('mayor',after=20),.4),'t37':(wt('treinta'),.4),'cer':(wt('cercano'),.4),'sei':(wt('seiscientos'),.4),'luz':(wt('luz'),.3),
'dor2':(wt('dormidos',after=33),.4),'dev':(wt('devoran'),.4),'bri':(wt('brillan'),.4),'del':(wt('delatan'),.4),'tir':(wt('tiran'),.4),'com':(wt('compañera'),.4),
'pla':(wt('planetas'),.4),'mil':(wt('miles'),.3),'sol':(wt('solar'),.3),'cts':(wt('cientos'),.4),'con':(wt('confirmados'),.4),'sie':(wt('siete',after=48),.4),'esp':(wt('espectros'),.4),
'mit2':(wt('mitad',after=50),.4),'gai2':(wt('Gaia',after=50),.3),'map':(wt('mapa'),.4),'cam':(wt('cambiar'),.4),'gal':(wt('galaxia'),.5),
'gus':(wt('gustaría'),.3),'enc':(wt('encontraran'),.4),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#05030f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7a5cff','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
