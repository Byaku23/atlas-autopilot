import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Dm',50,[57,62,65,69]),('Bb',46,[58,62,65,70]),('F',41,[57,60,65,69]),('A',45,[57,61,64,69])]
setMusic(76,MA)
trSfx(TRS,E)
# S0
Pn(lambda: pop(800),'rom',.5); Pn(lambda: riser(.8,200,1300,.3),'bri',.4,-.2); Pn(lambda: ping(1100,.6),'bri',.5); Pn(stamp,'c43',.8); Pn(lambda: boom(1.0,55,.5),'c43',.5); Pn(lambda: pop(800),'muj',.6); Pn(lambda: stinger(50),'muj',.4)
# S1
Pn(lambda: pop(900),'ver',.6); Pn(stamp,'ver',.5); Pn(lambda: ping(1200,.6),'atr',.5); Pn(stamp,'c40',.7); Pn(lambda: pop(700),'pod',.6); Pn(lambda: clunk(),'pod',.4); Pn(lambda: riser(.6,200,1200,.3),'huy',.3,-.4); Pn(lambda: pop(800),'rom2',.6); Pn(lambda: ping(1000,.6),'ayu',.5); Pn(lambda: chime(1250,1.0),'cla',.5)
# S2
Pn(lambda: pop(850),'dio',.6); Pn(lambda: ping(1300,.6),'rue',.5); Pn(impact,'inv',.8); Pn(lambda: boom(1.2,50,.5),'inv',.5)
# S3
P(lambda: pop(800),T[3]+.1,.6); Pn(stamp,'rey1',.7); Pn(lambda: pop(900),'rus',.6); Pn(lambda: ping(1100,.6),'bou',.5); Pn(impact,'muj2',.8); Pn(lambda: sparkle(1.2),'muj2',.5)
# S4
Pn(lambda: pop(800),'pis',.6)
for k in range(6): P(lambda: pop(700+k*60),E['nom']+k*.06,.35)
Pn(stamp,'ter',.8); Pn(lambda: chime(1250,1.2),'ter',.5); Pn(lambda: ping(1000,.6),'fem',.5)
# S5
Pn(lambda: pop(800),'mon',.6); Pn(lambda: ding(1500,.6),'mon',.5); Pn(lambda: ping(1200,.6),'jin',.5); Pn(lambda: pop(900),'del',.6); Pn(lambda: clunk(),'gue',.5)
# S6
Pn(stamp,'rex',.8); Pn(lambda: boom(1.0,60,.5),'rex',.5); Pn(lambda: pop(800),'rey2',.6); Pn(lambda: pop(900),'sol',.6); Pn(lambda: ping(1100,.6),'hom',.6); Pn(lambda: chime(1250,1.0),'cle',.6)
# S7
Pn(lambda: pop(800),'gob',.6); Pn(lambda: pop(950),'car',.6); Pn(lambda: ping(1100,.6),'car',.5); Pn(lambda: pop(1000),'bdc',.6); Pn(lambda: ping(1250,.6),'bdc',.5)
# S8
Pn(lambda: riser(.5,300,1300,.3),'cui',.4,-.4); Pn(impact,'cui',.8); Pn(lambda: pop(800),'int',.6); Pn(lambda: ping(1100,.6),'rus2',.5); Pn(lambda: pop(700),'acu',.6); Pn(stamp,'exp',.7); Pn(lambda: clunk(),'exp',.4)
# S9
Pn(lambda: chime(1200,1.2),'tu',.5); Pn(notif,'com',.8); Pn(lambda: pop(900),'com',.6); Pn(lambda: ping(1600,.5),'sig',.4)
tt=T[1:10]
layer_drone(0,tt[0],.4); layer_pad(0,tt[0],.3,lpf=900); bells(0,tt[0],.2,seed=3)
layer_pad(tt[0],tt[1],.32,lpf=1200); layer_arp(tt[0],tt[1],.3,step=.5); bells(tt[0],tt[1],.2,seed=5)
layer_pad(tt[1],tt[2],.32,lpf=900); layer_drone(tt[1],tt[2],.38); layer_bass(tt[1],tt[2],.25)
layer_pad(tt[2],tt[3],.3,lpf=1300); layer_arp(tt[2],tt[3],.3,step=.5); layer_drums(tt[2]+2,tt[3],.22,'light'); bells(tt[2],tt[3],.2,seed=9)
layer_pad(tt[3],tt[4],.32,lpf=1000); layer_drone(tt[3],tt[4],.35); bells(tt[3],tt[4],.22,seed=7)
layer_pad(tt[4],tt[5],.32,lpf=1500); layer_arp(tt[4],tt[5],.32,step=.5); layer_drums(tt[4],tt[5],.25,'light'); bells(tt[4],tt[5],.2,seed=11)
layer_pad(tt[5],tt[6],.35,lpf=1800); layer_arp(tt[5],tt[6],.35,step=.5); layer_bass(tt[5],tt[6],.28)
layer_pad(tt[6],tt[7],.32,lpf=1400); layer_drone(tt[6],tt[7],.35); bells(tt[6],tt[7],.22,seed=13)
layer_pad(tt[7],tt[8],.34,lpf=1200); layer_drone(tt[7],tt[8],.4); layer_bass(tt[7],tt[8],.28); swell(E['cui']-1.0,E['cui'],.3)
layer_pad(tt[8],DUR,.35,lpf=1500); bells(tt[8],DUR,.25,seed=15); layer_arp(tt[8],DUR,.28,step=.5)
duck(E['c43']-.05,E['c43']+.4,.4,.4); duck(E['muj2']-.05,E['muj2']+.4,.4,.4); duck(E['cui']-.05,E['cui']+.4,.4,.4)
save()
