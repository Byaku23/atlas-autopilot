import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=49.933
T=[0,5.0,12.2,18.0,26.7,34.8,42.4,DUR]
RAW={
'dm':(wt('dieciocho'),.4),'peq':(wt('pequeña'),.4),'cho':(wt('chocó'),.3),'sup':(wt('supergigante'),.5),
'esp':(wt('espiral'),.4),'cor':(wt('corazón'),.4),'sie':(wt('siete'),.4),'nuc':(wt('núcleo'),.5),
'est':(wt('estallido'),.4),'neo':(wt('NEOWISE'),.4),'det':(wt('detectó'),.4),'rar':(wt('raro'),.4),
'pol':(wt('polvo'),.4),'dic':(wt('diciembre'),.4),'vei':(wt('veinticinco'),.5),'web':(wt('Webb'),.4),
'bao':(wt('Bao'),.5),'bom':(wt('bomba'),.4),'viv':(wt('viva'),.4),
'que':(wt('quedó'),.4),'fun':(wt('fundieron'),.4),'sol':(wt('sola'),.4),'sie2':(wt('siete',after=40),.4),
'sab':(wt('Sabías'),.3),'dev':(wt('devoran'),.4),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#05030f','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7a5cff','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
