import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((42.725+1.2)*30)/30
T=[0,7.2,14.7,26.5,30.6,36.2,41.28,DUR]
RAW={
'hom':(wt('hombre'),.3),'bar':(wt('barco'),.3),'rob':(wt('roble'),.4),'cep':(wt('cepa'),.3),'lep':(wt('lepra.'),.4),
'fal':(wt('Fallward,'),.4),'nor':(wt('noroeste'),.3),'ale':(wt('Alemania,'),.4),'c425':(wt('cuatrocientos'),.3),'c450':(wt('cincuenta.'),.4),
'ba2':(wt('barco',after=14),.3),'cua':(wt('cuatro'),.3),'tum':(wt('tumba'),.3),'tro':(wt('trono'),.3),'pal':(wt('palangana'),.3),'tab':(wt('taburete'),.3),'run':(wt('rúnica'),.3),'cin':(wt('cinturón'),.3),'tar':(wt('tardío.'),.4),
'adn':(wt('ADN'),.3),'dan':(wt('Danubio.'),.4),
'bac':(wt('bacteria'),.3),'nun':(wt('nunca'),.3),'eur':(wt('Europa'),.3),'nrt':(wt('norte.'),.4),
'esp':(wt('especulan'),.3),'mer':(wt('mercenario'),.3),'hip':(wt('hipótesis.'),.4),
'qui':(wt('¿Quién'),.3),'fue':(wt('fue?',after=42),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c1014','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#b89a5a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
