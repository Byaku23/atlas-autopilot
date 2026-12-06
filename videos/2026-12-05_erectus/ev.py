import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((48.717+1.2)*30)/30
T=[0,4.45,10.2,14.95,19.5,23.95,30.6,39.6,45.4,DUR]
RAW={
'dien':(wt('dientes'),.3),'fos':(wt('fósiles'),.4),'cam':(wt('cambiar'),.3),'ant':(wt('antepasado'),.3),'hum':(wt('humano.'),.4),
'cue':(wt('cuevas'),.3),'gua':(wt('Guangxi,'),.4),'sur':(wt('sur'),.3),'chi':(wt('China,'),.4),'ere':(wt('erectus.'),.4),
'c18':(wt('ciento'),.3),'c32':(wt('trescientos'),.3),'ano':(wt('años.'),.4),
'res':(wt('restos'),.3),'rec':(wt('recientes'),.4),'chi2':(wt('China',after=17),.3),'dat':(wt('datación'),.3),'seg':(wt('segura.'),.4),
'has':(wt('Hasta'),.3),'pra':(wt('praderas'),.4),'abi':(wt('abiertas.'),.4),
'per':(wt('Pero',after=24),.3),'qui':(wt('química'),.3),'hu2':(wt('humanos'),.3),'ani':(wt('animales,'),.4),'viv':(wt('vivían'),.3),'sel':(wt('selva'),.4),'den':(wt('densa.'),.4),
'inv':(wt('investigadores'),.3),'cin':(wt('cinco'),.3),'tec':(wt('técnicas'),.3),'dt2':(wt('datación.',after=34),.4),
'alg':(wt('algunos'),.3),'ind':(wt('individuos'),.3),'mov':(wt('movido'),.3),'nin':(wt('niños.'),.4),
'aut':(wt('autoras'),.4),'fle':(wt('flexible'),.4),'ada':(wt('adaptable'),.4),'cre':(wt('creía.'),.4),
'tu':(wt('¿Crees'),.3),'par':(wt('parecían'),.3),'nos':(wt('nosotros'),.4),'pen':(wt('pensamos?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#07130c','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#f0c060','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
