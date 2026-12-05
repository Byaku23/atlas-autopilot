import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=55.233
T=[0,4.4,12.35,15.5,27.6,35.6,44.2,49.0,DUR]
RAW={
'abr':(wt('abril'),.4),'cua':(wt('cuatro'),.4),'ast':(wt('astronautas'),.4),'lun':(wt('Luna'),.4),
'wis':(wt('Wiseman'),.3),'glo':(wt('Glover'),.3),'koc':(wt('Koch'),.3),'han':(wt('Hansen'),.3),'ori':(wt('Orion'),.4),'int':(wt('Integrity'),.4),
'des':(wt('Despegaron'),.3),'uno':(wt('uno'),.3),'reg':(wt('regresaron'),.3),'die':(wt('diez'),.3),
'dsc':(wt('doscientas'),.3),'mi3':(wt('millas'),.3),'kil':(wt('kilómetros'),.4),'may':(wt('mayor'),.3),'hum':(wt('humanos'),.4),
'sei':(wt('seis',after=27.5),.3),'sol':(wt('solo'),.4),'c4':(wt('cuatro',after=29),.3),'mi4':(wt('millas',after=31),.4),'kil2':(wt('kilómetros',after=34),.4),
'tot':(wt('total'),.3),'rec':(wt('recorrieron'),.4),'mi5':(wt('millas',after=38.5),.4),'mll':(wt('millón'),.4),'tra':(wt('trajeron'),.3),'sie':(wt('siete',after=42.5),.3),'ima':(wt('imágenes'),.4),
'pri':(wt('primera'),.3),'cin':(wt('cincuenta',after=45),.4),'ani':(wt('años'),.3),'all':(wt('allí'),.2),
'sub':(wt('subirías'),.3),'nav':(wt('nave',after=49.5),.4),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#05030f','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#5fa8ff','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
