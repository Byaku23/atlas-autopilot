import sys,json; sys.path.insert(0,'../../eng')
from sfx import *
J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']
init(DUR,E)
MA=[('Em',40,[52,55,59,64]),('C',48,[55,60,64,67]),('G',43,[55,59,62,67]),('D',50,[57,62,66,69])]
setMusic(66,MA)
trSfx(TRS,E)
def Q(fn,k,v=.5,o=0): Pn(fn,k,v,o)
# S0
Q(lambda: riser(.7,200,1300,.3),'tur',.4,-.1); Q(stamp,'tur',.7); Q(lambda: pop(800),'ale',.6); Q(lambda: pop(900),'par',.6); Q(lambda: pop(700),'eol',.5); Q(lambda: pop(750),'des',.6); Q(lambda: clunk(),'des',.4); Q(lambda: pop(850),'cem',.6); Q(lambda: ping(1100,.6),'pre',.5); Q(lambda: pop(800),'tum',.6); Q(lambda: boom(1.0,50,.5),'arr',.5); Q(lambda: pop(700),'arr',.6)
P(lambda: hum(3.5,70),0,.3)
# S1
Q(lambda: pop(800),'exc',.6); Q(stamp,'jul',.7); Q(lambda: ding(1500,.6),'v25',.5); Q(lambda: pop(850),'res',.6); Q(lambda: pop(750),'neo',.6); Q(lambda: ping(1200,.6),'med',.6)
# S2
Q(lambda: pop(800),'zan',.6); Q(lambda: clunk(),'zan',.4); Q(lambda: pop(900),'ent',.7); Q(lambda: ping(1000,.6),'ent',.5); Q(stamp,'rar',.7)
# S3
Q(lambda: pop(800),'hom',.6); Q(lambda: pop(850),'boc',.6); Q(lambda: riser(.5,300,1200,.3),'fle',.3,-.4); Q(impact,'cla',.8); Q(lambda: pop(700),'cos',.7); Q(lambda: stinger(50),'cos',.4)
# S4
P(lambda: pop(800),T[4]+.3,.5); Q(impact,'vio',.8); Q(lambda: boom(1.0,50,.5),'vio',.5); Q(lambda: pop(850),'ana',.6); Q(lambda: ping(1100,.6),'dat',.6)
# S5
Q(lambda: pop(800),'ide',.6); Q(stamp,'cas',.8); Q(lambda: boom(1.0,55,.5),'cas',.4); Q(lambda: pop(700),'pos',.6)
# S6
Q(lambda: pop(800),'muj',.6); Q(lambda: pop(900),'bro',.5); Q(lambda: pop(850),'alf',.7); Q(lambda: ping(1200,.6),'alf',.5); Q(lambda: ping(1300,.6),'rue',.5); Q(lambda: pop(750),'rar2',.6); Q(lambda: pop(950),'pul',.6); Q(lambda: chime(1250,1.0),'esp',.5)
# S7
P(lambda: pop(800),T[7]+.3,.5); Q(lambda: pop(900),'lug',.6); Q(impact,'don',.7); Q(lambda: sparkle(1.2),'don',.4)
# S8
P(lambda: pop(800),T[8]+.2,.5); Q(lambda: ping(1100,.6),'epa',.7); Q(lambda: pop(850),'epa',.5); Q(lambda: ping(1000,.6),'bra',.7); Q(lambda: pop(900),'bra',.5); Q(lambda: ping(1200,.6),'lan',.7); Q(lambda: pop(950),'lan',.5)
# S9
Q(lambda: riser(.6,200,1300,.3),'pro',.3,-.5); Q(impact,'pro',.8); Q(lambda: boom(1.2,50,.5),'pro',.5); Q(lambda: pop(800),'rest',.6); Q(lambda: pop(900),'ana2',.6); Q(lambda: clunk(),'ana2',.5)
# S10
Q(lambda: chime(1200,1.2),'cre',.5); Q(notif,'cmt',.8); Q(lambda: pop(900),'cmt',.6); Q(lambda: ping(1600,.5),'sig',.4)
tt=T[1:11]
layer_drone(0,tt[0],.4); layer_pad(0,tt[0],.3,lpf=900); bells(0,tt[0],.2,seed=3)
layer_pad(tt[0],tt[1],.32,lpf=1200); layer_arp(tt[0],tt[1],.3,step=.5); bells(tt[0],tt[1],.2,seed=5)
layer_pad(tt[1],tt[2],.32,lpf=900); layer_drone(tt[1],tt[2],.38); layer_bass(tt[1],tt[2],.25)
layer_pad(tt[2],tt[3],.3,lpf=1300); layer_drone(tt[2],tt[3],.35); layer_drums(tt[2]+1,tt[3],.22,'light')
layer_pad(tt[3],tt[4],.32,lpf=1000); layer_drone(tt[3],tt[4],.38); bells(tt[3],tt[4],.22,seed=7); layer_bass(tt[3],tt[4],.25)
layer_pad(tt[4],tt[5],.32,lpf=1500); layer_arp(tt[4],tt[5],.32,step=.5); layer_drums(tt[4],tt[5],.25,'light'); bells(tt[4],tt[5],.2,seed=11)
layer_pad(tt[5],tt[6],.35,lpf=1800); layer_arp(tt[5],tt[6],.35,step=.5); layer_bass(tt[5],tt[6],.28)
layer_pad(tt[6],tt[7],.32,lpf=1400); layer_drone(tt[6],tt[7],.35); bells(tt[6],tt[7],.22,seed=13)
layer_pad(tt[7],tt[8],.34,lpf=1200); layer_arp(tt[7],tt[8],.3,step=.5); bells(tt[7],tt[8],.22,seed=17)
layer_pad(tt[8],tt[9],.34,lpf=1300); layer_drone(tt[8],tt[9],.38); layer_bass(tt[8],tt[9],.28); swell(E['pro']-1.0,E['pro'],.3)
layer_pad(tt[9],DUR,.35,lpf=1500); bells(tt[9],DUR,.25,seed=15); layer_arp(tt[9],DUR,.28,step=.5)
duck(E['tur']-.05,E['tur']+.4,.4,.4); duck(E['vio']-.05,E['vio']+.4,.4,.4); duck(E['pro']-.05,E['pro']+.4,.4,.4)
save()
