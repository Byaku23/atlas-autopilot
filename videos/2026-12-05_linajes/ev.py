import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((48.436+1.2)*30)/30
T=[0,7.1,11.85,19.1,26.5,36.4,47.05,DUR]
RAW={
'cua':(wt('Cuatro'),.3),'die':(wt('dientes'),.3),'chi':(wt('China'),.4),'dos':(wt('dos',after=4.9),.3),'lin':(wt('linajes'),.3),'dis':(wt('distintos.'),.4),
'cue':(wt('cuevas',after=7),.3),'lon':(wt('Longchuan'),.3),'chu':(wt('Chuanshan,'),.4),'sub':(wt('subtropical.'),.4),
'd21':(wt('veintiuno'),.3),'c43':(wt('cuarenta'),.3),'cien':(wt('cien'),.3),'ano':(wt('años.'),.4),
'den':(wt('denisovanos.',after=35),.4),'amp':(wt('amplía'),.3),'ter':(wt('territorio'),.3),'ch2':(wt('China.',after=25),.4),
'per':(wt('Pero'),.3),'chs':(wt('Chuanshan',after=27),.3),'enc':(wt('encajan'),.3),'ori':(wt('oriental,'),.4),'pro':(wt('proteínas'),.3),'var':(wt('variante'),.3),'de2':(wt('denisovanos.',after=35),.4),
'aut':(wt('autores'),.3),'l2':(wt('linajes',after=38),.3),'d2':(wt('distintos.',after=39),.4),
'pre':(wt('preliminar:'),.4),'esm':(wt('esmalte'),.3),'adn':(wt('ADN.'),.4),
'tu':(wt('¿Tú'),.3),'que':(wt('qué',after=47),.3),'era':(wt('eran?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#140c08','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c89a6a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
