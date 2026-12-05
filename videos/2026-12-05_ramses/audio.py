import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: wind(3.0),'ald',.25,-.3); Pn(lambda: pop(800),'ald',.5); Pn(stamp,'blo',.6); Pn(lambda: clunk(),'blo',.4); Pn(lambda: ping(1200,.6),'ins',.5)
# S1
Pn(lambda: ping(1100,.7),'gha',.6); Pn(lambda: pop(900),'gha',.5); Pn(stamp,'del',.6); Pn(lambda: drip(),'nil',.4)
# S2
Pn(lambda: pop(800),'arq',.5)
for k in range(5): P(lambda: tick(),E['exc']+k*.22,.3)
Pn(lambda: riser(.7,150,900,.3),'dos',.4,-.5); Pn(impact,'dos',.9); Pn(lambda: boom(1.2,45,.6),'dos',.6); Pn(lambda: chime(1250,1.2),'col',.5)
# S3
Pn(lambda: pop(800),'cab',.5); Pn(lambda: ping(1100,.6),'met',.5); Pn(lambda: pop(900),'otra',.5); Pn(lambda: ping(1300,.6),'dos2',.5)
# S4
Pn(lambda: stamp(),'dob',.7); Pn(lambda: sparkle(1.2),'dob',.5); Pn(lambda: clunk(),'pil',.5); Pn(lambda: ping(1200,.6),'ins2',.5); Pn(lambda: chime(1250,1.0),'tit',.5)
# S5
Pn(lambda: pop(800),'seg',.5); Pn(lambda: drip(),'pie',.5); Pn(lambda: drip(),'bas',.4); Pn(lambda: pop(700),'toc',.5); Pn(lambda: stinger(50),'con',.5); Pn(impact,'con',.8)
# S6
Pn(stamp,'ram2',.6); Pn(lambda: ping(1100,.7),'set',.6); Pn(lambda: ping(1300,.7),'tre',.6); Pn(lambda: ding(1500,.6),'cri',.5)
# S7
Pn(lambda: pop(800),'aut',.5); Pn(lambda: ping(1100,.6),'inv',.5); Pn(lambda: pop(700),'hab',.6); Pn(lambda: clunk(),'hab',.4)
# S8
Pn(lambda: chime(1200,1.2),'tr8',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6,t7,t8=T[1:9]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1000); layer_drone(t1,t2,.3); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=1300); layer_arp(t2,t3,.28,step=.5); bells(t2,t3,.2,seed=7)
layer_pad(t3,t4,.32,lpf=1200); layer_arp(t3,t4,.28,step=.5); layer_drums(t3+2,t4,.2,'light')
layer_pad(t4,t5,.32,lpf=1000); layer_drone(t4,t5,.36); bells(t4,t5,.22,seed=9)
layer_pad(t5,t6,.32,lpf=1400); layer_arp(t5,t6,.3,step=.5); layer_bass(t5,t6,.25)
layer_pad(t6,t7,.35,lpf=1100); layer_drone(t6,t7,.38); layer_bass(t6,t7,.28); bells(t6,t7,.22,seed=11)
layer_pad(t7,t8,.32,lpf=900); layer_drone(t7,t8,.4); bells(t7,t8,.22,seed=13)
layer_pad(t8,DUR,.35,lpf=1500); bells(t8,DUR,.25,seed=15); layer_arp(t8,DUR,.28,step=.5)
duck(E['dos']-.05,E['dos']+.4,.4,.4); duck(E['con']-.05,E['con']+.4,.4,.4)
save()
