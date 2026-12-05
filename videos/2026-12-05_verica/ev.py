import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=61.167
T=[0,5.85,15.85,20.2,28.35,33.7,39.4,45.5,50.9,55.75,DUR]
RAW={
'rom':(wt('Roma'),.3),'bri':(wt('Britania'),.4),'c43':(wt('cuarenta'),.4),'muj':(wt('mujer'),.4),
'ver':(wt('Verica'),.3),'atr':(wt('atrebates'),.4),'c40':(wt('cuarenta',after=10),.4),'pod':(wt('poder'),.4),'huy':(wt('huyó'),.3),'rom2':(wt('Roma',after=12),.3),'ayu':(wt('ayuda'),.4),'cla':(wt('Claudio'),.4),
'dio':(wt('Dion'),.3),'rue':(wt('ruego'),.4),'inv':(wt('invadir'),.4),
'sie':(wt('Siempre'),.3),'rey1':(wt('rey',after=21),.4),'rus':(wt('Russell'),.4),'bou':(wt('Bournemouth'),.4),'muj2':(wt('mujer',after=27),.4),
'pis':(wt('pistas'),.4),'nom':(wt('nombre'),.3),'ter':(wt('termina'),.3),'fem':(wt('femeninos'),.4),
'mon':(wt('monedas'),.4),'jin':(wt('jinete'),.4),'del':(wt('delgada'),.4),'gue':(wt('guerreros'),.4),
'rex':(wt('rex'),.4),'rey2':(wt('rey',after=41),.4),'sol':(wt('solo'),.3),'hom':(wt('hombres'),.4),'cle':(wt('Cleopatra'),.4),
'gob':(wt('gobernantes'),.4),'car':(wt('Cartimandua'),.4),'bdc':(wt('Boudica'),.4),
'cui':(wt('cuidado'),.4),'int':(wt('interpretación'),.4),'rus2':(wt('Russell',after=53),.3),'acu':(wt('acuerdo'),.4),'exp':(wt('expertos'),.4),
'tu':(wt('crees'),.4),'com':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0a0f1f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c8392b','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
