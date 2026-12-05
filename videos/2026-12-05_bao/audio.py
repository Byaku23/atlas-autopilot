import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.7,200,1500,.3),'dm',.4,-.6); Pn(stamp,'dm',.6); Pn(lambda: ping(1200,.6),'peq',.4); Pn(lambda: impact(),'cho',.9); Pn(lambda: boom(1.2,50,.6),'cho',.6)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: wind(3.0),'esp',.25,-.2); Pn(lambda: ping(900,.7),'cor',.4); Pn(stamp,'sie',.6)
for k in range(8): P(lambda: cntTick(),E['sie']+k*.15,.25)
# S2
Pn(lambda: riser(.6,200,1500,.3),'est',.4,-.5); Pn(impact,'est',.9); Pn(lambda: shatter(),'est',.4); Pn(lambda: pop(1000),'neo',.5); Pn(lambda: ping(1400,.7),'neo',.5); Pn(stamp,'rar',.6); Pn(lambda: stinger(50),'rar',.4)
# S3
Pn(lambda: drip(),'pol',.4); Pn(lambda: pop(800),'dic',.5); Pn(lambda: ding(1500,.6),'dic',.4); Pn(stamp,'web',.7); Pn(lambda: chime(1250,1.2),'web',.5); Pn(lambda: sparkle(1.4),'web',.5)
# S4
Pn(stamp,'bao',.8); Pn(lambda: gong(110,3.0),'bao',.5); Pn(lambda: pop(800),'bom',.5); Pn(lambda: boom(1.0,50,.6),'bom',.5); Pn(lambda: stinger(50),'viv',.4)
# S5
Pn(lambda: stinger(50),'que',.3); Pn(lambda: pop(900),'fun',.6); Pn(lambda: riser(.6,200,1200,.3),'fun',.4); Pn(lambda: boom(1.0,60,.5),'fun',.5,.7); Pn(lambda: sparkle(1.2),'sol',.5)
Pn(lambda: pop(700),'sie2',.6); Pn(lambda: clunk(),'sie2',.4)
# S6
Pn(lambda: chime(1200,1.2),'tr6',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6=T[1:7]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1100); layer_drone(t1,t2,.3); layer_arp(t1,t2,.28,step=.5)
layer_pad(t2,t3,.3,lpf=1500); layer_bass(t2,t3,.28); layer_drums(t2+2,t3,.22,'light'); bells(t2,t3,.2,seed=5)
layer_pad(t3,t4,.32,lpf=1200); layer_arp(t3,t4,.3,step=.5); bells(t3,t4,.22,seed=7)
layer_pad(t4,t5,.35,lpf=1600); layer_bass(t4,t5,.3); layer_drums(t4,t5,.28,'light'); layer_arp(t4,t5,.32,step=.5); swell(E['bao']-1.0,E['bao'],.3)
layer_pad(t5,t6,.32,lpf=1300); layer_drone(t5,t6,.35); bells(t5,t6,.22,seed=11)
layer_pad(t6,DUR,.35,lpf=1500); bells(t6,DUR,.25,seed=15); layer_arp(t6,DUR,.28,step=.5)
duck(E['est']-.05,E['est']+.4,.4,.4); duck(E['bao']-.05,E['bao']+.4,.4,.4)
save()
