import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=65.233
T=[0,8.75,11.7,20.1,31.8,45.8,52.6,59.3,DUR]
RAW={
'mil':(wt('mil'),.3),'din':(wt('Dinamarca'),.4),'exp':(wt('explotó'),.9),'inc':(wt('incendió'),.5),'hun':(wt('hundió'),.7),'anc':(wt('anclado'),.4),
'balt':(wt('Báltico'),.5),
'lla':(wt('llamaba'),.2),'gri':(wt('Gribshunden'),.7),'grifo':(wt('Grifo'),.5),'ins':(wt('insignia'),.3),'juan':(wt('Juan'),.5),'cas':(wt('castillo'),.6),'flo':(wt('flotante'),.4),
'hun2':(wt('hundió',n=2),.5),'sue':(wt('Suecia'),.5),'nor':(wt('norte'),.3),'sto':(wt('Stora'),.6),'cons':(wt('conserva'),.4),'mad':(wt('madera'),.5),'arq':(wt('arqueólogos'),.4),
'inv':(wt('investigadores'),.3),'sou':(wt('Southampton'),.5),'sod':(wt('Södertörn'),.5),'est':(wt('Estocolmo'),.5),'hal':(wt('hallaron'),.6),'cota':(wt('cota'),.6),'cobre':(wt('cobre'),.5),'cal':(wt('calidad'),.3),'proa':(wt('proa'),.7),
'sab':(wt('saben'),.4),'qui':(wt('quién'),.5),'equ':(wt('equipo'),.3),'rep':(wt('reparado'),.4),'reu':(wt('reutilizado'),.5),'ana':(wt('análisis'),.4),'vie':(wt('viene'),.4),
'pie':(wt('pieza'),.4),'gue':(wt('guerra'),.5),'edad':(wt('Edad'),.4),'arm':(wt('armas'),.4),'fue':(wt('fuego'),.9),
'res':(wt('rescatado'),.5),'cmt':(wt('Comenta'),.5),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,235,100,100,50],'col':'#ff7a2f','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#050d1a','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#12304f','dur':.5},
 {'type':'ink','x':180,'y':320,'col':'#ffb347','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
