import sys
def mk(path,mus,bpm,S,nscenes,duck_keys):
    L=["import sys,json; sys.path.insert(0,'../../eng')","from sfx import *","J=json.load(open('ev.json')); E=J['E']; T=J['T']; DUR=J['DUR']; TRS=J['TRS']","init(DUR,E)","MA="+mus,"setMusic(%d,MA)"%bpm,"trSfx(TRS,E)","def Q(fn,k,v=.5,o=0): Pn(fn,k,v,o)"]
    f={'pop':"lambda: pop(800)",'ping':"lambda: ping(1100,.6)",'stamp':"stamp",'impact':"impact",'riser':"lambda: riser(.6,200,1300,.3)",'notif':"notif"}
    for s in S:
        o=s[3] if len(s)>3 else 0
        L.append("Q(%s,'%s',%s,%s)"%(f[s[0]],s[1],s[2],o))
    L.append("tt=T[1:%d]"%(nscenes))
    for i in range(nscenes):
        a="0" if i==0 else "tt[%d]"%(i-1); b="DUR" if i==nscenes-1 else "tt[%d]"%i
        L.append("layer_pad(%s,%s,.32,lpf=%d); %s; bells(%s,%s,.2,seed=%d)"%(a,b,900+150*(i%4),["layer_drone(%s,%s,.38)","layer_arp(%s,%s,.3,step=.5)","layer_bass(%s,%s,.26)"][i%3]%(a,b),a,b,3+2*i))
    for k in duck_keys: L.append("duck(E['%s']-.05,E['%s']+.4,.4,.4)"%(k,k))
    L.append("save()")
    open(path,'w').write("\n".join(L)+"\n")
