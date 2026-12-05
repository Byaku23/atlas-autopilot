import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.033
T=[0,5.2,17.8,35.0,42.5,49.0,54.0,DUR]
RAW={
'ded':(wt('dedos'),.3),'hin':(wt('hinche'),.5),'ner':(wt('nervioso'),.6),
'cor':(wt('cortas'),.5),'arr':(wt('arrugarse'),.5),'tre':(wt('treinta'),.4),
'vas':(wt('vasos'),.4),'con':(wt('contraigan'),.6),'enc':(wt('encoge'),.4),'pli':(wt('pliega'),.5),
'pre':(wt('pregunta'),.5),'teo':(wt('teoría'),.3),'ran':(wt('ranuras'),.5),'neu':(wt('neumático'),.4),'sac':(wt('sacan'),.4),'aga':(wt('agarren'),.4),'est':(wt('estudio'),.3),'pat':(wt('patrón'),.3),'can':(wt('canales'),.5),
'prob':(wt('problema'),.6),'otro':(wt('Otro'),.3),'des':(wt('destreza'),.4),'ven':(wt('ventaja',after=40),.7),
'alg':(wt('algunos'),.3),'mec':(wt('mecánico'),.4),'vas2':(wt('vasos',n=2),.3),'pro':(wt('propósito'),.7),
'dis':(wt('discute'),.6),'evo':(wt('evolutiva'),.5),'acc':(wt('accidente'),.7),
'pie':(wt('piensas'),.4),'cmt':(wt('comentarios'),.5),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[130,230,100,100,50],'col':'#4fc3f7','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'whip','dur':.4},
 {'type':'iris','x':180,'y':300,'col':'#04182a','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#0b3a52','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
