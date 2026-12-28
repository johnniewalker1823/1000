// Le regole del volo, senza disegno. Si vola lungo una rotta: s = strada fatta, x e y = spostamento dal centro della rotta, d = distanza davanti alla nave.
import { mondo } from './mondi.js';
import { rng, clamp } from '../../js/util.js';
const { sin, cos, PI, hypot, min, max, abs, floor, sign, exp } = Math;
export const PASSO = 4, RN = 4.2, CURVA = 215, SPINTA = 36, LARGO = 62, TERRA = -26;
export const LIV = [{ scudo: 24, cala: 4.8, urto: 45, fuoco: .65, vel: .85 }, { scudo: 16, cala: 6, urto: 65, fuoco: 1.15, vel: 1 }, { scudo: 12, cala: 6.8, urto: 80, fuoco: 1.6, vel: 1.15 }];
export const NEM = {
  caccia: { vita: 2, r: 11, en: 4, p: 100, n: 'Caccia' }, lama: { vita: 2, r: 11, en: 4, p: 120, n: 'Lama' }, sfera: { vita: 1, r: 9.5, en: 3, p: 80, n: 'Sfera' }, torre: { vita: 4, r: 10, en: 5, p: 150, n: 'Torre' }, lancia: { vita: 5, r: 9.5, en: 6, p: 200, n: 'Lanciamissili' },
  canno: { vita: 20, r: 20, en: 18, p: 800, n: 'Cannoniera' }, sasso: { vita: 5, r: 12, en: 2, p: 40, n: 'Asteroide' }, serpe: { vita: 3, r: 11, en: 3, p: 120, n: 'Serpente' }, liana: { vita: 3, r: 5, en: 3, p: 60, n: 'Liana' }, missile: { vita: 1, r: 4.4, en: 2, p: 60, n: 'Missile' }, nodo: { vita: 11, r: 9, en: 8, p: 400, n: 'Generatore' }, nucleo: { vita: 50, r: 21, en: 90, p: 5000, n: 'Nucleo' } };
// quanto vale una raffica di missili che ne abbatte più d'uno: energia in più
export const RAFFICA = [0, 0, 5, 12, 24];
export const VMIN = [300, 262], VMAX = [590, 455]; // fuori, dentro

// ---------- rotta
export function rotta(tr) {
  const T = tr.tipo === 'nucleo' ? ['w74,62', '_1500'] : tr.tipo === 'fuga' ? 'w30,26 _500 ^ _300 > _1400'.split(' ') : tr.via.split(' '), dentro = tr.tipo !== 'fuori', kx = [], ky = [], hw = [], hh = [], ev = [], curve = []; let w = dentro ? 28 : LARGO, h = dentro ? 24 : 0, s = 0;
  const met = (len, ax, ay) => { const n = max(1, Math.round(len / PASSO)), pic = PI / 2 / (n * PASSO); for (let i = 0; i < n; i++) { const f = ax || ay ? sin((i + .5) / n * PI) * pic : 0; kx.push(ax * f); ky.push(ay * f); hw.push(w); hh.push(h); } s += n * PASSO; };
  for (const t of T) {
    const k = t[0], v = t.slice(1);
    if (k === '_') met(+v, 0, 0);
    else if (k === 'w') [w, h] = v.split(',').map(Number);
    else if ('><^v'.includes(k)) { const [a, l] = v ? v.split('/').map(Number) : [90, CURVA], g = a * PI / 180, s0 = s, c = { s0, k, a, forte: a >= 60 }; met(l, k === '>' ? g : k === '<' ? -g : 0, k === '^' ? g : k === 'v' ? -g : 0); c.s1 = s; curve.push(c); }
    else ev.push({ s, k: k + (/[<>^v|\-cr]/.test(v) && /[tmp]/.test(k) && dentro ? 'P' : ''), v });
  }
  const n = kx.length + 1, F = new Float32Array(n * 12); let p = [0, 0, 0], Tt = [0, 0, 1], R = [1, 0, 0], U = [0, 1, 0]; const dis = [...hw]; // la larghezza cambia dolcemente
  for (let i = 1; i < hw.length; i++) { hw[i] = hw[i - 1] + clamp(dis[i] - hw[i - 1], -1.2, 1.2); }
  for (let i = 0; i < n; i++) {
    F.set(p, i * 12); F.set(Tt, i * 12 + 3); F.set(R, i * 12 + 6); F.set(U, i * 12 + 9); if (i === n - 1) break;
    const a = kx[i] * PASSO, b = ky[i] * PASSO, q = Tt.map((v, j) => v + R[j] * a / 2 + U[j] * b / 2); p = p.map((v, j) => v + q[j] * PASSO);
    if (a) { const c = cos(a), z = sin(a), T0 = Tt; Tt = T0.map((v, j) => v * c + R[j] * z); R = R.map((v, j) => v * c - T0[j] * z); }
    if (b) { const c = cos(b), z = sin(b), T0 = Tt; Tt = T0.map((v, j) => v * c + U[j] * z); U = U.map((v, j) => v * c - T0[j] * z); }
  }
  return { F, n, L: s, kx, ky, hw, hh, ev, curve, dentro };
}
// posizione nel mondo di un punto della rotta; prima e dopo la fine si prosegue dritti
export function posa(R, s, x, y, o = []) {
  const F = R.F, q = clamp(s, 0, R.L) / PASSO, i = min(R.n - 2, floor(q)), f = q - i, a = i * 12, b = a + 12, e = s - clamp(s, 0, R.L), g = j => F[a + j] + (F[b + j] - F[a + j]) * f;
  for (let j = 0; j < 3; j++) { const T = g(3 + j), r = g(6 + j), u = g(9 + j); o[j] = g(j) + T * e + r * x + u * y; o[3 + j] = T; o[6 + j] = r; o[9 + j] = u; } return o;
}
const dolce = t => t * t * (3 - 2 * t);
// ---------- come volano le ondate: t secondi dall'arrivo, i quale, n quanti, lato. Rende [d, x, y] oppure null quando è andata via
const FORME = {
  V: (t, i, n) => { const m = i - (n - 1) / 2; if (t > 6.6) return null; const e = max(0, t - 5), a = max(0, 1 - t / 1.3); return [118 + abs(m) * 13 + 1300 * a * a + e * e * 60, m * 21 + sin(t * 1.1) * 15, 4 + abs(m) * 5 + sin(t * .9 + 1) * 9 + e * e * 46]; },
  X: (t, i, n, l) => { const q = t - i * .3; return q > 3.4 ? null : [195 - max(0, q) * 20, l * (-150 + q * 92), 8 + sin(q * 2.2 + i) * 11]; },
  S: (t, i, n) => { if (t > 7) return null; const a = max(0, 1 - t / 1.4), e = max(0, t - 5.6), g = t * 1.5 + i / n * 2 * PI, r = 34 + sin(t * .8) * 8 + e * e * 90; return [130 + 1200 * a * a, cos(g) * r * 1.25, 8 + sin(g) * r * .75]; },
  B: (t, i, n) => { const q = t - i * .35; if (q > 6.5) return null; const l = i % 2 ? 1 : -1, e = max(0, q - 5); return [-90 + 215 * dolce(clamp(q / 1.6, 0, 1)) + e * 260, l * (46 - 26 * dolce(clamp((q - .9) / 1.5, 0, 1)) + (i >> 1) * 9), 10 + sin(q * 1.6 + i) * 10]; },
  T: (t, i) => { const q = t - i * .4; if (q > 3.6) return null; const p = q / 3.6; return [300 - q * 38, sin(i * 2.1) * 32, 95 - 95 * sin(clamp(p * 1.25, 0, 1) * PI) + 6 * sin(q * 2)]; },
  C: (t, i, n, l) => { const q = t - i * .22; const d = 1500 - q * 560; return d < -40 ? null : [d, sin(q * 1.5) * 26 * l, 5 + cos(q * 1.9) * 13]; },
  G: (t, i, n, l, sc) => { if (t > 11) return null; const a = max(0, 1 - t / 1.8), e = max(0, t - 9.6); return [148 + 1100 * a * a + e * e * 120, sin(t * .7) * 26 * sc, 6 * sc + sin(t * 1.1) * 10 * sc + e * e * 60]; },
  H: (t, i, n) => { if (t > 8) return null; const c = 3, a = max(0, 1 - t / 1.6), e = max(0, t - 6.6), x = i % c - 1, y = floor(i / c) - (n / c - 1) / 2; return [134 + y * 14 + 1300 * a * a, x * (31 + 6 * sin(t)) + sin(t * .8) * 14 + e * e * 70 * (x || .6), 9 + y * (22 + 3 * cos(t))]; },
  N: (t, i) => { const q = t - i * .13; if (q > 9) return null; const e = max(0, q - 7.6); return [700 - 560 * dolce(clamp(q / 2.4, 0, 1)) + i * 5 + e * 300, sin(q * 1.15) * 44, TERRA - 12 + abs(sin(q * 1.35)) * 62]; },
  D: (t, i, n, l, sc) => { if (t > 9) return null; const a = max(0, 1 - t / 1.1), e = max(0, t - 7.5), g = t * 1.3 + i / n * 2 * PI; return [108 + 420 * a * a + e * e * 160, cos(g) * 20 * sc, sin(g) * 16 * sc]; },
};
const TIPO = { V: 'caccia', X: 'lama', S: 'caccia', B: 'lama', T: 'lama', C: 'sfera', G: 'canno', H: 'caccia', N: 'serpe', D: 'sfera' }, SPARA = { caccia: 2.7, lama: 3, canno: 1.5, torre: 1.7, sfera: 3.4, serpe: 6, nodo: 2.4 };

export class Volo {
  constructor(id, lv = 1, o = {}) {
    this.m = mondo(id); this.lv = lv; this.D = LIV[lv]; this.energia = o.energia ?? 1200; this.scudo = o.scudo ?? this.D.scudo; this.punti = o.punti || 0; this.bonus = o.bonus || 0; this.stat = { abbattuti: 0, raffiche: 0, urti: 0, colpi: 0, quattro: 0, ...o.stat }; this.t = o.t || 0; this.r = rng(o.seme || 7); this.ev = []; this.esito = null; this.serve = 0; this.v = VMIN[0]; this.manetta = 0;
    this.id_ = 1; this.entra(o.sez || 0, o.s || 0); if (o.x) this.x = this.tx = o.x; if (o.y) this.y = this.ty = o.y; if (o.nuc && this.nucleo) { this.nucleo.vita = min(o.nuc, this.nucleo.max); this.E = this.E.filter(e => e.k !== 'nodo' || e.i < o.nodi); }
  }
  json() { const n = this.nucleo; return { id: this.m.id, energia: +this.energia.toFixed(1), scudo: this.scudo, punti: this.punti, bonus: this.bonus, stat: { ...this.stat }, t: +this.t.toFixed(1), sez: this.sez, s: Math.round(this.s), x: +this.x.toFixed(1), y: +this.y.toFixed(1), ...(n && { nuc: +n.vita.toFixed(1), nodi: this.E.filter(e => e.k === 'nodo').length }) }; }
  get tr() { return this.sez >= this.m.tratti.length ? { tipo: 'fuga', nome: 'Fuori di qui' } : this.m.tratti[this.sez]; }
  entra(i, s = 0) {
    this.sez = i; const tr = this.tr, prima = this.R; this.R = rotta(tr); this.bocca = tr.tipo === 'fuori' && this.m.tratti[i + 1]?.tipo === 'dentro'; this.dentro = this.R.dentro; this.s = s; this.x = this.tx = 0; this.y = this.ty = 0; this.vx = this.vy = 0; this.E = []; this.colpi = []; this.laser = []; this.miss = []; this.mire = []; this.ost = []; this.inv = 1; this.rit = 0; this.ric = 0; this.nucleo = null; this.raff = new Map();
    this.coda = this.R.ev.filter(e => e.s > s || !s && e.s >= 0); const h = this.R.hh[0] || 24;
    // le cose ferme si mettono subito, così si vedono da lontano
    for (const e of this.R.ev) if (e.s > s) this.ferma(e, h);
    this.coda = this.coda.filter(e => FORME[e.k]);
    if (tr.tipo === 'nucleo') { this.passata = 0; const c = this.nemico('nucleo', { s: 1290, x: 0, y: 0, fermo: 1 }); c.vita = c.max = tr.vita * [.8, 1, 1.2][this.lv]; this.nucleo = c; for (let j = 0; j < tr.nodi; j++) { const a = j / tr.nodi * 2 * PI + PI / 4; this.nemico('nodo', { s: 1270, x: cos(a) * 42, y: sin(a) * 36, fermo: 1, i: j }); } }
    this.ev.push({ k: 'tratto', da: prima ? 1 : 0 });
  }
  nemico(k, o) { const N = NEM[k], e = { id: this.id_++, k, t: 0, vita: N.vita, max: N.vita, r: N.r, d: 1e4, x: 0, y: 0, ox: 0, oy: 0, spara: 1 + this.r() * 2, lamp: 0, mira: 0, ...o }; if (e.fermo) e.d = e.s - this.s; this.E.push(e); return e; }
  ferma({ s, k, v }, h) {
    const w = this.R.hw[min(this.R.hw.length - 1, floor(s / PASSO))], r = this.r; if (this.dentro) h = this.R.hh[min(this.R.hh.length - 1, floor(s / PASSO))];
    if (k === 'o') for (let i = 0; i < +v; i++) this.nemico('sasso', { fermo: 1, s: s + i * 70 + r() * 40, x: (r() * 2 - 1) * 46, y: -16 + r() * 48, r: 9 + r() * 8, gira: r() * 9 });
    else if (k === 'q') this.nemico('torre', { fermo: 1, s, x: +v, y: TERRA + 7, su: 1 });
    else if (k === 'tP' || k === 'mP') { const a = v, X = a === '<' ? -w + 3 : a === '>' ? w - 3 : (r() - .5) * w * .8, Y = a === '^' ? h - 3 : a === 'v' ? -h + 3 : (r() - .5) * h * .8; this.nemico(k[0] === 't' ? 'torre' : 'lancia', { fermo: 1, s, x: X, y: Y, lato: a }); }
    else if (k === 'l') { const l = +v, a = this.dentro ? { x0: l ? l * w : (r() - .5) * 20, y0: l ? (r() - .5) * h : h } : { x0: l ? l * 78 : (r() - .5) * 40, y0: l ? -4 + r() * 20 : 62 }; const lung = this.dentro ? (l ? w * 1.25 : h * 1.35) : l ? 92 : 66; this.nemico('liana', { fermo: 1, s, ...a, x1: l ? a.x0 - l * lung : a.x0 + 10, y1: l ? a.y0 * .3 : a.y0 - lung, cresce: 0, x: a.x0, y: a.y0 }); }
    else if (k === 'c') this.ost.push({ k: 'colonna', s, x: +v, r: this.tr.posto === 'folto' || this.tr.posto === 'bosco' ? 7 : 7.5 });
    else if (k === 't') this.ost.push({ k: 'turbine', s, x: +v, x0: +v, r: 11 });
    else if (k === 'f') { const [a, b, q] = { 1: [-52, 26, 40], 2: [-24, 54, 44], 3: [-56, 56, 62] }[v]; this.ost.push({ k: 'fiamma', s, a, b, q, g: 0, r: 5.5 }); }
    else if (k === 'pP') this.ost.push({ k: 'porta', s, v, w, h, t0: r() * 6 });
  }
  // rettangoli chiusi di una porta in questo momento
  static porta(o, t) {
    const { w, h, v } = o, m = 2.5, W = w + 6, H = h + 6;
    if (v === '<') return [[-w * .02 + m, -H, W, H]]; if (v === '>') return [[-W, -H, w * .02 - m, H]]; if (v === '^') return [[-W, -H, W, -m]]; if (v === 'v') return [[-W, m, W, H]];
    if (v === 'c') return [[-6.5, -H, 6.5, H]];
    const q = .5 + .5 * sin(t * 1.7 + o.t0); // i battenti lasciano sempre un passaggio, ma si sposta
    if (v === '|') { const c = (q * 2 - 1) * w * .5; return [[-W, -H, c - 11, H], [c + 11, -H, W, H]]; } if (v === '-') { const c = (q * 2 - 1) * h * .45; return [[-W, -H, W, c - 10], [-W, c + 10, W, H]]; } return [];
  }
  static pala(o, t) { return t * 1.25 + o.t0; }
  vede(e) { const T = this.R.F, a = clamp(floor(this.s / PASSO), 0, this.R.n - 1) * 12 + 3, b = clamp(floor((this.s + e.d) / PASSO), 0, this.R.n - 1) * 12 + 3; return T[a] * T[b] + T[a + 1] * T[b + 1] + T[a + 2] * T[b + 2] > (this.dentro ? .8 : .55); }
  bersaglio(e) { return e.k !== 'nucleo' || this.aperto; }
  get aperto() { const n = this.nucleo; if (!n || this.E.some(e => e.k === 'nodo')) return false; const p = this.tr.petali; return !p || (n.t % (p > 1 ? 3.6 : 4.2)) < (p > 1 ? 1.9 : 2.7); }
  danno(n, causa) {
    if (this.inv > 0 || this.esito || this.tr.tipo === 'fuga') return; this.inv = .75; this.stat.urti++; let resta = n; if (this.scudo > 0) { const q = min(n, this.scudo); this.scudo -= q; resta -= q; if (!this.scudo) this.ev.push({ k: 'scudo' }); }
    if (resta > 0) { this.energia -= resta * this.D.urto; this.v *= .72; } this.ev.push({ k: 'danno', causa, n, scudo: resta < n }); if (this.energia <= 0) this.finisce(causa);
  }
  finisce(causa) { if (this.esito) return; this.energia = 0; this.esito = 'perso'; this.causa = causa; this.ev.push({ k: 'perso' }); }
  colpisci(e, n, m) {
    if (e.via) return; if (!this.bersaglio(e)) { this.ev.push({ k: 'rimbalzo', e }); return; } e.vita -= n; e.lamp = 1; if (e.vita > 0) { this.ev.push({ k: 'colpito', e }); return; }
    e.via = 1; const N = NEM[e.k]; this.stat.abbattuti++; this.bonus += N.en; let p = N.p; if (m) { const q = (this.raff.get(m.raff) || { n: 0 }); q.n++; this.raff.set(m.raff, q); if (q.n >= 2) { const piu = RAFFICA[min(4, q.n)] - RAFFICA[q.n - 1]; this.bonus += piu; p *= q.n; this.stat.raffiche++; if (q.n === 4) this.stat.quattro++; this.ev.push({ k: 'raffica', n: q.n, e }); } }
    this.punti += p; this.ev.push({ k: 'abbattuto', e, p }); if (e.k === 'nucleo') { this.colpi = []; this.E = this.E.filter(q => q === e); this.vinto = 1.1; this.ev.push({ k: 'nucleo' }); }
  }
  incassa() { const b = this.bonus; this.energia += b; this.punti += b * 10; this.bonus = 0; this.ev.push({ k: 'incassa', n: b }); return b; }
  passo(dt, I) {
    this.ev.length = 0; if (this.esito) return; this.t += dt; const R = this.R, i = clamp(floor(this.s / PASSO), 0, R.kx.length - 1), dentro = this.dentro, tr = this.tr, fuga = tr.tipo === 'fuga'; if (this.inv > 0) this.inv -= dt;
    // velocità
    this.manetta = clamp(I.gas || 0, 0, 1); const a = VMIN[+dentro], b = VMAX[+dentro]; let V = a + (b - a) * this.manetta; if (tr.tipo === 'nucleo') V = min(V, clamp((1215 - this.s) * .6, 46, 420)); if (fuga) V = 760; if (this.vinto) V = 60; this.v += (V - this.v) * (1 - exp(-dt * (V > this.v ? 2.2 : 3)));
    const s0 = this.s; this.s += this.v * dt;
    // la curva porta fuori chi non la segue
    const kx = R.kx[i], ky = R.ky[i], sp = SPINTA * this.v * dt * (dentro ? 1 : .55), im = this.bocca ? clamp((this.s - R.L + 520) / 380, 0, 1) : 0; let lx = R.hw[i] - RN, ly1 = dentro ? R.hh[i] - RN + .8 : this.m.tetto - 6, ly0 = dentro ? -ly1 : TERRA + RN + 1; if (im) { lx += (17 - lx) * im; ly1 += (13 - ly1) * im; ly0 += (-13 - ly0) * im; } // davanti alla bocca della fortezza lo spazio si stringe
    this.tx = clamp(this.tx + (I.dx || 0), min(this.tx, -lx + .6), max(this.tx, lx - .6)); this.ty = clamp(this.ty + (I.dy || 0), min(this.ty, ly0 + .6), max(this.ty, ly1 - .6));
    if (fuga) { this.tx *= 1 - dt * 4; this.ty *= 1 - dt * 4; } else { this.x -= kx * sp; this.tx = clamp(this.tx - kx * sp, -lx - 3, lx + 3); this.y -= ky * sp; this.ty = clamp(this.ty - ky * sp, ly0 - 3, ly1 + 3); }
    this.vx += ((this.tx - this.x) * 120 - this.vx * 20) * dt; this.vy += ((this.ty - this.y) * 120 - this.vy * 20) * dt; this.vx = clamp(this.vx, -210, 210); this.vy = clamp(this.vy, -190, 190); this.x += this.vx * dt; this.y += this.vy * dt;
    for (const [k, lo, hi] of [['x', -lx, lx], ['y', ly0, ly1]]) if (this[k] < lo || this[k] > hi) { const q = this[k] < lo ? lo : hi, fuoriDi = abs(this[k] - q); this[k] = q; const tk = 't' + k; if (dentro && !fuga && fuoriDi > .05) { this.danno(1, 'muro'); this.ev.push({ k: 'striscia', asse: k, lato: sign(q) }); this.v *= 1 - dt * 2.4; } if (abs(this[tk]) > abs(q)) this[tk] = q; this['v' + k] *= .3; }
    // energia
    if (!fuga && !this.vinto) { this.energia -= this.D.cala * dt; if (this.energia <= 0) return this.finisce('energia'); }
    // arrivi
    while (this.coda.length && this.coda[0].s <= this.s) { const { k, v } = this.coda.shift(), n = abs(+v), l = +v < 0 ? -1 : 1, sc = dentro ? .62 : 1; for (let j = 0; j < n; j++) this.nemico(TIPO[k], { onda: k, i: j, n, l, sc, spara: 1.6 + this.r() * 2.6 }); this.ev.push({ k: 'ondata', dietro: k === 'B' }); }
    this.muoviNemici(dt); if (this.esito) return; this.armi(dt, I); this.ostacoli(s0);
    if (this.vinto) { this.vinto -= dt; if (this.vinto <= 0) { this.vinto = 0; this.incassa(); this.punti += Math.round(this.energia) * 2; this.entra(this.sez + 1); return; } }
    if (tr.tipo === 'nucleo' && this.s > 1165) { this.passata++; this.s = 520; this.v = 330; this.colpi = []; this.laser = []; this.miss = []; for (const e of this.E) e.d = e.s - this.s; this.inv = .6; this.ev.push({ k: 'giro' }); }
    if (this.s >= R.L - 4 && tr.tipo !== 'nucleo') { if (fuga) { this.esito = 'vinto'; this.ev.push({ k: 'vinto' }); } else { if (tr.fine) this.incassa(); this.entra(this.sez + 1); } }
  }
  muoviNemici(dt) {
    const D = this.D, E = this.E;
    for (const e of E) {
      e.t += dt; e.lamp = max(0, e.lamp - dt * 7); const x0 = e.x, y0 = e.y;
      if (e.onda) { const q = FORME[e.onda](e.t, e.i, e.n, e.l, e.sc); if (!q) { e.via = 2; continue; } if (e.k === 'serpe' || e.t > .02) { e.px = e.x; e.py = e.y; e.pd = e.d; } [e.d, e.x, e.y] = q; if (this.dentro) { const j = clamp(floor((this.s + e.d) / PASSO), 0, this.R.hw.length - 1); e.x = clamp(e.x, -this.R.hw[j] + 7, this.R.hw[j] - 7); if (this.s + e.d > this.R.L - 30) { e.via = 2; continue; } } }
      else if (e.k === 'missile') { const f = 1 - exp(-dt * 1.5 * D.vel); e.d -= (105 + this.v * .2) * dt * D.vel; e.x += (this.x - e.x) * f; e.y += (this.y - e.y) * f; }
      else { e.d = e.s - this.s; if (e.k === 'liana') { const q = clamp((this.v * 1.55 - e.d) / (this.v * 1.05), 0, 1); e.cresce = max(e.cresce, q); e.x = e.x0 + (e.x1 - e.x0) * e.cresce * .8; e.y = e.y0 + (e.y1 - e.y0) * e.cresce * .8; } }
      if (dt > 0) { e.ox = (e.x - x0) / dt; e.oy = (e.y - y0) / dt; }
      if (e.d < -45 && e.onda !== 'B' || e.d < -140) { e.via = 2; continue; }
      if (abs(e.d) < e.r + 3 && !e.via) { let t; if (e.k === 'liana') t = tratto(this.x, this.y, e.x0, e.y0, e.x0 + (e.x1 - e.x0) * e.cresce, e.y0 + (e.y1 - e.y0) * e.cresce) < 3 + RN * .8; else t = hypot(e.x - this.x, e.y - this.y) < e.r * .66 + RN * .8; if (t) { this.danno(e.k === 'missile' ? 2 : 1, e.k); if (e.vita < 12 && e.k !== 'nucleo') { e.via = 1; this.ev.push({ k: 'scontro', e }); } if (this.esito) return; } }
      const sp = SPARA[e.k]; if ((sp || e.k === 'lancia' || e.k === 'nucleo') && e.d > 70 && e.d < 640 && !this.vinto && (e.spara -= dt * D.fuoco) <= 0 && this.vede(e)) {
        if (e.k === 'lancia') { e.spara = 3.2; this.lanciaMissile(e); } else if (e.k === 'canno') { e.spara = 1.5; e.nn = (e.nn || 0) + 1; if (e.nn % 3 === 0) { this.lanciaMissile(e, -12); this.lanciaMissile(e, 12); } else for (const a of [-1, 0, 1]) this.spara(e, a * 13); }
        else if (e.k === 'nucleo') { e.spara = 1.35; e.nn = (e.nn || 0) + 1; if (e.nn % 4 === 0) this.lanciaMissile(e); else { const n = 6 + this.lv * 2, g = e.nn * .5; for (let j = 0; j < n; j++) this.spara(e, cos(g + j / n * 2 * PI) * 21, sin(g + j / n * 2 * PI) * 21); if (e.nn % 2) this.spara(e); } }
        else { e.spara = sp * (.8 + this.r() * .5); this.spara(e); } }
    }
    this.E = E.filter(e => !e.via);
    for (const c of this.colpi) { c.t += dt; const q = c.v * dt; c.x += (c.bx - c.x) * min(1, q / max(1, c.d)); c.y += (c.by - c.y) * min(1, q / max(1, c.d)); if (c.d < 4) { c.x += c.vx * dt; c.y += c.vy * dt; } c.d -= q; if (c.d < 5 && c.d + q > -4 && hypot(c.x - this.x, c.y - this.y) < RN + 1.6) { c.via = 1; this.danno(1, 'colpo'); if (this.esito) return; } } this.colpi = this.colpi.filter(c => !c.via && c.d > -36);
  }
  spara(e, a = 0, b = 0) { const v = (104 + this.v * .19 + max(0, e.d - 130) * .4) * this.D.vel, tt = e.d / v, q = .35 * tt, bx = this.x + this.vx * q + a, by = this.y + this.vy * q + b; this.colpi.push({ id: this.id_++, d: e.d, x: e.x, y: e.y, bx, by, vx: (bx - e.x) / tt, vy: (by - e.y) / tt, v, t: 0 }); this.ev.push({ k: 'sparano', e }); }
  lanciaMissile(e, dx = 0) { this.nemico('missile', { d: e.d - 8, x: e.x + dx, y: e.y }); this.ev.push({ k: 'allarme' }); }
  armi(dt, I) {
    // agganci: fino a quattro, da soli, i più vicini al mirino
    const E = this.E, nel = (e, k) => e.d > 40 && e.d < 820 && e.k !== 'liana' && this.bersaglio(e) && hypot(e.x - this.x, e.y - this.y) < (13 + e.d * .13) * k && this.vede(e); this.ric = max(0, this.ric - dt);
    this.mire = this.mire.filter(m => E.includes(m.e) && nel(m.e, 1.45)); if (this.ric < .5) { for (const m of this.mire) m.t += dt; const lib = 4 - this.mire.length; if (lib > 0) { const C = E.filter(e => !e.preso && nel(e, 1) && !this.mire.some(m => m.e === e)).sort((a, b) => (a.k === 'sasso') - (b.k === 'sasso') || hypot(a.x - this.x, a.y - this.y) + a.d * .05 - hypot(b.x - this.x, b.y - this.y) - b.d * .05); for (const e of C.slice(0, lib)) this.mire.push({ e, t: 0 }); const G = E.filter(e => e.max >= 11 && !e.via && nel(e, 1)); for (const e of G) while (this.mire.length < 4 && this.mire.filter(m => m.e === e).length < 4) this.mire.push({ e, t: 0 }); } }
    if (I.missili && this.ric <= 0) { const P = this.mire.filter(m => m.t > .12); if (P.length) { const raff = this.id_++; P.forEach((m, j) => { this.miss.push({ id: this.id_++, e: m.e, d: 0, x: this.x + [-6, 6, -4, 4][j], y: this.y - 1, x0: this.x, y0: this.y, D: m.e.d, t: -j * .05, raff, l: [-1, 1, -.5, .5][j] }); if (m.e.max < 11) m.e.preso = 1; }); this.mire = []; this.ric = 1; this.ev.push({ k: 'missili', n: P.length }); } else this.ev.push({ k: 'vuoto' }); }
    for (const m of this.miss) { m.t += dt; if (m.t < 0) continue; if (!E.includes(m.e) || m.e.via) { m.perso = 1; } const e = m.e; m.d += (420 + m.t * 900) * dt; const k = 1 - exp(-dt * (3 + m.t * 14)); m.x += (e.x + m.l * 16 * max(0, 1 - m.t * 2) - m.x) * k; m.y += (e.y - m.y) * k; if (m.perso ? m.d > 900 : m.d >= e.d) { m.via = 1; if (!m.perso) { e.preso = 0; this.colpisci(e, 5, m); } } } this.miss = this.miss.filter(m => !m.via); this.E = this.E.filter(e => !e.via);
    // laser
    const vicino = largo => { let b, q = 1e9; for (const e of this.E) { if (e.d < 12 || e.d > 720 || !this.bersaglio(e)) continue; const X = e.k === 'liana' ? hypot(...accosta(this.x, this.y, e)) : hypot(e.x - this.x, e.y - this.y), z = X - e.r * .8; if (z < largo(e.d) && X + e.d * .02 < q && this.vede(e)) { q = X + e.d * .02; b = e; } } return b; };
    const vuole = I.fuoco === 'auto' ? !!vicino(d => 7 + d * .035) : !!I.fuoco; this.rit -= dt; this.spara_ = vuole;
    if (vuole && this.rit <= 0) { this.rit = .088; this.canna = -(this.canna || 1); this.energia -= .16; this.stat.colpi++; const e = vicino(d => 5 + d * .035); this.laser.push({ id: this.id_++, d: 6, x: this.x + this.canna * 3.4, y: this.y - .4, e }); this.ev.push({ k: 'laser' }); }
    for (const l of this.laser) { const d0 = l.d; l.d += 1750 * dt; if (l.e && !l.e.via) { const [tx, ty] = l.e.k === 'liana' ? accosta(l.x, l.y, l.e, 1) : [l.e.x, l.e.y], k = min(1, (l.d - d0) / max(1, l.e.d - d0)); l.x += (tx - l.x) * k; l.y += (ty - l.y) * k; } for (const e of this.E) { if (e.via || e.d < d0 - 14 || e.d > l.d) continue; if ((e.k === 'liana' ? hypot(...accosta(l.x, l.y, e)) : hypot(e.x - l.x, e.y - l.y)) < e.r + 1.5) { l.via = 1; this.colpisci(e, 1); break; } } if (l.d > 780) l.via = 1; }
    this.laser = this.laser.filter(l => !l.via); this.E = this.E.filter(e => !e.via);
  }
  ostacoli(s0) {
    for (const o of this.ost) {
      const d = o.s - this.s; if (d > 1400) continue;
      if (o.k === 'fiamma') { o.g = clamp((this.v * 2.3 - d) / (this.v * .9), 0, 1); if (d < 4 && o.s - s0 > -4 && !o.preso && Volo.arco(o, this.t).some(p => hypot(p[0] - this.x, p[1] - this.y) < o.r + RN * .7)) { o.preso = 1; this.danno(2, 'fiamma'); } }
      else if (o.k === 'turbine') { o.x = o.x0 + sin(this.t * .8 + o.s) * 16; if (abs(d) < o.r && abs(this.x - o.x) < o.r * (.55 + .45 * clamp((this.y - TERRA) / 70, 0, 1)) + RN * .6 && !o.preso) { o.preso = 1; this.danno(2, 'turbine'); this.tx += (this.x > o.x ? 1 : -1) * 16; } }
      else if (o.k === 'colonna') { const dx = this.x - o.x; if (abs(d) < o.r + 3 && abs(dx) < o.r + RN * .75) { if (!o.preso) { o.preso = 1; this.danno(2, 'colonna'); } const l = sign(dx) || 1; this.x = o.x + l * (o.r + RN * .75); this.tx = this.x + l * 3; } }
      else if (o.k === 'porta' && d <= 0 && o.s > s0 && !o.preso) { o.preso = 1; let u = false; if (o.v === 'r') { const g = Volo.pala(o, this.t), c = cos(g), z = sin(g); u = abs(-this.x * z + this.y * c) < 4.6 + RN * .55; } else for (const [a, b, c, e] of Volo.porta(o, this.t)) if (this.x > a - RN * .7 && this.x < c + RN * .7 && this.y > b - 2 && this.y < e + 2) u = true; if (u) this.danno(2, 'porta'); else this.ev.push({ k: 'passata' }); }
    } if (this.ost.length && this.ost[0].s < this.s - 60) this.ost = this.ost.filter(o => o.s > this.s - 60);
  }
  // punti dell'arco di fiamma che è già uscito
  static arco(o, t, n = 16) { const P = [], m = floor(n * o.g); for (let i = 0; i <= m; i++) { const q = i / n, x = o.a + (o.b - o.a) * q; P.push([x, TERRA - 6 + sin(q * PI) * o.q + sin(q * 9 + t * 5) * 1.2]); } return P; }
  // la prossima curva secca, per i segnali: { k, tra: secondi, in: 0..1 }
  curvaVicina() { if (!this.dentro) return null; for (const c of this.R.curve) { if (c.s1 < this.s || !c.forte) continue; const d = c.s0 - this.s; return d < this.v * 1.25 ? { k: c.k, tra: d / this.v, c } : null; } return null; }
}
export const tratto = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, k = clamp(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1); return hypot(px - ax - vx * k, py - ay - vy * k); };
// punto più vicino di una liana: scarto, oppure il punto stesso
const accosta = (x, y, e, punto) => { const vx = (e.x1 - e.x0) * e.cresce, vy = (e.y1 - e.y0) * e.cresce, k = clamp(((x - e.x0) * vx + (y - e.y0) * vy) / (vx * vx + vy * vy || 1), 0, 1), X = e.x0 + vx * k, Y = e.y0 + vy * k; return punto ? [X, Y] : [X - x, Y - y]; };
