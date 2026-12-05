import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MD=[('Dm',50,[62,65,69,74]),('Bb',46,[58,62,65,70]),('F',41,[53,57,60,65]),('C',48,[60,64,67,72])]
setMusic(66,MD)
trSfx(TRS,E)
Pn(lambda: pop(700),'ast',.4); Pn(lambda: chime(1100,1.8),'est',.6); Pn(lambda: sparkle(1.2),'est',.5); Pn(lambda: chime(1300,1.0),'bel',.6)
Pn(lambda: bell(500,2.5),'kep',.45); Pn(stamp,'sei',.7); Pn(lambda: gong(110,3.0),'sei',.4); Pn(lambda: pop(600),'jup',.5); Pn(lambda: pop(750),'sat',.5); Pn(lambda: pop(650),'ace',.5); Pn(lambda: pop(900),'mar',.5); Pn(lambda: chime(1300,2.0),'nue',.6); Pn(lambda: sparkle(1.2),'nue',.55); Pn(lambda: boom(1.0,55,.4),'nue',.4)
Pn(lambda: stinger(50),'pre',.35); Pn(lambda: pop(800),'pre',.5); 
for k in range(4): P(tick,E['cal']+k*.18,.35)
Pn(lambda: pop(550),'conj',.55); Pn(lambda: chime(900,1.5),'conj',.45,1.0); Pn(lambda: pop(700),'sie',.5); Pn(lambda: pop(850),'cin',.5); Pn(lambda: fanfare(50,2.0),'mag',.35); Pn(lambda: sparkle(1.0),'mag',.5)
Pn(lambda: pop(500),'cor',.55)
for k in range(4): P(lambda: pop(600+k*100),E['cor']+.2+k*.45,.5)
Pn(stamp,'cua',.8); Pn(lambda: boom(1.0,55,.4),'cua',.4)
Pn(lambda: bell(660,2.0),'kep2',.4); Pn(lambda: ping(1000,.7),'cie',.45); Pn(lambda: pop(600),'dem',.5); Pn(lambda: chime(1200,1.5),'fij',.55); Pn(lambda: clunk(),'tie',.55)
Pn(lambda: pop(700),'astro',.5); Pn(lambda: pop(800),'astrol',.5); Pn(lambda: pop(900),'teol',.5)
Pn(lambda: ping(900,.7),'otr',.45); Pn(lambda: pop(600),'otr',.45,.25); Pn(lambda: pop(700),'otr',.45,.5); Pn(stamp,'nin',.5); Pn(stamp,'prb',.9); Pn(lambda: scratch(.3),'prb',.4,.1)
Pn(lambda: chime(1000,1.2),'cie2',.4); Pn(lambda: pop(700),'sim',.45); Pn(notif,'cue',.8); Pn(lambda: pop(900),'cue',.6); Pn(lambda: ping(1100,.6),'res',.4); Pn(lambda: ping(1600,.5),'sig',.4)
t1,t2,t3,t4,t5,t6=T[1:7]
layer_pad(0,t1,.35,lpf=1300); layer_drone(0,t1,.3); bells(0,t1,.2,seed=1)
layer_pad(t1,t2,.3,lpf=1300); layer_arp(t1,t2,.22,step=.75); bells(t1,t2,.2,seed=3)
layer_pad(t2,t3,.3,lpf=1300); layer_arp(t2,t3,.22,step=.75); bells(t2,t3,.2,seed=5)
layer_pad(t3,t4,.3,lpf=1200); layer_drone(t3,t4,.3); bells(t3,t4,.2,seed=7)
layer_pad(t4,t5,.3,lpf=1300); layer_bass(t4,t5,.2); bells(t4,t5,.2,seed=9)
layer_pad(t5,t6,.3,lpf=1000); layer_drone(t5,t6,.35); bells(t5,t6,.2,seed=11)
layer_pad(t6,DUR,.35,lpf=1500); layer_arp(t6,DUR,.28,step=.75); bells(t6,DUR,.22,seed=15)
duck(E['sei']-.05,E['sei']+.5,.4,.4); duck(E['prb']-.05,E['prb']+.5,.4,.4)
save()
