import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: wind(3.0),'hom',.25,-.2); Pn(lambda: pop(800),'hom',.5); Pn(stamp,'sie',.6)
for k in range(6): P(lambda: cntTick(),E['sie']+k*.14,.25)
Pn(lambda: ping(1100,.6),'cab',.5); Pn(lambda: chime(1250,1.0),'man',.5)
# S1
Pn(lambda: clunk(),'bar',.5); Pn(lambda: pop(800),'bar',.5); Pn(lambda: ping(1300,.6),'onc',.5); Pn(stamp,'cm',.6)
# S2
Pn(stamp,'nov',.7); Pn(lambda: boom(1.0,55,.5),'nov',.4); Pn(lambda: drip(),'tum',.4); Pn(lambda: pop(800),'cem',.5); Pn(lambda: ping(1200,.7),'cer',.6); Pn(lambda: pop(900),'sur',.5)
# S3
Pn(stamp,'ham',.6); Pn(lambda: ping(1000,.7),'dan',.5); Pn(lambda: drip(),'neg',.5)
# S4
Pn(lambda: pop(800),'muj',.5); Pn(lambda: sparkle(1.2),'muj',.4); Pn(lambda: pop(700),'pier',.5); Pn(lambda: ping(1200,.6),'man2',.5)
# S5
for k in range(12): P(tick,E['doc']+k*.2,.22)
Pn(lambda: stinger(50),'ras',.4); Pn(stamp,'ras',.6); Pn(lambda: pop(900),'sen',.6); Pn(lambda: chime(1250,1.2),'sen',.4); Pn(lambda: pop(700),'pie',.5)
# S6
Pn(lambda: stamp(),'tr6',.4,.3); Pn(lambda: pop(800),'rito',.6); Pn(lambda: sparkle(1.0),'sol',.4); Pn(lambda: pop(850),'par',.6); Pn(lambda: pop(900),'dol',.6); Pn(lambda: stinger(50),'dif',.5)
# S7
Pn(impact,'nad',.8); Pn(lambda: boom(1.0,50,.5),'nad',.5); Pn(lambda: pop(800),'mus',.5); Pn(lambda: ping(1100,.6),'cla',.5); Pn(lambda: pop(700),'pien',.6); Pn(lambda: clunk(),'pien',.4)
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
duck(E['nad']-.05,E['nad']+.4,.4,.4); duck(E['ras']-.05,E['ras']+.4,.4,.4)
save()
