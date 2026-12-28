// Tutto quello che succede in campo, senza disegno: carri, colpi, droni, trappole, cristalli, guardiani, regole dei modi. Le prove lo fanno girare a migliaia di partite.
import { rng, clamp } from '../../js/util.js';
import { CLASSI, CL, CAPI, BASTIONI } from './classi.js';
import { CARATTERI } from './personaggi.js';
import { Mappa, CELLA } from './mappe.js';
import { Testa, guardia } from './testa.js';
const { cos, sin, hypot, PI, min, max, abs, atan2, floor, sqrt, exp, round } = Math, TAU = PI * 2;
export const DT = 1 / 30, SP = .72, F = 25 * DT, K = 2.9, FRENO = exp(-K * DT), LMAX = 45, AREA = 2.15e6;
// punti necessari per ogni livello: la curva letta nelle fonti
export const SOGLIE = [0, 0]; for (let i = 1; i < LMAX; i++) SOGLIE[i + 1] = SOGLIE[i] + 40 / 9 * 1.06 ** (i - 1) * min(31, i);
export const livelloDi = p => { let l = 1; while (l < LMAX && p >= SOGLIE[l + 1]) l++; return l; };
export const puntiDote = l => l <= 28 ? l - 1 : 27 + floor((l - 27) / 3); // 33 in tutto
export const rientro = l => min(max(l - 1, 1), floor(sqrt(l) * 3.2796));
export const giroA = a => { a %= TAU; return a > PI ? a - TAU : a < -PI ? a + TAU : a; };
// k: 0 quadrato, 1 triangolo, 2 pentagono, 3 pentagono gigante, 4 scheggia, 5 scheggia grande
export const CRISTALLI = [{ r: 38.9, hp: 10, d: 2, xp: 10, peso: 1 }, { r: 38.9, hp: 30, d: 2, xp: 25, peso: 1 }, { r: 53, hp: 100, d: 3, xp: 130, peso: .5 }, { r: 141, hp: 1500, d: 5, xp: 2200, peso: .05 }, { r: 26, hp: 10, d: 2, xp: 15, peso: 2 }, { r: 38.9, hp: 30, d: 3, xp: 25, peso: 1 }];
export const MODI = {
  tutti: { n: 17, io: 1, altri: 9, xp: 2.3, dura: 420, capi: [195, 330] }, dominio: { n: 22, io: 5, altri: 5, xp: 2.6, dura: 540, meta: 700, capi: [] }, rocche: { n: 22, io: 5, altri: 5, xp: 2.6, dura: 540, capi: [] },
  ultimo: { n: 20, io: 1, altri: 9, xp: 3.4, dura: 390, capi: [150] }, sempre: { n: 17, io: 1, altri: 9, xp: 2.3, dura: 0, capi: [150] },
};
// quanto valgono gli avversari per livello del gioco: capacità (testa.js) e quanto in fretta crescono
export const LIVELLI = [{ testa: .3, cresce: .8, amici: .8 }, { testa: 1, cresce: .95, amici: 1.1 }, { testa: 2, cresce: 1.1, amici: 1.5 }];
const PASSI = 32, DANNO = .26, G = 160;
export class Carro {
  constructor(id, sq, cls = 'carro') { this.id = id; this.sq = sq; this.nome = ''; this.k = -1; this.x = this.y = this.vx = this.vy = 0; this.ang = 0; this.mx = this.my = 0; this.dist = 500; this.fuoco = false; this.vivo = true; this.punti = 0; this.liv = 1; this.s = [0, 0, 0, 0, 0, 0, 0, 0]; this.classe(cls); this.hp = this.mhp; this.colpitoA = -99; this.scudo = 0; this.op = 1; this.rinasce = 0; this.fatti = 0; this.cadute = 0; this.contributo = 0; this.bott = 1; this.hx = new Float32Array(PASSI); this.hy = new Float32Array(PASSI); this.max = 0; this.tot = 0; this.storia = []; this.chi = null; }
  classe(id) { this.cls = CL[id]; this.cid = id; const c = this.cls; this.t = c.canne.map((b, i) => b.rit * .6 * b.ric); this.rec = c.canne.map(() => 0); this.nd = c.canne.map(() => 0); this.tor = c.torri.map(b => ({ ang: b.a, t: .3, rec: 0 })); this.conti(); }
  conti() {
    const s = this.s, c = this.cls, m = this.mhp; this.scala = 1.01 ** (this.liv - 1); this.r = c.r || 50 * this.scala; if (c.r) this.scala = c.r / 50; this.mhp = this.vitaFissa || 50 + 2 * (this.liv - 1) + 20 * s[1]; if (m && m !== this.mhp) this.hp *= this.mhp / m; this.per = .6 * .914 ** s[6]; this.vel = 637 * SP * 1.07 ** s[7] / 1.015 ** (this.liv - 1) * (c.passo || 1);
    this.urto = (5 + s[2]) * c.urto; this.hpc = 2 + 1.5 * s[4]; this.dc = 7 + 3 * s[5]; this.acc = (2 + .3 * s[3]) * 10 * 25 * SP; this.zoom = c.campo / 1.01 ** ((this.liv - 1) / 2);
  }
  get liberi() { return puntiDote(this.liv) - this.s.reduce((a, b) => a + b, 0); }
  get scelte() { return this.cls.liv ? this.cls.poi.filter(q => CL[q].liv <= this.liv) : []; }
  get fermo() { return !!(this.cls.r); }
}
export class Mondo {
  constructor(o) {
    this.o = o; this.modo = o.modo || 'tutti'; this.lv = o.lv ?? 1; const R = this.R = MODI[this.modo], r = this.r = rng(o.seme || 1); this.t = 0; this.tic = 0; this.B = []; this.X = []; this.ev = []; this.fine = null; this.raggio = 0; this.attesaCapo = R.capi[0] || 0; this.capi = 0; this.vite = this.modo === 'sempre' ? 3 : 0; this.tregua = this.modo === 'ultimo' ? 60 : 0; this.punteggi = [0, 0, 0]; this.sq2 = this.modo === 'dominio' || this.modo === 'rocche';
    const S = R.n * CELLA; this.S = S; const tipo = o.campo || 'aperto', lib = [[S / 2, S / 2, 620]]; if (this.sq2) lib.push([700, S - 700, 1250]); if (this.modo === 'dominio') lib.push([S * .3, S * .3, 520], [S * .3, S * .7, 520]); this.mappa = new Mappa(R.n, tipo, rng((o.seme || 1) * 7 + 3), lib); if (o.vuoto) this.mappa.muri = false;
    this.nx = Math.ceil(S / G); this.capoB = new Int32Array(this.nx * this.nx); this.capoX = new Int32Array(this.nx * this.nx); this.segB = new Int32Array(4096); this.segX = new Int32Array(1024);
    this.C = []; this.io = this.nuovo(1, -1); this.io.nome = 'Tu'; if (!o.vuoto) this.popola(o);
  }
  nuovo(sq, k, cls) { const c = new Carro(this.C.length, sq, cls); c.k = k; if (k >= 0) { c.nome = CARATTERI[k].nome; } this.C.push(c); return c; }
  popola(o) {
    const R = this.R, L = LIVELLI[this.lv], r = this.r, K_ = o.chi || r.shuffle(CARATTERI.map((_, i) => i)); let n = 0; for (let i = 1; i < R.io; i++) this.nuovo(1, K_[n++]); for (let i = 0; i < R.altri; i++) this.nuovo(this.sq2 ? 2 : i + 2, K_[n++]);
    for (const c of this.C) if (c.k >= 0) { const amico = this.sq2 && c.sq === 1; c.testa = new Testa(c, CARATTERI[c.k], amico ? L.amici : max(0, L.testa - (this.modo === 'ultimo' ? .45 : 0)), r.int(1, 1e9)); c.bott = amico ? 1 : L.cresce; }
    if (this.modo === 'dominio') { this.bastioni = [[.3, .3], [.7, .3], [.3, .7], [.7, .7]].map(([a, b], i) => { const c = this.fisso(BASTIONI[(i + (o.seme || 0)) % 3], 0, a * this.S, b * this.S, 700); c.posto = i; return c; }); }
    if (this.modo === 'rocche') this.rocche = [1, 2].map(q => { const c = this.fisso('rocca', q, q === 1 ? 1300 : this.S - 1300, q === 1 ? this.S - 1300 : 1300, 16000); return c; });
    for (const c of this.C) if (!c.fermo) { this.posa(c, 1); c.riserva = this.modo === 'ultimo' ? 1 : 0; } if (this.modo === 'ultimo') this.raggio = this.S * .74; const N = this.quanti(); for (let i = 0; i < N; i++) this.cristallo(); for (let i = 0; i < 2; i++) this.cristallo(3);
  }
  fisso(cls, sq, x, y, vita) { const c = this.nuovo(sq, -2, cls); c.liv = 30; c.s = [0, 0, 3, 3, 3, 3, 3, 0]; c.vitaFissa = c.hp = vita; c.conti(); c.hp = vita; c.x = x; c.y = y; c.nome = c.cls.nome; c.scudo = 0; return c; }
  quanti() { return round(this.S * this.S / 2.1e5 * (this.mappa.muri ? .85 : 1)); }
  amici(a, b) { return a.sq === b.sq && a.sq !== 0; }
  // dove si comincia o si rientra: nella propria base, o lontano da tutti
  posa(c, inizio) {
    const S = this.S; let b = null, bd = -1; for (let i = 0; i < 26; i++) { let x, y; if (this.sq2) { const q = c.sq === 1; x = 200 + this.r() * 750; y = S - 200 - this.r() * 750; if (!q) { x = S - x; y = S - y; } } else { const m = this.modo === 'ultimo' && !inizio ? this.raggio * .7 : S * .46, a = this.r() * TAU, l = m * sqrt(this.r()); x = S / 2 + cos(a) * l; y = S / 2 + sin(a) * l; if (inizio) { x = 250 + this.r() * (S - 500); y = 250 + this.r() * (S - 500); } if (hypot(x - S / 2, y - S / 2) < 900) continue; } if (this.mappa.pieno(x, y)) continue; let d = 1e9; for (const e of this.C) if (e !== c && e.vivo && e.x) d = min(d, hypot(e.x - x, e.y - y)); if (d > bd) { bd = d; b = [x, y]; } if (d > 1300 || this.sq2 && d > 160) break; }
    [c.x, c.y] = b || [S / 2 + 1000, S / 2]; this.mappa.fuori(c, c.r); c.ox = c.x; c.oy = c.y; c.vx = c.vy = 0; c.hx.fill(c.x); c.hy.fill(c.y); c.nato = this.t; c.scudo = inizio ? 2 : 3.5;
  }
  cristallo(k) {
    const S = this.S, r = this.r, centro = k === 3 || k === 4 || k === 5 || k === undefined && r() < .17; if (k === undefined) { const q = r(); k = centro ? 2 : q < .62 ? 0 : q < .93 ? 1 : 2; } const C = CRISTALLI[k]; for (let i = 0; i < 16; i++) { let x, y; if (centro) { const a = r() * TAU, l = r() * (k === 3 ? 420 : 780); x = S / 2 + cos(a) * l; y = S / 2 + sin(a) * l; } else { x = 80 + r() * (S - 160); y = 80 + r() * (S - 160); } if (this.mappa.pieno(x, y) || this.C.some(c => c.vivo && hypot(c.x - x, c.y - y) < (k >= 3 ? 400 : c.k === -2 ? c.r + 160 : 680))) continue; const f = { k, x, y, ox: x, oy: y, vx: 0, vy: 0, a: r() * TAU, va: (r() - .5) * .5, g: r() * TAU, r: C.r, hp: C.hp, mhp: C.hp, d: C.d, xp: C.xp, colpitoA: -9, nata: this.t }; this.mappa.fuori(f, f.r); this.X.push(f); return f; }
  }
  // ---------- crescere
  guadagna(c, p) { if (!c || c.k === -2 || !c.vivo) return; p *= c.bott; c.punti += p; c.tot += p; c.max = max(c.max, c.punti); const l = livelloDi(c.punti); while (c.liv < l) { c.liv++; c.conti(); this.ev.push({ t: 'livello', c }); } }
  metti(c, i) { if (c.liberi <= 0 || c.s[i] >= c.cls.max) return false; c.s[i]++; c.conti(); c.storia.push(i); return true; }
  evolvi(c, id) { if (!c.scelte.includes(id)) return false; for (const b of this.B) if (b.c === c && (b.t === 'drone' || b.t === 'mini' || b.t === 'calamita')) b.via = 1; c.classe(id); if (c.cls.max < 10) for (let i = 0; i < 8; i++) c.s[i] = min(c.s[i], 7); c.hp = min(c.mhp, c.hp + c.mhp * .25); this.ev.push({ t: 'evolve', c }); return true; }
  // la dote che manca di più rispetto al piano della classe
  consigliata(c, piano = c.cls.piano) { let b = -1, bv = 1e9; for (let i = 0; i < 8; i++) if (piano[i] && c.s[i] < min(c.cls.max, 10)) { const v = (c.s[i] + .5) / piano[i] + (c.s[i] >= piano[i] ? 3 : 0); if (v < bv) { bv = v; b = i; } } if (b < 0) b = c.s.findIndex(v => v < c.cls.max); return b; }
  // ---------- un trentesimo di secondo
  passo() {
    if (this.fine) return; this.t += DT; this.tic++; const h = this.tic % PASSI; this.reticolo();
    for (const c of this.C) { if (!c.vivo) { if (c.k !== -2 && c.rinasce && this.t >= c.rinasce) this.torna(c); continue; } c.hx[h] = c.x; c.hy[h] = c.y; if (c.testa) c.testa.pensa(this, DT); else if (c.k === -2) guardia(this, c, DT); }
    for (const c of this.C) if (c.vivo) this.muovi(c); this.colpi(); this.minerali(); this.corpi(); this.pulisci(); this.regole();
  }
  gioca(c) { return c.vivo || c.rinasce > 0; }
  torna(c) { const l = rientro(c.liv); c.vivo = true; c.rinasce = 0; c.liv = l; c.punti = SOGLIE[l]; c.s.fill(0); c.classe('carro'); c.hp = c.mhp; c.storia = []; c.op = 1; this.posa(c); c.testa?.nata(this); this.ev.push({ t: 'nasce', c }); }
  reticolo() {
    const n = this.nx, B = this.B, X = this.X; if (this.segB.length < B.length) this.segB = new Int32Array(B.length * 2); if (this.segX.length < X.length) this.segX = new Int32Array(X.length * 2); this.capoB.fill(-1); this.capoX.fill(-1);
    for (let i = 0; i < B.length; i++) { const b = B[i], q = clamp(floor(b.y / G), 0, n - 1) * n + clamp(floor(b.x / G), 0, n - 1); this.segB[i] = this.capoB[q]; this.capoB[q] = i; }
    for (let i = 0; i < X.length; i++) { const b = X[i], q = clamp(floor(b.y / G), 0, n - 1) * n + clamp(floor(b.x / G), 0, n - 1); this.segX[i] = this.capoX[q]; this.capoX[q] = i; }
  }
  // tutti i cristalli (o i colpi) entro R da un punto; fn può restituire true per fermarsi
  vicini(x, y, R, fn, colpi) { const n = this.nx, a = max(0, floor((x - R) / G)), b = min(n - 1, floor((x + R) / G)), c = max(0, floor((y - R) / G)), d = min(n - 1, floor((y + R) / G)), T = colpi ? this.capoB : this.capoX, N = colpi ? this.segB : this.segX, L = colpi ? this.B : this.X; for (let q = c; q <= d; q++) for (let p = a; p <= b; p++) for (let i = T[q * n + p]; i >= 0; i = N[i]) { const o = L[i]; if (o && !o.via && fn(o)) return; } }
  muovi(c) {
    c.ox = c.x; c.oy = c.y; let l = hypot(c.mx, c.my); const q = l > 1 ? 1 / l : 1; c.vx = c.vx * FRENO + c.mx * q * c.vel * (1 - FRENO); c.vy = c.vy * FRENO + c.my * q * c.vel * (1 - FRENO); c.x += c.vx * DT; c.y += c.vy * DT; if (this.mappa.fuori(c, c.r)) c.tocca = this.t;
    if (c.scudo > 0) { c.scudo -= DT; if (c.fuoco && !c.testa && c.k === -1) c.scudo = min(c.scudo, .6); } if (c.hp < c.mhp && c.k !== -2) { const f = this.t - c.colpitoA; c.hp = min(c.mhp, c.hp + c.mhp * DT * ((1 + 4 * c.s[0]) / 1000 + (f > 9 ? .1 : 0))); } else if (c.k === -2 && !c.cls.capo && this.t - c.colpitoA > 12) c.hp = min(c.mhp, c.hp + c.mhp * DT * .012);
    if (c.cls.invis) c.op = l > .1 || c.fuoco && c.cls.canne.length || this.t - c.colpitoA < .5 ? min(1, c.op + DT * 5) : max(0, c.op - DT / c.cls.invis); else c.op = 1;
    const B = c.cls.canne; for (let i = 0; i < B.length; i++) { const b = B[i], P = c.per * b.ric; if (c.rec[i] > 0) c.rec[i] = max(0, c.rec[i] - DT * 6); if (b.n || b.t === 'calamita') { if (c.nd[i] < (b.t === 'calamita' ? 4 : b.n)) { c.t[i] -= DT; if (c.t[i] <= 0) { c.t[i] = P; this.spara(c, i, b, c.ang); } } continue; } if (c.fuoco) { c.t[i] -= DT; if (c.t[i] <= 0) { c.t[i] += P; if (c.t[i] < 0) c.t[i] = 0; this.spara(c, i, b, c.ang); } } else c.t[i] = max(b.rit * P, c.t[i] - DT); }
    c.tor.forEach((T, i) => { const b = c.cls.torri[i]; if (T.rec > 0) T.rec = max(0, T.rec - DT * 6); T.t -= DT; T.cerca = (T.cerca || 0) - DT; const a0 = b.centro ? 0 : b.a + this.t * .35, px = c.x + (b.centro ? 0 : cos(a0) * c.r * .8), py = c.y + (b.centro ? 0 : sin(a0) * c.r * .8); T.x = px; T.y = py; if (T.cerca <= 0) { T.cerca = .25; T.m = this.bersaglio(c, px, py, b.R || 760); } const m = T.m; if (m && (m.vivo === false || m.via || m.hp <= 0 || hypot(m.x - px, m.y - py) > (b.R || 760) + 140)) T.m = null; if (T.m) { const d = hypot(m.x - px, m.y - py), v = c.acc * b.v + 420, A = atan2(m.y + (m.vy || 0) * d / v * .55 - py, m.x + (m.vx || 0) * d / v * .55 - px) + sin(this.t * 2.3 + i * 2) * .07; T.ang += clamp(giroA(A - T.ang), -DT * 9, DT * 9); if (T.t <= 0 && abs(giroA(A - T.ang)) < .2) { T.t = c.per * b.ric; T.rec = 1; this.nasci(c, b, T.ang, px + cos(T.ang) * c.scala * 34, py + sin(T.ang) * c.scala * 34, -1); } } else if (!b.centro) T.ang += clamp(giroA(a0 - T.ang), -DT * 3, DT * 3); });
  }
  // il bersaglio più comodo per una torretta: prima i carri, poi i cristalli
  bersaglio(c, x, y, R) { let b = null, bd = R; for (const e of this.C) if (e.vivo && e !== c && !this.amici(e, c) && e.op > .2 && e.scudo <= 0) { const d = hypot(e.x - x, e.y - y) - e.r; if (d < bd && this.mappa.libera(x, y, e.x, e.y)) { bd = d; b = e; } } if (b) return b; this.vicini(x, y, R, f => { const d = hypot(f.x - x, f.y - y) + (f.k === 4 ? -200 : 0); if (d < bd && this.mappa.libera(x, y, f.x, f.y)) { bd = d; b = f; } }); return b; }
  spara(c, i, b, a) { const A = a + b.a, q = c.scala; c.rec[i] = 1; this.nasci(c, b, A, c.x + cos(A) * b.l * q - sin(A) * b.off * q, c.y + sin(A) * b.l * q + cos(A) * b.off * q, i); if (b.rin) { const u = b.rin * 50 * SP; c.vx -= cos(A) * u; c.vy -= sin(A) * u; } if (c.op < 1) c.op = min(1, c.op + .5); }
  nasci(c, b, A, x, y, i) {
    const t = b.t, a = A + (this.r() - .5) * .175 * b.dis, r = b.w / 2 * b.m * c.scala, v0 = (t === 'drone' || t === 'calamita' || t === 'mini' || t === 'sciame') ? c.acc * b.v * .6 : t === 'trappola' ? (900 * SP + c.acc * .5) * b.v * (.92 + this.r() * .16) : t === 'razzo' ? 300 * SP : (30 * 25 * SP) * min(1.25, sqrt(b.v)) + c.acc * b.v, vita = this.t + b.dur * (t === 'trappola' ? 2.4 : t === 'drone' || t === 'mini' || t === 'calamita' ? b.dur > 1 ? 1 : 1e6 : 2.35);
    const q = { c, sq: c.sq, t, i, b, x, y, ox: x, oy: y, a, vx: cos(a) * v0 + c.vx * .3, vy: sin(a) * v0 + c.vy * .3, r, hp: c.hpc * b.hp, d: c.dc * b.d, acc: t === 'trappola' ? 0 : c.acc * b.v, nato: this.t, muore: vita, push: (2.3 + c.s[5] * .5) * b.d * 20, as: b.as ?? 1, via: 0, tt: this.r() }; q.mhp = q.hp; if (this.mappa.pieno(x, y)) return null; if (i >= 0 && (b.n || t === 'calamita')) { c.nd[i]++; q.conta = 1; } if (t === 'trappola' && c.k !== -2) { let n = 0, v = null; for (const z of this.B) if (z.c === c && z.t === 'trappola' && !z.via) { n++; v ||= z; } if (n >= 26) v.via = 1; }
    this.B.push(q); if (t !== 'calamita') this.ev.push({ t: 'sparo', c, x, y, a: A, w: b.w * c.scala, tipo: t, i }); return q;
  }
  colpi() {
    const B = this.B, t = this.t, f1 = 1 - FRENO; for (let i = 0; i < B.length; i++) {
      const b = B[i]; if (b.via) continue; b.ox = b.x; b.oy = b.y; if (t > b.muore || !b.c.vivo && b.t !== 'colpo' && b.t !== 'trappola') { b.via = 1; continue; } const c = b.c;
      if (b.t === 'drone' || b.t === 'calamita' || b.t === 'sciame' || b.t === 'mini') {
        // droni: verso il punto di mira; da soli, attaccano chi si avvicina o girano attorno al loro carro
        let X, Y, giri = 0; if (c.fuoco) { X = c.x + cos(c.ang) * c.dist; Y = c.y + sin(c.ang) * c.dist; } else { b.tt -= DT; if (b.tt <= 0) { b.tt = .3; b.m = null; let bd = 520; for (const e of this.C) if (e.vivo && e !== c && !this.amici(e, c) && e.op > .2) { const d = hypot(e.x - c.x, e.y - c.y) - e.r; if (d < bd) { bd = d; b.m = e; } } if (c.cls.capo && !b.m) { b.m = c.preda; } } if (b.m?.vivo) { X = b.m.x; Y = b.m.y; } else { const g = t * 1.1 + i * 2.4; X = c.x + cos(g) * (c.r + 90); Y = c.y + sin(g) * (c.r + 90); giri = 1; } }
        if (this.mappa.muri && !this.mappa.libera(b.x, b.y, X, Y)) [X, Y] = this.mappa.via(b.x, b.y, X, Y, 20); let dx = X - b.x, dy = Y - b.y, d = hypot(dx, dy) || 1, k = min(1, d / 60) * (giri ? .75 : 1); if (b.t === 'mini') { b.a = atan2(dy, dx); if (d < 330 * c.scala) { const w = k; dx = -dy * .8 * (i % 2 ? 1 : -1); dy = (X - b.x) * .8 * (i % 2 ? 1 : -1); if (d < 230) { dx -= (X - b.x); dy -= (Y - b.y); } k = w * .6; d = hypot(dx, dy) || 1; } if (c.fuoco && (b.spara = (b.spara || 0) - DT) <= 0) { b.spara = c.per * 1.6; const z = this.nasci(c, MINI, b.a, b.x + cos(b.a) * b.r, b.y + sin(b.a) * b.r, -1); if (z) z.r = b.r * .42; } }
        b.vx = b.vx * FRENO + dx / d * b.acc * k * f1; b.vy = b.vy * FRENO + dy / d * b.acc * k * f1; if (b.t !== 'mini') b.a = b.vx || b.vy ? atan2(b.vy, b.vx) : b.a; if ((i + this.tic & 1) === 0) this.vicini(b.x, b.y, b.r * 2, e => { if (e === b || e.c !== c || e.t !== b.t) return; const ex = b.x - e.x, ey = b.y - e.y, l = hypot(ex, ey); if (l < b.r + e.r && l > 0) { const s = 70 * (1 - l / (b.r + e.r)); b.vx += ex / l * s; b.vy += ey / l * s; } }, 1);
      } else if (b.t === 'trappola') { b.vx *= FRENO; b.vy *= FRENO; b.va = hypot(b.vx, b.vy) * .004; b.a += b.va * DT; }
      else { let A = b.acc; if (b.t === 'razzo') { A *= min(2.1, .3 + (t - b.nato) * 2.4); if ((b.spara = (b.spara || .3) - DT) <= 0 && t - b.nato > .3) { b.spara = .11; const q = this.nasci(c, SCIA, b.a + PI + (this.r() - .5) * .5, b.x - cos(b.a) * b.r, b.y - sin(b.a) * b.r, -1); if (q) q.r = b.r * .42; } } if (b.t === 'giro') { b.gira = (b.gira || 0) + DT * 5.2; if ((b.spara = (b.spara ?? .15) - DT) <= 0) { b.spara = .17; for (const o of [0, PI]) { const q = this.nasci(c, SCHEG, b.gira + o, b.x + cos(b.gira + o) * b.r, b.y + sin(b.gira + o) * b.r, -1); if (q) q.r = b.r * .36; } } } b.vx = b.vx * FRENO + cos(b.a) * A * f1; b.vy = b.vy * FRENO + sin(b.a) * A * f1; }
      b.x += b.vx * DT; b.y += b.vy * DT;
      if (b.t === 'colpo' || b.t === 'razzo' || b.t === 'giro' ? this.mappa.pieno(b.x, b.y) : false) { b.via = 1; this.ev.push({ t: 'muro', x: b.x, y: b.y, b }); continue; } if (b.t !== 'colpo' && b.t !== 'razzo' && b.t !== 'giro') this.mappa.fuori(b, b.r);
      // contro i cristalli
      this.vicini(b.x, b.y, b.r + 60, f => { const dx = f.x - b.x, dy = f.y - b.y, R = f.r * .92 + b.r; if (dx * dx + dy * dy < R * R) { this.contatto(b, f); if (b.via) return true; } }); if (b.via) continue;
      // contro i colpi degli altri
      if (i + this.tic & 1) continue; this.vicini(b.x, b.y, b.r + 50, e => { if (e.sq === b.sq && e.sq || e.c === c || e.via) return; const dx = e.x - b.x, dy = e.y - b.y, R = e.r + b.r; if (dx * dx + dy * dy < R * R) { const a1 = b.d / 4 * F * 2, a2 = e.d / 4 * F * 2, k = min(1, b.hp / a2, e.hp / a1); b.hp -= a2 * k; e.hp -= a1 * k; if (e.hp <= .01) { e.via = 1; this.ev.push({ t: 'spento', b: e }); } if (b.hp <= .01) { b.via = 1; this.ev.push({ t: 'spento', b }); return true; } if (e.as > .5) { e.vx += b.vx * .1; e.vy += b.vy * .1; } } }, 1);
    }
  }
  contatto(b, f) { // un colpo e un cristallo
    const dF = b.d * F, dB = f.d * F, k = min(1, b.hp / dB); f.vx += b.vx * .002 * b.push * CRISTALLI[f.k].peso * .12; f.vy += b.vy * .002 * b.push * CRISTALLI[f.k].peso * .12; const q = min(1, f.hp / (dF * k)); b.hp -= dB * q * k; this.scheggia(f, dF * k, b.c, b); if (b.hp <= .01) { b.via = 1; this.ev.push({ t: 'spento', b }); }
  }
  scheggia(f, d, c, b) { if (f.via) return; f.hp -= d; f.colpitoA = this.t; if (f.hp > .01) return; f.via = 1; this.ev.push({ t: 'rotto', f, c }); if (c.k !== -2) this.guadagna(c, f.xp * this.R.xp * (f.k === 3 ? .55 : 1)); if (f.k === 0 && c.vivo && c.cid === 'calamita') { const i = c.nd[0] <= c.nd[1] ? 0 : 1; if (c.nd[i] < c.cls.canne[i].n + (c.s[6] >> 1)) { const q = this.nasci(c, c.cls.canne[i], f.a, f.x, f.y, i); if (q) { q.r = f.r * .85; q.vx = q.vy = 0; } } } }
  minerali() {
    const X = this.X, S = this.S, t = this.t; for (const f of X) {
      if (f.via) continue; f.ox = f.x; f.oy = f.y; if (f.k >= 4) { f.tt = (f.tt || 0) - DT; if (f.tt <= 0) { f.tt = .6; f.m = null; let bd = 720; for (const c of this.C) if (c.vivo && c.k !== -2 && c.scudo <= 0 && c.op > .2) { const d = hypot(c.x - f.x, c.y - f.y); if (d < bd) { bd = d; f.m = c; } } } if (f.m?.vivo) { const a = atan2(f.m.y - f.y, f.m.x - f.x), v = 410 * SP; f.a = a; f.vx = f.vx * FRENO + cos(a) * v * (1 - FRENO); f.vy = f.vy * FRENO + sin(a) * v * (1 - FRENO); } else { f.a += f.va * DT; f.vx = f.vx * FRENO + cos(f.g) * .8; f.vy = f.vy * FRENO + sin(f.g) * .8; } }
      else { f.a += f.va * DT; f.g += f.va * DT * .4; f.vx = f.vx * FRENO + cos(f.g) * 1.3 * CRISTALLI[f.k].peso; f.vy = f.vy * FRENO + sin(f.g) * 1.3 * CRISTALLI[f.k].peso; } const V = hypot(f.vx, f.vy); if (V > 420) { f.vx *= 420 / V; f.vy *= 420 / V; } f.x += f.vx * DT; f.y += f.vy * DT; if (this.mappa.fuori(f, f.r)) f.g += .3;
      if (this.raggio && hypot(f.x - S / 2, f.y - S / 2) > this.raggio) { f.hp -= f.mhp * DT * .5; if (f.hp <= 0) { f.via = 1; this.ev.push({ t: 'rotto', f, c: null }); } }
    }
  }
  corpi() {
    const C = this.C, S = this.S; for (let i = 0; i < C.length; i++) {
      const c = C[i]; if (!c.vivo) continue; // colpi che toccano il carro
      this.vicini(c.x, c.y, c.r + 60, b => { if (b.c === c || b.sq === c.sq && c.sq || !b.c) return; const dx = c.x - b.x, dy = c.y - b.y, R = c.r + b.r; if (dx * dx + dy * dy > R * R) return; if (c.scudo > 0) { b.via = 1; this.ev.push({ t: 'spento', b }); return; } const dB = (c.cls.r ? 6 : c.urto) * F, dC = b.d * F * DANNO, k = min(1, b.hp / dB), q = min(1, c.hp / (dC * k)); b.hp -= dB * k * q; const l = hypot(b.vx, b.vy) || 1; if (!c.cls.r) { c.vx += b.vx / l * b.push * k * SP; c.vy += b.vy / l * b.push * k * SP; } if (b.hp <= .01) b.via = 1; this.ev.push({ t: 'colpito', c, x: b.x, y: b.y, b }); this.ferisci(c, dC * k, b.c, b); return !c.vivo; }, 1); if (!c.vivo) continue;
      // cristalli addosso
      this.vicini(c.x, c.y, c.r + 145, f => { const dx = f.x - c.x, dy = f.y - c.y, d = hypot(dx, dy) || 1, R = c.r + f.r * .9; if (d > R) return; const p = CRISTALLI[f.k].peso, u = 150 * SP; f.vx += dx / d * u * 1.3 * p; f.vy += dy / d * u * 1.3 * p; const j = f.k === 3 ? 1.5 : f.k >= 4 ? 1 : .9; if (!c.cls.r) { c.vx -= dx / d * u * j; c.vy -= dy / d * u * j; } if (c.scudo > 0) return; const df = (c.cls.r ? 20 : c.urto * 4) * F, dc = f.d * 1.5 * F, q = min(1, f.hp / df); if (c.k !== -2) this.ferisci(c, dc * q * (c.cls.max === 10 ? .5 : 1), null, f); this.ev.push({ t: 'urto', c, x: c.x + dx / d * c.r, y: c.y + dy / d * c.r }); this.scheggia(f, df, c); return !c.vivo; }); if (!c.vivo) continue;
      for (let j = i + 1; j < C.length; j++) { const e = C[j]; if (!e.vivo) continue; const dx = e.x - c.x, dy = e.y - c.y, R = e.r + c.r; if (dx * dx + dy * dy > R * R) continue; const d = hypot(dx, dy) || 1, u = 230 * SP, a = c.cls.r ? .02 : 1, b = e.cls.r ? .02 : 1; const st = c.cls.r === undefined && e.cls.r === undefined ? .5 : c.cls.r ? 0 : 1; if (d < R * .93) { const m = (R * .93 - d) * .6; c.x -= dx / d * m * st; c.y -= dy / d * m * st; e.x += dx / d * m * (1 - st); e.y += dy / d * m * (1 - st); } c.vx -= dx / d * u * a; c.vy -= dy / d * u * a; e.vx += dx / d * u * b; e.vy += dy / d * u * b; if (this.amici(c, e) || c.scudo > 0 || e.scudo > 0) continue; const uc = c.cls.r ? 11 : c.urto, ue = e.cls.r ? 11 : e.urto; const dc = ue * 1.7 * F * DANNO, de = uc * 1.7 * F * DANNO, k = min(1, c.hp / dc, e.hp / de); this.ev.push({ t: 'urto', c, x: c.x + dx / d * c.r, y: c.y + dy / d * c.r, forte: 1 }); this.ferisci(c, dc * k + .001, e, e); this.ferisci(e, de * k + .001, c, c); if (!c.vivo) break; }
      if (!c.vivo) continue; if (this.raggio && !c.cls.capo) { const d = hypot(c.x - S / 2, c.y - S / 2) - this.raggio; c.fuori = d > 0; if (d > 0) this.ferisci(c, c.mhp * DT * (.04 + min(.2, d / 5000)), null, 'cerchio'); }
      // la base degli altri: ci si brucia
      if (this.sq2 && !c.cls.r) { const q = c.sq === 2 ? [0, S] : [S, 0]; if (abs(c.x - q[0]) < BASE && abs(c.y - q[1]) < BASE) { c.inBase = this.t; this.ferisci(c, c.mhp * DT * .3, null, 'base'); } }
    }
  }
  ferisci(c, d, da, con) {
    if (!c.vivo || c.scudo > 0 || this.t < this.tregua && da && c.k !== -2 && da.k !== -2 && !c.cls.capo) return; if (this.modo === 'ultimo' && da) d *= .75; const vero = min(c.hp, d); c.hp -= d; c.colpitoA = this.t; c.dolore = (c.dolore || 0) + d; if (da) { c.chi = da; c.chiA = this.t; if (da.k !== -2 || this.sq2) { (c.colp ||= new Map()).set(da.id, (c.colp.get(da.id) || 0) + vero); da.contributo += vero * (c.cls.r ? 1.4 : 1); } c.testa?.colpito(da, vero); } if (c.hp > .01) return; this.cade(c, da || (this.t - (c.chiA ?? -9) < 6 ? c.chi : null), con);
  }
  cade(c, da, con) {
    const cl = c.cls; if (cl.corpo === 'bastione') { const v = c.sq, n = v || !da || !da.sq ? 0 : da.sq; c.sq = n; c.hp = c.mhp * (n ? 1 : .75); this.ev.push({ t: 'bastione', c, da, prima: v }); for (const b of this.B) if (b.c === c) b.via = 1; if (da) { this.guadagna(da, 260); da.presi = (da.presi || 0) + 1; } return; }
    c.vivo = false; c.hp = 0; c.fuoco = false; const e = { t: 'cade', c, da, con: con === 'cerchio' || con === 'base' ? con : con?.k !== undefined && con?.r && !con.cls ? 'cristallo' : con?.cls ? 'urto' : 'colpo', x: c.x, y: c.y }; c.fineDa = e; for (const b of this.B) if (b.c === c && b.t !== 'colpo') b.via = 1;
    if (cl.capo) { let T = 0; for (const v of c.colp?.values() || []) T += v; for (const [id, v] of c.colp || []) { const q = this.C[id]; if (q && q.k !== -2) { this.guadagna(q, 9000 * v / T * (this.modo === 'sempre' ? 1 : .8)); if (q === da) { q.guardiani = (q.guardiani || 0) + 1; } } } }
    else if (c.k !== -2) { c.cadute++; if (da) { da.fatti++; if (da.k !== -2) this.guadagna(da, min(14000, 40 + c.punti * .4)); da.testa?.festa(); } const io = c === this.io; if (this.modo === 'ultimo' && !c.riserva) { c.rinasce = 0; c.posto = this.C.filter(q => q.k !== -2 && this.gioca(q)).length + 1; } else if (this.modo === 'sempre' && io && --this.vite <= 0) c.rinasce = 0; else { c.rinasce = this.t + (this.sq2 ? 5 : 3.6); if (this.modo === 'ultimo') c.riserva = 0; } }
    c.colp = null; this.ev.push(e);
  }
  pulisci() { let n = 0; const B = this.B; for (let i = 0; i < B.length; i++) { const b = B[i]; if (b.via) { if (b.conta && b.c.nd[b.i] > 0 && b.c.cls.canne[b.i] === b.b) b.c.nd[b.i]--; } else B[n++] = b; } B.length = n; n = 0; for (const f of this.X) if (!f.via) this.X[n++] = f; this.X.length = n; for (let i = this.C.length - 1; i >= 0; i--) if (this.C[i].cls.capo && !this.C[i].vivo) { if (this.ev.length < 400) this.ev.push({ t: 'capovia', c: this.C[i] }); this.C[i].cls = { ...this.C[i].cls, capo: 0, finito: 1 }; } }
  // la mira e il cerchio, i guardiani, chi ha vinto
  regole() {
    const R = this.R, t = this.t, S = this.S; if (this.o.vuoto) return; if (this.tic % 15 === 0) { const N = this.quanti() * (this.raggio ? clamp(this.raggio / (S / 2), .15, 1) ** 2 : 1); let n = 0, al = 0, sc = 0; for (const f of this.X) { if (f.k < 3) n++; else if (f.k === 3) al++; else sc++; } if (n < N) { this.cristallo(); if (n < N * .8) this.cristallo(); } if (al < 2 && this.tic % 1350 === 0) this.cristallo(3); if (sc < 7 && this.tic % 60 === 0) this.cristallo(this.r() < .7 ? 4 : 5); }
    if (this.attesaCapo && t > this.attesaCapo) { this.capo(); const L = R.capi; this.attesaCapo = this.modo === 'sempre' ? t + 150 : L[this.capi] || 0; }
    if (this.modo === 'ultimo') { const k = clamp((t - 60) / (R.dura - 90), 0, 1); this.raggio = S * .74 + (230 - S * .74) * k ** .85; if (t > R.dura) this.raggio = max(0, 230 - (t - R.dura) * 6); const V = this.C.filter(c => c.k !== -2 && this.gioca(c)); if (!this.gioca(this.io) || V.length <= 1) return this.chiudi(V.length === 1 && V[0] === this.io); return; }
    if (this.modo === 'sempre') { if (this.tic % 30 === 0) { const q = min(2.4, max(0, LIVELLI[this.lv].testa - .4) + t / 360); for (const c of this.C) if (c.testa) { c.testa.livello(q); c.bott = min(1.6, LIVELLI[this.lv].cresce * .8 + t / 700); } } if (!this.io.vivo && !this.vite) this.chiudi(false); return; }
    if (this.modo === 'dominio') { const n = [0, 0, 0]; for (const b of this.bastioni) { n[b.sq]++; if (b.sq) this.punteggi[b.sq] += DT; } const m = R.meta, q = n[1] === 4 ? 1 : n[2] === 4 ? 2 : 0; if (q !== this.tuttiDi) { this.tuttiDi = q; this.tuttiA = t; } if (q && t - this.tuttiA > 25 || max(this.punteggi[1], this.punteggi[2]) >= m || t >= R.dura) return this.chiudi(n[1] === 4 || n[2] !== 4 && this.punteggi[1] > this.punteggi[2]); }
    if (this.modo === 'rocche') { const [a, b] = this.rocche; if (!a.vivo || !b.vivo || t >= R.dura) return this.chiudi(a.vivo && (!b.vivo || a.hp > b.hp)); }
    if (this.modo === 'tutti' && t >= R.dura) { const L = this.classifica(); return this.chiudi(L[0] === this.io); }
  }
  capo() { const k = CAPI[(this.capi + (this.o.seme || 0)) % CAPI.length]; this.capi++; const S = this.S, c = this.fisso(k, 0, S / 2, S / 2, 2300 + this.lv * 500); for (let i = 0; i < 30; i++) { const a = this.r() * TAU, l = this.r() * S * (this.raggio ? .1 : .3); c.x = S / 2 + cos(a) * l; c.y = S / 2 + sin(a) * l; if (!this.mappa.pieno(c.x, c.y) && !this.C.some(q => q !== c && q.vivo && hypot(q.x - c.x, q.y - c.y) < 700)) break; } c.sq = 90 + this.capi; c.ox = c.x; c.oy = c.y; this.mappa.fuori(c, c.r); c.nato = this.t; c.s = [0, 0, 6, 3, 4, 3, 3, 0]; c.conti(); c.vel = 150 * (c.cls.passo || 1); this.ev.push({ t: 'capo', c }); return c; }
  // quanto ha fatto chi gioca per la sua squadra: senza una parte minima la vittoria non vale
  parte() { let T = 0; for (const c of this.C) if (c.sq === 1 && c.k !== -2) T += c.contributo; return T ? this.io.contributo / T : 0; }
  chiudi(vinta) { const p = this.sq2 ? this.parte() : 1; this.fine = { vinta: vinta && p >= PARTE, squadra: vinta, parte: p }; }
  get vinta() { return !!this.fine?.vinta; }
  classifica() { return this.C.filter(c => c.k !== -2).sort((a, b) => this.modo === 'ultimo' ? (this.gioca(b) - this.gioca(a)) || (a.posto || 0) - (b.posto || 0) || b.tot - a.tot : b.tot - a.tot); }
  // ---------- salvare: i colpi in volo non si tengono, il resto sì
  salva() { const q = x => round(x * 10) / 10; return { o: { ...this.o, vuoto: undefined }, t: q(this.t), raggio: q(this.raggio), ac: q(this.attesaCapo), capi: this.capi, vite: this.vite, pun: this.punteggi.map(q), C: this.C.filter(c => !(c.k === -2 && !c.vivo)).map(c => ({ k: c.k, sq: c.sq, cid: c.cid, n: c.nome, x: q(c.x), y: q(c.y), a: q(c.ang), v: c.vivo ? 1 : 0, p: round(c.punti), l: c.liv, s: c.s, hp: q(c.hp), vf: c.vitaFissa, f: c.fatti, ca: c.cadute, co: round(c.contributo), r: c.rinasce ? q(c.rinasce - this.t) : 0, m: round(c.max), to: round(c.tot), ri: c.riserva, st: c.storia, po: c.posto, pr: c.presi, g: c.guardiani, vf2: c.cls.capo ? 1 : 0, ve: q(c.vel) })), X: this.X.map(f => [f.k, round(f.x), round(f.y), round(f.hp)]) }; }
  static riprendi(s) {
    const M = new Mondo({ ...s.o, vuoto: 1 }); M.o = s.o; M.mappa.muri = M.mappa.M.some(x => x); M.C = []; M.t = s.t; M.tic = round(s.t * 30); M.raggio = s.raggio; M.attesaCapo = s.ac; M.capi = s.capi; M.vite = s.vite || 0; M.punteggi = s.pun; const L = LIVELLI[M.lv]; for (const z of s.C) { if (!CL[z.cid]) return null; const c = M.nuovo(z.sq, z.k, z.cid); c.nome = z.n; c.liv = z.l; c.s = z.s; c.vitaFissa = z.vf; c.conti(); Object.assign(c, { x: z.x, y: z.y, ox: z.x, oy: z.y, ang: z.a, vivo: !!z.v, punti: z.p, hp: z.hp, fatti: z.f, cadute: z.ca, contributo: z.co, rinasce: z.r ? M.t + z.r : 0, max: z.m, tot: z.to, riserva: z.ri, storia: z.st, posto: z.po, presi: z.pr, guardiani: z.g, nato: M.t, scudo: z.k !== -2 ? 2 : 0 }); c.hx.fill(c.x); c.hy.fill(c.y); if (c.k >= 0) { const amico = M.sq2 && c.sq === 1; c.testa = new Testa(c, CARATTERI[c.k], amico ? L.amici : max(0, L.testa - (M.modo === 'ultimo' ? .45 : 0)), M.r.int(1, 1e9)); c.bott = amico ? 1 : L.cresce; } if (z.vf2) c.vel = z.ve; }
    M.io = M.C[0]; if (!M.io || M.io.k !== -1) return null; if (M.modo === 'dominio') M.bastioni = M.C.filter(c => c.cls.corpo === 'bastione'); if (M.modo === 'rocche') { M.rocche = M.C.filter(c => c.cid === 'rocca'); if (M.rocche.length < 2) return null; } for (const [k, x, y, hp] of s.X) { const C = CRISTALLI[k]; M.X.push({ k, x, y, ox: x, oy: y, vx: 0, vy: 0, a: M.r() * TAU, va: (M.r() - .5) * .5, g: M.r() * TAU, r: C.r, hp, mhp: C.hp, d: C.d, xp: C.xp, colpitoA: -9, nata: -9 }); } return M;
  }
}
export const BASE = 1000, PARTE = .05;
const MINI = { ...CL.carro.canne[0], d: .4, hp: .6, v: 1, rin: 0, dur: .75, w: 20 }, SCIA = { ...MINI, d: .3, hp: .7, dur: .4, v: .9, dis: 2 }, SCHEG = { ...MINI, d: .42, hp: .8, dur: .5, v: .9 };
