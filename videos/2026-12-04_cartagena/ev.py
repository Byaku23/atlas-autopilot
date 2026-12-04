import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=68.867
T=[0,7.57,11.98,19.52,25.72,31.67,39.54,49.27,52.52,60.92,DUR]
RAW={
'a_cas':(wt('Casi'),.4),'a_cra':(wt('cráneos'),.8),'a_anf':(wt('anfiteatro'),.5),'a_est':(wt('estaban'),.4),'a_ant':(wt('antes'),.4),'a_con':(wt('construyera'),1.0),
'b_car':(wt('Cartagena'),.8),'b_esp':(wt('España'),.4),'b_anu':(wt('anunciar'),.5),'b_sem':(wt('semana'),.6),
'c_jun':(wt('junio'),.7),'c_acc':(wt('accidente'),.8),'c_cin':(wt('cinco',after=15),.5),'c_cua':(wt('cuatro',after=16),.5),'c_cap':(wt('capas'),.6),
'd_390':(wt('trescientos'),.8),'d_hum':(wt('humanos'),.5),'d_22':(wt('veintidós'),.8),'d_cab':(wt('caballo'),.5),'d_con':(wt('conteo'),.4),'d_ter':(wt('terminado'),.8),
'e_obs':(wt('observaciones'),.4),'e_hom':(wt('hombres'),.6),'e_20':(wt('veinte',after=29),.5),'e_35':(wt('cinco',after=30),.5),
'f_cua':(wt('Cuándo'),.6),'f_mon':(wt('moneda'),.9),'f_car':(wt('Cartago'),.5),'f_pie':(wt('piezas'),.5),'f_2200':(wt('dos',after=37),.7),
'g_cap':(wt('capital'),.7),'g_pen':(wt('península'),.4),'g_209':(wt('doscientos',after=44),.8),'g_gen':(wt('general'),.4),'g_esc':(wt('Escipión'),.9),'g_tom':(wt('tomó'),1.0),
'h_his':(wt('historiadores'),.4),'h_bru':(wt('brutal'),1.0),
'i_hip':(wt('hipótesis'),.5),'i_ojo':(wt('ojo'),.8),'i_pro':(wt('probada'),1.0),'i_fec':(wt('fechado'),.5),'i_mur':(wt('murieron'),.6),
'j_cre':(wt('crees'),.4),'j_cai':(wt('caídos'),.8),'j_pri':(wt('prisioneros'),.8),'j_com':(wt('Comenta'),.5),'j_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'push','dir':'up','dur':.45},{'type':'dive','x':180,'y':300,'z':9,'dur':.55},{'type':'whip','dur':.4},
     {'type':'iris','x':180,'y':300,'col':'#c8643c','dur':.5},{'type':'push','dir':'left','dur':.45},{'type':'morph','a':[110,200,140,140,70],'col':'#b9872f','dur':.6},
     {'type':'ink','x':180,'y':300,'col':'#2b160f','dur':.55},{'type':'zoom','dur':.45},{'type':'morph','a':[60,420,240,50,12],'col':'#c8643c','dur':.6}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
