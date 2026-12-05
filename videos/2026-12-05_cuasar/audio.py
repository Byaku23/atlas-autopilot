import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: boom(1.2,50,.6),'tre',.6); Pn(lambda: riser(.8,200,1600,.3),'tre',.4,-.7); Pn(lambda: sparkle(1.2),'anos',.5); Pn(stamp,'anos',.6)
P(lambda: hum(3.5,70),0,.3)
# S1
P(lambda: wind(3.2),T[1],.25); Pn(lambda: ping(900,.8),'tie',.5); Pn(lambda: drip(),'tie',.4); Pn(lambda: ping(700,.8),'sol',.5); Pn(lambda: drip(),'sol',.4)
# S2
Pn(lambda: impact(),'cua',.8); Pn(lambda: sparkle(1.4),'cua',.5); Pn(lambda: stamp(),'cua',.5)
Pn(lambda: riser(.7,150,900,.3),'agu',.4,-.6); Pn(lambda: boom(1.4,45,.6),'agu',.7); Pn(lambda: hum(2.5,55),'agu',.35)
# S3
Pn(lambda: ping(1500,.7),'euc',.6); Pn(lambda: whoosh(.5),'euc',.4,-.1); Pn(lambda: chime(1250,1.2),'euc',.4)
Pn(stamp,'aon',.8); Pn(lambda: gong(110,3.0),'aon',.5); Pn(lambda: pop(800),'fue',.5)
# S4
Pn(lambda: boom(1.2,50,.5),'tr4',.4,.5); P(lambda: sparkle(1.2),T[4]+.15,.5)
for k in range(6): P(tick,E['sei']-.7+k*.12,.3)
Pn(stamp,'sei',.7); Pn(lambda: bell(660,2.5),'sei',.45)
Pn(lambda: pop(1000),'cin',.6); Pn(lambda: ping(1400,.6),'cin',.5)
# S5
Pn(lambda: stamp(),'rar',.5); Pn(lambda: boom(1.0,60,.5),'rar',.4)
for k in range(10): P(lambda: cntTick(),E['tres']+k*.17,.25)
Pn(lambda: ding(1760,.6),'sols',.5); Pn(lambda: stinger(50),'com',.4); Pn(lambda: ping(1100,.6),'com',.5)
# S6
Pn(lambda: drip(),'des',.4)
for k,d in enumerate([0,.35,.7]): P(lambda: boing(300,.4),E['arr']+d,.35); P(lambda: pop(900+k*150),E['arr']+d,.5)
Pn(lambda: pop(700),'mod',.6); Pn(lambda: clunk(),'mod',.4)
Pn(lambda: shatter(),'mon',.7); Pn(lambda: boom(1.0,60,.5),'mon',.5)
# S7
Pn(lambda: riser(.6,200,1500,.3),'lej',.4,-.4); Pn(lambda: ping(1200,.6),'lej',.4)
Pn(impact,'och',.9); Pn(lambda: brassSting(50,2.0),'och',.45); Pn(lambda: sparkle(1.6),'och',.5)
Pn(lambda: pop(800),'pre',.5); Pn(lambda: stinger(50),'pre',.3)
# S8
Pn(lambda: chime(1200,1.2),'tr8',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6,t7,t8=T[1:9]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900)
layer_pad(t1,t3,.32,lpf=1100); layer_drone(t1,t3,.3); bells(t1,t3,.2,seed=3)
layer_pad(t3,t4,.3,lpf=1400); layer_arp(t3,t4,.3,step=.5); bells(t3,t4,.2,seed=5)
layer_pad(t4,t5,.32,lpf=1200); bells(t4,t5,.22,seed=7); layer_drone(t4,t5,.3)
layer_pad(t5,t6,.32,lpf=900); layer_drone(t5,t6,.38); layer_bass(t5,t6,.25)
layer_pad(t6,t7,.3,lpf=1600); layer_arp(t6,t7,.32,step=.5); layer_drums(t6+3,t7,.25,'light'); bells(t6,t7,.2,seed=11)
layer_pad(t7,t8,.35,lpf=1800); layer_arp(t7,t8,.35,step=.5); layer_drums(t7,t8,.3,'light'); layer_bass(t7,t8,.28); swell(E['och']-1.0,E['och'],.3)
layer_pad(t8,DUR,.35,lpf=1500); bells(t8,DUR,.25,seed=15); layer_arp(t8,DUR,.28,step=.5)
duck(E['och']-.05,E['och']+.4,.4,.4); duck(E['mon']-.05,E['mon']+.5,.4,.4)
save()
