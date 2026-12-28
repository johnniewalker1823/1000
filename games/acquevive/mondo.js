// Le regole, senza disegno: muoversi, respirare, mordere, evolvere, usare l'abilità, le perle. Un passo dura 1/60 di secondo.
import { rng, clamp } from '../../js/util.js';
import { Mappa, CIELO, AB } from './mappa.js';
import { ANIMALI, SOGLIE, SOGLIE_PERLE, CAMPO, BARRE, GRADI, PARTENZE, PARTENZE_PERLE, PERLE_SI } from './dati.js';
import { ABI } from './abilita.js';
import { Testa } from './testa.js';
import { CARATTERI } from './personaggi.js';
const { sin, cos, min, max, abs, hypot, floor, atan2, PI, sqrt, sign } = Math, TAU = PI * 2;
export const DURATA = 480, QUANTI = 12, PARTE = .15, SCATTO = 1.1, RESTA = .45; // RESTA: quanta esperienza si tiene quando si viene presi
export const meta = n => 150 + 250 * n + 90 * n * n; // senza fine: a quanta esperienza arrivano altri, più svegli
const LATO = 60, giro = (a, b, k) => { let d = ((b - a) % TAU + TAU * 1.5) % TAU - PI; return a + clamp(d, -k, k); };
export const campo = g => sqrt(CAMPO[g]) / 2;
export class Mondo {
  constructor(o) {
    this.modo = o.modo; this.lv = o.lv; this.seme = o.seme; this.r = rng(o.seme * 7 + 3); this.perle = o.modo === 'perle'; this.K = new Mappa(this.perle ? 'perle' : 'classica', o.seme); this.w = this.K.w; this.h = this.K.h; this.soglie = this.perle ? SOGLIE_PERLE : SOGLIE; this.una = o.modo === 'sempre';
    this.t = 0; this.tic = 0; this.ev = []; this.fine = null; this.onda = 0; this.nid = 0; this.P = []; this.carne = []; this.nubi = []; this.finti = []; this.aiuti = []; this.storia = []; this.cibo(); this.pesci(); if (this.perle) this.posaPerle();
    const n = o.quanti ?? (this.perle ? 10 : this.una ? 8 : QUANTI), ord = this.r.shuffle(CARATTERI.map((_, i) => i)); for (let i = 0; i < n; i++) this.nuovo(i ? ord[(i - 1) % ord.length] : -1, this.perle ? 1 + i % 2 : i + 1); for (const p of this.P) this.nasce(p, p.k < 0 && !this.perle ? o.parte || PARTENZE[0] : null);
  }
  get io() { return this.P[0]; }
  nuovo(k, t) { const p = { id: this.nid++, k, t, xp: this.soglie[this.perle ? 3 : 1], max: 0, morti: 0, prese: 0, danni: 0, perle: 0, vivo: false, x: 0, y: 0, vx: 0, vy: 0, a: 0, dx: 0, dy: 0, storico: [], conti: {} }; if (k >= 0) p.testa = new Testa(p, CARATTERI[k], this.livelloDi(p), this.seme + p.id * 97); this.P.push(p); return p; }
  livelloDi(p) { return this.una ? clamp(this.lv * .7 + this.onda * .15, 0, 2.6) : this.perle ? p.t === 1 ? max(0, this.lv - .5) : max(.3, this.lv) : this.lv; } // a squadre i compagni sono un po' meno svegli: decide chi gioca
  amici(a, b) { return a === b || this.perle && a.t === b.t; }
  // ---------- nascere, evolvere, essere presi
  gradoDi(xp) { let g = 1; while (g < GRADI && xp >= this.soglie[g + 1]) g++; return g; }
  adatti(g) { return Object.values(ANIMALI).filter(a => a.g === g && (!this.perle || PERLE_SI.has(a.id))).map(a => a.id); }
  dove(id, t) { // un punto adatto all'animale, lontano da chi è più grande
    const A = ANIMALI[id], K = this.K; let b = null, bv = -1e9; for (let i = 0; i < 40; i++) { const x = this.perle ? (t === 1 ? 130 + this.r() * 330 : this.w - 130 - this.r() * 330) : 40 + this.r() * (this.w - 80), y = this.perle && A.su ? AB + 40 + this.r() * (this.h - AB - 80) : A.res === 'aria' || !A.su ? 10 + this.r() * 300 : AB + this.r() * (this.h - AB - 40), X = this.perle && A.su ? this.w / 2 + (t === 1 ? -1 : 1) * (120 + this.r() * 150) : x; if (K.D(X, y) < A.r + 7) continue; const n = this.disagio(A, X, y); let v = this.r() * 60 - n * 900 + (K.luogo(X, y) === A.casa ? 260 : 0) + (A.moto === 'cammina' ? max(0, 160 - (K.suolo(X, y) - y)) : 0); for (const p of this.P) if (p.vivo && !(t && p.t === t && this.perle)) v -= max(0, 340 - hypot(p.x - X, p.y - y)) * (p.g > A.g ? 2 : .7); if (v > bv) { bv = v; b = [X, y]; } } return b || K.vicino(this.w / 2, 100, A.r + 6); }
  nasce(p, id) {
    const g = this.gradoDi(p.xp), L = this.perle && g === 3 ? PARTENZE_PERLE : g === 1 ? PARTENZE : this.adatti(g); id ||= p.testa?.scegli?.(L) || this.r.pick(L); const [x, y] = this.dove(id, p.t); Object.assign(p, { vivo: true, x, y, vx: 0, vy: 0, nato: this.t, storico: [], ultimo: null, fuga: 0 }); this.veste(p, id); p.a = x < this.w / 2 ? 0 : PI; p.prot = 2.5; p.max = max(p.max, p.xp); this.ev.push({ t: 'nasce', p }); p.testa?.nata(this); p.forma = [];
    this.controlla(p);
  }
  veste(p, id) { const A = ANIMALI[id], q = p.hp && p.hpm ? p.hp / p.hpm : 1; p.A = A; p.g = A.g; p.r = A.r; p.l = A.l; p.hpm = A.hp; p.hp = A.hp * (p.vivo && p.nato !== this.t ? min(1, q + .35) : 1); p.barre = BARRE[A.g]; p.amb = { o: 1, p: 1, t: 1, s: 1 }; p.st = null; p.sc = null; p.presa = null; p.tenuto = null; p.carica = 0; p.scelte = null; p.scelteT = 0; p.stordito = 0; p.lento = 0; p.veleno = 0; p.mor = 0; p.colpito = 9; p.fermo = 0; p.nasc = false; p.bersaglio = null; p.forte = 0; }
  controlla(p) { if (p.g < GRADI && p.xp >= this.soglie[p.g + 1] && !p.scelte) { const L = p.A.va.filter(id => !this.perle || PERLE_SI.has(id)); p.scelte = (L.length ? L : this.adatti(p.g + 1)).slice(0, 3); p.scelteT = 0; this.ev.push({ t: 'pronto', p }); } }
  evolvi(p, id) { if (!p.vivo || !p.scelte?.includes(id) || p.tenuto) return false; const da = p.A; if (p.presa) this.lascia(p); this.veste(p, id); const q = this.K.libero(p.x, p.y, min(p.r + 3, 26)); p.x = q[0]; p.y = q[1]; p.cambio = .5; p.prot = max(p.prot, 1.2); this.ev.push({ t: 'evolve', p, da, x: p.x, y: p.y }); p.testa?.cambiata?.(this); this.controlla(p); return true; }
  prendi(p, v) { p.xp += v; p.max = max(p.max, p.xp); this.controlla(p); }
  lascia(p) { const o = p.presa?.o; if (o) o.tenuto = null; p.presa = null; }
  muore(p, da, come) {
    p.vivo = false; p.morti++; p.piu = max(p.piu || 0, this.t - p.nato); if (p.tenuto) this.lascia(p.tenuto); if (p.presa) this.lascia(p); p.nasc = false; this.cadePerla(p); const v = p.xp * .5 + 6 + p.g * 4, n = min(12, 3 + p.g); for (let i = 0; i < n; i++) { const a = this.r() * TAU, s = 20 + this.r() * 50; this.carne.push({ x: p.x + cos(a) * p.r, y: p.y + sin(a) * p.r * .6, vx: cos(a) * s, vy: sin(a) * s, v: v / n, t: 22, k: floor(this.r() * 3), g: p.g }); }
    if (da && da !== p) { da.prese++; this.prendi(da, 4 + p.g * 3); da.testa?.festa(); } p.da = da || null; this.ev.push({ t: 'muore', p, da, come, x: p.x, y: p.y, A: p.A }); if (p === this.io && this.una) { this.fine = { perso: 1 }; p.tolta = 1; return; } p.xp = max(this.soglie[this.perle ? 3 : 1], p.xp * RESTA); p.attesa = p === this.io ? 6 : 3 + this.r() * 3; p.rinasce = this.t + p.attesa; const g = this.gradoDi(p.xp); p.rinascite = this.r.shuffle((this.perle && g === 3 ? PARTENZE_PERLE : g === 1 ? PARTENZE : this.adatti(g)).slice()).slice(0, 3);
  }
  // ---------- farsi male
  male(o, d, da, come, x, y) {
    if (!o.vivo || o.prot > 0 && da) return 0; const s = o.st; if (s?.para) d *= 1 - s.para; if (da) { if (o.anemone && o.A.id === 'pagliaccio') d *= .4; if (s?.riflette && come === 'morso') { this.male(da, d * s.riflette, null, 'spine', da.x, da.y); if (s.veleno && da.vivo) da.veleno = max(da.veleno, s.veleno); if (!da.vivo) this.accredita(da, o); } o.ultimo = da; o.ultimoT = this.t; da.danni += min(d, o.hp); }
    o.hp -= d; o.colpito = 0; if (d > .8 && come !== 'nube') this.ev.push({ t: 'male', p: o, da, d, come, x: x ?? o.x, y: y ?? o.y }); if (o.hp <= 0) { const chi = da || (o.ultimo && this.t - o.ultimoT < 7 ? o.ultimo : null); this.muore(o, chi, come); } return d;
  }
  accredita(p, chi) { if (p.da) return; p.da = chi; chi.prese++; this.prendi(chi, 4 + p.g * 3); }
  // ---------- comandi: gli stessi per chi gioca e per gli altri. dx, dy la direzione voluta; scatta(quanto caricato); usa()
  scatta(p, k = 0) { if (!p.vivo || p.barre < 1 || p.stordito > 0 || p.sc || p.st?.fermo) return false; if (p.tenuto) { p.barre--; p.tenuto.presa.t -= .7 + k * .5; this.ev.push({ t: 'scatto', p, k: 0 }); return true; } p.barre--; const a = p.dx || p.dy ? atan2(p.dy, p.dx) : p.a, A = p.A; this.corsa(p, a, { v: A.v * (2.3 + k * 1.1), t: .24 + k * .2, mul: 1.25 + k * .75, urto: k }); if (p.st?.k === 'sabbia' || p.st?.k === 'aggrappa') p.st = null; this.ev.push({ t: 'scatto', p, k }); return true; }
  corsa(p, a, o) { if (p.A.moto === 'cammina' && p.y > 0 && p.suolo && sin(a) > -.2) a = cos(a) < 0 ? PI + .25 : -.25; p.sc = { a, m: o.t, visti: [], ...o }; p.a = a; p.fermo = 0; }
  puoUsare(p) { return p.vivo && p.barre >= 1 && !p.stordito && !p.tenuto && !p.st && !p.presa && !p.sc && !(this.portata(p)) && ABI[p.A.ab].puo?.(this, p) !== false; }
  usa(p) { if (!this.puoUsare(p)) return false; const k = p.A.ab, era = p.fermo > .7 || p.nasc; p.barre--; p.carica = 0; p.conti[k] = (p.conti[k] || 0) + 1; this.ev.push({ t: 'usa', p, k, x: p.x, y: p.y }); ABI[k].fa(this, p, era); return true; }
  // ---------- chi c'è attorno
  bocca(p) { const l = p.l * .44; return p.A.moto === 'cammina' || p.A.moto === 'ritto' ? [p.x + cos(p.a) * p.r, p.y + sin(p.a) * p.r * .5] : [p.x + cos(p.a) * l, p.y + sin(p.a) * l]; }
  cerchi(p) { const f = p.forma, L = p.A.moto === 'cammina' || p.A.moto === 'ritto' ? 0 : p.l * .3, c = cos(p.a) * L, s = sin(p.a) * L, r = p.r * (p.st?.gonfio ? 1.75 : 1); f[0] = p.x + c; f[1] = p.y + s; f[2] = r * .85; f[3] = p.x; f[4] = p.y; f[5] = r; f[6] = p.x - c; f[7] = p.y - s; f[8] = r * .6; return f; }
  dist(p, x, y) { const f = this.cerchi(p); return min(hypot(f[0] - x, f[1] - y) - f[2], hypot(f[3] - x, f[4] - y) - f[5], hypot(f[6] - x, f[7] - y) - f[8]); }
  *nemici(p, x, y, d) { for (const o of this.P) if (o.vivo && o !== p && !this.amici(o, p) && abs(o.x - x) < d + o.l && abs(o.y - y) < d + o.l && this.dist(o, x, y) < d) yield o; }
  // l'altro si vede? Stessa regola per chi gioca, per gli altri e per il disegno
  vede(p, o, V = campo(p.g)) { const x = abs(o.x - p.x), y = abs(o.y - p.y); if (x > V + o.l * .4 || y > V + o.l * .4) return false; return this.palese(p, o, hypot(x, y)); }
  palese(p, o, d = hypot(o.x - p.x, o.y - p.y)) { if (this.perle && o.t === p.t) return true; const q = p.st?.k === 'fiuto'; if (o.nasc && !q && d > (o.st?.k ? 26 : 44) + p.r) return false; if (this.luce(p, o, d) === 0 && !q) return false; for (const n of this.nubi) if (n.da !== p && !q && (hypot(p.x - n.x, p.y - n.y) < n.r * .8 || hypot(o.x - n.x, o.y - n.y) < n.r) && d > 30 + p.r) return false; return true; }
  luce(p, o, d) { if (o.y < AB + 20 || o.st?.k === 'esca' || p.A.id === 'capodoglio') return 1; return d < Mondo.buio(p) + o.r ? 1 : 0; }
  static buio(p) { return p.A.buio ? 260 + p.r * 4 : 120 + p.r * 3; }
  disagio(A, x, y) { const z = this.K.zona(x, y); return (A.fo && z.fondo ? 1 : 0) + (A.su && z.alto ? 1 : 0) + (A.fr && z.freddo ? 1 : 0) + (A.ca && z.caldo ? 1 : 0) + (A.dol && z.dolce ? 1 : 0) + (A.sal && z.salata ? 1 : 0); }
  // ---------- un passo
  passo(dt) {
    if (this.fine) return; this.t += dt; this.tic++; const P = this.P;
    if (this.tic % 3 === 0) for (const p of P) if (p.vivo) { const s = p.storico; s.push(p.x, p.y, p.vx, p.vy, p.hp / p.hpm, p.nasc ? 1 : 0); if (s.length > 150) s.splice(0, 6); }
    for (const p of P) { if (!p.vivo) { if (!this.una && this.t >= p.rinasce) this.nasce(p, p.scelta || null), p.scelta = null; else if (this.una && p !== this.io && this.t >= p.rinasce) this.nasce(p); continue; } p.testa?.pensa(this, dt); }
    for (const p of P) if (p.vivo) this.stato(p, dt); for (const p of P) if (p.vivo) this.muovi(p, dt); for (const p of P) if (p.vivo) this.ambiente(p, dt); for (const p of P) if (p.vivo) this.mangia(p, dt); this.scontri(dt); this.nuota(dt);
    for (const n of this.nubi) { n.t -= dt; n.r += (n.R - n.r) * min(1, dt * 3); } if (this.nubi.length) this.nubi = this.nubi.filter(n => n.t > 0); for (const f of this.finti) { f.t -= dt; f.y += 5 * dt; } if (this.finti.length) this.finti = this.finti.filter(f => f.t > 0); if (this.aiuti.length) this.muoviAiuti(dt);
    for (const c of this.carne) { c.t -= dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= .96; c.vy = c.y < 0 ? c.vy + 300 * dt : c.vy * .95 + 14 * dt * .6; const d = this.K.D(c.x, c.y); if (d < 5) { const [a, b] = this.K.G(c.x, c.y); c.x += a * (5 - d); c.y += b * (5 - d); c.vx *= .8; if (b * c.vy < 0) c.vy = 0; } } if (this.tic % 20 === 0) this.carne = this.carne.filter(c => c.t > 0);
    this.ricresce(dt); if (this.perle) this.giocaPerle(dt); if (this.una && this.io.xp >= meta(this.onda)) { this.onda++; for (const p of P) p.testa?.livello(this.livelloDi(p)); if (P.length < 18) { const p = this.nuovo(this.r.int(0, CARATTERI.length - 1), this.nid + 1); while (P.some(q => q !== p && q.k === p.k) && P.length <= CARATTERI.length) { p.k = (p.k + 1) % CARATTERI.length; p.testa.c = CARATTERI[p.k]; } p.xp = this.soglie[min(6, 2 + this.onda)]; this.nasce(p); } this.ev.push({ t: 'onda', n: this.onda }); }
    if (!this.una && !this.fine && this.t >= DURATA) this.fine = { tempo: 1 };
  }
  stato(p, dt) {
    p.eta = this.t - p.nato; for (const k of ['stordito', 'lento', 'prot', 'mor', 'cambio']) if (p[k] > 0) p[k] = max(0, p[k] - dt); p.colpito += dt; if (p.veleno > 0) { p.veleno -= dt; p.hp -= p.hpm * .022 * dt; if (p.hp <= 0) return this.male(p, 1, null, 'veleno'); } if (p.colpito > 5 && p.hp < p.hpm) p.hp = min(p.hpm, p.hp + p.hpm * .035 * dt); const B = BARRE[p.g]; if (p.barre < B) p.barre = min(B, p.barre + dt / 6.5); if (p.scelte) p.scelteT += dt;
    if (p.st) { const s = p.st; s.t -= dt; ABI[s.k].passo?.(this, p, s, dt); if (p.st === s && s.t <= 0) { p.st = null; ABI[s.k].fine?.(this, p, s); } }
    // nascosto: chi sta in mezzo alle piante e non è troppo grande, o chi usa l'abilità adatta
    let v = null; for (const q of this.K.piante) if (abs(p.x - q.x) < q.w && p.y > q.y - q.h && p.y < q.y + 6 && p.r < q.w * .42) { v = q; break; } p.pianta = v; let an = null; for (const q of this.K.anemoni) if (hypot(p.x - q.x, p.y - q.y + 12) < 22 + p.r) { an = q; break; } p.anemone = an; if (an && p.A.id !== 'pagliaccio' && p.st?.k !== 'corazza') { p.lento = max(p.lento, .1); if (this.tic % 30 === 0) this.male(p, p.hpm * .02, null, 'anemone'); } else if (an) p.hp = min(p.hpm, p.hp + p.hpm * .04 * dt);
    p.nasc = p.colpito > .8 && (!p.sc || p.st?.k === 'muta') && !p.presa && !!(v && !this.portata(p) || an && p.A.id === 'pagliaccio' || p.st?.nasconde); 
  }
  muovi(p, dt) {
    const A = p.A, K = this.K, s = p.st; if (p.tenuto) { const h = p.tenuto, [x, y] = this.bocca(h); p.x += (x + cos(h.a) * p.r * .4 - p.x) * min(1, dt * 14); p.y += (y + sin(h.a) * p.r * .4 - p.y) * min(1, dt * 14); p.vx = h.vx; p.vy = h.vy; if (K.D(p.x, p.y) < p.r * .5) { const [a, b] = K.G(p.x, p.y); p.x += a * 2; p.y += b * 2; } return; }
    if (p.presa) { const c = p.presa; c.t -= dt; const o = c.o; if (!o.vivo) this.lascia(p); else { this.male(o, c.dps * dt, p, 'nube'); if (this.tic % 18 === 0 && o.vivo) this.ev.push({ t: 'male', p: o, da: p, d: c.dps * .3, come: 'presa', x: o.x, y: o.y }); if (c.t <= 0 && p.presa === c) { this.lascia(p); if (o.vivo && c.lancio) { const a = c.su ? -PI / 2 + (cos(p.a) >= 0 ? .5 : -.5) : p.a; o.vx = cos(a) * c.lancio; o.vy = sin(a) * c.lancio; o.stordito = max(o.stordito, c.stordisce || .8); this.male(o, c.botta || 0, p, 'lancio'); this.ev.push({ t: 'lancio', p, o, x: o.x, y: o.y }); } } } }
    let V = A.v * (p.lento > 0 ? .55 : 1) * (s?.vel ?? 1) * (this.portata(p) ? .82 : 1) * (p.carica > 0 ? .62 : 1) * (p.presa ? (A.vola ? .85 : .6) : 1), dx = p.dx, dy = p.dy; if (p.stordito > 0) dx = dy = 0; const vuole = dx || dy, sotto = p.y > 0, f = K.D(p.x, p.y), terra = p.terraV;
    if (p.sc) { const c = p.sc; c.t -= dt; if (vuole) c.a = giro(c.a, atan2(dy, dx), dt * (c.gira ?? 1.6)); if (sotto || A.vola || c.aria) { const v = c.v * (.55 + .45 * clamp(c.t / c.m, 0, 1)); p.vx = cos(c.a) * v; p.vy = sin(c.a) * v; } p.a = giro(p.a, c.a, dt * 12); if (c.t <= 0) { p.sc = null; c.fine?.(p); } }
    else if (sotto && !(A.moto === 'cammina')) {
      if (vuole) p.a = giro(p.a, atan2(dy, dx), dt * A.gi * (p.lento > 0 ? .7 : 1)); let k = 1; if (A.moto === 'getto' && vuole) { p.fase = ((p.fase || 0) + dt * (A.g > 5 ? .9 : 1.25)) % 1; k = p.fase < .35 ? 1.42 : .82; } const al = p.stordito > 0 ? 1.4 : A.moto === 'getto' ? 4 : 3.4, tx = vuole ? cos(p.a) * V * k : 0, ty = vuole ? sin(p.a) * V * k : A.vola ? -26 : 0; p.vx += (tx - p.vx) * min(1, dt * al); p.vy += (ty - p.vy) * min(1, dt * al);
    } else if (sotto) { // chi cammina sul fondo: pesa, corre di lato, salta e sale a fatica
      if (abs(dx) > .2) p.a = giro(p.a, dx < 0 ? PI : 0, dt * 14); const al = min(1, dt * (terra ? 9 : 3)); p.vx += (dx * V * (terra ? 1 : .86) - p.vx) * al; if (A.nuota) p.vy += (dy * V * .92 + (vuole ? 0 : 10) - p.vy) * min(1, dt * 3.4); else if (dy < -.35) { if (terra) p.vy = -V * 1.15; p.vy += (-V * .62 - p.vy) * min(1, dt * 2.4); } else p.vy += (dy > .3 ? 130 : 80) * dt;
    } else if (A.vola) { if (vuole) { p.a = giro(p.a, atan2(dy, dx), dt * A.gi); p.vx += (cos(p.a) * V * 1.25 - p.vx) * min(1, dt * 3); p.vy += (sin(p.a) * V * 1.25 - p.vy) * min(1, dt * 3); } else { p.vx *= 1 - dt * .8; p.vy += ((terra ? 0 : 16) - p.vy) * min(1, dt * 2); } }
    else { p.vy += 330 * dt; const t = A.terra || .2; if (terra) { p.vx += (dx * V * t - p.vx) * min(1, dt * 8); if (dy < -.5 && !p.stordito) p.vy = -95 * (A.terra ? 1 : .8); } else p.vx += dx * 60 * dt; const m = abs(p.vx) + abs(p.vy) > 20; if (terra) p.a = giro(p.a, p.vx < 0 ? PI : 0, dt * 8); else if (m) p.a = giro(p.a, atan2(p.vy, p.vx), dt * 5); }
    if (sotto && this.K.correnti) for (const c of K.correnti) if (p.x > c.x0 && p.x < c.x1 && p.y > c.y0 && p.y < c.y1) p.x += c.v * dt * (A.moto === 'cammina' && terra ? .2 : 1);
    const era = p.y; p.x += p.vx * dt; p.y += p.vy * dt; if (era > 0 && p.y <= 0 && !A.vola && !p.sc?.aria) { p.vy = max(p.vy, -175 - p.l * .35); p.sc = null; } if (era > 0 !== p.y > 0 && abs(p.vy) > 40) this.ev.push({ t: 'tuffo', p, x: p.x, y: 0, v: abs(p.vy) });
    // la roccia: tre cerchi lungo il corpo
    p.terraV = false; const cu = p.A.moto === 'cammina' || p.A.moto === 'ritto' ? 1 : 3, F = this.cerchi(p); for (let i = 0; i < cu; i++) { const j = cu === 1 ? 3 : i * 3, r = min(F[j + 2], p.r) * .92, X = F[j], Y = F[j + 1], d = K.D(X, Y); if (d < r) { const [a, b] = K.G(X, Y), q = r - d; p.x += a * q; p.y += b * q; F[0] += a * q; F[3] += a * q; F[6] += a * q; F[1] += b * q; F[4] += b * q; F[7] += b * q; const n = p.vx * a + p.vy * b; if (n < 0) { p.vx -= a * n; p.vy -= b * n; if (p.sc && n < -90 && p.sc.t < p.sc.m * .7) p.sc.t = 0; } if (b < -.5) p.terraV = true; if (p.st?.sbatte) p.st.sbatte = 1; } }
    p.suolo = p.terraV; p.x = clamp(p.x, p.r + 4, this.w - p.r - 4); if (p.y < CIELO + 30) { p.y = CIELO + 30; p.vy = max(0, p.vy); } p.y = min(p.y, this.h - p.r - 4); const lento = hypot(p.vx, p.vy) < 14; p.fermo = lento && !vuole ? p.fermo + dt : lento ? p.fermo : 0;
  }
  // ossigeno, pressione, temperatura, sale. Quello che manca si ricarica in fretta appena si torna nel posto giusto
  ambiente(p, dt) {
    const A = p.A, z = this.K.zona(p.x, p.y), aria = p.y < (A.res === 'aria' ? p.r * .5 + 2 : 0), m = p.amb, v = (k, si, sec, su = 2.6) => { m[k] = clamp(m[k] + (si ? -dt / sec : dt / su), 0, 1); }; if (this.K.D(p.x, p.y) < -20) { const q = this.K.libero(p.x, p.y, p.r); p.x = q[0]; p.y = q[1]; }
    if (A.res === 'aria') v('o', !aria, A.apn, 1.6); else v('o', aria && p.y < -p.r * .4, A.fuo, 1.6); v('p', A.fo && z.fondo || A.su && z.alto, z.fondo ? A.fo || 9 : A.su || 9); v('t', A.fr && z.freddo || A.ca && z.caldo, z.freddo ? A.fr || 9 : A.ca || 9); v('s', A.dol && z.dolce || A.sal && z.salata, z.dolce ? A.dol || 9 : A.sal || 9);
    let n = 0, c = ''; for (const k in m) if (m[k] <= 0) { n++; c = k; } if (n) { p.soffre = c; p.pena = (p.pena || 0) + dt; if (p.pena > .5) { p.pena = 0; this.male(p, p.hpm * .035 * (1 + n * .5), null, c === 'o' ? 'ossigeno' : c === 'p' ? 'pressione' : c === 't' ? 'temperatura' : 'sale'); } } else { p.soffre = null; p.pena = 0; }
  }
  // ---------- il cibo
  cibo() { const N = this.perle ? 620 : 900, r = this.r; this.cx = new Float32Array(N); this.cy = new Float32Array(N); this.ck = new Uint8Array(N); this.ct = new Float32Array(N); this.gw = floor(this.w / LATO) + 1; this.gh = floor((this.h - CIELO) / LATO) + 1; this.B = Array.from({ length: this.gw * this.gh }, () => []); for (let i = 0; i < N; i++) this.semina(i, 1); }
  semina(i) { // vicino al fondo, alle piante e alle bocche calde ce n'è di più
    const r = this.r, K = this.K; for (let q = 0; q < 30; q++) { let x, y; const s = r(); if (s < .3) { const p = r.pick(K.passi); x = p[0] + (r() - .5) * 20; y = p[1] - 8 - r() * r() * 70; } else if (s < .42 && K.bocche.length) { const p = r.pick(K.bocche); x = p.x + (r() - .5) * 150; y = p.y - 10 - r() * 90; } else { x = 20 + r() * (this.w - 40); y = 8 + r() * (this.h - 20); } if (y < 5 || K.D(x, y) < 6) continue; this.cx[i] = x; this.cy[i] = y; const l = K.luogo(x, y); this.ck[i] = l === 'dolce' ? 1 : l === 'barriera' ? 2 : l === 'mare' ? 3 : l === 'ghiaccio' ? 4 : 5; this.ct[i] = 0; this.B[this.gc(x, y)].push(i); return; } this.ct[i] = 1; }
  gc(x, y) { return clamp(floor((y - CIELO) / LATO), 0, this.gh - 1) * this.gw + clamp(floor(x / LATO), 0, this.gw - 1); }
  *attorno(x, y, d) { const a = max(0, floor((x - d) / LATO)), b = min(this.gw - 1, floor((x + d) / LATO)), c = max(0, floor((y - d - CIELO) / LATO)), e = min(this.gh - 1, floor((y + d - CIELO) / LATO)); for (let j = c; j <= e; j++) for (let i = a; i <= b; i++) for (const n of this.B[j * this.gw + i]) yield n; }
  togli(i) { const L = this.B[this.gc(this.cx[i], this.cy[i])], j = L.indexOf(i); if (j >= 0) { L[j] = L.at(-1); L.pop(); } this.ct[i] = 9 + this.r() * 22; }
  sposta(i, x, y) { const a = this.gc(this.cx[i], this.cy[i]), b = this.gc(x, y); this.cx[i] = x; this.cy[i] = y; if (a !== b) { const L = this.B[a], j = L.indexOf(i); L[j] = L.at(-1); L.pop(); this.B[b].push(i); } }
  ricresce(dt) { const N = this.cx.length; for (let i = this.tic % 30; i < N; i += 30) if (this.ct[i] > 0 && (this.ct[i] -= dt * 30) <= 0) this.semina(i); }
  mangia(p, dt) {
    if (p.stordito > 0) return; const [x, y] = this.bocca(p), d = p.r * .85 + 7; let n = 0; for (const [X, Y, D] of [[x, y, d], [p.x, p.y, p.r * .8 + 3]]) { const via = []; for (const i of this.attorno(X, Y, D)) if (hypot(this.cx[i] - X, this.cy[i] - Y) < D) via.push(i); for (const i of via) { this.ev.push({ t: 'cibo', p, x: this.cx[i], y: this.cy[i], k: this.ck[i] }); n += this.ck[i] === 5 ? 1.35 : 1; this.togli(i); } }
    for (const c of this.carne) if (c.t > 0 && c.t < 21.6 && hypot(c.x - x, c.y - y) < d + 3) { c.t = 0; n += c.v; this.ev.push({ t: 'carne', p, x: c.x, y: c.y, v: c.v }); } for (const f of this.F) if (f.t <= 0 && abs(f.x - x) < d + 4 && abs(f.y - y) < d + 4) { f.t = 12 + this.r() * 10; const v = this.S[f.s].v; n += v; this.ev.push({ t: 'pesce', p, x: f.x, y: f.y, v, k: this.S[f.s].k }); }
    if (n) { this.prendi(p, n); p.barre = min(BARRE[p.g], p.barre + n * .05); p.hp = min(p.hpm, p.hp + p.hpm * .006 * min(n, 8)); }
  }
  // ---------- i pesci selvatici: branchi che scappano. Non evolvono e non mordono
  pesci() { const K = this.K, r = this.r; this.S = []; this.F = []; const T = { dolce: ['avannotto', 2], barriera: ['castagnola', 2.4], mare: ['sardina', 2.8], ghiaccio: ['aringa', 2.8], abisso: ['lanterna', 3.4] }; for (let i = 0; i < (this.perle ? 15 : 24); i++) { let x, y, q = 0; do { x = 60 + r() * (this.w - 120); y = 30 + r() * (this.h - 70); } while (K.D(x, y) < 34 && q++ < 60); const [k, v] = T[K.luogo(x, y)], s = { x, y, a: r() * TAU, k, v, l: K.luogo(x, y) }; this.S.push(s); const n = 5 + floor(r() * 4); for (let j = 0; j < n; j++) this.F.push({ s: i, x: x + r() * 30 - 15, y: y + r() * 30 - 15, vx: 0, vy: 0, ox: (r() - .5) * 54, oy: (r() - .5) * 34, t: 0 }); } }
  nuota(dt) {
    const K = this.K, T = this.tic; for (let i = 0; i < this.S.length; i++) { const s = this.S[i]; if ((T + i) % 20 === 0) { s.a += (this.r() - .5) * .9; const X = s.x + cos(s.a) * 60, Y = s.y + sin(s.a) * 40; if (K.D(X, Y) < 34 || Y < 24 || K.luogo(X, Y) !== s.l) s.a += 1.3; if (K.D(s.x, s.y) < 30) { const g = K.G(s.x, s.y); s.a = atan2(g[1], g[0]); } if (s.y < 26) s.a = PI / 2; } s.x += cos(s.a) * 26 * dt; s.y += sin(s.a) * 16 * dt; }
    for (let i = 0; i < this.F.length; i++) { const f = this.F[i], s = this.S[f.s]; if (f.t > 0) { if ((f.t -= dt) <= 0) { f.x = s.x; f.y = s.y; f.vx = f.vy = 0; if (this.P.some(p => p.vivo && hypot(p.x - f.x, p.y - f.y) < campo(p.g))) f.t = 2; } continue; }
      if ((T + i) % 6 === 0) { let ax = (s.x + f.ox - f.x) * 1.4, ay = (s.y + f.oy - f.y) * 1.4, m = 60; for (const p of this.P) if (p.vivo && !p.nasc && p.st?.k !== 'esca') { const x = f.x - p.x, y = f.y - p.y, d = hypot(x, y), R = 34 + p.r * 2; if (d < R) { const k = (1 - d / R) * 420 / (d || 1); ax += x * k; ay += y * k; m = 102; } } const D = K.D(f.x, f.y); if (D < 16) { const g = K.G(f.x, f.y); ax += g[0] * 160; ay += g[1] * 160; } if (f.y < 8) ay += 160; const l = hypot(ax, ay) || 1, v = min(m, l); f.tx = ax / l * v; f.ty = ay / l * v; }
      f.vx += ((f.tx || 0) - f.vx) * dt * 5; f.vy += ((f.ty || 0) - f.vy) * dt * 5; f.x += f.vx * dt; f.y = max(5, f.y + f.vy * dt); if (K.D(f.x, f.y) < 3) { const g = K.G(f.x, f.y); f.x += g[0] * 2; f.y += g[1] * 2; } }
  }
  // ---------- mordere: la bocca di uno contro il corpo dell'altro
  scontri() {
    const P = this.P; for (const p of P) { if (!p.vivo || p.stordito > 0 || p.tenuto || p.st?.chiuso) continue; const [x, y] = this.bocca(p), c = p.sc, R = p.r * .55 + (c ? 5 : 2); if (!c && p.mor > 0) continue; for (const o of P) {
      if (!o.vivo || o === p || this.amici(p, o) || o === p.presa?.o || abs(o.x - x) > o.l + R || abs(o.y - y) > o.l + R || c?.visti.includes(o) || o.prot > 0) continue; if (this.dist(o, x, y) > R) continue; const forte = p.forte || 1; let d = p.A.d * (c ? c.mul : 1) * (p.st?.morso || 1) * forte; if (c) c.visti.push(o); else p.mor = .55 * (p.st?.ritmo || 1); if (p.forte) { p.forte = 0; } p.fermo = 0; const X = (x + o.x) / 2, Y = (y + o.y) / 2; if (p.st?.k === 'mimetismo') { p.st = null; this.prende(p, o, { t: 1.4, dps: p.A.d * .75 }); } if (p.st?.k === 'fiuto' && !o.bloccato) { o.stordito = max(o.stordito, .7); o.bloccato = 1; p.st.t = min(p.st.t, 2); }
      this.male(o, d, p, 'morso', X, Y); if (!p.vivo) break; if (o.vivo) { const k = (c ? 130 : 60) * min(2, p.r / o.r + .3), q = hypot(o.x - p.x, o.y - p.y) || 1; if (!c?.presa) { o.vx += (o.x - p.x) / q * k; o.vy += (o.y - p.y) / q * k; } if (c?.stordisce) o.stordito = max(o.stordito, c.stordisce); if (c?.presa && !p.presa && !o.tenuto && !o.st?.gonfio && o.r < p.r * 1.7) { this.prende(p, o, c.presa); p.sc = null; } } if (c && !c.trapassa && p.sc) p.sc.t = min(p.sc.t, .06); if (!c) break;
    } } if (this.tic % 60 === 0) for (const p of P) p.bloccato = 0;
    if (this.perle) for (const c of this.conche) if (!c.aperta && c.sq) for (const p of P) if (p.vivo && p.t !== c.sq && p.mor <= 0 && !p.tenuto) { const [x, y] = this.bocca(p); if (hypot(x - c.x, y - c.y + 14) < 26 + p.r * .5 || this.dist(p, c.x, c.y - 14) < 20) this.colpisci(c, p); }
  }
  prende(p, o, c) { if (o.tenuto || p.presa || o.presa) { if (o.presa) this.lascia(o); else return; } p.presa = { o, ...c }; o.tenuto = p; o.sc = null; if (o.st && !o.st.para) o.st = null; this.ev.push({ t: 'prende', p, o, x: o.x, y: o.y }); }
  muoviAiuti(dt) { // le due lontre della famiglia
    for (const a of this.aiuti) { a.t -= dt; const p = a.p; if (!p.vivo) { a.t = 0; continue; } let m = null, b = 190; for (const o of this.nemici(p, p.x, p.y, 170)) { const d = hypot(o.x - a.x, o.y - a.y); if (d < b && this.palese(p, o)) { b = d; m = o; } } const X = m ? m.x : p.x - cos(p.a) * 40 + a.o * 26, Y = m ? m.y : p.y + a.o * 22, d = hypot(X - a.x, Y - a.y) || 1, v = min(170, d * 4); a.vx += ((X - a.x) / d * v - a.vx) * dt * 5; a.vy += ((Y - a.y) / d * v - a.vy) * dt * 5; a.x += a.vx * dt; a.y = max(-2, a.y + a.vy * dt); const q = this.K.D(a.x, a.y); if (q < 9) { const g = this.K.G(a.x, a.y); a.x += g[0] * (9 - q); a.y += g[1] * (9 - q); } a.mor -= dt; if (m && a.mor <= 0 && this.dist(m, a.x, a.y) < 12) { a.mor = .7; this.male(m, p.A.d * .42, p, 'morso', a.x, a.y); } } this.aiuti = this.aiuti.filter(a => a.t > 0);
  }
  // ---------- le perle: due conchiglie per squadra. Si rompe prima quella più avanti, poi quella vicino a casa
  posaPerle() { this.conche = []; this.punti = [0, 0, 0]; for (const t of [1, 2]) for (const [x, k] of this.K.conche) { const X = t === 1 ? x : this.w - x; this.conche.push({ sq: t, avanti: k, x: X, y: this.K.suolo(X, 120), hp: 5800, m: 5800, aperta: false, presa: false }); } this.perla = []; }
  avanti(t) { return this.conche.find(c => c.sq === t && c.avanti); }
  toccabile(c) { return c.avanti || this.avanti(c.sq).presa; }
  portata(p) { return this.perle && this.perla.some(b => b.p === p); }
  colpisci(c, p) { if (!this.toccabile(c)) { if (p === this.io && this.tic % 40 === 0) this.ev.push({ t: 'chiusa', p, c }); return; } p.mor = .55; const d = p.A.d * (p.st?.morso || 1); c.hp -= d; p.scava = (p.scava || 0) + d; this.ev.push({ t: 'conca', c, p, d }); if (p.colpito > .8) this.male(p, p.hpm * .035, null, 'remora'); if (c.hp <= 0) { c.aperta = true; this.perla.push({ c, sq: c.sq, x: c.x, y: c.y - 16, p: null, t: 0, casa: 1 }); this.ev.push({ t: 'aperta', c, p }); } }
  cadePerla(p) { if (!this.perle) return; for (const b of this.perla) if (b.p === p) { b.p = null; b.t = 14; b.casa = 0; this.ev.push({ t: 'cade', p, x: p.x, y: p.y }); } }
  giocaPerle(dt) {
    for (const b of this.perla) {
      if (b.p) { b.x = b.p.x; b.y = b.p.y + b.p.r + 5; const c = this.conche.find(c => c.sq === b.p.t && !c.avanti); if (hypot(b.p.x - c.x, b.p.y - c.y + 10) < 58 + b.p.r) { b.fatta = 1; b.c.presa = true; this.punti[b.p.t]++; b.p.perle++; this.prendi(b.p, 60); this.ev.push({ t: 'segna', p: b.p, sq: b.p.t }); } else for (const o of this.P) if (o.vivo && o.t === b.sq && !o.tenuto && this.dist(o, b.x, b.y) < 5) { this.torna(b, o); break; } continue; }
      if (!b.casa) { const d = this.K.D(b.x, b.y); if (d > 8) b.y += 34 * dt; b.t -= dt; if (b.t <= 0) { this.torna(b, null); continue; } } for (const o of this.P) if (o.vivo && !o.tenuto && this.dist(o, b.x, b.y) < 9) { if (o.t !== b.sq) { if (!this.portata(o)) { b.p = o; b.casa = 0; if (o.st) o.st = null; this.ev.push({ t: 'perla', p: o, b }); break; } } else if (!b.casa) { this.torna(b, o); break; } }
    } this.perla = this.perla.filter(b => !b.fatta);
    // le remore che fanno la guardia pungono chi si avvicina; troppo dentro la casa altrui ci si fa male
    if (this.tic % 60 === 0) for (const p of this.P) if (p.vivo && (p.t === 1 ? p.x > this.w - 120 : p.x < 120)) this.male(p, p.hpm * .08, null, 'casa altrui'); if (this.punti[1] >= 2 || this.punti[2] >= 2) this.fine = { perle: 1 };
  }
  torna(b, chi) { b.p = null; b.casa = 1; b.x = b.c.x; b.y = b.c.y - 16; this.ev.push({ t: 'torna', p: chi, b }); if (chi) { this.prendi(chi, 25); chi.salve = (chi.salve || 0) + 1; } }
  // ---------- chi è avanti
  peso(p) { return (p.scava || 0) / 40 + p.perle * 45 + (p.salve || 0) * 18 + p.prese * 9 + p.danni / 60; } // quanto ha fatto ognuno per la sua squadra
  get mio() { const S = this.P.filter(p => p.t === 1).reduce((s, p) => s + this.peso(p), 0); return S ? this.peso(this.io) / S : 0; }
  classifica() { return this.P.filter(p => !p.tolta || p === this.io).sort((a, b) => b.xp - a.xp); }
  get posto() { return this.classifica().indexOf(this.io) + 1; }
  // quanto manca alla squadra: perle portate, poi conchiglie rovinate
  scavo(t) { return this.conche.filter(c => c.sq !== t).reduce((s, c) => s + (c.presa ? 1.5 : c.aperta ? 1.1 : 1 - max(0, c.hp) / c.m), 0); }
  get avantiSq() { const a = this.punti[1] * 3 + this.scavo(1), b = this.punti[2] * 3 + this.scavo(2); return abs(a - b) < .02 ? 0 : a > b ? 1 : 2; }
  get vinta() { return this.fine ? this.una ? false : this.perle ? this.avantiSq === 1 && this.mio >= PARTE : this.posto === 1 : false; }
  // ---------- salvare: mappa e cibo rinascono dal seme
  salva() { const u = v => Math.round(v * 100) / 100, P = this.P.map(p => ({ id: p.id, k: p.k, t: p.t, xp: u(p.xp), max: u(p.max), morti: p.morti, prese: p.prese, danni: u(p.danni), perle: p.perle, scava: u(p.scava || 0), salve: p.salve || 0, piu: u(p.piu || 0), vivo: p.vivo, x: u(p.x), y: u(p.y), a: u(p.a), A: p.A.id, hp: u(p.hp), nato: u(p.nato), rinasce: u(p.rinasce || 0), attesa: p.attesa, rinascite: p.rinascite, amb: Object.fromEntries(Object.entries(p.amb).map(([k, v]) => [k, u(v)])) })); return { v: 1, modo: this.modo, lv: this.lv, seme: this.seme, t: u(this.t), onda: this.onda, nid: this.nid, P, punti: this.punti, conche: this.conche?.map(c => ({ hp: u(c.hp), aperta: c.aperta, presa: c.presa })) }; }
  static riprendi(s) {
    if (s?.v !== 1) throw 0; const M = new Mondo({ modo: s.modo, lv: s.lv, seme: s.seme, quanti: 0 }); M.t = s.t; M.onda = s.onda; M.ev.length = 0; for (const q of s.P) { const p = M.nuovo(q.k, q.t); p.id = q.id; p.nato = q.nato; p.vivo = false; p.hp = p.hpm = 0; M.veste(p, q.A); Object.assign(p, q, { A: ANIMALI[q.A], hp: q.hp, prot: 2.5, storico: [], forma: [], amb: { ...q.amb } }); p.testa?.nata(M); if (p.vivo) { const z = M.K.libero(p.x, p.y, min(p.r + 2, 24)); p.x = z[0]; p.y = z[1]; M.controlla(p); } } M.nid = s.nid; if (M.perle) { M.punti = s.punti; s.conche.forEach((c, i) => { Object.assign(M.conche[i], c); if (c.aperta && !c.presa) M.perla.push({ c: M.conche[i], sq: M.conche[i].sq, x: M.conche[i].x, y: M.conche[i].y - 16, p: null, t: 0, casa: 1 }); }); } M.ev.length = 0; return M;
  }
}
