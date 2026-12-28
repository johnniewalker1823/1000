import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from leggi import *
import json,itertools
f=open('out_tutti.bin','wb');I=[];nb=0
def scrivi(s):
    global nb
    c=s['c'];g=s['gg'];b=[0]
    if c.min()<=0: s={k:(v if k not in 'ohlc' or v is None else v-c.min()+np.ptp(c)*.05) for k,v in s.items()};c=s['c']
    r=np.abs(np.diff(np.log(c)));x=np.where((np.diff(g)>16)|(r>.5))[0]+1;b=[0,*x,len(c)]
    for a,e in zip(b,b[1:]):
        if e-a<260: continue
        rr=np.diff(np.log(c[a:e]))
        if (rr==0).mean()>.22: continue
        k=s['o'] is not None
        I.append([s["id"],s["tipo"],int(e-a),int(k)]);np.asarray(g[a:e],'<f4').tofile(f)
        for z in ('ohlc' if k else 'c'): np.asarray(s[z][a:e],'<f4').tofile(f)
        nb+=e-a
P=cambi()
def cam():
    for s,(n,x) in P.items(): yield dict(id='fx:'+s,tipo='valute',gg=giorno(x.index),o=None,h=None,l=None,c=x.values)
for s in itertools.chain(azioni(),europa(),indici(),cam(),altri()): scrivi(s)
for s in futures():
    ok=s['nn']>=6;m=len(ok)
    for i in range(0,len(ok),20):
        if ok[i:].mean()>.965 and ok[i:i+20].mean()>.9: m=i;break
    if m>=260: scrivi({**s,'gg':s['gg'][:m],'c':s['c'][:m],'o':None,'h':None,'l':None})
    k=np.r_[np.zeros(m,bool),ok[m:]]
    if k.sum()>=260: scrivi({**s,**{x:s[x][k] for x in ['gg','o','h','l','c']}})
json.dump(I,open('out_tutti.json','w'));print(len(I),nb)
