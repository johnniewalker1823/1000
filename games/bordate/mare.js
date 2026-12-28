// Il mare e la battaglia, senza disegno: si prova a migliaia di scontri con node.
// Le navi nemiche usano la stessa funzione muovi() e gli stessi cannoni di chi gioca. vento.a = direzione VERSO cui soffia.
import { NAVI, PEZZI, BASE, CAPI, MARI, LIVELLI, mezzo } from './dati.js';
import { rng, clamp } from '../../js/util.js';
const { sin, cos, PI, hypot, min, max, atan2, abs, exp, floor, sign } = Math, TAU = PI * 2;
export const RAGGIO = 700, VISTA = 235;
export const giro = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };
// spinta delle vele: ang = angolo fra la prua e il verso del vento (0 in poppa, PI controvento)
export const spinta = (vele, ang) => { const P = PEZZI[vele].pol, q = abs(giro(ang)) / PI * 5, i = min(4, floor(q)); return P[i] + (P[i + 1] - P[i]) * (q - i); };
export const raggio = (o, a) => { const n = o.f.length, q = ((giro(a) + TAU) % TAU) / TAU * n, i = floor(q) % n; return o.r * (o.f[i] + (o.f[(i + 1) % n] - o.f[i]) * (q - floor(q))); };
const PUNTI = [[1, 0], [.72, 1], [.72, -1], [.3, 1], [.3, -1], [-.2, 1], [-.2, -1], [-.65, 1], [-.65, -1], [-1, 0], [-1, .9], [-1, -.9]];
export const dentro = (e, x, y, piu = 0) => { const X = x - e.x, Y = y - e.y, c = cos(e.a), s = sin(e.a), l = (X * c + Y * s) / (e.L / 2 + piu), w = abs(-X * s + Y * c); if (abs(l) > 1) return false; return w <= mezzo(e.k, l) * e.W / 2 + piu; };
let ID = 0;

export class Mondo {
  // o: { mare, lv, monta, seme, lista: [[nave, pezzo]], capo, scafo, quieto }
  constructor(o) {
    this.o = o; this.r = rng(o.seme || 1); this.lv = o.lv; this.V = LIVELLI[o.lv]; this.mare = MARI[o.mare]; this.k = this.mare.k; this.t = 0; this.ev = []; this.palle = []; this.bombe = []; this.pece = []; this.E = []; this.O = []; this.gorghi = []; this.andate = [];
    this.s = { tiri: 0, colpi: 0, infilate: 0, danni: 0, presi: 0, affondati: 0, resi: 0, alberi: 0 }; this.bottino = 0; this.fine = null; this.abbordo = null;
    const a = this.r() * TAU; this.vento = { a, a0: a, f: this.k === 'tempesta' ? 1.12 : 1, prossimo: 9 + this.r() * 4, poi: null, fase: this.r() * 9 };
    this.p = this.nave('mia', { ...BASE, ...o.monta }, 0, 0, a + (this.r() < .5 ? 1.1 : -1.1), { io: 1, lato: 0 }); if (o.scafo) this.p.scafo = min(this.p.max, o.scafo);
    this.p.vx = cos(this.p.a) * 40; this.p.vy = sin(this.p.a) * 40; this.terreno(); this.raff = Array.from({ length: 3 }, () => ({ x: (this.r() - .5) * 1100, y: (this.r() - .5) * 1100, r: 95 + this.r() * 50 }));
    if (!o.quieto) this.schiera(o.lista || [], o.capo);
  }
  nave(k, monta, x, y, a, più = {}) {
    const N = NAVI[k], e = { id: ++ID, k, L: N.L, W: N.W, x, y, a, w: 0, vx: 0, vy: 0, rotta: a, monta, can: N.can, gira: N.gira, vel: N.vel, ric: [0, 0], coda: [], fuoco: 0, urtoT: 0, colpito: 9, pensaT: this.r() * .2, tratto: .5 + this.r(), micce: [0, 0], ...più };
    const C = PEZZI[monta.cannoni], q = PEZZI[monta.ponte]; if (monta.prua === 'caccia' && e.io) e.can--; e.max = N.scafo * (q.scafo || 1) * (più.robusta || 1) * (e.io ? 1 : this.V.scafo); e.scafo = e.max; e.maxV = e.vele = N.vele * (più.robusta || 1); e.maxC = e.ciurma = N.ciurma; e.alb = N.alb; e.giu = 0;
    e.gira *= PEZZI[monta.vele].gira * (PEZZI[monta.prua].gira || 1); e.tric = C.ric * (q.ric || 1) * (e.io ? 1 : this.V.ric); if (!e.io) e.ric = [1 + this.r() * 2, 1 + this.r() * 2]; e.pruaT = 0; e.pontT = 0; e.morT = 3 + this.r() * 2; return e;
  }
  schiera(lista, capo) {
    const n = lista.length + (capo ? 1 : 0), a0 = this.r() * TAU, L = lista.map(q => typeof q === 'string' ? [q] : q); if (capo) L.unshift([CAPI[capo].nave, null, capo]);
    L.forEach(([k, pezzo, c], i) => {
      const a = a0 + i * TAU / max(3, n) + (this.r() - .5) * .5; let x, y, d = 330 + this.r() * 60 + (NAVI[k].fa === 'lontano' ? 40 : 0), g = 0; do { const A = a + g * .37; x = cos(A) * d; y = sin(A) * d; g++; } while (g < 40 && (this.O.some(o => hypot(o.x - x, o.y - y) < o.r * 1.25 + 70) || this.E.some(e => hypot(e.x - x, e.y - y) < 130)));
      const m = { ...BASE }; if (c) Object.assign(m, CAPI[c].monta); else if (pezzo) m[PEZZI[pezzo].t] = pezzo; if (k === 'galea') { if (!c) m.vele = 'remi'; m.prua = 'rostro'; }
      const C = c && CAPI[c], e = this.nave(k, m, x, y, atan2(-y, -x), { capo: c, pezzo, robusta: C ? C.scafo : 1, ...(C?.can ? { can: C.can } : {}), ...(C?.gira ? { gira: C.gira } : {}) }); e.visto = { x: 0, y: 0, t: 0 }; this.E.push(e); this.ev.push({ t: 'arriva', o: e, x, y });
    });
  }
  // isole, coralli, lastroni, forti, gorghi: ognuno col suo contorno, lo stesso che si disegna
  terreno() {
    const r = this.r, K = { coralli: [['corallo', 9, 44, 40], ['roccia', 2, 40, 26]], forti: [['forte', 2, 62, 10], ['roccia', 5, 36, 30]], nebbia: [['roccia', 9, 30, 30]], tempesta: [['roccia', 5, 34, 26]], ghiacci: [['ghiaccio', 13, 30, 34], ['roccia', 1, 60, 10]], gorghi: [['roccia', 6, 28, 26]] }[this.k];
    if (this.k === 'gorghi') { const a = r() * TAU; for (let i = 0; i < 3; i++) this.gorghi.push({ x: cos(a + i * 2.1) * 330, y: sin(a + i * 2.1) * 330, r: 185, v: i % 2 ? -1 : 1 }); }
    for (const [k, n, rr, dr] of K) for (let i = 0; i < n; i++) for (let g = 0; g < 60; g++) {
      const R = rr + r() * dr, a = r() * TAU, d = k === 'forte' ? 330 + r() * 90 : 170 + r() * (RAGGIO - 250), x = cos(a) * d, y = sin(a) * d; if (this.O.some(o => hypot(o.x - x, o.y - y) < o.r + R + (k === 'ghiaccio' ? 74 : 96)) || this.gorghi.some(q => hypot(q.x - x, q.y - y) < 70 + R) || hypot(x, y) < R + 120) continue;
      const m = k === 'ghiaccio' ? 9 : 13, o = { k, x, y, r: R, f: Array.from({ length: m }, () => .76 + r() * .3), vx: 0, vy: 0, a: r() * TAU, seme: floor(r() * 1e6), id: ++ID }; if (k === 'ghiaccio') { o.vx = (r() - .5) * 14; o.vy = (r() - .5) * 14; o.hp = 22 + R; } if (k === 'forte') { o.hp = o.max = 46; o.ricT = 3 + r() * 3; } this.O.push(o); break;
    }
  }
  e_(t, x, y, o, più) { this.ev.push({ t, x, y, o, ...più }); }
  vede(e, q) { return this.k !== 'nebbia' || q.lampo > 0 || hypot(e.x - q.x, e.y - q.y) < VISTA; }
  corrente(x, y) {
    let cx = 0, cy = 0; for (const g of this.gorghi) { const X = x - g.x, Y = y - g.y, d = hypot(X, Y) || 1; if (d > g.r) continue; const f = 50 * sin(min(1, d / g.r) * PI) ** .8, u = 9 * (1 - d / g.r); cx += (-Y / d * g.v) * f - X / d * u; cy += (X / d * g.v) * f - Y / d * u; }
    const d = hypot(x, y); if (d > RAGGIO) { const f = min(110, (d - RAGGIO) * 2.4); cx -= x / d * f; cy -= y / d * f; } return [cx, cy];
  }
  onda(x, y) { if (this.k !== 'tempesta') return 0; const q = (x * cos(this.vento.a0) + y * sin(this.vento.a0)) / 300 - this.t * .27, z = q - floor(q); return z < .2 ? sin(z / .2 * PI) : 0; }
  andatura(e, a) { const io = e.io, v = e.vele / e.maxV, r = e.monta.vele === 'remi', q = r ? .62 + .38 * v : io ? .52 + .48 * v : .2 + .8 * v; let k = spinta(e.monta.vele, a - this.vento.a) * this.vento.f * q; if (e.scafo < e.max * .45 && !io) k *= .82; for (const g of this.raff) if (hypot(g.x - e.x, g.y - e.y) < g.r) { k *= 1.22; break; } return e.vel * k; }
  muovi(e, dt) {
    const v = hypot(e.vx, e.vy), d = giro(e.rotta - e.a), G = e.gira * (.46 + .54 * min(1, v / 62)); const wt = clamp(d * 2.8, -1, 1) * G; e.w += (wt - e.w) * min(1, dt * 3.4); e.a = giro(e.a + e.w * dt);
    const c = cos(e.a), s = sin(e.a), vm = this.andatura(e, e.a) * (1 - .16 * abs(e.w) / e.gira); let f = e.vx * c + e.vy * s, l = -e.vx * s + e.vy * c; f += (vm - f) * min(1, dt / (vm > f ? 1.5 : 2.6)); l *= exp(-dt * 1.5); e.vx = f * c - l * s; e.vy = f * s + l * c;
    const [cx, cy] = this.corrente(e.x, e.y); let ox = 0, oy = 0; const o = this.onda(e.x, e.y); if (o) { const a = this.vento.a0, k = 58 * o * abs(sin(e.a - a)); ox = cos(a) * k; oy = sin(a) * k; e.ondaT = .3; } e.cx = cx + ox; e.cy = cy + oy; e.x += (e.vx + e.cx) * dt; e.y += (e.vy + e.cy) * dt;
    // ricariche, fuoco, riparazioni
    const cr = e.ciurma / e.maxC, k = dt * (.55 + .45 * cr) * (e.fuoco > 0 ? .75 : 1); for (const i of [0, 1]) if (e.ric[i] > 0) { e.ric[i] -= k; if (e.ric[i] <= 0) { e.ric[i] = 0; if (e.io) this.e_('carico', e.x, e.y, i); } } e.pruaT = max(0, e.pruaT - k); e.pontT = max(0, e.pontT - k); e.colpito += dt; e.urtoT -= dt; e.lampo = max(0, (e.lampo || 0) - dt); e.sicura = max(0, (e.sicura || 0) - dt);
    if (e.fuoco > 0) { e.fuoco -= dt; this.ferisci(e, 2.4 * dt * (e.io ? this.V.danno : 1), 0, .1 * dt, 'fuoco'); } if (e.monta.ponte === 'carpentieri' && e.colpito > 4.5 && !e.resa) e.scafo = min(e.max, e.scafo + dt * (e.io ? 1.8 : 1.1)); if (e.vele < e.maxV * .7) e.vele += dt * e.maxV * (e.io ? .02 : .008);
    if (e.monta.ponte === 'fucilieri') { const A = e.io ? this.E.filter(q => !q.resa) : [this.p]; let b, m = PEZZI.fucilieri.tiro; for (const q of A) { const D = hypot(q.x - e.x, q.y - e.y); if (D < m) { m = D; b = q; } } e.fucT = (e.fucT || 0) - dt; if (b && e.fucT < 0) { e.fucT = .42; this.e_('fucile', e.x, e.y, e, { x2: b.x, y2: b.y }); this.ferisci(b, .25, 0, .8, 'fucile'); } }
    for (const q of e.coda) q.t -= dt; while (e.coda.length && e.coda[0].t <= 0) this.palla(e, e.coda.shift());
  }
  // ---------- cannoni
  palla(e, q) {
    const C = q.C, c = cos(e.a), s = sin(e.a), px = e.x + c * q.s - s * q.w, py = e.y + s * q.s + c * q.w, a = e.a + q.a + (this.r() - .5) * 2 * C.ap + q.err, v = C.v * (.95 + this.r() * .1); this.palle.push({ x: px, y: py, vx: cos(a) * v + e.vx + (e.cx || 0), vy: sin(a) * v + e.vy + (e.cy || 0), v, t: 0, g: C.gitta * (.93 + this.r() * .1), d: 0, C, da: e, dm: q.dm || 1, tipo: q.tipo }); this.e_('sparo', px, py, e, { a, tipo: q.tipo });
  }
  bordata(e, lato, err = 0) { // lato 0 = dritta (+90°), 1 = sinistra
    const tipo = e.monta.cannoni, C = PEZZI[tipo], n = Math.round(e.can * (C.palle || 1)), z = lato ? -1 : 1; for (let i = 0; i < n; i++) { const g = C.palle ? i % e.can : i, s = (.42 - .84 * (e.can > 1 ? g / (e.can - 1) : .5)) * e.L / 2 * .95; e.coda.push({ t: g * .06 + (C.palle ? floor(i / e.can) * .015 : 0), s, w: z * mezzo(e.k, s / (e.L / 2)) * e.W / 2, a: z * PI / 2, C, tipo, err }); } e.coda.sort((a, b) => a.t - b.t); e.ric[lato] = e.tric; e.lampo = 1.6; if (e.io) this.s.tiri += n; this.e_('bordata', e.x, e.y, e, { lato });
  }
  tiroPrua(e, err = 0) { e.coda.push({ t: 0, s: e.L / 2 - 4, w: 0, a: 0, C: PEZZI.lunghi, tipo: 'caccia', err, dm: e.io ? 1.7 : NAVI[e.k].fa === 'sperone' ? 2.4 : 1.4 }); e.pruaT = e.io ? 2.6 : 3.4 * this.V.ric * .8; e.lampo = 1.2; if (e.io) this.s.tiri++; this.e_('bordata', e.x, e.y, e, { lato: 2 }); }
  barile(e) { this.pece.push({ x: e.x - cos(e.a) * (e.L / 2 + 10), y: e.y - sin(e.a) * (e.L / 2 + 10), t: 14, r: 30, da: e, arma: .5 }); e.pontT = e.io ? 4.5 : 7; this.e_('barile', e.x, e.y, e); }
  // di quanto si sbaglierebbe sparando adesso (o fra ant secondi) da quel fianco: null se fuori tiro
  tiro(e, q, lato, ant = 0) {
    const C = lato === 2 ? PEZZI.lunghi : PEZZI[e.monta.cannoni], A = e.a + e.w * ant * .8, a = A + (lato === 2 ? 0 : lato ? -PI / 2 : PI / 2), X = q.x - e.x + (q.vx - e.vx) * ant, Y = q.y - e.y + (q.vy - e.vy) * ant, D = hypot(X, Y), t = D / C.v, ax = X + (q.vx + (q.cx || 0) - e.vx - (e.cx || 0)) * t, ay = Y + (q.vy + (q.cy || 0) - e.vy - (e.cy || 0)) * t, lungo = ax * cos(a) + ay * sin(a), per = -ax * sin(a) + ay * cos(a); if (lungo < 6 || lungo > C.gitta * .97) return null;
    const b = q.a + q.w * (ant + t) * .7 - a, est = abs(sin(b)) * q.L / 2 + abs(cos(b)) * q.W / 2; return { per, est, centro: abs(per) < est * .55 + 3, sb: max(0, abs(per) - est - (lato === 2 ? 0 : e.L * .14) - C.ap * lungo * .4), lungo, fila: abs(cos(b)) };
  }
  // un tocco: spara la bocca da fuoco che ha qualcuno davanti
  spara() {
    const p = this.p, V = this.E.filter(e => !e.resa), F = this.O.filter(o => o.k === 'forte' && o.hp > 0).map(o => ({ x: o.x, y: o.y, vx: 0, vy: 0, a: 0, w: 0, L: 60, W: 60, forte: 1 })), T = [...V, ...F]; let best = null, ang = 9;
    for (const lato of [0, 1]) if (!p.ric[lato]) for (const q of T) { const z = this.tiro(p, q, lato); if (z && (!best || z.sb + z.lungo * .02 < best.v)) best = { lato, v: z.sb + z.lungo * .02, sb: z.sb }; } if (best && best.sb < 14) return this.bordata(p, best.lato), true;
    if (p.monta.prua === 'caccia' && !p.pruaT) for (const q of T) { const z = this.tiro(p, q, 2); if (z && z.sb < 16) return this.tiroPrua(p), true; }
    if (p.monta.ponte === 'pece' && !p.pontT) for (const q of V) if (hypot(q.x - p.x, q.y - p.y) < 210 && abs(giro(atan2(q.y - p.y, q.x - p.x) - p.a)) > 2.2) return this.barile(p), true;
    let l = -1; for (const lato of [0, 1]) if (!p.ric[lato]) for (const q of T) { const d = hypot(q.x - p.x, q.y - p.y), a = abs(giro(atan2(q.y - p.y, q.x - p.x) - p.a - (lato ? -PI / 2 : PI / 2))) + d / 900; if (a < ang) { ang = a; l = lato; } } if (l >= 0 && ang < 1.5) return this.bordata(p, l), true; this.e_('vuoto', p.x, p.y, p, { carico: !p.ric[0] || !p.ric[1] }); return false;
  }
  // ---------- danni
  ferisci(e, scafo, vele = 0, ciurma = 0, come = '') {
    if (e.andata) return; if (e.io) { this.s.danni += scafo; if (e.sicura > 0) return; } e.scafo -= scafo; e.vele = max(0, e.vele - vele); e.ciurma = max(e.io ? e.maxC * .25 : 0, e.ciurma - ciurma); if (come !== 'fuoco' && come !== 'fucile') e.colpito = 0;
    const g = min(e.alb, floor((1 - e.vele / e.maxV) * (e.alb + .35))); if (g > e.giu) { e.giu = g; this.e_('albero', e.x, e.y, e, { n: g }); if (!e.io) this.s.alberi++; } else if (e.io && g < e.giu && e.vele > e.maxV * .68) { e.giu = g; }
    if (e.scafo <= 0) return this.affonda(e); if (!e.io && !e.resa) { if (e.k !== 'brulotto' && e.ciurma <= e.maxC * .12) { e.resa = e.cede = 1; e.micce = [0, 0]; e.coda.length = 0; this.s.resi++; this.e_('resa', e.x, e.y, e); } else if (!e.cede && this.cede(e)) { e.cede = 1; this.e_('cede', e.x, e.y, e); } }
  }
  cede(e) { return e.k !== 'brulotto' && !e.io && (e.resa || e.scafo < e.max * (e.capo ? .4 : .48) || e.ciurma < e.maxC * .45 || e.vele < e.maxV * .25); }
  affonda(e) {
    if (e.andata) return; e.andata = 1; if (e.io) { this.fine = 'persa'; this.e_('persa', e.x, e.y, e); return; } this.s.affondati++; this.bottino += Math.round(NAVI[e.k].peso * 100 * (e.capo ? 3 : 1)); this.e_('affonda', e.x, e.y, e); this.togli(e); if (e.k === 'brulotto') this.scoppio(e);
  }
  togli(e) { this.E = this.E.filter(q => q !== e); this.andate.push({ e, t: 0 }); if (!this.E.length) this.vintaT = this.t; }
  scoppio(e) { this.e_('scoppio', e.x, e.y, 82); for (const q of [this.p, ...this.E]) { const d = hypot(q.x - e.x, q.y - e.y); if (d < 82) { this.ferisci(q, (q.io ? 26 * this.V.danno : 24) * (1.15 - d / 110), 4, 2); q.fuoco = max(q.fuoco, 1.5); } } }
  // fine dell’abbordaggio: vinto = la nave è presa
  esito(vinto) { const e = this.abbordo; this.abbordo = null; if (!e) return; if (vinto) { this.s.presi++; this.bottino += Math.round(NAVI[e.k].peso * 220 * (e.capo ? 3 : 1)); e.andata = 1; this.e_('presa', e.x, e.y, e); this.togli(e); this.p.scafo = min(this.p.max, this.p.scafo + this.p.max * .1); } else { const a = atan2(this.p.y - e.y, this.p.x - e.x); this.ferisci(this.p, 14 * this.V.danno, 0, 6); this.p.vx += cos(a) * 60; this.p.vy += sin(a) * 60; e.vx -= cos(a) * 40; e.vy -= sin(a) * 40; e.ripresa = 7; e.ciurma = max(e.ciurma, e.maxC * .3); this.p.sicura = 1.2; this.e_('respinti', this.p.x, this.p.y, e); } }
  // ---------- un passo
  passo(dt, i = {}) {
    if (this.abbordo) return; this.t += dt; const p = this.p, W = this.vento;
    if (this.k === 'tempesta') { if ((W.prossimo -= dt) < 2.6 && W.poi === null) { W.poi = giro(W.a + (this.r() < .5 ? -1 : 1) * (1 + this.r() * 1.1)); this.e_('salto', p.x, p.y, W.poi); } if (W.prossimo < 0) { const d = giro(W.poi - W.a); W.a = giro(W.a + clamp(d, -2.4 * dt, 2.4 * dt)); if (abs(d) < .03) { W.poi = null; W.a0 += 0; W.prossimo = 10 + this.r() * 5; } } } else W.a = giro(W.a0 + sin(this.t * .06 + W.fase) * .34 - sin(W.fase) * .34);
    for (const g of this.raff) { g.x += cos(W.a) * 44 * dt; g.y += sin(W.a) * 44 * dt; if (hypot(g.x, g.y) > RAGGIO + 160 && g.x * cos(W.a) + g.y * sin(W.a) > 0) { const l = (this.r() - .5) * 1100; g.x = -cos(W.a) * RAGGIO - sin(W.a) * l; g.y = -sin(W.a) * RAGGIO + cos(W.a) * l; } }
    if (!p.andata) { if (i.rotta !== null && i.rotta !== undefined) p.rotta = i.rotta; if (i.fuoco && !this.fine) this.spara(); this.muovi(p, dt); }
    for (const e of [...this.E]) { if (e.andata) continue; if (e.resa) { e.vele = 0; e.rotta = e.a; } else this.guida(e, dt); this.muovi(e, dt); }
    for (const o of this.O) { if (o.vx || o.vy) { o.x += o.vx * dt; o.y += o.vy * dt; if (hypot(o.x, o.y) > RAGGIO - 30) { o.vx = -o.x * .02; o.vy = -o.y * .02; } const v = hypot(o.vx, o.vy); if (v > 14) { o.vx *= 1 - dt * .8; o.vy *= 1 - dt * .8; } } if (o.k === 'forte') this.forte(o, dt); }
    for (let a = 0; a < this.O.length; a++) for (let b = a + 1; b < this.O.length; b++) { const A = this.O[a], B = this.O[b]; if (A.k !== 'ghiaccio' && B.k !== 'ghiaccio') continue; const X = B.x - A.x, Y = B.y - A.y, d = hypot(X, Y) || 1, m = A.r + B.r + 46 - d; if (m > 0) { if (A.k === 'ghiaccio') { A.vx -= X / d * m * dt * .5; A.vy -= Y / d * m * dt * .5; } if (B.k === 'ghiaccio') { B.vx += X / d * m * dt * .5; B.vy += Y / d * m * dt * .5; } } }
    this.urti(dt); this.voli(dt); for (const q of this.andate) q.t += dt; if (this.andate.length) this.andate = this.andate.filter(q => q.t < 5);
    if (!this.E.length && !this.fine && !this.o.quieto && this.t - (this.vintaT || 0) > 1.6 && !this.palle.length) { this.fine = 'vinta'; this.e_('vinta', p.x, p.y); }
  }
  forte(o, dt) {
    if (o.hp <= 0) return; const p = this.p, d = hypot(p.x - o.x, p.y - o.y); if ((o.ricT -= dt) < 0 && d < 370 && !p.andata && this.E.length) { o.ricT = [6.5, 5.2, 4.2][this.lv]; const T = 1.7; this.bombe.push({ x0: o.x, y0: o.y, x: p.x + (p.vx + (p.cx || 0)) * T * (.7 + this.r() * .4), y: p.y + (p.vy + (p.cy || 0)) * T * (.7 + this.r() * .4), t: 0, T, r: 34, d: 11 }); this.e_('mortaio', o.x, o.y, o); }
  }
  urti(dt) {
    const N = [this.p, ...this.E].filter(e => !e.andata);
    for (const e of N) for (const o of this.O) {
      if (hypot(o.x - e.x, o.y - e.y) > o.r * 1.1 + e.L / 2 + 4) continue; const c = cos(e.a), s = sin(e.a); let m = 0, q; for (const [l, w] of PUNTI) { const W = w * mezzo(e.k, l) * e.W / 2, x = e.x + c * l * e.L / 2 - s * W, y = e.y + s * l * e.L / 2 + c * W, X = x - o.x, Y = y - o.y, d = hypot(X, Y) || 1, z = raggio(o, atan2(Y, X)) - d; if (z > m) { m = z; q = [X / d, Y / d, l, x, y]; } } if (!m) continue;
      const [nx, ny, l, x, y] = q, vn = (e.vx + (e.cx || 0) - o.vx) * nx + (e.vy + (e.cy || 0) - o.vy) * ny; if (o.k === 'ghiaccio') { const k = min(1, e.L * e.W / (o.r * o.r * 3)); e.x += nx * m * (1 - k * .6); e.y += ny * m * (1 - k * .6); o.x -= nx * m * k * .6; o.y -= ny * m * k * .6; if (vn < 0) { o.vx += nx * vn * k * .7; o.vy += ny * vn * k * .7; } } else { e.x += nx * m; e.y += ny * m; }
      if (vn < 0) { e.vx -= nx * vn * 1.1; e.vy -= ny * vn * 1.1; if (e.urtoT <= 0 && vn < -14) { e.urtoT = .9; this.ferisci(e, min(12, -vn * (o.k === 'ghiaccio' ? .07 : .13)) * (e.io ? 1 : .8)); this.e_('secca', x, y, e, { f: -vn }); } } const t = -nx * s + ny * c; e.w += clamp(sign(l || 1) * t * 3.2, -3, 3) * dt * (l > -.3 ? 1 : .6);
    }
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const A = N[i], B = N[j]; let dd = hypot(A.x - B.x, A.y - B.y); if (dd > (A.L + B.L) / 2 + 80) continue; let m = 0, q; for (const [a, b, z] of [[A, B, 1], [B, A, -1]]) { const c = cos(a.a), s = sin(a.a), C = cos(b.a), S = sin(b.a); for (const [l, w] of PUNTI) { const W = w * mezzo(a.k, l) * a.W / 2, x = a.x + c * l * a.L / 2 - s * W, y = a.y + s * l * a.L / 2 + c * W, X = x - b.x, Y = y - b.y, L = (X * C + Y * S) / (b.L / 2), T = -X * S + Y * C; if (abs(L) > 1) continue; const h = mezzo(b.k, L) * b.W / 2 - abs(T), k = min(h, (1 - abs(L)) * b.L / 2 + 2); if (k > m) { m = k; const lat = h <= k + .01, g = sign(lat ? T : L) || 1; q = { nx: (lat ? -S * g : C * g) * z, ny: (lat ? C * g : S * g) * z, a, b, l, x, y, lat }; } } }
      // abbordaggio: scafi vicini, uno dei due è chi gioca e l’altro cede
      const e = A.io ? B : null; if (e && e.cede && !e.ripresa && !this.fine && !this.p.andata) { const lancio = PEZZI[this.p.monta.prua].lancio || 13, near = m > 0 || this.vicino(this.p, e, lancio); if (near) { e.aggancio = (e.aggancio || 0) + dt; if (lancio > 20 && !e.tirato) { e.tirato = 1; this.e_('rampino', this.p.x, this.p.y, e); } if (lancio > 20) { const k = 60 * dt / (dd || 1); e.x += (this.p.x - e.x) * k; e.y += (this.p.y - e.y) * k; } if (e.aggancio > (lancio > 20 && m <= 0 ? .55 : .12)) { this.abbordo = e; this.e_('abbordo', (A.x + B.x) / 2, (A.y + B.y) / 2, e); return; } } else e.aggancio = 0; }
      if (e && e.k === 'brulotto' && (m > 0 || this.vicino(this.p, e, 8))) { this.ferisci(e, 999); continue; } if (!m) continue;
      const mA = A.L * A.W, mB = B.L * B.W, kA = mB / (mA + mB), { nx, ny } = q; A.x += nx * m * kA; A.y += ny * m * kA; B.x -= nx * m * (1 - kA); B.y -= ny * m * (1 - kA); const vn = (A.vx - B.vx) * nx + (A.vy - B.vy) * ny; if (vn < 0) { const J = -vn * 1.05; A.vx += nx * J * kA; A.vy += ny * J * kA; B.vx -= nx * J * (1 - kA); B.vy -= ny * J * (1 - kA);
        if (vn < -16 && A.urtoT <= 0 && B.urtoT <= 0) { A.urtoT = B.urtoT = .9; const f = min(95, -vn), chi = q.l > .6 ? q.a : null; for (const [z, w] of [[A, B], [B, A]]) { const per = w === chi, ro = PEZZI[w.monta.prua].urto, base = f * (per ? .12 * (ro || 1) : .06), mio = z === chi && PEZZI[z.monta.prua].urto ? .25 : 1; this.ferisci(z, base * mio * (z.io ? this.V.danno * (per && ro ? .9 : 1) : 1), 1, 1); } this.e_('urto', q.x, q.y, q.a, { f, rostro: chi && !!PEZZI[chi.monta.prua].urto, b: q.b }); } }
    }
    for (const e of this.E) if (e.ripresa) { e.ripresa -= dt; if (e.ripresa <= 0) e.ripresa = 0; }
  }
  vicino(a, b, d) { const c = cos(a.a), s = sin(a.a); for (const [l, w] of PUNTI) { const W = w * mezzo(a.k, l) * a.W / 2; if (dentro(b, a.x + c * l * a.L / 2 - s * W, a.y + s * l * a.L / 2 + c * W, d)) return true; } return false; }
  voli(dt) {
    const N = [this.p, ...this.E].filter(e => !e.andata);
    for (const b of this.palle) {
      b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.d += b.v * dt; if (b.d > b.g) { b.via = 1; if (b.tipo !== 'mitraglia' || this.r() < .5) this.e_('tonfo', b.x, b.y); continue; }
      for (const o of this.O) if (o.k !== 'corallo' && (o.k !== 'forte' || o.hp > 0 || 1)) { const X = b.x - o.x, Y = b.y - o.y, d = hypot(X, Y); if (d < o.r * 1.06 && d < raggio(o, atan2(Y, X)) * (o.k === 'roccia' ? .82 : .9)) { b.via = 1; this.e_('pietra', b.x, b.y, o); if (o.k === 'ghiaccio') { o.hp -= b.C.danno[0] * b.dm; o.vx += b.vx * .02; o.vy += b.vy * .02; if (o.hp <= 0) this.spezza(o); } if (o.k === 'forte' && b.da.io && o.hp > 0) { o.hp -= b.C.danno[0] * b.dm; if (b.da.io) this.s.colpi++; if (o.hp <= 0) { this.bottino += 150; this.e_('fortegiu', o.x, o.y, o); } } break; } } if (b.via) continue;
      for (const e of N) if (e !== b.da && !e.andata && dentro(e, b.x, b.y, 2)) {
        b.via = 1; const v = hypot(b.vx, b.vy), co = (b.vx * cos(e.a) + b.vy * sin(e.a)) / v, fila = abs(co) > .84, k = b.dm * (fila ? 1.75 : 1) * (e.io ? this.V.danno : b.da.io ? 1 : .6), D = b.C.danno; if (b.da.io) { this.s.colpi++; if (fila) this.s.infilate++; } if (b.C.fuoco && this.r() < .5) e.fuoco = min(7, e.fuoco + b.C.fuoco * 1.7); this.e_('colpo', b.x, b.y, e, { fila, da: b.da, tipo: b.tipo, a: atan2(b.vy, b.vx) }); this.ferisci(e, D[0] * k, D[1] * k, D[2] * k, 'palla'); break;
      }
    } if (this.palle.length) this.palle = this.palle.filter(b => !b.via);
    for (const b of this.bombe) { b.t += dt; if (b.t >= b.T) { b.via = 1; let c = false; for (const e of N) if (!e.andata && this.vicinoP(e, b.x, b.y, b.r)) { c = true; this.ferisci(e, b.d * (e.io ? this.V.danno : .7), 3, 2); } this.e_('bomba', b.x, b.y, null, { c }); } } if (this.bombe.length) this.bombe = this.bombe.filter(b => !b.via);
    for (const b of this.pece) { b.t -= dt; b.arma -= dt; if (b.arma > 0) continue; for (const e of N) if (e !== b.da && !e.andata && (e.io || b.da.io) && this.vicinoP(e, b.x, b.y, b.r * .7)) { b.t = 0; e.fuoco = min(8, e.fuoco + 4.5); this.ferisci(e, e.io ? 7 * this.V.danno : 12, 4, 2); this.e_('vampa', b.x, b.y, e); break; } } if (this.pece.length) this.pece = this.pece.filter(b => b.t > 0);
  }
  vicinoP(e, x, y, r) { return hypot(e.x - x, e.y - y) < r + e.W * .35 || dentro(e, x, y, r * .8); }
  spezza(o) { this.O = this.O.filter(q => q !== o); this.e_('spezza', o.x, o.y, o); if (o.r > 34) for (let i = 0; i < 3; i++) { const a = i * 2.1 + this.r(); this.O.push({ k: 'ghiaccio', x: o.x + cos(a) * o.r * .6, y: o.y + sin(a) * o.r * .6, r: o.r * .42, f: Array.from({ length: 8 }, () => .75 + this.r() * .3), vx: cos(a) * 24, vy: sin(a) * 24, a, seme: floor(this.r() * 1e6), hp: 9, id: ++ID }); } }
  // ---------- chi guida le navi nemiche: prova venti rotte, guarda dove porta ognuna e sceglie
  guida(e, dt) {
    const p = this.p, V = this.V; if (this.vede(e, p) || e.visto.t > 9) e.visto = { x: p.x, y: p.y, t: 0 }; else e.visto.t += dt;
    for (const l of [0, 1]) if (e.micce[l] > 0 && (e.micce[l] -= dt) <= 0) { e.micce[l] = 0; if (!this.fine) this.bordata(e, l, (this.r() + this.r() - 1) * V.mira / 130); }
    if ((e.pensaT -= dt) > 0) return; e.pensaT = V.pensa * (.85 + this.r() * .3); e.rotta = this.scegli(e, p); if (e.fx === undefined || hypot(e.x - e.fx, e.y - e.fy) > 22) { e.fx = e.x; e.fy = e.y; e.ft = this.t; } if (this.t - e.ft > 2.2) { e.libera = this.t + 2.6; e.ft = this.t; } if (e.libera > this.t) e.rotta = this.esci(e); if (this.fine || p.andata) return; const vedo = this.vede(e, p), fa = NAVI[e.k].fa;
    if (vedo && e.can) for (const l of [0, 1]) if (!e.ric[l] && !e.micce[l]) { const z = this.tiro(e, p, l, V.miccia); if (z && z.sb < 5 + V.mira * .3 && !this.amico(e, l, z.lungo)) { e.micce[l] = V.miccia; this.e_('miccia', e.x, e.y, e, { lato: l }); } }
    if (vedo && (fa === 'sperone' || e.monta.prua === 'caccia') && !e.pruaT) { const z = this.tiro(e, p, 2); if (z && z.sb < 8 && z.lungo < 260 && !this.amico(e, 2, z.lungo)) this.tiroPrua(e, (this.r() + this.r() - 1) * V.mira / 150); }
    if (e.monta.ponte === 'pece' && !e.pontT) { const d = hypot(p.x - e.x, p.y - e.y); if (d < 170 && abs(giro(atan2(p.y - e.y, p.x - e.x) - e.a)) > 2) this.barile(e); }
    if (fa === 'lontano') { e.morT -= V.pensa; const d = hypot(p.x - e.x, p.y - e.y); if (e.morT < 0 && vedo && d < 460 && d > 90) { e.morT = 3.9 * V.ric; const T = 1.5 + d / 420, k = .75 + this.r() * .45; this.bombe.push({ x0: e.x, y0: e.y, x: p.x + (p.vx + (p.cx || 0)) * T * k, y: p.y + (p.vy + (p.cy || 0)) * T * k, t: 0, T, r: 36, d: 12 }); e.lampo = 1.6; this.e_('mortaio', e.x, e.y, e); } }
  }
  esci(e) { let b = -1e9, H = e.rotta; for (let i = 0; i < 16; i++) { const h = i / 16 * TAU, S = this.strada(e, h, 5), [x, y] = S.P[4], u = hypot(x - e.x, y - e.y) - S.male * 22; if (u > b) { b = u; H = h; } } return giro(H); } // non si va avanti: la rotta che porta più lontano
  amico(e, l, d) { const a = e.a + (l === 2 ? 0 : l ? -PI / 2 : PI / 2); return this.E.some(q => { if (q === e) return false; const X = q.x - e.x, Y = q.y - e.y, z = X * cos(a) + Y * sin(a); return z > 0 && z < d && abs(-X * sin(a) + Y * cos(a)) < q.L * .6; }); }
  // quanto è pericolosa una strada: scogli, bordo, altre navi. La usano anche i piloti di prova
  strada(e, h, passi = 6, dt = .55) {
    let a = e.a, x = e.x, y = e.y, v = hypot(e.vx, e.vy), male = 0; const P = [], altri = e.io ? this.E : [...this.E, this.p]; const vm = max(18, this.andatura(e, h)); for (let i = 0; i < passi; i++) {
      a = giro(a + clamp(giro(h - a), -e.gira * .78 * dt, e.gira * .78 * dt)); v += (vm - v) * dt * .5; const [cx, cy] = this.gorghi.length ? this.corrente(x, y) : [0, 0]; x += (cos(a) * v + cx) * dt; y += (sin(a) * v + cy) * dt; P.push([x, y, a]); const T = (i + 1) * dt, k = 1.5 - i * .17, fx = x + cos(a) * e.L * .35, fy = y + sin(a) * e.L * .35;
      for (const o of this.O) { const X = fx - o.x - o.vx * T, Y = fy - o.y - o.vy * T, d = hypot(X, Y) - o.r * 1.02 - e.W * .6 - 9; if (d < 0) male += k * (4 + min(30, -d) * .3) * (o.k === 'ghiaccio' && o.r < 22 ? .3 : 1); else if (d < 14) male += k * .7 * (1 - d / 14); }
      for (const q of altri) { if (q === e || q.andata) continue; if (q === this.p && (NAVI[e.k].fa === 'sperone' || NAVI[e.k].fa === 'brucia')) continue; if (e.io && q.cede) continue; const X = x - q.x - q.vx * T, Y = y - q.y - q.vy * T, d = hypot(X, Y) - (e.L + q.L) * .36 - 10; if (d < 0) male += k * (q.io ? 1.4 : 3) * (1 + min(20, -d) * .1); }
      for (const b of this.pece) if (b.da !== e && (b.da.io || e.io) && hypot(x - b.x, y - b.y) < b.r + e.W * .5) male += k * 2.5; for (const g of this.gorghi) if (hypot(x - g.x, y - g.y) < 58) male += k * .8; const R = hypot(x, y); if (R > RAGGIO - 25) male += k * (R - RAGGIO + 25) * (e.io ? .05 : .035);
    } return { male, P, v };
  }
  scegli(e, p) {
    const fa = e.cede && !e.capo && !e.ripresa && NAVI[e.k].fa !== 'sperone' ? 'fugge' : NAVI[e.k].fa, V = this.V, C = PEZZI[e.monta.cannoni], Q = e.visto, T = 1.65, qx = Q.x + p.vx * T, qy = Q.y + p.vy * T, pc = PEZZI[p.monta.cannoni], pc0 = p.ric[0] < 1.2, pc1 = p.ric[1] < 1.2, carico = l => e.ric[l] < 1.5; let best = -1e9, H = e.rotta; const ideale = min(C.gitta * .6, 190);
    for (let i = 0; i < 20; i++) {
      const h = e.a + (i > 9 ? i - 20 : i) / 20 * TAU, S = this.strada(e, h), [x, y, a] = S.P[2]; let u = -S.male * 1.5 - abs(giro(h - e.rotta)) * .12 + .55 * this.andatura(e, h) / e.vel; const X = qx - x, Y = qy - y, D = hypot(X, Y) || 1, b = giro(atan2(Y, X) - a), latoP = giro(atan2(-Y, -X) - p.a), esposto = D < pc.gitta * 1.1 ? max(0, abs(sin(latoP)) - .5) * 2 * ((sin(latoP) > 0 ? pc0 : pc1) ? 1 : .25) : 0, infilata = D < 260 ? max(0, abs(cos(b)) - .8) * 5 * esposto : 0;
      if (fa === 'bordata' || fa === 'sopravento') {
        const l = sin(b) > 0 ? 0 : 1, pronto = carico(l), altro = carico(1 - l), beam = abs(sin(b)) ** 2; u += (pronto ? 2.6 : altro ? .3 : .7) * beam * clamp(1.6 - D / C.gitta, 0, 1) - abs(D - ideale * (pronto ? 1 : 1.25)) / ideale * .95; if (D > C.gitta * 1.25) u += cos(b) * 1.7; else u -= (esposto * (pronto ? .35 : 1) + infilata * 1.5) * V.prud;
        if (fa === 'sopravento') u += (X * cos(this.vento.a) + Y * sin(this.vento.a)) / D * .7; // sopravento: il vento lo porta verso chi insegue
      } else if (fa === 'vespa') { const l = sin(b) > 0 ? 0 : 1, pronto = carico(l), dietro = -cos(latoP); if (pronto || carico(1 - l)) u += (pronto ? 2.2 : .3) * sin(b) ** 2 * clamp(1.7 - D / C.gitta, 0, 1) - abs(D - 105) / 105 + dietro * .8 + (D > 240 ? cos(b) * 1.6 : 0); else u += min(D, 300) / 300 * 2.2 - esposto * V.prud * 1.4 + dietro * .5; if (D > 380) u += cos(b) * 2; }
      else if (fa === 'fugge') { u += min(D, 520) / 520 * 2.6 - esposto * V.prud + .7 * this.andatura(e, h) / e.vel; if (D < C.gitta && carico(sin(b) > 0 ? 0 : 1)) u += sin(b) ** 2 * .8; }
      else if (fa === 'sperone') { const pronto = (e.carica || 0) <= 0; if (pronto) { u += cos(b) * 2.6 - D / 400; } else u += min(D, 260) / 260 * 1.8 - esposto * .8 * V.prud; if (e.can && carico(sin(b) > 0 ? 0 : 1) && D < C.gitta) u += sin(b) ** 2 * 1.4; }
      else if (fa === 'brucia') u += cos(b) * 2.6 - D / 300; else if (fa === 'lontano') u += -abs(D - 330) / 140 - esposto * V.prud + (D < C.gitta ? sin(b) ** 2 * .8 : 0);
      if (u > best) { best = u; H = h; }
    }
    if (fa === 'sperone') { const d = hypot(p.x - e.x, p.y - e.y); e.carica = (e.carica || 0) - V.pensa; if (e.urtoT > 0 && d < 90) e.carica = 3; } return giro(H);
  }
}
