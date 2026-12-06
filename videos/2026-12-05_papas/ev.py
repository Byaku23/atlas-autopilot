import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((52.478+1.2)*30)/30
T=[0,10.0,19.4,28.1,32.8,41.4,46.7,50.3,DUR]
RAW={
'lun':(wt('Luna?'),.4),'ore':(wt('Oregón'),.4),'sim':(wt('simulada,'),.4),'rea':(wt('real.'),.4),
'pla':(wt('Plantaron'),.3),'cin':(wt('cinco'),.3),'sue':(wt('suelo'),.4),'rqt':(wt('raquíticas,'),.4),'rai':(wt('raíces.'),.4),
'sol':(wt('solución'),.3),'set':(wt('setenta'),.4),'tre':(wt('treinta'),.4),'ver':(wt('vermicompost,'),.4),'lom':(wt('lombrices.'),.4),
'mez':(wt('mezcla,'),.4),'par':(wt('parecieron'),.4),'ore2':(wt('Oregón.',after=32),.4),
'per':(wt('Pero',after=32),.3),'let':(wt('letra'),.3),'cob':(wt('cobre'),.4),'zin':(wt('zinc,'),.4),'res':(wt('resultado'),.3),'tip':(wt('tipo'),.3),'pol':(wt('polvo.',after=40),.4),
'tox':(wt('toxinas'),.4),'nat':(wt('naturales'),.3),'sub':(wt('subieron'),.4),'sig':(wt('significativa.'),.4),
'aut':(wt('autores'),.4),'pas':(wt('paso'),.3),'com':(wt('comida'),.4),'lun2':(wt('Luna.',after=49),.4),
'tu':(wt('¿Tú'),.3),'cmr':(wt('comerías'),.3),'pap':(wt('papa',after=51),.3),'lnr':(wt('lunar?',after=51),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0b0f1e','dur':.5},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c9a46a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
