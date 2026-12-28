// Le regole della Giostra in volo, senza disegno: si provano a migliaia con node. Tutto lo stato è JSON (foto).
// Comando di un cavaliere: { d: -1|0|1 da che parte, ala: colpo d'ala in questo istante, tieni: ala tenuta aperta }
import { L, ALTO, FONDO, CAV, RIVALI, LUOGHI, LIVELLI, FORZA, numeri } from './dati.js';
const { abs, min, max, sign, sin, hypot, floor, PI, exp } = Math, clamp = (v, a, b) => max(a, min(b, v));
export const giro = x => ((x % L) + L) % L, dx = (a, b) => { let d = (b - a) % L; if (d > L / 2) d -= L; if (d < -L / 2) d += L; return d; };
export const GRAV = 430, PIEDI = 24, TESTA = 37, MEZZO = 15, PARI = 5, SPESSO = 16; // misure del disegno: dalla pancia ai piedi, alla cima dell'elmo
// la figura fatta di cerchi (con il muso verso destra): groppa, petto, busto, testa. La punta della lancia è a parte
export const CERCHI = [[-12, 0, 11], [11, -1, 12], [-3, -17, 10], [-2, -29, 8]], PUNTA = [42, -16];
const Q = 40, NC = L / Q, NR = 12; // griglia delle strade
export const LANCI = { solo: 0 };

export class Mondo {
  constructor(o = {}) {
    if (o.da) { Object.assign(this, structuredClone(o.da)); this.ev = []; this.rete(); return; }
    Object.assign(this, { luogo: o.luogo || 'castello', lv: o.lv ?? 1, modo: o.modo || 'torneo', sem: (o.seme ?? 1) >>> 0, t: 0, ass: 0, ta: 0, fase: 'pausa', c: 1.7, K: [], C: [], F: [], Z: [], coda: [], V: null, S: null, raff: { f: 0, t: 7, st: 'calma' }, id: 1, vinta: false, persa: false, tocco: false, s: { cadute: 0, rimontati: 0, disarcionati: 0, presi: 0, alVolo: 0, viverne: 0, catenaMax: 0, t: 0 }, catena: 0, tz: 7 });
    this.ev = []; this.R = LUOGHI[this.luogo].R.map(r => ({ ...r, x0: r.x, y0: r.y, vx: 0, vy: 0 })); const due = this.modo === 'insieme' || this.modo === 'contro', cav = o.cav || ['grifone', 'ippogrifo'];
    this.P = (due ? [0, 1] : [0]).map(i => { const q = this.posto(i, due); return { chi: i, cav: cav[i] || 'grifone', x: q.x, y: q.y, vx: 0, vy: 0, dir: i ? -1 : 1, car: 1, col: 9, w: 0, terra: -1, prot: 2.5, st: 'vola', vite: this.modo === 'contro' ? 99 : LIVELLI[this.lv].vite, punti: 0, tac: 0, tieni: false, umore: 0 }; }); this.rete();
  }
  get D() { return LUOGHI[this.luogo]; } get N() { return numeri(this.lv, this.modo === 'infinito' ? FORZA.castello[this.lv] + min(.5, this.ass * .02) : FORZA[this.luogo][this.lv]); } get punti() { return this.modo === 'contro' ? this.P[0].tac : this.P.reduce((a, p) => a + p.punti, 0); }
  foto() { const o = {}; for (const k of Object.keys(this)) if (k !== 'ev' && k !== 'blocco' && k !== 'campi') o[k] = this[k]; return JSON.parse(JSON.stringify(o)); }
  r() { this.sem = (this.sem + 0x6D2B79F5) | 0; let t = Math.imul(this.sem ^ (this.sem >>> 15), 1 | this.sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  scegli(a) { return a[floor(this.r() * a.length)]; }
  e(t, x, y, o) { this.ev.push({ t, x, y, o }); }
  // dove si comincia: chi gioca in alto, così la prima mossa è lasciarsi cadere su chi sta sotto
  posto(i, due) { const a = this.R.filter(r => r.y < 230 && !r.via && !r.my && !r.mx).sort((p, q) => abs(dx(560, p.x)) - abs(dx(560, q.x))), r = a[due ? i % a.length : 0] || this.R.find(r => !r.via); return { x: r.x, y: r.y - PIEDI }; }
  stat(e) { return e.gr ? RIVALI[e.gr] : CAV[e.cav]; }

  // ---------- la strada: griglia delle caselle in cui un cavaliere ci sta, e distanza da ogni casella alla meta
  rete() { this.blocco = new Uint8Array(NC * NR); for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) { const x = c * Q + Q / 2, y = r * Q + Q / 2; let b = y > FONDO - PIEDI - 4 ? 1 : 0; for (const p of this.R) if (!p.via && abs(dx(p.x, x)) < p.w / 2 + MEZZO + 3 && y + PIEDI > p.y + 2 && y - TESTA < p.y + SPESSO + 2) { b = 1; break; } this.blocco[r * NC + c] = b; } this.campi = new Map(); }
  casella(x, y) { return clamp(floor(y / Q), 0, NR - 1) * NC + floor(giro(x) / Q) % NC; }
  libera(k) { if (!this.blocco[k]) return k; const r = floor(k / NC), c = k % NC; let m = -1, md = 1e9; for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) { const R = r + a, C = (c + b + NC) % NC; if (R < 0 || R >= NR) continue; const q = R * NC + C, d = a * a * 1.2 + b * b + (a > 0 ? 1.5 : 0); if (!this.blocco[q] && d < md) { md = d; m = q; } } return m < 0 ? k : m; }
  campo(meta) { let F = this.campi.get(meta); if (F) return F; if (this.campi.size > 60) this.campi.clear(); F = new Int16Array(NC * NR).fill(-1); const q = [meta]; F[meta] = 0; for (let i = 0; i < q.length; i++) { const k = q[i], r = floor(k / NC), c = k % NC; for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const R = r + a; if (R < 0 || R >= NR) continue; const n = R * NC + (c + b + NC) % NC; if (F[n] < 0 && !this.blocco[n]) { F[n] = F[k] + 1; q.push(n); } } } this.campi.set(meta, F); return F; }
  vista(x, y, tx, ty) { const d = dx(x, tx), n = Math.ceil(hypot(d, ty - y) / 18); for (let i = 1; i <= n; i++) { const X = x + d * i / n, Y = y + (ty - y) * i / n; for (const p of this.R) if (!p.via && abs(dx(p.x, X)) < p.w / 2 + MEZZO + 1 && Y + PIEDI > p.y + 3 && Y - TESTA < p.y + SPESSO) return false; } return true; }
  // il prossimo punto verso la meta girando attorno ai ripiani
  verso(e, tx, ty) { const q = this.via(e, tx, ty); let [x, y] = q; e.basso = false; // sotto un ripiano si lascia posto al colpo d'ala, per non battere la testa
    for (const p of this.R) if (!p.via && y > p.y && abs(dx(p.x, e.x)) < p.w / 2 + 62 && e.y > p.y - 10) { const g = max(y, p.y + SPESSO + TESTA + 36); if (g === y || this.vista(e.x, e.y, x, g)) { y = g; e.basso = true; } } return [x, min(y, FONDO - PIEDI - 8)]; }
  via(e, tx, ty) {
    ty = clamp(ty, 62, FONDO - PIEDI - 8); if (this.vista(e.x, e.y, tx, ty)) return [tx, ty]; const F = this.campo(this.libera(this.casella(tx, ty))); let k = this.libera(this.casella(e.x, e.y)), buono = null; if (F[k] < 0) return [tx, ty];
    for (let i = 0; i < 9 && F[k] > 0; i++) { const r = floor(k / NC), c = k % NC; let m = k; for (const [a, b] of [[0, 1], [0, -1], [-1, 0], [1, 0]]) { const R = r + a; if (R < 0 || R >= NR) continue; const n = R * NC + (c + b + NC) % NC; if (F[n] >= 0 && F[n] < F[m]) m = n; } if (m === k) break; k = m; const X = (k % NC) * Q + Q / 2, Y = floor(k / NC) * Q + Q / 2; if (!buono || this.vista(e.x, e.y, X, Y)) buono = [X, Y]; else break; } return buono || [tx, ty];
  }
  // vola verso un punto con gli stessi comandi di chi gioca
  guida(e, tx, ty, fretta = 1, ant = 0) { // ant = quanto prima si muove chi sa di avere dita lente
    const S = this.stat(e), d = dx(e.x + e.vx * ant, tx), v = clamp(d * 2.4, -S.vel, S.vel) * fretta, m = v - e.vx, dir = abs(m) > (ant ? 75 : 16) ? sign(m) : 0, y1 = e.y + e.vy * (.2 + ant) + GRAV * .02 * (1 + ant * 9); const su = y1 > ty, ala = su && (ant ? 1 : e.car >= S.car * (e.y > ty + 60 ? .8 : 1)) && e.vy > -150;
    if (e.terra >= 0 && abs(ty - e.y) < 26 && this.R[e.terra] && abs(dx(this.R[e.terra].x, tx)) < this.R[e.terra].w / 2) return { d: abs(d) > 8 ? sign(d) : 0, ala: false, tieni: abs(d) > 8 };
    const su_ = this.D.W?.some(w => w.fy && abs(dx(w.x, e.x)) < w.w / 2 && e.y > w.y && e.y < w.y + w.h); return { d: dir, ala, tieni: e.y + e.vy * (.12 + ant) > ty - (su_ ? abs(d) > 60 && e.vy > -30 ? 30 : 0 : e.basso ? 12 : 62) || e.vy > 190 || e.terra >= 0 && dir !== 0 };
  }

  // ---------- il volo, uguale per tutti
  muovi(e, i, dt, k = 1) {
    const S = this.stat(e); e.car += dt; e.col += dt; e.tieni = !!i.tieni; if (i.d) e.dir = i.d; e.prot = max(0, e.prot - dt);
    if (e.preso) { if (i.ala) { e.preso -= .24; e.col = 0; this.e('ala', e.x, e.y, e); } e.vx = 0; e.vy = 46; e.y += e.vy * dt; if (e.preso <= 0) { e.preso = 0; e.vy = -250; this.e('libero', e.x, e.y); } return; }
    if (i.ala) { const c = min(1, e.car / S.car), f = .22 + .78 * c * c; const freno = i.d && e.terra < 0 && e.vx * i.d < -90; // battere contro la propria corsa frena e gira, e alza meno
      e.vy = max(-275, min(e.vy, 130) - S.spinta * f * (freno ? .75 : 1)); e.vx += (i.d || 0) * S.colpo * k * (.4 + .6 * c) * (freno ? 1.9 : 1); e.car = 0; e.col = 0; if (e.terra >= 0) { e.vy = min(e.vy, -S.spinta * .95); e.terra = -1; } this.e('ala', e.x, e.y, e); }
    if (e.terra >= 0) { // a terra si corre
      const p = this.R[e.terra]; if (!p || p.via || abs(dx(p.x, e.x)) > p.w / 2 + 9) e.terra = -1; else { const m = i.tieni && i.d ? i.d * S.corsa * k : 0; e.vx += clamp(m - e.vx, -520 * dt, 520 * dt); e.x = giro(e.x + (e.vx + p.vx) * dt); e.y = p.y - PIEDI; e.vy = 0; this.fianchi(e); return; }
    }
    const cade = e.vy > 0, g = e.gr === 'ariete' && e.carica > 0 ? 0 : GRAV * (i.tieni ? cade ? S.plana : .82 : 1); e.vy += g * dt; const lim = i.tieni ? S.giu : 350; if (e.vy > lim) e.vy += (lim - e.vy) * min(1, dt * (i.tieni ? 9 : 4));
    if (i.tieni && i.d) e.vx += i.d * S.acc * k * dt; e.vx *= 1 - .22 * dt;
    if (e.y < 82) e.vy += (82 - e.y) * 19 * dt; // vicino al cielo l'aria spinge in basso
    if (this.D.W) for (const w of this.D.W) if (abs(dx(w.x, e.x)) < w.w / 2 && e.y > w.y && e.y < w.y + w.h) { e.vx += w.fx * dt; if (e.vy > -190) e.vy += w.fy * (i.tieni ? 1.25 : .85) * dt; }
    if (this.raff.st === 'soffia') e.vx += this.raff.f * dt; const vm = (e.carica > 0 ? 330 : S.vel * k); if (abs(e.vx) > vm) e.vx += (sign(e.vx) * vm - e.vx) * min(1, dt * 6);
    const y0 = e.y; e.x = giro(e.x + e.vx * dt); e.y += e.vy * dt; if (e.y < 48) { e.y = 48; e.vy = max(e.vy, 20); }
    for (let j = 0; j < this.R.length; j++) { const p = this.R[j]; if (p.via) continue; const X = dx(p.x, e.x), h = p.w / 2; if (abs(X) >= h + MEZZO || e.y + PIEDI <= p.y || e.y - TESTA >= p.y + SPESSO) continue;
      if (y0 + PIEDI <= p.y + 7 + max(0, p.vy * dt) && e.vy >= p.vy - 1 && abs(X) < h + 6) { if (e.vy > 150) this.e('atterra', e.x, p.y, e.vy); e.y = p.y - PIEDI; e.vy = 0; e.terra = j; } else if (y0 - TESTA >= p.y + SPESSO - 7 && abs(X) < h + 4) { e.y = p.y + SPESSO + TESTA; if (e.vy < -120) this.e('testata', e.x, p.y + SPESSO); e.vy = max(30, -e.vy * .25); } else this.fianco(e, p, X, h); }
  }
  fianco(e, p, X, h) { const s = sign(X) || 1; e.x = giro(p.x + s * (h + MEZZO)); if (e.vx * s < 0) { if (abs(e.vx) > 110) this.e('fianco', e.x, e.y); e.vx = -e.vx * .45; } }
  fianchi(e) { for (const p of this.R) { if (p.via) continue; const X = dx(p.x, e.x), h = p.w / 2; if (abs(X) < h + MEZZO && e.y + PIEDI > p.y + 3 && e.y - TESTA < p.y + SPESSO) this.fianco(e, p, X, h); } }

  // ---------- un istante. I = comandi di chi gioca
  passo(dt, I) {
    this.t += dt; this.s.t += dt; if (!Array.isArray(I)) I = [I]; if (I.some(i => i?.ala)) this.tocco = true;
    for (const p of this.R) if (p.tp && !p.via) { const a = sin(this.t / p.tp * 2 * PI), nx = p.x0 + (p.mx || 0) * a, ny = p.y0 + (p.my || 0) * a; p.vx = (nx - p.x) / dt; p.vy = (ny - p.y) / dt; if (abs(p.vx) > 400) p.vx = 0; p.x = nx; p.y = ny; }
    if (this.D.R.some(r => r.tp) && (this.tr = (this.tr || 0) - dt) < 0) { this.tr = .25; this.rete(); } for (const p of this.R) if (p.brucia > 0 && (p.brucia -= dt) <= 0) { p.via = true; this.e('crolla', p.x, p.y, p.w); this.rete(); }
    if (this.vinta || this.persa) { for (const p of this.P) if (p.st === 'vola') this.muovi(p, { d: 0, tieni: true, ala: p.y > 220 && p.car > .5 }, dt); this.cose(dt); return; }
    this.assalto(dt); for (const p of this.P) this.giocatore(p, I[p.chi] || {}, dt); for (const e of this.K) this.rivale(e, dt); this.incontri(dt); this.cose(dt); this.pericoli(dt);
    this.K = this.K.filter(e => !e.via); this.C = this.C.filter(e => !e.via);
  }
  assalto(dt) {
    if (this.modo === 'contro') { this.ta += dt; if (this.fase === 'pausa') { this.fase = 'gioco'; this.ass = 1; this.e('assalto', 0, 0, { n: 1, L: [] }); } return; }
    if (this.fase === 'pausa') { // prima si vede chi arriva, poi comincia
      if (!this.pross) { this.ass++; this.pross = this.schiera(); this.e('assalto', 0, 0, { n: this.ass, L: [...this.pross] }); for (const p of this.R) if (p.crolla && this.ass >= p.crolla && !p.via && !p.brucia) p.brucia = this.c + 3; }
      if ((this.c -= dt) <= 0) { this.ta = 0; this.fase = 'gioco'; this.coda = this.pross; this.pross = null; this.tc = 0; this.e('via', 0, 0); } return; }
    this.ta += dt; this.tc -= dt; if (this.coda.length && this.tc <= 0 && this.K.length < this.N.insieme + (this.P.length > 1 ? 1 : 0)) { this.entra(this.coda.shift()); this.tc = this.ta < 3 ? .35 : 1.6; }
    if (!this.coda.length && !this.K.length && !this.C.some(c => c.gr)) {
      if (this.V && this.V.st !== 'via') this.V.st = 'via'; const pulito = !this.caduteAss; if (pulito) for (const p of this.P) p.punti += 500; this.e('vinto', 0, 0, pulito); this.caduteAss = 0; this.catena = 0; this.nv = 0;
      if (this.modo !== 'infinito' && this.ass >= this.D.A.length) { this.vinta = true; this.e('torneo', 0, 0); } else { this.fase = 'pausa'; this.c = 2.6; if (this.modo === 'infinito' && this.ass % 3 === 0) this.cambia(); }
    }
  }
  // chi arriva in questo assalto
  schiera() {
    if (this.modo !== 'infinito') { const a = [...this.D.A[this.ass - 1]]; if (!this.lv && a.length > 3) a.pop(); if (this.P.length > 1) a.push('cacciatore'); return a; }
    const n = this.ass + this.lv * 2, forza = min(1, n / 16), q = min(8, 3 + floor(n / 3)), a = []; for (let i = 0; i < q; i++) { const v = this.r() * .55 + forza * .75; a.push(v < .4 ? 'novizio' : v < .58 ? 'agguato' : v < .78 ? 'cacciatore' : v < .92 ? 'ariete' : 'ombra'); } if (this.ass % 5 === 0) a.unshift('campione'); return a;
  }
  // senza fine: ogni tre assalti si passa a un altro luogo, i ripiani nuovi salgono sotto chi vola
  cambia() { const k = Object.keys(LUOGHI); this.luogo = k[(k.indexOf(this.luogo) + 1) % k.length]; this.R = this.D.R.map(r => ({ ...r, crolla: 0, x0: r.x, y0: r.y, vx: 0, vy: 0 })); this.Z = []; this.S = null; this.raff = { f: 0, t: 7, st: 'calma' }; this.rete(); for (const p of this.P) if (p.st === 'vola') { const q = this.posto(p.chi, this.P.length > 1); Object.assign(p, { x: q.x, y: q.y, vx: 0, vy: 0, terra: -1, prot: 2.5, preso: 0 }); } this.C = []; this.e('cambia', 0, 0); }
  // un rivale scende dal cielo su un ripiano lontano da chi gioca; finché scende non si tocca
  entra(gr, da) {
    const P = this.P.filter(p => p.st === 'vola'), a = this.R.filter(r => !r.via && !r.brucia && r.w > 100), voto = r => min(...P.map(p => abs(dx(r.x, p.x))), 600) + this.r() * 260 + (this.ass === 1 && r.y > 280 ? 420 : 0) - this.K.filter(k => k.pr === this.R.indexOf(r)).length * 500, r = a.map(r => [voto(r), r]).sort((p, q) => q[0] - p[0])[0][1];
    const x = da ? da.x : giro(r.x + (this.r() - .5) * (r.w - 70)), y = da ? da.y : r.y - PIEDI, e = { id: this.id++, gr, x, y: -60, yf: y, vx: 0, vy: 0, dir: this.r() < .5 ? 1 : -1, car: 1, col: 9, w: 0, terra: -1, prot: 0, st: 'entra', c: 1.1, pr: this.R.indexOf(r), tr: this.r() * .2, umore: 0, st2: '', ct: 0, err: 0, stile: gr === 'campione' ? this.D.camp[1] : RIVALI[gr].stile, vita: gr === 'campione' ? this.N.scudi : 1, giorno: this.r() }; this.K.push(e); this.e('entra', x, y, gr); return e;
  }
  giocatore(p, i, dt) {
    if (p.st === 'vola') { this.muovi(p, i, dt); if (p.y + PIEDI > FONDO + 8) this.cade(p, 'fondo'); return; }
    if (p.st === 'giu') { if ((p.c -= dt) <= 0) { if (this.modo !== 'contro') { p.vite--; if (p.vite <= 0) { p.st = 'fuori'; if (this.P.every(q => q.st === 'fuori')) { this.persa = true; this.e('persa', p.x, p.y); } return; } } this.rientra(p); } return; }
    if (p.st === 'entra') { p.c -= dt; p.car += dt; p.col += dt; const k = clamp(1 - p.c / .9, 0, 1); p.y = -60 + (p.yf + 60) * (1 - (1 - k) ** 2); if (i.ala) p.col = 0; if (p.c <= 0) { p.st = 'vola'; p.y = p.yf; p.vy = 0; p.prot = 2.5; } }
  }
  rientra(p) { const R = this.R.filter(r => !r.via && !r.brucia && !r.my && !r.mx), pes = r => min(400, ...this.K.map(k => hypot(dx(k.x, r.x), k.y - r.y))) - r.y * .5, r = R.sort((a, b) => pes(b) - pes(a))[0]; Object.assign(p, { st: 'entra', c: .9, x: r.x, yf: r.y - PIEDI, y: -60, vx: 0, vy: 0, terra: -1, preso: 0, car: 1, col: 9 }); this.e('rientra', p.x, p.yf, p.chi); }
  punto(p) { p.tac++; this.ta = 0; if (this.V && this.V.st !== 'colpita') this.V.st = 'via'; if (p.tac >= 7 && !this.vinta) { this.vinta = true; this.e('torneo', 0, 0, p.chi); } } // in due, contro: ogni caduta e ogni raccolta
  cade(p, causa) {
    if (p.st !== 'vola') return; p.st = 'giu'; p.preso = 0; this.s.cadute++; this.caduteAss = 1; this.catena = 0; if (this.modo === 'contro') this.punto(this.P[1 - p.chi]); this.e('caduta', p.x, p.y, { causa, chi: p.chi }); if (causa !== 'fondo') this.F.push({ x: p.x, y: p.y, vx: p.vx || 60, vy: -120, cav: p.cav, dir: p.dir, l: 3, col: 0 });
    if (this.P.length > 1 && causa !== 'fondo') { this.C.push({ id: this.id++, chi: p.chi, cav: p.cav, x: p.x, y: p.y - 14, vx: p.vx * .4, vy: -90, t: this.modo === 'contro' ? 4 : 7, terra: -1 }); p.c = this.modo === 'contro' ? 4.4 : 7.4; } else p.c = 1.5;
  }
  // ---------- i rivali
  rivale(e, dt) {
    if (e.st === 'entra') { e.c -= dt; e.car += dt; e.col += dt; if (e.car > .4) { e.car = 0; e.col = 0; } const k = clamp(1 - e.c / 1.1, 0, 1); e.y = -60 + (e.yf + 60) * (1 - (1 - k) ** 2); if (e.c <= 0) { e.st = 'vola'; e.y = e.yf; } return; }
    const N = this.N; e.prot = max(0, e.prot - dt); e.carica = max(0, (e.carica || 0) - dt); e.tr -= dt; e.ct -= dt; if (e.tr <= 0) { e.tr = N.rit * (.7 + this.r() * .6); this.pensa(e); }
    let i; if (e.carica > 0) i = { d: e.dc, tieni: true, ala: false }; else if (e.st2 === 'sbuffa') { i = { d: 0, tieni: true, ala: e.vy > 20 && e.car > .2 }; e.dir = e.dc; e.vx *= 1 - 4 * dt; if ((e.sb -= dt) <= 0) { e.st2 = ''; e.carica = 1.15; e.vx = e.dc * 300; e.vy = 0; e.ct = 2.4; e.terra = -1; this.e('carica', e.x, e.y); } } else if (e.st2 === 'posa' && e.terra >= 0) i = { d: 0, tieni: false, ala: false }; else { this.sblocca(e, dt); const [x, y] = e.gt > 0 ? this.verso(e, e.gx, e.gy) : this.verso(e, e.tx ?? e.x, e.ty ?? e.y); i = this.guida(e, x, y, e.fr || 1); }
    this.muovi(e, i, dt, N.vel); if (e.y + PIEDI > FONDO + 8) { e.via = true; this.e('spruzzo', e.x, FONDO, 260); this.e('affoga', e.x, FONDO, e.gr); }
  }
  // chi vorrebbe andare e da quasi un secondo non si sposta prende un'altra via: un punto libero lì attorno
  sblocca(e, dt) {
    if (e.gt > 0) { e.gt -= dt; if (hypot(dx(e.x, e.gx), e.gy - e.y) < 30) e.gt = 0; return; } if (e.fx === undefined || hypot(dx(e.fx, e.x), e.fy - e.y) > 22 || hypot(dx(e.x, e.tx ?? e.x), (e.ty ?? e.y) - e.y) < 40) { e.fx = e.x; e.fy = e.y; e.ft = 0; return; }
    if ((e.ft += dt) < .7) return; e.ft = 0; for (let i = 0; i < 14; i++) { const x = giro(e.x + (this.r() < .5 ? -1 : 1) * (70 + this.r() * 130)), y = clamp(e.y + (this.r() - .5) * 220, 70, FONDO - 60); if (!this.blocco[this.casella(x, y)] && this.vista(e.x, e.y, x, y)) { e.gx = x; e.gy = y; e.gt = 1.1; e.ct = 0; return; } }
  }
  bersaglio(e) { let b = null, m = 1e9; for (const p of this.P) if (p.st === 'vola') { const d = hypot(dx(e.x, p.x), p.y - e.y); if (d < m) { m = d; b = p; } } return b; }
  pensa(e) {
    const p = this.bersaglio(e), N = this.N, q = () => (this.r() - .5) * 2 * N.err; e.fr = 1; const gira = () => { if (e.ct <= 0 || e.tx === undefined || abs(dx(e.x, e.tx)) < 30) { e.tx = giro(e.x + (this.r() < .8 ? e.dir : -e.dir) * (220 + this.r() * 260)); if (e.stile !== 'quota' || e.ty === undefined || this.r() < .35) e.ty = this.scegli(e.stile === 'quota' ? [160, 240, 250, 360, 375] : [110, 150, 235, 250, 360, 380]); e.ct = 3.5; } };
    if (!p) return gira(); const d = dx(e.x, p.x), D = abs(d), su = p.y - e.y, sente = p.cav === 'gufo' ? .72 : 1; // su > 0: il rivale è più in alto
    e.umore = D < 170 && abs(su) < 150 ? (su > 8 ? 1 : su < -8 ? -1 : 0) : 0; if (p.prot > 0 && e.stile !== 'quota') { e.tx = giro(p.x - sign(d || 1) * 230); e.ty = clamp(p.y - 60, 80, 380); return; }
    const caccia = (k = 14) => { // sotto e vicino: si allarga e risale; altrimenti gli va sopra
      if (su < 6 && D < 120) { e.tx = giro(e.x - sign(d || 1) * 150); e.ty = clamp(p.y - 70, 60, 420); } else { e.tx = giro(p.x + p.vx * .25); e.ty = p.y - k + q() * (D > 160 ? 1.6 : 1); } };
    if (e.stile === 'quota') return gira();
    if (e.stile === 'agguato') {
      if (e.st2 !== 'giu') { if (e.terra >= 0 && this.R[e.terra].y < 330) e.st2 = 'posa'; if (e.st2 === 'posa') { e.dir = sign(d) || 1; if (D < 190 * sente && su > 25 && su < 300 && this.r() < .75) { e.st2 = 'giu'; e.ct = 3.4; this.e('avviso', e.x, e.y); } else if (e.ct < -9) { e.st2 = ''; e.ct = 0; e.pr = -1; } else if (su < -20 && D < 130) { e.st2 = ''; } if (e.st2) { e.tx = p.x; e.ty = p.y - 18; return; } }
        const a = this.R.map((r, j) => [r, j]).filter(([r]) => !r.via && r.y < 330 && r.y > 90); let j = a.find(x => x[1] === e.pr && x[0].y < 330) ? e.pr : -1; if (j < 0) j = this.scegli(a)[1]; e.pr = j; e.tx = this.R[j].x; e.ty = this.R[j].y - PIEDI - (D && abs(dx(e.x, this.R[j].x)) > this.R[j].w / 2 - 10 ? 34 : -2); return; }
      if (e.ct <= 0) { e.st2 = ''; e.pr = -1; } return caccia(16);
    }
    if (e.stile === 'ariete') { if (e.st2 === 'sbuffa') return; if (e.ct <= 0 && D < 330 && D > 90 && abs(su - 8) < 22 && this.vista(e.x, e.y, e.x + sign(d) * min(D, 200), e.y)) { e.st2 = 'sbuffa'; e.sb = .62; e.dc = sign(d); this.e('sbuffa', e.x, e.y); return; } e.tx = giro(p.x - sign(d || 1) * 190); e.ty = p.y - 12 + q() * .7; return; }
    if (e.stile === 'ombra') { if (D < 125 && su < 34 && su > -46) { e.ty = p.y - 78; e.tx = giro(p.x + p.vx * .3); e.fr = .9; return; } if (su < -46 && D < 150) { e.tx = giro(e.x - sign(d || 1) * 220); e.ty = clamp(p.y - 90, 60, 400); return; } return caccia(30); }
    if (D > 420 * sente) return gira(); caccia();
  }
  // ---------- incontri: vince la lancia più alta
  tocca(a, b) { // figura contro figura, più la punta della lancia di chi sta sopra
    const X = dx(a.x, b.x), Y = b.y - a.y; if (abs(X) > 70 || abs(Y) > 64) return false; for (const [x, y, r] of CERCHI) for (const [u, v, s] of CERCHI) { const p = X + u * b.dir - x * a.dir, q = Y + v - y; if (p * p + q * q < (r + s) ** 2) return true; }
    const [s, o, k] = Y > 0 ? [a, b, 1] : [b, a, -1]; for (const [u, v, r] of CERCHI) { const p = X * k + u * o.dir - PUNTA[0] * s.dir, q = abs(Y) + v - PUNTA[1]; if (p * p + q * q < (r + 2) ** 2) return true; } return false;
  }
  urto(a, b, f = 1) { const s = sign(dx(a.x, b.x)) || (a.x < b.x ? 1 : -1), pa = this.stat(a).peso, pb = this.stat(b).peso; a.vx = -s * 205 * f * clamp(pb / pa, .55, 1.7); b.vx = s * 205 * f * clamp(pa / pb, .55, 1.7); a.x = giro(a.x - s * 3); b.x = giro(b.x + s * 3); if (a.terra < 0) a.vy = min(a.vy, 0) - 40; if (b.terra < 0) b.vy = min(b.vy, 0) - 40; for (const e of [a, b]) { if (e.carica) e.carica = 0; if (e.y < 120 && e.terra < 0) e.vy = 70 + this.r() * 150; } } // vicino al cielo l'urto butta giù, e non uguale per tutti e due
  incontri() {
    const vivi = this.P.filter(p => p.st === 'vola');
    if (vivi.length > 1 && this.tocca(vivi[0], vivi[1])) { const [a, b] = vivi, d = b.y - a.y; if (this.modo === 'contro' && abs(d) > PARI && !(a.prot > 0) && !(b.prot > 0)) { const [v, q] = d > 0 ? [a, b] : [b, a]; v.vy = -130; this.e('disarciona', q.x, q.y, { v: v.chi, p: 1, pl: q.chi }); this.cade(q, 'lancia'); } else if ((a.tu || 0) < this.t) { a.tu = this.t + .3; this.urto(a, b); this.e('pari', giro(a.x + dx(a.x, b.x) / 2), (a.y + b.y) / 2 - 16); } }
    for (const p of vivi) for (const e of this.K) {
      if (e.st !== 'vola' || e.via || p.st !== 'vola' || p.preso || !this.tocca(p, e)) continue; const d = e.y - p.y; // d > 0: chi gioca è più in alto
      if (d <= PARI && d >= -this.N.grazia || p.prot > 0 && d < 0 || e.prot > 0) { if ((e.tu || 0) < this.t) { e.tu = this.t + .25; this.urto(p, e); this.e('pari', giro(p.x + dx(p.x, e.x) / 2), (p.y + e.y) / 2 - 16); } continue; }
      if (d > 0) this.disarciona(e, p); else { this.cade(p, 'lancia'); e.vy = -90; e.umore = 2; }
    }
    // chi è a piedi si raccoglie toccandolo
    for (const c of this.C) { if (c.via) continue; for (const p of vivi) { if (p.st !== 'vola' || c.chi === p.chi || c.eta < .35) continue; const X = abs(dx(c.x, p.x)), Y = c.y - p.y; if (X < 30 && Y > -34 && Y < 36) { c.via = true; if (c.gr) { this.catena = min(8, this.catena + 1); this.s.catenaMax = max(this.s.catenaMax, this.catena); const volo = c.terra < 0, n = 250 * this.catena + (volo ? 500 : 0); p.punti += n; this.s.presi++; if (volo) this.s.alVolo++; this.e('preso', c.x, c.y, { n, volo, chi: p.chi }); } else if (this.modo === 'contro') { this.P[c.chi].c = min(this.P[c.chi].c, .6); this.e('preso', c.x, c.y, { n: 1, chi: p.chi, contro: 1 }); this.punto(p); } else { const q = this.P[c.chi]; Object.assign(q, { st: 'vola', x: p.x, y: max(40, p.y - 50), vx: p.vx, vy: -120, prot: 2, terra: -1, c: 0, car: 1, col: 9 }); this.e('salvo', c.x, c.y, c.chi); } break; } } }
  }
  disarciona(e, p) {
    p.vy = min(p.vy, -110); p.umore = 1.2; e.vita--; if (e.vita > 0) { this.urto(p, e, 1.3); e.prot = 1.5; e.vy = 120; e.st2 = ''; this.e('scudo', e.x, e.y, e.vita); return; }
    e.via = true; const n = RIVALI[e.gr].pt; p.punti += n; this.s.disarcionati++; this.e('disarciona', e.x, e.y, { v: p.chi, p: n, gr: e.gr }); this.C.push({ id: this.id++, gr: e.gr, x: e.x, y: e.y - 14, vx: p.vx * .45 + e.vx * .2, vy: -130, t: this.N.rimonta, terra: -1, eta: 0, volto: e.id }); this.F.push({ x: e.x, y: e.y, vx: e.vx || 80 * e.dir, vy: -60, gr: e.gr, dir: e.dir, l: 3, col: 0 });
  }
  // ---------- chi è caduto, cavalcature che se ne vanno
  cose(dt) {
    for (const c of this.C) {
      c.eta = (c.eta || 0) + dt; if (c.terra >= 0) { const p = this.R[c.terra]; if (!p || p.via) c.terra = -1; else { c.x = giro(c.x + p.vx * dt); c.y = p.y - 15; c.t -= dt; if (c.gr && c.t <= 0) { c.via = true; this.s.rimontati++; const e = this.entra(c.gr === 'campione' ? 'campione' : RIVALI[c.gr].sale, { x: c.x, y: c.y + 15 - PIEDI }); if (c.gr === 'campione') e.vita = 1; e.pr = c.terra; this.e('rimonta', c.x, c.y, e.gr); } else if (!c.gr && c.t <= 0) c.via = true; continue; } }
      c.vy += GRAV * dt; const m = c.vy > 0 ? 72 : 400; if (c.vy > m) c.vy += (m - c.vy) * min(1, dt * 8); c.vx *= 1 - .9 * dt; if (this.D.W) for (const w of this.D.W) if (abs(dx(w.x, c.x)) < w.w / 2 && c.y > w.y && c.y < w.y + w.h) { c.vx += w.fx * .5 * dt; c.vy += w.fy * .5 * dt; } const y0 = c.y; c.x = giro(c.x + c.vx * dt); c.y = max(20, c.y + c.vy * dt);
      for (let j = 0; j < this.R.length; j++) { const p = this.R[j]; if (p.via || abs(dx(p.x, c.x)) > p.w / 2 + 4) continue; if (c.vy > 0 && y0 + 15 <= p.y + 6 && c.y + 15 >= p.y) { c.terra = j; c.y = p.y - 15; c.vy = c.vx = 0; const h = p.w / 2 - 12; c.x = giro(p.x + clamp(dx(p.x, c.x), -h, h)); this.e('aTerra', c.x, c.y); break; } else if (c.vy < 0 && y0 - 20 >= p.y + SPESSO - 4 && c.y - 20 < p.y + SPESSO) { c.y = p.y + SPESSO + 20; c.vy = 10; } }
      if (c.y > FONDO) { c.via = true; this.e('spruzzo', c.x, FONDO, 220); if (c.gr) this.e('affoga', c.x, FONDO, c.gr); else this.P[c.chi].c = min(this.P[c.chi].c, 1); }
    }
    for (const f of this.F) { f.l -= dt; f.col += dt; if (f.col > .42) f.col = 0; f.vy += (-120 - f.vy) * dt * 2; f.vx += (f.dir * 190 - f.vx) * dt * 2; f.x = giro(f.x + f.vx * dt); f.y += f.vy * dt; } this.F = this.F.filter(f => f.l > 0 && f.y > -90); if (this.vinta || this.persa) this.C = this.C.filter(c => !c.via);
    const r = this.raff; if (this.D.raffiche) { r.t -= dt; if (r.t <= 0) { if (r.st === 'calma') { r.st = 'arriva'; r.t = 1.3; r.f = (this.r() < .5 ? 1 : -1) * this.N.raffica; this.e('raffica', 0, 0, r.f); } else if (r.st === 'arriva') { r.st = 'soffia'; r.t = 2.6; } else { r.st = 'calma'; r.t = 6 + this.r() * 5; } } }
  }
  // ---------- viverna, serpente, fuoco e fulmini
  pericoli(dt) {
    const vivi = this.P.filter(p => p.st === 'vola'); if (this.fase === 'gioco' && !this.V && this.ta > (this.modo === 'contro' ? 26 : this.N.attesa) * (this.ass === 5 && this.modo !== 'infinito' && this.modo !== 'contro' ? 1.5 : 1)) { const p = vivi[0] || this.P[0], d = this.r() < .5 ? 1 : -1; this.V = { x: giro(p.x - d * 540), y: 120, vx: 0, vy: 0, d, st: 'arriva', c: 2, ph: 0, bocca: 0 }; this.e('viverna', this.V.x, 120); }
    const v = this.V; if (v) { v.ph += dt; const b = v.ph % 2.1; v.bocca = b > 1 ? min(1, (b - 1) * 5, (2.1 - b) * 5) : 0; const p = vivi.length ? vivi.reduce((a, q) => abs(dx(v.x, q.x)) < abs(dx(v.x, a.x)) ? q : a) : null;
      if (v.st === 'via') { v.vy -= 240 * dt; v.vx += v.d * 160 * dt; if (v.y < -120) this.V = null; } else if (v.st === 'colpita') { v.vy += 420 * dt; if (v.y > FONDO + 60) { this.V = null; this.ta = min(this.ta, this.modo === 'contro' ? 0 : this.N.attesa - 12); } } else if (v.st === 'arriva') { if ((v.c -= dt) <= 0) { v.st = 'caccia'; v.c = 15; } v.vx = v.d * 40; }
      else if ((v.c -= dt) <= 0) { v.st = 'via'; this.ta = min(this.ta, this.modo === 'contro' ? 12 : this.N.attesa - 14); } else if (p) { const d = dx(v.x, p.x), sp = 175 + this.lv * 30 + (this.nv || 0) * 30; // nello stesso assalto ogni viverna è più svelta e scopre meno la bocca
        if (abs(d) > 210 && sign(d) !== v.d) v.d = sign(d); v.vx += (v.d * sp - v.vx) * dt * 2; v.vy += (clamp((p.y - 8 - v.y) * 1.5, -120 - this.lv * 20, 120 + this.lv * 20) + sin(v.ph * 3) * 40 - v.vy) * dt * 3; }
      v.x = giro(v.x + v.vx * dt); v.y += v.vy * dt; if (v.st === 'caccia') { v.y = clamp(v.y, 50, 420); for (const p of vivi) { const X = dx(v.x, p.x) * v.d, Y = p.y - v.y; if (p.prot > 0 || abs(Y) > 44 || X > 74 || X < -58) continue; const lancia = p.y + PUNTA[1], bocca = v.y - 8; if (X > 20 && p.dir === -v.d && v.bocca > .35 && abs(lancia - bocca) < max(6, 17 - this.lv * 2 - (this.nv || 0) * 5)) { p.punti += 3000; this.s.viverne++; this.nv = (this.nv || 0) + 1; v.st = 'colpita'; v.vy = -80; this.e('vivernaVinta', v.x, v.y, 3000); break; } if (X < 62 && abs(Y) < (X > 24 ? 30 : 36)) this.cade(p, 'viverna'); } } }
    if (this.D.serpente) { let s = this.S; if (!s) { this.tb = (this.tb || 0); const p = vivi.find(p => p.y > 372 && !this.sotto(p)); if (p) { if ((this.tb += dt) > .35) { this.S = { x: p.x, st: 'bolle', c: 1.05 - this.lv * .12, h: 0, chi: p.chi }; this.tb = 0; this.e('bolle', p.x, FONDO); } } else this.tb = max(0, this.tb - dt); } else { s.c -= dt; const p = this.P[s.chi]; if (s.st === 'bolle') { if (p.st === 'vola' && !this.sotto({ x: s.x + sign(dx(s.x, p.x)) * 20, y: p.y })) s.x = giro(s.x + clamp(dx(s.x, p.x), -95 * dt, 95 * dt)); if (s.c <= 0) { s.st = 'morde'; s.c = .85; this.e('serpente', s.x, FONDO); } } else if (s.st === 'morde') { s.h = sin(clamp(1 - s.c / .85, 0, 1) * PI) * 118; const py = FONDO - s.h; for (const q of vivi) if (!q.preso && q.prot <= 0 && s.h > 30 && abs(dx(s.x, q.x)) < 27 && q.y + 16 > py && !this.sotto(q)) { q.preso = 1; s.st = 'tiene'; s.chi = q.chi; this.e('preda', q.x, q.y); break; } if (s.st === 'morde' && s.c <= 0) { s.st = 'giu'; s.c = 3.5; s.h = 0; } } else if (s.st === 'tiene') { s.x = p.x; s.h = max(0, FONDO - p.y - 14); if (!p.preso || p.st !== 'vola') { s.st = 'giu'; s.c = 4; } } else { s.h = max(0, s.h - 260 * dt); if (s.c <= 0) this.S = null; } } }
    if (this.D.fuoco && this.fase === 'gioco') { if ((this.tz -= dt) <= 0) { this.tz = this.N.pausa * (.7 + this.r() * .6); const av = this.N.avviso; if (this.D.fuoco === 'fulmine') { const p = vivi[0], x = p && this.r() < .6 ? giro(p.x + p.vx * .7) : this.r() * L; this.Z.push({ k: 'fulmine', x, y: 0, w: 56, h: this.cima(x), av, c: av }); } else { const g = this.scegli(this.D.G); this.Z.push({ k: 'fuoco', x: giro(g.x + g.d * 125), y: g.y - 20, w: 250, h: 40, d: g.d, gx: g.x, gy: g.y, av, c: av }); } this.e('annuncio', this.Z.at(-1).x, this.Z.at(-1).y, this.D.fuoco); } }
    for (const z of this.Z) { const prima = z.c; z.c -= dt; if (prima > 0 && z.c <= 0) this.e(z.k, z.x, z.y); if (z.c <= 0 && z.c > -.38) { const dentro = e => abs(dx(z.x, e.x)) < z.w / 2 + 6 && e.y + 14 > z.y && e.y - 28 < z.y + z.h; for (const p of vivi) if (p.prot <= 0 && p.st === 'vola' && dentro(p)) this.cade(p, z.k); for (const e of this.K) if (e.st === 'vola' && e.gr !== 'campione' && dentro(e) && !e.via) { e.via = true; this.C.push({ id: this.id++, gr: e.gr, x: e.x, y: e.y - 14, vx: 0, vy: -100, t: this.N.rimonta, terra: -1, eta: 0, volto: e.id }); this.F.push({ x: e.x, y: e.y, vx: 80 * e.dir, vy: -60, gr: e.gr, dir: e.dir, l: 3, col: 0 }); this.e('bruciato', e.x, e.y); } } } this.Z = this.Z.filter(z => z.c > -.45);
  }
  sotto(e) { return this.R.some(r => !r.via && r.y > (e.y ?? 350) && abs(dx(r.x, e.x)) < r.w / 2 + 12); } // c'è un ripiano in verticale
  cima(x) { let y = FONDO; for (const r of this.R) if (!r.via && abs(dx(r.x, x)) < r.w / 2) y = min(y, r.y); return y; }
  get stelle() { if (this.modo === 'contro') return 0; if (this.modo === 'infinito') return this.ass > 15 ? 3 : this.ass > 9 ? 2 : this.ass > 4 ? 1 : 0; return this.vinta ? 1 + (this.s.cadute <= 1 ? 1 : 0) + (this.s.rimontati === 0 ? 1 : 0) : 0; }
}
