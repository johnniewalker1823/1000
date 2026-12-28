// Il mare di Pinna, senza disegno: si prova a migliaia di partite con node.
// La superficie è a y = 0, il fondo sotto (y positiva), l'aria sopra. Il mondo è un anello largo L.
import { SPECIE, PREDE, BARCHE, CAPI, MARI, LIVELLI, TAGLIE, SCALA, OBIETTIVI } from './dati.js';
import { rng, clamp } from '../../js/util.js';
const { sin, cos, PI, hypot, min, max, atan2, abs, exp, sign, floor, ceil } = Math, TAU = PI * 2;
export const L = 5200, GRAV = 640, PASSO = 40, GH = 30; // GH: quanto scende il ghiaccio sotto il pelo dell'acqua
export const giro = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };
export const dx = (a, b) => { const d = (b - a) % L; return d > L / 2 ? d - L : d < -L / 2 ? d + L : d; };
const anello = x => ((x % L) + L) % L;

// Il corpo che nuota: spinta lungo il muso, presa di lato, slancio che resta; fuori dall'acqua solo peso e un po' di controllo
export function nuota(p, S, i, dt) {
  const k = p.s, imm = clamp((p.y + 13 * k) / (26 * k), 0, 1), forza = clamp(hypot(i.x, i.y), 0, 1), mira = forza > .05 ? atan2(i.y, i.x) : null, vera = hypot(p.vx, p.vy);
  p.imm = imm; const lento = (p.rete > 0 ? .34 : 1) * (p.veleno > 0 ? .72 : 1);
  if (imm > .35) {
    const fondo = 1 + .42 * clamp(p.y / 850, 0, 1), vm = S.vel * (.94 + k * .1) * fondo * lento * (p.scatta ? S.scatto : 1), gm = S.gira * clamp(330 / max(200, vera), .62, 1.3) * (p.rete > 0 ? .55 : 1);
    const vuole = mira === null ? 0 : clamp(giro(mira - p.a) * 8, -gm, gm); p.w += (vuole - p.w) * (1 - exp(-dt * 11)); p.a = giro(p.a + p.w * dt);
    const c = cos(p.a), s = sin(p.a); let av = p.vx * c + p.vy * s, la = -p.vx * s + p.vy * c; const meta = mira === null ? 40 : vm * (.35 + .65 * forza);
    av += (meta - av) * (1 - exp(-dt * (av > meta ? .75 : p.scatta ? 4.2 : 2.3))) * imm; la *= exp(-dt * S.presa); p.vx = av * c - la * s; p.vy = av * s + la * c;
    p.vy += GRAV * (1 - imm) * .8 * dt;
  } else {
    p.vy += GRAV * dt; const d = giro(atan2(p.vy, p.vx) - p.a), m = mira === null ? d : giro(mira - p.a); p.w += (clamp(d * 3.4 + (mira === null ? 0 : clamp(m, -1.4, 1.4) * 2.2), -6, 6) - p.w) * (1 - exp(-dt * 9)); p.a = giro(p.a + p.w * dt); p.vx += i.x * 190 * dt;
  }
  p.x = anello(p.x + p.vx * dt); p.y += p.vy * dt;
}

export class Mondo {
  constructor({ mare = 'barriera', specie = 'grigio', lv = 1, seme = 1, infinita = false, da = null } = {}) {
    Object.assign(this, { mare, specie, lv, seme, infinita }); this.r = rng(seme); this.C = LIVELLI[lv]; this.S = SPECIE[specie]; this.D = MARI[mare]; this.t = 0; this.ev = []; this.id = 1;
    this.fondale(); this.p = { x: L / 2, y: 150, vx: 160, vy: 0, a: 0, w: 0, s: SCALA[0], tg: 1, cresce: 0, vita: 100, fiato: 1, scatta: false, spento: false, bocca: 0, morso: 0, rete: 0, veleno: 0, salvo: 0, aria: 0, frusta: 0, imm: 1 };
    this.B = []; this.F = []; this.P = []; this.N = []; this.U = []; this.R = []; this.T = []; this.K = []; this.G = []; this.Q = []; this.lastre = []; this.capo = null; this.giu = false; this.vinta = false; this.punti = 0; this.serie = 0; this.sc = 0; this.prossimo = 14 - lv * 3; this.capi = 0; this.capoA = 105; this.attesa = 1; this.tocco = false;
    this.s = { t: 0, pesci: 0, prede: 0, grosse: 0, uccelli: 0, barche: 0, tuffi: 0, sub: 0, capi: 0, ghiaccio: 0, serieMax: 0, aria: 0, taglia: 1 }; this.ob = Mondo.obiettivi(mare, lv, seme);
    if (da) { Object.assign(this.p, da.p); Object.assign(this.s, da.s); for (const k of ['t', 'punti', 'capi', 'capoA', 'prossimo']) this[k] = da[k]; this.p.s = SCALA[this.p.tg - 1]; }
    if (this.D.ghiacci) this.gela(); this.popola(); if (da?.capo) this.arrivaCapo(da.capo);
  }
  static obiettivi(mare, lv, seme) { const r = rng(seme * 31 + 7), K = r.shuffle(Object.keys(OBIETTIVI).filter(k => !OBIETTIVI[k].no?.includes(mare) && (!OBIETTIVI[k].solo || OBIETTIVI[k].solo === mare))); return K.slice(0, 2).map(k => ({ k, n: OBIETTIVI[k].n[lv] })); }
  fatti() { return this.ob.map(o => this.s[OBIETTIVI[o.k].conta] >= o.n); }
  // quello che serve per riprendere: il branco si rifà, chi gioca no
  foto() { const p = this.p, q = k => Math.round(p[k] * 100) / 100; return { mare: this.mare, specie: this.specie, lv: this.lv, seme: this.seme, infinita: this.infinita, t: Math.round(this.t * 10) / 10, punti: this.punti, capi: this.capi, capoA: this.capoA, prossimo: this.prossimo, s: { ...this.s }, p: { x: q('x'), y: max(60, q('y')), vita: q('vita'), tg: p.tg, cresce: q('cresce'), fiato: q('fiato') }, capo: this.capo && !this.capo.giu ? { vita: this.capo.vita, braccia: this.capo.braccia?.map(b => b.vita) } : null }; }
  dice(t, x, y, o = 0) { this.ev.push({ t, x, y, o }); }
  fondale() { const r = this.r, D = this.D, n = L / PASSO, f = [r() * TAU, r() * TAU, r() * TAU, r() * TAU]; this.fo = Array.from({ length: n }, (_, i) => { const u = i / n * TAU; let h = sin(u * 2 + f[0]) * .5 + sin(u * 5 + f[1]) * .3 + sin(u * 11 + f[2]) * .14 + sin(u * 19 + f[3]) * .06; if (D.buio) h = clamp(sin(u + f[0]) * 1.5 + sin(u * 7 + f[1]) * .16, -1, 1); return D.prof + h * D.onda; }); }
  fondo(x) { const u = anello(x) / PASSO, i = floor(u), n = this.fo.length; return this.fo[i % n] + (this.fo[(i + 1) % n] - this.fo[i % n]) * (u - i); }
  // lastre di ghiaccio con acqua libera in mezzo; quelle sottili si sfondano
  gela() { let x = 260; while (x < L - 300) { const w = 260 + this.r() * 420; if (abs(x + w / 2 - L / 2) > 420) this.lastre.push({ a: x, b: min(L - 40, x + w), sottile: this.r() < .62 }); x += w + 240 + this.r() * 360; } }
  lastra(x, m = 0) { x = anello(x); return this.lastre.find(l => x > l.a - m && x < l.b + m); }
  // ---------- chi vive qui
  popola() { for (const [k, n, q] of this.D.banchi) for (let i = 0; i < n; i++) this.branco(k, q); for (const [k, n] of this.D.soli) for (let i = 0; i < n; i++) this.nasce(k); }
  lontano(m = 760) { let x, n = 0; do x = this.r() * L; while (abs(dx(this.p.x, x)) < (this.t < .1 ? 260 : m) && n++ < 30); return x; }
  quota(k) { return { castagnola: [.55, .9], sgombro: [.15, .6], lanterna: [.35, .88], tonno: [.2, .7], calamaro: [.4, .85], luna: [.12, .4], medusa: [.12, .8], palla: [.4, .88], vipera: [.45, .85] }[k] || [.14, .62]; }
  branco(k, q, vicino) { const r = this.r, x = vicino ?? this.lontano(), [a, b] = this.quota(k), y = clamp(this.fondo(x) * (a + r() * (b - a)), 70, this.fondo(x) - 60), v = r() < .5 ? -1 : 1, B = { id: this.id++, k, x, y, v, y0: y, fr: r() * 9, spav: 0, n: 0, q }; this.B.push(B); const m = max(4, floor(q * (.75 + r() * .5))); for (let i = 0; i < m; i++) { const an = r() * TAU, d = Math.sqrt(r()) * (18 + m * 3.1); this.F.push({ k, b: B.id, B, ox: cos(an) * d * 1.5, oy: sin(an) * d * .72, x: anello(x + cos(an) * d), y: y + sin(an) * d * .6, vx: v * 60, vy: 0, fr: r() * TAU, fi: 1, st: 0 }); B.n++; } }
  nasce(k, m) {
    const r = this.r, x = this.lontano(m), f = this.fondo(x), [a, b] = this.quota(k), v = r() < .5 ? -1 : 1; if (k === 'mina') { this.K.push({ k, x, y: clamp(f * (.3 + r() * .4), 110, f - 90), t: -1, r: 18, fr: r() * 9 }); return; }
    const e = { id: this.id++, k, x, y: clamp(f * (a + r() * (b - a)), 60, f - 50), vx: v * 40, vy: 0, a: v > 0 ? 0 : PI, st: 'calmo', c: r() * 3, fr: r() * TAU, m: PREDE[k].m || 1, fi: 1, stor: 0 }; if (k === 'gabbiano') { e.y = -(75 + r() * 190); e.q = e.y; } else if (k === 'razza') { e.y = f - 9; e.st = 'nascosta'; } else if (k === 'murena') { e.y = f - 8; e.a = -PI / 2; e.x0 = x; e.y0 = e.y; e.fuori = 0; } this.P.push(e); return e;
  }
  // ---------- un passo: comandi { x, y (direzione e forza, da 0 a 1), scatto }
  passo(dt, i) {
    this.t += dt; const p = this.p; if (this.giu) { p.vx *= exp(-dt * 1.2); p.vy = p.vy * exp(-dt) - (p.y > 30 ? 26 : -60) * dt; p.y += p.vy * dt; p.x = anello(p.x + p.vx * dt); this.resto(dt); return; }
    if (!this.tocco && (hypot(i.x, i.y) > .1 || this.t > 4 && this.s.t < .1)) this.tocco = true; if (this.tocco) this.s.t += dt;
    this.squalo(dt, i); this.resto(dt); this.regia(dt); if (this.serie && (this.sc -= dt) <= 0) { if (this.serie > 5) this.dice('serieFine', p.x, p.y, this.serie); this.serie = 0; }
  }
  resto(dt) { this.pesci(dt); this.soli(dt); this.barche(dt); this.subs(dt); this.cose(dt); if (this.capo) this.muoviCapo(dt); }
  // ---------- chi gioca
  squalo(dt, i) {
    const p = this.p, S = this.S, s = this.s, prima = p.imm < .35, vy0 = p.vy; for (const k of ['rete', 'veleno', 'salvo', 'morso', 'frusta']) p[k] = max(0, p[k] - dt); p.bocca = max(0, p.bocca - dt * 3.4);
    if (p.rete > 0 && abs(p.w) > 1.6) p.rete = max(0, p.rete - dt * 1.3); // dimenarsi libera prima
    const vuole = !!i.scatto && !p.spento && hypot(i.x, i.y) > .1; if (vuole && !p.scatta && p.imm > .35) this.dice('scatto', p.x, p.y); p.scatta = vuole; if (p.scatta) { if (p.imm > .35) p.fiato -= dt * .36 / S.fiato; if (p.fiato <= 0) { p.fiato = 0; p.spento = true; this.dice('senzaFiato', p.x, p.y); } } else p.fiato = min(1, p.fiato + dt * .27); if (p.spento && (p.fiato > .3 || !i.scatto && p.fiato > .12)) p.spento = false;
    // il muso si aggiusta da solo sulla preda che ha davanti: il morso aggancia
    let I = i; const e = this.bersaglio(); p.mira = e; if (e && p.imm > .35) { const X = dx(p.x, e.x), Y = e.y - p.y, d = hypot(X, Y), kk = .55 * clamp(1 - d / (150 * p.s + 40), 0, 1), f = hypot(i.x, i.y); if (f > .1) { let q = atan2(i.y, i.x); q += giro(atan2(Y + (e.vy || 0) * .08, X + (e.vx || 0) * .08) - q) * kk; I = { x: cos(q) * f, y: sin(q) * f }; } p.bocca = max(p.bocca, clamp(1.25 - d / (110 * p.s + 30), 0, 1)); }
    nuota(p, S, I, dt); this.ghiaccioUrto(p);
    const fo = this.fondo(p.x) - 17 * p.s; if (p.y > fo) { p.y = fo; const pend = (this.fondo(p.x + 20) - this.fondo(p.x - 20)) / 40, n = hypot(1, pend), vn = (p.vy - p.vx * pend) / n; if (vn > 0) { p.vx += vn * pend / n; p.vy -= vn / n; if (vn > 190) this.dice('sabbia', p.x, p.y, vn); } }
    if (p.y < -900) p.vy = max(p.vy, 0);
    // aria e tuffo
    if (p.imm < .35) { if (!prima) this.dice('esce', p.x, 0, abs(p.vy)); p.aria += dt; p.alto = min(p.alto || 0, p.y); if (p.aria > s.aria) s.aria = p.aria; }
    else if (prima) { const v = hypot(p.vx, p.vy), storto = abs(giro(atan2(p.vy, p.vx) - p.a)); if (p.aria > .42 && vy0 > 120) { if (storto < .5) { s.tuffi++; p.vx *= 1.12; p.vy *= 1.12; p.fiato = min(1, p.fiato + .3); if (p.spento && p.fiato > .3) p.spento = false; this.guadagna(15 + floor(p.aria * 40), p.x, 10, 0); this.dice('tuffo', p.x, 0, v); } else { p.vx *= .55; p.vy *= .5; this.dice('panciata', p.x, 0, v); } } else this.dice('rientra', p.x, 0, v); p.aria = 0; p.alto = 0; }
    // la frustata della volpe: una curva stretta a buona velocità
    if (S.coda && p.frusta <= 0 && abs(p.w) > 3.1 && hypot(p.vx, p.vy) > 170 && p.imm > .35) { p.curva = (p.curva || 0) + dt; if (p.curva > .17) { p.frusta = 1.15; p.curva = 0; const cx = p.x - cos(p.a) * 85 * p.s, cy = p.y - sin(p.a) * 85 * p.s, R = 120 + 60 * p.s; this.dice('frusta', cx, cy, R); for (const f of this.F) if (hypot(dx(cx, f.x), f.y - cy) < R) f.st = 2.2; for (const e of this.P) if (e.k !== 'gabbiano' && !PREDE[e.k].male && hypot(dx(cx, e.x), e.y - cy) < R) e.stor = 1.6; } } else p.curva = max(0, (p.curva || 0) - dt * .7);
    if (this.tocco) { p.vita -= this.C.fame * (this.capo && !this.capo.giu ? .55 : 1) * (1 + s.t / this.C.tf) * S.fame * (1 + .1 * (p.tg - 1)) * dt; if (p.vita <= 0) this.muore('fame'); }
    this.morde();
  }
  bocca() { const p = this.p, l = 50 * p.s; return { x: p.x + cos(p.a) * l, y: p.y + sin(p.a) * l, r: 15 * p.s * this.S.bocca + 5 }; }
  // il corpo come cerchi lungo la schiena, gli stessi del disegno
  corpo() { const p = this.p, c = cos(p.a), s = sin(p.a); return [[34, 12], [10, 17], [-16, 14], [-42, 8]].map(([d, r]) => ({ x: p.x + c * d * p.s, y: p.y + s * d * p.s, r: r * p.s })); }
  tocca(x, y, r) { return this.corpo().some(c => hypot(dx(c.x, x), y - c.y) < c.r + r); }
  puo(k, e) { const D = PREDE[k]; return !D.male && (this.p.tg >= D.tg || D.caccia && this.p.tg >= 3 && (e?.st === 'stanco' || e?.stor > 0)); }
  bersaglio() { const p = this.p, m = this.bocca(), R = 105 * p.s + 26; let b = null, v = R; const prova = e => { const X = dx(m.x, e.x), Y = e.y - m.y, d = hypot(X, Y); if (d < v && abs(giro(atan2(Y, X) - p.a)) < 1) { v = d; b = e; } }; for (const f of this.F) if (abs(f.y - m.y) < R && this.puo(f.k)) prova(f); for (const e of this.P) if (abs(e.y - m.y) < R && this.puo(e.k, e) && !(e.k === 'razza' && e.st === 'nascosta' && !this.S.senso)) prova(e); for (const u of this.U) if (!u.su) prova(u); return b; }
  morde() {
    const p = this.p, m = this.bocca(); let via = false;
    for (const f of this.F) if (abs(f.y - m.y) < 60 && hypot(dx(m.x, f.x), f.y - m.y) < m.r + PREDE[f.k].r && this.puo(f.k)) { f.via = 1; f.B.n--; via = true; this.mangia(f); }
    if (via) this.F = this.F.filter(f => !f.via); via = false;
    for (const e of this.P) {
      const D = PREDE[e.k]; if (e.via || abs(e.y - m.y) > 140 || e.st === 'sopra' && p.y > -5) continue; const d = hypot(dx(m.x, e.x), e.y - m.y);
      if (D.male) { if (p.salvo <= 0 && this.tocca(e.x, e.y, D.r * .72)) { e.gonfio = 1.5; p.veleno = 1.6; this.ferisci(D.male, 'veleno', e.x, e.y); } continue; }
      if (e.k === 'murena' && e.fuori < .3) continue; if (d > m.r + D.r * .8) continue;
      if (!this.puo(e.k, e)) { if (p.morso <= 0) { p.morso = .7; this.dice('grosso', e.x, e.y, e.k); } continue; }
      if (e.m > 1) { if (p.morso <= 0) { e.m--; p.morso = .42; p.bocca = 1; this.dice('morso', e.x, e.y, e.k); e.st = 'fugge'; e.c = 2; } continue; }
      e.via = 1; via = true; this.mangia(e);
    } if (via) this.P = this.P.filter(e => !e.via);
    for (const u of this.U) if (!u.su && hypot(dx(m.x, u.x), u.y - m.y) < m.r + 15) { u.su = 1; u.st = 'su'; this.s.sub++; p.bocca = 1; this.guadagna(180, u.x, u.y); this.dice('subVia', u.x, u.y); p.vita = min(100, p.vita + 6); }
    for (const q of this.Q) if (q.y > -4 && hypot(dx(m.x, q.x), q.y - m.y) < m.r + 12) { q.via = 1; this.mangia({ k: 'sardina', x: q.x, y: q.y, cassa: 1 }); }
  }
  mangia(e) {
    const p = this.p, D = PREDE[e.k], s = this.s; p.bocca = 1; this.serie++; this.sc = 2.7; s.serieMax = max(s.serieMax, this.serie); s.prede++; if (D.banco) s.pesci++; if (D.tg >= 3) s.grosse++; if (e.k === 'gabbiano') { s.uccelli++; if (p.aria > 0) this.dice('alVolo', e.x, e.y); }
    p.vita = min(100, p.vita + D.cibo); p.fiato = min(1, p.fiato + (D.tg > 1 ? .12 : .035)); p.cresce += D.cresce; this.guadagna(D.pt, e.x, e.y); this.dice('mangia', e.x, e.y, e.k);
    while (p.tg < 5 && p.cresce >= TAGLIE[p.tg]) { p.tg++; s.taglia = p.tg; p.vita = min(100, p.vita + 20); this.dice('cresce', p.x, p.y, p.tg); }
  }
  guadagna(n, x, y, serie = 1) { const v = n * (serie ? min(8, 1 + floor(this.serie / 4)) : 1); this.punti += v; this.dice('punti', x, y, v); }
  ferisci(q, c, x = this.p.x, y = this.p.y) { const p = this.p; if (this.giu || p.salvo > 0 || !this.tocco) return false; q *= this.C.danno * this.S.pelle; p.vita -= q; p.salvo = .75; this.dice('ferito', x, y, q); if (p.vita <= 0) this.muore(c); return true; }
  muore(c) { if (this.giu || this.vinta) return; this.giu = true; this.causa = c; this.p.vita = 0; this.p.scatta = false; this.dice('perso', this.p.x, this.p.y, c); }
  ghiaccioUrto(p) {
    if (!this.lastre.length || p.y > 90 || p.y < -90) return; const mx = p.x + cos(p.a) * 40 * p.s, l = this.lastra(p.x) || this.lastra(mx); if (!l) return; const r = 14 * p.s, v = hypot(p.vx, p.vy), sopra = p.y < -4;
    if (sopra && p.vy > 0 && p.y > -10 - r || !sopra && l.sottile && p.vy < 0 && v > 290 && p.y < GH + r + 6) { const c = anello(p.x), i = this.lastre.indexOf(l), N = []; if (c - 85 - l.a > 60) N.push({ ...l, b: c - 85 }); if (l.b - c - 85 > 60) N.push({ ...l, a: c + 85 }); this.lastre.splice(i, 1, ...N); this.s.ghiaccio++; p.vx *= .93; p.vy *= .93; this.guadagna(40, p.x, 0, 0); this.dice('ghiaccio', p.x, 0, v); return; }
    if (!sopra && p.y < GH + r) { if (p.vy < -160) this.dice('botta', p.x, GH, -p.vy); p.y = GH + r; if (p.vy < 0) p.vy = -p.vy * .28; }
  }
  // ---------- branchi: ognuno ha il suo posto nel gruppo, e chi vede il muso si scansa
  pesci(dt) {
    const p = this.p, vsq = hypot(p.vx, p.vy); let vuoti = false;
    for (const B of this.B) { if (B.n <= 0) { vuoti = true; continue; } const D = PREDE[B.k], d = hypot(dx(B.x, p.x), p.y - B.y); B.spav = max(0, B.spav - dt); if (d < 190 + vsq * .12 && p.y > 0) B.spav = 1.6; B.fr += dt; const v = D.v * (B.spav > 0 ? 2.1 : 1); if (B.spav > 0 && d < 260) B.v = dx(p.x, B.x) > 0 ? 1 : -1; B.x = anello(B.x + B.v * v * dt); const f = this.fondo(B.x + B.v * 120), lim = f - 70; B.y += ((clamp(B.y0 + sin(B.fr * .35) * 40, 70, max(80, lim))) - B.y) * min(1, dt * .9); if (this.r() < dt * .03) B.v *= -1; }
    if (vuoti) this.B = this.B.filter(b => b.n > 0);
    for (const f of this.F) {
      const B = f.B, X = dx(p.x, f.x); if (abs(X) > 1050) { f.x = anello(B.x + f.ox * B.v); f.y = B.y + f.oy; continue; } const D = PREDE[f.k]; f.fr += dt * (5 + hypot(f.vx, f.vy) * .05); if (f.st > 0) { f.st -= dt; f.vx *= exp(-dt * 3); f.vy = f.vy * exp(-dt * 3) - 6 * dt; f.x = anello(f.x + f.vx * dt); f.y = max(12, f.y + f.vy * dt); continue; }
      const Y = f.y - p.y, d = hypot(X, Y) || 1, on = sin(B.fr * 1.6 + f.ox * .03) * 7, tx = dx(f.x, B.x + f.ox * B.v), ty = B.y + f.oy + on - f.y; let ax = B.v * D.v * 1.4 + tx * 2.4, ay = ty * 2.4, vm = D.v * 1.9; const paura = 95 + 45 * p.s + vsq * .07;
      if (d < paura && p.imm > .2) { f.fi = max(0, f.fi - dt * .5); const q = (1 - d / paura), c = cos(p.a) * -Y / d + sin(p.a) * X / d > 0 ? -1 : 1; vm = D.vf * (.62 + .38 * f.fi); ax = X / d * 900 * (.4 + q) - Y / d * 520 * q * c * -1; ay = Y / d * 900 * (.4 + q) + X / d * 520 * q * c * -1; } else f.fi = min(1, f.fi + dt * .3);
      const k = 1 - exp(-dt * (d < paura ? 6.5 : 2.6)), l = hypot(ax, ay) || 1, z = min(vm, l); f.vx += (ax / l * z - f.vx) * k; f.vy += (ay / l * z - f.vy) * k; f.x = anello(f.x + f.vx * dt); f.y += f.vy * dt; const fo = this.fondo(f.x) - 14, su = this.lastre.length && this.lastra(f.x) ? GH + 14 : 14; if (f.y > fo) { f.y = fo; if (f.vy > 0) f.vy *= -.4; } if (f.y < su) { f.y = su; if (f.vy < 0) f.vy *= -.4; }
    }
  }
  verso(e, vx, vy, k, dt) { const q = 1 - exp(-dt * k); e.vx += (vx - e.vx) * q; e.vy += (vy - e.vy) * q; e.x = anello(e.x + e.vx * dt); e.y += e.vy * dt; if (hypot(e.vx, e.vy) > 8) e.a = giro(e.a + clamp(giro(atan2(e.vy, e.vx) - e.a), -9 * dt, 9 * dt)); }
  // chi nuota da solo guarda avanti: se il fondo sale, sale anche lui
  rotta(e, vx, vy, r) { const a = e.x + sign(vx) * (60 + abs(vx) * .5), f = min(this.fondo(a), this.fondo(e.x)) - r - 18; if (e.y > f - 40) vy = min(vy, (f - e.y) * 2.4); const su = (this.lastre.length && this.lastra(e.x) ? GH : 0) + r + 8; if (e.y < su + 20) vy = max(vy, (su + 8 - e.y) * 2.4); return vy; }
  soli(dt) {
    const p = this.p, vs = hypot(p.vx, p.vy); for (const e of this.P) {
      const D = PREDE[e.k], X = dx(p.x, e.x), Y = e.y - p.y, d = hypot(X, Y) || 1; if (abs(X) > 1250) { e.x = anello(e.x + sign(e.vx || 1) * D.v * dt * .5); if (e.k === 'razza' || e.k === 'murena') e.y = this.fondo(e.x) - 9; if (e.k === 'murena') { e.x = e.x0; e.y = e.y0; } else if (e.k !== 'gabbiano') e.y = min(e.y, this.fondo(e.x) - 40); continue; }
      e.fr += dt * (3 + hypot(e.vx, e.vy) * .03); e.c -= dt; if (e.stor > 0) { e.stor -= dt; this.verso(e, 0, 0, 3, dt); continue; } const vista = 210 + 60 * p.s, su = 1 / d;
      if (e.k === 'gabbiano') { // vola basso, si posa, e se il muso sbuca vicino si alza
        const spav = p.y < 40 && d < 170 && p.y > e.y; if (e.st === 'posato') { if (d < 150 && vs > 330 || e.c < 0) { e.st = 'calmo'; e.c = 5 + this.r() * 6; e.q = -(80 + this.r() * 170); } this.verso(e, 8, (-6 + sin(this.t * 2 + e.fr * .01) * 3 - e.y) * 3, 4, dt); } else { if (e.c < 0) { if (this.r() < .4 && !this.lastra(e.x)) { e.q = -6; if (e.y > -14) { e.st = 'posato'; e.c = 5 + this.r() * 5; } } else { e.q = -(75 + this.r() * 200); e.c = 4 + this.r() * 5; } } if (e.y > -14 && e.q === -6) { e.st = 'posato'; e.c = 6; } const v = (e.vx > 0 ? 1 : -1) * (spav ? D.vf : D.v); this.verso(e, v, spav ? -60 : (e.q - e.y) * .9, 2.4, dt); } continue;
      }
      if (D.male) { this.verso(e, e.k === 'medusa' ? sin(e.fr * .2) * 12 : sign(e.vx || 1) * D.v, this.rotta(e, e.vx, e.k === 'medusa' ? cos(e.fr * .55) * 24 : sin(e.fr * .4) * 14, D.r), 2, dt); e.gonfio = max(0, (e.gonfio || 0) - dt * .7, e.k === 'palla' && d < 130 ? min(1, (e.gonfio || 0) + dt * 4) : 0); continue; }
      if (e.k === 'murena') { this.murena(e, d, X, Y, dt); continue; }
      if (D.caccia && p.tg < D.tg && !this.capo) { this.caccia(e, D, X, Y, d, dt); continue; }
      if (e.k === 'razza' && e.st === 'nascosta') { e.vx = e.vy = 0; e.y = this.fondo(e.x) - 9; if (d < 105) { e.st = 'fugge'; e.c = 2.4; this.dice('razza', e.x, e.y); } continue; }
      if (e.k === 'foca' && e.st === 'sopra') { e.vx = 0; e.y = -18; e.a = 0; const l = this.lastra(e.x); if (!l) { e.st = 'fugge'; e.c = 1; e.y = 30; } else if (e.c < 0) { e.st = 'calmo'; e.x = anello(l.b + 40); e.y = 40; this.dice('splash', e.x, 0, 120); } continue; }
      if (e.st !== 'fugge' && d < vista && p.imm > .2 && (abs(giro(atan2(Y, X) - p.a)) < 1.5 || d < 100)) { e.st = 'fugge'; e.c = 1.6 + this.r(); if (e.k === 'calamaro') { this.G.push({ x: e.x, y: e.y, l: 2.6, r: 34 }); this.dice('inchiostro', e.x, e.y); } }
      if (e.st === 'fugge') { // scappa di lato, poi si stanca
        e.fi = max(0, e.fi - dt * (e.k === 'tonno' ? .24 : .33)); const v = D.vf * (.45 + .55 * e.fi), lato = e.lato ||= this.r() < .5 ? 1 : -1; let ux = X * su, uy = Y * su; const z = .5 * sin(this.t * 2.2 + e.id) + .35 * lato; let vx = (ux - uy * z) * v, vy = (uy + ux * z) * v * .8;
        if (e.k === 'foca') { const l = this.lastre.length && this.vicina(e.x); if (l !== undefined && l !== 0) { const gx = dx(e.x, l.x); if (abs(gx) < 420) { vx = sign(gx) * v; vy = (30 - e.y) * 2; if (abs(gx) < 26 && e.y < 70) { e.st = 'sopra'; e.c = 4 + this.r() * 3; e.x = anello(l.x + l.d * 70); this.dice('splash', e.x, 0, 100); continue; } } } }
        this.verso(e, vx, this.rotta(e, vx, vy, D.r), 5, dt); if (e.c < 0) { if (d < vista) e.c = .5; else { e.st = e.k === 'razza' ? 'scende' : 'calmo'; e.lato = 0; e.c = 2; } }
      } else { e.fi = min(1, e.fi + dt * .14); if (e.st === 'scende') { const f = this.fondo(e.x) - 9; this.verso(e, sign(e.vx || 1) * 50, 60, 3, dt); if (e.y > f - 4) e.st = 'nascosta'; continue; } if (e.c < 0) { e.c = 2 + this.r() * 4; e.gx = (this.r() < .75 ? sign(e.vx || 1) : -sign(e.vx || 1)) * D.v; e.gy = (this.r() - .5) * D.v * .7; } const gx = e.gx ?? sign(e.vx || 1) * D.v; this.verso(e, gx, this.rotta(e, gx, e.gy || 0, D.r), 2, dt); }
    }
  }
  vicina(x) { let b = 0, m = 1e9; for (const l of this.lastre) for (const [q, d] of [[l.a, 1], [l.b, -1]]) { const v = abs(dx(x, q)); if (v < m) { m = v; b = { x: q, d }; } } return b; }
  murena(e, d, X, Y, dt) { const p = this.p, D = PREDE.murena, D0 = hypot(dx(e.x0, p.x), p.y - e.y0); if (e.st === 'calmo') { e.fuori += (0 - e.fuori) * min(1, dt * 3); if (D0 < 165 && e.c < 0 && p.y > 0) { e.st = 'punta'; e.c = .62 * this.C.avviso; e.a = atan2(p.y - e.y0, dx(e.x0, p.x)); this.dice('murena', e.x, e.y); } } else if (e.st === 'punta') { e.fuori += (.22 - e.fuori) * min(1, dt * 10); if (e.c < 0) { e.st = 'carica'; e.c = .3; e.preso = 0; } } else if (e.st === 'carica') { e.fuori = min(1, e.fuori + dt * 6); if (!e.preso && this.tocca(e.x, e.y, 12)) { e.preso = 1; if (p.tg < 4) this.ferisci(D.danno, 'morso', e.x, e.y); } if (e.c < 0) { e.st = 'stanco'; e.c = .9; } } else if (e.st === 'stanco' && e.c < 0) { e.st = 'calmo'; e.c = 2.4; } e.x = anello(e.x0 + cos(e.a) * 150 * e.fuori); e.y = e.y0 + sin(e.a) * 150 * e.fuori; }
  // predatori che caricano: puntano (si vede), partono diritti, poi restano senza fiato
  caccia(e, D, X, Y, d, dt) {
    const p = this.p; if (e.st === 'fugge') e.st = 'calmo'; if (e.st === 'calmo') { let vx = sign(e.vx || 1) * D.v, vy = 0; if (d < 430 && p.y > 10) { const sx = -X / d, sy = -Y / d; if (d > 230) { vx = sx * D.v * 1.35; vy = sy * D.v * 1.35; } else { vx = -sy * D.v * sign(e.id % 2 - .5); vy = sx * D.v * sign(e.id % 2 - .5); if (e.c < 0) { e.st = 'punta'; e.c = .85 * this.C.avviso; this.dice('punta', e.x, e.y, e.k); } } } this.verso(e, vx, this.rotta(e, vx, vy, D.r), 3, dt); }
    else if (e.st === 'punta') { const q = e.c > .22 * this.C.avviso; if (q) e.a = giro(e.a + clamp(giro(atan2(-Y + p.vy * .2, -X + p.vx * .2) - e.a), -6 * dt, 6 * dt)); e.vx *= exp(-dt * 5); e.vy *= exp(-dt * 5); if (e.c < 0) { e.st = 'carica'; e.c = .72; e.preso = 0; e.vx = cos(e.a) * D.corsa; e.vy = sin(e.a) * D.corsa; } }
    else if (e.st === 'carica') { e.x = anello(e.x + e.vx * dt); e.y = clamp(e.y + e.vy * dt, 12, this.fondo(e.x) - 14); if (!e.preso && this.tocca(e.x + cos(e.a) * D.r * .6, e.y + sin(e.a) * D.r * .6, 11)) { e.preso = 1; if (this.ferisci(D.danno, 'morso', e.x, e.y)) { p.vx += e.vx * .3; p.vy += e.vy * .3; } } if (e.c < 0) { e.st = 'stanco'; e.c = 2; } }
    else { this.verso(e, e.vx * .3, this.rotta(e, e.vx, 0, D.r), 1.6, dt); if (e.c < 0) { e.st = 'calmo'; e.c = 1.4 + this.r() * 1.4; } }
  }
  // ---------- barche: galleggiano, puntano, e da sotto si rovesciano
  barche(dt) {
    const p = this.p; for (const b of this.N) {
      const D = BARCHE[b.k] || CAPI[b.k], X = dx(b.x, p.x); b.t += dt; b.urto = max(0, b.urto - dt); b.fr += dt; b.wi = (b.wi || 0) + (-b.inc * 22 - (b.wi || 0) * 2.6 + sin(b.fr * 1.3) * .5) * dt; b.inc = clamp(b.inc + b.wi * dt, -.7, .7);
      if (b.giu) { b.giro += (PI * b.lg - b.giro) * min(1, dt * 2.4); if (b.t > 6) b.y += 26 * dt; if (b.y > 320) b.via = 1; continue; }
      const dist = { lancia: 40, arpione: 190, vedetta: 60, ostinata: 60 }[b.k], vuole = b.st === 'tira' ? 0 : abs(X) > dist ? sign(X) * D.v : b.vx * .9; b.vx += (clamp(vuole, -D.v, D.v) - b.vx) * min(1, dt * .9); for (const o of this.N) if (o !== b && !o.giu) { const q = dx(o.x, b.x); if (abs(q) < (b.lung + o.lung) / 2 + 30) b.vx += (q >= 0 ? 1 : -1) * 170 * dt; } const nx = anello(b.x + b.vx * dt); if (b.da !== undefined && (nx < b.da || nx > b.a_)) b.vx *= -.5; else b.x = nx; if (abs(b.vx) > 10) b.lato += (sign(b.vx) - b.lato) * min(1, dt * 3);
      this.attacca(b, X, dt); this.scafo(b, D);
    } if (this.N.some(b => b.via)) this.N = this.N.filter(b => !b.via);
  }
  attacca(b, X, dt) {
    const p = this.p, A = this.C.avviso; b.c -= dt; const vede = p.y > -200 && abs(X) < 520; if (this.giu || !this.tocco) return;
    if (b.st === 'calma') { if (b.c > 0 || !vede) return; if (b.k === 'arpione' || b.k === 'ostinata' && b.turno++ % 2) { if (p.y > 640) return; b.st = 'mira'; b.c = 1.15 * A; b.arma = 'arpione'; } else if (b.k === 'vedetta') { if (abs(X) > 230) return; b.st = 'mira'; b.c = .6 * A; b.arma = 'carica'; } else { if (abs(X) > 150 && b.k === 'lancia') return; b.st = 'mira'; b.c = .95 * A; b.arma = 'rete'; } this.dice('mira', b.x, 0, b.arma); }
    else if (b.st === 'mira') { if (b.arma === 'arpione' && b.c > .3 * A) { const o = this.bocchino(b), d = hypot(dx(o.x, p.x), p.y - o.y), t = d / 620 * this.C.mira; b.mira = atan2(p.y + p.vy * t - o.y, dx(o.x, p.x) + p.vx * t); if (b.mira < .06 && b.mira > -PI / 2) b.mira = .06; if (b.mira > PI - .06 || b.mira < -PI / 2) b.mira = PI - .06; } if (b.c < 0) { b.st = 'calma'; b.c = { arpione: 2.4, carica: 2.5, rete: 3.4 }[b.arma] * (.8 + A * .3); const o = this.bocchino(b); if (b.arma === 'arpione') this.T.push({ x: o.x, y: o.y, vx: cos(b.mira) * 620, vy: sin(b.mira) * 620, a: b.mira, l: 1.35, d: 15 }); else if (b.arma === 'rete') { const l = b.k === 'ostinata' ? sign(X || 1) * 150 : 0; this.R.push({ x: anello(b.x + l), y: 6, w: b.k === 'ostinata' ? 90 : 66, l: 7, fr: 0 }); } else for (const q of this.lv > 1 ? [-70, 70] : [0]) this.K.push({ k: 'carica', x: anello(b.x + q + clamp(X, -120, 120)), y: 4, fine: clamp(p.y + (this.r() - .5) * 80, 70, this.fondo(b.x) - 40), t: -1, r: 11 }); this.dice('lancia', o.x, o.y, b.arma); } }
  }
  bocchino(b) { const v = b.lato >= 0 ? 1 : -1; return { x: anello(b.x + v * b.lung * .36), y: -b.alt - 12 }; }
  scafo(b, D) {
    const p = this.p; if (p.y > 80 || p.y < -160 || b.urto > 0) return; const l2 = b.lung / 2; let q = null; for (const c of [this.bocca(), ...this.corpo()]) { const x = dx(b.x, c.x), y = c.y, h = b.alt * (1 - (x / l2) ** 4 * .8); if (abs(x) < l2 && y < h * .7 + c.r * .6 && y > -b.alt * .9 - c.r * .5) { q = { c, x, y, sotto: y > -b.alt * .15 }; break; } } if (!q) return;
    const v = q.sotto ? -p.vy : p.vy, forza = max(v, hypot(p.vx, p.vy) * .45) * this.S.urto * (.72 + p.s * .42); b.urto = .55; let ok = forza > 235; if (ok && b.lamiere) { const L_ = b.lamiere.find(o => !o.rotta && abs(o.x - q.x * (b.lato < 0 ? -1 : 1)) < 46 + 14 * p.s); if (q.sotto && L_) L_.rotta = 1; else ok = false; }
    if (q.sotto) { p.y = max(p.y, b.alt + 18 * p.s); p.vy = max(80, abs(p.vy) * .35); } else { p.vy = -abs(p.vy) * .4 - 90; p.vx += sign(q.x || 1) * 120; }
    b.wi += clamp(-q.x / l2 * 3.4 * min(1.4, forza / 300), -3.6, 3.6);
    if (!ok) { this.dice('sbatte', q.c.x, q.c.y, forza); return; } p.fiato = min(1, p.fiato + .2); b.m -= this.S.urto > 1.5 ? 2 : 1; this.dice('scafo', q.c.x, 0, forza); if (b.lamiere) { this.capo.vita--; if (this.capo.vita > 0) { this.guadagna(200, b.x, 0); this.casse(b, 3); return; } } if (b.m <= 0 || b.lamiere) this.rovescia(b, q.x);
  }
  casse(b, n) { for (let i = 0; i < n; i++) this.Q.push({ x: anello(b.x + (this.r() - .5) * b.lung), y: -30 - this.r() * 20, vx: (this.r() - .5) * 170, vy: -140 - this.r() * 130, l: 14, fr: this.r() * 6 }); }
  rovescia(b, x) { const D = BARCHE[b.k] || CAPI[b.k]; b.giu = 1; b.t = 0; b.lg = x > 0 ? -1 : 1; this.s.barche++; this.serie++; this.sc = 3; this.guadagna(D.pt, b.x, -20); this.casse(b, D.casse || 14); for (let i = 0; i < (D.gente || 5); i++) this.G.push({ gente: 1, x: anello(b.x + (i - 1) * 34), y: -34, vx: (i % 2 ? 1 : -1) * (70 + this.r() * 60), vy: -170 - this.r() * 90, l: 9, fr: this.r() * 6, c: i }); this.dice('rovescia', b.x, 0, b.k); if (this.capo?.barca === b) this.capoVinto(); }
  // ---------- sub con il fucile
  subs(dt) {
    const p = this.p; for (const u of this.U) { const X = dx(u.x, p.x), Y = p.y - u.y, d = hypot(X, Y) || 1; u.fr += dt * 4; u.c -= dt; if (u.su) { u.vy = max(-190, u.vy - 260 * dt); u.y += u.vy * dt; u.vx *= .97; if (u.y < 4) { u.via = 1; this.G.push({ gente: 1, x: u.x, y: 4, vx: sign(-X || 1) * 90, vy: 0, l: 7, fr: 0, c: 3 }); } continue; } u.a = giro(u.a + clamp(giro(atan2(Y, X) - u.a), -2.6 * dt, 2.6 * dt));
      if (u.st === 'mira') { u.vx *= exp(-dt * 3); u.vy *= exp(-dt * 3); u.x = anello(u.x + u.vx * dt); u.y += u.vy * dt; if (u.c > .28 * this.C.avviso) { const t = d / 560 * this.C.mira; u.mira = atan2(Y + p.vy * t, X + p.vx * t); } if (u.c < 0) { this.T.push({ x: anello(u.x + cos(u.mira) * 22), y: u.y + sin(u.mira) * 22, vx: cos(u.mira) * 560, vy: sin(u.mira) * 560, a: u.mira, l: 1.1, d: 12 }); this.dice('lancia', u.x, u.y, 'arpione'); u.st = 'calmo'; u.c = 2.6 + this.r(); } }
      else { const q = d > 300 ? 1 : d < 190 ? -1 : 0; u.vx += (X / d * 78 * q - u.vx) * min(1, dt * 2); u.vy += (this.rotta(u, X, Y / d * 78 * q, 20) - u.vy) * min(1, dt * 2); u.x = anello(u.x + u.vx * dt); u.y += u.vy * dt; if (u.c < 0 && d < 420 && p.y > 0 && this.tocco) { u.st = 'mira'; u.c = 1.1 * this.C.avviso; this.dice('mira', u.x, u.y, 'arpione'); } }
    } if (this.U.some(u => u.via)) this.U = this.U.filter(u => !u.via);
  }
  // ---------- reti, arpioni, cariche, casse, gente a mollo, inchiostro
  cose(dt) {
    const p = this.p; for (const r of this.R) { r.fr += dt; r.y += (r.fr < .4 ? 150 : 74) * dt; r.l -= dt; if (r.y > this.fondo(r.x) - 10) r.l = min(r.l, .5); if (!this.giu && p.salvo <= 0 && p.rete <= 0 && this.corpo().some(c => abs(dx(r.x, c.x)) < r.w * .8 && abs(c.y - r.y - 12) < 20 + c.r * .5)) { r.l = 0; p.rete = 2.1; this.ferisci(9, 'rete'); this.dice('rete', p.x, p.y); } } this.R = this.R.filter(r => r.l > 0);
    for (const q of this.T) { q.l -= dt; q.vx *= exp(-dt * .25); q.x = anello(q.x + q.vx * dt); q.y += q.vy * dt; if (q.y > this.fondo(q.x)) q.l = 0; else if (!this.giu && this.tocca(q.x, q.y, 3)) { q.l = 0; this.ferisci(q.d, 'arpione', q.x, q.y); } } this.T = this.T.filter(q => q.l > 0);
    for (const c of this.K) { if (c.k === 'carica' && c.t < 0) { c.y += 135 * dt; if (c.y >= c.fine) { c.t = .75 * this.C.avviso; this.dice('innesca', c.x, c.y); } } else if (c.k === 'mina') { c.fr += dt; if (c.t < 0 && !this.giu && this.tocca(c.x, c.y, 34)) { c.t = .7 * this.C.avviso; this.dice('innesca', c.x, c.y); } } if (c.t >= 0 && (c.t -= dt) <= 0) { c.via = 1; const R = c.k === 'mina' ? 135 : 118; this.dice('scoppio', c.x, c.y, R); if (this.tocca(c.x, c.y, R - 14)) { const d = hypot(dx(c.x, p.x), p.y - c.y) || 1; if (this.ferisci(c.k === 'mina' ? 24 : 20, 'scoppio')) { p.vx += dx(c.x, p.x) / d * 330; p.vy += (p.y - c.y) / d * 330; } } for (const f of this.F) if (hypot(dx(c.x, f.x), f.y - c.y) < R * 1.3) f.st = 5; for (const e of this.P) if (hypot(dx(c.x, e.x), e.y - c.y) < R) e.stor = 3; for (const u of this.U) if (hypot(dx(c.x, u.x), u.y - c.y) < R) u.su = 1; if (this.capo && !this.capo.D.barca && hypot(dx(c.x, this.capo.x), this.capo.y - c.y) < R + 40) this.feriscoCapo(2, this.capo.x, this.capo.y); } } if (this.K.some(c => c.via)) this.K = this.K.filter(c => !c.via);
    for (const q of this.Q) { q.l -= dt; if (q.y < 0) q.vy += GRAV * dt; else { if (q.vy > 60) q.vy = 60; q.vy += (12 - q.vy) * dt * 2; q.vx *= exp(-dt * 2); } q.x = anello(q.x + q.vx * dt); q.y += q.vy * dt; if (q.y > this.fondo(q.x) - 8) q.y = this.fondo(q.x) - 8; } this.Q = this.Q.filter(q => q.l > 0 && !q.via);
    for (const g of this.G) { g.l -= dt; if (!g.gente) { g.r += dt * 16; continue; } g.fr += dt * 7; if (g.y < 2 && g.vy !== 0) { g.vy += GRAV * dt; g.y += g.vy * dt; if (g.y >= 2) { g.y = 2; g.vy = 0; this.dice('splash', g.x, 0, 90); } } else { const X = dx(p.x, g.x); g.vx += ((X >= 0 ? 1 : -1) * 72 - g.vx) * dt * 2; } g.x = anello(g.x + g.vx * dt); } this.G = this.G.filter(g => g.l > 0);
  }
  // ---------- la grande creatura del mare
  arrivaCapo(da) {
    const k = this.D.capo, D = CAPI[k], p = this.p, v = ceil(D.vita * this.C.vitaCapo * (1 + this.capi * .25)), c = this.capo = { k, D, vita: da?.vita ?? v, max: v, st: 'arriva', c: 1.6, fr: 0, a: 0, vx: 0, vy: 0, colpo: 0, s: 0 }; const lato = p.vx > 0 ? 1 : -1; c.x = anello(p.x + lato * 720); c.y = clamp(p.y + 60, 130, this.fondo(c.x) - 120); c.a = lato > 0 ? PI : 0; this.dice('capo', c.x, c.y, k);
    if (D.barca) { const n = v, b = { id: this.id++, k, x: c.x, y: 0, vx: 0, lung: D.lung, alt: D.alt, inc: 0, giro: 0, lato: -lato, st: 'calma', c: 3, t: 0, fr: 0, m: 99, urto: 0, turno: 0, lamiere: [] }; for (let i = 0; i < n; i++) b.lamiere.push({ x: (i - (n - 1) / 2) * (330 / max(1, n - 1)), rotta: i >= c.vita ? 1 : 0 }); c.barca = b; this.N.push(b); }
    if (D.braccia) { c.y = min(this.fondo(c.x) - 160, max(320, p.y)); c.braccia = Array.from({ length: D.braccia }, (_, i) => ({ i, vita: da?.braccia?.[i] ?? 2, st: 'calmo', c: 1.6 + i * .9, tx: 0, ty: 0, ex: 0, ey: 0, k: 0 })); }
  }
  feriscoCapo(q, x, y) { const c = this.capo; if (!c || c.giu) return; c.vita -= q; c.colpo = .25; this.guadagna(120 * q, x, y); this.p.vita = min(100, this.p.vita + 5); this.dice('capoColpito', x, y, q); if (c.vita <= 0) this.capoVinto(); }
  capoVinto() { const c = this.capo; if (!c || c.giu) return; c.giu = 1; c.c = 0; this.s.capi++; this.capi++; this.guadagna(c.D.pt, c.x, c.y, 0); this.p.vita = 100; this.dice('capoVinto', c.x, c.y, c.k); if (!this.infinita) this.vinta = true; else { this.capoA = this.s.t + 100; } }
  muoviCapo(dt) {
    const c = this.capo, D = c.D, p = this.p; c.fr += dt; c.colpo = max(0, c.colpo - dt); c.morso = max(0, (c.morso || 0) - dt); if (c.giu) { c.c += dt; if (!D.barca) { c.vy += (34 - c.vy) * dt; c.vx *= exp(-dt); c.x = anello(c.x + c.vx * dt); c.y = min(this.fondo(c.x) - 30, c.y + c.vy * dt); } if (c.c > 5) this.capo = null; return; } if (D.barca) { c.x = c.barca.x; c.y = 0; return; }
    const X = dx(c.x, p.x), Y = p.y - c.y, d = hypot(X, Y) || 1, m = this.bocca(); if (D.braccia) return this.kraken(c, D, X, Y, d, m, dt); c.c -= dt;
    if (c.st === 'arriva') { this.verso(c, X / d * D.v * 1.5, this.rotta(c, X, Y / d * D.v, D.r), 2, dt); if (c.c < 0 && d < 420) { c.st = 'gira'; c.c = 1.2; c.s = 0; } }
    else if (c.st === 'gira') { let gx, gy; if (D.sotto) { gx = X; gy = min(this.fondo(p.x) - 90, p.y + 300) - c.y; } else { const l = c.lato ||= 1, q = atan2(-Y, -X) + .9 * l; gx = X + cos(q) * 290; gy = Y + sin(q) * 290; } const l = hypot(gx, gy) || 1, v = D.v * min(1.6, l / 120); this.verso(c, gx / l * v, this.rotta(c, gx, gy / l * v, D.r), 3, dt); if (c.c < 0 && d < 480 && p.y > -60) { c.st = 'punta'; c.c = D.punta * this.C.avviso; this.dice('punta', c.x, c.y, c.k); } }
    else if (c.st === 'punta') { if (c.c > .2 * this.C.avviso) c.a = giro(c.a + clamp(giro(atan2(Y + p.vy * .28 * this.C.mira, X + p.vx * .28 * this.C.mira) - c.a), -5 * dt, 5 * dt)); this.fermaCapo(c, dt); if (c.c < 0) { c.st = 'carica'; c.c = .85; c.preso = 0; c.vx = cos(c.a) * D.corsa; c.vy = sin(c.a) * D.corsa; this.dice('caricaCapo', c.x, c.y, c.k); } }
    else if (c.st === 'carica') { c.x = anello(c.x + c.vx * dt); c.y += c.vy * dt; const f = this.fondo(c.x) - D.r * .7; if (c.y > f) { c.y = f; c.c = min(c.c, .1); this.dice('sabbia', c.x, c.y, 300); } if (c.y < 20) { c.vy += GRAV * 1.6 * dt; if (!c.fuori) { c.fuori = 1; this.dice('splash', c.x, 0, 500); if (this.lastra(c.x)) { const l = this.lastra(c.x); this.lastre.splice(this.lastre.indexOf(l), 1); this.dice('ghiaccio', c.x, 0, 500); } } } else if (c.fuori && c.vy > 0) { c.fuori = 0; this.dice('splash', c.x, 0, 500); c.c = min(c.c, .15); } c.a = atan2(c.vy, c.vx); const L2 = D.lung * .42; if (!c.preso && this.tocca(c.x + cos(c.a) * L2, c.y + sin(c.a) * L2, D.r * .6)) { c.preso = 1; if (this.ferisci(D.danno, 'capo', p.x, p.y)) { p.vx += c.vx * .45; p.vy += c.vy * .45; } } if (c.c < 0 && c.y > 24) { c.fuori = 0; c.s++; if (c.s < D.serie) { c.st = 'punta'; c.c = D.punta * this.C.avviso; this.dice('punta', c.x, c.y, c.k); } else { c.st = 'stanco'; c.c = D.rec * (.75 + this.C.avviso * .3); c.s = 0; c.lato = this.r() < .5 ? 1 : -1; this.dice('capoStanco', c.x, c.y); } } }
    else { this.verso(c, cos(c.a) * 45, this.rotta(c, cos(c.a), sin(c.a) * 20, D.r), 2.2, dt); if (c.c < 0) { c.st = 'gira'; c.c = .9 + this.r() * .9; } }
    // si morde il corpo, tranne la testa mentre punta o carica
    if (c.morso <= 0 && c.st !== 'arriva') { const l = D.lung / 2; for (const q of c.st === 'stanco' ? [.3, .1, -.15, -.4, -.7] : [-.3, -.55, -.8]) if (hypot(dx(m.x, c.x + cos(c.a) * l * q), c.y + sin(c.a) * l * q - m.y) < m.r + D.r * (1 - abs(q) * .55)) { c.morso = .5; p.bocca = 1; this.feriscoCapo(1, m.x, m.y); break; } }
  }
  fermaCapo(c, dt) { c.vx *= exp(-dt * 4); c.vy *= exp(-dt * 4); c.x = anello(c.x + c.vx * dt); c.y = clamp(c.y + c.vy * dt, 60, this.fondo(c.x) - c.D.r); }
  kraken(c, D, X, Y, d, m, dt) {
    const p = this.p, vive = c.braccia.filter(b => b.vita > 0), nudo = !vive.length; const vx = d > 330 ? X / d * D.v * 2.4 : nudo && d < 260 ? -X / d * D.v * 3 : 0, vy = d > 330 ? Y / d * D.v * 2.4 : nudo && d < 260 ? -Y / d * D.v * 2 : sin(c.fr) * 14; c.vx += (vx - c.vx) * dt * 1.5; c.vy += (vy - c.vy) * dt * 1.5; c.x = anello(c.x + c.vx * dt); c.y = clamp(c.y + c.vy * dt, 170, this.fondo(c.x) - 90); c.nudo = nudo;
    let attivi = c.braccia.filter(b => b.st === 'punta' || b.st === 'colpo').length; for (const b of c.braccia) { b.c -= dt; if (b.vita <= 0) { b.k = max(.12, b.k - dt); continue; } const ra = { x: c.x + (b.i - 1.5) * 34, y: c.y + 40 };
      if (b.st === 'calmo') { b.k += (.46 - b.k) * min(1, dt * 3); if (b.c < 0 && d < 400 && attivi < (this.lv ? 2 : 1) && this.tocco) { b.st = 'punta'; b.c = D.punta * this.C.avviso; attivi++; this.dice('punta', c.x, c.y, 'kraken'); } if (b.st !== 'punta') { b.tx = (b.i - 1.5) * 130; b.ty = 260 + sin(c.fr * 1.4 + b.i) * 30; } }
      else if (b.st === 'punta') { b.k = max(.16, b.k - dt); if (b.c > .22 * this.C.avviso) { b.tx = dx(ra.x, p.x + p.vx * .25 * this.C.mira); b.ty = p.y + p.vy * .25 * this.C.mira - ra.y; const l = hypot(b.tx, b.ty) || 1, q = clamp(l * 1.15, 200, 430); b.tx *= q / l; b.ty *= q / l; } if (b.c < 0) { b.st = 'colpo'; b.c = .3; b.preso = 0; this.dice('frustata', c.x, c.y); } }
      else if (b.st === 'colpo') { b.k = min(1, b.k + dt * 5); if (!b.preso && this.bracciaTocca(ra, b, 13)) { b.preso = 1; this.ferisci(D.danno, 'capo'); } if (b.c < 0) { b.st = 'teso'; b.c = 1.5 * (.6 + this.C.avviso * .4); } }
      else if (b.st === 'teso') { b.k = 1; if (b.c < 0) { b.st = 'calmo'; b.c = 1 + this.r() * 1.6; } } b.ex = ra.x + b.tx * b.k; b.ey = ra.y + b.ty * b.k; b.rx = ra.x; b.ry = ra.y;
      if (c.morso <= 0 && (b.st === 'teso' || b.st === 'calmo')) for (const q of [.55, .75, .92, 1]) if (hypot(dx(m.x, ra.x + b.tx * b.k * q), ra.y + b.ty * b.k * q - m.y) < m.r + 13) { c.morso = .4; b.vita--; p.bocca = 1; c.colpo = .2; p.vita = min(100, p.vita + 6); this.guadagna(150, m.x, m.y); this.dice('capoColpito', m.x, m.y, 1); if (b.vita <= 0) this.dice('braccio', b.ex, b.ey); else { b.st = 'calmo'; b.c = 1.2; } break; } }
    if (nudo && c.morso <= 0 && hypot(dx(m.x, c.x), (c.y - 20 - m.y) * .8) < m.r + D.r * .8) { c.morso = .55; p.bocca = 1; this.feriscoCapo(1, m.x, m.y); }
  }
  bracciaTocca(ra, b, r) { for (const q of [.4, .6, .8, 1]) if (this.tocca(anello(ra.x + b.tx * b.k * q), ra.y + b.ty * b.k * q, r)) return true; return false; }
  // ---------- chi arriva, e quando
  regia(dt) {
    const s = this.s, r = this.r, D = this.D, C = this.C, p = this.p; if (!this.tocco) return;
    if ((this.attesa -= dt) < 0) { this.attesa = .8; for (const [k, n, q] of D.banchi) if (this.B.filter(b => b.k === k).length < n) this.branco(k, q); for (const [k, n] of D.soli) if ((k === 'mina' ? this.K : this.P).filter(e => e.k === k).length < n && r() < .5) this.nasce(k); }
    if (!this.capo && s.t > this.capoA && (p.tg >= 3 || s.t > this.capoA + 45)) this.arrivaCapo();
    if ((this.prossimo -= dt) > 0) return; this.prossimo = 1.4; const all = min(C.tetto, C.base + s.t * C.cresce + this.capi * .8) * (this.capo && !this.capo.giu ? .3 : 1); let c = 0; for (const b of this.N) if (!b.giu) c += BARCHE[b.k]?.costo || 0; c += this.U.length * 1.2; for (const e of this.P) if (e.inviato) c += 1.3;
    const lim = Math.min(D.nemici.length, 1 + floor(s.t / 26) + this.lv), k = D.nemici[floor(r() * lim)], costo = BARCHE[k]?.costo || 1.3; if (c + costo > all) return; const lato = r() < .5 ? -1 : 1, x = anello(p.x + lato * (900 + r() * 260));
    if (k === 'sub') { this.U.push({ id: this.id++, x, y: clamp(p.y + (r() - .5) * 160, 70, this.fondo(x) - 60), vx: 0, vy: 0, a: lato > 0 ? PI : 0, st: 'calmo', c: 1.4, fr: 0, mira: 0 }); }
    else if (BARCHE[k]) { const B = BARCHE[k]; let da, a_; if (this.lastre.length) { const O = this.lastre.map((l, i) => { const n = this.lastre[i + 1]; return n ? [l.b, n.a] : null; }).filter(o => o && o[1] - o[0] > B.lung + 80 && abs(dx(p.x, (o[0] + o[1]) / 2)) > 520); if (!O.length) return; const o = O.sort((u, v) => abs(dx(p.x, u[0])) - abs(dx(p.x, v[0])))[0]; da = o[0] + B.lung / 2; a_ = o[1] - B.lung / 2; } this.N.push({ id: this.id++, k, x: da !== undefined ? (da + a_) / 2 : x, y: 0, vx: 0, lung: B.lung, alt: B.alt, inc: 0, giro: 0, lato: -lato, st: 'calma', c: 1.2, t: 0, fr: r() * 9, m: B.m, urto: 0, da, a_ }); }
    else { const e = this.nasce(k, 800); e.x = x; e.inviato = 1; }
    this.dice('arriva', x, 0, k);
  }
}
