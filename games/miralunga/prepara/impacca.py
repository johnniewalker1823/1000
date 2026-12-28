import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from leggi import *
import json,gzip,struct,zlib
OUT=sys.argv[1];rg=np.random.default_rng(20261228);G0=dt.date(1970,1,1);STO,FUT=160,50
gd=lambda s:(dt.date.fromisoformat(s)-G0).days
# avvenimenti: la serie deve contenere quella data nel pezzo che si gioca (vedi fatti.js)
EV={'fu:CRUDE_W':['1990-08-02','2020-03-09'],'fu:SP500':['1987-10-19','2001-09-17','2008-09-15','2020-02-24'],'fu:GBP':['1992-09-16','2016-06-24','2022-09-23'],'fu:CHF':['2015-01-15'],'fu:SILVER':['1980-03-27'],'vx:VIX':['2018-02-05'],'fu:WHEAT':['2022-02-24'],'ix:NIKKEI':['1990-01-04'],'fu:NASDAQ':['2000-04-14'],'us:META':['2022-02-03'],'eu:VOW3.DE':['2015-09-21'],'eu:BP.L':['2010-05-04'],'fu:BTP':['2011-11-09'],'fu:COCOA':['2024-02-15'],'fu:BITCOIN':['2022-11-09'],'us:NVDA':['2023-05-25'],'us:BA':['2019-03-11'],'fu:GASOILINE':['2005-08-29'],'fu:RUR':['2014-12-16'],'ix:SSEC':['2015-06-15'],'ix:HSI':['1997-10-23'],'fu:GILT':['2022-09-23'],'us:NFLX':['2022-04-20'],'us:KEY':['2023-03-13'],'us:AIG':['2008-09-15'],'fu:US10':['1994-02-04'],'fu:GOLD':['2013-04-15'],'us:AAL':['2020-02-24'],'cr:BTC':['2017-12-18'],'eu:UCG.MI':['2011-08-01']}
def buona(s,a,b,maxsalto=.5):
    c=s['c'][a:b];g=s['gg'][a:b]
    if len(c)<b-a or c.min()<=0: return False
    r=np.diff(np.log(c));sd=r.std()
    if np.diff(g).max()>16 or np.abs(r).max()>maxsalto or sd<2e-5: return False
    if (r==0).mean()>.22 or c.max()/c.min()>25: return False
    # un errore di dato: un salto enorme che il giorno dopo torna indietro
    m=np.median(np.abs(r))+1e-9;k=np.where(np.abs(r)>14*m)[0]
    for i in k:
        if i+1<len(r) and abs(r[i]+r[i+1])<.25*abs(r[i]) and abs(r[i+1])>14*m: return False
    # volatilità spezzata (cambio agganciato): ogni pezzo deve muoversi
    for i in range(0,len(r)-49,50):
        if r[i:i+50].std()<.12*sd or (r[i:i+50]==0).mean()>.4: return False
    return True
def dec(p):
    return 0 if p>=20000 else 1 if p>=2000 else 2 if p>=20 else 3 if p>=5 else 4 if p>=.05 else 6
def taglia(s,a,b,suff):
    t={k:s[k] for k in ['nome','sim','tipo','fonte']};t['id']=s['id']+suff;t['kind']=0 if s['o'] is None else (2 if s['v'] is not None else 1)
    for k in ['gg','o','h','l','c','v']: t[k]=None if s[k] is None else s[k][a:b].copy()
    if s.get('vero'):
        vg,vp=s['vero'];i=np.searchsorted(vg,t['gg'][-1]);i=min(i,len(vp)-1);d=vp[i]-t['c'][-1]
        for k in 'ohlc':
            if t[k] is not None: t[k]=t[k]+d
        if t['c'].min()<=0 or (t['l'] is not None and t['l'].min()<=0): return None
    return t
def scegli(s,n,quanti,lo=0,hi=None):
    hi=hi or len(s['c']);out=[];used=[]
    for d in EV.get(s['id'],[]):
        g=gd(d);i=int(np.searchsorted(s['gg'],g))
        if i<lo+STO+5 or i>hi-FUT: continue
        for _ in range(40):
            p=int(rg.integers(0,max(1,(n-STO)//FUT)));a=i-STO-p*FUT-int(rg.integers(8,30))
            if a>=lo and a+n<=hi and not any(a<v+n and v<a+n for v in used) and buona(s,a,a+n,1.2): used.append(a);out.append(a);break
        else: print('EV saltato',s['id'],d,file=sys.stderr)
    t=0
    while len(out)<quanti and t<60 and hi-lo>=n:
        t+=1;a=int(rg.integers(lo,hi-n+1))
        if any(a<v+n and v<a+n for v in used): continue
        if buona(s,a,a+n): used.append(a);out.append(a)
    return out
def z(x): return (x<<1)^(x>>63)
def impacca(L,nome):
    H=[];P=[[],[],[],[],[],[]];E=[]
    def add(i,x):
        x=z(np.asarray(x,dtype=np.int64));b=np.minimum(x,255).astype(np.uint8);P[i].append(b.tobytes());E.extend(int(v) for v in x[x>=255])
    for t in L:
        c=np.log(t['c']);sd=np.diff(c).std();q=float('%.3g'%(sd/(12 if t['kind'] else 16)));lc=np.round(c/q).astype(int);g=t['gg']
        H.append([t['id'],t['nome'],t['sim'],t['tipo'],int(g[0]),len(c),t['kind'],q,int(lc[0]),dec(np.median(t['c']))])
        add(0,np.diff(g)-1);add(1,np.diff(lc))
        if t['kind']:
            lo=np.round(np.log(t['o'])/q).astype(int);lh=np.round(np.log(t['h'])/q).astype(int);ll=np.round(np.log(t['l'])/q).astype(int)
            add(2,np.r_[lo[0]-lc[0],lo[1:]-lc[:-1]]);add(3,np.maximum(0,lh-np.maximum(lo,lc)));add(4,np.maximum(0,np.minimum(lo,lc)-ll))
        if t['kind']==2: v=np.round(4*np.log2(np.maximum(1,t['v']))).astype(int);add(5,np.r_[v[0],np.diff(v)])
    h=json.dumps(H,ensure_ascii=False,separators=(',',':')).encode();pl=[b''.join(x) for x in P];e=np.array(E,dtype='<u4').tobytes()
    raw=struct.pack('<8I',len(h),*[len(x) for x in pl],len(E))+h+b''.join(pl)+e
    co=zlib.compressobj(9,zlib.DEFLATED,31);z_=co.compress(raw)+co.flush();open(f'{OUT}/{nome}.bin','wb').write(z_)
    print(nome,len(L),'serie',sum(len(t['c']) for t in L),'barre',sum((len(t['c'])-STO)//FUT for t in L),'pezzi',len(z_)//1024,'KB')
A=[]
for s in azioni():
    for j,a in enumerate(scegli(s,510,1)): A.append(taglia(s,a,a+510,'ab'[j]))
rg.shuffle(A);impacca(A[::2],'azioni1');impacca(A[1::2],'azioni2')
Q=[]
for s in europa():
    for j,a in enumerate(scegli(s,1010 if len(s['c'])>1010 else 660,1)): n=1010 if len(s['c'])>1010 else 660;Q.append(taglia(s,a,a+n,'ab'[j]))
for s in indici():
    n=360 if s['tipo']=='cripto' else 1010
    for j,a in enumerate(scegli(s,n,5 if n==360 else 3 if len(s['c'])>5000 else 1)): Q.append(taglia(s,a,a+n,'abcdefg'[j]))
impacca(Q,'mondo')
Fu=[]
for s in futures():
    nn=s['nn'];ok=nn>=6;k=0
    # l'epoca delle candele: da quando quasi tutti i giorni hanno almeno sei rilevazioni
    m=len(ok)
    for i in range(0,len(ok),20):
        if ok[i:].mean()>.965 and ok[i:i+20].mean()>.9: m=i;break
    cand=len(ok)-m;let=iter('abcdefgh')
    s2={**s};
    keep=np.r_[np.zeros(m,bool),ok[m:]]
    if cand>=360:
        S={**s,**{x:(None if s[x] is None else s[x][keep]) for x in ['gg','o','h','l','c','v']}};n=510 if len(S['c'])>=510 else 360
        for a in scegli(S,n,3 if len(S['c'])>1700 else 2 if len(S['c'])>1100 else 1):
            t=taglia(S,a,a+n,next(let))
            if t: Fu.append(t)
    L={**s,'o':None,'h':None,'l':None};n=810
    if m>=n:
        for a in scegli(L,n,3 if m>8000 else 2 if m>4000 else 1,0,m):
            t=taglia(L,a,a+n,next(let))
            if t: Fu.append(t)
    elif cand<360 and len(L['c'])>=n:
        for a in scegli(L,n,1):
            t=taglia(L,a,a+n,next(let))
            if t: Fu.append(t)
impacca(Fu,'futures')
C=[];P=cambi()
def ser(id,n,s,x): return dict(id='fx:'+id,nome=n,sim=s,tipo='valute',fonte='fed',gg=giorno(x.index),o=None,h=None,l=None,c=x.values,v=None)
NM={s:n for s,(n,x) in P.items()};NM['EUR']='Euro'
for s,(n,x) in P.items():
    S=ser(s+'USD' if s in('EUR','GBP','AUD','NZD') else 'USD'+s,(n+' contro dollaro') if s in('EUR','GBP','AUD','NZD') else 'Dollaro contro '+n[0].lower()+n[1:],'cambio',x)
    for j,a in enumerate(scegli(S,1010,3)): C.append(taglia(S,a,a+1010,'abc'[j]))
for a,b in CR:
    # unità di b per 1 a
    def usd(k): n,x=P[k];return x if k in('EUR','GBP','AUD','NZD') else 1/x
    x=(usd(a)/usd(b)).dropna();S=ser(a+b,NM[a]+' contro '+NM[b][0].lower()+NM[b][1:],'cambio',x)
    for j,i in enumerate(scegli(S,1010,1)): C.append(taglia(S,i,i+1010,'abc'[j]))
for s in altri():
    if s['id'][:2]=='vx':
        for j,a in enumerate(scegli(s,810,3)): C.append(taglia(s,a,a+810,'abcd'[j]))
    else:
        for j,a in enumerate(scegli(s,1010,3)): C.append(taglia(s,a,a+1010,'abcd'[j]))
impacca(C,'cambi')
