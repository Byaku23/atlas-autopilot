import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.6,200,1300,.3),'tre',.4,-.5); Pn(lambda: pop(800),'tre',.5)
for k in range(6): P(lambda: cntTick(),E['tre']+k*.18,.25)
Pn(lambda: ping(1200,.6),'roj',.5); Pn(stamp,'mir',.7); Pn(lambda: boom(1.0,55,.5),'mir',.4); Pn(lambda: chime(1250,1.0),'bal',.5)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(stamp,'y23',.7); Pn(lambda: riser(.6,200,1500,.3),'lla',.4,-.4); Pn(impact,'lla',.9); Pn(lambda: sparkle(1.4),'lla',.5); Pn(lambda: pop(800),'rec',.6)
# S2
Pn(lambda: pop(800),'alm',.5); Pn(stamp,'v25',.6); Pn(lambda: ping(1100,.6),'buc',.5); Pn(lambda: riser(.8,200,1200,.3),'exp',.3,-.2); Pn(lambda: ding(1500,.6),'sat',.6)
# S3
Pn(lambda: pop(800),'cam',.5); Pn(lambda: hum(2.5,60),'cam',.3); Pn(lambda: ping(1100,.6),'vie',.5)
# S4
Pn(lambda: pop(800),'esp',.5); Pn(lambda: pop(900),'car',.6); Pn(lambda: pop(950),'oxi',.6); Pn(lambda: pop(1000),'nit',.6)
# S5
Pn(lambda: pop(800),'ele',.5); Pn(lambda: ping(1100,.6),'pla',.5); Pn(lambda: chime(1250,1.0),'nos',.5); Pn(lambda: pop(700),'sem',.6); Pn(lambda: clunk(),'sem',.4); Pn(lambda: chime(1250,1.0),'cos',.55)
# S6
Pn(lambda: chime(1200,1.2),'tr6',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6=T[1:7]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.28,step=.5); layer_drums(t1+1,t2,.2,'light')
layer_pad(t2,t3,.32,lpf=1300); layer_arp(t2,t3,.3,step=.5); bells(t2,t3,.2,seed=5)
layer_pad(t3,t4,.32,lpf=1000); layer_drone(t3,t4,.36); layer_bass(t3,t4,.25)
layer_pad(t4,t5,.32,lpf=1500); layer_arp(t4,t5,.3,step=.5); bells(t4,t5,.2,seed=7)
layer_pad(t5,t6,.35,lpf=1800); layer_arp(t5,t6,.35,step=.5); layer_bass(t5,t6,.28); layer_drums(t5,t6,.25,'light')
layer_pad(t6,DUR,.35,lpf=1500); bells(t6,DUR,.25,seed=15); layer_arp(t6,DUR,.28,step=.5)
duck(E['lla']-.05,E['lla']+.4,.4,.4); duck(E['mir']-.05,E['mir']+.4,.4,.4)
save()
