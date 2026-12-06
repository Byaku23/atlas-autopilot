import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((35.991+1.2)*30)/30
T=[0,4.4,10.4,18.5,25.55,29.95,33.6,DUR]
RAW={
'rio':(wt('Missouri,'),.4),'mon':(wt('Montana,'),.4),'cien':(wt('cien'),.3),
'mat':(wt('matalotes'),.3),'azu':(wt('azules,'),.4),'dec':(wt('décadas'),.3),'cre':(wt('creyó'),.3),'cua':(wt('cuarenta'),.3),
'est':(wt('estudio'),.3),'ani':(wt('anillos'),.3),'oto':(wt('otolitos'),.3),'car':(wt('carbono'),.3),'rad':(wt('radiactivo'),.3),'nuc':(wt('nucleares.'),.4),
'pue':(wt('pueden'),.3),'cie':(wt('ciento'),.3),'tre':(wt('treinta'),.3),'nac':(wt('nacieron'),.3),'sig':(wt('siglo'),.3),'die':(wt('diecinueve.'),.4),
'ses':(wt('sesenta'),.3),'med':(wt('medidos'),.3),'nov':(wt('noventa.'),.4),
'cin':(wt('cincuenta'),.3),'sol':(wt('sola'),.3),'pob':(wt('población.'),.4),
'tu':(wt('¿Tú'),.3),'ima':(wt('imaginabas'),.3),'lon':(wt('longevo?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#08171f','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#5ad0e0','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
