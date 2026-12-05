import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=59.1
T=[0,6.6,11.0,22.3,32.55,39.8,48.3,52.2,DUR]
RAW={
'des':(wt('desierto'),.4),'lag':(wt('lago'),.4),'env':(wt('envenenó'),.3),
'uru':(wt('Uruq'),.4),'ara':(wt('Arabia'),.4),
'tre':(wt('trescientos'),.4),'vei':(wt('veintinueve'),.4),'hip':(wt('hipopótamos'),.4),'buf':(wt('búfalos'),.4),'ave':(wt('avestruces'),.4),'cam':(wt('camellos'),.4),
'cin':(wt('cinco'),.4),'pie':(wt('piezas'),.3),'pun':(wt('puntas'),.4),'arb':(wt('árbol'),.4),'aco':(wt('Acokanthera'),.5),
'cui':(wt('Cuidado'),.4),'cie':(wt('ciento'),.4),'max':(wt('máxima'),.5),
'tam':(wt('Tampoco'),.4),'ven':(wt('veneno'),.4),'fun':(wt('funcionaba'),.5),'evi':(wt('evidencia'),.4),'fir':(wt('firme'),.5),
'res':(wt('restos',after=48),.4),'hum':(wt('humanos'),.4),'qui':(wt('quiénes'),.3),
'ate':(wt('atreverías'),.4),'com2':(wt('comentarios'),.4),'sig':(wt('Sígueme'),.3),
}
TRS=[None,
 {'type':'whip','dur':.4},
 {'type':'morph','a':[110,250,140,140,70],'col':'#e9b45f','dur':.55},
 {'type':'push','dir':'left','dur':.45},
 {'type':'dive','x':180,'y':330,'z':9,'dur':.55},
 {'type':'iris','x':180,'y':300,'col':'#1a0d05','dur':.5},
 {'type':'zoom','dur':.4},
 {'type':'morph','a':[60,160,240,150,20],'col':'#2ec4b6','dur':.5}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%-6s %.2f'%(k,E[k]),end=' | ')
