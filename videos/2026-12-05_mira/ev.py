import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=44.7
T=[0,7.4,11.8,20.9,26.2,31.0,37.7,DUR]
RAW={
'tre':(wt('trescientos'),.4),'luz':(wt('luz'),.3),'roj':(wt('roja'),.4),'mir':(wt('Mira'),.4),'con':(wt('constelación'),.4),'bal':(wt('Ballena'),.5),
'y23':(wt('veintitrés'),.5),'lla':(wt('llamarada'),.4),'rec':(wt('récord'),.5),
'alm':(wt('ALMA'),.5),'v25':(wt('veinticinco'),.5),'buc':(wt('bucle'),.4),'exp':(wt('expandía'),.4),'sat':(wt('Saturno'),.5),
'imp':(wt('Importa'),.4),'cam':(wt('campos'),.4),'vie':(wt('viento'),.4),
'esp':(wt('esparce'),.4),'car':(wt('carbono'),.5),'oxi':(wt('oxígeno'),.5),'nit':(wt('nitrógeno'),.5),
'ele':(wt('elementos'),.4),'pla':(wt('planetas'),.4),'nos':(wt('nosotros'),.5),'sem':(wt('sembrar'),.4),'cos':(wt('cosmos'),.5),
'sab':(wt('Sabías'),.3),'cue':(wt('cuerpo'),.4),'est':(wt('estrella',after=39),.5),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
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
