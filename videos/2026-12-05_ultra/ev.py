import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((51.642+1.2)*30)/30
T=[0,7.0,13.3,23.7,38.3,44.4,49.08,DUR]
RAW={
'dos':(wt('Dos'),.3),'ult':(wt('ultraprocesada'),.3),'cer':(wt('cerebral'),.3),'jov':(wt('jóvenes,'),.4),'peq':(wt('pequeño.'),.4),
'vir':(wt('Virginia'),.3),'tech':(wt('Tech'),.3),'v22':(wt('veintidós'),.3),'adu':(wt('adultos'),.3),'die':(wt('dieciocho'),.3),'v25':(wt('veinticinco'),.3),
'dos2':(wt('dos',after=14),.3),'dts':(wt('dietas'),.3),'och':(wt('ochenta'),.3),'ult2':(wt('ultraprocesados'),.3),'nin':(wt('ninguno,'),.4),'mis':(wt('mismos'),.3),
'res':(wt('resonancia'),.3),'bat':(wt('batido.'),.4),
'die3':(wt('dieciocho',after=28),.3),'cor':(wt('corteza'),.3),'orb':(wt('orbitofrontal,'),.4),'rec':(wt('recompensa'),.3),'men':(wt('menos'),.3),
'v22b':(wt('veintidós',after=38),.3),'no':(wt('no.'),.3),'sie':(wt('siete'),.3),
'aut':(wt('autores'),.3),'peq2':(wt('pequeño',after=47),.3),'exp':(wt('exploratorio.'),.4),
'tu':(wt('¿Tú'),.3),'com':(wt('comes'),.3),'cam':(wt('cambia'),.3),'cer2':(wt('cerebro?'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#0c0f1a','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#ff8fb0','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
