import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.6,200,1400,.3),'gal',.4,-.4); Pn(lambda: pop(800),'gal',.5); Pn(stamp,'tin',.8); Pn(lambda: gong(110,2.5),'tin',.45)
for k in range(8): P(lambda: cntTick(),E['dos']+k*.13,.25)
# S1
Pn(lambda: ping(1100,.7),'cen',.5); Pn(lambda: pop(900),'cen',.5); Pn(stamp,'s650',.6); Pn(lambda: ding(1500,.6),'cri',.5)
# S2
Pn(lambda: stamp(),'buc',.6); Pn(lambda: hum(2.5,60),'poc',.3); Pn(lambda: drip(),'oxi',.4); Pn(lambda: pop(800),'cab',.5); Pn(lambda: clunk(),'tap',.6); Pn(lambda: ping(1300,.6),'tap',.4)
# S3
for k in range(13): P(tick,E['vei']+k*.18,.25)
Pn(stamp,'vei',.6); Pn(lambda: pop(800),'ord',.5); Pn(lambda: ping(1200,.6),'cua',.5); Pn(lambda: sparkle(1.2),'esc',.5)
# S4
Pn(lambda: stinger(50),'err',.5); Pn(stamp,'err',.6); Pn(lambda: pop(700),'rep',.6); Pn(lambda: clunk(),'rep',.4); Pn(lambda: ding(1500,.6),'deb',.6); Pn(lambda: sparkle(1.0),'deb',.4)
# S5
Pn(lambda: pop(800),'gri',.5); Pn(lambda: ping(1200,.6),'pro',.5)
for k in range(8): P(lambda: cntTick(),E['diez']+k*.12,.25)
Pn(impact,'cor',.8); Pn(lambda: boom(1.0,55,.5),'cor',.5)
# S6
Pn(lambda: stinger(50),'par',.4); Pn(lambda: pop(800),'v2',.5); Pn(lambda: ping(1100,.6),'apr',.5); Pn(lambda: pop(700),'mus',.6); Pn(lambda: clunk(),'mus',.4)
# S7
Pn(lambda: chime(1200,1.2),'tr7',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6,t7=T[1:8]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.28,step=.5); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=1000); layer_drone(t2,t3,.32); layer_bass(t2,t3,.25); bells(t2,t3,.2,seed=7)
layer_pad(t3,t4,.32,lpf=1500); layer_arp(t3,t4,.3,step=.5); layer_drums(t3+2,t4,.22,'light'); bells(t3,t4,.2,seed=9)
layer_pad(t4,t5,.32,lpf=900); layer_drone(t4,t5,.38); layer_bass(t4,t5,.25)
layer_pad(t5,t6,.32,lpf=1300); layer_arp(t5,t6,.3,step=.5); layer_drums(t5,t6,.22,'light'); bells(t5,t6,.2,seed=11)
layer_pad(t6,t7,.35,lpf=1200); layer_drone(t6,t7,.35); bells(t6,t7,.22,seed=13)
layer_pad(t7,DUR,.35,lpf=1500); bells(t7,DUR,.25,seed=15); layer_arp(t7,DUR,.28,step=.5)
duck(E['tin']-.05,E['tin']+.4,.4,.4); duck(E['cor']-.05,E['cor']+.4,.4,.4)
save()
