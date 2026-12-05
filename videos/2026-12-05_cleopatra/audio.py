import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Dm',50,[57,62,65,69]),('Bb',46,[58,62,65,70]),('Gm',43,[55,58,62,67]),('A',45,[57,61,64,69])]
setMusic(72,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.7,200,1300,.3),'cle',.4,-.4); Pn(stamp,'cle',.8); Pn(lambda: boom(1.0,55,.5),'cle',.5); Pn(lambda: pop(800),'ser',.6); Pn(lambda: drip(),'ser',.4); Pn(lambda: pop(700),'fue',.6); Pn(impact,'acu',.7); Pn(lambda: stinger(50),'acu',.4)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: pop(850),'ago',.6); Pn(stamp,'tre',.8); Pn(lambda: boom(1.0,50,.5),'tre',.4); Pn(lambda: ping(1100,.6),'ale',.6); Pn(lambda: chime(1250,1.0),'ale',.4); Pn(lambda: pop(900),'t39',.6); Pn(lambda: ding(1500,.6),'nue',.5)
# S2
Pn(lambda: pop(800),'est',.6); Pn(lambda: ping(1200,.6),'est',.4); Pn(lambda: pop(900),'asp',.6); Pn(lambda: drip(),'asp',.4); Pn(lambda: pop(1000),'ung',.6); Pn(lambda: clunk(),'ung',.4)
# S3
P(lambda: pop(800),T[3]+.1,.5); Pn(lambda: pop(850),'ces',.6); Pn(lambda: drip(),'hig',.4); Pn(lambda: riser(.5,300,1200,.3),'otr',.3,-.4); Pn(lambda: pop(700),'otr',.6); Pn(lambda: pop(950),'hue',.5); Pn(lambda: ping(1300,.6),'hor',.6); Pn(lambda: clunk(),'vnn',.5); Pn(lambda: stinger(50),'vnn',.4)
# S4
P(lambda: pop(800),T[4]+.1,.5); Pn(lambda: pop(900),'pin',.7); Pn(lambda: drip(),'pin',.5); Pn(lambda: pop(700),'bra',.6); Pn(stamp,'agu',.7); Pn(lambda: ping(1300,.6),'agu',.5)
# S5
P(lambda: pop(800),T[5]+.1,.5); Pn(lambda: pop(900),'asp3',.6); Pn(impact,'dud',.7); Pn(lambda: sparkle(1.2),'dud',.5)
# S6
Pn(lambda: pop(800),'inv',.6); Pn(lambda: pop(900),'gra',.6); Pn(lambda: ping(1000,.6),'gra',.5); Pn(impact,'cab',.8); Pn(lambda: boom(1.2,50,.5),'cab',.5)
# S7
P(lambda: pop(800),T[7]+.1,.5); Pn(stamp,'sui',.8); Pn(lambda: boom(1.0,55,.5),'sui',.5); Pn(lambda: riser(.6,200,1300,.3),'cmo',.3,-.5); Pn(impact,'cmo',.7); Pn(lambda: pop(700),'sab',.6)
# S8
Pn(lambda: pop(800),'oct',.6); Pn(lambda: chime(1250,1.2),'oct',.4); Pn(lambda: pop(950),'ant',.6); Pn(stamp,'tum',.8); Pn(lambda: boom(1.0,50,.5),'tum',.5); Pn(lambda: pop(700),'con',.7); Pn(lambda: clunk(),'con',.5)
# S9
Pn(lambda: chime(1200,1.2),'tu',.5); Pn(notif,'cmt',.8); Pn(lambda: pop(900),'cmt',.6); Pn(lambda: ping(1600,.5),'sig',.4)
tt=T[1:10]
layer_drone(0,tt[0],.4); layer_pad(0,tt[0],.3,lpf=900); bells(0,tt[0],.2,seed=3)
layer_pad(tt[0],tt[1],.32,lpf=1200); layer_arp(tt[0],tt[1],.3,step=.5); bells(tt[0],tt[1],.2,seed=5)
layer_pad(tt[1],tt[2],.32,lpf=900); layer_drone(tt[1],tt[2],.38); layer_bass(tt[1],tt[2],.25)
layer_pad(tt[2],tt[3],.3,lpf=1300); layer_arp(tt[2],tt[3],.3,step=.5); layer_drums(tt[2]+2,tt[3],.22,'light'); bells(tt[2],tt[3],.2,seed=9)
layer_pad(tt[3],tt[4],.32,lpf=1000); layer_drone(tt[3],tt[4],.35); bells(tt[3],tt[4],.22,seed=7)
layer_pad(tt[4],tt[5],.32,lpf=1500); layer_arp(tt[4],tt[5],.32,step=.5); layer_drums(tt[4],tt[5],.25,'light'); bells(tt[4],tt[5],.2,seed=11)
layer_pad(tt[5],tt[6],.35,lpf=1800); layer_arp(tt[5],tt[6],.35,step=.5); layer_bass(tt[5],tt[6],.28)
layer_pad(tt[6],tt[7],.32,lpf=1400); layer_drone(tt[6],tt[7],.35); bells(tt[6],tt[7],.22,seed=13)
layer_pad(tt[7],tt[8],.34,lpf=1200); layer_drone(tt[7],tt[8],.4); layer_bass(tt[7],tt[8],.28); swell(E['sui']-1.0,E['sui'],.3)
layer_pad(tt[8],DUR,.35,lpf=1500); bells(tt[8],DUR,.25,seed=15); layer_arp(tt[8],DUR,.28,step=.5)
duck(E['cle']-.05,E['cle']+.4,.4,.4); duck(E['tre']-.05,E['tre']+.4,.4,.4); duck(E['cab']-.05,E['cab']+.4,.4,.4)
save()
