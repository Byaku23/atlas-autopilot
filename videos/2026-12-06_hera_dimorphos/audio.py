import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
PR=[('Dm',38,[50,53,57,62]),('Bb',34,[46,50,53,58]),('F',41,[53,57,60,65]),('C',36,[48,52,55,60])]
setMusic(76,PR)
trSfx(TRS,E)
P(lambda: riser(1.6,200,1400,.3),0.0,.3)
for k in ['h_lluv','h_com','g_nom','g_cons','g_act','g_4','g_mej','g_13','r_cielo','r_120','r_real','f_83','f_sol','f_merc','f_cam','f_dic','f_tie','q_ped','q_aire','q_35','q_raya','x_roca','x_com','x_astr','m_luna','m_del','m_ocu','v_osc','v_cel','v_20','v_ojos','v_mej','v_man','z_sal','z_dor','z_sig']:
    Pn(pop,k,.45)
for k in ['h_ast','h_emp','g_14','r_hora','f_nom','f_atr','q_que','x_disc','v_dos']:
    Pn(lambda: boom(1.4,44,.9),k,.8)
Pn(stamp,'h_com',.6); Pn(lambda: whoosh(1.0),'h_lluv',.4); Pn(lambda: impact(),'h_ast',.6); Pn(stamp,'h_emp',.6)
Pn(lambda: sparkle(1.0),'g_gem',.45); Pn(lambda: chime(),'g_4',.4); Pn(lambda: chime(),'g_14',.4)
Pn(lambda: cntTick(),'r_120',.5); Pn(lambda: swish(),'r_menos',.45); Pn(lambda: tada(),'r_ano',.25)
Pn(lambda: rumble(1.2),'f_nom',.35); Pn(lambda: sparkle(1.2),'f_ras',.45); Pn(lambda: ping(660,.7),'f_tie',.4)
Pn(lambda: whoosh(1.2),'q_ped',.45); Pn(lambda: crackle(1.2),'q_que',.45); Pn(lambda: cntTick(),'q_35',.5); Pn(lambda: swish(),'q_raya',.5)
Pn(lambda: ping(587,.8),'x_roca',.4); Pn(lambda: ping(784,.8),'x_com',.4)
Pn(lambda: sparkle(1.0),'m_sue',.5); Pn(lambda: downsweep(1.2),'m_ocu',.35); Pn(lambda: chime(),'m_tem',.45)
Pn(stamp,'v_tel',.65); Pn(lambda: knock(),'v_acu',.5); Pn(lambda: click(),'v_cel',.55); Pn(lambda: tick(),'v_20',.5); Pn(lambda: gong(),'v_dos',.3)
Pn(notif,'z_gua',.8); Pn(lambda: ping(587,.8),'z_sal',.4); Pn(lambda: ping(740,.8),'z_dor',.4)
t1,t2,t3,t4,t5,t6,t7,t8=T[1:9]
layer_drone(0,t1,.45); layer_pad(0,t1,.38,lpf=1300); layer_arp(0,t1,.18,step=.5)
layer_pad(t1,t2,.4,lpf=1500); layer_arp(t1,t2,.22,step=.5); bells(t1,t2,.18,seed=4)
layer_pad(t2,t3,.4,lpf=1700); layer_bass(t2,t3,.24); layer_arp(t2,t3,.22,step=.5); layer_drums(t2+1,t3,.2,'light')
layer_pad(t3,t4,.4,lpf=1200); layer_drone(t3,t4,.45); bells(t3,t4,.16,seed=7); layer_bass(t3+6,t4,.2)
layer_pad(t4,t5,.42,lpf=1600); layer_bass(t4,t5,.24); layer_drums(t4,t5,.22,'light'); swell(t4,t4+4,.3)
layer_pad(t5,t6,.4,lpf=900); layer_drone(t5,t6,.5)
layer_pad(t6,t7,.4,lpf=1500); bells(t6,t7,.2,seed=9)
layer_pad(t7,t8,.4,lpf=1500); layer_arp(t7,t8,.2,step=.5); layer_bass(t7,t8,.2); bells(t7,t8,.14,seed=12)
layer_pad(t8,DUR,.42,lpf=1800); layer_arp(t8,DUR,.26,step=.5); layer_bass(t8,DUR,.22); bells(t8,DUR,.2,seed=15); layer_drums(t8,DUR,.2,'pop')
for k in ['h_ast','f_nom','q_que','x_disc','v_dos']: duck(E[k],E[k]+1.0,.3,.4)
save()
