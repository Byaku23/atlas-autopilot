import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=56.967
T=[0,4.7,10.9,17.8,25.6,31.2,40.3,50.2,DUR]
RAW={
'gal':(wt('gallo'),.4),'tin':(wt('tintero'),.4),'dos':(wt('dos'),.3),'a26':(wt('años'),.3),
'cen':(wt('centro'),.4),'ita':(wt('Italia'),.5),'s650':(wt('seiscientos',after=7),.4),'s600':(wt('seiscientos',after=8.5),.4),'cri':(wt('Cristo'),.5),
'buc':(wt('bucchero'),.5),'poc':(wt('poco'),.3),'oxi':(wt('oxígeno'),.4),'cab':(wt('cabeza'),.4),'tap':(wt('tapón'),.5),
'vei':(wt('veintiséis'),.5),'alf':(wt('alfabeto'),.4),'ord':(wt('orden'),.4),'cua':(wt('cuaderno'),.4),'esc':(wt('escribir'),.5),
'err':(wt('error'),.5),'rep':(wt('repite'),.4),'fin':(wt('final'),.4),'deb':(wt('debía'),.5),
'gri':(wt('griega'),.5),'pro':(wt('pronunciar'),.4),'diez':(wt('diez'),.4),'ins':(wt('inscripciones'),.4),'cor':(wt('cortas'),.5),
'par':(wt('parte'),.5),'v2':(wt('veintiséis',after=44),.5),'apr':(wt('aprendiz'),.5),'mus':(wt('museo'),.4),'nue':(wt('Nueva'),.4),
'idi':(wt('idioma',after=50),.3),'des':(wt('descifrar'),.5),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#e8b04a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0b0b0f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c8553d','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
