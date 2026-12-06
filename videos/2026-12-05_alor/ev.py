import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((52.198+1.2)*30)/30
T=[0,6.55,13.2,22.4,27.8,33.8,42.95,49.55,DUR]
RAW={
'ind':(wt('Indonesia,'),.4),'cua':(wt('cuatro'),.3),'per':(wt('personas'),.3),'d23':(wt('dos'),.3),'t37':(wt('tres'),.3),'ano':(wt('años'),.4),
'ten':(wt('tenían'),.3),'san':(wt('sanos'),.3),'arr':(wt('arrancados'),.4),'pro':(wt('propósito.'),.4),
'pas':(wt('Pasó'),.3),'cem':(wt('cementerio'),.3),'kol':(wt('Kolana,'),.4),'alo':(wt('Alor.'),.4),
'hom':(wt('hombres'),.3),'muj':(wt('mujeres,'),.4),'tod':(wt('todos'),.3),'can':(wt('caninos'),.4),'inc':(wt('incisivos,'),.4),'cen':(wt('centrales'),.4),
'enc':(wt('encías'),.3),'cic':(wt('cicatrizado'),.4),'enf':(wt('enfermedad,'),.4),'qui':(wt('quitaron'),.4),'vid':(wt('vida.'),.4),
'mnc':(wt('manchados,'),.4),'mas':(wt('mascar'),.3),'bet':(wt('betel.'),.4),
'seg':(wt('Según'),.3),'yuw':(wt('Yuwono,'),.4),'sou':(wt('Southern'),.3),'lin':(wt('linaje,'),.4),'cla':(wt('clan'),.4),'est':(wt('estatus'),.4),'soc':(wt('social.'),.4),
'mar':(wt('marca',after=43),.3),'ele':(wt('elegida'),.3),'ide':(wt('identidad.'),.4),
'eso':(wt('Eso'),.3),'mue':(wt('muestra'),.3),'cu2':(wt('cuatro',after=48),.3),'ivd':(wt('individuos.'),.4),
'tu':(wt('¿Tú'),.3),'qt':(wt('quitarías'),.3),'die':(wt('diente',after=50),.3),'id2':(wt('identidad?',after=51),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#120a14','dur':.5},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#e0a050','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
