import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Am',45,[57,60,64,69]),('Fmaj7',41,[57,60,64,65]),('C',48,[60,64,67,72]),('G',43,[55,59,62,67])]
setMusic(70,MA)
trSfx(TRS,E)
# S0
Pn(lambda: riser(.8,200,1300,.3),'cua',.4,-.1)
for k in range(8): P(lambda: cntTick(),E['cua']+k*.12,.25)
Pn(lambda: pop(800),'art',.6); Pn(lambda: chime(1250,1.0),'hie',.5); Pn(stamp,'dos',.7); Pn(lambda: pop(900),'paj',.7); Pn(lambda: ping(1200,.6),'mar',.6); Pn(lambda: pop(750),'mam',.7); Pn(lambda: boom(1.0,55,.4),'mam',.4)
P(lambda: hum(3.5,70),0,.3)
# S1
Pn(lambda: pop(800),'hal',.6); Pn(stamp,'v25',.8); Pn(lambda: boom(1.0,55,.5),'v25',.4); Pn(lambda: ping(1100,.6),'hoh',.6); Pn(lambda: pop(850),'hoh',.6); Pn(lambda: chime(1250,1.0),'ale',.5)
# S2
Pn(lambda: pop(800),'mid',.6); Pn(lambda: ping(1300,.6),'cen',.6); Pn(lambda: pop(700),'pes',.6); Pn(stamp,'gra',.7); Pn(stamp,'dec',.7)
# S3
Pn(lambda: pop(800),'may',.6); Pn(lambda: riser(.6,200,1200,.3),'tre',.3,-.4); Pn(lambda: pop(900),'tre',.6); Pn(lambda: ding(1500,.6),'nue',.6)
# S4
Pn(lambda: pop(850),'uno',.6); Pn(lambda: pop(950),'hue',.6); Pn(lambda: riser(.5,300,1300,.3),'otr',.3,-.4); Pn(lambda: pop(750),'otr',.6); Pn(lambda: clunk(),'inc',.5); Pn(lambda: ping(1200,.6),'ala',.6); Pn(lambda: pop(900),'vol',.6); Pn(lambda: pop(1000),'ate',.6); Pn(lambda: sparkle(1.2),'cor',.5)
# S5
P(lambda: pop(800),T[5]+.2,.5); Pn(stamp,'lag',.7); Pn(lambda: pop(850),'uro',.6); Pn(impact,'ojo',.7); Pn(lambda: pop(900),'int',.6)
# S6
P(lambda: pop(800),T[6]+.2,.5); Pn(lambda: ping(1100,.6),'met',.6); Pn(lambda: pop(850),'met',.5); Pn(stamp,'cap',.7); Pn(lambda: chime(1250,1.0),'per',.6)
# S7
Pn(lambda: pop(800),'sgf',.6); Pn(impact,'des',.8); Pn(lambda: boom(1.0,50,.4),'des',.4); Pn(lambda: pop(900),'amu',.6); Pn(lambda: ping(1100,.6),'hip',.6)
# S8
Pn(lambda: pop(800),'hoy',.6); Pn(lambda: pop(900),'mus',.6); Pn(lambda: ping(1200,.6),'bla',.6); Pn(lambda: pop(750),'abr',.6); Pn(stamp,'v27',.7); Pn(lambda: clunk(),'v27',.4)
# S9
Pn(lambda: chime(1200,1.2),'qd',.5); Pn(notif,'com',.8); Pn(lambda: pop(900),'com',.6); Pn(lambda: ping(1600,.5),'sig',.4)
tt=T[1:10]
layer_drone(0,tt[0],.4); layer_pad(0,tt[0],.3,lpf=900); bells(0,tt[0],.2,seed=3)
layer_pad(tt[0],tt[1],.32,lpf=1200); layer_arp(tt[0],tt[1],.3,step=.5); bells(tt[0],tt[1],.2,seed=5)
layer_pad(tt[1],tt[2],.32,lpf=900); layer_drone(tt[1],tt[2],.38); layer_bass(tt[1],tt[2],.25)
layer_pad(tt[2],tt[3],.3,lpf=1300); layer_arp(tt[2],tt[3],.3,step=.5); layer_drums(tt[2]+2,tt[3],.22,'light'); bells(tt[2],tt[3],.2,seed=9)
layer_pad(tt[3],tt[4],.32,lpf=1000); layer_drone(tt[3],tt[4],.35); bells(tt[3],tt[4],.22,seed=7)
layer_pad(tt[4],tt[5],.32,lpf=1500); layer_arp(tt[4],tt[5],.32,step=.5); layer_drums(tt[4],tt[5],.25,'light'); bells(tt[4],tt[5],.2,seed=11)
layer_pad(tt[5],tt[6],.35,lpf=1800); layer_arp(tt[5],tt[6],.35,step=.5); layer_bass(tt[5],tt[6],.28)
layer_pad(tt[6],tt[7],.32,lpf=1400); layer_drone(tt[6],tt[7],.35); bells(tt[6],tt[7],.22,seed=13)
layer_pad(tt[7],tt[8],.34,lpf=1200); layer_arp(tt[7],tt[8],.3,step=.5); bells(tt[7],tt[8],.22,seed=17); swell(E['v27']-1.0,E['v27'],.3)
layer_pad(tt[8],DUR,.35,lpf=1500); bells(tt[8],DUR,.25,seed=15); layer_arp(tt[8],DUR,.28,step=.5)
duck(E['cua']-.05,E['cua']+.4,.4,.4); duck(E['v25']-.05,E['v25']+.4,.4,.4); duck(E['des']-.05,E['des']+.4,.4,.4)
save()
