// Il filo della spada: le regole, senza disegno. Una stanza è un rettangolo LA×LU (il lato lungo in verticale; in orizzontale si gira solo il disegno).
// Il punto di ognuno è il petto: il filo passa di lì, e il corpo disegnato sta nel cerchio di raggio r.
import { NEMICI, LAME, LIV } from './dati.js';
const { hypot, atan2, cos, sin, PI, max, min, abs, floor, sqrt, exp } = Math, TAU = PI * 2;
export const LA = 340, LU = 470, RP = 11, CEL = 17, NX = 20, NY = 28;
export const giro = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };
export const VEL = 1500, LENTO = .1, INSEGNA = 118, SCOPPIO = 58, FRECCIA = 235;
const semina = s => { let a = s >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.stato = () => a; return f; };
export { semina };

// ostacoli: rettangoli { x, y, w, h } (angolo e lati) oppure tondi { x, y, r }
export const dentro = (O, x, y, m) => { for (const o of O) if (o.r) { if (hypot(x - o.x, y - o.y) < o.r + m) return o; } else { const dx = x - max(o.x, min(o.x + o.w, x)), dy = y - max(o.y, min(o.y + o.h, y)); if (dx * dx + dy * dy < m * m) return o; } return null; };
export const libero = (O, x, y, m) => x >= m && y >= m && x <= LA - m && y <= LU - m && !dentro(O, x, y, m);
export function vista(O, x0, y0, x1, y1, m) { const d = hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 7) || 1; for (let i = 1; i <= n; i++) if (dentro(O, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, m)) return false; return true; }
export const distSeg = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, l = vx * vx + vy * vy, t = l ? max(0, min(1, ((px - ax) * vx + (py - ay) * vy) / l)) : 0; return hypot(px - ax - vx * t, py - ay - vy * t); };

export class Mondo {
  constructor({ stanza, lv = 1, lama = 'giunco', vita, seme = 1 }) {
    const f = stanza.foga || 0, l = LIV[lv], L = f ? { ...l, avviso: l.avviso * (1 - .38 * f), v: l.v * (1 + .25 * f), insieme: l.insieme + floor(f * 2.01), tiri: l.tiri + floor(f * 2.01), pausa: l.pausa * (1 - .4 * f), fiato: l.fiato * (1 - .35 * f) } : l; this.lv = lv; this.L = L; this.lama = LAME[lama]; this.nl = lama; this.O = stanza.o || []; this.r = semina(seme); this.onde = (stanza.r || []).map(w => w.slice()); this.t = 0; this.tv = 0; this.k = 1; this.id = 1;
    const io = stanza.io || [170, 410]; this.p = { x: io[0], y: io[1], a: -PI / 2, vita: vita ?? L.vita, inv: 0, st: 'fermo', t: 0, filo: this.lama.filo, fiato: L.fiato };
    this.E = []; this.F = []; this.B = []; this.linea = null; this.lun = 0; this.ev = []; this.punti = 0; this.vinto = this.perso = false; this.attesa = stanza.attesa ?? .9;
    this.s = { fili: 0, tagli: 0, maxi: 0, ferite: 0, deviate: 0, vuoti: 0, scoppi: 0 }; this.griglia = this.fissa(); this.campo = new Float32Array(NX * NY); this.tc = 0;
    for (const n of stanza.n) this.nasce(n, false); this.tot = this.E.length + this.onde.reduce((a, w) => a + w.length, 0); this.segui();
  }
  fissa() { const G = new Uint8Array(NX * NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) G[j * NX + i] = libero(this.O, (i + .5) * CEL, (j + .5) * CEL, 13) ? 0 : 1; return G; }
  nasce([k, x, y], entra = true) {
    const N = NEMICI[k], p = this.p, e = { id: this.id++, k, x, y, vx: 0, vy: 0, a: atan2(p.y - y, p.x - x), st: entra ? 'entra' : 'va', t: entra ? .75 : 0, ri: .5 + this.r() * .9, tagli: N.capo ? N.capo[this.lv] : N.tagli || 1, tocco: false, im: 0, mira: 0, fermo: 0 }; e.max = e.tagli;
    if (N.scudo) e.scudo = true; if (k === 'gonzo') { e.ri = 1.2; } if (k === 'joken') { e.varco = PI / 2; e.gv = 1; e.ri = 2.2; } if (k === 'shino') { e.guardia = false; M_gemelli(this); } if (k === 'ren') e.guardia = true; this.E.push(e); return e;
  }
  copia() { const m = Object.create(Mondo.prototype); Object.assign(m, this); m.r = semina(this.r.stato()); m.p = { ...this.p }; m.E = this.E.map(e => ({ ...e, filo: e.filo && e.filo.slice() })); m.F = this.F.map(f => ({ ...f })); m.B = this.B.map(b => ({ ...b })); m.onde = this.onde.slice(); m.linea = this.linea && this.linea.slice(); m.ev = []; m.s = { ...this.s }; m.campo = this.campo.slice(); return m; }
  dice(t, x, y, o) { this.ev.push({ t, x, y, o }); }
  get puo() { const s = this.p.st; return s === 'fermo' && !this.vinto && !this.perso; }

  // ---------- il filo
  giu() { if (!this.puo) return false; const p = this.p; p.st = 'traccia'; p.t = 0; this.linea = [[p.x, p.y]]; this.lun = 0; this.attesa = 0; this.dice('inizio', p.x, p.y); return true; }
  punta(X, Y) { // allunga il filo verso un punto: contro un muro scivola, finito il filo si ferma
    const L = this.linea, p = this.p; if (p.st !== 'traccia') return; const O = this.O;
    if (this.lama.dritta) { const d = hypot(X - p.x, Y - p.y); if (d < 2) return; const ux = (X - p.x) / d, uy = (Y - p.y) / d, m = min(d, p.filo); let s = 0; while (s < m) { const q = min(m, s + 5); if (!libero(O, p.x + ux * q, p.y + uy * q, RP)) break; s = q; } L.length = 1; if (s > 1) L.push([p.x + ux * s, p.y + uy * s]); this.lun = s; return; }
    for (let i = 0; i < 160; i++) {
      const T = L[L.length - 1], dx = X - T[0], dy = Y - T[1], d = hypot(dx, dy); if (d < 1.5) return; const res = p.filo - this.lun; if (res < .5) { if (!this.teso) { this.teso = true; this.dice('teso', T[0], T[1]); } return; } const s = min(6, d, res); let x = T[0] + dx / d * s, y = T[1] + dy / d * s;
      if (!libero(O, x, y, RP)) { // scivola lungo il bordo, girando un poco alla volta
        let ok = false; for (const q of [.35, .7, 1.05, 1.4]) { for (const v of [1, -1]) { const a = atan2(dy, dx) + q * v, x2 = T[0] + cos(a) * s, y2 = T[1] + sin(a) * s; if (libero(O, x2, y2, RP) && hypot(X - x2, Y - y2) < d - .4) { x = x2; y = y2; ok = true; break; } } if (ok) break; } if (!ok) return; }
      const pas = hypot(x - T[0], y - T[1]); this.lun += pas; if (L.length > 1 && hypot(T[0] - L[L.length - 2][0], T[1] - L[L.length - 2][1]) < 3.5) L[L.length - 1] = [x, y]; else L.push([x, y]);
    }
  }
  get punto() { return this.linea ? this.linea[this.linea.length - 1] : [this.p.x, this.p.y]; }
  annulla() { const p = this.p; if (p.st === 'traccia') { p.st = 'fermo'; this.linea = null; this.lun = 0; this.teso = false; } }
  su() {
    const p = this.p; if (p.st !== 'traccia') return false; if (this.lun < 16) { this.annulla(); return false; }
    p.st = 'corre'; p.s = 0; p.i = 0; p.si = 0; p.n = 0; p.filo = max(0, p.filo - this.lun); this.s.fili++; this.teso = false; for (const e of this.E) e.tocco = false; this.dice('parte', p.x, p.y); return true;
  }
  // chi è coperto da un’insegna: il taglio scivola via finché l’insegna è in piedi (via: quelli già tagliati, per l’anteprima)
  coperto(e, via) { if (e.k === 'insegna' || NEMICI[e.k].capo) return false; for (const i of this.E) if (i.k === 'insegna' && i.st !== 'entra' && !via?.has(i.id) && hypot(i.x - e.x, i.y - e.y) < INSEGNA) return true; return false; }
  // che cosa succede arrivando su e dal punto x, y. tagli: quanti ne ha già presi in questa linea (anteprima)
  esito(e, x, y, via, dati = 0) {
    const N = NEMICI[e.k]; if (e.st === 'entra' || e.st === 'sparito' || e.st === 'salta' || e.im > 0) return 'niente'; if (this.coperto(e, via)) return 'coperto';
    const da = abs(giro(atan2(y - e.y, x - e.x) - e.a)), aperto = e.st === 'stordito' || e.st === 'recupero';
    if (e.scudo && da < 1.25 && e.st !== 'stordito' && !(dati & 1)) return this.lama.spacca ? 'rompe' : 'ferma';
    if (e.k === 'lancia' && da < .56 && e.st !== 'stordito') return 'ferisce';
    if (e.k === 'gonzo' && da < 1.15 && !aperto) return e.st === 'carica' ? 'ferisce' : 'ferma';
    if (e.k === 'joken' && !aperto && abs(giro(atan2(y - e.y, x - e.x) - e.varco)) > .98) return 'ferma';
    if (e.guardia && !aperto) return 'ferma';
    if (e.k === 'iwakage' && !aperto && da < 1.75) return 'ferma';
    if (e.tagli - (dati >> 1) > 1) return N.capo ? 'ferita' : 'laccio'; return 'cade';
  }
  // anteprima: chi verrebbe toccato, in che ordine e con quale esito
  prevedi() {
    const L = this.linea, out = []; if (!L || L.length < 2) return out; const via = new Set(), S = new Map(); let n = 0, s = 0; const R = e => NEMICI[e.k].r + this.lama.largo;
    for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], d = hypot(bx - ax, by - ay), m = Math.ceil(d / 5) || 1; for (let j = 1; j <= m; j++) { const x = ax + (bx - ax) * j / m, y = ay + (by - ay) * j / m;
      for (const e of this.E) { if (via.has(e.id)) continue; const q = hypot(e.x - x, e.y - y), z = S.get(e.id) || { on: false, d: 0 }; if (q < R(e)) { if (!z.on) { z.on = true; const r = this.esito(e, x, y, via, z.d); if (r === 'ferita' && z.g) { S.set(e.id, z); continue; } if (r !== 'niente') out.push({ e, r, x, y, s: s + d * j / m, n: r === 'cade' || r === 'laccio' || r === 'ferita' ? ++n : 0 }); if (r === 'cade') via.add(e.id); else if (r === 'laccio') z.d += 2; else if (r === 'ferita') z.g = 1; else if (r === 'rompe') z.d |= 1; if (r === 'ferma' || r === 'ferisce') return out; } } else if (q > R(e) + 6) z.on = false; S.set(e.id, z); }
      for (const f of this.F) if (!f.mia && !out.some(o => o.f === f) && hypot(f.x - x, f.y - y) < 20) out.push({ f, r: 'devia', x: f.x, y: f.y, n: 0 }); } s += d; } return out;
  }
  corri(dt) {
    const p = this.p, L = this.linea; let q = VEL * dt; while (q > 0 && p.st === 'corre') { const s = min(5, q); q -= s; p.s += s; while (p.i < L.length - 2 && p.s > p.si + hypot(L[p.i + 1][0] - L[p.i][0], L[p.i + 1][1] - L[p.i][1])) { p.si += hypot(L[p.i + 1][0] - L[p.i][0], L[p.i + 1][1] - L[p.i][1]); p.i++; }
      const A = L[p.i], B = L[p.i + 1], d = hypot(B[0] - A[0], B[1] - A[1]) || 1, u = min(1, (p.s - p.si) / d); p.a = atan2(B[1] - A[1], B[0] - A[0]); p.x = A[0] + (B[0] - A[0]) * u; p.y = A[1] + (B[1] - A[1]) * u; this.urta(); if (p.st === 'corre' && p.s >= this.lun - .01) this.arriva(); }
  }
  arriva(st = 'fermo', t = 0) { const p = this.p; if (!p.n && st === 'fermo') { st = 'scoperto'; t = .5; this.s.vuoti++; } else if (st === 'fermo') { st = 'scoperto'; t = .07; } p.st = st; p.t = t; this.s.maxi = max(this.s.maxi, p.n); this.ultima = p.n; this.linea = null; this.lun = 0; p.t0 = t; this.dice('arriva', p.x, p.y, p.n); }
  urta() {
    const p = this.p; for (const f of this.F) if (!f.mia && hypot(f.x - p.x, f.y - p.y) < 20) { const o = this.E.find(e => e.id === f.di); f.mia = true; f.l = 0; const a = o ? atan2(o.y - f.y, o.x - f.x) : atan2(-f.vy, -f.vx); f.vx = cos(a) * FRECCIA * 2.1; f.vy = sin(a) * FRECCIA * 2.1; this.s.deviate++; this.punti += 50; this.dice('devia', f.x, f.y, a); }
    for (const e of this.E) if (e.st === 'traccia' && e.filo) for (let i = 1; i < e.filo.length; i++) if (p.s > 45 && e.filo[i][2] > 60 && e.filo[i][2] <= e.fatto && distSeg(p.x, p.y, e.filo[i - 1][0], e.filo[i - 1][1], e.filo[i][0], e.filo[i][1]) < 7) { e.st = 'stordito'; e.t = 1.7; e.filo = null; this.dice('spezza', p.x, p.y, e); break; }
    for (const e of this.E.slice()) { if (!this.E.includes(e)) continue; const R = NEMICI[e.k].r + this.lama.largo, d = hypot(e.x - p.x, e.y - p.y); if (d >= R) { if (d > R + 6) e.tocco = false; continue; } if (e.tocco) continue; e.tocco = true; const r = this.esito(e, p.x, p.y);
      if (r === 'niente') continue; if (r === 'coperto') { this.dice('coperto', e.x, e.y, e); continue; } if (r === 'rompe') { e.scudo = false; e.st = 'stordito'; e.t = .7; this.dice('rompe', e.x, e.y, e); p.n++; continue; }
      if (r === 'ferma' || r === 'ferisce') { const a = atan2(p.y - e.y, p.x - e.x); this.sposta(p, cos(a) * 24, sin(a) * 24, RP); if (r === 'ferma') { this.dice('ferma', e.x + cos(a) * 14, e.y + sin(a) * 14, e); e.ri = min(e.ri, .3); this.arriva('scosso', .5); } else { this.arriva('scosso', .35); this.ferisci(e.x, e.y, true); } return; }
      this.taglia(e, true); }
  }
  taglia(e, mio) { // un taglio andato a segno: mio = della spada (non freccia o scoppio)
    const p = this.p, N = NEMICI[e.k]; if (mio) { p.n++; this.s.tagli++; this.punti += 100 * p.n; p.filo = min(this.lama.filo, p.filo + this.lama.dono); p.fiato = min(this.L.fiato, p.fiato + .3); } else this.punti += 100; e.tagli--; e.ta = p.a; const n = mio ? p.n : 0;
    if (e.tagli > 0) { this.dice(N.capo ? 'ferita' : 'laccio', e.x, e.y, { e, n }); if (N.capo) this.colpitoCapo(e); else if (e.st === 'carica') { e.st = 'recupero'; e.t = .5; } return; }
    this.E.splice(this.E.indexOf(e), 1); this.dice('cade', e.x, e.y, { e, n, a: p.a, mio }); if (e.k === 'bomba') this.B.push({ x: e.x, y: e.y, t: .85, t0: .85, r: SCOPPIO }); if (e.k === 'shino' || e.k === 'ren') for (const o of this.E) if (o.k === 'shino' || o.k === 'ren') { o.guardia = false; o.sola = true; }
    if (N.capo && !this.E.some(o => NEMICI[o.k].capo)) { for (const o of this.E.slice()) { this.E.splice(this.E.indexOf(o), 1); this.dice('fugge', o.x, o.y, { e: o }); } this.onde.length = 0; }
  }
  colpitoCapo(e) {
    e.im = .9; if (e.k === 'sayo') { this.saltaVia(e); if (e.tagli === floor(e.max / 2) && this.E.length < 3) this.rinforzo(['fante', 'fante']); } else if (e.k === 'gonzo') { e.st = 'recupero'; e.t = .55; if (e.tagli === 2) this.rinforzo(['fante', 'fante']); } else if (e.k === 'joken') { e.gv = -e.gv * 1.12; e.st = 'va'; e.ri = 1.1; this.arretra(e, 90); } else if (e.k === 'iwakage') { e.st = 'va'; e.ri = .7; e.filo = null; this.arretra(e, 130); } else { e.st = 'va'; e.ri = .9; this.arretra(e, 80); }
  }
  arretra(e, d) { let b, m = -1; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = e.x + cos(a) * d, y = e.y + sin(a) * d; if (!libero(this.O, x, y, 18) || !vista(this.O, e.x, e.y, x, y, 14)) continue; const q = hypot(x - this.p.x, y - this.p.y); if (q > m) { m = q; b = [x, y]; } } if (b) { e.st0 = e.st; e.st = 'salta'; e.t = e.t0 = .42; e.da = [e.x, e.y]; e.al = b; } }
  saltaVia(e) { let b, m = -1; const p = this.p; for (const q of POSTI) { if (hypot(q[0] - e.x, q[1] - e.y) < 60 || !libero(this.O, q[0], q[1], 14)) continue; const d = hypot(q[0] - p.x, q[1] - p.y) + this.r() * 130 + (vista(this.O, q[0], q[1], p.x, p.y, 5) ? 220 : 0); if (d > m) { m = d; b = q; } } e.st = 'salta'; e.st0 = 'va'; e.t = e.t0 = .55; e.da = [e.x, e.y]; e.al = b || [e.x, e.y]; e.ri = .35; }
  rinforzo(K) { const V = BORDI.filter(([x, y]) => hypot(x - this.p.x, y - this.p.y) > 130 && libero(this.O, x, y, 15)); K.forEach((k, i) => { const b = V[floor(this.r() * V.length)]; if (b) { V.splice(V.indexOf(b), 1); this.nasce([k, b[0], b[1]]); } }); }
  ferisci(x, y, forte) {
    const p = this.p; if (p.inv > 0 || (p.st === 'corre' && !forte) || this.vinto || this.perso) return false; p.vita--; this.s.ferite++; p.inv = 1.3; if (p.st === 'traccia') { p.filo = max(0, p.filo - this.lun * .5); this.annulla(); this.rotto = true; } p.st = 'scosso'; p.t = .3; this.dice('ferito', p.x, p.y, atan2(p.y - y, p.x - x));
    for (const e of this.E) if (e.st === 'carica' && !NEMICI[e.k].capo && hypot(e.x - p.x, e.y - p.y) < 110) { e.st = 'recupero'; e.t = .6; } if (p.vita <= 0) { this.perso = true; this.dice('perso', p.x, p.y); } return true;
  }

  // ---------- il tempo: dt vero; il mondo va a dt·k
  passo(dt) {
    const p = this.p; if (this.vinto || this.perso) return; this.tv += dt; const lento = p.st === 'traccia' && p.fiato > 0; if (p.st === 'traccia') { const f = p.fiato; p.fiato = max(0, p.fiato - dt); if (f > 0 && !p.fiato) this.dice('fiato', p.x, p.y); } else if (p.st !== 'corre') p.fiato = min(this.L.fiato, p.fiato + dt * .6);
    const v = lento ? LENTO : p.st === 'corre' ? LENTO : 1; this.k += (v - this.k) * (1 - exp(-dt * (v < this.k ? 30 : 14))); if (p.st === 'corre') this.corri(dt);
    const w = dt * this.k; this.t += w; if (p.st !== 'traccia' && p.st !== 'corre') p.filo = min(this.lama.filo, p.filo + this.lama.torna * w); p.inv = max(0, p.inv - w); if (p.st === 'scosso' || p.st === 'scoperto') if ((p.t -= w) <= 0) p.st = 'fermo';
    if (this.attesa > 0) { this.attesa -= dt; return; } this.mondo(w); if (!this.E.length && !this.perso) { if (this.onde.length) this.entra(); else if (p.st !== 'corre') { this.vinto = true; this.dice('vinto', p.x, p.y); } } else if (this.onde.length && this.E.length <= 1) this.entra();
  }
  entra() { for (const n of this.onde.shift()) { let [k, x, y] = n; if (hypot(x - this.p.x, y - this.p.y) < 90) { const V = BORDI.filter(b => hypot(b[0] - this.p.x, b[1] - this.p.y) > 140 && libero(this.O, b[0], b[1], 15) && !this.E.some(e => hypot(e.x - b[0], e.y - b[1]) < 34)).sort((a, b) => hypot(a[0] - x, a[1] - y) - hypot(b[0] - x, b[1] - y)); if (V[0]) [x, y] = V[0]; } this.nasce([k, x, y]); } this.dice('rinforzi', 0, 0); }
  // quanto è lontana ogni casella da chi gioca, girando attorno agli ostacoli
  segui() { const C = this.campo, G = this.griglia, q = [], p = this.p; C.fill(1e6); const i0 = max(0, min(NX - 1, floor(p.x / CEL))), j0 = max(0, min(NY - 1, floor(p.y / CEL))); C[j0 * NX + i0] = 0; q.push(j0 * NX + i0); for (let h = 0; h < q.length; h++) { const c = q[h], i = c % NX, j = (c - i) / NX, v = C[c]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= NX || y >= NY) continue; const n = y * NX + x; if (G[n] || (a && b && (G[j * NX + x] || G[y * NX + i]))) continue; const u = v + (a && b ? 1.414 : 1); if (u < C[n] - .01) { C[n] = u; q.push(n); } } } }
  verso(e) { // direzione per arrivare da chi gioca
    const p = this.p; if (vista(this.O, e.x, e.y, p.x, p.y, 13)) return atan2(p.y - e.y, p.x - e.x); const i = max(0, min(NX - 1, floor(e.x / CEL))), j = max(0, min(NY - 1, floor(e.y / CEL))); let m = 1e9, bx = p.x, by = p.y; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) { const x = i + a, y = j + b; if ((!a && !b) || x < 0 || y < 0 || x >= NX || y >= NY) continue; const X = (x + .5) * CEL, Y = (y + .5) * CEL, c = this.campo[y * NX + x]; if (c < 1e5 && c + hypot(X - e.x, Y - e.y) / CEL < m && vista(this.O, e.x, e.y, X, Y, 12)) { m = c + hypot(X - e.x, Y - e.y) / CEL; bx = X; by = Y; } } return atan2(by - e.y, bx - e.x);
  }
  via(e) { // direzione per allontanarsi senza finire in un angolo
    const p = this.p; let b = null, m = -1e9; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = e.x + cos(a) * 34, y = e.y + sin(a) * 34; if (!libero(this.O, x, y, 15)) continue; const q = hypot(x - p.x, y - p.y) - hypot(x - LA / 2, y - LU / 2) * .25; if (q > m) { m = q; b = a; } } return b;
  }
  sposta(o, dx, dy, m) { const n = Math.ceil(hypot(dx, dy) / 6) || 1; for (let i = 0; i < n; i++) { o.x += dx / n; o.y += dy / n; this.fuori(o, m); } }
  fuori(o, m) { // spinge fuori dagli ostacoli e dentro la stanza
    for (const q of this.O) if (q.r) { const d = hypot(o.x - q.x, o.y - q.y), R = q.r + m; if (d < R) { const u = d || 1; o.x = q.x + (d ? o.x - q.x : 1) / u * R; o.y = q.y + (o.y - q.y) / u * R; } } else { const cx = max(q.x, min(q.x + q.w, o.x)), cy = max(q.y, min(q.y + q.h, o.y)), d = hypot(o.x - cx, o.y - cy); if (d >= m) continue; if (d > .01) { o.x = cx + (o.x - cx) / d * m; o.y = cy + (o.y - cy) / d * m; } else { const S = [o.x - q.x, q.x + q.w - o.x, o.y - q.y, q.y + q.h - o.y], i = S.indexOf(min(...S)); if (i === 0) o.x = q.x - m; else if (i === 1) o.x = q.x + q.w + m; else if (i === 2) o.y = q.y - m; else o.y = q.y + q.h + m; } }
    o.x = max(m, min(LA - m, o.x)); o.y = max(m, min(LU - m, o.y));
  }
  gira(e, a, v, dt) { const d = giro(a - e.a); e.a = giro(e.a + max(-v * dt, min(v * dt, d))); }
  mondo(dt) {
    const p = this.p, L = this.L; if ((this.tc -= dt) <= 0) { this.tc = .22; this.segui(); }
    let inCarica = 0, inTiro = 0; for (const e of this.E) if (e.st === 'carica' || e.st === 'mira') NEMICI[e.k].tiro ? inTiro++ : inCarica++; this.nc = inCarica; this.nt = inTiro;
    for (const e of this.E.slice()) { if (!this.E.includes(e)) continue; e.im = max(0, e.im - dt); e.x0 = e.x; e.y0 = e.y; if (e.st === 'entra') { if ((e.t -= dt) <= 0) { e.st = 'va'; e.ri = .3 + this.r() * .4; } } else if (e.st === 'stordito' || e.st === 'recupero') { if ((e.t -= dt) <= 0) { e.st = 'va'; e.ri = (NEMICI[e.k].ri || .9) * L.pausa * (.7 + this.r() * .6); } } else if (e.st === 'salta') { e.t -= dt; const u = 1 - max(0, e.t / e.t0), z = u * u * (3 - 2 * u); e.x = e.da[0] + (e.al[0] - e.da[0]) * z; e.y = e.da[1] + (e.al[1] - e.da[1]) * z; if (e.t <= 0) { e.st = e.st0 || 'va'; } } else (MENTE[NEMICI[e.k].mente || e.k] || MENTE.mischia)(this, e, NEMICI[e.k], dt); if (this.perso) return; }
    // ognuno al suo posto: non ci si sovrappone
    for (let i = 0; i < this.E.length; i++) { const a = this.E[i]; if (a.st === 'salta' || a.st === 'corre' || a.st === 'sparito') continue; for (let j = i + 1; j < this.E.length; j++) { const b = this.E[j]; if (b.st === 'salta' || b.st === 'corre' || b.st === 'sparito') continue; const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy) || .1, m = NEMICI[a.k].r + NEMICI[b.k].r + 3; if (d < m) { const s = (m - d) * min(.5, dt * 9), fa = a.st === 'carica' ? .2 : 1, fb = b.st === 'carica' ? .2 : 1; a.x -= dx / d * s * fa; a.y -= dy / d * s * fa; b.x += dx / d * s * fb; b.y += dy / d * s * fb; } } const d = hypot(a.x - p.x, a.y - p.y), m = NEMICI[a.k].r + RP + 2; if (d < m && p.st !== 'corre') { const s = (m - d) * min(1, dt * 12); a.x += (a.x - p.x) / (d || 1) * s; a.y += (a.y - p.y) / (d || 1) * s; } this.fuori(a, NEMICI[a.k].r - 1); }
    for (const f of this.F) { f.x += f.vx * dt; f.y += f.vy * dt; f.l += dt; if (f.x < -10 || f.y < -10 || f.x > LA + 10 || f.y > LU + 10 || dentro(this.O, f.x, f.y, 1)) { f.via = true; this.dice('conficca', f.x, f.y, atan2(f.vy, f.vx)); continue; } if (f.mia) { for (const e of this.E.slice()) if (hypot(e.x - f.x, e.y - f.y) < NEMICI[e.k].r + 5 && e.st !== 'entra' && e.st !== 'sparito' && e.st !== 'salta' && !(e.im > 0)) { f.via = true; this.taglia(e, false); break; } } else if (p.st !== 'corre' && hypot(p.x - f.x, p.y - f.y) < RP + 4) { f.via = true; this.ferisci(f.x - f.vx, f.y - f.vy); } }
    if (this.F.some(f => f.via)) this.F = this.F.filter(f => !f.via);
    for (const b of this.B) { b.t -= dt; if (b.vo > 0) b.vo -= dt; if (b.t <= 0) { b.via = true; this.s.scoppi++; this.dice('scoppio', b.x, b.y, b.r); if (hypot(p.x - b.x, p.y - b.y) < b.r + 4) this.ferisci(b.x, b.y); for (const e of this.E.slice()) if (this.E.includes(e) && e.st !== 'entra' && e.st !== 'sparito' && hypot(e.x - b.x, e.y - b.y) < b.r + 8) { if (e.scudo) { e.scudo = false; e.st = 'stordito'; e.t = .8; this.dice('rompe', e.x, e.y, e); } else if (!(e.im > 0)) this.taglia(e, false); } } } if (this.B.some(b => b.via)) this.B = this.B.filter(b => !b.via);
  }
  cammina(e, a, v, dt) { const k = 1 - exp(-dt * 7); if (a === null) v = 0; e.vx += ((v ? cos(a) * v : 0) - e.vx) * k; e.vy += ((v ? sin(a) * v : 0) - e.vy) * k; e.x += e.vx * dt; e.y += e.vy * dt; this.fuori(e, NEMICI[e.k].r - 1); }
  get suolo() { return this.p.st !== 'corre'; }
}
const POSTI = [[60, 60], [280, 60], [50, 235], [290, 235], [70, 400], [270, 400], [170, 45]];
export const BORDI = [[24, 40], [100, 22], [170, 22], [240, 22], [316, 40], [22, 130], [318, 130], [22, 220], [318, 220], [22, 310], [318, 310], [24, 420], [316, 420], [100, 448], [240, 448]];
const M_gemelli = M => { M.gem = 2.6; };
const cono = (e, p, lungo, mezzo) => { const d = hypot(p.x - e.x, p.y - e.y); return d < lungo && (d < 20 || abs(giro(atan2(p.y - e.y, p.x - e.x) - e.mira)) < mezzo); };
// una corsia davanti a chi carica: chi sta dentro prende il colpo
const corsia = (e, p, lungo, largo) => distSeg(p.x, p.y, e.x, e.y, e.x + cos(e.mira) * lungo, e.y + sin(e.mira) * lungo) < largo;
const MENTE = {
  // fante, scudo, lancia, corazza: arriva a tiro, alza l'arma (si vede dove colpirà), colpisce, riprende fiato
  mischia(M, e, N, dt) {
    const p = M.p, L = M.L, d = hypot(p.x - e.x, p.y - e.y); if (e.st === 'carica') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t <= 0) { const preso = N.lancia ? corsia(e, p, N.tiroL, 10 + RP * .5) : cono(e, p, N.tiroL, N.mezzo); M.dice('colpo', e.x, e.y, e); if (preso) M.ferisci(e.x, e.y); e.st = 'recupero'; e.t = N.rec; } return; }
    const vede = vista(M.O, e.x, e.y, p.x, p.y, 4), a = vede ? atan2(p.y - e.y, p.x - e.x) : M.verso(e); M.gira(e, a, N.gira, dt); e.ri -= dt; const tiro = N.tiroL * .78;
    if (d < tiro && vede) { M.cammina(e, null, 0, dt); if (e.ri <= 0 && M.nc < L.insieme && abs(giro(a - e.a)) < .5) { e.st = 'carica'; e.t = e.t0 = N.tc * L.avviso; e.mira = a; e.a = a; M.nc++; M.dice('alza', e.x, e.y, e); } return; }
    // chi aspetta il suo turno si allarga un poco invece di ammucchiarsi
    const v = N.v * L.v, largo = M.nc >= L.insieme && d < N.tiroL + 46; M.cammina(e, largo ? a + PI / 2 * (e.id % 2 ? 1 : -1) : M.verso(e), largo ? v * .45 : v, dt);
  },
  arciere(M, e, N, dt) {
    const p = M.p, L = M.L, d = hypot(p.x - e.x, p.y - e.y), vede = vista(M.O, e.x, e.y, p.x, p.y, 5); if (e.st === 'carica') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t > .28) { e.mira = giro(e.mira + max(-1.3 * dt, min(1.3 * dt, giro(atan2(p.y - e.y, p.x - e.x) - e.mira)))); e.a = e.mira; } if (e.t <= 0) { M.scocca(e, e.mira); e.st = 'recupero'; e.t = .5; } return; }
    e.ri -= dt; if (!vede) { M.gira(e, M.verso(e), N.gira, dt); M.cammina(e, M.verso(e), N.v * L.v, dt); return; } M.gira(e, atan2(p.y - e.y, p.x - e.x), N.gira, dt); if (d < 95) M.cammina(e, M.via(e), N.v * L.v, dt); else M.cammina(e, null, 0, dt); if (e.ri <= 0 && M.nt < L.tiri) { M.nt++; e.st = 'carica'; e.t = e.t0 = N.tc * L.avviso; e.mira = e.a = atan2(p.y - e.y, p.x - e.x); M.dice('tende', e.x, e.y, e); }
  },
  insegna(M, e, N, dt) { const p = M.p, d = hypot(p.x - e.x, p.y - e.y); M.gira(e, atan2(p.y - e.y, p.x - e.x), N.gira, dt); if (d < 130) M.cammina(e, M.via(e), N.v * M.L.v, dt); else { let c = null, m = 1e9; for (const o of M.E) if (o !== e && o.k !== 'insegna') { const q = hypot(o.x - e.x, o.y - e.y); if (q < m) { m = q; c = o; } } if (c && m > 70 && vista(M.O, e.x, e.y, c.x, c.y, 13)) M.cammina(e, atan2(c.y - e.y, c.x - e.x), N.v * M.L.v * .7, dt); else if (!c) { if (vista(M.O, e.x, e.y, p.x, p.y, 13) && d < 190) M.cammina(e, null, 0, dt); else M.cammina(e, M.verso(e), N.v * M.L.v, dt); } else M.cammina(e, null, 0, dt); } },
  bomba(M, e, N, dt) {
    const p = M.p, L = M.L, d = hypot(p.x - e.x, p.y - e.y), vede = vista(M.O, e.x, e.y, p.x, p.y, 5); if (e.st === 'carica') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t <= 0) { M.B.push({ x: e.bx, y: e.by, t: 1.05 * L.avviso, t0: 1.05 * L.avviso, r: 50, vo: .45, da: [e.x, e.y] }); M.dice('lancia', e.x, e.y, e); e.st = 'recupero'; e.t = .8; } return; }
    e.ri -= dt; M.gira(e, atan2(p.y - e.y, p.x - e.x), N.gira, dt); if (!vede || d > 190) M.cammina(e, M.verso(e), N.v * L.v, dt); else if (d < 80) M.cammina(e, M.via(e), N.v * L.v, dt); else M.cammina(e, null, 0, dt); if (vede && d < 200 && e.ri <= 0 && M.nt < L.tiri) { M.nt++; e.st = 'carica'; e.t = e.t0 = N.tc * L.avviso; e.bx = p.x; e.by = p.y; e.mira = e.a; M.dice('accende', e.x, e.y, e); }
  },
  ombra(M, e, N, dt) { // sparisce nel fumo e ricompare vicino: il fumo dice dove
    const p = M.p, L = M.L; if (e.st === 'sparito') { e.t -= dt; if (e.t <= 0) { e.st = 'va'; e.x = e.al[0]; e.y = e.al[1]; e.a = atan2(p.y - e.y, p.x - e.x); e.ri = .12; e.sal = 2.6 * L.pausa; M.dice('appare', e.x, e.y, e); } return; }
    if (e.st === 'va') { e.sal = (e.sal ?? .8 + M.r()) - dt; if (e.sal <= 0 && hypot(p.x - e.x, p.y - e.y) > 60) { let b = null; for (let i = 0; i < 14 && !b; i++) { const a = M.r() * TAU, x = p.x + cos(a) * 50, y = p.y + sin(a) * 50; if (libero(M.O, x, y, 14) && vista(M.O, x, y, p.x, p.y, 6) && !M.E.some(o => o !== e && hypot(o.x - x, o.y - y) < 30)) b = [x, y]; } if (b) { M.dice('sparisce', e.x, e.y, e); e.st = 'sparito'; e.t = e.t0 = .75 * L.avviso; e.al = b; return; } e.sal = .4; } } MENTE.mischia(M, e, N, dt);
  },
  // ---------- comandanti
  gonzo(M, e, N, dt) {
    const p = M.p, L = M.L, d = hypot(p.x - e.x, p.y - e.y), a = atan2(p.y - e.y, p.x - e.x); if (e.st === 'mira') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t > .35) { e.mira = giro(e.mira + max(-1.5 * dt, min(1.5 * dt, giro(a - e.mira)))); e.a = e.mira; } if (e.t <= 0) { e.st = 'carica'; e.t = 1.3; M.dice('ruggito', e.x, e.y, e); } return; }
    if (e.st === 'carica') { const v = 400, s = v * dt, x = e.x + cos(e.mira) * s, y = e.y + sin(e.mira) * s; e.t -= dt; if (!libero(M.O, x, y, N.r - 2)) { e.st = 'stordito'; e.t = 1.75 * L.avviso; M.dice('schianto', x, y, e); return; } e.x = x; e.y = y; if (hypot(p.x - x, p.y - y) < N.r + RP + 2) M.ferisci(x, y); if (e.t <= 0) { e.st = 'recupero'; e.t = .6; } return; }
    if (e.st === 'alza') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t <= 0) { M.dice('colpo', e.x, e.y, e); if (cono(e, p, 74, 1)) M.ferisci(e.x, e.y); e.st = 'recupero'; e.t = .75; } return; }
    M.gira(e, a, 2.1, dt); e.ri -= dt; if (e.ri <= 0) { if (d < 66) { e.st = 'alza'; e.t = e.t0 = .95 * L.avviso; e.mira = e.a = a; e.ri = .8; M.dice('alza', e.x, e.y, e); } else { e.st = 'mira'; e.t = e.t0 = 1.15 * L.avviso; e.mira = a; e.ri = .9; M.dice('alza', e.x, e.y, e); } return; } if (d > 60) M.cammina(e, M.verso(e), 46 * L.v, dt); else M.cammina(e, null, 0, dt);
  },
  sayo(M, e, N, dt) {
    const p = M.p, L = M.L, a = atan2(p.y - e.y, p.x - e.x); e.ri -= dt; if (e.st === 'carica') { e.t -= dt; if (e.t > .3) { e.mira = giro(e.mira + max(-1.6 * dt, min(1.6 * dt, giro(a - e.mira)))); e.a = e.mira; } if (e.t <= 0) { const n = e.tagli <= e.max / 2 ? 5 : 3; for (let i = 0; i < n; i++) M.scocca(e, e.mira + (i - (n - 1) / 2) * .23); e.colpi = (e.colpi || 0) + 1; if (e.colpi % 2 === 0) { M.saltaVia(e); } else { e.st = 'recupero'; e.t = .55; } } return; }
    M.gira(e, a, 5, dt); if (!vista(M.O, e.x, e.y, p.x, p.y, 5) && e.ri <= 0) { M.saltaVia(e); e.ri = 1.1; return; } if (e.ri <= 0) { e.st = 'carica'; e.n = e.tagli <= e.max / 2 ? 5 : 3; e.t = e.t0 = 1.15 * L.avviso; e.mira = e.a = a; M.dice('tende', e.x, e.y, e); } M.cammina(e, null, 0, dt);
  },
  joken(M, e, N, dt) {
    const p = M.p, L = M.L, a = atan2(p.y - e.y, p.x - e.x), d = hypot(p.x - e.x, p.y - e.y); M.gira(e, a, 3, dt); if (e.st === 'alza') { M.cammina(e, null, 0, dt); e.t -= dt; e.varco = giro(e.varco + e.gv * dt * .4); if (e.t <= 0) { M.dice('mulinello', e.x, e.y, e); if (d < 92) M.ferisci(e.x, e.y); e.st = 'recupero'; e.t = 1.05 * L.avviso; } return; }
    e.varco = giro(e.varco + e.gv * dt * .95 * L.v); e.ri -= dt; if (e.ri <= 0 && d < 100) { e.st = 'alza'; e.t = e.t0 = 1.15 * L.avviso; e.ri = 1.4; M.dice('alza', e.x, e.y, e); return; } if (d > 58) M.cammina(e, M.verso(e), (e.ri <= 0 ? 74 : 44) * L.v, dt); else M.cammina(e, null, 0, dt);
  },
  gemello(M, e, N, dt) { // si danno il cambio: una para tutto e attacca, l'altra è scoperta
    const p = M.p, L = M.L, a = atan2(p.y - e.y, p.x - e.x), d = hypot(p.x - e.x, p.y - e.y); if (e.k === 'shino' && !e.sola) { M.gem -= dt; if (M.gem <= 0) { M.gem = 2.9 * L.avviso; for (const o of M.E) if (o.k === 'shino' || o.k === 'ren') o.guardia = !o.guardia; M.dice('cambio', e.x, e.y); } }
    if (e.st === 'mira') { M.cammina(e, null, 0, dt); e.t -= dt; if (e.t <= 0) { e.st = 'carica'; e.t = 150 / 460; M.dice('colpo', e.x, e.y, e); } return; } if (e.st === 'carica') { const x = e.x + cos(e.mira) * 460 * dt, y = e.y + sin(e.mira) * 460 * dt; e.t -= dt; if (libero(M.O, x, y, N.r - 2)) { e.x = x; e.y = y; } else e.t = 0; if (hypot(p.x - e.x, p.y - e.y) < N.r + RP) M.ferisci(e.x, e.y); if (e.t <= 0) { e.st = 'recupero'; e.t = .7; } return; }
    M.gira(e, a, 5, dt); e.ri -= dt; const via = !e.guardia && !e.sola; if ((e.guardia || e.sola) && e.ri <= 0 && d < 150 && vista(M.O, e.x, e.y, p.x, p.y, 10)) { e.st = 'mira'; e.t = e.t0 = .95 * L.avviso * (e.sola ? .92 : 1); e.mira = e.a = a; M.dice('alza', e.x, e.y, e); return; } if (via) M.cammina(e, d < 170 ? M.via(e) : null, 62 * L.v, dt); else if (d > 95) M.cammina(e, M.verso(e), 70 * L.v, dt); else M.cammina(e, null, 0, dt);
  },
  iwakage(M, e, N, dt) { // fa la tua stessa mossa: traccia un filo rosso e lo percorre. Tagliare il suo filo lo sbilancia
    const p = M.p, L = M.L, a = atan2(p.y - e.y, p.x - e.x), d = hypot(p.x - e.x, p.y - e.y); if (e.st === 'traccia') { M.cammina(e, null, 0, dt); e.t -= dt; e.fatto = (1 - max(0, e.t - .22) / (e.t0 - .22)) * e.lun; if (e.t <= 0) { e.st = 'corre'; e.s = 0; e.i = 1; M.dice('lampo', e.x, e.y, e); } return; }
    if (e.st === 'corre') { let s = 950 * dt; while (s > 0 && e.i < e.filo.length) { const [x, y] = e.filo[e.i], q = hypot(x - e.x, y - e.y), m = min(q, s, 8); if (q <= m + .01) { e.x = x; e.y = y; e.i++; } else { e.a = atan2(y - e.y, x - e.x); e.x += (x - e.x) / q * m; e.y += (y - e.y) / q * m; } s -= max(m, .5); if (hypot(p.x - e.x, p.y - e.y) < N.r + RP) M.ferisci(e.x, e.y); } if (e.i >= e.filo.length) { e.filo = null; const due = e.tagli <= e.max / 2 && !e.bis; if (due) { e.bis = 1; e.st = 'va'; e.ri = .05; } else { e.bis = 0; e.st = 'recupero'; e.t = 1.15 * L.avviso; M.dice('fermata', e.x, e.y, e); } } return; }
    M.gira(e, a, 2.6, dt); e.ri -= dt; if (e.ri <= 0) { e.filo = M.filoRosso(e); if (e.filo) { e.lun = e.filo.at(-1)[2]; e.fatto = 0; e.st = 'traccia'; e.t = e.t0 = 1.35 * L.avviso * (e.bis ? .85 : 1); M.dice('rosso', e.x, e.y, e); } e.ri = .8; return; } if (d > 90) M.cammina(e, M.verso(e), 48 * L.v, dt); else M.cammina(e, null, 0, dt);
  },
};
MENTE.shino = MENTE.ren = MENTE.gemello;
Mondo.prototype.scocca = function (e, a) { this.F.push({ x: e.x + cos(a) * 18, y: e.y + sin(a) * 18, vx: cos(a) * FRECCIA * this.L.freccia, vy: sin(a) * FRECCIA * this.L.freccia, di: e.id, l: 0 }); this.dice('scocca', e.x, e.y, e); };
// il filo del signore: una curva che passa da chi gioca e va oltre, senza toccare gli ostacoli
Mondo.prototype.filoRosso = function (e) {
  const p = this.p; for (let k = 0; k < 14; k++) { const a = atan2(p.y - e.y, p.x - e.x), d = hypot(p.x - e.x, p.y - e.y), lato = (this.r() < .5 ? 1 : -1) * (k < 9 ? .3 + this.r() * .5 : 0), mx = e.x + cos(a + lato) * d * .55, my = e.y + sin(a + lato) * d * .55, olt = 70 + this.r() * 60, fx = p.x + cos(a - lato * .9) * olt, fy = p.y + sin(a - lato * .9) * olt, W = [[e.x, e.y], [mx, my], [p.x, p.y], [fx, fy]], P = []; let ok = true, L = 0;
    for (let i = 0; i < 3 && ok; i++) { const A = W[max(0, i - 1)], B = W[i], C = W[i + 1], D = W[min(3, i + 2)]; for (let j = i ? 1 : 0; j <= 12; j++) { const t = j / 12, f = (a, b, c, d) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); let x = f(A[0], B[0], C[0], D[0]), y = f(A[1], B[1], C[1], D[1]); x = max(16, min(LA - 16, x)); y = max(16, min(LU - 16, y)); if (dentro(this.O, x, y, 13)) { if (i === 2) { i = 9; break; } ok = false; break; } const u = P.at(-1); if (u) L += hypot(x - u[0], y - u[1]); P.push([x, y, L]); } }
    if (ok && P.length > 6) return P; }
  // niente passaggio libero: gira attorno seguendo il campo
  const P = [[e.x, e.y, 0]], q = { x: e.x, y: e.y }; let L = 0; for (let i = 0; i < 60 && hypot(q.x - p.x, q.y - p.y) > 12; i++) { const a = this.verso(q); q.x += cos(a) * 12; q.y += sin(a) * 12; this.fuori(q, 13); const u = P.at(-1); L += hypot(q.x - u[0], q.y - u[1]); P.push([q.x, q.y, L]); } return P.length > 3 ? P : null;
};
