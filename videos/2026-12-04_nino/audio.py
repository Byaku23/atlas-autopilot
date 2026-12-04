import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
PR=[('Em',40,[55,59,64,67]),('C',36,[55,60,64,67]),('G',43,[55,59,62,67]),('D',38,[54,57,62,66])]
setMusic(100,PR)
trSfx(TRS,E)
P(lambda: riser(1.4,180,1100,.3),0.0,.25)
for k in ['h_jam','h_aqui','h_nom','a_org','a_jue','a_reg','b_sig','b_pes','b_peru','b_dic','b_llam','b_jes','c_como','c_vie','c_asia','c_ali','d_pocos','d_cli','e_pac','e_cen','e_nor','f_menos','f_cam','f_sud','f_sur','g_med','g_casi','i_sin','i_cue','i_pais','i_com','i_sig']:
    Pn(pop,k,.45)
for k in ['h_fue','a_int','a_cin','b_nino','d_deb','d_des','e_tres','f_inu','g_marzo']:
    Pn(lambda: boom(1.2,48,.8),k,.65)
for k in ['h_fue','a_int','e_tres','d_des']: Pn(stamp,k,.55)
Pn(lambda: sparkle(1.2),'h_nav',.55); Pn(lambda: bell(),'h_nav',.3); Pn(lambda: tick(),'a_mil',.6); counter(E['a_mil'],E['a_mil']+.9)
Pn(lambda: waves(1.4),'b_mar',.25); Pn(lambda: swish(),'b_pec',.55); Pn(lambda: bubble(),'b_pec',.5); Pn(lambda: chime(),'b_nino',.4)
Pn(lambda: wind(1.6),'c_emp',.22); Pn(lambda: bubble(),'c_sube',.7); Pn(lambda: drip(),'c_fria',.5)
Pn(lambda: downsweep(),'d_deb',.35); Pn(lambda: whoosh(1.2),'d_reg',.55); Pn(lambda: sub(),'d_ame',.6)
counter(E['e_tres'],E['e_tres']+1.0); Pn(lambda: ping(660,.7),'e_gra',.45)
Pn(lambda: ping(740,.7),'f_mas',.45); Pn(lambda: rain(1.4),'f_mas',.18); Pn(lambda: drip(),'f_peru',.6); Pn(lambda: drip(),'f_ecu',.6); Pn(lambda: thunder(),'f_inu',.3)
for k,f in [('g_col',520),('g_pan',590),('g_hon',660),('g_sal',740)]: Pn(lambda f=f: ping(f,.6),k,.55)
Pn(lambda: drip(),'g_agua',.6); Pn(lambda: paper(),'g_casi',.6); Pn(lambda: ding(),'g_marzo',.45); Pn(notif,'i_ya',.6)
t=T
layer_pad(0,t[1],.36,lpf=1400); layer_drone(0,t[1],.3); layer_arp(0,t[1],.22,step=.5); layer_drums(0,t[1],.2,'light')
layer_pad(t[1],t[2],.38,lpf=1300); layer_bass(t[1],t[2],.24); layer_drums(t[1],t[2],.24,'march')
layer_pad(t[2],t[3],.42,lpf=1100); bells(t[2],t[3],.2,seed=3); layer_drone(t[2],t[3],.2)
layer_pad(t[3],t[4],.4,lpf=1500); layer_arp(t[3],t[4],.24,step=.5); layer_bass(t[3],t[4],.2)
layer_pad(t[4],t[5],.4,lpf=900); layer_drone(t[4],t[5],.45); layer_drums(t[4],t[5],.22,'tribal'); swell(t[5]-3,t[5],.3)
layer_pad(t[5],t[6],.4,lpf=1200); layer_drone(t[5],t[6],.35); layer_arp(t[5],t[6],.24,step=.25); layer_bass(t[5],t[6],.25)
layer_pad(t[6],t[7],.38,lpf=1500); layer_bass(t[6],t[7],.24); layer_drums(t[6],t[7],.26,'pop')
layer_pad(t[7],t[8],.4,lpf=1300); bells(t[7],t[8],.18,seed=9); layer_bass(t[7],t[8],.2)
layer_pad(t[8],DUR,.4,lpf=1700); layer_arp(t[8],DUR,.28,step=.5); layer_bass(t[8],DUR,.24); layer_drums(t[8],DUR,.22,'pop')
for k in ['b_nino','d_deb','e_tres']: duck(E[k]-.1,E[k]+.8,.35,.4)
save()
