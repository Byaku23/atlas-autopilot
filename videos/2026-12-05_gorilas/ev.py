import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((46.44+1.2)*30)/30
T=[0,4.9,8.3,15.0,22.75,33.95,43.5,DUR]
RAW={
'gor':(wt('gorilas'),.3),'esc':(wt('escalera'),.3),'cue':(wt('cuerpos'),.3),'com':(wt('comida.'),.4),
'saf':(wt('Safari'),.3),'ram':(wt('Ramat'),.3),'isr':(wt('Israel.'),.4),
'ram2':(wt('rama'),.3),'cua':(wt('cuatro'),.3),'bar':(wt('barrera'),.3),'ele':(wt('eléctrica'),.3),'tre':(wt('trepar'),.3),
'ent':(wt('Entonces'),.3),'lis':(wt('Lisha'),.3),'pat':(wt('patas,'),.4),'ame':(wt('Amelia,'),.4),'her':(wt('hermana,'),.4),'esp':(wt('espalda'),.3),'arr':(wt('arrancar'),.3),
'inv':(wt('Investigadores'),.3),'tel':(wt('Tel'),.3),'tres':(wt('tres',after=25),.3),'v21':(wt('veintiuno,'),.4),'v24':(wt('veinticuatro'),.3),'v25':(wt('veinticinco,'),.4),'hem':(wt('hembras.'),.4),
'pri':(wt('Primates,'),.4),'coo':(wt('cooperación.'),.4),'pero':(wt('Pero'),.3),'obs':(wt('observaciones'),.3),'cau':(wt('cautiverio.'),.4),
'tu':(wt('¿Tú'),.3),'pla':(wt('planear'),.3),'jun':(wt('juntos?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0b1410','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7fd08a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
