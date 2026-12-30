// Come ragiona chi è guidato dal telefono. Vede solo il riquadro che una persona della sua taglia vedrebbe sul suo schermo (Mondo.vista),
// com'era un attimo fa; decide poche volte al secondo, si distrae, sbaglia a occhio le misure. Usa gli stessi tre comandi di chi gioca: direzione, dividi, espelli.
import { rng, clamp } from '../../js/util.js';
import { balzo, velocita, PIU, SCOPPIA, FONTE, DIVIDE, PEZZI, INIZIO } from './mondo.js';
const { cos, sin, hypot, PI, min, max, abs, atan2, floor, sqrt, exp } = Math, TAU = PI * 2, N = 24, COS = Array.from({ length: N }, (_, k) => cos(k / N * TAU)), SEN = Array.from({ length: N }, (_, k) => sin(k / N * TAU)), LOBO = [1, .78, .36, .08];
// per livello (0 facile, 1 medio, 2 difficile, anche in mezzo): ritardo degli occhi, ogni quanto decide, quanto si distrae, errore sulle misure, voglia di caccia, quanto spesso si divide per prendere, quanto teme lo scatto altrui, quanto sceglie bene il cibo, quante volte al secondo alza gli occhi
const LIV = [{ occhi: .58, ogni: .46, svago: .6, err: .33, caccia: .18, scatto: .12, teme: .2, occhio: .3, bada: .2 }, { occhi: .42, ogni: .3, svago: .34, err: .21, caccia: .55, scatto: .45, teme: .5, occhio: .5, bada: .42 }, { occhi: .24, ogni: .15, svago: .04, err: .07, caccia: 1.1, scatto: 1, teme: 1, occhio: 1, bada: 1.1 }];
const mezzo = l => { const a = clamp(floor(l), 0, 1), k = min(1.2, l - a), o = {}; for (const q in LIV[0]) o[q] = max(.02, LIV[a][q] + (LIV[a + 1][q] - LIV[a][q]) * k); return o; };
export class Testa {
  constructor(p, c, lv, seme) { this.p = p; this.c = c; this.r = rng(seme); this.livello(lv); this.F = new Float64Array(N); this.umore = 'calmo'; this.um = 0; this.prossima = 0; this.svago = 0; this.colpi = 0; this.k = -1; this.visti = new Map(); this.preso = 0; }
  livello(l) { this.L = mezzo(l); }
  nata(M) { this.visti.clear(); this.preso = 0; this.prossima = .2 + this.r() * .5; this.svago = 0; this.colpi = 0; this.scatta = 0; this.k = -1; this.riposo = 0; if (this.c.tana && M) this.casa = [this.r() < .5 ? .1 : .9, this.r() < .5 ? .12 : .88]; }
  sposta() { this.colpi = 0; this.scatta = 0; }
  faccia(u, s = 1.4) { this.umore = u; this.um = s; }
  festa() { this.faccia('ride', 1.8); }
  pensa(M, dt) {
    const p = this.p; this.M = M; if (this.um > 0) this.um -= dt; this.svago -= dt; this.riposo -= dt;
    if (this.scatta > 0 && (this.scatta -= dt) <= 0) { if (M.dividi(p)) this.riposo = 1.2 + this.r() * 2; } // il dito ci mette un momento
    if (this.colpi > 0) { if ((this.fra -= dt) <= 0) { this.fra = .17; this.colpi--; p.dx = this.mira[0]; p.dy = this.mira[1]; M.espelli(p); } return; }
    if ((this.prossima -= dt) > 0) return; const L = this.L; this.passato = L.ogni; this.prossima = L.ogni * (.7 + this.r() * .6); if (this.svago < -1 && this.r() < L.svago * L.ogni * 1.2) this.svago = .6 + this.r() * 1.5; this.decidi(M);
  }
  bin(x, y, v) { const f = ((atan2(y, x) / TAU * N) % N + N) % N, b = floor(f), k = f - b, F = this.F; for (let i = -3; i <= 4; i++) { const d = abs(i - k); if (d < 3) { const a = floor(d); F[(b + i + N) % N] += v * (LOBO[a] + (LOBO[a + 1] - LOBO[a]) * (d - a)); } } }
  // chi è occupato a mangiare o a inseguire non si guarda sempre attorno: finché non si accorge di qualcuno, va avanti come se non ci fosse. È così che ci si fa prendere
  // Ci si accorge prima di chi si ha davanti, di chi è grosso e di chi è ormai addosso; dopo qualche secondo tranquillo ci si distrae di nuovo
  vede(M, o, x, y, r, d, k = 1) {
    const p = this.p, v = this.visti.get(o); if (v > M.t) { if (d < r + 26) this.visti.set(o, max(v, M.t + 1.6)); return true; }
    const l = hypot(x - p.X, y - p.Y) || 1, davanti = .55 + .45 * ((x - p.X) * p.dx + (y - p.Y) * p.dy) / l, vicino = d - r, addosso = vicino < 9 ? 3.2 : vicino < 20 ? 1.5 : .8;
    const q = this.L.bada * k * (.45 + this.c.paura * .55) * (.35 + davanti) * addosso * (this.svago > 0 ? .3 : 1) * (this.preso > 0 ? .5 : 1) * (.7 + min(.8, r / 30)); if (this.r() > 1 - exp(-q * this.passato)) return false; if (o.id === 0 && o.C && vicino < 60) M.ev.push({ t: 'accorge', p }); this.visti.set(o, M.t + 2.2 + this.r() * 2.5); return true;
  }
  occhiata(m) { return m * (1 + (this.r() + this.r() - 1) * this.L.err); }
  decidi(M) {
    const p = this.p, c = this.c, L = this.L, F = this.F, V = M.vista(p), C = p.C; F.fill(0); let g = C[0], q = C[0]; for (const a of C) { if (a.m > g.m) g = a; if (a.m < q.m) q = a; } const X = p.X, Y = p.Y, rg = sqrt(g.m), distratto = this.svago > 0;
    // --- chi c'è attorno
    const f = M.ricordo(L.occhi); let paura = 0, preda = null, pv = 0, grande = null; this.fuga = null;
    for (let i = 0; i < f.n; i++) {
      const o = f.p[i]; if (o === p || M.amici(o, p) || abs(f.x[i] - X) > V || abs(f.y[i] - Y) > V) continue; const m = this.occhiata(f.m[i]), r = sqrt(m), vx = o.dx * velocita(m), vy = o.dy * velocita(m), x = f.x[i] + vx * L.occhi * .7, y = f.y[i] + vy * L.occhi * .7;
      if (!grande || m > grande.m) grande = { x, y, m };
      // può mangiare un mio pezzo? solo se me ne sono accorto
      if (m >= q.m * PIU * .96 && this.vede(M, o, x, y, r, hypot(x - X, y - Y))) for (const a of C) { if (m < a.m * PIU * .96) continue; const d = hypot(x - a.x, y - a.y), salto = m / 2 > a.m * PIU && o.C.length < PEZZI ? balzo(m) * L.teme * .8 : 0, zona = (r + salto + 9 + sqrt(a.m)) * (.75 + c.paura * .3); if (d > zona + 14) continue; const u = clamp(1 - (d - r) / (zona + 14 - r), 0, 1), w = u * u * (.35 + .65 * a.m / p.massa) * (distratto ? .4 : 1) * 14; const ax = x - a.x, ay = y - a.y; this.bin(ax, ay, -w * 1.5); for (let k = 0; k < N; k++) F[k] -= w * max(-.25, (COS[k] * ax + SEN[k] * ay) / (d || 1)); if (w > paura) { paura = w; this.fuga = { x, y, m, d, r, a }; } }
      // lo posso mangiare?
      if (g.m > m * PIU * 1.03) { const d = hypot(x - g.x, y - g.y) - rg, lento = velocita(m) / velocita(g.m), chiuso = min(x, y, M.w - x, M.h - y) < 26 ? 1.7 : 1, v = min(m, g.m * .7) * c.caccia * L.caccia * chiuso / (max(d, 0) + 7) / lento * .3 * (12 / (12 + g.m * .05)); const vs = 8 * v / (v + 8); this.bin(x - g.x, y - g.y, vs); if (v > pv) { pv = v; preda = { x, y, m, r, d, vx, vy }; } }
    }
    this.preso = preda && pv > 1.5 ? 1 : 0;
    // --- il cibo in vista: vicino vale di più, fitto vale di più
    const G = M.G, x0 = max(0, floor((X - V) / G)), x1 = min(M.gw - 1, floor((X + V) / G)), y0 = max(0, floor((Y - V) / G)), y1 = min(M.gh - 1, floor((Y + V) / G)); let bx = 0, by = 0, bd = 1e9; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = M.B[y * M.gw + x], n = b.length; if (!n) continue; let sx = 0, sy = 0; for (const i of b) { sx += M.cx[i]; sy += M.cy[i]; const d = hypot(M.cx[i] - g.x, M.cy[i] - g.y); if (d < bd) { bd = d; bx = M.cx[i]; by = M.cy[i]; } } const dx = sx / n - g.x, dy = sy / n - g.y, d = hypot(dx, dy); this.bin(dx, dy, c.fame * n * n * .5 * L.occhio / (max(d - rg, 0) + 9) ** 1.35); } if (bd < 1e9) this.bin(bx - g.x, by - g.y, c.fame * 3 / (max(bd - rg, 0) + 5));
    for (const e of M.gocce) if (e.eta > .5 && abs(e.x - X) < V && abs(e.y - Y) < V) this.bin(e.x - g.x, e.y - g.y, 7 / (max(hypot(e.x - g.x, e.y - g.y) - rg, 0) + 6));
    // --- corpi spinosi: chi è grande gira al largo, chi è piccolo ci si nasconde
    let rifugio = null, rd = 1e9; for (const s of M.ricci) {
      if (abs(s.x - X) > V || abs(s.y - Y) > V) continue; if (s.fonte) { for (const a of C) if (a.m < FONTE * 1.04) { const d = hypot(s.x - a.x, s.y - a.y) - 14 - sqrt(a.m) * .5; if (d < 12) this.bin(s.x - a.x, s.y - a.y, -clamp(1 - d / 12, 0, 1) * 16 * (distratto ? .6 : 1)); } continue; }
      if (g.m > SCOPPIA * .97 && abs(s.x - X) < rg + 40 && abs(s.y - Y) < rg + 40 && this.vede(M, s, s.x, s.y, 10, hypot(s.x - X, s.y - Y) - rg, 4)) for (const a of C) if (a.m > SCOPPIA * .97 && C.length < PEZZI - 2) { const d = hypot(s.x - a.x, s.y - a.y), z = sqrt(a.m) + 9; if (d < z) this.bin(s.x - a.x, s.y - a.y, -clamp((z - d) / 9, 0, 1.6) * (distratto ? 3 : 12)); }
      const d = hypot(s.x - g.x, s.y - g.y); if (g.m < 95 && d < rd) { rd = d; rifugio = s; }
    }
    if (rifugio) { if (paura > .8) { const e = this.fuga, chiude = e && hypot(e.x - rifugio.x, e.y - rifugio.y) < rd ? .25 : 1; this.bin(rifugio.x - g.x, rifugio.y - g.y, (3 + c.riparo * 7) * chiude * clamp(1.4 - rd / 60, 0, 1.2)); } else if (c.riparo > .3 && rd > 48) this.bin(rifugio.x - g.x, rifugio.y - g.y, c.riparo * .5); }
    if (this.casa && paura < .4) { const x = this.casa[0] * M.w - X, y = this.casa[1] * M.h - Y, d = hypot(x, y); if (d > 38) this.bin(x, y, min(3, (d - 38) * .035)); }
    // --- i bordi, e l'acqua che si ritira
    const z = paura > .5 ? 34 : 7, lim = min(rg * .5, 14); for (let k = 0; k < N; k++) { const x = X + COS[k] * z, y = Y + SEN[k] * z, o = max(0, 3 - x, x - M.w + 3) + max(0, 3 - y, y - M.h + 3); F[k] -= o * (paura > .5 ? .16 : .3); const u = X + COS[k] * 3, w = Y + SEN[k] * 3; if (u < lim || u > M.w - lim || w < lim || w > M.h - lim) F[k] -= 1.5; } if (paura < .4 && min(X, Y, M.w - X, M.h - Y) < V * .5) this.bin(M.w / 2 - X, M.h / 2 - Y, .3); if (M.modo === 'asciuga') { const x = M.w / 2 - X, y = M.h / 2 - Y, d = hypot(x, y), o = d + p.largo * .5 + 16 - M.acqua * (.96 + .02 * L.occhio); if (o > 0 && d > 3) this.bin(x, y, min(40, o * 1.4)); }
    // --- a squadre, chi è in pericolo cerca un compagno grande, se lo vede
    if (M.modo === 'squadre' && paura > .6) for (const o of M.P) if (o !== p && o.t === p.t && o.vivo && o.massa > p.massa * 1.4 && abs(o.X - X) < V && abs(o.Y - Y) < V) this.bin(o.X - X, o.Y - Y, 2.5);
    // --- si sceglie, con un po' di costanza
    if (this.k >= 0) for (const [i, v] of [[0, .3], [1, .18], [N - 1, .18]]) F[(this.k + i) % N] += v; let b = 0; for (let k = 1; k < N; k++) if (F[k] > F[b]) b = k; const s0 = F[(b + N - 1) % N], s1 = F[(b + 1) % N], l = 2 * F[b] - s0 - s1, a = (b + (l > .001 ? clamp((s1 - s0) / l / 2, -.5, .5) : 0)) / N * TAU + (this.r() + this.r() - 1) * this.L.err * .5; this.k = b; p.dx = cos(a); p.dy = sin(a);
    if (rifugio && paura > .8 && rd < 3) p.dx = p.dy = 0; // è al riparo: sta fermo
    // --- le azioni
    if (this.scatta > 0 || this.riposo > 0) return this.espressione(paura); const meta = g.m / 2;
    if (preda && meta > DIVIDE / 2 && meta > preda.m * PIU * (1 + .06 / L.teme) && preda.m > g.m * .09 && preda.d < balzo(g.m) * .82 && preda.d > 1 && C.length <= 4 && this.r() < c.scatto * L.scatto * .8 && !this.rischio(f, preda.x, preda.y, meta, V, c)) { const x = preda.x + preda.vx * .2 - g.x, y = preda.y + preda.vy * .2 - g.y, d = hypot(x, y) || 1; if (!this.spine(M, g, x / d, y / d, d, meta)) { p.dx = x / d; p.dy = y / d; this.scatta = .09 + this.r() * .08; this.prossima = max(this.prossima, .3); return; } }
    if (paura > 7 && C.length === 1 && g.m > 90 && this.fuga && c.scatto > .5 && this.r() < .3 * L.scatto) { this.scatta = .08; return this.espressione(paura); } // scatta via, e lascia indietro metà
    if (c.fretta && C.length === 1 && g.m > 150 && g.m < 900 && paura < .1 && this.r() < c.fretta * .02 && !this.rischio(f, X + p.dx * 40, Y + p.dy * 40, meta, V, c)) this.scatta = .1;
    if (c.dispetto && L.teme > .5 && grande && grande.m > 260 && grande.m > g.m * 1.1 && g.m > 175 && C.length < 3 && this.r() < .35) for (const s of M.ricci) { if (s.fonte) continue; const ax = s.x - g.x, ay = s.y - g.y, d = hypot(ax, ay), ex = grande.x - s.x, ey = grande.y - s.y, e = hypot(ex, ey); if (d < rg + 38 && d > rg + 12 && e < 78 && (ax * ex + ay * ey) / d / e > .965) { this.mira = [ax / d, ay / d]; this.colpi = 7 - s.n; this.fra = .1; this.riposo = 6; break; } }
    this.espressione(paura);
  }
  // dopo essersi divisi, c'è in vista chi mangerebbe le metà?
  rischio(f, x, y, meta, V, c) { const p = this.p; for (let i = 0; i < f.n; i++) { const o = f.p[i]; if (o === p || this.M.amici(o, p)) continue; if (this.occhiata(f.m[i]) > meta * PIU && hypot(f.x[i] - x, f.y[i] - y) < sqrt(f.m[i]) + (24 + this.L.teme * 32) * (.5 + c.paura * .5) && abs(f.x[i] - p.X) < V && abs(f.y[i] - p.Y) < V) return true; } return false; }
  spine(M, g, x, y, d, m) { if (m < SCOPPIA) return false; const r = sqrt(m); for (const s of M.ricci) { const a = (s.x - g.x) * x + (s.y - g.y) * y; if (a > 0 && a < d + r && abs((s.x - g.x) * y - (s.y - g.y) * x) < r) return true; } return false; }
  espressione(paura) { if (this.um <= 0) this.umore = paura > 1.2 ? 'paura' : 'calmo'; }
}
// ---------- giocatori simulati, per le prove: usano solo i comandi di chi gioca
const finto = f => class { constructor(p, seme) { this.p = p; this.r = rng(seme); this.t = 0; } nata() { } festa() { } livello() { } sposta() { } pensa(M, dt) { this.t += dt; f.call(this, M, this.p, dt); } };
const verso = (p, x, y) => { const d = hypot(x, y); if (d > .5) { p.dx = x / d; p.dy = y / d; } else p.dx = p.dy = 0; };
const alga = (M, p) => { let b = 1e9, X = M.w / 2, Y = M.h / 2; const V = M.vista(p); for (let i = 0; i < M.cx.length; i++) { if (M.ck[i] < 0) continue; const x = M.cx[i] - p.X, y = M.cy[i] - p.Y; if (abs(x) > V || abs(y) > V) continue; const d = x * x + y * y; if (d < b) { b = d; X = M.cx[i]; Y = M.cy[i]; } } verso(p, X - p.X, Y - p.Y); };
const caso = function (M, p) { if ((this.g = (this.g || 0) - 1) <= 0) { this.g = 30 + this.r() * 90; const a = this.r() * TAU; p.dx = cos(a); p.dy = sin(a); } };
const testa = (c, l) => class extends Testa { constructor(p, seme) { super(p, { fame: 1, caccia: .6, paura: 1.1, scatto: .3, fretta: 0, riparo: 0, tana: 0, dispetto: 0, ...c }, 1, seme); this.L = { ...mezzo(l), ...c.L }; } livello() { } };
// come gioca chi non conosce i trucchi: mangia alghe, corre dietro a chi è più piccolo finché lo vede (non più di sette secondi), gira al largo da chi è più grande. taglio: si divide quando la preda è a portata
const inseguo = taglio => finto(function (M, p) {
  if ((this.n = (this.n || 0) + 1) % 15 !== 1 || !p.C.length) return; const V = M.vista(p), g = p.C.reduce((a, c) => c.m > a.m ? c : a), rg = sqrt(g.m), f = M.ricordo(.35); let via = null, vd = 1e9, pr = null, pd = 1e9; this.noia ||= new Map();
  for (let i = 0; i < f.n; i++) { const o = f.p[i]; if (o === p || M.amici(o, p) || abs(f.x[i] - p.X) > V || abs(f.y[i] - p.Y) > V) continue; const m = f.m[i], d = hypot(f.x[i] - g.x, f.y[i] - g.y) - rg - sqrt(m); if (m > g.m * 1.15) { if (d < 22 && d < vd) { vd = d; via = [f.x[i], f.y[i]]; } } else if (m < g.m * .78 && m > g.m * .08 && !(this.noia.get(o) > M.t) && d < pd) { pd = d; pr = { o, x: f.x[i], y: f.y[i], m }; } }
  if (via) { let x = p.X - via[0], y = p.Y - via[1]; if (p.X < 20 && x < 0 || p.X > M.w - 20 && x > 0) x = 0; if (p.Y < 20 && y < 0 || p.Y > M.h - 20 && y > 0) y = 0; return verso(p, x || .1, y || .1); }
  if (pr) { if (this.chi !== pr.o) { this.chi = pr.o; this.da = M.t; } if (M.t - this.da > 7) { this.noia.set(pr.o, M.t + 12); this.chi = null; } else { verso(p, pr.x - g.x, pr.y - g.y); if (taglio && p.C.length < 3 && g.m / 2 > pr.m * PIU * 1.1 && pd < 55 && this.r() < .5) M.dividi(p); return; } }
  alga(M, p);
});
export const PROVE = {
  insegue: inseguo(false), taglia: inseguo(true),
  fermo: finto(() => { }), caso: finto(caso), puntini: finto(function (M, p) { if ((this.n = (this.n || 0) + 1) % 8 === 1) alga(M, p); }),
  scappa: testa({ caccia: 0, scatto: 0, paura: 1.8 }, 1), discreto: testa({ caccia: .8, scatto: .25, L: { occhi: .38, ogni: .26, svago: .12, err: .15, caccia: .85, scatto: .5, teme: .75, occhio: .8 } }, 1), caccia: testa({ fame: 1.5, caccia: 1.5, paura: 1.1, scatto: 1, L: { occhi: .3, svago: .08 } }, 2), bravo: testa({ fame: 2, caccia: 1.2, paura: 1.2, scatto: .15, L: { occhi: .28 } }, 2),
  dividi: finto(function (M, p) { if ((this.n = (this.n || 0) + 1) % 8 === 1) alga(M, p); if (this.n % 40 === 0) M.dividi(p); }), espelli: finto(function (M, p) { if ((this.n = (this.n || 0) + 1) % 8 === 1) alga(M, p); if (this.n % 20 === 0) M.espelli(p); }),
  angolo: finto(function (M, p) { verso(p, 4 - p.X, 4 - p.Y); }), riccio: finto(function (M, p) { let b = 1e9, s = null; for (const v of M.ricci) { const d = hypot(v.x - p.X, v.y - p.Y); if (!v.fonte && d < b) { b = d; s = v; } } if (s && b > 1) verso(p, s.x - p.X, s.y - p.Y); else p.dx = p.dy = 0; }),
};
