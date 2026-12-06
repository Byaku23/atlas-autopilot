import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=round((48.855+1.2)*30)/30
T=[0,9.6,19.6,29.6,37.0,41.4,47.0,DUR]
RAW={
'can':(wt('candado'),.3),'cua':(wt('cuatrocientos'),.4),'abr':(wt('abrirse'),.4),'bar':(wt('barco'),.3),'tor':(wt('tormenta'),.4),'gal':(wt('Gales'),.4),'mil':(wt('mil'),.3),
'ann':(wt('Ann'),.3),'fra':(wt('Francis'),.3),'bus':(wt('buscador'),.3),'det':(wt('detector'),.4),'pla':(wt('playa'),.3),'tes':(wt('tesoro'),.4),'mon':(wt('monedas'),.3),'ope':(wt('plata'),.3),
'nad':(wt('Nadie'),.3),'com':(wt('combinación'),.4),'inv':(wt('investigadores'),.3),'car':(wt('Cardiff'),.4),'esc':(wt('escanearon'),.4),'ray':(wt('rayos'),.3),'dim':(wt('dimensiones'),.4),'mec':(wt('mecanismo'),.4),
'cas':(wt('Casaron'),.3),'mue':(wt('muescas'),.4),'let':(wt('letras'),.3),'cod':(wt('código'),.4),'la':(wt('A,',after=33),.3),'ln':(wt('N,',after=34),.3),'lc':(wt('C,',after=35),.3),'le':(wt('E.',after=36),.3),
'cu4':(wt('Cuatro'),.3),'abi':(wt('abrió'),.4),'sig':(wt('siglos'),.4),
'per':(wt('Pero'),.3),'mis':(wt('misterio'),.4),'cur':(wt('curadores'),.4),'sab':(wt('saben'),.3),'due':(wt('dueño'),.4),
'que':(wt('qué',after=47),.3),'pal':(wt('palabra'),.4),'ele':(wt('elegirías'),.4),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#08141f','dur':.5},
 {'type':'morph','a':[60,160,240,150,20],'col':'#d9a441','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
