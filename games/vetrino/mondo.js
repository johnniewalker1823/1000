// Le regole della partita, uguali per tutti: chi mangia chi, quanto si corre, come ci si divide e ci si riunisce. Nessun disegno.
// Un corpo di massa m è un cerchio di raggio √m. Le fonti di ogni regola sono in ELENCO.md.
import { rng, clamp } from '../../js/util.js';
import { CARATTERI } from './personaggi.js';
import { ARENE } from './arene.js';
import { Testa } from './testa.js';
const { cos, sin, hypot, PI, min, max, abs, sqrt, floor, exp, ceil } = Math;
export const INIZIO = 20, PIU = 1.25, VEL = 75, SLANCIO = 2.6, CALO = .002, PEZZI = 16, DIVIDE = 36, ESPELLE = 36, COSTO = 18, GOCCIA = 13, RICCIO = 100, SCOPPIA = 133, PASTI = 7, FONTE = 200, RIUNISCE = 30, RIUNISCE_M = .0233; // PIU: quante volte bisogna essere più grandi per mangiare
export const PESA = 500; // più un corpo è grande, più in fretta cala: così nessuno riempie da solo il vetrino
export const PARTENZA = [36, 28, 20]; // chi gioca, per livello: chi comincia trova subito qualcuno più piccolo
export const DURATA = 360, ASCIUGA = 360, SVISTA = 16000, PARTE = .1; // SVISTA: unità quadrate che si vedono sullo schermo alla taglia di partenza. PARTE: a squadre si vince solo se chi gioca ha almeno questa parte della massa della squadra (sua o regalata)
const LATO = { tempo: 300, squadre: 345, asciuga: 360, sempre: 310 }, QUANTI = { tempo: 13, squadre: 14, asciuga: 14, sempre: 11 }, DENSO = .0044;
export const TAPPE = [300, 650, 1100, 1650, 2300]; export const tappa = n => TAPPE[n] ?? 2300 + (n - 4) * 800; // «Senza fine»: a queste masse il vetrino si allarga
export const raggio = m => sqrt(m), velocita = m => VEL * m ** -.2245, balzo = () => 78; // balzo: quanto lontano arriva la metà lanciata, uguale a ogni grandezza. SLANCIO: quanto in fretta si spegne
const modo_ = o => o.modo !== 'asciuga', FISSI = CARATTERI.filter(c => !c.pas).length, PASSANO = CARATTERI.length - FISSI; // chi va e viene: come in una partita già cominciata, c'è sempre qualcuno appena arrivato
export class Mondo {
  // o: { modo: tempo | squadre | asciuga | sempre, lv: 0-2, arena, seme, chi: caratteri (facoltativo) }
  constructor(o, S) {
    this.o = o; this.modo = o.modo; this.lv = o.lv; this.r = rng(o.seme); const A = this.A = ARENE[o.arena], L = LATO[o.modo]; this.w = S?.w ?? L * A.w; this.h = S?.h ?? L * A.h; this.t = 0; this.tic = 0; this.ev = []; this.P = []; this.ricci = []; this.gocce = []; this.fine = null; this.tappa = 0; this.nid = 1; this.foto = []; this.usciti = 0; this.una = o.modo === 'asciuga' || o.modo === 'sempre';
    this.cx = []; this.cy = []; this.ck = []; this.cs = []; this.vuoti = []; this.G = 14; this.griglia();
    if (S) return this.rimetti(S);
    const n = o.quanti ?? QUANTI[o.modo], chi = o.chi || this.r.shuffle([...Array(FISSI).keys()]).slice(0, n); this.P.push(this.nuovo(0, -1, 1)); chi.forEach((k, i) => this.P.push(this.nuovo(i + 1, k, o.modo === 'squadre' ? 1 + floor((i + 1) / 5) : i + 2))); if (modo_(o) && !o.quanti && !o.chi) for (let i = 0; i < PASSANO; i++) { const id = this.P.length, p = this.nuovo(id, FISSI + i, o.modo === 'squadre' ? 1 + i % 3 : id + 1); p.pas = 1; this.P.push(p); }
    for (let i = 0; i < this.quantiRicci(); i++) this.nuovoRiccio(); for (let i = 0; i < A.fonti; i++) this.nuovoRiccio(true); this.riempi(this.quantoCibo()); for (const p of this.P) this.nasci(p); this.ev.length = 0; if (modo_(o)) this.giaIniziata();
  }
  // si entra in un vetrino già abitato: chi è cresciuto da un po', e chi va e viene (resta poco, quindi è quasi sempre piccolo)
  giaIniziata() { const L = this.r.shuffle(this.P.filter(p => p.id && !p.pas)), n = L.length; L.forEach((p, i) => { p.C[0].m = p.massa = p.max = INIZIO * 3 ** (i / max(1, n - 1)); }); this.P.filter(p => p.pas).forEach((p, i, A) => { p.via = this.t + 6 + i * 40 / A.length; p.C[0].m = p.massa = p.max = 20 + this.r() * 22; }); }
  // chi va e viene: a un certo punto lascia il vetrino. Il corpo resta fermo, poi si scioglie
  passanti() { for (const p of this.P) if (p.pas && p.vivo && this.t > p.via) { p.dx = p.dy = 0; if (this.t > p.via + 7) this.muore(p, null, 'esce'); } }
  get io() { return this.P[0]; }
  nuovo(id, k, t) { const p = { id, k, t, C: [], dx: 0, dy: 0, vivo: false, massa: 0, max: 0, catture: 0, morti: 0, dato: 0, vita: 0, rinasce: 0, attesa: 0, da: null, posto: 0, X: 0, Y: 0, testa: null }; if (k >= 0) p.testa = new Testa(p, CARATTERI[k], this.livelloDi(), floor(this.r() * 1e9)); return p; }
  quantiRicci() { return Math.round(this.A.ricci * LATO[this.modo] ** 2 / 175000); } // i numeri di arene.js valgono per un vetrino largo 420
  livelloDi() { return this.modo === 'sempre' ? min(2.3, this.lv + this.tappa * .45) : this.lv; }
  amici(p, q) { return p.t === q.t; }
  // metà del lato del riquadro che si vede: la stessa formula dello schermo di chi gioca, per tutti
  static zoom(p) { let s = 0; for (const c of p.C) s += sqrt(c.m); return s ? min(1, (4.47 / s)) ** .4 : 1; }
  vista(p) { return sqrt(SVISTA) / 2 / Mondo.zoom(p); }
  // ---------- cibo: su una griglia, così anche con mille alghe si cerca solo lì vicino
  griglia() { this.gw = ceil(this.w / this.G); this.gh = ceil(this.h / this.G); this.B = Array.from({ length: this.gw * this.gh }, () => []); for (let i = 0; i < this.cx.length; i++) if (this.ck[i] >= 0) this.B[this.cs[i] = this.dove(this.cx[i], this.cy[i])].push(i); }
  dove(x, y) { return clamp(floor(y / this.G), 0, this.gh - 1) * this.gw + clamp(floor(x / this.G), 0, this.gw - 1); }
  quantoCibo() { return floor(this.w * this.h * DENSO * this.A.cibo); }
  metti(x, y, k) { x = clamp(x, 2, this.w - 2); y = clamp(y, 2, this.h - 2); const i = this.vuoti.length ? this.vuoti.pop() : this.cx.length; this.cx[i] = x; this.cy[i] = y; this.ck[i] = k; this.B[this.cs[i] = this.dove(x, y)].push(i); return i; }
  togli(i) { const b = this.B[this.cs[i]], j = b.indexOf(i); b[j] = b[b.length - 1]; b.pop(); this.ck[i] = -1; this.vuoti.push(i); }
  riempi(n) { for (let i = 0; i < n; i++) { const [x, y] = this.punto(); this.metti(x, y, floor(this.r() * 6)); } }
  get cibo() { return this.cx.length - this.vuoti.length; }
  // un punto a caso, dentro l'acqua che resta
  punto(b = 4) { for (let i = 0; i < 20; i++) { const x = b + this.r() * (this.w - 2 * b), y = b + this.r() * (this.h - 2 * b); if (this.modo !== 'asciuga' || hypot(x - this.w / 2, y - this.h / 2) < this.acqua - 4) return [x, y]; } return [this.w / 2, this.h / 2]; }
  // «La goccia si asciuga»: il raggio dell'acqua che resta
  get acqua() { const R = hypot(this.w, this.h) / 2; return R * (1 - clamp((this.t - 45) / (ASCIUGA - 45), 0, 1)) ** .85; }
  nuovoRiccio(fonte) { const r = this.r; let b = null, bv = -1e9; for (let i = 0; i < 12; i++) { const [x, y] = this.punto(24); let v = 1e9; for (const s of this.ricci) v = min(v, hypot(s.x - x, s.y - y)); for (const p of this.P) for (const c of p.C) v = min(v, hypot(c.x - x, c.y - y) - sqrt(c.m) - 6); if (v > bv) { bv = v; b = [x, y]; } } this.ricci.push({ id: this.nid++, x: b[0], y: b[1], m: fonte ? FONTE : RICCIO, vx: 0, vy: 0, n: 0, fonte: !!fonte, a: r() * 6, sputa: 0, debito: 0 }); }
  // si entra lontano da chi potrebbe mangiare subito
  nasci(p) { let b = null, bv = -1e9; for (let i = 0; i < 24; i++) { const [x, y] = this.punto(12); let v = 200; for (const q of this.P) if (q !== p && q.vivo) for (const c of q.C) v = min(v, hypot(c.x - x, c.y - y) - sqrt(c.m) * 2); for (const s of this.ricci) if (s.fonte) v = min(v, hypot(s.x - x, s.y - y) - 14); if (v > bv) { bv = v; b = [x, y]; } } const m0 = p.k < 0 && modo_(this.o) ? PARTENZA[this.lv] : INIZIO; p.C = [this.pezzo(b[0], b[1], m0)]; p.vivo = true; p.nato = this.t; p.massa = m0; p.X = b[0]; p.Y = b[1]; p.max = max(p.max, INIZIO); p.dx = p.dy = 0; p.via = this.t + 30 + this.r() * 25; p.testa?.nata?.(this); this.ev.push({ t: 'nasce', p, x: b[0], y: b[1] }); }
  pezzo(x, y, m) { return { id: this.nid++, x, y, m, vx: 0, vy: 0, bx: 0, by: 0, u: 0, eta: 0 }; } // b: lo slancio; u: quanto manca prima di potersi riunire
  attendeUnione(m) { return RIUNISCE + m * RIUNISCE_M; }
  // ---------- le due azioni
  dividi(p) {
    if (!p.vivo || p.C.length >= PEZZI) return false; const l = hypot(p.dx, p.dy); let fatto = false; const [ax, ay] = l > .01 ? [p.dx / l, p.dy / l] : p.guarda || [1, 0];
    for (const c of [...p.C].sort((a, b) => b.m - a.m)) { if (c.m < DIVIDE || p.C.length >= PEZZI) continue; c.m /= 2; const n = this.lancia(p, c, c.m, ax, ay, balzo(c.m * 2)); c.u = n.u = this.attendeUnione(c.m); fatto = true; } if (fatto) this.ev.push({ t: 'divide', p, x: p.X, y: p.Y }); return fatto;
  }
  lancia(p, c, m, ax, ay, d) { const n = this.pezzo(c.x + ax * .5, c.y + ay * .5, m); n.bx = ax * d * SLANCIO; n.by = ay * d * SLANCIO; p.C.push(n); return n; }
  espelli(p) {
    if (!p.vivo) return false; const l = hypot(p.dx, p.dy), [ax, ay] = l > .01 ? [p.dx / l, p.dy / l] : p.guarda || [1, 0]; let fatto = false; for (const c of p.C) { if (c.m < ESPELLE) continue; c.m -= COSTO; const r = sqrt(c.m), k = (this.r() - .5) * .12, X = ax * cos(k) - ay * sin(k), Y = ay * cos(k) + ax * sin(k); this.gocce.push({ id: this.nid++, x: c.x + X * (r + 2), y: c.y + Y * (r + 2), bx: X * 203, by: Y * 203, da: p.id, eta: 0 }); fatto = true; } if (fatto) this.ev.push({ t: 'espelle', p, x: p.X, y: p.Y }); return fatto;
  }
  scoppia(p, c, s) {
    c.m += s.m; const n = PEZZI - p.C.length; if (n > 0) { const k = min(n, floor(c.m / 22)), q = min(c.m * .5 / k, 60), a0 = this.r() * 6.3; for (let i = 0; i < k; i++) { const a = a0 + i / k * PI * 2, e = this.lancia(p, c, q, cos(a), sin(a), balzo() * (.55 + this.r() * .45)); e.u = this.attendeUnione(e.m); c.m -= q; } c.u = this.attendeUnione(c.m); } this.ev.push({ t: 'scoppia', p, x: s.x, y: s.y, fonte: s.fonte, n });
  }
  // ---------- un sessantesimo di secondo
  passo(dt) {
    if (this.fine) return; this.t += dt; this.tic++; if (this.tic % 3 === 1) this.scatta(); for (const p of this.P) if (p.vivo && p.testa && !(p.pas && this.t > p.via)) p.testa.pensa(this, dt); if (this.tic % 6 === 0) this.passanti();
    for (const p of this.P) { if (p.vivo) this.muovi(p, dt); else if (this.t >= p.rinasce && !this.una) this.nasci(p); else if (this.modo === 'sempre' && p.id && this.t >= p.rinasce) this.nasci(p); }
    this.muoviGocce(dt); this.muoviRicci(dt); this.mangiaSparsi(); this.mangiaCorpi(); this.conta(dt);
  }
  muovi(p, dt) {
    const C = p.C, l = hypot(p.dx, p.dy), n = C.length; if (l > .05) p.guarda = [p.dx / l, p.dy / l]; const lungo = 40 + (n > 1 ? p.largo || 0 : 0), TX = p.X + p.dx * lungo, TY = p.Y + p.dy * lungo, e = 1 - exp(-dt * 9), s = exp(-dt * SLANCIO), cala = CALO * (1 + this.tappa * .4); // «Senza fine»: più il vetrino è largo, più in fretta si cala, tutti
    for (const c of C) {
      const v = velocita(c.m); let x = p.dx, y = p.dy; if (n > 1) { x = TX - c.x; y = TY - c.y; const d = hypot(x, y); if (l > .05) { x *= min(1, l) / d; y *= min(1, l) / d; } else { const k = min(1, d / 12) / (d || 1); x *= k; y *= k; } } // ogni pezzo va verso lo stesso punto: andando si ritrovano vicini
      c.vx += (x * v - c.vx) * e; c.vy += (y * v - c.vy) * e; c.x += (c.vx + c.bx) * dt; c.y += (c.vy + c.by) * dt; c.bx *= s; c.by *= s; c.eta += dt; if (c.u > 0) c.u -= dt; c.m = max(min(c.m, INIZIO), c.m - c.m * cala * (1 + c.m / PESA) * dt);
    }
    if (n > 1) for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
      const a = C[i], b = C[j], dx = b.x - a.x, dy = b.y - a.y, ra = sqrt(a.m), rb = sqrt(b.m), d = hypot(dx, dy) || .01; if (d > ra + rb) continue;
      if (a.u <= 0 && b.u <= 0) { if (d < max(ra, rb) - min(ra, rb) * .35) { const g = a.m >= b.m ? a : b, q = g === a ? b : a; g.m += q.m; this.ev.push({ t: 'unisce', p, x: q.x, y: q.y, m: q.m, c: g }); C.splice(C.indexOf(q), 1); i = -1; break; } const k = 7 * dt / d; const q = b.m / (a.m + b.m); a.x += dx * k * q; a.y += dy * k * q; b.x -= dx * k * (1 - q); b.y -= dy * k * (1 - q); } // pronti: si attirano piano
      else if (a.eta > .3 && b.eta > .3) { const o = (ra + rb - d) * min(1, dt * 14) / d, q = b.m / (a.m + b.m); a.x -= dx * o * q; a.y -= dy * o * q; b.x += dx * o * (1 - q); b.y += dy * o * (1 - q); }
    }
    let M = 0, X = 0, Y = 0; const secco = this.modo === 'asciuga' ? this.acqua : 0; for (const c of C) { const b = min(sqrt(c.m) * .5, 14); c.x = clamp(c.x, b, this.w - b); c.y = clamp(c.y, b, this.h - b); if (secco !== 0 || this.modo === 'asciuga') { const f = hypot(c.x - this.w / 2, c.y - this.h / 2) - secco; c.fuori = f > 0; if (f > 0) c.m -= (2 + c.m * .05) * dt; } M += c.m; X += c.x * c.m; Y += c.y * c.m; }
    if (this.modo === 'asciuga') { for (let i = C.length; i--;) if (C[i].m < 9) C.splice(i, 1); if (!C.length) return this.muore(p, null, 'secco'); }
    p.X = X / M; p.Y = Y / M; let L = 0; for (const c of C) L = max(L, hypot(c.x - p.X, c.y - p.Y) + (C.length > 1 ? sqrt(c.m) : 0)); p.largo = L; p.massa = M; p.max = max(p.max, M);
  }
  muoviGocce(dt) {
    const s = exp(-dt * SLANCIO), G = this.gocce; for (let i = G.length; i--;) { const e = G[i]; e.eta += dt; if (abs(e.bx) + abs(e.by) > .3) { e.x = clamp(e.x + e.bx * dt, 3, this.w - 3); e.y = clamp(e.y + e.by * dt, 3, this.h - 3); e.bx *= s; e.by *= s; }
      for (const v of this.ricci) if (hypot(v.x - e.x, v.y - e.y) < sqrt(v.m) + 1) { G.splice(i, 1); const l = hypot(e.bx, e.by) || 1; if (v.fonte) { v.vx += e.bx / l * 16; v.vy += e.by / l * 16; } else { v.n++; v.m += 3; this.ev.push({ t: 'nutre', x: v.x, y: v.y, s: v }); if (v.n >= PASTI && this.ricci.length < 60) { v.n = 0; v.m = RICCIO; const n = { ...v, id: this.nid++, x: v.x + e.bx / l * 4, y: v.y + e.by / l * 4, vx: e.bx / l * 260, vy: e.by / l * 260, a: 0, da: e.da }; this.ricci.push(n); this.ev.push({ t: 'lancia', x: v.x, y: v.y, p: this.P[e.da] }); } } break; }
    } if (G.length > 260) G.splice(0, G.length - 260);
  }
  muoviRicci(dt) {
    const s = exp(-dt * 3); for (const v of this.ricci) { if (abs(v.vx) + abs(v.vy) > .3) { v.x = clamp(v.x + v.vx * dt, 11, this.w - 11); v.y = clamp(v.y + v.vy * dt, 11, this.h - 11); v.vx *= s; v.vy *= s; } if (v.fonte && (v.sputa -= dt) <= 0) { const vicino = this.B[this.dove(v.x, v.y)].length < 12; v.sputa = v.debito > 0 ? .06 : .55; if (v.debito > 0) v.debito--; if (vicino || v.debito > 0) { const a = this.r() * 6.3, d = 15 + this.r() * 26; this.metti(v.x + cos(a) * d, v.y + sin(a) * d, 6); } } }
    if (this.tic % 60 === 0) { const c = this.ricci.filter(v => !v.fonte).length, f = this.ricci.length - c, q = this.modo === 'asciuga' ? clamp(this.acqua / 200, 0, 1) : 1; if (this.modo === 'asciuga') this.ricci = this.ricci.filter(v => hypot(v.x - this.w / 2, v.y - this.h / 2) < this.acqua + 20); if (c < this.quantiRicci() * q) this.nuovoRiccio(); if (f < this.A.fonti * q) this.nuovoRiccio(true); }
    // il cibo ricresce piano
    this.cresce = (this.cresce || 0) + dt * (modo_(this.o) ? 21 : 15) * this.A.cibo * (this.w * this.h / 185000); const manca = this.quantoCibo() - this.cibo; while (this.cresce > 1) { this.cresce--; if (manca > 0) { const [x, y] = this.punto(); this.metti(x, y, floor(this.r() * 6)); } }
    if (this.modo === 'asciuga' && this.tic % 30 === 0) { const R = this.acqua; for (let i = 0; i < this.cx.length; i++) if (this.ck[i] >= 0 && hypot(this.cx[i] - this.w / 2, this.cy[i] - this.h / 2) > R + 6) this.togli(i); }
  }
  mangiaSparsi() {
    const G = this.G; for (const p of this.P) { if (!p.vivo) continue; for (let ci = 0; ci < p.C.length; ci++) {
      const c = p.C[ci], r = sqrt(c.m), x0 = max(0, floor((c.x - r) / G)), x1 = min(this.gw - 1, floor((c.x + r) / G)), y0 = max(0, floor((c.y - r) / G)), y1 = min(this.gh - 1, floor((c.y + r) / G)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = this.B[y * this.gw + x]; for (let j = b.length; j--;) { const i = b[j], dx = this.cx[i] - c.x, dy = this.cy[i] - c.y; if (dx * dx + dy * dy < r * r) { this.ev.push({ t: 'cibo', p, c, x: this.cx[i], y: this.cy[i], k: this.ck[i] }); this.togli(i); c.m += 1; } } }
      if (c.m > GOCCIA * PIU) for (let i = this.gocce.length; i--;) { const e = this.gocce[i]; if (e.da === p.id && e.eta < .35) continue; if (hypot(e.x - c.x, e.y - c.y) < r) { this.gocce.splice(i, 1); c.m += GOCCIA; if (e.da !== p.id && this.amici(p, this.P[e.da])) this.P[e.da].dato += GOCCIA; this.ev.push({ t: 'goccia', p, c, x: e.x, y: e.y, da: this.P[e.da] }); } }
      for (let i = this.ricci.length; i--;) { const s = this.ricci[i], d = hypot(s.x - c.x, s.y - c.y), rs = sqrt(s.m); if (d > r + rs) continue; if ((s.fonte ? c.m > FONTE : c.m > SCOPPIA && c.m > s.m * PIU) && d < r - rs * .4) { this.ricci.splice(i, 1); this.scoppia(p, c, s); break; } if (s.fonte && c.m < FONTE && d < rs - min(r, rs) * .3) { p.C.splice(ci--, 1); s.debito += floor(c.m); this.ev.push({ t: 'preso', p, x: c.x, y: c.y, m: c.m, s }); if (!p.C.length) this.muore(p, null, 'fonte'); break; } }
    } }
  }
  mangiaCorpi() {
    const L = this.L ||= []; L.length = 0; for (const p of this.P) if (p.vivo) for (const c of p.C) { c.p = p; c.r = sqrt(c.m); L.push(c); } L.sort((a, b) => a.x - a.r - b.x + b.r); for (let i = 0; i < L.length; i++) { const a = L[i]; if (a.morto) continue; const dx = a.x + a.r; for (let j = i + 1; j < L.length; j++) { const b = L[j]; if (b.x - b.r > dx) break; if (b.morto || b.p.t === a.p.t) continue; const g = a.m >= b.m ? a : b, q = g === a ? b : a; if (g.m < q.m * PIU) continue; const X = a.x - b.x, Y = a.y - b.y, R = g.r - q.r * .4; if (X * X + Y * Y > R * R) continue; q.morto = true; g.m += q.m; const p = q.p; p.C.splice(p.C.indexOf(q), 1); g.p.mangiato = (g.p.mangiato || 0) + q.m; this.ev.push({ t: 'mangia', p: g.p, c: g, chi: p, x: q.x, y: q.y, m: q.m, tutto: !p.C.length }); if (!p.C.length) { g.p.catture++; this.muore(p, g.p, 'mangia'); } if (a.morto) break; } }
  }
  muore(p, da, come) {
    p.vivo = false; p.morti++; p.C.length = 0; p.vita = this.t - p.nato; p.piu = max(p.piu || 0, p.vita); p.ultima = p.massa; p.massa = 0; p.da = da; p.come = come; p.attesa = p.k < 0 ? 4 : 2 + this.r() * 5; p.rinasce = this.una && (p.k < 0 || this.modo === 'asciuga') ? 1e9 : this.t + p.attesa; if (this.modo === 'asciuga') p.posto = this.P.filter(q => q.vivo).length + 1; this.ev.push({ t: 'muore', p, da, come, x: p.X, y: p.Y }); da?.testa?.festa?.();
  }
  conta(dt) {
    const io = this.io; if (this.una && !io.vivo) this.fine = { perso: true };
    if (this.modo === 'asciuga') { const V = this.P.filter(p => p.vivo); if (V.length <= 1) { V.forEach(p => p.posto = 1); this.fine = { perso: !io.vivo }; } }
    else if (this.modo === 'sempre') { if (io.massa >= tappa(this.tappa)) { this.tappa++; this.allarga(); } } else if (this.t >= DURATA) this.fine = {};
    if (this.fine) for (const p of this.P) if (p.vivo) p.piu = max(p.piu || 0, this.t - p.nato);
  }
  // un vetrino più largo, con lo stesso centro: arrivano altri, più svegli
  allarga() { const d = 44; this.w += d; this.h += d; const s = d / 2; for (const p of this.P) { p.X += s; p.Y += s; for (const c of p.C) { c.x += s; c.y += s; } p.testa?.livello?.(this.livelloDi()); p.testa?.sposta?.(s); } for (const v of [...this.ricci, ...this.gocce]) { v.x += s; v.y += s; } for (let i = 0; i < this.cx.length; i++) { this.cx[i] += s; this.cy[i] += s; } for (const f of this.foto) for (let i = 0; i < f.n; i++) { f.x[i] += s; f.y[i] += s; } this.griglia(); const fuori = [...Array(FISSI).keys()].filter(i => !this.P.some(p => p.k === i)); if (fuori.length) { const p = this.nuovo(this.P.length, this.r.pick(fuori), this.P.length + 1); this.P.push(p); this.nasci(p); } this.nuovoRiccio(); if (this.tappa % 3 === 2) this.nuovoRiccio(true); this.ev.push({ t: 'tappa', n: this.tappa, s }); }
  // ---------- quello che c'era un attimo fa: chi è guidato dal telefono guarda queste, mai il presente
  scatta() { const F = this.foto, f = F.length >= 16 ? F.shift() : { x: [], y: [], m: [], c: [], p: [], n: 0, t: 0 }; let n = 0; for (const p of this.P) if (p.vivo) for (const c of p.C) { if (this.nascosto(c)) continue; f.x[n] = c.x; f.y[n] = c.y; f.m[n] = c.m; f.c[n] = c; f.p[n++] = p; } f.n = n; f.t = this.t; F.push(f); }
  nascosto(c) { const r = sqrt(c.m); for (const s of this.ricci) if (hypot(s.x - c.x, s.y - c.y) + r < sqrt(s.m) + 1) return true; return false; } // tutto sotto un corpo spinoso: non si vede
  ricordo(sec) { const F = this.foto, t = this.t - sec; for (let i = F.length; i--;) if (F[i].t <= t) return F[i]; return F[0]; }
  // ---------- classifica
  classifica() { const m = new Map(); for (const p of this.P) { let e = m.get(p.t); if (!e) m.set(p.t, e = { t: p.t, m: 0, L: [] }); e.m += p.massa; e.L.push(p); } return [...m.values()].sort((a, b) => this.modo === 'asciuga' ? (a.L[0].posto || 0) - (b.L[0].posto || 0) || b.m - a.m : b.m - a.m || a.t - b.t); }
  get posto() { return this.classifica().findIndex(c => c.t === this.io.t) + 1; }
  get mio() { const s = this.P.filter(p => p.t === this.io.t).reduce((a, p) => a + p.massa, 0); return s ? (this.io.massa + min(this.io.dato, s * PARTE * .7)) / s : 0; }
  get vinta() { return this.modo === 'sempre' ? false : this.modo === 'asciuga' ? this.io.posto === 1 : this.posto === 1 && this.io.vivo && (this.modo !== 'squadre' || this.mio >= PARTE); }
  // ---------- lasciare a metà e riprendere
  salva() { const q = v => Math.round(v * 10) / 10, c = []; for (let i = 0; i < this.cx.length; i++) if (this.ck[i] >= 0) c.push(Math.round(this.cx[i]), Math.round(this.cy[i]), this.ck[i]); return { o: this.o, w: this.w, h: this.h, t: q(this.t), tappa: this.tappa, c, r: this.ricci.map(v => [q(v.x), q(v.y), v.m, v.n, +v.fonte]), g: this.gocce.map(e => [q(e.x), q(e.y), e.da]), P: this.P.map(p => ({ k: p.k, t: p.t, v: p.vivo, n: q(p.nato || 0), pa: p.pas, vi: q(p.via || 0), max: q(p.max), ca: p.catture, mo: p.morti, da: p.dato, piu: q(p.piu || 0), ri: p.rinasce >= 1e9 ? -1 : q(p.rinasce), at: p.attesa, po: p.posto, d: [q(p.dx), q(p.dy)], C: p.C.map(c => [q(c.x), q(c.y), q(c.m), q(max(0, c.u))]) })) }; }
  rimetti(S) { this.t = S.t; this.tappa = S.tappa; for (let i = 0; i < S.c.length; i += 3) this.metti(S.c[i], S.c[i + 1], S.c[i + 2]); this.ricci = S.r.map(([x, y, m, n, f]) => ({ id: this.nid++, x, y, m, n, fonte: !!f, vx: 0, vy: 0, a: x % 6, sputa: 0, debito: 0 })); this.gocce = S.g.map(([x, y, da]) => ({ id: this.nid++, x, y, da, bx: 0, by: 0, eta: 1 })); S.P.forEach((s, i) => { const p = this.nuovo(i, s.k, s.t); Object.assign(p, { vivo: s.v, nato: s.n, pas: s.pa, via: s.vi, max: s.max, catture: s.ca, morti: s.mo, dato: s.da, piu: s.piu, rinasce: s.ri < 0 ? 1e9 : s.ri, attesa: s.at, posto: s.po, dx: s.d[0], dy: s.d[1] }); p.C = s.C.map(([x, y, m, u]) => ({ ...this.pezzo(x, y, m), u, eta: 1 })); let M = 0, X = 0, Y = 0; for (const c of p.C) { M += c.m; X += c.x * c.m; Y += c.y * c.m; } p.massa = M; if (M) { p.X = X / M; p.Y = Y / M; } this.P.push(p); if (p.vivo) p.testa?.nata(this); }); }
  static riprendi(S) { return new Mondo({ ...S.o, seme: floor(S.t * 1000) + S.o.seme % 1e6 }, S); }
}
