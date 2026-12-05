import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.7,200,1500,.3),'abr',.4,-.1); Pn(stamp,'abr',.7); Pn(lambda: boom(1.0,55,.5),'abr',.5); Pn(lambda: pop(800),'cua',.5); Pn(lambda: chime(1250,1.2),'lun',.4)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: pop(900),'wis',.5); Pn(lambda: pop(950),'glo',.5); Pn(lambda: pop(1000),'koc',.5); Pn(lambda: pop(1050),'han',.5); Pn(lambda: ping(1200,.6),'ori',.5); Pn(stamp,'int',.6); Pn(lambda: boom(1.0,60,.4),'int',.4)
# S2
Pn(lambda: pop(800),'des',.5); Pn(stamp,'uno',.6); Pn(lambda: riser(.6,200,1200,.3),'uno',.3,-.5); Pn(lambda: pop(900),'reg',.5); Pn(stamp,'die',.6)
# S3
for k in range(10): P(lambda: cntTick(),E['dsc']+k*.3,.25)
Pn(lambda: ding(1760,.6),'mi3',.5); Pn(stamp,'kil',.6); Pn(impact,'may',.7); Pn(lambda: chime(1250,1.2),'hum',.4)
# S4
Pn(lambda: pop(800),'sei',.6); Pn(lambda: riser(.6,200,1300,.3),'sol',.4,-.5); Pn(lambda: pop(700),'sol',.6); Pn(lambda: stinger(50),'c4',.4)
for k in range(6): P(lambda: cntTick(),E['c4']+k*.2,.25)
Pn(lambda: ding(1500,.6),'mi4',.5); Pn(stamp,'kil2',.6)
# S5
Pn(lambda: pop(800),'tot',.5)
for k in range(8): P(lambda: cntTick(),E['rec']+k*.25,.25)
Pn(lambda: ding(1760,.6),'mi5',.5); Pn(stamp,'mll',.6)
for k in range(8): P(lambda: pop(700+k*60),E['tra']+.1+k*.07,.3)
Pn(lambda: ping(1100,.6),'sie',.5); Pn(lambda: sparkle(1.4),'ima',.6)
# S6
Pn(lambda: pop(800),'pri',.5); Pn(lambda: riser(.6,200,1500,.3),'cin',.4,-.5); Pn(impact,'cin',.8); Pn(lambda: boom(1.2,50,.5),'cin',.5); Pn(lambda: ping(1100,.6),'ani',.5); Pn(lambda: pop(700),'all',.6); Pn(lambda: clunk(),'all',.4)
# S7
Pn(lambda: chime(1200,1.2),'sub',.4); Pn(lambda: pop(900),'nav',.5); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
t1,t2,t3,t4,t5,t6,t7=T[1:8]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.3,step=.5); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=900); layer_drone(t2,t3,.38); layer_bass(t2,t3,.25)
layer_pad(t3,t4,.3,lpf=1300); layer_arp(t3,t4,.3,step=.5); layer_drums(t3+2,t4,.22,'light'); bells(t3,t4,.2,seed=9)
layer_pad(t4,t5,.32,lpf=1000); layer_drone(t4,t5,.35); bells(t4,t5,.22,seed=7)
layer_pad(t5,t6,.32,lpf=1500); layer_arp(t5,t6,.32,step=.5); layer_drums(t5,t6,.25,'light'); bells(t5,t6,.2,seed=11)
layer_pad(t6,t7,.35,lpf=1800); layer_arp(t6,t7,.35,step=.5); layer_bass(t6,t7,.28); swell(E['cin']-1.0,E['cin'],.3)
layer_pad(t7,DUR,.35,lpf=1500); bells(t7,DUR,.25,seed=15); layer_arp(t7,DUR,.28,step=.5)
duck(E['cin']-.05,E['cin']+.4,.4,.4); duck(E['abr']-.05,E['abr']+.4,.4,.4)
save()
