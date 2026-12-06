import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('F',41,[57,60,65,69]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(68,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.8,200,1300,.3),'sie',.4,-.1)
for k in range(8): P(lambda: cntTick(),E['sie']+k*.17,.25)
Pn(lambda: chime(1250,1.0),'bai',.5); Pn(lambda: pop(800),'bai',.6); Pn(lambda: pop(900),'sib',.6); Pn(stamp,'pez',.8); Pn(lambda: boom(1.0,55,.5),'pez',.5)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: pop(800),'piz',.6); Pn(lambda: ding(1500,.6),'cin',.5); Pn(lambda: pop(900),'bo',.6); Pn(lambda: pop(1000),'oj',.6); Pn(stamp,'ran',.7); Pn(lambda: ping(1300,.6),'ran',.5); Pn(lambda: clunk(),'cue',.5); Pn(lambda: pop(850),'cue',.6)
# S2
Pn(lambda: pop(800),'obj',.6); Pn(lambda: drip(),'obj',.4); Pn(stamp,'sen',.7); Pn(lambda: pop(900),'pes',.6); Pn(lambda: ping(1200,.6),'art',.6)
# S3
Pn(lambda: pop(800),'tum',.6); Pn(lambda: clunk(),'tum',.4); Pn(lambda: ping(1100,.6),'olk',.5); Pn(lambda: pop(700),'cue2',.6); Pn(lambda: pop(900),'ocr',.6); Pn(lambda: stinger(50),'ocr',.4); Pn(lambda: clunk(),'pie',.6)
# S4
P(lambda: pop(800),T[4]+.15,.5); Pn(lambda: pop(700),'mal',.6); Pn(lambda: pop(900),'hom',.6); Pn(lambda: pop(1000),'muj',.6); Pn(impact,'muj',.7); Pn(lambda: sparkle(1.2),'muj',.4)
# S5
P(lambda: pop(800),T[5]+.15,.5)
for k in range(12): P(lambda: pop(700+k*30),E['doc']+.1+k*.06,.3)
Pn(lambda: ding(1500,.6),'doc',.5); Pn(lambda: pop(850),'her',.6); Pn(lambda: ping(1100,.6),'hue',.5)
# S6
Pn(lambda: pop(800),'imp',.6); Pn(lambda: riser(.5,300,1300,.3),'cie',.3,-.5); Pn(stamp,'cie',.8); Pn(lambda: pop(900),'dos',.6); Pn(lambda: pop(800),'ant',.7); Pn(lambda: chime(1250,1.0),'con',.6)
# S7
Pn(lambda: pop(800),'est',.6); Pn(lambda: riser(.5,300,1300,.3),'dej',.3,-.4); Pn(lambda: clunk(),'dej',.5); Pn(stamp,'pro',.7); Pn(lambda: pop(850),'dif',.6); Pn(lambda: pop(900),'inv',.6); Pn(lambda: ping(1100,.6),'sim',.6); Pn(lambda: ping(1300,.6),'rit',.6); Pn(lambda: pop(700),'rit',.6); Pn(lambda: clunk(),'rit',.4)
# S8
Pn(lambda: chime(1200,1.2),'qu',.5); Pn(notif,'com',.8); Pn(lambda: pop(900),'com',.6); Pn(lambda: ping(1600,.5),'sig',.4)
tt=T[1:9]
layer_drone(0,tt[0],.4); layer_pad(0,tt[0],.3,lpf=900); bells(0,tt[0],.2,seed=3)
layer_pad(tt[0],tt[1],.32,lpf=1200); layer_arp(tt[0],tt[1],.3,step=.5); bells(tt[0],tt[1],.2,seed=5)
layer_pad(tt[1],tt[2],.32,lpf=900); layer_drone(tt[1],tt[2],.38); layer_bass(tt[1],tt[2],.25)
layer_pad(tt[2],tt[3],.3,lpf=1300); layer_arp(tt[2],tt[3],.3,step=.5); layer_drums(tt[2]+2,tt[3],.22,'light'); bells(tt[2],tt[3],.2,seed=9)
layer_pad(tt[3],tt[4],.32,lpf=1000); layer_drone(tt[3],tt[4],.35); bells(tt[3],tt[4],.22,seed=7)
layer_pad(tt[4],tt[5],.32,lpf=1500); layer_arp(tt[4],tt[5],.32,step=.5); layer_drums(tt[4],tt[5],.25,'light'); bells(tt[4],tt[5],.2,seed=11)
layer_pad(tt[5],tt[6],.35,lpf=1800); layer_arp(tt[5],tt[6],.35,step=.5); layer_bass(tt[5],tt[6],.28)
layer_pad(tt[6],tt[7],.32,lpf=1400); layer_drone(tt[6],tt[7],.35); bells(tt[6],tt[7],.22,seed=13); swell(E['rit']-1.0,E['rit'],.3)
layer_pad(tt[7],DUR,.35,lpf=1500); bells(tt[7],DUR,.25,seed=15); layer_arp(tt[7],DUR,.28,step=.5)
duck(E['pez']-.05,E['pez']+.4,.4,.4); duck(E['cie']-.05,E['cie']+.4,.4,.4)
save()
