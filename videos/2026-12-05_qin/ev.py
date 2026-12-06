import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((49.132+1.2)*30)/30
T=[0,10.0,17.05,28.6,35.6,43.8,47.95,DUR]
RAW={
'pri':(wt('primer'),.3),'emp':(wt('emperador'),.4),'chi':(wt('China'),.4),'esc':(wt('escamas'),.4),'arm':(wt('armadura'),.4),'hie':(wt('hierro,'),.4),'ant':(wt('antigua'),.4),'pai':(wt('país.'),.4),
'tum':(wt('tumba',after=10),.3),'m1':(wt('M1,'),.4),'qui':(wt('quince'),.3),'met':(wt('metros'),.3),'tie':(wt('tierra,'),.4),'mau':(wt('mausoleo'),.3),'qin':(wt('Qin'),.3),'hua':(wt('Huang.'),.4),
'fra':(wt('fragmentos,'),.4),'dos':(wt('doscientos'),.3),'cal':(wt('calcula'),.3),'och':(wt('ochocientas'),.3),'mil':(wt('mil'),.3),'es2':(wt('escamas,',after=23),.4),'tre':(wt('tres'),.3),'cen':(wt('centímetros,'),.4),'agu':(wt('agujeros'),.3),'cor':(wt('cordones.'),.4),
'cas':(wt('Casi'),.3),'cin':(wt('cinabrio,'),.4),'roj':(wt('rojo,'),.4),'lac':(wt('laca.'),.4),'ace':(wt('acero'),.3),'car':(wt('carbono.'),.4),
'tal':(wt('taller'),.3),'ano':(wt('año'),.4),'due':(wt('dueño'),.3),'alt':(wt('alto'),.3),'ofi':(wt('oficial'),.3),'imp':(wt('importante.'),.4),
'per':(wt('Pero'),.3),'sab':(wt('sabe'),.3),'aut':(wt('autores'),.3),'par':(wt('parte.'),.4),
'tu':(wt('¿Tú'),.3),'que':(wt('qué',after=48),.3),'cre':(wt('crees?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a0a0a','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#c8392b','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
