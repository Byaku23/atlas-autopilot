import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.7,200,1500,.3),'gai',.4,-.6); Pn(stamp,'gai',.7); Pn(lambda: boom(1.0,55,.5),'gai',.5); Pn(lambda: ping(1500,.6),'cie',.4); Pn(lambda: chime(1250,1.2),'cat',.4)
P(lambda: hum(3.5,70),0,.3)
# S1
for k in range(8): P(lambda: cntTick(),E['tre']+k*.17,.25)
Pn(lambda: pop(900),'est',.5); Pn(lambda: ding(1760,.6),'bil',.5); Pn(lambda: pop(800),'mit',.5)
# S2
Pn(lambda: drip(),'agu',.4); Pn(stamp,'v26',.6)
for k in range(8): P(tick,E['agu']+.15+k*.18,.25)
Pn(lambda: sparkle(1.4),'v23',.6); Pn(stamp,'v23',.7); Pn(lambda: boom(1.0,60,.5),'v23',.4)
# S3
Pn(lambda: pop(800),'cin',.5); Pn(lambda: boom(1.2,45,.6),'may',.7); Pn(lambda: hum(2.5,55),'may',.35); Pn(stamp,'t37',.6); Pn(lambda: ping(1200,.6),'cer',.5); Pn(lambda: ping(900,.6),'sei',.5)
# S4
Pn(lambda: stinger(50),'dor2',.4); Pn(lambda: drip(),'dev',.4); Pn(lambda: pop(700),'bri',.6); Pn(lambda: clunk(),'bri',.4)
Pn(lambda: riser(.5,300,1400,.3),'del',.4,-.4); Pn(lambda: ping(1300,.7),'tir',.6); Pn(lambda: chime(1250,1.0),'com',.4)
# S5
for k in range(6): P(lambda: pop(700+k*80),E['mil']+.1+k*.12,.3)
Pn(lambda: ding(1500,.6),'cts',.5); Pn(lambda: pop(900),'mil',.6); Pn(lambda: ping(1100,.6),'pla',.5)
for k in range(4): P(lambda: ping(1000+k*150,.5),E['con']+k*.1,.4)
for k in range(8): P(lambda: cntTick(),E['sie']+k*.14,.25)
Pn(lambda: sparkle(1.2),'esp',.5)
# S6
Pn(lambda: riser(.7,200,1500,.3),'mit2',.4,-.5); Pn(impact,'mit2',.8); Pn(lambda: ping(1100,.6),'map',.5)
Pn(lambda: pop(700),'cam',.6); Pn(lambda: clunk(),'cam',.4)
# S7
Pn(lambda: chime(1200,1.2),'tr7',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6,t7=T[1:8]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.3,step=.5); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=900); layer_drone(t2,t3,.38); layer_bass(t2,t3,.25)
layer_pad(t3,t4,.3,lpf=1300); layer_arp(t3,t4,.3,step=.5); layer_drums(t3+2,t4,.22,'light'); bells(t3,t4,.2,seed=9)
layer_pad(t4,t5,.32,lpf=1000); layer_drone(t4,t5,.35); bells(t4,t5,.22,seed=7)
layer_pad(t5,t6,.32,lpf=1500); layer_arp(t5,t6,.32,step=.5); layer_drums(t5,t6,.25,'light'); bells(t5,t6,.2,seed=11)
layer_pad(t6,t7,.35,lpf=1800); layer_arp(t6,t7,.35,step=.5); layer_bass(t6,t7,.28); swell(E['mit2']-1.0,E['mit2'],.3)
layer_pad(t7,DUR,.35,lpf=1500); bells(t7,DUR,.25,seed=15); layer_arp(t7,DUR,.28,step=.5)
duck(E['mit2']-.05,E['mit2']+.4,.4,.4); duck(E['v23']-.05,E['v23']+.4,.4,.4)
save()
