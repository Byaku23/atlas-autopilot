import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=58.167
T=[0,6.8,13.3,17.1,22.1,31.2,39.1,46.1,51.9,DUR]
RAW={
'nz':(wt('Zelanda'),.5),'ins':(wt('insecto'),.4),'pes':(wt('pesado'),.4),'gru':(wt('grupo'),.4),'mun':(wt('mundo'),.4),'wet':(wt('wētāpunga'),.5),
'col':(wt('colonos'),.4),'rat':(wt('ratas'),.4),'dep':(wt('depredadores'),.4),'des':(wt('desaparecieron'),.4),
'pob':(wt('población'),.5),'lit':(wt('Little'),.4),'bar':(wt('Barrier'),.4),
'cri':(wt('criaron'),.4),'cau':(wt('cautiverio'),.5),'cdr':(wt('criadero'),.4),'zoo':(wt('zoológico'),.4),'auc':(wt('Auckland'),.4),
'q15':(wt('quince'),.4),'sol':(wt('soltaron'),.4),'once':(wt('once'),.4),'diez':(wt('diez'),.4),'ocho':(wt('ocho'),.4),'dos':(wt('dos',after=29),.4),'san':(wt('santuarios'),.4),
'pri':(wt('primeras'),.4),'d10':(wt('diez',after=33),.4),'o11':(wt('once',after=34),.4),'cua':(wt('cuatro'),.4),'gen':(wt('generaciones'),.4),'dosi':(wt('dos',after=38),.4),
'est':(wt('estado'),.4),'peli':(wt('peligro'),.4),'c04':(wt('cuatro',after=41.9),.4),'aum':(wt('aumento'),.5),'v22':(wt('veintidós'),.5),
'cie':(wt('científico'),.4),'inv':(wt('invertebrados'),.4),'sal':(wt('salvarse'),.5),'sal2':(wt('Salvarías'),.4),'gig':(wt('gigante'),.4),
'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#f2a93b','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#07140c','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'push','dir':'right','dur':.45},
 {'type':'morph','a':[60,160,240,150,20],'col':'#7fd16a','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
