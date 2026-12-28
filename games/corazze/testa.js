// Come ragiona chi è guidato dal telefono. Vede solo ciò che starebbe su uno schermo, con il ritardo degli occhi; decide poche volte al secondo; gira le canne a velocità umana e mira con errore.
// Muove le stesse cose che muove chi gioca: la leva (mx, my), la mira (ang, dist) e il fuoco.
import { rng, clamp } from '../../js/util.js';
import { CL } from './classi.js';
import { giroA, SP, BASE } from './mondo.js';
const { cos, sin, hypot, PI, min, max, abs, atan2, floor, sqrt } = Math, TAU = PI * 2;
export const VISTA = 610; // mezzo schermo, in unità del campo, per un carro di livello 1 con campo normale
// facile, medio, difficile: ritardo degli occhi, ogni quanto decide, errore di mira (radianti), velocità di brandeggio, quanto anticipa, quanto spesso schiva, voglia di attaccare, distrazione, errori nelle doti
const LIV = [{ occhi: .45, ogni: .42, mira: .22, giro: 3, ant: .3, schiva: .1, ardire: .62, svago: .4, doti: .55, passo: .8 }, { occhi: .3, ogni: .26, mira: .105, giro: 5, ant: .7, schiva: .42, ardire: .95, svago: .12, doti: .2, passo: .95 }, { occhi: .2, ogni: .17, mira: .055, giro: 8, ant: .95, schiva: .8, ardire: 1.15, svago: .02, doti: .03, passo: 1 }];
const mezzo = l => { const a = clamp(floor(l), 0, 1), k = min(1.4, l - a), o = {}; for (const q in LIV[0]) o[q] = max(q === 'svago' || q === 'doti' ? 0 : .02, LIV[a][q] + (LIV[a + 1][q] - LIV[a][q]) * k); return o; };
const forza = q => (q.hp + 15) * (1 + q.liv / 11) ** 1.35 * (q.cls.liv >= 45 ? 1.25 : q.cls.liv >= 30 ? 1.12 : 1);
export class Testa {
  constructor(p, c, lv, seme) { this.p = p; this.c = c; this.r = rng(seme); this.livello(lv); this.umore = 'calmo'; this.um = 0; this.ira = { chi: -1, t: 0 }; this.err = 0; this.azz(); this.nata(); }
  azz() { this.V = []; this.meta = null; this.bers = null; this.prossima = this.r() * .3; this.fuga = 0; this.lato = this.r() < .5 ? 1 : -1; this.gl = 0; this.sch = [0, 0]; this.dote = 0; this.sv = 0; this.fermoDa = 0; }
  nata() { this.azz(); const L = this.c.vie, r = this.r; this.fin = L[floor(r() * L.length)]; this.via = strada(this.fin, r); }
  livello(l) { this.lv = l; this.L = mezzo(l); }
  faccia(u, s = 1.3) { this.umore = u; this.um = s; }
  festa() { this.faccia('ride', 2.2); }
  colpito(da, d) { if (d > this.p.mhp * .05 && this.um <= 0) this.faccia('rabbia', .8); if (this.c.rancore && da.k !== -2) this.ira = { chi: da.id, t: this.c.rancore }; }
  pensa(M, dt) {
    const p = this.p, L = this.L; this.M = M; if (this.um > 0) this.um -= dt; if (this.ira.t > 0) this.ira.t -= dt; this.cresci(M, dt); if ((this.prossima -= dt) <= 0) { this.prossima = L.ogni * (.7 + this.r() * .6); this.guarda(M); this.decidi(M); if (this.um <= 0) this.umore = this.fuga > 0 ? 'paura' : this.bers ? 'caccia' : this.V.length ? 'attento' : 'calmo'; }
    if (this.fuga > 0) this.fuga -= dt; if ((M.tic + p.id) % 3 === 0) this.cammina(M); this.punta(M, dt);
  }
  cresci(M, dt) { const p = this.p; if ((this.dote -= dt) > 0) return; this.dote = .35; const S = p.scelte; if (S.length) { let id = this.via.find(v => S.includes(v)); const manca = this.via.some(v => !S.includes(v) && CL[v].liv > p.cls.liv && CL[v].da.includes(p.cid)); if (!id && !manca) id = S[floor(this.r() * S.length)]; if (id) M.evolvi(p, id); } if (p.liberi > 0) { let i = this.r() < this.L.doti ? floor(this.r() * 8) : M.consigliata(p, (CL[this.via.at(-1)] || p.cls).piano); if (!M.metti(p, i)) M.metti(p, M.consigliata(p)); } }
  // gli altri dov'erano un attimo fa, portati avanti a occhio
  guarda(M) {
    const p = this.p, V = VISTA / p.zoom, N = 32, rit = max(1, Math.round(this.L.occhi * 30)), h = (M.tic - rit + N * 4) % N, g = (h + N - 4) % N; this.V.length = 0; for (const q of M.C) { if (q === p || !q.vivo || M.amici(p, q)) continue; const fisso = !!q.cls.r && !q.cls.capo; let x = q.hx[h], y = q.hy[h]; if (q.k === -2 || M.t - q.nato < .5) { x = q.x; y = q.y; } const dx = x - p.x, dy = y - p.y; if (abs(dx) > V + q.r || abs(dy) > V + q.r) continue; const d = hypot(dx, dy); if (q.op < .15 && d > 170) continue; const vx = fisso || M.t - q.nato < .5 ? 0 : (q.hx[h] - q.hx[g]) * 7.5, vy = fisso || M.t - q.nato < .5 ? 0 : (q.hy[h] - q.hy[g]) * 7.5; this.V.push({ q, x: x + vx * this.L.occhi * .7, y: y + vy * this.L.occhi * .7, vx, vy, d }); } this.V.sort((a, b) => a.d - b.d);
  }
  decidi(M) {
    const p = this.p, c = this.c, L = this.L, r = this.r, q = p.hp / p.mhp, mia = forza(p), T = p.cls.tipo; this.bers = null; this.meta = null; this.schivo = r() < L.schiva; if ((this.gl -= L.ogni) < 0) { this.gl = 1 + r() * 2.2; if (r() < .55) this.lato *= -1; } if (this.sv > 0) this.sv -= L.ogni; else if (r() < L.svago * L.ogni * .6) this.sv = .6 + r() * 1.4;
    const amici = M.sq2 ? M.C.reduce((n, e) => n + (e !== p && e.vivo && e.k !== -2 && e.sq === p.sq && hypot(e.x - p.x, e.y - p.y) < 800 ? 1 : 0), 0) : 0, E = this.sv > 0 ? this.V.slice(0, 1) : this.V;
    // scappare: vita bassa e qualcuno addosso, o qualcuno molto più forte
    let peggio = null, pv = 0; for (const e of E) { if (e.q.scudo > 0) continue; const f = forza(e.q) * (e.q.cls.capo ? 2.2 : e.q.cls.r ? 1 : 1) / mia / (1 + amici * .5) * clamp(1.5 - e.d / 1100, .2, 1.3); if (f > pv && !(e.q.cls.r && !e.q.cls.capo)) { pv = f; peggio = e; } }
    if (peggio && !(M.t < M.tregua - 6) && (q < c.fuga && pv > .55 / L.ardire * .9 || pv > 2.3 * c.ardore)) this.fuga = max(this.fuga, 1.6); this.da = peggio; if (this.fuga > 0 && q > c.fuga + .35 && pv < 1.4) this.fuga = 0;
    // stare nel cerchio
    if (M.raggio) { const S = M.S / 2, d = hypot(p.x - S, p.y - S); if (d > M.raggio - 260) { this.meta = { x: S, y: S, d: max(60, M.raggio * .4), t: 'cerchio' }; } }
    if (this.fuga > 0 && peggio) { this.bers = peggio; if (!this.meta) { let a = atan2(p.y - peggio.y, p.x - peggio.x), b = a, bv = -1e9; for (let i = -3; i <= 3; i++) { const z = a + i * .5, X = p.x + cos(z) * 700, Y = p.y + sin(z) * 700; let v = -abs(i) * 90; if (X < 150 || Y < 150 || X > M.S - 150 || Y > M.S - 150) v -= 500; if (!M.mappa.libera(p.x, p.y, X, Y, p.r)) v -= 450; for (const e of this.V) if (e !== peggio) v -= max(0, 700 - hypot(e.x - X, e.y - Y)) * .7; if (M.sq2) { const B = p.sq === 1 ? [300, M.S - 300] : [M.S - 300, 300]; v -= hypot(B[0] - X, B[1] - Y) * .35; } if (v > bv) { bv = v; b = z; } } this.meta = { x: p.x + cos(b) * 700, y: p.y + sin(b) * 700, d: 0, t: 'fuga' }; } return; }
    // attaccare
    let b = null, bv = 0; for (const e of E) { const o = e.q; if (o.scudo > .8) continue; if (o.cls.r && !o.cls.capo || M.t < M.tregua - 1 && !o.cls.capo) continue; const f = mia * (1 + amici * .35) / forza(o) / (o.cls.capo ? 5 : 1); let v = f * c.ardore * L.ardire; if (this.ira.t > 0 && this.ira.chi === o.id) v *= 1.8; if (v < 1.1) continue; const pr = (o.cls.capo ? 5000 : 60 + o.punti * .4) * (c.ferito ? 1.7 - o.hp / o.mhp : 1) * c.caccia * min(v, 2) / (e.d + 350); if (pr > bv) { bv = pr; b = e; } } const minacciato = E[0] && E[0].d < 420 && !E[0].q.cls.r;
    // l'obiettivo del modo
    const ob = this.obiettivo(M, q); if (ob && !(b && b.d < 520 && !minacciato)) { if (ob.q) { const d = hypot(ob.q.x - p.x, ob.q.y - p.y); this.meta = { x: ob.q.x, y: ob.q.y, d: T === 'urto' || T === 'scia' ? 0 : max(ob.q.r + 260, min(620, p.cls.dist + ob.q.r * .7)), t: 'obiettivo' }; const e = this.V.find(e => e.q === ob.q); this.bers = b && b.d < p.cls.dist * 1.1 ? b : e && d < 1000 ? e : b; if (this.bers) return; } else this.meta ||= ob; }
    // un cristallo: quanto rende contro quanto costa arrivarci e spaccarlo
    let f = null, fv = 0; const forzaC = p.dc * min(p.hpc, 8) * (.9 + p.cls.canne.length * .16) / p.per * .5 + (T === 'urto' || T === 'scia' ? p.urto * 26 : 0), S = M.S / 2, VI = VISTA / p.zoom * .95; M.vicini(p.x, p.y, VI, z => { const d = hypot(z.x - p.x, z.y - p.y); if (z.k === 3 && p.liv < 34) return; let v = z.xp / (z.hp / forzaC + .5 + max(0, d - 260) / p.vel); if (z.k >= 4 && d < 330) v += 60; if (hypot(z.x - S, z.y - S) < 900) v *= .5 + c.nido; if (this.pref === z) v *= 1.35; for (const e of E) if (e !== b && !e.q.cls.r && hypot(e.x - z.x, e.y - z.y) < 420) v *= .65; if (M.raggio && hypot(z.x - S, z.y - S) > M.raggio - 150) return; if (v > fv) { fv = v; f = z; } }); this.pref = f;
    if (b && (bv * 5.5 > fv || minacciato || T === 'urto' && b.d < 500)) { this.bers = b; this.meta ||= { x: b.x, y: b.y, d: this.distanza(b), t: 'attacca', e: b }; return; }
    if (minacciato && E[0].q.op > .2) { this.bers = E[0]; }
    if (f) { if (!this.meta) this.meta = { x: f.x, y: f.y, d: T === 'urto' ? 0 : (T === 'droni' ? 330 : T === 'trappole' ? 190 : 260) + f.r, t: 'cristallo', f }; this.bers ||= { q: f, x: f.x, y: f.y, vx: 0, vy: 0, d: hypot(f.x - p.x, f.y - p.y), cri: 1 }; return; }
    // niente in vista: verso il centro, o in giro
    if (!this.meta) { if (!this.giro || hypot(this.giro.x - p.x, this.giro.y - p.y) < 300 || r() < .02) { const a = r() * TAU, l = r() * M.S * (c.nido > .7 ? .18 : .4) * (M.raggio ? clamp(M.raggio / S, .2, 1) : 1); this.giro = { x: S + cos(a) * l, y: S + sin(a) * l, d: 0, t: 'giro' }; } this.meta = this.giro; }
  }
  distanza(e) { const p = this.p, c = p.cls; if (c.tipo === 'urto') return 0; const o = e.q.cls || {}; let d = c.dist * this.c.passo * (.75 + .25 * p.scala); if (o.tipo === 'urto' || o.tipo === 'scia') d = max(d, 420); if (o.tipo === 'lungo' && c.tipo !== 'lungo') d = min(d, 260); return d + (e.q.cls?.r || 0) * .7; }
  // bastioni e rocche: ci si va quando si è cresciuti abbastanza, o se c'è da difendere
  obiettivo(M, q) {
    const p = this.p; if (!M.sq2 || q < .45) return null; if (M.modo === 'dominio') { let b = null, bd = 1e9; for (const z of M.bastioni) { const mio = z.sq === p.sq; if (mio && M.t - z.colpitoA > 3) continue; const d = hypot(z.x - p.x, z.y - p.y) + (mio ? 500 : 0) + ((z.posto + p.id) % 4) * 500 + (z.sq ? 250 : 0); if (d < bd) { bd = d; b = z; } } if (p.liv < 14 + (p.id % 3) * 4) return null; if (b && b.sq === p.sq) return { x: b.x, y: b.y, d: 300, t: 'difendi' }; return b && { q: b }; }
    const [mia, sua] = p.sq === 1 ? M.rocche : [...M.rocche].reverse(); if (M.t - mia.colpitoA < 3 && p.id % 2 && hypot(mia.x - p.x, mia.y - p.y) < 3500) return { x: mia.x, y: mia.y, d: 420, t: 'difendi' }; return p.liv >= 24 + p.id % 5 * 4 && M.t > 90 || M.t > 330 ? { q: sua } : null;
  }
  cammina(M) {
    const p = this.p, m = this.meta; let x = 0, y = 0; if (m) {
      const e = m.e && this.bers === m.e ? this.bers : null, X0 = e ? e.q.x * .3 + e.x * .7 : m.f ? m.f.x : m.x, Y0 = e ? e.q.y * .3 + e.y * .7 : m.f ? m.f.y : m.y, tg = e && m.d <= 0 ? min(1.1, hypot(X0 - p.x, Y0 - p.y) / p.vel) * this.L.ant : 0, X = X0 + (tg ? e.vx * tg : 0), Y = Y0 + (tg ? e.vy * tg : 0); if (m.f?.via) this.prossima = 0; const [wx, wy] = M.mappa.via(p.x, p.y, X, Y, p.r * .9), dx = wx - p.x, dy = wy - p.y, d = hypot(dx, dy) || 1, D = hypot(X - p.x, Y - p.y), giraA = wx !== X || wy !== Y; let k = giraA || m.d <= 0 ? 1 : clamp((D - m.d) / 130, -1, 1); if (m.t === 'cristallo' && k < 0) k *= .6; x = dx / d * k; y = dy / d * k;
      if (this.bers && !giraA && (m.t === 'attacca' || m.t === 'obiettivo') && m.d > 0 && abs(D - m.d) < 260) { const s = this.lato * .75 * this.L.passo; x += -dy / d * s; y += dx / d * s; }
      if ((p.cls.tipo === 'scia' || p.cls.tipo === 'urto') && m.t === 'attacca' && D > 230) { const s = this.lato * .35 * sin(M.t * 2.2 + p.id); x += -dy / d * s; y += dx / d * s; }
    }
    // si gira attorno ai cristalli e ai compagni, senza toccarli (chi combatte a urti ci passa dentro)
    if (p.cls.tipo !== 'urto') M.vicini(p.x, p.y, p.r + 170, f => { const dx = p.x - f.x, dy = p.y - f.y, d = hypot(dx, dy) || 1, s = clamp(1.25 - (d - p.r - f.r) / 80, 0, 1.25) * (f.k >= 4 ? 1.2 : 1); if (s <= 0) return; x += dx / d * s; y += dy / d * s; const l = x * -dy + y * dx >= 0 ? 1 : -1; x += -dy / d * s * .55 * l; y += dx / d * s * .55 * l; });
    for (const e of M.C) if (e !== p && e.vivo && (e.cls.r || M.amici(e, p))) { const dx = p.x - e.x, dy = p.y - e.y, d = hypot(dx, dy) || 1, s = clamp(1.1 - (d - p.r - e.r) / 110, 0, 1.2); if (s > 0 && !(p.cls.tipo === 'urto' && !M.amici(e, p))) { x += dx / d * s - dy / d * s * .5 * this.lato; y += dy / d * s + dx / d * s * .5 * this.lato; } }
    // i colpi in arrivo e le trappole
    if (this.schivo) M.vicini(p.x, p.y, 380, b => { if (b.sq === p.sq || b.c === p) return; const dx = p.x - b.x, dy = p.y - b.y, v = hypot(b.vx, b.vy); if (v < 60) { const d = hypot(dx, dy) || 1; if (d < p.r + b.r + 60) { x += dx / d * .9; y += dy / d * .9; } return; } const t = (dx * b.vx + dy * b.vy) / v; if (t < 0) return; const s = (dx * -b.vy + dy * b.vx) / v; if (abs(s) > p.r + b.r + 22) return; const w = (s >= 0 ? 1 : -1) * clamp(1.5 - t / 330, .2, 1.1) * min(1.6, .5 + b.d / 40); x += -b.vy / v * w; y += b.vx / v * w; }, 1);
    if (M.sq2) { const S = M.S, q = p.sq === 2 ? [0, S] : [S, 0], dx = p.x - q[0], dy = p.y - q[1]; if (abs(dx) < BASE + 160 && abs(dy) < BASE + 160) { const d = hypot(dx, dy) || 1; x += dx / d * 2; y += dy / d * 2; } }
    const S = M.S, bo = 90; if (p.x < p.r + bo) x += .8; if (p.y < p.r + bo) y += .8; if (p.x > S - p.r - bo) x -= .8; if (p.y > S - p.r - bo) y -= .8; const l = hypot(x, y);
    // se vorrebbe andare e non si muove, prova di lato
    const vuole = l > .35; if (vuole && hypot(p.vx, p.vy) < p.vel * .12) this.fermoDa += .1; else this.fermoDa = max(0, this.fermoDa - .2); if (this.fermoDa > .5) { this.lato *= -1; this.sbanda = M.t + .5; this.fermoDa = 0; } if (M.t < (this.sbanda || 0)) { const a = x; x = x * .4 - y * this.lato; y = y * .4 + a * this.lato; }
    if (p.cls.invis && !vuole) { x = 0; y = 0; } p.mx += ((l > 1 ? x / l : x) - p.mx) * .5; p.my += ((l > 1 ? y / l : y) - p.my) * .5; if (hypot(p.mx, p.my) < .08) p.mx = p.my = 0; this.vuole = vuole;
  }
  punta(M, dt) {
    const p = this.p, L = this.L, b = this.bers, T = p.cls.tipo; this.err += (-this.err * 2.2 * dt) + (this.r() - .5) * L.mira * 6.8 * sqrt(dt); let a = p.ang, fuoco = false; const canna = p.cls.canne[0]; if (b && b.q.vivo !== false && !b.q.via) {
      const k = b.cri ? 1 : .5, X = b.x * (1 - k) + b.q.x * k * (b.cri ? 1 : .55) + b.x * k * (b.cri ? 0 : .45), Y = b.y * (1 - k) + b.q.y * k * (b.cri ? 1 : .55) + b.y * k * (b.cri ? 0 : .45), d = hypot(X - p.x, Y - p.y), v = canna ? p.acc * canna.v + 300 * SP : 600, t = min(1.4, d / v) * L.ant, ax = X + b.vx * t, ay = Y + b.vy * t; a = atan2(ay - p.y, ax - p.x); p.dist = hypot(ax - p.x, ay - p.y);
      if (T === 'scia' && (this.fuga > 0 || d > 480) && hypot(p.mx, p.my) > .3) a = atan2(p.my, p.mx); const lim = T === 'droni' || T === 'sciame' ? 1300 : T === 'trappole' ? 520 : canna ? 900 * min(1.4, canna.v) * canna.dur ** .5 + p.s[3] * 45 : 0; fuoco = d < lim + (b.q.r || 0) && (T === 'droni' || abs(giroA(a - p.ang)) < .3 || T === 'scia') && (T === 'droni' || !M.mappa.muri || M.mappa.libera(p.x, p.y, X, Y)); if (T === 'scia' && this.fuga > 0) fuoco = true;
    } else if (hypot(p.mx, p.my) > .3) { a = atan2(p.my, p.mx); fuoco = T === 'scia'; } if (p.cls.invis && this.V.length && p.op < .3 && b && !b.cri && b.d > 650) fuoco = false;
    const e = giroA(a + this.err - p.ang), m = L.giro * dt; p.ang = giroA(p.ang + clamp(e * min(1, dt * 14), -m, m)); p.fuoco = fuoco;
  }
}
// la strada dalla classe di partenza a quella che si vuole
export function strada(fin, r) { const L = [fin]; let q = CL[fin]; while (q.da.length && q.da[0] !== 'carro') { const id = q.da[floor(r() * q.da.length)]; L.unshift(id); q = CL[id]; } return L; }
// bastioni, rocche e guardiani: niente inganni, attaccano il più vicino
export function guardia(M, c, dt) {
  const k = c.cls; if (k.finito) return; c.tg = (c.tg || 0) - dt; if (c.tg <= 0 || c.preda && !c.preda.vivo) { c.tg = .5; let b = null, bd = k.capo ? 1500 : k.corpo === 'rocca' ? 900 : 820; for (const e of M.C) if (e !== c && e.vivo && !M.amici(e, c) && e.scudo <= 0 && e.op > .2 && !(e.cls.r && !k.capo)) { const d = hypot(e.x - c.x, e.y - c.y) - e.r; if (d < bd && (k.capo || M.mappa.libera(c.x, c.y, e.x, e.y))) { bd = d; b = e; } } c.preda = b; }
  const p = c.preda; if (k.corpo === 'bastione') { if (!p) { c.fuoco = false; c.ang += dt * .3; return; } const d = hypot(p.x - c.x, p.y - c.y), v = k.canne[0].t === 'trappola' ? 1e9 : c.acc * k.canne[0].v + 200, t = min(1.2, d / v) * .75, a = atan2(p.y + p.vy * t - c.y, p.x + p.vx * t - c.x); c.ang += clamp(giroA(a - c.ang), -dt * 2.2, dt * 2.2); c.fuoco = k.canne.length > 4 ? d < 520 : abs(giroA(a - c.ang)) < .25; return; }
  if (k.corpo === 'rocca') { c.ang += dt * .15; const m = p && M.t - c.colpitoA < 6; c.fuoco = false; const S = M.S / 2, g = M.t * .05 + c.sq * PI, X = (c.sq === 1 ? 1300 : M.S - 1300) + cos(g) * 350, Y = (c.sq === 1 ? M.S - 1300 : 1300) + sin(g) * 350; c.vel = 60; c.mx = clamp((X - c.x) / 200, -1, 1); c.my = clamp((Y - c.y) / 200, -1, 1); return void (S + m); }
  // i grandi guardiani: girano piano, e quando vedono qualcuno gli vanno addosso
  let X, Y; if (p) { X = p.x; Y = p.y; } else { if (!c.gm || hypot(c.gm[0] - c.x, c.gm[1] - c.y) < 200) { const S = M.S / 2, a = M.r() * TAU, l = M.r() * (M.raggio ? min(M.raggio * .6, S * .5) : S * .5); c.gm = [S + cos(a) * l, S + sin(a) * l]; } [X, Y] = c.gm; } const [wx, wy] = M.mappa.via(c.x, c.y, X, Y, c.r * .8), d = hypot(wx - c.x, wy - c.y) || 1, D = hypot(X - c.x, Y - c.y), st = k.id === 'relitto' ? 0 : 330, v = D > st || wx !== X ? 1 : .15; c.mx = (wx - c.x) / d * v; c.my = (wy - c.y) / d * v; const a = atan2(Y - c.y, X - c.x);
  if (k.id === 'argine' || k.id === 'madre') c.ang += dt * .5; else c.ang += clamp(giroA(a - c.ang), -dt * 2.4, dt * 2.4); c.dist = D; c.fuoco = !!p && (k.id === 'argine' ? D < 900 : k.id === 'relitto' ? D < 850 : true);
}
// ---------- giocatori finti per le prove: muovono le stesse cose che muove un pollice
const PIANO = (M, p, r, caso) => { while (p.liberi > 0) { let i = caso ? floor(r() * 8) : M.consigliata(p); if (!M.metti(p, i) && !M.metti(p, M.consigliata(p))) break; } const S = p.scelte; if (S.length) M.evolvi(p, p.via_?.find(v => S.includes(v)) || (p.via_ && p.cls.liv < 30 && p.via_.some(v => CL[v].da.includes(p.cid)) ? '' : S[floor(r() * S.length)])); };
const UMANO = { ardore: 1.05, fuga: .35, caccia: .8, passo: 1, rancore: 0, nido: .5, vie: [] };
const finto = (lv, o) => (p, seme, via) => { const t = new Testa(p, { ...UMANO, ...o, vie: [via || 'tripletta'] }, lv, seme), n = t.nata.bind(t), r = rng(seme); const BUONE = ['tripletta', 'ventaglio', 'corvi', 'trebocche', 'idrante', 'rosa', 'trifoglio', 'orizzonte', 'grandine', 'cinque', 'razziera', 'guastatore']; t.nata = () => { if (!via) t.c.vie = [BUONE[floor(r() * BUONE.length)]]; n(); }; t.nata(); return t; };
export const PROVE = {
  fermo: () => ({ pensa(M) { M.io.mx = M.io.my = 0; M.io.fuoco = false; } }),
  fisso: (p, s) => { const r = rng(s); return { pensa(M) { PIANO(M, p, r); p.mx = p.my = 0; if (M.tic % 6 === 0) this.b = M.bersaglio(p, p.x, p.y, 800); const b = this.b; p.fuoco = !!b; if (b) { p.ang = atan2(b.y - p.y, b.x - p.x); p.dist = hypot(b.x - p.x, b.y - p.y); } } }; },
  caso: (p, s) => { const r = rng(s); return { a: 0, pensa(M) { PIANO(M, p, r, 1); if (M.tic % 25 === 0) { this.a = r() * TAU; p.ang = r() * TAU; } p.mx = cos(this.a); p.my = sin(this.a); p.fuoco = true; p.dist = 500; } }; },
  giostra: (p, s) => { const r = rng(s); return { pensa(M) { PIANO(M, p, r); p.mx = cos(M.t * .6); p.my = sin(M.t * .6); p.ang = M.t * 1.5 % TAU; p.fuoco = true; p.dist = 500; } }; },
  discreto: finto(.85, { ardore: .95 }), bravo: finto(2.05, { ardore: 1.05, fuga: .42, ferito: 1 }),
};
