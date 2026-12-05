import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: wind(3.0),'nz',.25,-.3); Pn(lambda: pop(800),'nz',.5); Pn(lambda: ping(1100,.6),'ins',.5); Pn(lambda: riser(.6,200,1300,.3),'wet',.4,-.5); Pn(stamp,'wet',.8); Pn(lambda: boom(1.0,55,.5),'wet',.5)
# S1
Pn(lambda: pop(800),'col',.5); Pn(lambda: stinger(50),'rat',.5); Pn(lambda: pop(700),'rat',.5); Pn(stamp,'dep',.6); Pn(lambda: shatter(),'des',.6); Pn(lambda: boom(1.0,50,.5),'des',.5)
# S2
Pn(lambda: ping(1100,.7),'pob',.6); Pn(stamp,'pob',.7); Pn(lambda: pop(900),'lit',.5)
# S3
Pn(lambda: pop(800),'cri',.5); Pn(lambda: clunk(),'cdr',.5); Pn(lambda: pop(900),'cdr',.5); Pn(lambda: pop(850),'zoo',.5); Pn(lambda: ping(1300,.6),'auc',.5)
# S4
Pn(lambda: pop(800),'q15',.5)
for k in range(8): P(lambda: cntTick(),E['sol']+k*.17,.25)
Pn(lambda: ping(1300,.6),'diez',.5)
for k in range(8): P(lambda: pop(700+k*40),E['ocho']+k*.14,.3)
Pn(lambda: stamp(),'dos',.6)
# S5
Pn(lambda: pop(800),'pri',.5); Pn(stamp,'d10',.6); Pn(stamp,'o11',.6)
for k in range(4): P(lambda: ping(1000+k*150,.5),E['cua']+k*.18,.4)
Pn(lambda: chime(1250,1.2),'gen',.5); Pn(lambda: pop(800),'dosi',.5)
# S6
Pn(lambda: pop(800),'est',.5); Pn(lambda: stinger(50),'peli',.5); Pn(lambda: pop(700),'peli',.5); Pn(lambda: riser(.5,300,1300,.3),'aum',.4,-.4); Pn(impact,'aum',.8); Pn(lambda: sparkle(1.2),'aum',.5)
# S7
Pn(lambda: pop(800),'cie',.5); Pn(lambda: ping(1100,.6),'inv',.5); Pn(lambda: pop(700),'sal',.6); Pn(lambda: clunk(),'sal',.4); Pn(lambda: chime(1250,1.2),'sal',.4)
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
duck(E['wet']-.05,E['wet']+.4,.4,.4); duck(E['aum']-.05,E['aum']+.4,.4,.4)
save()
