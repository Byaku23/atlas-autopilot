import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=65.733
T=[0,7.9,25.65,34.65,39.65,45.58,53.28,59.38,DUR]
RAW={
'seis':(wt('seis'),.5),'dud':(wt('dudosos'),.4),'cor':(wt('corta'),.3),
'sie':(wt('siete'),.6),'tre':(wt('trece'),.3),'mer':(wt('mercurio'),.7),'env':(wt('envenenamiento'),.4),'tra':(wt('tratamientos'),0),
'enf':(wt('enfermó'),.4),'nue':(wt('nueve'),.6),'acu':(wt('acusaron'),.3),'est':(wt('establecido'),.5),
'marfa':(wt('Marfa'),.4),'sem':(wt('semanas'),.5),'con':(wt('convulsiones'),.8),
'cua':(wt('cuarta'),.3),'qui':(wt('quinta'),.3),'conv':(wt('conventos'),.6),'igl':(wt('Iglesia'),.4),'apr':(wt('aprobaba'),.7),
'nag':(wt('Nagaya'),.4),'ult':(wt('última'),.5),'cuat':(wt('cuatro'),.6),'exi':(wt('exilio'),.7),
'muj':(wt('mujeres'),.3),'dud2':(wt('dudan'),.4),'esp':(wt('esposas'),.7),
'mon':(wt('monstruo'),.6),'ley':(wt('leyenda'),.3),'cmt':(wt('Comenta'),.3),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'morph','a':[120,200,120,170,16],'col':'#e8b84a','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'whip','dur':.4},
 {'type':'dive','x':180,'y':320,'z':9,'dur':.55},
 {'type':'ink','x':180,'y':320,'col':'#e8b84a','dur':.5},
 {'type':'iris','x':180,'y':300,'col':'#1a0508','dur':.5},
 {'type':'morph','a':[110,230,140,140,70],'col':'#7a1f2a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
