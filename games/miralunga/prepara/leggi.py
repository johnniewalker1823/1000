import sys,glob,os,datetime as dt
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));BASE=os.environ.get('RACCOLTA','.')+'/' # la cartella con gli archivi scaricati
import pandas as pd,numpy as np
from nomi import *
from rd import leggi as rda
D=BASE;R=D+'rep/';T=BASE+'dati_ta/'
def giorno(ix): return (pd.DatetimeIndex(ix).values.astype('datetime64[D]').astype(int))
# serie: dict(id,nome,sim,tipo,fonte,gg,o,h,l,c,v) o/h/l None = solo chiusure
def azioni():
    comp=pd.read_csv(D+'comp.csv');nm={str(a).replace('.','-'):b for a,b in zip(comp.Symbol,comp.Security)};nm.update(US)
    for f in sorted(glob.glob(R+'sp500-historical/prices/csv/*.csv')):
        s=os.path.basename(f)[:-4];d=pd.read_csv(f,parse_dates=['date']).dropna();d=d[(d.close>0)&(d.low>0)&(d.high>0)].drop_duplicates('date').sort_values('date')
        ok=(d.open>0).values
        if not ok.all():
            k=len(ok)-np.argmax(~ok[::-1]);d=d.iloc[k:]
        o,h,l,c=[d[x].values.astype(float) for x in ['open','high','low','close']];h=np.maximum.reduce([o,h,l,c]);l=np.minimum.reduce([o,h,l,c])
        if len(d)<520: continue
        n=str(nm.get(s,s)).split(' (')[0]
        yield dict(id='us:'+s,nome=n,sim=s,tipo='azioni',fonte='sp',gg=giorno(d.date),o=o,h=h,l=l,c=c,v=d.volume.values.astype(float))
def europa():
    for n in ['EURSTX_const','FTSE_const','HSI_const']:
        i,cols,v=rda(n)
        for j,c in enumerate(cols):
            if c not in AZ: continue
            y=v[:,j];k=np.isfinite(y)&(y>0)
            if k.sum()<700: continue
            yield dict(id='eu:'+c,nome=AZ[c][0],sim=AZ[c][1],tipo='azioni',fonte='qrm',gg=i[k],o=None,h=None,l=None,c=y[k],v=None)
def indici():
    for n,nome in IX.items():
        i,_,v=rda(n);y=v[:,0];k=np.isfinite(y)&(y>0);yield dict(id='ix:'+n,nome=nome,sim='indice',tipo='indici',fonte='qrm',gg=i[k],o=None,h=None,l=None,c=y[k],v=None)
    i,c,v=rda('crypto')
    for j,n in enumerate(['Bitcoin','Ethereum','Litecoin','XRP']):
        y=v[:,j];k=np.isfinite(y)&(y>0);yield dict(id='cr:'+c[j],nome=n,sim='criptovaluta',tipo='cripto',fonte='qrm',gg=i[k],o=None,h=None,l=None,c=y[k],v=None)
def cambi():
    d=pd.read_csv(T+'datasets_exchange-rates_main_data_daily.csv',parse_dates=['Date']);P={}
    for k,(n,s,inv) in FXP.items():
        x=d[d.Country==k].dropna().drop_duplicates('Date').set_index('Date')['Exchange rate'].astype(float);x=x[x>0]
        P[s]=(n,x if not inv else 1/x) # P = unità per dollaro
    # verso della colonna: nel file sono unità per dollaro per tutti? si controlla
    print({s:round(float(x.iloc[-1]),4) for s,(n,x) in P.items()},file=sys.stderr)
    return P
def futures(solo=None):
    B=R+'pysystemtrade/data/futures/'
    for k,(n,t) in F.items():
        if solo and k not in solo: continue
        d=pd.read_csv(B+f'adjusted_prices_csv/{k}.csv');d.columns=['t','p'];d.t=pd.to_datetime(d.t);d=d.dropna().sort_values('t')
        g=d.t.dt.normalize();w=g.dt.dayofweek;g=g+pd.to_timedelta(np.where(w==6,1,0),'D');d=d[w!=5];g=g[w!=5]
        a=d.groupby(g).p.agg(['first','max','min','last','size'])
        m=pd.read_csv(B+f'multiple_prices_csv/{k}.csv',usecols=['DATETIME','PRICE']).dropna();m.DATETIME=pd.to_datetime(m.DATETIME);mp=m.groupby(m.DATETIME.dt.normalize()).PRICE.last()
        yield dict(id='fu:'+k,nome=n,sim='future',tipo=t,fonte='pst',gg=giorno(a.index),o=a['first'].values,h=a['max'].values,l=a['min'].values,c=a['last'].values,v=None,nn=a['size'].values,vero=(giorno(mp.index),mp.values))
def altri():
    for f,n,s in [('oil-prices_main_data_wti-daily','Petrolio americano (WTI)','a pronti'),('oil-prices_main_data_brent-daily','Petrolio Brent','a pronti'),('natural-gas_main_data_daily','Gas naturale','a pronti')]:
        d=pd.read_csv(T+f'datasets_{f}.csv').dropna();d.columns=['t','p'];d=d[d.p>0];d.t=pd.to_datetime(d.t);yield dict(id='en:'+f.split('_')[-1]+f[:3],nome=n,sim=s,tipo='materie',fonte='eia',gg=giorno(d.t),o=None,h=None,l=None,c=d.p.values.astype(float),v=None)
    d=pd.read_csv(T+'datasets_finance-vix_main_data_vix-daily.csv').dropna();d.columns=[x.lower() for x in d.columns];d.date=pd.to_datetime(d.date);o,h,l,c=[d[x].values.astype(float) for x in ['open','high','low','close']];h=np.maximum.reduce([o,h,l,c]);l=np.minimum.reduce([o,h,l,c]);yield dict(id='vx:VIX',nome='Paura a Wall Street (VIX)',sim='indice',tipo='indici',fonte='vix',gg=giorno(d.date),o=o,h=h,l=l,c=c,v=None)
