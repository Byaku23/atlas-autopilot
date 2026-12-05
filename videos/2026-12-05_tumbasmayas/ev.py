import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=68.267
T=[0,11.55,15.45,22.8,30.45,38.4,47.85,53.75,60.62,DUR]
RAW={
'a_est':(wt('estudiante'),.4),'a_cue':(wt('cuerda'),.6),'a_hue':(wt('hueco'),.3),'a_aba':(wt('Abajo'),.8),'a_tum':(wt('tumba'),.9),'a_int':(wt('intacta'),.8),'a_mil':(wt('mil'),.5),
'b_gua':(wt('Guatemala'),.8),'b_anu':(wt('anunció'),.5),'b_sem':(wt('semana'),.4),
'c_saq':(wt('saqueadores'),.7),'c_nun':(wt('nunca'),.8),'c_dos':(wt('dos',after=19),.9),'c_hon':(wt('Honradez'),.6),
'd_col':(wt('colgante'),.6),'d_cha':(wt('Chaac'),.7),'d_llu':(wt('lluvia'),.4),'d_con':(wt('conchas'),.5),'d_tre':(wt('trece'),.8),
'e_cot':(wt('cotidiano'),.4),'e_com':(wt('comal'),1.0),'e_tor':(wt('tortillas'),.6),'e_ant':(wt('antiguo'),.8),'e_may':(wt('mayas',after=36),.4),
'f_imp':(wt('importa'),.5),'f_teo':(wt('Teotihuacán'),.9),'f_mex':(wt('México'),.5),'f_qui':(wt('Quizá'),.4),'f_pro':(wt('probado'),1.0),
'g_och':(wt('ocho'),.6),'g_pir':(wt('pirámide'),.7),'g_poz':(wt('pozo'),.8),'g_cie':(wt('cien'),.6),
'h_exp':(wt('expertos'),.4),'h_teo':(wt('Teotihuacán',after=55),.5),'h_cnq':(wt('conquistó'),.9),'h_cop':(wt('copiaron'),.7),
'i_abr':(wt('abrirías'),.6),'i_paz':(wt('paz'),.7),'i_com':(wt('Comenta'),.5),'i_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'dive','x':180,'y':420,'z':9,'dur':.6},{'type':'push','dir':'up','dur':.45},{'type':'morph','a':[55,395,110,90,16],'col':'#2fbf8f','dur':.6},
     {'type':'whip','dur':.4},{'type':'iris','x':180,'y':300,'col':'#ffb84d','dur':.5},{'type':'push','dir':'left','dur':.45},
     {'type':'ink','x':180,'y':300,'col':'#06231c','dur':.55},{'type':'morph','a':[60,250,240,150,18],'col':'#13705a','dur':.6}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
