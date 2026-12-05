import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: wind(3.2),'des',.25,-.3); Pn(lambda: pop(800),'des',.6); Pn(lambda: drip(),'lag',.5); Pn(lambda: sparkle(1.2),'lag',.4); Pn(lambda: stinger(50),'env',.4); Pn(stamp,'env',.6)
# S1
Pn(lambda: ping(1100,.7),'uru',.5); Pn(stamp,'uru',.6); Pn(lambda: pop(900),'ara',.5)
# S2
for k in range(6): P(lambda: cntTick(),E['tre']+k*.18,.25)
Pn(lambda: ding(1500,.6),'vei',.5)
for kk in ['hip','buf','ave','cam']: Pn(lambda: pop(800),kk,.5)
# S3
for k in range(8): P(lambda: cntTick(),E['cin']+k*.14,.25)
Pn(lambda: pop(900),'pun',.6); Pn(lambda: ping(1300,.6),'arb',.5); Pn(stamp,'aco',.7); Pn(lambda: boom(1.0,55,.5),'aco',.4)
# S4
Pn(lambda: stinger(50),'tr4',.4,.1); Pn(lambda: pop(800),'cie',.5); Pn(lambda: riser(.6,200,1200,.3),'max',.4,-.5); Pn(impact,'max',.8)
# S5
Pn(lambda: drip(),'ven',.5); Pn(lambda: stinger(50),'fun',.5); Pn(lambda: pop(800),'evi',.5); Pn(impact,'fir',.8); Pn(lambda: boom(1.0,50,.5),'fir',.5)
# S6
Pn(lambda: pop(700),'res',.5); Pn(lambda: drip(),'hum',.4); Pn(lambda: pop(700),'qui',.6); Pn(lambda: clunk(),'qui',.4)
# S7
Pn(lambda: chime(1200,1.2),'tr7',.4,.4); Pn(notif,'com2',.8); Pn(lambda: pop(900),'com2',.6); Pn(lambda: ping(1600,.5),'sig',.4)
# música
t1,t2,t3,t4,t5,t6,t7=T[1:8]
layer_drone(0,t1,.4); layer_pad(0,t1,.3,lpf=900); bells(0,t1,.2,seed=3)
layer_pad(t1,t2,.32,lpf=1200); layer_arp(t1,t2,.28,step=.5); bells(t1,t2,.2,seed=5)
layer_pad(t2,t3,.32,lpf=1400); layer_bass(t2,t3,.25); layer_drums(t2+2,t3,.22,'light'); bells(t2,t3,.2,seed=7)
layer_pad(t3,t4,.32,lpf=1300); layer_arp(t3,t4,.3,step=.5); layer_drone(t3,t4,.3); bells(t3,t4,.2,seed=9)
layer_pad(t4,t5,.32,lpf=900); layer_drone(t4,t5,.38); layer_bass(t4,t5,.25); swell(E['max']-1.0,E['max'],.3)
layer_pad(t5,t6,.32,lpf=1100); layer_drone(t5,t6,.35); bells(t5,t6,.22,seed=11)
layer_pad(t6,t7,.3,lpf=900); layer_drone(t6,t7,.38)
layer_pad(t7,DUR,.35,lpf=1500); bells(t7,DUR,.25,seed=15); layer_arp(t7,DUR,.28,step=.5)
duck(E['aco']-.05,E['aco']+.4,.4,.4); duck(E['fir']-.05,E['fir']+.4,.4,.4)
save()
