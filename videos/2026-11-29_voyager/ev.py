import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=91.733
T=[0,9.85,15.25,27.64,39.81,52.03,56.25,69.41,74.68,83.33,DUR]
RAW={
# S0 gancho
'h_18':(wt('dieciocho'),.5),'h_nave':(wt('nave'),.3),'h_lejos':(wt('lejos'),.9),'h_grit':(wt('gritas'),.5),'h_dia':(wt('día',after=5.5),.8),'h_lleg':(wt('llegar',after=6.2),.4),'h_just':(wt('justo'),.4),'h_muda':(wt('muda'),1.0),
# S1 lanzamiento
'l_voy':(wt('Voyager',after=10),.5),'l_uno':(wt('Uno',after=11),.5),'l_mil':(wt('mil',after=12.5),.4),'l_77':(wt('siete',after=14),1.0),
# S2 día luz
'd_cruz':(wt('cruzar'),.4),'d_luz':(wt('luz',after=16.3),.6),'d_dist':(wt('distancia'),.3),'d_24':(wt('veinticuatro',after=19.5),.6),'d_hor':(wt('horas',after=20.3),.4),'d_26':(wt('veintiséis'),.9),'d_mill':(wt('millones',after=23),.4),'d_km':(wt('kilómetros',after=23.5),1.0),'d_ning':(wt('Ningún'),.5),'d_lej':(wt('lejos',after=26.8),.5),
# S3 escala
'e_img':(wt('imagines'),.3),'e_luz':(wt('luz',after=29.2),.3),'e_seg':(wt('segundo'),.4),'e_luna':(wt('Luna'),.6),'e_cua':(wt('Cuatro'),.4),'e_nep':(wt('Neptuno'),.7),'e_tod':(wt('todavía'),.4),'e_20':(wt('veinte'),.8),'e_voy':(wt('Voyager',after=38.5),1.0),
# S4 2012 / velocidad / radio
'f_2012':(wt('doce',after=40),.8),'f_prim':(wt('primera',after=41),.5),'f_int':(wt('interestelar'),1.0),'f_va':(wt('Va',after=44.4),.3),'f_60':(wt('sesenta'),.8),'f_hora':(wt('hora',after=47),.5),'f_radio':(wt('radio',after=47.8),.4),'f_pot':(wt('potencia'),.5),'f_bomb':(wt('bombilla'),.5),'f_nev':(wt('nevera'),.9),
# S5 dos días
'g_hoy':(wt('Hoy',after=52),.3),'g_preg':(wt('pregunta'),.4),'g_resp':(wt('respuesta',after=54),.4),'g_dos':(wt('dos',after=55.2),.5),'g_dias':(wt('días'),1.0),
# S6 sin datos
'i_14':(wt('catorce'),.5),'i_nov':(wt('noviembre',after=56.5),.3),'i_dejo':(wt('dejó',after=57.5),.9),'i_dat':(wt('datos',after=58),.4),'i_cien':(wt('científicos'),.5),'i_solo':(wt('Solo'),.4),'i_sen':(wt('señal',after=60.3),.4),'i_sigo':(wt('sigo'),.5),'i_aqui':(wt('aquí',after=62),.4),'i_apu':(wt('apuntando'),.4),'i_tie':(wt('Tierra',after=63),.4),'i_ing':(wt('ingenieros'),.4),'i_rep':(wt('repararla'),.6),'i_log':(wt('lograron'),.4),'i_24':(wt('veinticuatro',after=68),1.0),
# S7 gemela
'j_gem':(wt('gemela'),.4),'j_dos':(wt('Dos',after=70.5),.5),'j_lleg':(wt('llegará'),.4),'j_luz':(wt('luz',after=72.3),.5),'j_35':(wt('cinco',after=73.5),1.0),
# S8 40 000 años
'k_den':(wt('dentro',after=74.7),.3),'k_40':(wt('cuarenta',after=75.5),.7),'k_anos':(wt('años',after=76),.4),'k_pas':(wt('pasará'),.4),'k_men':(wt('menos'),.4),'k_dos':(wt('dos',after=78.7),.4),'k_luz':(wt('luz',after=79.3),.5),'k_est':(wt('estrella'),.8),'k_nin':(wt('Ninguno'),.4),'k_nos':(wt('nosotros'),.4),'k_ver':(wt('verlo'),1.0),
# S9 debate
'm_ent':(wt('Entonces'),.3),'m_vale':(wt('vale'),.5),'m_pena':(wt('pena'),.4),'m_env':(wt('enviar',after=84.8),.4),'m_nun':(wt('nunca'),.6),'m_lle':(wt('llegar',after=86.4),.9),'m_cue':(wt('Cuéntame'),.5),'m_com':(wt('comentarios'),.7),'m_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'iris','x':180,'y':300,'col':'#ffd166','dur':.5},{'type':'morph','a':[96,420,168,52,10],'col':'#ffd166','dur':.6},{'type':'push','dir':'left','dur':.45},
     {'type':'dive','x':316,'y':330,'z':9,'dur':.55},{'type':'whip','dur':.4},{'type':'glitch','dur':.4},{'type':'slide','dur':.45},{'type':'zoom','dur':.5},
     {'type':'morph','a':[60,424,240,56,10],'col':'#ffd166','dur':.6}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
