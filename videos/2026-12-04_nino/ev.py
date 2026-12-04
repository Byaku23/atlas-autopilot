import sys; sys.path.insert(0,'../../eng')
from words import *
DUR=73.8333
T=[0,5.46,15.11,26.86,35.86,43.87,50.13,59.44,67.77,DUR]
RAW={
'h_fue':(wt('fuerte'),.9),'h_jam':(wt('registrado'),.6),'h_aqui':(wt('aquí'),.5),'h_nom':(wt('nombre'),.4),'h_nav':(wt('Navidad'),.7),
'a_org':(wt('Organización'),.4),'a_jue':(wt('jueves'),.5),'a_int':(wt('intenso'),.8),'a_reg':(wt('registros'),.4),'a_mil':(wt('mil'),.5),'a_cin':(wt('cincuenta'),1.0),
'b_sig':(wt('siglo'),.4),'b_pes':(wt('pescadores'),.5),'b_peru':(wt('Perú'),.4),'b_dic':(wt('diciembre'),.5),'b_mar':(wt('calentaba'),.6),'b_pec':(wt('peces'),.4),'b_llam':(wt('llamaron'),.4),'b_nino':(wt('Niño',after=24),.9),'b_jes':(wt('Jesús'),.5),
'c_como':(wt('funciona'),.4),'c_vie':(wt('vientos'),.5),'c_emp':(wt('empujan'),.4),'c_asia':(wt('Asia'),.5),'c_sube':(wt('sube'),.6),'c_fria':(wt('fría'),.4),'c_ali':(wt('alimento'),.4),
'd_pocos':(wt('pocos'),.4),'d_deb':(wt('debilitan'),.9),'d_reg':(wt('regresa'),.7),'d_ame':(wt('América'),.8),'d_cli':(wt('clima'),.4),'d_des':(wt('desordena'),1.0),
'e_pac':(wt('Pacífico'),.4),'e_cen':(wt('central'),.4),'e_tres':(wt('tres'),1.0),'e_gra':(wt('grados'),.5),'e_nor':(wt('normal',after=49),.4),
'f_menos':(wt('menos',after=50),.5),'f_cam':(wt('Centroamérica'),.4),'f_sud':(wt('Sudamérica'),.4),'f_mas':(wt('Más',after=54),.5),'f_sur':(wt('sureste'),.4),'f_peru':(wt('Perú',after=56),.5),'f_ecu':(wt('Ecuador'),.4),'f_inu':(wt('inundaciones'),.9),
'g_col':(wt('Colombia'),.6),'g_pan':(wt('Panamá'),.6),'g_hon':(wt('Honduras'),.6),'g_sal':(wt('Salvador'),.6),'g_med':(wt('medidas'),.4),'g_agua':(wt('agua',after=63),.4),'g_casi':(wt('casi'),.4),'g_marzo':(wt('marzo'),.9),
'i_ya':(wt('Ya',after=67),.3),'i_sin':(wt('sintiendo'),.5),'i_cue':(wt('Cuéntame'),.5),'i_pais':(wt('país'),.5),'i_com':(wt('comentarios'),.7),'i_sig':(wt('Sígueme'),.5),
}
TRS=[None,{'type':'dive','x':180,'y':330,'z':9,'dur':.55},{'type':'iris','x':180,'y':320,'col':'#0b3350','dur':.5},
     {'type':'morph','a':[60,398,240,50,14],'col':'#0b2a44','dur':.6},{'type':'whip','dur':.4},{'type':'zoom','dur':.45},
     {'type':'push','dir':'left','dur':.45},{'type':'push','dir':'up','dur':.45},{'type':'morph','a':[88,224,184,184,16],'col':'#241238','dur':.45}]
if __name__=='__main__':
    E,T2=build(T,RAW,TRS,DUR)
    for k in sorted(E,key=lambda k:E[k]): print('%s %.2f'%(k,E[k]),end=' | ')
