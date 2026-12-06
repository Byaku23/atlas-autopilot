import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=61.2
T=[0,6.3,13.1,21.1,29.2,38.1,45.7,50.7,55.0,DUR]
RAW={
'nor':(wt('norte'),.3),'gua':(wt('Guatemala'),.4),'tum':(wt('tumbas'),.4),'rea':(wt('reales'),.4),'may':(wt('mayas'),.4),'mil':(wt('mil'),.3),'ano':(wt('años'),.4),
'hon':(wt('Honradez'),.4),'ciu':(wt('ciudad'),.4),'tre':(wt('trescientos'),.4),'cua':(wt('cuatrocientos'),.4),
'col':(wt('colgante'),.3),'jad':(wt('jade'),.4),'cha':(wt('Chaak'),.4),'llu':(wt('lluvia'),.4),'cll':(wt('collar'),.3),'con':(wt('conchas'),.4),'trc':(wt('trece'),.3),'vas':(wt('vasijas'),.4),
'cma':(wt('comal'),.4),'pla':(wt('plancha'),.4),'aut':(wt('autoridades'),.4),'ant':(wt('antiguo'),.4),'baj':(wt('bajas'),.4),
'och':(wt('ocho'),.3),'cho':(wt('Chochkitam'),.4),'poz':(wt('pozo'),.3),'nue':(wt('nueve'),.3),'pir':(wt('pirámide'),.4),'cie':(wt('cien'),.3),'per':(wt('personas'),.4),
'doc':(wt('doce'),.3),'cra':(wt('cráneos'),.4),'cdr':(wt('cuadrada'),.4),'teo':(wt('Teotihuacan'),.5),'mex':(wt('México'),.4),
'est':(wt('estudia'),.4),'teo2':(wt('Teotihuacan',after=46),.4),'inf':(wt('influyó'),.4),'dir':(wt('directamente'),.4),'ctc':(wt('contacto'),.4),
'min':(wt('Ministerio'),.4),'gua2':(wt('Guatemala',after=51),.4),'anu':(wt('anunció'),.4),'dic':(wt('diciembre'),.4),
'des':(wt('descubrir'),.4),'com':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#ffb347','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#06140e','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'whip','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#3fbf8a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
