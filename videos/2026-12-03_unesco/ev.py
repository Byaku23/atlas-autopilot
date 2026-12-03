import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=75.2
T=[0,5.33,11.48,19.17,21.64,29.87,34.20,41.90,46.57,52.70,58.23,67.10,DUR]
RAW={
'a_alf':(wt('alfombra'),.4),'a_flo':(wt('flores'),.4),'a_pis':(wt('pisen'),1.0),'a_ya':(wt('ya'),.3),'a_pat':(wt('Patrimonio'),.9),'a_hum':(wt('Humanidad'),.4),
'b_une':(wt('UNESCO'),.6),'b_sem':(wt('semana'),.4),'b_chi':(wt('China'),.8),'b_pir':(wt('pirámides'),.8),'b_cat':(wt('catedrales'),.8),
'c_inm':(wt('inmaterial'),.8),'c_toc':(wt('tocar'),.6),'c_viv':(wt('vive'),.4),'c_gen':(wt('gente'),.5),'c_fie':(wt('Fiestas'),.4),'c_ofi':(wt('oficios'),.4),'c_mus':(wt('música',after=17),.4),'c_rec':(wt('recetas'),.5),
'd_mex':(wt('México'),.6),'d_tres':(wt('tres'),.5),'d_pue':(wt('pueblos'),.7),
'e_hua':(wt('Huamantla'),.6),'e_tap':(wt('tapetes'),.4),'e_sola':(wt('sola'),.4),'e_noc':(wt('noche',after=24),.5),'e_nad':(wt('nadie'),.5),'e_due':(wt('duerme'),.8),'e_paso':(wt('paso'),.3),'e_pro':(wt('procesión'),.5),'e_des':(wt('deshacen'),1.0),
'f_esp':(wt('España'),.6),'f_alf':(wt('alfombras',after=31),.5),'f_jota':(wt('jota'),1.0),
'g_col':(wt('Colombia'),.7),'g_pes':(wt('pesca'),.4),'g_mag':(wt('Magdalena'),.6),'g_tej':(wt('tejer'),.4),'g_red':(wt('redes'),.5),'g_cua':(wt('cuándo'),.4),'g_pec':(wt('peces'),.9),
'h_gua':(wt('Guatemala'),.7),'h_rec':(wt('recados'),.5),'h_may':(wt('mayas'),.4),'h_sal':(wt('salsas'),.5),'h_mad':(wt('madres'),.4),'h_hij':(wt('hijas'),.8),
'i_bra':(wt('Brasil'),.7),'i_mar':(wt('maracatú'),1.0),'i_per':(wt('Pernambuco'),.5),'i_mus':(wt('música',after=49),.5),'i_dan':(wt('danza'),.5),'i_afr':(wt('africanas'),.5),'i_ind':(wt('indígenas'),.6),
'j_con':(wt('concurso'),.5),'j_bel':(wt('belleza'),.9),'j_idea':(wt('idea'),.4),'j_tra':(wt('tradiciones'),.5),'j_des':(wt('desaparezcan'),.8),
'k_esp':(wt('España',after=58),.5),'k_mar':(wt('Marruecos'),.4),'k_art':(wt('artesanía'),.4),'k_par':(wt('esparto'),.7),'k_urg':(wt('urgencia'),1.0),'k_menos':(wt('menos'),.5),'k_man':(wt('manos'),.4),'k_hac':(wt('hacerla'),.5),
'm_aho':(wt('Ahora'),.4),'m_tra':(wt('tradición'),.6),'m_pais':(wt('país'),.5),'m_mer':(wt('merece'),.4),'m_lis':(wt('lista',after=70),.7),'m_cue':(wt('Escríbela'),.6),'m_com':(wt('comentarios'),.6),'m_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'iris','x':180,'y':320,'col':'#ffb703','dur':.5},{'type':'push','dir':'left','dur':.45},{'type':'whip','dur':.4},
     {'type':'dive','x':180,'y':300,'z':9,'dur':.55},{'type':'spin','dur':.5},{'type':'push','dir':'up','dur':.45},{'type':'morph','a':[64,380,176,34,16],'col':'#8a5a2b','dur':.6},
     {'type':'slide','dur':.45},{'type':'ink','x':180,'y':300,'col':'#2a0f33','dur':.55},{'type':'zoom','dur':.5},{'type':'morph','a':[62,440,236,44,10],'col':'#ef476f','dur':.6}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
