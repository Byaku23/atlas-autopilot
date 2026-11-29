import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
PR=[('Am',45,[57,60,64,69]),('F',41,[53,57,60,65]),('C',36,[48,52,55,60]),('Em',40,[52,55,59,64])]
setMusic(70,PR)
trSfx(TRS,E)
P(lambda: riser(1.6,200,1200,.3),0.0,.3)
# golpes de texto/palabra clave
for k in ['h_18','h_nave','h_lejos','h_grit','h_dia','h_just','l_voy','l_uno','l_mil','d_cruz','d_luz','d_24','d_26','e_img','e_seg','e_luna','e_cua','e_nep','e_20','f_2012','f_prim','f_60','f_radio','f_bomb','g_hoy','g_preg','g_resp','g_dos','i_14','i_dejo','i_solo','i_sigo','i_ing','i_rep','j_gem','j_dos','j_lleg','k_den','k_40','k_pas','k_dos','k_nin','m_vale','m_nun','m_cue','m_sig']:
    Pn(pop,k,.45)
# impactos
for k in ['h_muda','l_77','d_km','e_voy','f_int','g_dias','i_24','j_35','k_ver','m_lle']:
    Pn(lambda: boom(1.4,44,.9),k,.8)
Pn(stamp,'h_muda',.7); Pn(lambda: hiss(1.0),'h_muda',.35)
Pn(lambda: downsweep(1.2),'h_muda',.5)
Pn(lambda: whoosh(1.2),'h_grit',.4); Pn(lambda: ping(880,.6),'h_lleg',.4)
Pn(lambda: whoosh(1.0),'l_voy',.4); Pn(lambda: sparkle(1.0),'l_uno',.4); Pn(lambda: cntTick(),'l_mil',.5)
Pn(lambda: tick(),'d_cruz',.4); Pn(lambda: cntTick(),'d_26',.5); Pn(lambda: sparkle(1.0),'d_hor',.35); Pn(lambda: stamp(),'d_ning',.45)
Pn(lambda: ping(660,.7),'e_luna',.45); Pn(lambda: ping(740,.7),'e_nep',.45); Pn(lambda: riser(3.5,300,1800,.3),'e_nep',.35)
Pn(lambda: sparkle(1.2),'f_int',.4); Pn(lambda: whoosh(1.0),'f_va',.45); Pn(lambda: cntTick(),'f_60',.5); Pn(lambda: click(),'f_bomb',.5)
Pn(lambda: ping(587,.8),'g_preg',.4); Pn(lambda: ping(784,.8),'g_resp',.4)
Pn(lambda: buzz(),'i_dejo',.35); Pn(lambda: beep(),'i_sigo',.35); Pn(lambda: clang(),'i_rep',.35); Pn(lambda: ding(),'i_24',.5)
Pn(lambda: whoosh(1.0),'j_lleg',.4); Pn(lambda: cntTick(),'k_40',.5); Pn(lambda: sparkle(1.0),'k_est',.4)
Pn(notif,'m_cue',.8); Pn(lambda: ping(587,.8),'m_vale',.4); Pn(lambda: ping(740,.8),'m_nun',.4)
t1,t2,t3,t4,t5,t6,t7,t8,t9=T[1:10]
layer_drone(0,t1,.5); layer_pad(0,t1,.34,lpf=1000)
layer_pad(t1,t2,.4,lpf=1300); layer_drone(t1,t2,.4); bells(t1,t2,.18,seed=3)
layer_pad(t2,t3,.4,lpf=1400); layer_arp(t2,t3,.22,step=.5); layer_bass(t2,t3,.2)
layer_pad(t3,t4,.4,lpf=1500); layer_arp(t3,t4,.2,step=.5); bells(t3,t4,.16,seed=6)
layer_pad(t4,t5,.42,lpf=1600); layer_bass(t4,t5,.24); layer_drums(t4+2,t5,.2,'light'); layer_arp(t4,t5,.22,step=.5)
layer_pad(t5,t6,.4,lpf=1200); layer_drone(t5,t6,.4); bells(t5,t6,.16,seed=8)
layer_pad(t6,t7,.38,lpf=900); layer_drone(t6,t7,.5); bells(t6+2,t7,.14,seed=11)
layer_pad(t7,t8,.4,lpf=1500); layer_arp(t7,t8,.22,step=.5)
layer_pad(t8,t9,.42,lpf=1400); layer_drone(t8,t9,.45); bells(t8,t9,.2,seed=14); swell(t9-3,t9,.3)
layer_pad(t9,DUR,.4,lpf=1700); layer_arp(t9,DUR,.26,step=.5); layer_bass(t9,DUR,.22); bells(t9,DUR,.2,seed=17); layer_drums(t9+3,DUR,.2,'pop')
for k in ['h_muda','l_77','d_km','g_dias','k_ver']: duck(E[k],E[k]+1.0,.3,.4)
duck(E['h_muda'],E['h_muda']+1.6,.12,.5)
save()
