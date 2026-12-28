#!/usr/bin/env python3
"""Prepara una città per games/tassista dai dati di Overture Maps (strade di OpenStreetMap, ODbL).
Uso: citta.py <cartella dei parquet> <uscita> <nome> x0 y0 x1 y1 <uscita di Overture>
Servono segment, connector, address, place, building, land, land_use, water, divarea (.parquet) già ritagliati sul riquadro."""
import sys, os, json, math, re, struct, collections as C, unicodedata, time
import pyarrow.parquet as pq, shapely, shapely.wkb as W
from shapely import STRtree
D, OUT, NOME = sys.argv[1:4]; X0, Y0, X1, Y1 = map(float, sys.argv[4:8]); DATA = sys.argv[8]; T0 = time.time()
MX = 111320 * math.cos(math.radians((Y0 + Y1) / 2)); MY = 110574; Q = 2  # mezzo metro
def leggi(n, c): return pq.ParquetFile(f'{D}/{n}.parquet').read(columns=c).to_pylist()
def m(lon, lat): return ((lon - X0) * MX, (Y1 - lat) * MY)   # y verso sud, come sullo schermo
def geo(b): return shapely.transform(W.loads(b), lambda a: __import__('numpy').column_stack([(a[:, 0] - X0) * MX, (Y1 - a[:, 1]) * MY]))
def dico(s): print(f'{time.time()-T0:5.1f}s', s, flush=True)
LARGO, ALTO = (X1 - X0) * MX, (Y1 - Y0) * MY
class B(bytearray):
    def u(s, v):
        v = int(v)
        while v > 127: s.append(v & 127 | 128); v >>= 7
        s.append(v)
    def z(s, v): v = int(v); s.u(v * 2 if v >= 0 else -v * 2 - 1)
    def t(s, x): b = x.encode(); s.u(len(b)); s += b
def norma(s): return re.sub(r'[^A-Z0-9]+', ' ', unicodedata.normalize('NFD', s.upper()).encode('ascii', 'ignore').decode()).strip()
# ---------- grafo
CL = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'unclassified': 5, 'residential': 5, 'living_street': 6, 'pedestrian': 7}
con = {}
for x in leggi('connector', ['id', 'geometry']): p = W.loads(x['geometry']); con[x['id']] = m(p.x, p.y)
def accesso(x):
    a = [1, 1]; auto = x['class'] != 'pedestrian'
    for r in x['access_restrictions'] or []:
        w = r['when'] or {}
        if r['between'] or w.get('during') or w.get('vehicle') or w.get('using'): continue
        md = w.get('mode'); 
        if md and not ({'motor_vehicle', 'vehicle', 'car', 'taxi'} & set(md)): continue
        rec = set(w.get('recognized') or [])
        if r['access_type'] == 'allowed':
            if rec & {'as_private', 'as_permitted', 'as_customer', 'as_disabled', 'as_employee'} and not 'taxi' in (md or []): auto = False
            continue
        h = w.get('heading')
        for k in ([1] if h == 'backward' else [0] if h == 'forward' else [0, 1]): a[k] = 0
    return a if auto else [0, 0]
P = []  # pezzi: (a, b, punti, nome, classe, flag, avanti, indietro, segmento, k)
nomi, idn = [''], {'': 0}
def nome(s):
    s = (s or '').strip()
    if s not in idn: idn[s] = len(nomi); nomi.append(s)
    return idn[s]
SEG = {}; DIV = []
for x in leggi('segment', ['id', 'subtype', 'class', 'names', 'connectors', 'access_restrictions', 'prohibited_transitions', 'road_flags', 'geometry']):
    if x['subtype'] != 'road' or x['class'] not in CL: continue
    fl = {v for f in x['road_flags'] or [] for v in f['values']}
    if fl & {'is_under_construction', 'is_abandoned'}: continue
    g = geo(x['geometry']); L = g.length
    if L < .3: continue
    a = accesso(x); f = ('is_tunnel' in fl) | ('is_bridge' in fl) << 1 | ('is_link' in fl) << 2
    cs = sorted((c['at'], c['connector_id']) for c in x['connectors']); pt = list(g.coords); cum = [0]
    for i in range(1, len(pt)): cum.append(cum[-1] + math.dist(pt[i], pt[i - 1]))
    n = nome((x['names'] or {}).get('primary')); SEG[x['id']] = []
    for (s, ca), (e, cb) in zip(cs, cs[1:]):
        if ca not in con or cb not in con: continue
        mez = [pt[i] for i in range(len(pt)) if s * L + .5 < cum[i] < e * L - .5]
        SEG[x['id']].append(len(P)); P.append([ca, cb, [con[ca], *mez, con[cb]], n, CL[x['class']], f, a[0], a[1]])
    for r in x['prohibited_transitions'] or []:
        w = r['when'] or {}
        if w.get('during') or w.get('vehicle') or (w.get('mode') and not {'motor_vehicle', 'car', 'vehicle'} & set(w['mode'])): continue
        if len(r['sequence']) == 1: DIV.append((x['id'], w.get('heading'), r['sequence'][0]['connector_id'], r['sequence'][0]['segment_id'], r['final_heading']))
dico(f'pezzi {len(P)} nomi {len(nomi)} divieti {len(DIV)}')
# isole: si tiene il più grande gruppo in cui da ogni punto si torna a ogni punto
usc, ent = C.defaultdict(list), C.defaultdict(list)
for p in P:
    if p[6]: usc[p[0]].append(p[1]); ent[p[1]].append(p[0])
    if p[7]: usc[p[1]].append(p[0]); ent[p[0]].append(p[1])
def da(s, G):
    v = {s}; q = [s]
    while q:
        for b in G[q.pop()]:
            if b not in v: v.add(b); q.append(b)
    return v
cx, cy = LARGO / 2, ALTO / 2; seme = min(usc, key=lambda c: math.hypot(con[c][0] - cx, con[c][1] - cy)); buoni = da(seme, usc) & da(seme, ent)
if len(buoni) < len(usc) / 2: sys.exit('gruppo troppo piccolo: scegliere un altro punto di partenza')
for p in P:
    if (p[6] or p[7]) and not (p[0] in buoni and p[1] in buoni): p[6] = p[7] = 0
div = set()
for s, h, c, t, fh in DIV:
    A = [i for i in SEG.get(s, []) if (P[i][1] == c and h != 'backward') or (P[i][0] == c and h != 'forward')]
    Z = [i for i in SEG.get(t, []) if (P[i][0] == c and fh != 'backward') or (P[i][1] == c and fh != 'forward')]
    for a in A:
        for z in Z:
            if a != z: div.add((a, c, z))
# si fondono i pezzi in fila con le stesse qualità
inc = C.defaultdict(list)
for i, p in enumerate(P): inc[p[0]].append(i); inc[p[1]].append(i)
bloc = {c for _, c, _ in div}; vivo = [True] * len(P); mappa = list(range(len(P)))
for c in list(inc):
    l = [i for i in inc[c] if vivo[i]]
    if len(l) != 2 or l[0] == l[1] or c in bloc: continue
    a, b = P[l[0]], P[l[1]]
    if a[3:6] != b[3:6]: continue
    pa = a[2] if a[1] == c else a[2][::-1]; aa, ai = (a[6], a[7]) if a[1] == c else (a[7], a[6]); ia = a[0] if a[1] == c else a[1]
    pb = b[2] if b[0] == c else b[2][::-1]; ba, bi = (b[6], b[7]) if b[0] == c else (b[7], b[6]); fb = b[1] if b[0] == c else b[0]
    if (aa, ai) != (ba, bi) or ia == fb: continue
    vivo[l[1]] = False; mappa[l[1]] = l[0]; P[l[0]] = [ia, fb, pa + pb[1:], a[3], a[4], a[5], aa, ai]
    inc[fb] = [l[0] if i == l[1] else i for i in inc[fb]]; inc[c] = []
def capo(i):
    while mappa[i] != i: i = mappa[i]
    return i
E = [i for i in range(len(P)) if vivo[i]]; E.sort(key=lambda i: (int(P[i][2][0][1] // 400), P[i][2][0][0])); pos = {i: k for k, i in enumerate(E)}
nod, N = {}, []
for i in E:
    for c in P[i][:2]:
        if c not in nod: nod[c] = len(N); N.append(con[c])
b = B(); b.u(len(N)); x = y = 0
for p in N: a, d = round(p[0] * Q), round(p[1] * Q); b.z(a - x); b.z(d - y); x, y = a, d
b.u(len(E)); linee = []; pre = 0
for i in E:
    p = P[i]; g = shapely.LineString(p[2]).simplify(.6); q = list(g.coords); linee.append(g); a = nod[p[0]]
    b.z(a - pre); b.z(nod[p[1]] - a); pre = a; b.u(p[3]); b.append(p[4] | p[5] << 3 | (p[6] > 0) << 6 | (p[7] > 0) << 7); b.u(len(q) - 2); x, y = (round(v * Q) for v in N[a])
    for r in q[1:-1]: u, v = round(r[0] * Q), round(r[1] * Q); b.z(u - x); b.z(v - y); x, y = u, v
dv = {(pos[capo(a)], nod[c], pos[capo(z)]) for a, c, z in div if c in nod}; 
# divieti che lasciano in trappola: sono errori dei dati. Si tolgono quelli sul confine fra ciò da cui si esce e il resto
VA = [(P[i][6] > 0, P[i][7] > 0) for i in E]; CAPI = [(nod[P[i][0]], nod[P[i][1]]) for i in E]; ND = C.defaultdict(list)
for k, (a, c) in enumerate(CAPI): ND[a].append(2 * k); ND[c].append(2 * k + 1)
def uscite(z, D):
    n = CAPI[z >> 1][1 - (z & 1)]; R = [o for o in ND[n] if o >> 1 != z >> 1 and VA[o >> 1][o & 1] and (z >> 1, n, o >> 1) not in D]
    return R + ([z ^ 1] if VA[z >> 1][1 - (z & 1)] else [])
for giro in range(12):
    AV = {z: uscite(z, dv) for k in range(len(E)) for z in (2 * k, 2 * k + 1) if VA[k][z & 1]}; IN = C.defaultdict(list)
    for z, l in AV.items():
        for o in l: IN[o].append(z)
    s0 = next(z for n in [nod[seme]] for z in ND[n] if VA[z >> 1][z & 1]); f, t = da(s0, AV), da(s0, IN); via_ = set()
    for a, c, z in dv:
        for A in (2 * a, 2 * a + 1):
            if VA[a][A & 1] and CAPI[a][1 - (A & 1)] == c:
                for Z in (2 * z, 2 * z + 1):
                    if VA[z][Z & 1] and CAPI[z][Z & 1] == c and ((A not in t and Z in t) or (A in f and Z not in f)): via_.add((a, c, z))
    dico(f'archi {len(AV)} fuori {sum(1 for z in AV if z not in f or z not in t)} divieti tolti {len(via_)}')
    if not via_: break
    dv -= via_
b.u(len(dv))
for a, c, z in sorted(dv): b.u(a); b.u(c); b.u(z)
dico(f'nodi {len(N)} vie {len(E)} divieti {len(dv)} byte {len(b)}')
# ---------- quartieri, parchi grandi, acqua
def anelli(g, tol, minimo):
    for q in getattr(g, 'geoms', [g]):
        if q.geom_type == 'Polygon' and q.area > minimo:
            s = q.simplify(tol)
            if s.geom_type == 'Polygon' and not s.is_empty: yield [[round(a), round(c)] for a, c in s.exterior.coords[:-1]]
riq = shapely.box(0, 0, LARGO, ALTO); quart = []
for x in leggi('divarea', ['subtype', 'names', 'geometry']):
    if x['subtype'] in ('macrohood', 'neighborhood') and x['names'] and not re.search(r' [IVXL]+$', x['names']['primary']):
        g = geo(x['geometry']).buffer(0).intersection(riq)
        for r in anelli(g, 12, 20000): quart.append([x['names']['primary'], r])
aree = []; fini = []
for x in leggi('land_use', ['class', 'geometry']):
    k = {'park': 0, 'garden': 0, 'cemetery': 0, 'grass': 0, 'nature_reserve': 0, 'recreation_ground': 0, 'plaza': 2, 'pedestrian': 2, 'pitch': 0}.get(x['class'])
    if k is None: continue
    g = geo(x['geometry'])
    if g.geom_type in ('Polygon', 'MultiPolygon'):
        g = g.buffer(0); fini.append((k, g))
        if k == 0 and g.area > 25000: aree += [[0, r] for r in anelli(g.intersection(riq), 6, 9000)]
for x in leggi('water', ['class', 'geometry', 'names']):
    g = geo(x['geometry'])
    if g.geom_type in ('Polygon', 'MultiPolygon') and x['class'] != 'swimming_pool' and g.area > 60:
        g = g.buffer(0); fini.append((1, g))
        if g.area > 9000: aree += [[1, r] for r in anelli(g.intersection(riq), 4, 5000)]
        # le isole nel fiume
dico(f'quartieri {len(quart)} aree {len(aree)}')
# ---------- dettagli a riquadri di 1 km
L = 1000; TX, TY = math.ceil(LARGO / L), math.ceil(ALTO / L); R = [[[] for _ in range(6)] for _ in range(TX * TY)]
def riqu(x, y): i, j = int(x // L), int(y // L); return R[j * TX + i] if 0 <= i < TX and 0 <= j < TY else None
guida = [k for k, i in enumerate(E) if P[i][6] or P[i][7]]; alb = STRtree([linee[k] for k in guida])
def vicino(g, d): return len(alb.query(g, predicate='dwithin', distance=d)) > 0
for k, g in fini:
    x0, y0, x1, y1 = g.bounds
    for j in range(max(0, int(y0 // L)), min(TY, int(y1 // L) + 1)):
        for i in range(max(0, int(x0 // L)), min(TX, int(x1 // L) + 1)):
            for r in anelli(g.intersection(shapely.box(i * L - 1, j * L - 1, (i + 1) * L + 1, (j + 1) * L + 1)), 1.2, 25): R[j * TX + i][0].append((k, r))
ne = 0
for x in leggi('building', ['height', 'num_floors', 'class', 'subtype', 'geometry', 'is_underground', 'names']):
    if x['is_underground'] or x['class'] in ('roof',): continue
    g = geo(x['geometry'])
    if g.geom_type == 'MultiPolygon': g = max(g.geoms, key=lambda q: q.area)
    if g.area < 25 or not vicino(g, 42): continue
    c = g.representative_point(); t = riqu(c.x, c.y)
    if t is None: continue
    h = x['height'] or (x['num_floors'] or 0) * 3.3 or 12; ch = x['class'] in ('church', 'cathedral', 'chapel', 'monastery', 'synagogue', 'mosque') or x['subtype'] == 'religious'
    s = g.simplify(1.1)
    if s.geom_type == 'Polygon': t[1].append((ch, min(31, max(1, round(h / 3))), [[round(a * Q), round(d * Q)] for a, d in s.exterior.coords[:-1]])); ne += 1
na = 0
for x in leggi('land', ['class', 'geometry']):
    if x['class'] != 'tree': continue
    g = geo(x['geometry'])
    if g.geom_type == 'Point' and vicino(g, 40) and riqu(g.x, g.y) is not None: riqu(g.x, g.y)[2].append((g.x, g.y)); na += 1
# civici legati alla via con lo stesso nome
perN = C.defaultdict(list)
for i, n in enumerate(nomi):
    if n: perN[norma(n)].append(i)
PREP = {'DI', 'DEL', 'DELLA', 'DEI', 'DEGLI', 'DELLE', 'DELL', 'DE', 'D', 'DA', 'S', 'SAN', 'SANTA'}
def ridotto(s): w = s.split(); return ' '.join([w[0], *sorted(q for q in w[1:] if q not in PREP and len(q) > 1)]) if w else ''
perR = C.defaultdict(list)
for k, l in perN.items(): perR[ridotto(k)] += l
nc = no = 0; visti = set(); mancano = C.Counter()
for x in leggi('address', ['street', 'number', 'geometry']):
    if not x['street'] or not x['number']: continue
    q = W.loads(x['geometry']); px, py = m(q.x, q.y); t = riqu(px, py); num = re.match(r'(\d+)\s*[/ -]?\s*([A-Za-z]?)', x['number'])
    if t is None or not num or not int(num[1]) or int(num[1]) > 9999: continue
    k = norma(x['street']); ids = perN.get(k) or perR.get(ridotto(k)); nc += 1
    if not ids: mancano[k] += 1; no += 1
    v = (int(num[1]), num[2].upper(), k)
    if (v, int(px // 15), int(py // 15)) in visti: continue
    visti.add((v, int(px // 15), int(py // 15))); pt = shapely.Point(px, py)
    if not vicino(pt, 45): continue
    t[3].append((px, py, v[0], ord(v[1]) - 64 if v[1] else 0, ids[0] if ids else 0))
dico(f'palazzi {ne} alberi {na} civici {nc} senza via {no} {mancano.most_common(8)}')
CAT = {'farmacia': ('pharmacy',), 'super': ('supermarket', 'grocery_store'), 'bar': ('bar', 'cafe', 'coffee_shop'), 'ristorante': ('restaurant', 'pizzeria', 'italian_restaurant', 'pizza_restaurant'), 'albergo': ('hotel',), 'banca': ('bank', 'bank_or_credit_union', 'banks'), 'posta': ('post_office',), 'chiesa': ('church', 'catholic_church', 'church_cathedral', 'christian_place_of_worship', 'place_of_worship'), 'scuola': ('school', 'elementary_school', 'high_school', 'middle_school', 'public_school'), 'ospedale': ('hospital',), 'museo': ('museum', 'art_museum', 'history_museum'), 'monumento': ('monument', 'landmark_and_historical_building', 'historic_site', 'historical_landmark'), 'teatro': ('theater', 'theatre', 'movie_theater', 'performing_arts_venue'), 'metro': ('metro_station', 'subway_station', 'train_station'), 'benzina': ('gas_station', 'fuel_station'), 'libreria': ('bookstore',), 'gelato': ('ice_cream_shop', 'gelato_shop'), 'mercato': ('farmers_market', 'public_market')}
INV = {c: i for i, l in enumerate(CAT.values()) for c in l}; ns = C.Counter(); gia = set(); altri = C.Counter()
for x in sorted(leggi('place', ['names', 'basic_category', 'taxonomy', 'confidence', 'operating_status', 'geometry']), key=lambda x: -(x['confidence'] or 0)):
    if (x['confidence'] or 0) < .77 or not x['names'] or x['operating_status'] in ('permanently_closed', 'temporarily_closed'): continue
    tx = x['taxonomy'] or {}; k = next((INV[c] for c in [tx.get('primary'), x['basic_category'], *reversed(tx.get('hierarchy') or [])] if c in INV), None)
    if k is None: altri[x['basic_category']] += 1; continue
    n = x['names']['primary'].strip(); q = W.loads(x['geometry']); px, py = m(q.x, q.y); t = riqu(px, py)
    if list(CAT)[k] == 'ospedale' and not re.search('ospedal|policlin|clinica|hospital|umberto|gemelli', n, re.I): continue
    if t is None or not 2 < len(n) < 46 or not re.search('[A-Za-z]{2}', n) or (int(px // 25), int(py // 25), k) in gia or not vicino(shapely.Point(px, py), 45): continue
    gia.add((int(px // 25), int(py // 25), k)); t[4].append((px, py, k, n)); ns[list(CAT)[k]] += 1
dico(f'insegne {dict(ns)}'); dico(altri.most_common(30))
d = B(); ind = []
for j in range(TY):
    for i in range(TX):
        ox, oy = i * L * Q, j * L * Q; t = R[j * TX + i]; ind.append(len(d))
        if not any(t): continue
        d.u(len(t[0]))
        for k, r in t[0]:
            d.append(k); d.u(len(r)); x, y = ox, oy
            for a, c in r: d.z(a * Q - x); d.z(c * Q - y); x, y = a * Q, c * Q
        d.u(len(t[1])); x, y = ox, oy
        for ch, h, r in t[1]:
            d.append(h | (32 if ch else 0)); d.u(len(r))
            for a, c in r: d.z(a - x); d.z(c - y); x, y = a, c
        for k in (2, 3, 4):
            l = sorted(t[k], key=lambda v: (int(v[1] // 40), v[0])); d.u(len(l)); x, y = ox, oy
            for v in l:
                a, c = round(v[0] * Q), round(v[1] * Q); d.z(a - x); d.z(c - y); x, y = a, c
                if k == 3: d.u(v[2]); d.append(v[3]); d.u(v[4])
                if k == 4: d.append(v[2]); d.t(v[3])
ind.append(len(d)); assert len(t) == 6
os.makedirs(OUT, exist_ok=True)
open(f'{OUT}/strade.bin', 'wb').write(b); open(f'{OUT}/dettagli.bin', 'wb').write(d)
json.dump({'nome': NOME, 'dati': DATA, 'q': Q, 'largo': round(LARGO), 'alto': round(ALTO), 'nomi': nomi, 'quartieri': quart, 'aree': aree, 'cat': list(CAT), 'lato': L, 'tx': TX, 'ty': TY, 'ind': ind}, open(f'{OUT}/citta.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for f in ('strade.bin', 'dettagli.bin', 'citta.json'): print(f, os.path.getsize(f'{OUT}/{f}'))
