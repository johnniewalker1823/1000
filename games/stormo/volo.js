// Il volo: corpi, colpi, scudi, danni, chi pilota da solo, e la regia di una missione. Nessun disegno: si prova a migliaia con node (prova.mjs).
// Tutto lo stato è fatto di oggetti semplici, così una missione a metà si salva com'è. Assi di una nave: f = avanti, u = alto, d = destra.
import { ARMI, MISSILI, NAVI, GUASTI } from './navi.js';
const { min, max, abs, sqrt, sin, cos, PI, floor, hypot, exp } = Math;
export const V = { s: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], a: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], k: (a, k) => [a[0] * k, a[1] * k, a[2] * k], ak: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], p: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => hypot(a[0], a[1], a[2]), n: a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };
export const lim = (v, a, b) => v < a ? a : v > b ? b : v;
export const dist = (a, b) => hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]);
export const destra = s => V.x(s.u, s.f);
// da coordinate del mondo a quelle della nave: [destra, alto, avanti]
export const locale = (s, v) => { const d = destra(s); return [V.p(v, d), V.p(v, s.u), V.p(v, s.f)]; };
export const mondo = (s, l) => { const d = destra(s); return [s.p[0] + d[0] * l[0] + s.u[0] * l[1] + s.f[0] * l[2], s.p[1] + d[1] * l[0] + s.u[1] * l[1] + s.f[1] * l[2], s.p[2] + d[2] * l[0] + s.u[2] * l[1] + s.f[2] * l[2]]; };
const ruota = (v, a, t) => { const c = cos(t), s = sin(t), k = V.p(v, a) * (1 - c), x = V.x(a, v); return [v[0] * c + x[0] * s + a[0] * k, v[1] * c + x[1] * s + a[1] * k, v[2] * c + x[2] * s + a[2] * k]; };
export function gira(s, su, dx, ro) { if (dx) s.f = ruota(s.f, s.u, dx); if (su) { const d = destra(s); s.f = ruota(s.f, d, -su); s.u = ruota(s.u, d, -su); } if (ro) s.u = ruota(s.u, s.f, ro); s.f = V.n(s.f); s.u = V.n(V.ak(s.u, s.f, -V.p(s.u, s.f))); }
export const guarda = (s, a) => { s.f = V.n(a); let u = abs(s.f[1]) > .95 ? [0, 0, 1] : [0, 1, 0]; s.u = V.n(V.ak(u, s.f, -V.p(u, s.f))); };
// dove sarà il bersaglio quando il colpo arriva
export function anticipo(s, b, v) { const r = V.s(b.p, s.p), w = V.s(b.w, s.w), A = V.p(w, w) - v * v, B = 2 * V.p(r, w), C = V.p(r, r), D = B * B - 4 * A * C; let t = V.l(r) / v; if (abs(A) > 1 && D > 0) { const q = sqrt(D), a = (-B - q) / (2 * A), b2 = (-B + q) / (2 * A); t = a > 0 && b2 > 0 ? min(a, b2) : max(a, b2); if (!(t > 0)) t = V.l(r) / v; } t = min(t, 3); return V.ak(r, w, t); }

// quanto aiuta il gioco ai tre livelli. mira: gradi entro cui i colpi piegano verso l'anticipo; addosso: quanti nemici sparano insieme a chi gioca
export const LIV = [{ dan: .74, mira: 3, seg: .4, err: .042, addosso: 2, ai: .78, gua: .35 }, { dan: 1, mira: 2.4, seg: .28, err: .032, addosso: 3, ai: .92, gua: .6 }, { dan: 1.16, mira: 1.9, seg: .2, err: .027, addosso: 4, ai: 1, gua: .85 }];
const seme = (o) => { o.r = (o.r + 0x6D2B79F5) | 0; let t = Math.imul(o.r ^ o.r >>> 15, 1 | o.r); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const allineato = (s, n) => V.p(s.f, n) > .9;
export class Volo {
  // m = missione (missioni.js), o = { lv, seme, caccia, gregari: [{ id, caccia, bravura, grinta, ordine }] }
  constructor(m, o, stato) {
    this.m = m; this.ev = []; if (stato) { Object.assign(this, stato); return; }
    this.lv = o.lv; this.r = (o.seme * 2654435761 + 17) | 0; this.t = 0; this.id = 1; this.N = []; this.C = []; this.M = []; this.S = []; this.B = []; this.nav = 0; this.fatti = m.nav.map(() => null); this.fine = null; this.quiete = 0; this.ucc = {}; this.ass = []; this.giu = []; this.stat = { colpi: 0, segno: 0, danni: 0, missili: 0 }; this.scudi = 0; this.agg = 0; this.arma = 0; this.casa = [0, 0, 0]; this.rotta0 = 1; this.spinta = 0;
    const lev = this.crea('levante', 0, [0, -160, -900], [0, 0, 1]); this.lev = lev.id;
    const io = this.crea(o.caccia || m.caccia, 0, [0, 0, 0], this.verso(0)); io.io = 1; io.man = .65; this.io = io.id; io.nome = o.nome || 'Tu'; io.v = io.vm * .8;
    (o.gregari || []).forEach((g, i) => { const s = this.crea(g.caccia || m.caccia, 0, V.a(io.p, [i ? -130 : 130, -20, -90]), io.f); Object.assign(s, { gre: g.id, nome: g.nome, ai: this.cervello(s, { br: g.bravura, gr: g.grinta, ub: g.ubbidienza ?? .9 }), ord: g.ordine || 'libero', posto: i }); s.v = io.v; });
  }
  caso() { return seme(this); }
  da(a, b) { return a + (b - a) * this.caso(); }
  dirCaso() { const z = this.da(-1, 1), a = this.da(0, PI * 2), r = sqrt(1 - z * z); return [r * cos(a), z * .5, r * sin(a)]; }
  posNav(i) { return i < this.m.nav.length ? this.m.nav[i].p : this.nave(this.lev)?.p || this.casa; }
  verso(i) { return V.n(V.s(this.posNav(i), [0, 0, 0])); }
  nave(id) { return this.N.find(s => s.id === id); }
  get pes() { const p = this.m.pes; return p === undefined ? 1 : p[this.lv] ?? p; }
  get mio() { return this.nave(this.io); }
  crea(k, lato, p, f) {
    const T = NAVI[k], s = { id: this.id++, k, lato, p: [...p], f: [0, 0, 1], u: [0, 1, 0], w: [0, 0, 0], v: T.vel * .7, vm: T.vel, g: [0, 0, 0], sc: [T.sc, T.sc], co: [T.cor, T.cor], st: T.str, en: T.en || 100, ca: T.carb || 60, ric: T.armi.map(() => 0), rt: T.torri?.map((q, i) => ({ v: T.gr > 0 && T.r > 200 ? 60 : 40, c: .5 + i * .13 })), mis: { ...T.mis }, man: 1, pb: 0, col: 0, fu: 0 };
    guarda(s, f); if (T.ir) s.ai = this.cervello(s, {}); if (T.coda) s.cod = 1; if (s.io === undefined && !T.ir && !T.gr) s.gua = GUASTI.map(() => 0); this.N.push(s); return s;
  }
  // dopo due minuti di duello, o tre e mezzo nello stesso punto, i caccia nemici non hanno più fiato: niente scarti, scudi che non tornano
  stanco(s) { return s.ai?.eta > 110 || !!this.st && this.st.t > 210; }
  cervello(s, o) { const L = LIV[this.lv]; return { fa: 'attacca', t: 0, br: o.br ?? L.ai, gr: o.gr ?? this.da(.4, .9), ub: o.ub ?? 1, rf: 0, dz: this.dirCaso(), mt: this.da(3, 8), pz: this.da(0, 9) }; }
  dice(...x) { this.ev.push(x); if (this.ev.length > 60) this.ev.shift(); }
  nemici(s) { return this.N.filter(q => q.lato !== s.lato && q.st > 0); }
  get caccia() { return this.N.filter(q => q.lato && !NAVI[q.k].gr); }

  // ---------------- un passo. i = comandi di chi gioca: x, y (-1..1), man, fuoco, pb
  passo(dt, i = {}) {
    if (this.fine && this.fine.via) return; this.t += dt; const io = this.mio; if (io) this.guida(io, dt, i);
    for (const s of this.N) { if (!s.io) this.pensa(s, dt); }
    for (const s of this.N) this.muovi(s, dt); this.urti(dt); this.colpi(dt); this.missili(dt); this.mine(dt);
    for (const b of this.B) { b.t += dt; b.p = V.ak(b.p, b.w, dt); } if (this.B.length) this.B = this.B.filter(b => b.t < b.d);
    if (this.N.some(s => s.st <= 0)) this.N = this.N.filter(s => s.st > 0); this.regia(dt);
  }
  // chi gioca
  guida(s, dt, i) {
    const T = NAVI[s.k], g = T.gir, m = v => lim(v || 0, -1, 1), q = v => v * (.45 + .55 * abs(v)); s.man = i.man ?? s.man; const c = 1 - exp(-dt * 9), [ax, ay, ar] = this.segui(s, dt);
    s.g[0] += (q(m(i.y)) * g * ar + ay - s.g[0]) * c; s.g[1] += (q(m(i.x)) * g * ar + ax - s.g[1]) * c; s.g[2] += (-s.g[1] * .32 - s.g[2]) * c;
    s.agi = (s.agi || 0) + (lim(hypot(s.g[0], s.g[1]) / g + (s.pb ? .35 : 0), 0, 1.2) - (s.agi || 0)) * (1 - exp(-dt * 2.2)); s.pb = i.pb && s.ca > (s.pbv ? 0 : 6) ? 1 : 0; s.pbv = s.pb; if (s.pb) s.ca = max(0, s.ca - dt * (11 + s.gua[5] * 12)); else s.ca = min(T.carb, s.ca + dt * 1.6);
    this.aggancia(s, dt); if (i.fuoco) this.spara(s, dt);
    if (this.scossa > 0) this.scossa -= dt;
  }
  // l'aiuto all'inseguimento: con l'anticipo vicino al mirino la cloche si fa più dolce, e una parte del moto del bersaglio la segue la nave. Il resto lo mette il pollice
  segui(s, dt) { const b = this.nave(s.tg), A = LIV[this.lv].seg * (this.aiuto ?? 1); if (!A || !b || !b.lato || NAVI[b.k].gr) { this.sn = 0; return [0, 0, 1]; } const a = anticipo(s, b, this.velColpo(s)), L = V.l(a), n = V.k(a, 1 / (L || 1)), c = Math.acos(lim(V.p(n, s.f), -1, 1)), k = L < 2600 ? lim(1.5 - c / .13, 0, 1) : 0; let o = [0, 0, 1 - .4 * k * A]; if (k && this.sn && this.snt === b.id) { const w = locale(s, V.k(V.s(n, this.sn), 1 / dt)), M = NAVI[s.k].gir * .8, l = locale(s, n); o = [lim(w[0] + l[0] * 1.6, -M, M) * k * A, lim(w[1] + l[1] * 1.6, -M, M) * k * A, o[2]]; } this.sn = n; this.snt = b.id; return o; }
  energia(s, dt) {
    const T = NAVI[s.k]; if (T.gr) { for (const j of [0, 1]) s.sc[j] = min(T.sc, s.sc[j] + dt * T.sc * .006); return; } const gu = s.gua || GUASTI.map(() => 0); s.en = min(T.en || 100, s.en + dt * 21); if (s.gua) for (let j = 0; j < 7; j++) if (s.gua[j] > 0) s.gua[j] = max(0, s.gua[j] - dt * .006);
    const pesi = s.io ? [[.5, .5], [.85, .15], [.15, .85]][this.scudi] : [.5, .5], tot = T.sc * (s.io ? .018 + .062 * s.en / T.en : .035) * (1 - gu[3] * .7); s.col = max(0, s.col - dt); if (s.col > 0 || s.lato && this.stanco(s)) return; for (const j of [0, 1]) { const tetto = T.sc * (s.io && this.scudi ? pesi[j] > .5 ? 1.35 : .55 : 1); if (s.sc[j] < tetto && s.en > 12) { s.sc[j] = min(tetto, s.sc[j] + tot * pesi[j] * 2 * dt); s.en -= dt * 2.5; } else if (s.sc[j] > tetto) s.sc[j] = max(tetto, s.sc[j] - dt * T.sc * .3); }
  }
  muovi(s, dt) {
    const T = NAVI[s.k]; this.energia(s, dt); gira(s, s.g[0] * dt, s.g[1] * dt, s.g[2] * dt); const vm = T.vel * (1 - (s.gua?.[2] || 0) * .45), meta = s.pb ? T.pb * (1 - (s.gua?.[5] || 0) * .3) : vm * lim(s.man, 0, 1); s.v += (meta - s.v) * (1 - exp(-dt * (s.pb ? 2.4 : T.gr ? .3 : 1.6)));
    const c = 1 - exp(-dt * (T.gr ? 1 : 3.6)); for (let j = 0; j < 3; j++) { s.w[j] += (s.f[j] * s.v - s.w[j]) * c; if (s.sp) s.w[j] += s.sp[j]; s.p[j] += s.w[j] * dt; } s.sp = null; for (let j = 0; j < s.ric.length; j++) s.ric[j] = max(0, s.ric[j] - dt); if (s.fu > 0) s.fu -= dt;
  }
  // ---------------- armi
  gittata(s) { return NAVI[s.k].armi.reduce((a, [k]) => max(a, ARMI[k].g), 0); }
  velColpo(s) { const A = NAVI[s.k].armi; return ARMI[A[s.io ? min(this.arma ? this.arma - 1 : 0, A.length - 1) : 0][0]].v; }
  spara(s) {
    const T = NAVI[s.k], b = this.nave(s.tg), d = destra(s); let uno = 0; T.armi.forEach(([k, n], j) => {
      if (s.ric[j] > 0 || s.io && this.arma && this.arma - 1 !== j) return; const A = ARMI[k], costo = A.en * n / 2 * 1.35; if (A.en && s.en < costo + 1) { if (s.io && !(this.secco > this.t)) { this.secco = this.t + 1; this.dice('secco'); } return; } s.en -= costo; s.ric[j] = A.ric * (1 + (s.gua?.[1] || 0) * 1.2) * (s.ai ? 1.25 - s.ai.br * .2 : 1); uno = 1;
      for (let z = 0; z < n; z++) { const lato = n > 1 ? z ? 1 : -1 : 0, x = lato * T.r * (.42 + j * .2), p = V.ak(V.ak(s.p, d, x), s.f, T.r * .5); let f = s.f; if (s.io) { this.stat.colpi++; if (b && b.lato) f = this.aiuta(s, b, A); } else if (s.ai && b) { const e = LIV[this.lv].err * (s.lato ? 1 : 1.25) * (1.5 - .5 * s.ai.br) * this.sfugge(b); f = V.n(V.a(this.punta(s, b, A), [this.da(-e, e), this.da(-e, e), this.da(-e, e)])); } else if (s.io === undefined) f = s.f;
        this.C.push({ p, q: p, w: V.ak(s.w, f, A.v), t: A.g / A.v, d: A.d, l: s.lato, da: s.id, c: A.c }); }
      this.dice('sparo', s.id, k); }); if (uno && s.io) this.sparato = this.t; return uno;
  }
  // quanto è difficile da prendere chi gioca: dritto e regolare quasi niente, in piena virata più del doppio
  sfugge(b) { return b.io ? .62 + 1.75 * (b.agi || 0) : 1; }
  punta(s, b, A) { const a = V.n(anticipo(s, b, A.v)); return V.p(a, s.f) > .985 ? a : s.f; }
  // l'aiuto alla mira: i colpi piegano verso l'anticipo solo se il muso è già quasi lì, e mai più di quel tanto
  aiuta(s, b, A) { const a = anticipo(s, b, A.v), L = V.l(a); if (L > A.g * 1.15) return s.f; const n = V.n(a), c = Math.acos(lim(V.p(n, s.f), -1, 1)), m = (this.mira ?? LIV[this.lv].mira) * PI / 180; if (c > m * 1.6) return s.f; const k = c < m ? 1 : m / c * .7; return V.n(V.a(V.k(s.f, 1 - k), V.k(n, k))); }
  aggancia(s, dt) { const k = this.missile(s), M = k && MISSILI[k], b = this.nave(s.tg); if (!M || !M.agg || !b || !b.lato || M.grosse && !NAVI[b.k].gr) { this.agg = 0; return; } const r = V.s(b.p, s.p), D = V.l(r), a = V.p(V.n(r), s.f), coda = !M.coda || V.p(V.n(r), b.f) > .1; if (a > .955 && D < 3600 && coda) { const pr = this.agg; this.agg = min(1, this.agg + dt / (M.agg * (1 + s.gua[6]))); if (pr < 1 && this.agg >= 1) this.dice('aggancio'); } else this.agg = max(0, this.agg - dt * 1.5); }
  missile(s = this.mio) { if (!s) return null; if (!(s.mis[s.sm] > 0)) s.sm = Object.keys(s.mis).find(k => s.mis[k] > 0); return s.sm; }
  cambiaMissile() { const s = this.mio, L = Object.keys(s.mis).filter(k => s.mis[k] > 0); if (!L.length) return; s.sm = L[(L.indexOf(s.sm) + 1) % L.length]; this.agg = 0; }
  // lancia di chi gioca: senza aggancio non si parte (il razzo e il segugio sì)
  lancia() { const s = this.mio, k = this.missile(s), M = MISSILI[k]; if (!s || !k) return this.dice('vuoto'), false; if (this.t < (this.ultimoM || 0) + .6) return false; if (M.agg && this.agg < 1) return this.dice('noaggancio', k), false; this.ultimoM = this.t; const b = this.nave(s.tg); let f = s.f; if (!M.gir && b?.lato) { const a = V.n(anticipo(s, b, M.v)); if (V.p(a, s.f) > .994) f = a; } s.mis[k]--; this.stat.missili++; let tg = M.gir ? s.tg : 0; if (M.solo) tg = this.nemici(s).filter(q => !NAVI[q.k].gr).sort((a, b) => dist(a, s) - dist(b, s))[0]?.id || 0; this.parteM(s, k, tg); if (f !== s.f) { const m = this.M.at(-1); m.f = [...f]; m.v = V.l(s.w) + 420; m.w = V.k(f, m.v); } this.agg = 0; return true; }
  parteM(s, k, tg) { const M = MISSILI[k]; this.M.push({ id: this.id++, k, p: V.ak(V.ak(s.p, s.u, -9), s.f, 20), w: V.ak(s.w, s.f, 160), f: [...s.f], u: [...s.u], v: V.l(s.w) + 160, tg, l: s.lato, da: s.id, t: M.vita }); this.dice('missile', s.id, tg); }
  missili(dt) {
    if (!this.M.length) return; for (const m of this.M) { const T = MISSILI[m.k], b = this.nave(m.tg); m.t -= dt; m.v = min(T.v, m.v + 620 * dt); if (b && T.gir) { const a = V.n(anticipo(m, b, T.v)), an = Math.acos(lim(V.p(a, m.f), -1, 1)), g = T.gir * (b.io && b.pb ? .62 : 1); if (an > 1.6 && T.vita - m.t > 1) m.tg = 0; if (an > .001) { const k = min(1, g * dt / an); m.f = V.n(V.a(V.k(m.f, 1 - k), V.k(a, k))); } }
      m.w = V.k(m.f, m.v); const q = m.p; m.p = V.ak(m.p, m.w, dt); for (const s of this.N) { if (s.lato === m.l || T.vita - m.t < .15) continue; if (this.tocca(s, q, m.p, 14)) { this.ferisci(s, (s.lato ? T.d : T.dn || T.d) * (s.io ? LIV[this.lv].dan * this.pes * .85 : 1) * (T.grosse && !NAVI[s.k].gr ? .25 : 1), m.p, m.da, 1); m.t = 0; this.botto(m.p, 40, .7); break; } }
      if (m.t > 0) for (const a of this.S) if (V.l(V.s(a.p, m.p)) < a.r) { m.t = 0; this.botto(m.p, 30, .6); break; } } this.M = this.M.filter(m => m.t > 0);
  }
  // un segmento contro la forma vera della nave (elissoidi)
  tocca(s, a, b, piu = 0) {
    const T = NAVI[s.k], R = T.r + piu, ab = V.s(b, a), L = V.p(ab, ab) || 1, k = lim(V.p(V.s(s.p, a), ab) / L, 0, 1); if (V.l(V.s(V.ak(a, ab, k), s.p)) > R * 1.02) return null; const A = locale(s, V.s(a, s.p)), B = locale(s, V.s(b, s.p));
    for (const [cx, cy, cz, rx, ry, rz] of T.forma) { const h = piu + 3, x = (A[0] - cx) / (rx + h), y = (A[1] - cy) / (ry + h), z = (A[2] - cz) / (rz + h), dx = (B[0] - A[0]) / (rx + h), dy = (B[1] - A[1]) / (ry + h), dz = (B[2] - A[2]) / (rz + h), aa = dx * dx + dy * dy + dz * dz, bb = x * dx + y * dy + z * dz, cc = x * x + y * y + z * z - 1, D = bb * bb - aa * cc; if (cc < 0) return A; if (D < 0 || aa < 1e-9) continue; const t = (-bb - sqrt(D)) / aa; if (t >= 0 && t <= 1) return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]; } return null;
  }
  colpi(dt) {
    for (const c of this.C) { c.t -= dt; c.q = c.p; c.p = V.ak(c.p, c.w, dt); let preso = null, L; for (const s of this.N) { if (s.lato === c.l || s.id === c.da || abs(s.p[0] - c.p[0]) > NAVI[s.k].r + 90 || abs(s.p[1] - c.p[1]) > NAVI[s.k].r + 90 || abs(s.p[2] - c.p[2]) > NAVI[s.k].r + 90) continue; L = this.tocca(s, c.q, c.p, NAVI[s.k].gr ? 2 : c.da === this.io ? 5 : 1); if (L) { preso = s; break; } }
      if (preso) { const p = mondo(preso, L); if (c.da === this.io) this.stat.segno++; const coda = c.da === this.io && !NAVI[preso.k].gr && L[2] < 0 && V.p(V.n(c.w), preso.f) > .8 ? 1.3 : 1; this.ferisci(preso, c.d * coda * (preso.io ? LIV[this.lv].dan * this.pes : 1), p, c.da, 0, L); c.t = 0; continue; }
      for (const a of this.S) { if (a.t < 0) continue; const r = a.r + 4; if (abs(a.p[0] - c.p[0]) < r && abs(a.p[1] - c.p[1]) < r && abs(a.p[2] - c.p[2]) < r && V.l(V.s(a.p, c.p)) < r) { c.t = 0; this.scintilla(c.p, 2); if (a.mina) { a.t = -1; this.botto(a.p, 60, .9); this.dice('mina'); } break; } } }
    this.C = this.C.filter(c => c.t > 0);
  }
  scintilla(p, c, w = [0, 0, 0]) { if (this.B.length < 70) this.B.push({ p: [...p], w, t: 0, d: .22, r: 9, c }); }
  botto(p, r, d = 1.1, w = [0, 0, 0]) { this.B.push({ p: [...p], w, t: 0, d, r, c: 9 }); this.dice('botto', [...p], r); }
  // chi vola con te rende quanto più combatti tu. Danno: scudo davanti o dietro, poi corazza, poi struttura e strumenti
  ferisci(s, d, p, da, mis = 0, L = null) {
    if (s.st <= 0 || s.intoc) return; const T = NAVI[s.k], l = L || locale(s, V.s(p, s.p)), j = l[2] >= 0 ? 0 : 1, chi = this.nave(da); if (s.lato && chi && !chi.io) d *= lim(this.stat.segno * 7 / (this.t + 20), .1, 1); const era = d; s.col = 2.2; if (s.lato === 0 && !s.io && !T.gr && chi?.io) this.dice('amico', s.id); if (s.ai && chi) { if (chi.io && s.ai.di !== chi.id && this.caso() < .3) s.tg = chi.id; s.ai.di = chi.id; s.ai.dt = 2.5; }
    if (s.io) { this.stat.danni += d; this.scossa = max(this.scossa || 0, min(.6, .12 + d * .012)); }
    if (s.sc[j] > 0) { const k = min(s.sc[j], d); s.sc[j] -= k; d -= k; this.scintilla(p, s.lato ? 6 : 5, s.w); this.dice('scudo', s.id, j, l[0]); if (d <= 0) { if (s.io && s.sc[j] < 1) this.dice('scudogiu', j); return; } }
    this.scintilla(p, 7, s.w); if (s.rt && !mis) s.rt.forEach((q, i) => { if (q.v > 0 && V.l(V.s(T.torri[i], l)) < (T.r > 200 ? 46 : 32)) { q.v -= d; if (q.v <= 0) { this.botto(p, 26, .7, s.w); if (da === this.io) this.dice('torre'); } } });
    if (s.co[j] > 0) { const k = min(s.co[j], d); s.co[j] -= k; d -= k; if (s.io) this.dice('corazza', j, l[0]); if (!s.io && d > 0) this.dice('squarcio', s.id); if (d <= 0) { if (s.gua && this.caso() < era / T.cor * .5 * LIV[this.lv].gua) this.guasto(s); return; } }
    s.st -= d; s.fu = 9; if (s.io) this.dice('struttura', l[0]); if (s.gua && this.caso() < .6 * LIV[this.lv].gua) this.guasto(s); if (s.st <= 0) this.muore(s, da);
  }
  guasto(s) { const j = floor(this.caso() * 7); s.gua[j] = min(1, s.gua[j] + this.da(.35, .7)); if (s.io) this.dice('guasto', j); }
  muore(s, da) {
    const T = NAVI[s.k], chi = this.nave(da); s.st = 0; this.botto(s.p, T.r * 1.5, T.gr ? 3.2 : 1.3, V.k(s.w, .5)); if (T.gr && T.r > 60) for (let i = 0; i < 9; i++) this.B.push({ p: mondo(s, [this.da(-.3, .3) * T.r, this.da(-.15, .15) * T.r, this.da(-.8, .8) * T.r]), w: V.k(s.w, .4), t: -i * .22, d: 1.6, r: T.r * this.da(.25, .6), c: 9 });
    if (s.io) { this.fine = { via: 1, morto: 1 }; this.dice('morte'); return; } if (s.lato) { if (chi) { const n = chi.io ? 'io' : chi.gre; if (n) { (this.ucc[n] ??= []).push(s.k); if (s.asso) this.ass.push([n, s.asso]); } } this.dice('abbattuto', s.id, da, s.k, s.asso || '', chi?.gre || (chi?.io ? 'io' : '')); }
    else if (s.gre) { this.giu.push(s.gre); this.dice('caduto', s.gre); } else this.dice('perso', s.k, s.id);
    if (this.mio?.tg === s.id) { this.mio.tg = 0; this.mirato = this.t; }
  }
  // ---------------- urti fra corpi, sassi e mine
  urti(dt) {
    const N = this.N; for (let i = 0; i < N.length; i++) { const a = N[i], A = NAVI[a.k]; if (a.st <= 0) continue; for (let j = i + 1; j < N.length; j++) { const b = N[j], B = NAVI[b.k]; if (b.st <= 0 || A.gr && B.gr) continue; const D = V.s(b.p, a.p), R = A.r + B.r; if (abs(D[0]) > R || abs(D[1]) > R || abs(D[2]) > R) continue; const gr = A.gr ? a : B.gr ? b : null; let urto = false, n; if (gr) { const pi = gr === a ? b : a, L = this.tocca(gr, pi.p, V.ak(pi.p, pi.w, dt), 16); if (L) { urto = true; const c = NAVI[gr.k].forma[0]; n = V.n(V.a(V.k(destra(gr), L[0] - c[0]), V.a(V.k(gr.u, L[1] - c[1]), V.k(gr.f, (L[2] - c[2]) * .05)))); if (gr === a) n = V.k(n, 1); pi.p = V.ak(pi.p, n, 10); pi.sp = V.k(n, 160); if (pi.io || pi.lato) this.ferisci(pi, pi.io ? 12 : 4, V.ak(pi.p, n, -9), gr.id); this.urt = (this.urt || 0) + 1; } } else { const l = V.l(D); if (l < (A.r + B.r) * .42) { n = V.k(D, 1 / (l || 1)); a.sp = V.k(n, -90); b.sp = V.k(n, 90); a.p = V.ak(a.p, n, -4); b.p = V.ak(b.p, n, 4); this.urt = (this.urt || 0) + 1; this.ferisci(a, a.io ? 10 : 5, V.ak(a.p, n, 9), b.id); this.ferisci(b, b.io ? 10 : 5, V.ak(b.p, n, -9), a.id); if (a.io || b.io) this.dice('urto'); } } }
      for (const s of this.S) { if (s.t < 0) continue; const D = V.s(a.p, s.p), R = s.r + (A.gr ? A.r * .3 : A.r * .45); if (abs(D[0]) > R || abs(D[1]) > R || abs(D[2]) > R) continue; const l = V.l(D); if (l < R) { const n = V.k(D, 1 / (l || 1)); if (s.mina) { if (a.lato) continue; s.t = -1; this.botto(s.p, 70, 1); this.ferisci(a, a.io ? 55 * LIV[this.lv].dan * this.pes : 20, s.p, 0, 1); this.dice('mina'); } else if (!A.gr) { a.p = V.ak(s.p, n, R + 2); a.sp = V.k(n, 150); this.sbat = (this.sbat || 0) + (a.io ? 0 : 1); this.ferisci(a, a.io ? 22 * (.5 + a.v / A.vel) * LIV[this.lv].dan * this.pes : 6, V.ak(a.p, n, -9), 0); if (a.io) this.dice('urto'); } } } }
  }
  mine(dt) { if (!this.S.length) return; const io = this.mio; for (const s of this.S) { s.a = (s.a || 0) + dt * (s.gi || .1); if (s.mina && s.t >= 0) { let p = null, d0 = 520; for (const n of this.N) if (!n.lato && !NAVI[n.k].gr) { const d = dist(n, s); if (d < d0) { d0 = d; p = n; } } if (p) { s.p = V.ak(s.p, V.n(V.s(p.p, s.p)), 95 * dt); s.sv = 1; if (p === io && !s.av) { s.av = 1; this.dice('minav'); } } else s.sv = 0; } } if (this.S.some(s => s.t < 0)) this.S = this.S.filter(s => s.t >= 0); }

  // ---------------- chi pilota da solo
  vira(s, d, forza = 1, dt = .016) { // porta il muso verso d (vettore del mondo, normale)
    const T = NAVI[s.k], l = locale(s, d), g = T.gir * forza, an = Math.atan2(hypot(l[0], l[1]), l[2]), h = hypot(l[0], l[1]) || 1, k = lim(an * 3.2, 0, 1), c = 1 - exp(-dt * 5); const x = l[0] / h, y = l[1] / h; s.g[0] += (y * k * g - s.g[0]) * c; s.g[1] += (x * k * g - s.g[1]) * c; s.g[2] += (T.gr ? -destra(s)[1] * .2 - s.g[2] : -x * k * g * .55 - destra(s)[1] * .35 - s.g[2]) * c; return an;
  }
  // scansa ciò che sta davanti: navi, sassi. Restituisce la direzione corretta
  scansa(s, d, tranne = 0) {
    const T = NAVI[s.k]; let o = d, urg = 0; const prova = (p, R, w) => { const r = V.s(p, s.p), D = V.l(r), quanto = D - R; if (quanto > 1100) return; const rel = w ? V.s(s.w, w) : s.w, v = V.l(rel) || 1, t = lim(V.p(r, rel) / (v * v), 0, 2.4), q = V.s(r, V.k(rel, t)), m = V.l(q), lim0 = R + T.r * .7 + 26; if (quanto < 20 || m < lim0 && t > 0) { const via = V.n(m > 1 ? V.k(q, -1) : V.a(s.u, V.k(destra(s), .3))), f = lim((lim0 - m) / lim0 + .25, 0, 1) * lim(1.35 - quanto / 900, .2, 1.6); if (f > .02) { o = V.a(o, V.k(via, f * 2.4)); urg = max(urg, f); } } };
    for (const n of this.N) if (n !== s && n.st > 0 && n.id !== tranne) { const N = NAVI[n.k]; if (abs(n.p[0] - s.p[0]) > 1700) continue; if (N.gr) { for (const e of N.forma) { const c = mondo(n, [e[0], e[1], e[2]]), z = locale(n, V.s(s.p, c)), k = lim(z[2], -e[5], e[5]) * .85; prova(V.ak(c, n.f, k), max(e[3], e[4]) + 20, n.w); } } else prova(n.p, N.r * .8, n.w); }
    for (const a of this.S) if (!a.mina || s.lato === 0) prova(a.p, a.r + (a.mina ? 60 : 8), null); s.urg = urg; return urg ? V.n(o) : d;
  }
  scegli(s) { // il bersaglio che conviene: vicino, davanti, non già preso da altri
    let b = null, m = 1e9; for (const q of this.N) { if (q.lato === s.lato || q.st <= 0 || q.intoc) continue; const Q = NAVI[q.k], r = V.s(q.p, s.p), D = V.l(r); let v = D * (1.6 - .6 * V.p(V.k(r, 1 / (D || 1)), s.f)); if (s.lato && q.io) v *= this.provoca > this.t ? .3 : .62; if (Q.gr) v *= s.lato ? s.caccia === 'grosse' ? .25 : q.k === 'levante' && this.t < 30 ? 9 : 1.7 : 2.6; if (s.lato === 0 && q.id === this.mio?.tg) v *= s.ord === 'copri' ? 1 : 1.5; if (!Q.gr) v *= 1 + .35 * this.N.filter(z => z !== s && z.lato === s.lato && z.tg === q.id).length; if (s.lato === 0 && s.ord === 'copri' && q.tg === this.io) v *= .3; if (v < m) { m = v; b = q; } } return b;
  }
  addosso(s, b) { if (!b?.io) return true; const L = this.N.filter(q => q.lato && q.tg === b.id && q.ai && q.ai.fa === 'attacca' && !NAVI[q.k].gr).sort((x, y) => dist(x, b) - dist(y, b)); return L.indexOf(s) < LIV[this.lv].addosso; }
  pensa(s, dt) {
    const T = NAVI[s.k]; if (T.gr) return this.grande(s, dt); const a = s.ai, io = this.mio; if (!a) return; a.t += dt; a.rf -= dt; a.dt = max(0, (a.dt || 0) - dt); a.mt -= dt; let b = this.nave(s.tg); if (s.lato && b?.lato === 0 && b.intoc) b = null; s.pb = 0; if (s.ferma > 0) { s.ferma -= dt; s.man = .3; return; }
    if (s.fuga) { const d = this.scansa(s, V.n(V.s(s.fuga, s.p))); this.vira(s, d, 1, dt); s.man = 1; s.pb = s.ca > 0 && a.t % 9 < 3 ? 1 : 0; return; }
    // gregari in formazione
    const spara0 = s.lato || s.ord !== 'forma' || this.pericolo; if (!s.lato && (s.ord === 'forma' || s.ord === 'casa' || !this.vivi(s))) { if (!(s.ord === 'forma' && this.pericolo && a.di && a.dt > 0)) return this.forma(s, io, dt); }
    if (!b || b.lato === s.lato || a.rf <= 0) { const p = s.lato || s.ord !== 'mira' || !b ? this.scegli(s) : b; if (p) { if (!b || a.rf <= 0) { s.tg = p.id; b = p; } } a.rf = this.da(2.5, 5); if (!b) { if (!s.lato) return this.forma(s, io, dt); if (s.guardia) { this.vira(s, this.scansa(s, V.n(V.s(s.guardia, s.p))), .5, dt); s.man = .5; } else s.man = .5; return; } }
    const r = V.s(b.p, s.p), D = V.l(r) || 1, n = V.k(r, 1 / D), B = NAVI[b.k], gr = B.gr, tem = 1.35 - a.br * .35;
    // qualcuno in coda? lo si sente se spara, o lo si vede se si è bravi
    let coda = null; if (!(a.dt > 0) && (a.oc = (a.oc || 0) - dt) < 0) { a.oc = .5; for (const q of this.N) if (q.lato !== s.lato && !NAVI[q.k].gr && dist(q, s) < 1100) { const z = V.n(V.s(s.p, q.p)); if (V.p(z, q.f) > .985 && V.p(z, s.f) > .1 && this.caso() < .3 + a.br * .35) { a.di = q.id; a.dt = 1.2; } } } if (a.dt > 0) { const c = this.nave(a.di); if (c && !NAVI[c.k].gr && c.lato !== s.lato && V.p(V.n(V.s(s.p, c.p)), c.f) > .9) coda = c; } const mis = this.M.find(m => m.tg === s.id && V.l(V.s(m.p, s.p)) < 900);
    if (!gr && D < 2500) a.eta = (a.eta || 0) + dt; let vai = n, forza = (.8 + a.br * .2) * (s.lato ? lim(1.3 - (a.eta || 0) / 300, .65, 1) : 1); // dopo un minuto e mezzo di duello chi sta dall'altra parte vira peggio: nessuno gira in tondo per sempre
     s.man = 1; const stanco = s.lato && !gr && this.stanco(s); if (stanco) { forza *= .6; if (a.fa === 'scarta') a.fa = 'attacca'; } if (!stanco && (coda || mis) && a.fa !== 'scarta' && this.caso() < dt * (2 + 4 * a.br)) { a.fa = 'scarta'; a.t = 0; a.fi = this.da(1.6, 3.4); a.dz = V.n(V.a(V.k(destra(s), this.caso() < .5 ? 1 : -1), V.k(s.u, this.da(-.8, .8)))); a.pbz = this.caso() < .35 * a.br; }
    if (a.fa === 'scarta') { if (a.t > a.fi) { a.fa = 'attacca'; a.t = 0; } if (a.t > a.fi * .55 && !a.volta) { a.volta = 1; a.dz = V.k(a.dz, -1); } if (a.t < .1) a.volta = 0; const f = coda ? V.n(V.s(s.p, coda.p)) : s.f; vai = V.n(V.a(V.k(f, .75), a.dz)); s.pb = a.pbz && a.t < 1.2 && s.ca > 0 ? 1 : 0; forza *= .82; }
    else if (a.fa === 'passa') { if (a.t > a.fi || D > 1900) { a.fa = 'attacca'; a.t = 0; } vai = V.n(V.a(V.k(n, -.55), V.a(s.f, V.k(a.dz, .5)))); forza *= .8; }
    else { const vicino = gr ? B.r * .7 + 300 : 230 + 110 * (1 - a.gr), A = ARMI[T.armi[0][0]]; vai = V.n(anticipo(s, b, A.v)); if (gr) { const cc = mondo(b, [0, 0, B.forma[0][2] * .5]); vai = V.n(V.s(cc, s.p)); } if (D < vicino && !(V.p(b.f, n) > .45 && !gr && D > 130) || a.t > (V.p(b.f, n) > .45 ? 22 : 13) / tem) { a.fa = 'passa'; a.t = 0; a.fi = this.da(1.8, 3.6); a.dz = this.dirCaso(); }
      const diet = V.p(b.f, n) > .3; if (!gr && diet && D < 700) s.man = lim((V.l(b.w) + (D - 340) * .5) / T.vel, .35, 1); if (!gr && s.ca > (a.cor ? 2 : 22) && D > (diet ? 1150 : 2300) && allineato(s, n)) { s.pb = 1; a.cor = 1; } else a.cor = 0; const ok = this.addosso(s, b); if (!ok) { const lat = V.n(V.x(n, a.dz)); vai = V.n(V.a(n, V.k(lat, D < 1500 ? .95 : .3))); }
      const allin = V.p(V.n(gr ? V.s(b.p, s.p) : anticipo(s, b, A.v)), s.f); if (ok && spara0 && D < A.g * .95 && allin > (gr ? .93 : .996 - .004 * (1 - a.br)) && (a.ra = (a.ra || 0) + dt) < .7 + a.br * .7 + (s.asso ? .5 : 0)) { if (this.libero(s, b, D)) this.spara(s); } else if (a.ra > 0) { a.ra = min(a.ra, .7 + a.br * .7) - dt * .9; }
      if (a.mt <= 0 && !gr && allin > .97 && D > 500 && D < 2600) { const k = Object.keys(s.mis).find(k => s.mis[k] > 0 && (!MISSILI[k].coda || diet)); if (k && !this.M.some(m => m.tg === b.id)) { s.mis[k]--; this.parteM(s, k, b.id); a.mt = this.da(11, 22) / (s.asso ? 1.5 : 1); } else a.mt = 1.5; } }
    if (s.pb) s.ca -= dt * 11; else s.ca = min(60, s.ca + dt * 2); const lon = !s.lato && io ? dist(s, io) : 0; if (lon > 7000) return this.forma(s, io, dt); if (T.coda) this.torreCoda(s, dt); this.vira(s, this.scansa(s, vai, gr && a.fa === 'attacca' && D > B.r * .7 + 340 ? b.id : 0), forza + (s.urg ? .25 : 0), dt); if (s.urg > .5) s.man = min(s.man, .75);
  }
  libero(s, b, D) { for (const q of this.N) if (q !== s && q.lato === s.lato && q !== b) { const r = V.s(q.p, s.p), t = V.p(r, s.f); if (t > 0 && t < D && V.l(V.ak(r, s.f, -t)) < NAVI[q.k].r + 14) return false; } return true; }
  vivi() { return this.N.some(q => q.lato && !q.intoc && dist(q, this.mio || q) < 9000); }
  forma(s, io, dt) { if (!io) { s.man = .4; return; } const p = mondo(io, [s.posto ? -150 : 150, -24, -120]), r = V.s(p, s.p), D = V.l(r); let d; if (D > 260) { d = V.n(V.ak(r, io.w, .5)); s.man = 1; s.pb = D > 900 ? 1 : 0; } else { d = V.n(V.ak(V.k(io.f, 260), r, 1)); s.man = lim((V.l(io.w) + V.p(r, io.f) * .9) / NAVI[s.k].vel, .05, 1); if (io.pb && D > 60) s.pb = 1; } this.vira(s, this.scansa(s, d), 1, dt); }
  torreCoda(s, dt) { s.cod = (s.cod || 0) - dt; if (s.cod > 0) return; let b = null, m = 1300; for (const q of this.N) if (q.lato !== s.lato && q.st > 0) { const r = V.s(q.p, s.p), D = V.l(r); if (D < m && V.p(r, s.f) < -.45 * D) { m = D; b = q; } } if (!b) { s.cod = .3; return; } this.torreta(s, V.ak(s.p, s.f, -NAVI[s.k].r * .7), b, s.lato ? 'torre' : 'nostra', s.lato ? 1.9 : 1.6); s.cod = .75; }
  torreta(s, p, b, k, sp) { const A = ARMI[k], e = LIV[this.lv].err * sp * (s.lato && !b.io ? 1.3 : 1) * this.sfugge(b), v = V.n(anticipo({ p, w: s.w }, b, A.v)), f = V.n(V.a(v, [this.da(-e, e), this.da(-e, e), this.da(-e, e)])); this.C.push({ p, q: p, w: V.ak(s.w, f, A.v), t: A.g / A.v, d: A.d, l: s.lato, da: s.id, c: A.c }); this.dice('sparo', s.id, k); }
  grande(s, dt) {
    const T = NAVI[s.k]; s.man = 1; let d = s.f; if (s.meta) { const r = V.s(s.meta, s.p), D = V.l(r); d = V.k(r, 1 / (D || 1)); if (D < 260) { s.arr = 1; s.man = 0; } } else s.man = s.fermo ? 0 : .5; if (s.lento) s.man *= s.lento; this.vira(s, d, 1, dt); s.posa = 1; if (!T.torri?.length || s.k === 'boa' && false) return;
    s.rt.forEach((q, i) => { if (q.v <= 0) return; q.c -= dt; if (q.c > 0) return; const p = mondo(s, T.torri[i]), su = V.n(V.s(p, V.ak(s.p, s.f, V.p(V.s(p, s.p), s.f)))); let b = null, m = 1900; for (const n of this.N) if (n.lato !== s.lato && n.st > 0) { const r = V.s(n.p, p), D = V.l(r); if (D - NAVI[n.k].r < m && V.p(r, su) > -.12 * D) { m = D - NAVI[n.k].r; b = n; } } if (!b) { q.c = .4; return; } this.torreta(s, p, b, s.lato ? 'torre' : 'nostra', 1.7); q.c = (s.lato ? [2, 1.45, 1.1][this.lv] : 1.4) * this.da(.8, 1.2); if (T.r > 200 && NAVI[b.k].gr) { const c = this.C.at(-1); c.d *= 1.6; } });
    if (T.vara && s.varo > 0 && this.mio) { s.vt = (s.vt ?? 12) - dt; if (s.vt <= 0 && dist(s, this.mio) < 4500 && this.caccia.length < 4) { s.vt = 26; s.varo--; const c = this.crea(T.vara, s.lato, mondo(s, [0, -T.forma[0][4] - 60, 0]), s.f); c.v = 300; c.g = [-.4, 0, 0]; this.dice('varo', c.id); } }
  }

  // ---------------- la regia: che cosa succede a ogni punto di rotta
  get qui() { return this.m.nav[this.nav]; }
  get pericolo() { const io = this.mio; return !!io && this.N.some(q => q.lato && !q.intoc && dist(q, io) < 6500); }
  regia(dt) {
    const io = this.mio; if (!io || this.fine?.via) return; if (!this.nave(io.tg) && this.t > (this.mirato || 0) + .5) this.bersaglio(true); this.quiete = this.pericolo ? 0 : this.quiete + dt; const q = this.qui; this.cond ??= []; if (!q) { return; }
    const st = this.st ??= { arr: 0, onda: 0, t: 0, ids: [], ami: [] }, D = V.l(V.s(q.p, io.p)); if (!st.arr) { if (D < 5200 || q.subito && this.nav === 0 && this.t > 4) this.arriva(q, st); else return; } st.t += dt;
    const vivi = st.ids.filter(i => this.nave(i)), ami = st.ami.map(i => this.nave(i)); this.N.forEach(n => { if (n.lato && !n.reg) { n.reg = 1; if (!st.ids.includes(n.id)) { st.ids.push(n.id); vivi.push(n.id); } } });
    // ondate: la seguente arriva quando della prima resta poco
    if (q.onde) while (q.onde[st.onda]?.[3] && (this.t > 270 || st.t > 170 || this.t > 120 && !this.N.some(s => s.gre))) st.onda++;
    if (q.onde && st.onda < q.onde.length) { const cac = vivi.filter(i => !NAVI[this.nave(i).k].gr).length; st.att = cac <= (q.onde[st.onda][1] ?? 0) ? (st.att || 0) + dt : 0; if (st.att > 1.6 || q.onde[st.onda][2] && st.t > q.onde[st.onda][2]) { this.nemiciA(q.onde[st.onda][0], st, 4300, q); st.onda++; st.att = 0; this.dice('ondata', st.onda); return; } }
    // cinque minuti nello stesso punto, combattendo davvero: i caccia rimasti rompono il contatto, uno ogni otto secondi
    if (st.t > 300 && q.fa !== 'fuga' && this.stat.segno > 40 && (st.via = (st.via || 0) + dt) > 8) { const n = this.caccia.filter(n => !n.asso).sort((a, b) => dist(b, io) - dist(a, io))[0]; if (n) { st.via = 0; n.intoc = 1; n.st = 0; this.dice('ritira', n.id); } }
    const finite = !q.onde || st.onda >= q.onde.length, puliti = finite && !vivi.length; const chiudi = ok => { if (this.fatti[this.nav] !== null) return; this.fatti[this.nav] = ok ? 1 : 0; this.dice('nav', this.nav, ok ? 1 : 0); st.fatto = 1; st.ft = this.t; };
    if (st.fatto && q.fa === 'esplora') for (const n of this.N) if (n.lato && NAVI[n.k].gr) n.intoc = 1; // la foto è fatta: quella nave non è più affar nostro
    if (st.fatto) { if (!this.pericolo && this.quiete > 1.5) { this.avanti(ok => ok); } return; }
    switch (q.fa) {
      case 'pulisci': if (puliti) chiudi(1); break;
      case 'distruggi': { const g = vivi.filter(i => this.nave(i).bers); if (!g.length) { const sc = st.scap || 0; chiudi(sc <= (q.scusa || 0)); } if (q.tempo && st.t > q.tempo) { for (const i of g) { const n = this.nave(i); if (!n.salta) { n.salta = 1; n.intoc = 1; st.scap = (st.scap || 0) + 1; this.dice('salto', n.id); n.st = 0; } } } break; }
      case 'difendi': { const v = ami.filter(Boolean).length; if (v < (q.minimo ?? 1)) chiudi(0); else if (puliti) chiudi(1); break; }
      case 'scorta': { const v = ami.filter(Boolean); if (v.length < (q.minimo ?? 1)) { chiudi(0); break; } if (puliti) { st.sal = (st.sal || 0) + dt; if (st.sal > 1) { v.forEach(n => { n.meta = null; }); chiudi(1); } } break; }
      case 'esplora': { const b = this.nave(st.ids[0]) || ami[0]; const d = b ? dist(b, io) - NAVI[b.k].r : D; if (d < (q.vicino || 1100)) { st.vis = (st.vis || 0) + dt; if (st.vis > (q.dura || 5)) { chiudi(1); for (const n of this.N) if (n.lato && NAVI[n.k].gr) n.intoc = 1; break; } } if (!b && (q.nem || q.gros) && puliti) chiudi(1); break; }
      case 'recupera': { const v = ami[0]; if (!v) { chiudi(0); break; } v.intoc = 0; if (dist(v, io) < 170 && io.v < 170) { st.pre = (st.pre || 0) + dt; if (st.pre > 1.2) { v.st = 0; this.dice('presa'); chiudi(1); } } else st.pre = 0; break; }
      case 'fuga': if (puliti) chiudi(1); else if (st.t > 1) { for (const i of vivi) { const n = this.nave(i); if (n.fuga && V.l(V.s(n.fuga, n.p)) < 900) { n.intoc = 1; n.st = 0; st.scap = 1; this.dice('salto', n.id); } } if (st.scap && !vivi.some(i => this.nave(i)?.fuga)) chiudi(0); } break;
      default: if (D < 1500 && !vivi.length) chiudi(1);
    }
  }
  arriva(q, st) {
    st.arr = 1; const io = this.mio; for (const n of this.N) if (n.lato && !n.reg) n.reg = 1; const c = q.p, giu = V.n(V.s(c, io.p)); if (q.sassi) { let n = 0; for (let k = 0; k < 400 && n < q.sassi; k++) { const p = V.a(c, [this.da(-3800, 3800), this.da(-1500, 1500), this.da(-3800, 3800)]), r = this.da(38, 130); if (V.l(V.s(p, io.p)) < 900 + r || this.S.some(s => V.l(V.s(s.p, p)) < s.r + r + 260) || this.N.some(s => V.l(V.s(s.p, p)) < NAVI[s.k].r + r + 200)) continue; this.S.push({ p, r, a: this.da(0, 6), gi: this.da(-.35, .35), as: V.n(this.dirCaso()), m: floor(this.caso() * 4), t: 0 }); n++; } }
    if (q.mine) for (let k = 0; k < q.mine; k++) this.S.push({ p: V.a(c, V.a(V.k(giu, this.da(-3600, 1500)), [this.da(-1500, 1500), this.da(-700, 700), this.da(-1500, 1500)])), r: 14, mina: 1, a: 0, gi: 1, t: 0 });
    if (q.ami) q.ami.forEach(([k, n]) => { for (let j = 0; j < n; j++) { const L = this.N.filter(s => s.scort && s.k === k && !st.ami.includes(s.id)); if (L.length) { st.ami.push(L[0].id); continue; } const s = this.crea(k, 0, V.a(c, [(j - (n - 1) / 2) * 420, j % 2 * 120, 200 + j * 90]), q.dir || giu); s.scort = 1; s.lento = q.ferme ? 0 : .8; s.fermo = q.ferme; st.ami.push(s.id); } });
    if (q.gros) q.gros.forEach(([k, n, o = {}], z) => { for (let j = 0; j < n; j++) { const f = V.n(V.x(giu, [0, 1, 0])), s = this.crea(k, 1, V.a(c, V.a(V.k(f, (j - (n - 1) / 2) * NAVI[k].r * 2.6), V.a(V.k(giu, 900 + z * 500), [0, (z % 2 ? 1 : -1) * 120, 0]))), f); s.bers = !o.scorta; s.varo = o.varo || 0; s.fermo = o.fermo; s.lento = .6; s.reg = 1; if (o.debole) { s.sc = s.sc.map(x => x * o.debole); s.co = s.co.map(x => x * o.debole); s.st *= o.debole; } if (o.nome) s.nome = o.nome; st.ids.push(s.id); } });
    if (q.nem) this.nemiciA(q.nem, st, q.vic || 3600, q); this.dice('arrivo', this.nav); if (!this.nave(io.tg)) this.bersaglio(true);
  }
  nemiciA(L, st, lon, q) {
    const io = this.mio, giu = V.n(V.s(q.p, io.p)); let base = V.ak(io.p, V.n(V.a(V.k(V.l(V.s(q.p, io.p)) > 1500 ? giu : io.f, 1), V.k(this.dirCaso(), .45))), lon), j = 0; for (const [k, n, o = {}] of L) for (let i = 0; i < n; i++, j++) { const s = this.crea(k, 1, V.a(base, [(j % 3 - 1) * 230 + this.da(-30, 30), (floor(j / 3) % 3) * 130 - 90, floor(j / 3) * 260]), V.s(io.p, base)); s.v = NAVI[k].vel; s.reg = 1; s.caccia = o.caccia || (q.fa === 'difendi' || q.fa === 'scorta') && j % 2 === 1 ? 'grosse' : ''; st.ids.push(s.id); if (o.asso) { s.asso = o.asso; s.sc = s.sc.map(x => x * 1.9); s.co = s.co.map(x => x * 1.7); s.st *= 1.5; s.ai.br = min(1.25, s.ai.br + .25); s.ai.gr = .95; if (s.mis.vista !== undefined || true) s.mis.vista = 1 + this.lv; this.dice('asso', o.asso, s.id); } if (o.fuga) { s.fuga = V.ak(io.p, V.n(V.a(giu, V.k(this.dirCaso(), .3))), 21000); s.ai.t = 3; } }
  }
  avanti() { this.st = null; this.nav++; this.S = []; this.dice('rotta', this.nav); for (const s of this.N) if (s.scort && !(this.qui?.ami)) s.intoc = 1; if (this.nav >= this.m.nav.length) this.dice('casa'); }
  // ---------------- azioni di chi gioca oltre alla cloche
  bersaglio(solo) { const s = this.mio; if (!s) return; const st = this.st, L = this.N.filter(q => q.lato && !q.intoc && dist(q, s) < 9000), v = q => { const r = V.s(q.p, s.p), D = V.l(r) || 1; return D * (2 - V.p(r, s.f) / D) * (NAVI[q.k].gr && solo ? 2 : 1); }; if (!L.length) { s.tg = 0; return; } L.sort((a, b) => v(a) - v(b)); if (solo) s.tg = L[0].id; else { const V0 = (this.visti ??= []).filter(i => L.some(q => q.id === i)); let n = L.find(q => q.id !== s.tg && !V0.includes(q.id)); if (!n) { V0.length = 0; n = L.find(q => q.id !== s.tg) || L[0]; } V0.push(n.id); this.visti = V0; s.tg = n.id; } this.agg = 0; }
  bersaglia(id) { const s = this.mio; if (s && this.nave(id)?.lato) { s.tg = id; this.agg = 0; } }
  ordina(o) { const G = this.N.filter(s => s.gre); if (o === 'provoca') { const b = this.nave(this.mio?.tg); this.provoca = this.t + 14; if (b) { b.tg = this.io; if (b.ai) { b.ai.fa = 'attacca'; b.ai.rf = 9; } } this.dice('provoca', b?.id || 0); return true; } if (!G.length) return false; for (const g of G) { const si = this.caso() < g.ai.ub || o === 'casa'; if (!si) { this.dice('rifiuta', g.gre, o); continue; } g.ord = o; g.ai.rf = 0; if (o === 'mira') { g.tg = this.mio.tg; g.ai.rf = 20; g.ai.fa = 'attacca'; } else if (o === 'libero' || o === 'copri') g.tg = 0; this.dice('ordine', g.gre, o); } return true; }
  get puoRotta() { return !this.fine && !!this.mio && !this.pericolo && this.quiete > 1.2 && (!this.st?.arr || !!this.lontano) && !this.M.length; }
  // arrivati, ma il bersaglio è rimasto lontano: il pilota automatico ci riporta lì
  get lontano() { const io = this.mio, q = this.qui; if (!io || !q || !this.st?.arr || this.st.fatto) return null; let b = null, m = 1e9; const nem = this.N.some(s => s.lato && !s.intoc); for (const s of this.N) if (s !== io && !s.gre && s.k !== 'levante' && !s.intoc && (!nem || s.lato)) { const D = dist(s, io); if (D < m) { m = D; b = s; } } b ||= q; return dist(b, io) > 6500 ? b : null; }
  get puoCasa() { return this.nav >= this.m.nav.length && !this.pericolo && !!this.mio; }
  // il pilota automatico: la formazione arriva poco prima del punto di rotta
  salta() {
    const io = this.mio; if (!this.puoRotta) return false; const casa = this.nav >= this.m.nav.length, q = casa ? this.nave(this.lev) : this.lontano || this.qui; if (!q) return false; const d = V.n(V.s(q.p, io.p)), D = V.l(V.s(q.p, io.p)), vai = max(0, D - (casa ? 2600 : 4900)); if (vai < 200 && !casa) { return false; } const t0 = V.s(V.ak(io.p, d, vai), io.p); for (const s of this.N) if (s === io || s.gre || s.scort && this.st === null && (this.qui?.ami || casa) || s.scort && this.qui?.ami) { if (s === io || s.gre) { s.p = s === io ? V.a(io.p, t0) : null; } else { s.p = V.a(q.p, [s.id % 5 * 260 - 500, 60, -300]); } }
    guarda(io, d); io.g = [0, 0, 0]; io.w = V.k(d, io.v); for (const s of this.N) if (s.gre) { s.p = mondo(io, [s.posto ? -150 : 150, -24, -120]); s.f = [...io.f]; s.u = [...io.u]; s.v = io.v; s.w = [...io.w]; s.g = [0, 0, 0]; if (s.ord === 'mira') s.ord = 'forma'; } this.C = []; this.B = []; this.quiete = 0; for (const s of this.N) if (s === io || s.gre) { const T = NAVI[s.k]; s.sc = [T.sc, T.sc]; s.en = T.en; s.ca = max(s.ca, T.carb * .8); } for (const s of this.N) if (!s.gre && s !== io) s.w = V.k(s.f, s.v); this.dice('saltato', casa ? 1 : 0); return true;
  }
  attracca() { if (!this.puoCasa || dist(this.nave(this.lev), this.mio) > 5200) return false; this.fine = { via: 1, casa: 1 }; return true; }
  eietta() { this.fine = { via: 1, eietto: 1 }; }
  // com'è andata: ogni punto di rotta vale quello che dice la missione
  esito() { const m = this.m, p = m.nav.reduce((a, q, i) => a + (this.fatti[i] === 1 ? q.val ?? 1 : 0), 0), t = m.nav.reduce((a, q) => a + (q.val ?? 1), 0), io = this.ucc.io || []; return { p, t, vinta: !this.fine?.eietto && !this.fine?.morto && p >= (m.serve ?? t), ucc: this.ucc, ass: this.ass, giu: this.giu, tempo: this.t, stat: this.stat, eietto: !!this.fine?.eietto, morto: !!this.fine?.morto, salvi: !this.giu.length, fatti: this.fatti, mie: io.length }; }
  json() { const o = {}; for (const k in this) if (!['m', 'ev', 'mira'].includes(k)) o[k] = this[k]; const t = v => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v; return JSON.parse(JSON.stringify(o, (k, v) => k === 'f' || k === 'u' ? v : t(v))); }
}
