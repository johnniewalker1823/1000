// Volti tridimensionali generati da zero: una testa descritta da una quarantina di numeri, resa con luce, pelle, capelli. Nessuna foto, nessun modello esterno.
import { rng, clamp } from './util.js';
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
const FS = `#version 300 es
precision highp float; precision highp int;
uniform vec2 R; uniform float F[64]; uniform vec3 PEL, CAP, OCC, VES, VE2, SFO, LUC; uniform vec4 POSA; uniform vec4 LUZ; uniform float SEME;
out vec4 o;
#define f(i) F[i]
float h1(vec3 p){ p = fract(p*.3183099+vec3(.1,.17,.13)); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ns(vec3 x){ vec3 i=floor(x), g=fract(x); g=g*g*(3.-2.*g); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),g.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),g.x),g.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),g.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),g.x),g.y),g.z); }
float fb(vec3 p){ return ns(p)*.5+ns(p*2.03)*.25+ns(p*4.1)*.125+ns(p*8.3)*.0625; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float ell(vec3 p,vec3 r){ float k0=length(p/r),k1=length(p/(r*r)); return k0*(k0-1.)/k1; }
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){ vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(r1,r2,h); }
mat2 ro(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
// palpebra: altezza dell'apertura in un punto dell'occhio
float ch(float x,float w){ float t=clamp(1.-x*x/(w*w),0.,1.); return pow(t,.62); }
vec3 occhioC(){ return vec3(.278*f(3),.0+f(4),.665+f(5)); }
float testa(vec3 p){
  float as=f(40)*p.x; vec3 q=vec3(abs(p.x),p.y+as*.03,p.z);
  float d=ell(q-vec3(0,.33,-.16),vec3(.775*f(0),.86*f(1),.97));
  float fr=ell(q-vec3(0,-.20,.13),vec3(.625*f(2),.93,.74)); d=smin(d,fr,.22);
  float jx=.43*f(6), cy=-.99*f(7);
  float ja=cap(q,vec3(jx,-.55*f(8),.06),vec3(.10*f(9),cy+.02,.60),.17,.14); d=smin(d,ja,.24);
  d=smin(d,ell(q-vec3(0,cy+.02,.655+f(10)),vec3(.17*f(9),.13,.14)),.16);
  d=smin(d,ell(q-vec3(.40*f(11),-.20,.545),vec3(.17,.12,.17)*f(12)),.22);
  d=smin(d,ell(q-vec3(.33,-.52,.50),vec3(.18,.22,.18)*f(13)),.24);
  d=smin(d,cap(q,vec3(.07,.205,.80+f(14)),vec3(.44,.215,.62+f(14)),.06,.05),.17);
  vec3 e=occhioC();
  d=smax(d,-ell(q-vec3(e.x,.03+f(4),e.z+.285),vec3(.215,.135,.17)),.15);
  // naso
  float ny=-.385*f(15), nz=.985+f(16);
  float na=cap(q,vec3(0,.10,.785+f(17)),vec3(0,ny+.045,nz-.02),.052*f(18),.078*f(19));
  na=smin(na,length(q-vec3(0,ny+.015,nz))-.083*f(19),.07);
  na=smin(na,cap(q,vec3(0,-.10,.86+f(17)*.6+f(20)),vec3(0,-.12,.86+f(17)*.6+f(20)),.05*f(18),.05*f(18)),.10);
  na=smin(na,ell(q-vec3(.098*f(21),ny-.012,nz-.125),vec3(.058,.062,.088)),.045);
  d=smin(d,na,.085);
  d=smax(d,-ell(q-vec3(.052*f(21),ny-.082,nz-.075),vec3(.027,.040,.046)),.022);
  // bocca
  float my=-.665*f(22), mz=.775+f(23), mw=.215*f(24)*(1.+f(41)*.16), sor=f(41);
  float cu=q.x*q.x*(1.1*sor-.25+f(42)); float yy=q.y-my-cu;
  d=smin(d,ell(q-vec3(0,my+.02,mz-.10),vec3(.27,.19,.17)),.14);
  float lx=clamp(1.-q.x*q.x/(mw*mw),0.,1.); float arco=.018*exp(-pow((q.x-.055)/.045,2.))-.008*exp(-pow(q.x/.03,2.));
  float zb=mz+.050-q.x*q.x*1.55;
  float su=length(vec2((yy-.030*f(25)-arco*.6)*1.15,(q.z-zb)*.95))-.047*f(25)*sqrt(lx)-.004;
  float gi=length(vec2((yy+.044*f(26))*1.05,(q.z-zb+.006)))-.057*f(26)*sqrt(lx)-.002;
  float bx=max(q.x-mw,0.); su=length(vec2(max(su,0.),bx))+min(su,0.); gi=length(vec2(max(gi,0.),bx))+min(gi,0.);
  d=smin(d,su,.045); d=smin(d,gi,.045);
  float ap=f(43)*lx; d=smax(d,-(length(vec2(yy*1.0,(q.z-zb-.045)*.45))-.0095-ap*.05+max(q.x-mw*.97,0.)),.018);
  d=smax(d,-(length(q-vec3(mw+.022,my+cu*0.+mw*mw*(1.1*sor-.25+f(42)),mz-.045))-.012),.06);
  d+= .012*exp(-pow(q.x/.022,2.))*smoothstep(my+.05,my+.11,q.y)*smoothstep(ny-.06,ny-.12,q.y)*step(.5,q.z);
  // fossetta del mento
  d+= f(27)*.03*exp(-dot((q-vec3(0,cy+.03,.80)).xy,(q-vec3(0,cy+.03,.80)).xy)/.0016)*step(.4,q.z);
  // pieghe: naso-labiali, borse, zampe di gallina, fronte
  float eta=f(28); if(q.z>.1){ vec2 a=vec2(.135*f(21),ny+.03),b=vec2(mw+.095,my-.02); vec2 pa=q.xy-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); float dl=length(pa-ba*h-vec2(.035*sin(h*3.14),0.)); d+= (.010+.024*eta+.016*sor)*exp(-dl*dl/.0011)*sin(clamp(h*1.1+.15,0.,1.)*3.0);
    float bo=length((q.xy-vec2(e.x,-.150+f(4)))/vec2(.135,.045)); d-= (.004+.016*eta)*exp(-bo*bo*1.6); float bo2=length((q.xy-vec2(e.x+.01,-.205+f(4)-.0))/vec2(.15,.022)); d+=(.003+.012*eta)*exp(-bo2*bo2);
    d+= eta*.0065*smoothstep(.30,.42,q.y)*smoothstep(.86,.7,q.y)*pow(.5+.5*sin(q.y*52.+sin(q.x*5.)*1.3+ns(p*6.)*2.),6.)*smoothstep(.55,.2,q.x);
    d+= (eta*.007+sor*.003)*smoothstep(e.x+.17,e.x+.21,q.x)*smoothstep(e.x+.36,e.x+.24,q.x)*pow(.5+.5*sin((q.y-f(4))*70.-(q.x-e.x)*sign(q.y-f(4))*18.),5.)*smoothstep(.14,.04,abs(q.y-f(4)));
    d+= eta*.007*exp(-pow((q.x-.045)/.012,2.))*smoothstep(.12,.18,q.y)*smoothstep(.30,.24,q.y); }
  // palpebre
  vec3 ep=q-e; float ew=.166*f(29); vec2 ex=vec2(ep.x,ep.y-ep.x*f(30)); float ape=f(44); float up=.060*f(31)*ape*ch(ex.x+.012,ew), lo=-.050*f(31)*mix(1.,ape,.35)*ch(ex.x-.012,ew)+f(41)*.010; float dis=length(ep);
  float gu=abs(dis-.187)-.013; float fe=max(ex.y-up,lo-ex.y); gu=smax(gu,-fe,.012); d=smin(d,gu,.04); d=max(d,-max(fe,abs(dis-.19)-.06)); 
  d+= .011*f(32)*exp(-pow((ex.y-up-.030)/.0085,2.))*smoothstep(ew+.06,ew-.03,abs(ex.x))*step(.4,q.z);
  // orecchie
  vec3 r=q-vec3(.745*f(0)+.03,-.03+f(33),-.10); r.xz=ro(-.38-f(34))*r.xz; r.yz=ro(.16)*r.yz; float es=f(35);
  float or_=ell(r-vec3(.045,.03,-.03),vec3(.040,.215*es,.125*es)); or_=smin(or_,ell(r-vec3(.035,-.165*es,.03),vec3(.035,.062*f(36),.055)),.06);
  float tor=length(vec2(length((r-vec3(.06,.035,-.03)).yz/vec2(.185*es,.100*es))-1.,(r.x-.066)*7.))*.10-.016; or_=smax(or_,-ell(r-vec3(.105,.0,.0),vec3(.055,.125*es,.062*es)),.03); or_=smin(or_,tor,.02); or_=smin(or_,ell(r-vec3(.05,-.03,.085),vec3(.022,.04,.022)),.03); d=smin(d,or_,.045);
  // collo
  float co=cap(p,vec3(0,-.62,-.20),vec3(0,-1.9,-.42),.40*f(37),.44*f(37)); co=smin(co,cap(q,vec3(.40,-.55,-.28),vec3(.10,-1.62,-.02),.05,.05),.26); if(f(38)>0.) co=smin(co,ell(p-vec3(0,-1.30,.10),vec3(.055,.09,.08)*f(38)),.09); d=smin(d,co,.13);
  return d; }
float spalle(vec3 p){ vec3 q=vec3(abs(p.x),p.yz); float d=cap(q,vec3(.25,-1.74,-.44),vec3(1.5*f(39),-2.20,-.46),.33,.32); d=smin(d,ell(q-vec3(0,-2.52,-.32),vec3(1.32*f(39),.95,.62)),.3); float sc=f(45); d=smax(d,-(length(vec2(p.x,(p.y+1.45)*.62))-.40-sc*.10),.05*1.); if(f(46)>.5){ float c=abs(cap(p,vec3(0,-1.45,-.30),vec3(0,-1.85,-.36),.50*f(37)+.02,.60))-.035; c=max(c,p.y+1.40+.18*smoothstep(-.3,.5,p.z)); c=max(c,-(abs(p.x)-.05-max(0.,(-1.55-p.y))*.35+step(p.z,.0)*-5.)); d=smin(d,c,.04);} return d; }
// linea dell'attaccatura: positivo dove ci sono capelli
float attac(vec3 p){ float x=abs(p.x), y=p.y; float hl=.735+f(47)-.32*x*x-.11*f(48)*smoothstep(.16,.42,x)*-1.*0. + f(48)*.16*smoothstep(.10,.36,x)*smoothstep(.62,.40,x); float fz=smoothstep(-.10,.42,p.z); float lat=.735-.0*x; float side=mix(-.55,hl,fz); 
  bool lu=f(50)>1.5&&f(50)<2.5; if(lu&&f(56)<.01){ float pa=f(54)*.22, u=max(0.,abs(p.x-pa)-.03)*.60/(.62-sign(p.x-pa)*pa); hl=min(hl+.05,hl+.12-.9*u-2.2*max(0.,u-.24)); } if(lu&&f(56)>.01) hl-=2.4*max(0.,x-.36); float te=lu?0.:smoothstep(.50,.66,x); float sy=mix(hl, -.16+max(0.,p.z-.06)*2.8, te); float an=mix(-.62,sy,smoothstep(-.28,-.02,p.z)); return y-an; }
// coordinata di traverso alle ciocche: pettinati indietro, di lato, o cadenti dalla riga
vec2 ciocca(vec3 p){ float s=f(50); if(s<1.5||s>2.5){ float g=f(54)*.75+ (s<1.5?.35*sin(SEME):0.); vec2 k=ro(g)*vec2(p.x,p.z-.1); float su=smoothstep(.25,.75,p.y); return vec2(mix(atan(p.z+.15,abs(p.x)+.001)*.75*sign(p.x)+p.y*.35,k.x*1.15,su)+ (s<1.5?.10*sin(p.y*4.+SEME+p.x*2.):0.),k.y+p.y); } return vec2(atan(p.x-f(54)*.25,p.z+.25),p.y); }
float capelli(vec3 p,out float st){ st=0.; float s=f(50); if(s<.5) return 9.; vec3 q=vec3(abs(p.x),p.yz); float L=f(51); float vol=f(52); float h=attac(p);
  vec3 c=p-vec3(0,.33,-.16); float cre=smoothstep(-.02,.24,h); float lt=s<1.5?mix(.35,1.,smoothstep(-.05,.62,p.y)):1.; float sp=(.018+(.045+vol)*cre)*lt+ (s<1.5?vol*1.1*smoothstep(.55,1.05,p.y):0.); float base=ell(c,vec3(.775*f(0),.86*f(1),.97))-sp; float d=9.; float ric=f(53);
  float pi=0.; if(ric>.01){ vec3 z=p*(5.5+ric*5.); pi=(fb(z)-.45)*.22*ric+(ns(z*2.6)-.5)*.05*ric; } else { vec2 an=ciocca(p); pi=(ns(vec3(an.x*9.,an.y*1.4,SEME))-.5)*(s<1.5?.060:.050)+(ns(vec3(an.x*30.,an.y*2.2,SEME+3.))-.5)*.026+(ns(vec3(an.x*85.,an.y*3.,SEME+5.))-.5)*.012; }
  d=smax(base+pi,-(h+pi*.6+ (ns(vec3(ciocca(p).x*30.,p.y*2.,SEME))-.5)*.10),.035);
  if(s>1.5&&s<2.5){ // lunghi o caschetto
    float gi=-.35-1.35*L; float w=.70+vol; vec3 k=p-vec3(0,0,-.30); float lat=ell(vec3(k.x,(k.y-.05)*(k.y>.05?.60:mix(.42,.30,L)),k.z),vec3((.80*f(0)+.07+vol)*(1.+.10*L*smoothstep(0.,-1.2,p.y)),.62,.70+vol)); lat=smax(lat+pi,gi-p.y+(ns(p*vec3(20.,2.,20.))-.5)*.14,.06); float viso=length(vec2(p.x*(1.),0.))-(.60*f(2)+.02+f(55)*.10); float av=smax(-(viso),-(p.z-.02+.3*smoothstep(-.6,-1.2,p.y)*L),.10); lat=smax(lat,-smax(-p.z+.02-.28*L*smoothstep(-.7,-1.2,p.y),(abs(p.x)-(.585*f(2)+f(55)*.06+.10*smoothstep(-.4,-1.1,p.y))),.05),.05); d=smin(d,lat,.10); }
  if(s>2.5&&s<3.5){ d=smin(d,ell(p-vec3(0,.72+f(55)*.5,-.98),vec3(.30,.30,.28))+pi*.6,.05); } // raccolti
  if(s>3.5&&s<4.5){ d=smin(d,cap(p,vec3(0,.45,-1.10),vec3(.25*f(54)+.45,-.95,-.75),.20,.12)+pi,.06); } // coda
  if(f(56)>.01){ // frangia
    float fy=.30+.22*(1.-f(56)); vec3 k=p-vec3(0,.33,-.12); float fr=ell(k,vec3(.70*f(0)+.06,.90,1.015+.02)); fr=smax(fr+pi*.6,fy-p.y+(p.x-f(54)*.3)*.10*f(54)+(ns(vec3(p.x*22.,0.,SEME))-.5)*.12,.03); fr=smax(fr,-(p.z-.15),.05); fr=smax(fr,abs(p.x)-.74,.05); d=smin(d,fr,.05); }
  st=pi; return d; }
float radice(vec3 p){ return (f(50)>1.5&&f(50)<2.5?smoothstep(.25,.5,p.y):1.)*smoothstep(-.10,.05,attac(p)+(ns(p*vec3(34.,9.,34.)+SEME)-.5)*.16); }
float barba(vec3 p){ // quanto pelo in questo punto della pelle
  vec3 q=vec3(abs(p.x),p.yz); float my=-.665*f(22), cy=-.99*f(7); if(p.z<-.02||q.x>.74) return 0.; float b=smoothstep(-.40,-.56,q.y-.55*max(0.,q.x-.36)-.10*smoothstep(.2,.0,q.x)*0.)*smoothstep(-1.36,-1.12,q.y); b=max(b,smoothstep(.50,.58,q.x)*smoothstep(-.02,-.14,q.y)*smoothstep(-1.2,-1.,q.y)*smoothstep(.40,.25,p.z)); float ba=smoothstep(-.455*f(15),-.50*f(15),q.y)*smoothstep(my-.02,my+.03,q.y)*smoothstep(.30,.22,q.x); float lip=length(vec2(q.x/(.235*f(24)),(q.y-my+.01)/.085)); float t=f(58); float men=smoothstep(.26,.18,q.x)*smoothstep(my-.06,my-.12,q.y)*smoothstep(-1.3,-1.12,q.y);
  float r= t<.5?max(b,ba):t<1.5?ba:max(ba*smoothstep(.30,.2,q.x),men); return r*smoothstep(.92,1.10,lip); }
float occhiali(vec3 p){ if(f(60)<.5) return 9.; vec3 q=vec3(abs(p.x),p.yz); vec3 e=occhioC(); vec3 k=q-vec3(max(e.x,.27)+.02,-.02,.965+f(14)*.7-.10*q.x*q.x); float w=f(61),h=f(62); vec2 dd=abs(k.xy)-vec2(w,h)+f(63); float rr=length(max(dd,0.))+min(max(dd.x,dd.y),0.)-f(63); float t=.013+f(59)*.012; float d=length(vec2(rr,k.z))-t; d=min(d,cap(q,vec3(0,.02,.985+f(14)*.7),vec3(max(e.x,.27)+.02-w,.02,.955+f(14)*.7),t*.9,t*.9)); d=min(d,cap(q,vec3(max(e.x,.27)+.02+w,.03,.88+f(14)*.7),vec3(.80*f(0)+.02,.05,-.05),t*1.1,t*.9)); return d; }
vec2 mondo(vec3 p,out float st){ st=0.; float t=testa(p); vec2 r=vec2(t,1.); float b=f(57); if(b>.25&&t<.2){ float q=barba(p); float l=(b-.25)*.16*q; float n=fb(p*vec3(24.,11.,24.)); r.x-=l*(.55+n); if(q>.45&&b>.5) r.y=1.; }
  vec3 e=occhioC(); vec3 q=vec3(abs(p.x),p.y+f(40)*p.x*.03,p.z); float ey=length(q-e)-.172; if(ey<r.x) r=vec2(ey,2.);
  if(p.y<-1.0){ float s=spalle(p); if(s<r.x) r=vec2(s,4.); } if(f(50)>.5){ float c=capelli(p,st); if(c<r.x) r=vec2(c,3.); } float g=occhiali(p); if(g<r.x) r=vec2(g,5.); return r; }
vec3 nor(vec3 p,float e){ float s; vec2 k=vec2(1,-1); return normalize(k.xyy*mondo(p+k.xyy*e,s).x+k.yyx*mondo(p+k.yyx*e,s).x+k.yxy*mondo(p+k.yxy*e,s).x+k.xxx*mondo(p+k.xxx*e,s).x); }
float omb(vec3 p,vec3 l){ float r=1.,t=.03,s; for(int i=0;i<26;i++){ float h=mondo(p+l*t,s).x; r=min(r,9.*h/t); t+=clamp(h,.025,.16); if(r<.005||t>2.6) break; } r=clamp(r,0.,1.); return r*r*(3.-2.*r); }
float occ(vec3 p,vec3 n){ float a=0.,w=1.,s; for(int i=1;i<6;i++){ float d=.045*float(i); a+=(d-mondo(p+n*d,s).x)*w; w*=.72; } return clamp(1.-1.9*a,0.,1.); }
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-R)/R.y; vec3 ta=vec3(0,-.27,0); float yaw=POSA.x,pit=POSA.y; mat2 A=ro(yaw),B=ro(pit),Cc=ro(POSA.z); uv=Cc*uv; float dist=7.2; vec3 ro_=vec3(0,0,dist), rd=normalize(vec3(uv*1.72,-dist*1.0)); 
  rd.yz=B*rd.yz; ro_.yz=B*ro_.yz; rd.xz=A*rd.xz; ro_.xz=A*ro_.xz; ro_+=ta; ro_.y*=1.13; rd.y*=1.13;
  vec3 L=normalize(LUZ.xyz); L.xz=A*L.xz; float tm=dist-1.9,st=0.; vec2 h=vec2(9.,0.); vec3 p; bool pr=false; for(int i=0;i<110;i++){ p=ro_+rd*tm; h=mondo(p,st); if(h.x<.0009*1.){ pr=true; break; } tm+=h.x*.72; if(tm>dist+3.) break; } if(!pr&&h.x<.01&&tm<dist+3.) pr=true;
  vec2 s2=gl_FragCoord.xy/R; vec3 bg=SFO*(1.05-.55*length(s2-vec2(.5+LUZ.x*.12,.62)))+ (fb(vec3(s2*4.,SEME))-.45)*.05; vec3 col=bg;
  if(pr){ vec3 n=nor(p,h.y==3.?.006:.0022); vec3 v=-rd; vec3 q=vec3(abs(p.x),p.y+f(40)*p.x*.03,p.z); if(h.y==1.){ vec3 w=p*vec3(46.,60.,46.); float a=ns(w)+.5*ns(w*2.1); vec3 gg=vec3(ns(w+vec3(.35,0,0))+.5*ns(w*2.1+vec3(.6,0,0))-a,ns(w+vec3(0,.35,0))+.5*ns(w*2.1+vec3(0,.6,0))-a,ns(w+vec3(0,0,.35))+.5*ns(w*2.1+vec3(0,0,.6))-a); n=normalize(n-gg*(.10+.16*f(28))); } float so=omb(p+n*.012,L), ao=occ(p,n); float nl=dot(n,L); vec3 li=LUC*1.32; vec3 amb=mix(vec3(.10,.085,.08),vec3(.27,.30,.34),n.y*.5+.5)*LUZ.w; vec3 L2=normalize(vec3(-L.x,.15,.55)); float fil=max(0.,dot(n,L2)*.6+.4)*.17*LUZ.w; vec3 H=normalize(L+v); float fre=pow(1.-max(0.,dot(n,v)),4.);
    if(h.y==1.){ vec3 e=occhioC(); float my=-.665*f(22),mw=.215*f(24)*(1.+f(41)*.16),ny=-.385*f(15); vec3 a=mix(PEL,vec3(dot(PEL,vec3(.33))),.16)*vec3(1.,.97,1.02); float sc=dot(PEL,vec3(.33)); float fro=smoothstep(-.1,.4,p.z);
      float mac=fb(p*5.+SEME)-.45; a*=1.+mac*.30; a*=mix(vec3(1),vec3(1.05,.93,.90),smoothstep(.45,.62,ns(p*13.+SEME))*.5); float ro1=exp(-dot(q.xy-vec2(.40,-.27),q.xy-vec2(.40,-.27))/.035)*.8+exp(-dot(q-vec3(0,ny,1.),q-vec3(0,ny,1.))/.022)*.9+smoothstep(.70,.85,q.x)*.9*step(p.y,.3)+exp(-dot(q.xy-vec2(0,-.98*f(7)),q.xy-vec2(0,-.98*f(7)))/.03)*.25; a*=mix(vec3(1),vec3(1.10,.80,.76),clamp(ro1,0.,1.)*(.35+f(49)*.5)*fro);
      float oc=exp(-pow(length((q.xy-e.xy-vec2(-.02,-.075))/vec2(.17,.07)),2.)); a*=mix(vec3(1),vec3(.80,.70,.74),oc*(.35+.45*f(28))*fro); float pal=exp(-pow(length((q.xy-e.xy-vec2(0,.055))/vec2(.16,.055)),2.)); a*=mix(vec3(1),vec3(.86,.74,.72),pal*.6*fro);
      // pori, lentiggini, macchie
      float nr=length((q-vec3(.056*f(21),ny-.070,.985+f(16)-.05))/vec3(.036,.028,.06)); a*=1.-.80*smoothstep(1.15,.55,nr); float por=ns(p*62.)*.6+ns(p*120.)*.4; a*=.90+.20*por; if(f(49)>.6){ float le=smoothstep(.70,.80,ns(p*30.+SEME))*smoothstep(.62,.1,length((q.xy-vec2(.18,-.16))/vec2(.55,.26))); a*=mix(vec3(1),vec3(.74,.58,.46),le*(f(49)-.6)*2.2*fro);} float md=length(p-vec3(sin(SEME)*.38,-.22+cos(SEME*1.7)*.38,.70+.1*cos(SEME))); 
      // labbra
      float sor=f(41); float yy=q.y-my-q.x*q.x*(1.1*sor-.25+f(42)); float lx=sqrt(clamp(1.-q.x*q.x/(mw*mw*1.03),0.,1.)); float arc=.018*exp(-pow((q.x-.055)/.045,2.))-.010*exp(-pow(q.x/.03,2.)); float lu=smoothstep(.012,-.006,yy-(.082*f(25)*lx+arc*lx))*smoothstep(-.012,.006,yy+.112*f(26)*lx)*step(q.x,mw*1.03)*smoothstep(0.,.12,lx)*step(.5,p.z); vec3 lc=PEL*vec3(.80,.40,.40)+vec3(.02,.0,.005); lc*=.90+.18*ns(vec3(q.x*90.,yy*8.,1.)); a=mix(a,lc,lu*.85); a*=1.-.72*exp(-pow(yy/.0085,2.))*step(q.x,mw*1.02)*step(.5,p.z);
      // sopracciglia
      vec2 b=q.xy-vec2(e.x-.17,.185+f(4)+f(30+0)*.0+F[43]*0.); float bx=b.x/.36; float by=b.y-(.052*sin(clamp(bx,0.,1.)*2.5)*(1.)-.012)-POSA.w*.03*(1.-bx); float bt=(.040+.022*f(32))*mix(1.,.38,smoothstep(.35,1.,bx))*mix(.62,1.,smoothstep(-.02,.15,bx)); float dens=smoothstep(bt,bt*.35,abs(by))*smoothstep(-.03,.07,bx)*smoothstep(1.04,.86,bx)*fro; float pe=ns(vec3((q.x*1.0-by*1.1)*85.,by*24.,SEME)); float br=dens*smoothstep(.34,.80,pe*.75+dens*.55); a=mix(a,min(CAP*.5,PEL*.30),clamp(br*(.55+.40*f(32)),0.,.95));
      // ciglia
      vec3 ep=q-e; float ew=.166*f(29); vec2 ex=vec2(ep.x,ep.y-ep.x*f(30)); float up=.060*f(31)*f(44)*ch(ex.x+.012,ew),lo=-.050*f(31)*mix(1.,f(44),.35)*ch(ex.x-.012,ew)+f(41)*.010; float cg=smoothstep(.013+f(48)*0.,.002,abs(ex.y-up-.006))*step(abs(ex.x),ew*1.06); a*=1.-cg*(f(38)>0.?.55:.85)*fro; a*=1.-.30*smoothstep(.012,.002,abs(ex.y-lo+.004))*step(abs(ex.x),ew)*fro;
      // barba e rasatura
      float ba=barba(p); float pb=ns(p*vec3(95.,60.,95.)); if(f(57)>0.){ float k=clamp(f(57)*3.2,0.,1.); a=mix(a,mix(PEL*.52,CAP*.75,k),ba*clamp(.30+f(57)*2.6,0.,1.)*mix(.75+.25*pb,smoothstep(.15,.6,pb+f(57)),.6)); }
      // rasati: ombra dei capelli
      if(f(51)<-.5||f(50)<.5){ float t=attac(p); float ra=smoothstep(-.02,.09,t+(ns(p*18.)-.5)*.06); float calvo=f(50)<.5&&f(51)>-.5?smoothstep(.62,.30,p.y+p.z*.15):1.; a=mix(a,mix(PEL*.55,CAP,.62),ra*calvo*f(52+0)*0.+ra*calvo*.72*(.65+.35*pb)); }
      if(f(50)>.5) a=mix(a,mix(PEL*.4,CAP,.75),radice(p)*(.55+.45*ns(p*vec3(80.,20.,80.)))*.92); float w=.28; float dif=clamp((nl+w)/(1.+w),0.,1.); vec3 sss=vec3(smoothstep(-.20,.95,nl),smoothstep(-.10,.98,nl),smoothstep(-.06,1.,nl)); float s0=mix(so,1.,.0); vec3 ds=sss*vec3(mix(so,1.,.09),mix(so,1.,.03),so); vec3 lig=li*ds+ (amb+fil)*mix(vec3(ao*ao*.7,ao*ao*.5,ao*ao*.45),vec3(1),ao); col=a*lig; float ol=.55+.45*exp(-q.x*q.x/.10)*smoothstep(-1.1,-.2,p.y); ol*=1.-.6*ba*step(.3,f(57)); float sp=pow(max(0.,dot(n,H)),26.)*.16+pow(max(0.,dot(n,H)),90.)*.14; sp*=.7+.6*por; col+=li*sp*so*ol+fre*.10*(amb+li*.2*so)*ao; col+=li*lu*pow(max(0.,dot(n,H)),60.)*.22*so; 
    } else if(h.y==2.){ vec3 e=occhioC(); float sg=sign(p.x); vec3 c=vec3(sg*e.x,e.y-f(40)*p.x*.03,e.z); vec3 d=normalize(p-c); vec3 gz=normalize(vec3(0,0,1)); vec3 cam=normalize(ro_-c); gz=normalize(mix(vec3(0,0,1),cam,.86)+vec3(sg*.045,0.,0.)); float an=acos(clamp(dot(d,gz),-1.,1.)); float ri=.435; vec3 sc=vec3(.62,.58,.55)*(1.-.25*smoothstep(.5,1.1,an)); sc=mix(sc,vec3(.80,.55,.50),smoothstep(.55,1.25,an)*.6); vec3 t1=normalize(cross(gz,vec3(0,1,0))),t2=cross(t1,gz); float ag=atan(dot(d,t2),dot(d,t1)); vec3 ir=OCC*(.62+.9*ns(vec3(ag*9.,an*7.,SEME))*smoothstep(.0,.35,an)); ir=mix(ir,OCC*1.5+.03,smoothstep(.26,.17,an)*.35); ir*=1.-.72*smoothstep(ri-.09,ri,an); ir=mix(ir,vec3(.012),smoothstep(.165,.135,an)); vec3 a=mix(ir,sc,smoothstep(ri-.02,ri+.035,an)); float up=smoothstep(.0,.075,p.y-c.y+.02); vec3 n2=d; float s3=mix(.35,1.,so); col=a*(li*max(0.,dot(n2,L)*.8+.2)*s3+amb*ao+fil)*(1.-.52*up); vec3 rf=reflect(-v,normalize(mix(d,gz,.35))); col+=li*smoothstep(.965,.985,dot(rf,L))*.9*mix(.4,1.,so); col+=vec3(.5,.55,.6)*smoothstep(.93,.99,dot(rf,normalize(vec3(-L.x,.5,.8))))*.12;
    } else if(h.y==3.){ vec2 an=ciocca(p); bool ind=f(50)<1.5||f(50)>2.5; vec3 dir=ind&&f(53)<.01?normalize(mix(vec3(0.,-.5,-1.),vec3(sin(f(54)*.75+.35*sin(SEME)),.25-.9*smoothstep(.2,-.6,p.z),-1.),smoothstep(.25,.75,p.y))):f(53)>.01?normalize(vec3(ns(p*9.)-.5,ns(p*9.+5.)-.5,ns(p*9.+9.)-.5)):normalize(vec3(p.x*.55,-.35-1.1*smoothstep(.95,.1,p.y),p.z*.30)); vec3 T=normalize(dir-n*dot(dir,n)); float fi=f(53)>.01?fb(p*26.):ns(vec3(an.x*62.,an.y*3.,SEME))*.55+ns(vec3(an.x*140.,an.y*5.,SEME+7.))*.45; T=normalize(T+n*(fi-.5)*.55); float th=dot(T,H), s1=pow(sqrt(max(0.,1.-th*th)),42.), s22=pow(sqrt(max(0.,1.-pow(dot(normalize(T+n*.18),H),2.))),14.); vec3 a=mix(CAP,vec3(dot(CAP,vec3(.33))),.22)*(.35+.95*fi)*(1.+(fb(p*3.+SEME)-.45)*.4); float df=clamp(nl*.7+.3,0.,1.); col=a*(li*df*mix(so,1.,.08)+(amb+fil)*ao*ao); col+=li*(s1*.10+s22*.22*(CAP+.03)*2.)*(.45+fi*.8)*so*smoothstep(-.1,.4,nl); col*=.45+.55*ao;
    } else if(h.y==4.){ vec3 a=VES; float te=ns(p*vec3(70.,70.,70.)); a*=.88+.2*te+ (fb(p*vec3(3.,1.5,3.))-.45)*.35; if(f(46)>.5&&abs(p.x)<.05+max(0.,(-1.55-p.y))*.35&&p.z>0.) a=VE2*(.9+.15*te); col=a*(li*clamp(nl*.85+.15,0.,1.)*so+(amb+fil)*ao);
    } else { vec3 a=VE2*0.+vec3(.03,.028,.03)+vec3(f(59)<.3?.35:.0,f(59)<.3?.28:.0,f(59)<.3?.16:.0); col=a*(li*max(0.,nl)*so+amb*ao)+li*pow(max(0.,dot(n,H)),70.)*.7*so+amb*fre*.4; }
    if(f(60)>.5&&p.z>.3){ vec3 e=occhioC(); float tt=(.965-ro_.z)/rd.z; vec3 g=ro_+rd*tt; vec2 dd=abs(vec2(abs(g.x)-(max(e.x,.27)+.02),g.y+.02))-vec2(f(61),f(62))+f(63); float rr=length(max(dd,0.))+min(max(dd.x,dd.y),0.)-f(63); if(rr<0.){ col*=.95; float ri=smoothstep(.10,.0,abs(g.x*.7*sign(g.x)+g.y-.02-.26*sign(LUZ.x)*0.-.18)-.03)*.035; col+=ri*li*.6; } } }
  col*=LUZ.w>0.?1.:1.; col=col*1.02; col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col=mix(col,col*col*(3.-2.*col),.12); col+=(h1(vec3(gl_FragCoord.xy,SEME))-.5)*.022; o=vec4(col,1.); }`;
let gl, U, cv, rotto = false, prog = null, par = null;
// Il disegnatore va preparato dalla scheda grafica e può volerci qualche secondo: si avvia in disparte e lo schermo non si blocca.
// pronta() dice se si può già disegnare; se il telefono non sa dirlo, il primo disegno aspetta come prima.
function monta() { try { cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false }); if (!gl) throw 0; const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, P = prog = gl.createProgram(); par = gl.getExtension('KHR_parallel_shader_compile'); gl.attachShader(P, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(P, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); U = null; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; }); } catch (e) { rotto = true; console.warn('facce', e); } }
export const fredda = () => !U && !rotto;
export function pronta() { if (rotto) return true; if (!gl) monta(); return rotto || !!U || !par || gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR) !== false; }
function avvia(w, h) {
  if (rotto) return false; if (!gl) monta(); if (rotto) return false; if (!U) { try { const P = prog; if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P) || 'programma non valido'); gl.useProgram(P); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); U = {}; for (const n of ['R', 'F', 'PEL', 'CAP', 'OCC', 'VES', 'VE2', 'SFO', 'LUC', 'POSA', 'LUZ', 'SEME']) U[n] = gl.getUniformLocation(P, n); } catch (e) { rotto = true; console.warn('facce', e); return false; } }
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); return true;
}
const lin = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), g = (r, s = 1) => { let a = 0; for (let i = 0; i < 4; i++) a += r(); return (a - 2) * s; };
export const PELLI = ['#f1cdb4', '#ecc3a6', '#e2b392', '#d9a37f', '#c98f69', '#b57a54', '#9a6342', '#7d4d33', '#5f3826', '#482a1d'], CAPELLI = { neri: '#17120f', 'castano scuro': '#2e1d13', castani: '#4d3120', 'castano chiaro': '#75502f', biondi: '#a98245', 'biondo chiaro': '#cdb07a', rossi: '#6b3a22', grigi: '#7f7c78', bianchi: '#cfccc6' }, OCCHI = { marroni: '#3b2212', nocciola: '#5b4020', verdi: '#4b5d38', azzurri: '#5a7f9c', grigi: '#6e7c84' };
// la persona: tratti che non cambiano mai (T) e quelli che possono cambiare da un giorno all'altro
export function volto(r, o = {}) {
  const donna = o.donna ?? r() < .5, eta = o.eta ?? clamp(.12 + Math.abs(g(r, .55)) + r() * .25, 0, 1), tono = o.tono ?? Math.min(9, Math.floor(Math.abs(g(r, 3.4)) + r() * 2.4)), m = donna ? 0 : 1, c = tono >= 6 ? 'neri' : tono >= 4 ? r.pick(['neri', 'neri', 'castano scuro']) : eta > .78 ? r.pick(['grigi', 'grigi', 'bianchi', 'castani']) : r.pick(['neri', 'castano scuro', 'castano scuro', 'castani', 'castani', 'castano chiaro', 'biondi', 'biondo chiaro', 'rossi']);
  const q = { donna, eta: donna ? eta * .8 : eta, tono, c, oc: tono >= 4 ? 'marroni' : r.pick(['marroni', 'marroni', 'nocciola', 'verdi', 'azzurri', 'grigi']), seme: r() * 90 + 1, ric: r() < (tono > 5 ? .85 : .24) ? .4 + r() * .6 : 0, T: { cra: 1 + g(r, .035), alt: 1 + g(r, .05), lar: 1 + g(r, .07) + m * .02, occ: 1 + g(r, .06), oy: g(r, .022), oz: g(r, .03) - m * .012, mas: 1 + g(r, .13) + m * .10 - .04, men: 1 + g(r, .06) + m * .025 - .01, ang: 1 + g(r, .15), mla: 1 + g(r, .30) + m * .18 - .05, msp: g(r, .05), zyx: 1 + g(r, .06), zig: 1 + g(r, .16), gua: 1 + g(r, .16) - eta * .08, arc: g(r, .02) + m * .025 - .014, nlu: 1 + g(r, .12), nsp: g(r, .055) + m * .012, nra: g(r, .035), nla: 1 + g(r, .22) + m * .10 + tono * .035, npu: 1 + g(r, .16) + m * .05 + tono * .02, gob: g(r, .030) + m * .006, nar: 1 + g(r, .16) + tono * .045 + m * .05, boc: 1 + g(r, .045), bsp: g(r, .025), bla: 1 + g(r, .13) + m * .03, lsu: clamp(1 + g(r, .34) - m * .12 + tono * .05, .45, 1.9), lgi: clamp(1 + g(r, .26) - m * .06 + tono * .04, .5, 1.8), fos: r() < .16 ? r() : 0, ola: 1 + g(r, .09), oin: .06 + g(r, .13), oap: 1 + g(r, .17) - m * .05 - eta * .07, pie: clamp(.7 + g(r, .5), .1, 1.4), ory: g(r, .035), ors: g(r, .22), orl: 1 + g(r, .12) + eta * .06 + m * .03, orb: 1 + g(r, .3), col: 1 + g(r, .06) + m * .10 - .10, ada: m * clamp(.8 + g(r, .5), 0, 1.5), spa: 1 + g(r, .06) + m * .06 - .05, asi: g(r, .8), att: g(r, .06), ste: m * clamp(r() * .5 + eta * .8, 0, 1.3), len: r() } };
  if (donna) for (const [k, v] of [['mas', -.12], ['men', -.045], ['ang', .03], ['mla', -.16], ['arc', -.022], ['nsp', -.018], ['nla', -.12], ['npu', -.10], ['nar', -.05], ['nlu', -.05], ['lsu', .22], ['lgi', .16], ['oap', .13], ['ola', .06], ['col', -.13], ['pie', -.15], ['gua', .07], ['spa', -.06], ['lar', -.02], ['zig', .08], ['ste', 0]]) q.T[k] += v;
  return q;
}
// quanto due persone si somigliano: 0 identiche, 1 lontane. mescola() crea un sosia
export function mescola(a, b, k) { const q = { ...a, T: { ...a.T }, seme: a.seme + 7.3 }; for (const i in a.T) q.T[i] = a.T[i] + (b.T[i] - a.T[i]) * k; if (k > .6) { q.oc = b.oc; } if (k > .8) { q.c = b.c; q.tono = b.tono; } return q; }
const VEST = ['#2b3140', '#7a2f2f', '#d9d4c6', '#35523f', '#1c1c20', '#8a7550', '#4c6a8c', '#b8a48c', '#5b3a58', '#a8482c', '#6d7274'];
// lo stato di una sera: vestiti, pettinatura, occhiali, barba. Lo stesso per tutta la serata, poi può cambiare
export function aspetto(r, p, o = {}) { const lung = p.donna ? r.pick([0, .15, .35, .6, .9, 1]) : 0, s = p.donna ? r.pick([1, 2, 2, 2, 2, 3, 4]) : p.T.ste > .95 && r() < .8 ? 0 : r.pick([1, 1, 1, 1, 1, r() < .3 ? 2 : 1, 0]); return { st: s, L: s === 0 ? (p.T.ste > .95 ? 0 : -1) : s === 2 && !p.donna ? .12 : lung, vol: s === 1 ? (p.donna ? .03 : .005) + r() * .05 : .02 + r() * .05, ric: p.ric || 0, riga: r.pick([-1, 0, 0, 1]), fra: p.donna && r() < .3 ? .5 + r() * .5 : 0, via: r(), barba: p.donna ? 0 : r.pick([0, .02, .04, .08, .16, r() < .5 ? .4 : 0, r() < .4 ? .7 : .03]), btipo: r.pick([0, 0, 0, 1, 2]), occh: r() < .22 + p.eta * .25 ? 1 : 0, ow: .165 + r() * .035, oh: .10 + r() * .05, orr: .03 + r() * .08, ofo: r(), ves: r.pick(VEST), ve2: r.pick(['#e8e4da', '#cfd6dc', '#2a2a2e', '#b8c4d0']), col: r() < .4 ? 1 : 0, sco: r() * (p.donna ? 1 : .4), ...o }; }
// lo scatto: angolo, luce, espressione
export const LUCI = { studio: [[.55, .65, .75], '#fff2e4', .85, '#5b6468'], ingresso: [[.35, .8, .65], '#ffe2bd', .85, '#2a2320'], fredda: [[-.5, .7, .7], '#dfeaff', .8, '#3a4650'], strada: [[-.7, .7, .5], '#ffd6a4', .6, '#14171d'], neon: [[.75, .3, .55], '#ffb8c8', .55, '#231c2c'], tessera: [[.22, .55, .9], '#fffaf4', .72, '#a9b4ba'] };
export function scatto(r, o = {}) { const k = o.varia ?? 1; return { yaw: g(r, .42) * k, pit: g(r, .16) * k, rol: g(r, .07) * k, luce: r.pick(['studio', 'ingresso', 'fredda', 'strada', 'neon']), sor: clamp(g(r, .7) * k + .1, -.25, 1), ape: clamp(1 + g(r, .22) * k, .55, 1.25), boc: r() < .15 * k ? r() * .6 : 0, sop: g(r, .7) * k, ...o }; }
export const TESSERA = { yaw: 0, pit: 0, rol: 0, luce: 'tessera', sor: 0, ape: 1, boc: 0, sop: 0 };
let qual = 1.7;
export function foto(p, a, s, w0 = 240, h0 = 300) {
  const w = Math.round(w0 * qual), h = Math.round(h0 * qual), t0 = performance.now(); if (!avvia(w, h)) return null; const T = p.T, F = new Float32Array(64), v = [T.cra, T.alt, T.lar, T.occ, T.oy, T.oz, T.mas, T.men, T.ang, T.mla, T.msp, T.zyx, T.zig, T.gua, T.arc, T.nlu, T.nsp, T.nra, T.nla, T.npu, T.gob, T.nar, T.boc, T.bsp, T.bla, T.lsu, T.lgi, T.fos, p.eta, T.ola, T.oin, T.oap, T.pie, T.ory, T.ors, T.orl, T.orb, T.col, T.ada, T.spa, T.asi * .5, s.sor, g(() => .5), s.boc, s.ape, a.sco, a.col, T.att, T.ste * .6, T.len, a.st, a.L, a.vol, a.ric, a.riga, a.via, a.fra, a.barba, a.btipo, a.ofo, a.occh, a.ow, a.oh, a.orr]; F.set(v); const L = LUCI[s.luce]; gl.uniform2f(U.R, w, h); gl.uniform1fv(U.F, F); gl.uniform3fv(U.PEL, lin(PELLI[p.tono])); gl.uniform3fv(U.CAP, lin(CAPELLI[a.tinta || p.c])); gl.uniform3fv(U.OCC, lin(OCCHI[p.oc])); gl.uniform3fv(U.VES, lin(a.ves)); gl.uniform3fv(U.VE2, lin(a.ve2)); gl.uniform3fv(U.SFO, lin(s.sfondo || L[3])); gl.uniform3fv(U.LUC, lin(L[1])); gl.uniform4f(U.POSA, s.yaw, s.pit, s.rol, s.sop); gl.uniform4f(U.LUZ, ...L[0], L[2]); gl.uniform1f(U.SEME, p.seme); gl.drawArrays(gl.TRIANGLES, 0, 3); const o = document.createElement('canvas'); o.width = w0; o.height = h0; const c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, w0, h0); c.getImageData(0, 0, 1, 1); const ms = performance.now() - t0; if (foto.n = (foto.n || 0) + 1, foto.n > 1 && ms > 420 && qual > 1 && !foto.fissa) qual = 1; return o;
}
// tratti stabili in parole: quanto una persona si scosta dalla media del suo sesso
const NT = [['lar', 'viso largo', 'viso stretto'], ['men', 'mento lungo', 'mento corto'], ['mla', 'mento largo', 'mento a punta'], ['msp', 'mento sporgente', 'mento sfuggente'], ['mas', 'mascella larga', 'mascella stretta'], ['zig', 'zigomi sporgenti', 'zigomi piatti'], ['gua', 'guance piene', 'guance scavate'], ['occ', 'occhi distanti', 'occhi ravvicinati'], ['oap', 'occhi grandi', 'occhi piccoli'], ['oin', 'occhi all’insù', 'occhi all’ingiù'], ['nlu', 'naso lungo', 'naso corto'], ['nar', 'narici larghe', 'narici strette'], ['nla', 'naso largo', 'naso sottile'], ['gob', 'gobba sul naso', 'naso incavato'], ['ors', 'orecchie a sventola', 'orecchie attaccate'], ['orl', 'orecchie grandi', 'orecchie piccole'], ['bla', 'bocca larga', 'bocca piccola'], ['lsu', 'labbro superiore pieno', 'labbro superiore sottile'], ['lgi', 'labbro inferiore pieno', 'labbro inferiore sottile'], ['pie', 'sopracciglia folte', 'sopracciglia sottili'], ['spa', 'spalle larghe', 'spalle strette']];
let ME; const medie = () => ME ||= [true, false].map(d => { const r = rng(9), L = Array.from({ length: 400 }, () => volto(r, { donna: d }).T); return Object.fromEntries(NT.map(([k]) => { const m = L.reduce((a, t) => a + t[k], 0) / 400; return [k, [m, Math.sqrt(L.reduce((a, t) => a + (t[k] - m) ** 2, 0) / 400)]]; })); });
const zeta = p => { const M = medie()[p.donna ? 0 : 1]; return NT.map(([k, a, b]) => [(p.T[k] - M[k][0]) / M[k][1], a, b]); };
export const tratti = (p, n = 3) => [...(p.T.fos > .4 ? ['fossetta sul mento'] : []), ...zeta(p).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])).map(([z, a, b]) => z > 0 ? a : b)].slice(0, n);
// che cosa distingue b da a: «naso più largo», «occhi più ravvicinati»
export function differenze(a, b, n = 3) { const A = zeta(a), B = zeta(b); return NT.map(([k, x, y], i) => [B[i][0] - A[i][0], x, y]).sort((p, q) => Math.abs(q[0]) - Math.abs(p[0])).slice(0, n).map(([d, x, y]) => { const s = d > 0 ? x : y, m = s.match(/^(gobba sul naso|naso incavato|occhi all.*|orecchie a sventola|orecchie attaccate|mento a punta)$/); return m ? { 'gobba sul naso': 'più gobba sul naso', 'naso incavato': 'naso meno gobbo', 'orecchie a sventola': 'orecchie più sporgenti', 'orecchie attaccate': 'orecchie più attaccate', 'mento a punta': 'mento più stretto' }[s] || s.replace('occhi', 'occhi più') : s.replace(/ (\S+)$/, ' più $1'); }); }
