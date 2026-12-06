import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((45.558+1.2)*30)/30
T=[0,7.05,18.9,28.25,33.5,40.95,44.35,DUR]
RAW={
'pru':(wt('prueba'),.3),'can':(wt('cannabis'),.3),'tum':(wt('tumba'),.3),'sib':(wt('Siberia'),.3),'dos':(wt('dos'),.3),'ano':(wt('años.'),.4),
'tun':(wt('Tunnug,'),.4),'sur':(wt('sur',after=9),.3),'si2':(wt('Siberia.',after=10),.4),'mil':(wt('mil',after=12),.3),'sem':(wt('semillas'),.3),'sil':(wt('silvestre,'),.4),'pel':(wt('pelo'),.3),'thc':(wt('THC.'),.4),
'dat':(wt('datan'),.3),'och':(wt('ochocientos',after=20),.3),'ses':(wt('sesenta'),.3),'sig':(wt('siglos'),.3),'chi':(wt('China.'),.4),
'sac':(wt('sacrificios'),.3),'cab':(wt('caballos'),.3),'pro':(wt('probablemente'),.3),'hum':(wt('humanos.'),.4),
'hip':(wt('hipótesis'),.3),'cal':(wt('calmar'),.3),'vic':(wt('víctimas,'),.4),'sal':(wt('sale'),.3),'dir':(wt('directas.'),.4),
'tam':(wt('tampoco'),.3),'can2':(wt('cantidad'),.3),'con':(wt('consumían.'),.4),
'tu':(wt('¿Tú'),.3),'que':(wt('qué',after=44),.3),'cre':(wt('crees?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c1a10','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#6aa05a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
