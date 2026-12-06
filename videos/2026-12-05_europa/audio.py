import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.7,200,1500,.3),'tre',.4,-.1); Pn(stamp,'tre',.7); Pn(lambda: boom(1.0,55,.5),'tre',.5); Pn(lambda: pop(800),'son',.6); Pn(lambda: ping(1200,.6),'cli',.5); Pn(lambda: pop(900),'nas',.6); Pn(lambda: riser(.8,200,1200,.3),'cer',.3,-.3); Pn(lambda: chime(1250,1.2),'tie',.5)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: pop(800),'oes',.6); Pn(lambda: ping(1100,.6),'oes',.5); Pn(lambda: pop(900),'afr',.6)
for k in range(8): P(lambda: cntTick(),E['t33']+k*.14,.25)
Pn(stamp,'kil',.7); Pn(lambda: pop(750),'alt',.6)
# S2
Pn(lambda: pop(800),'par',.6); Pn(lambda: pop(900),'gra',.6); Pn(lambda: ping(1100,.6),'gra',.5); Pn(stamp,'imp',.7); Pn(lambda: riser(.6,200,1300,.3),'rum',.3,-.4); Pn(lambda: pop(850),'rum',.6); Pn(lambda: ping(1300,.6),'jup',.6); Pn(lambda: boom(1.0,55,.4),'jup',.4); Pn(lambda: clunk(),'com',.5); Pn(lambda: pop(700),'com',.6)
# S3
Pn(lambda: pop(800),'nav',.6); Pn(lambda: pop(900),'gr2',.6); Pn(lambda: ping(1100,.6),'pro',.5)
for k in range(6): P(lambda: cntTick(),E['sei']+k*.1,.25)
Pn(stamp,'kg',.8); Pn(lambda: boom(1.0,55,.5),'kg',.5)
# S4
Pn(lambda: pop(800),'apr',.6); Pn(lambda: pop(750),'cal',.6)
for k in range(9): P(lambda: pop(700+k*50),E['nue']+.05+k*.12,.35)
Pn(stamp,'nue',.6); Pn(lambda: ping(1200,.6),'dat',.6); Pn(lambda: chime(1250,1.0),'dat',.5)
# S5
Pn(lambda: pop(800),'lan',.6); Pn(stamp,'cat',.7); Pn(lambda: pop(900),'v24',.6); Pn(lambda: pop(700),'lle',.6); Pn(stamp,'abr',.7); Pn(lambda: ping(1200,.6),'t30',.6); Pn(lambda: pop(850),'jup2',.6)
# S6
Pn(lambda: pop(800),'mis',.6); Pn(lambda: riser(.5,300,1300,.3),'oce',.3,-.4); Pn(lambda: pop(900),'oce',.6); Pn(lambda: drip(),'oce',.5); Pn(lambda: pop(750),'hie',.6); Pn(lambda: ping(1100,.6),'eur2',.6); Pn(lambda: pop(850),'ing',.6); Pn(stamp,'vid',.8); Pn(lambda: sparkle(1.2),'vid',.5)
# S7
Pn(lambda: chime(1200,1.2),'cre',.5); Pn(notif,'cmt',.8); Pn(lambda: pop(900),'cmt',.6); Pn(lambda: ping(1600,.5),'sig',.4)
t1,t2,t3,t4,t5,t6,t7=T[1:8]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.3,step=.5); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=900); layer_drone(t2,t3,.38); layer_bass(t2,t3,.25)
layer_pad(t3,t4,.3,lpf=1300); layer_arp(t3,t4,.3,step=.5); layer_drums(t3+2,t4,.22,'light'); bells(t3,t4,.2,seed=9)
layer_pad(t4,t5,.32,lpf=1000); layer_drone(t4,t5,.35); bells(t4,t5,.22,seed=7)
layer_pad(t5,t6,.32,lpf=1500); layer_arp(t5,t6,.32,step=.5); layer_drums(t5,t6,.25,'light'); bells(t5,t6,.2,seed=11)
layer_pad(t6,t7,.35,lpf=1800); layer_arp(t6,t7,.35,step=.5); layer_bass(t6,t7,.28); swell(E['vid']-1.0,E['vid'],.3)
layer_pad(t7,DUR,.35,lpf=1500); bells(t7,DUR,.25,seed=15); layer_arp(t7,DUR,.28,step=.5)
duck(E['tre']-.05,E['tre']+.4,.4,.4); duck(E['vid']-.05,E['vid']+.4,.4,.4)
save()
