import rdata,sys,numpy as np,datetime as dt,warnings
warnings.filterwarnings('ignore')
import os;R=os.environ.get('RACCOLTA','.')+'/rep/qrmdata/data/'
def leggi(n):
    p=rdata.parser.parse_file(R+n+'.rda')
    def ty(o):return o.info.type.name
    # pairlist: nome->oggetto
    o=p.object;val=o.value[0]
    at={}
    a=val.attributes
    while a is not None and ty(a)=='LIST':
        t=a.tag; 
        while ty(t)=='REF': t=t.referenced_object
        at[t.value.value.decode()]=a.value[0];a=a.value[1]
    dim=[int(x) for x in at['dim'].value];ix=np.array(at['index'].value,float);dn=at['dimnames'].value[1]
    cols=[x.value.decode() for x in dn.value]
    v=np.array(val.value,float).reshape(dim[::-1]).T
    if ix.max()>1e6: ix=ix/86400
    return np.floor(ix+.01).astype(int),cols,v
if __name__=='__main__':
    for n in ['EURSTX_const','FTSE_const','HSI_const','DAX','CAC','FTSE','SMI','NIKKEI','HSI','EURSTOXX','SP500','NASDAQ','DJ','SSEC','CSI','VIX','GOLD','crypto']:
        i,c,v=leggi(n);e=dt.date(1970,1,1);print(n,v.shape,e+dt.timedelta(int(i[0])),e+dt.timedelta(int(i[-1])),np.isnan(v).mean().round(2),v[-1][:4], c[60:] if n[0]=='F' else '')
