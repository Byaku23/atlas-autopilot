import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=74.533333
T=[0,5.55,16.25,25.15,39.05,46.55,52.1,56.7,67.4,DUR]
RAW={
# S0 gancho
'h_lluv':(wt('lluvia'),.4),'h_com':(wt('cometa'),.7),'h_ast':(wt('asteroide'),1.0),'h_emp':(wt('empezó'),.8),
# S1 Géminis y fechas
'g_nom':(wt('Gemínidas'),.5),'g_cons':(wt('constelación'),.4),'g_gem':(wt('Géminis'),.5),'g_act':(wt('activas'),.3),'g_4':(wt('cuatro'),.6),'g_mej':(wt('mejor',after=12),.4),'g_13':(wt('trece'),.6),'g_14':(wt('catorce'),.8),
# S2 ritmo
'r_cielo':(wt('cielo'),.3),'r_120':(wt('ciento'),.6),'r_hora':(wt('hora',after=19.8),.9),'r_real':(wt('real'),.4),'r_menos':(wt('menos',after=22),.5),'r_ano':(wt('mejores',after=23),.6),
# S3 Faetón
'f_nom':(wt('Faetón'),1.0),'f_83':(wt('mil',after=27.9),.5),'f_sol':(wt('Sol',after=30.8),.6),'f_merc':(wt('Mercurio'),.5),'f_cam':(wt('camino'),.3),'f_ras':(wt('rastro'),.6),'f_dic':(wt('diciembre',after=36),.4),'f_tie':(wt('Tierra',after=37),.5),'f_atr':(wt('atraviesa'),.9),
# S4 quema
'q_ped':(wt('pedacitos',after=39),.4),'q_aire':(wt('aire'),.5),'q_35':(wt('treinta'),.7),'q_seg':(wt('segundo'),.5),'q_que':(wt('queman'),1.0),'q_raya':(wt('raya'),.7),'q_luz':(wt('luz',after=45),.5),
# S5 roca o cometa
'x_roca':(wt('roca'),.6),'x_com':(wt('cometa',after=48),.6),'x_astr':(wt('astrónomos'),.3),'x_disc':(wt('discuten'),.8),
# S6 Luna
'm_sue':(wt('suerte'),.6),'m_luna':(wt('Luna',after=53),.4),'m_del':(wt('delgada'),.5),'m_ocu':(wt('ocultará'),.5),'m_tem':(wt('temprano'),.8),
# S7 cómo verlas
'v_tel':(wt('telescopio'),.7),'v_osc':(wt('oscuro'),.5),'v_acu':(wt('acuéstate'),.6),'v_cel':(wt('celular'),.5),'v_20':(wt('veinte',after=62),.5),'v_ojos':(wt('ojos'),.4),'v_mej':(wt('mejor',after=64),.3),'v_dos':(wt('dos',after=65.8),.9),'v_man':(wt('mañana'),.5),
# S8 cierre
'z_gua':(wt('Guarda',after=67),.7),'z_sal':(wt('sales'),.5),'z_dor':(wt('dormir'),.6),'z_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'iris','x':180,'y':290,'col':'#ff9a3d','dur':.5},{'type':'morph','a':[70,418,220,72,14],'col':'#7dffc8','dur':.6},{'type':'whip','dur':.4},
     {'type':'dive','x':180,'y':330,'z':8,'dur':.55},{'type':'slide','dur':.45},{'type':'push','dir':'up','dur':.45},{'type':'zoom','dur':.5},
     {'type':'morph','a':[100,420,160,66,14],'col':'#ffd166','dur':.6}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
