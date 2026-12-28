// Il mare visto di lato: roccia, grotte, isole, ghiaccio, piante, correnti, e le strade per attraversarlo.
// Il terreno è un campo di distanze: D(x, y) dice quanto manca alla roccia (negativo = dentro). Da lì vengono sia il disegno sia gli urti, così coincidono.
import { rng, clamp } from '../../js/util.js';
const { sin, cos, min, max, abs, hypot, floor, sqrt, exp } = Math;
export const C = 10, CIELO = -260, AB = 450; // lato della maglia, il punto più alto, da dove comincia l'abisso
const interp = P => x => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const [a, b] = P[i], [c, d] = P[i + 1], k = clamp((x - a) / (c - a), 0, 1), s = k * k * (3 - 2 * k); return b + (d - b) * s; };
const onde = (r, n, a, l) => { const L = Array.from({ length: n }, () => [a * (.4 + r() * .6), (.6 + r()) / l * 6.283, r() * 6.283]); return x => L.reduce((s, [A, f, p]) => s + A * sin(x * f + p), 0); };
// lungo un segmento spezzato: quanto dista un punto
const tubo = (P, w) => (x, y) => { let b = 1e9; for (let i = 0; i < P.length - 1; i++) { const [a, c] = P[i], [d, e] = P[i + 1], u = d - a, v = e - c, k = clamp(((x - a) * u + (y - c) * v) / (u * u + v * v), 0, 1); b = min(b, hypot(x - a - u * k, y - c - v * k)); } return b - w; };
const uovo = (cx, cy, rx, ry) => (x, y) => (hypot((x - cx) / rx, (y - cy) / ry) - 1) * min(rx, ry);
function classica(r) {
  const j = a => (r() - .5) * 2 * a, w = 2700, h = 900, sq = onde(r, 5, 9, 170), sf = onde(r, 5, 16, 260), xi = 1560 + j(60), xc = 830 + j(50), xa = 2420 + j(50);
  const fondo = interp([[0, -66], [60, -40], [105, 10], [165, 128], [320, 172], [450, 132], [545, 92], [625, 140], [770, 232], [900, 214], [1040, 262], [1110, 400], [1180, 690], [1300, 850], [1700, 872], [2050, 836], [2140, 620], [2220, 440], [2400, 402], [2560, 330], [2632, 60], [2672, -46], [2700, -62]]);
  const piu = [uovo(262 + j(30), 8, 38, 34), uovo(690 + j(20), 210, 20, 88), uovo(1010 + j(20), 236, 18, 70), uovo(1350 + j(50), 846, 30, 120), uovo(1900 + j(60), 846, 40, 170), uovo(xa, 14, 60, 104)];
  const isola = (x, y) => abs(x - xi - 14 * sin(y / 60)) - (y < 0 ? 78 + y * 1.4 : y < 120 ? 78 - y * .16 : 59 + (y - 120) * .15) - 7 * sin(y / 34 + 1); // il monte sommerso, con l'isola in cima
  const lastre = []; for (let x = 2150 + j(20); x < 2590; x += 74 + r() * 44) { const l = 24 + r() * 14; if (abs(x - xa) > 74 + l) lastre.push([x, l, 11 + r() * 10]); } for (const [x, l, a] of lastre) piu.push((X, Y) => max(abs(X - x) - l, abs(Y - 3) - a) );
  const meno = [uovo(960, 660, 265, 118), tubo([[xc, 200], [xc - 20, 340], [xc + 40, 560]], 25), tubo([[1160, 345], [1010, 385], [900, 330], [xc, 330]], 22), tubo([[338, 160], [420, 300], [560, 420], [740, 610]], 24), tubo([[2320, 400], [2240, 560], [2060, 660]], 27), tubo([[1420, 330], [1700, 330]], 31), tubo([[1380, 650], [1740, 640]], 38), uovo(1010 + 0, 262, 30, 20)];
  const f = (x, y) => { let s = (fondo(x) + (x > 120 && x < 2600 ? (y > 380 || x > 1100 ? sf(x) : sq(x)) : 0) - y); if (y > -60 && isola(x, y) < s) s = isola(x, y); for (const p of piu) s = min(s, p(x, y)); for (const m of meno) s = max(s, -m(x, y)); return s > 0; };
  return { w, h, f, lastre, xi, xa, correnti: [{ x0: 1130, x1: 1470, y0: 60, y1: 130, v: 46 }, { x0: 1640, x1: 2130, y0: 110, y1: 190, v: 46 }, { x0: 1640, x1: 2100, y0: 380, y1: 450, v: -42 }, { x0: 1190, x1: 1460, y0: 420, y1: 490, v: -42 }] };
}
function laguna(r) {
  const j = a => (r() - .5) * 2 * a, w = 2100, h = 760, m = 1050, sq = onde(r, 5, 9, 160), specchio = x => m - abs(x - m);
  const fondo = interp([[0, -60], [50, 0], [110, 170], [330, 236], [560, 250], [650, 300], [760, 590], [1050, 716]]), a = 700 + j(20), piu = [uovo(395 + j(16), 200, 19, 80), uovo(620, 268, 24, 60), uovo(1050, 706, 60, 150), uovo(1050, 60, 92, 74), uovo(870 + j(20), 690, 26, 110)], meno = [tubo([[270, 220], [330, 380], [520, 440], [790, 470]], 27), tubo([[560, 240], [540, 440]], 23), tubo([[960, 96], [1050, 78]], 20)];
  const f = (X, y) => { const x = specchio(X); let s = fondo(x) + (x > 120 ? sq(x) : 0) - y; for (const p of piu) s = min(s, p(x, y)); for (const q of meno) s = max(s, -q(x, y)); return s > 0; };
  return { w, h, f, lastre: [], xi: 1050, perle: 1, correnti: [{ x0: 720, x1: 1380, y0: 190, y1: 260, v: 0 }], conche: [[210, 0], [490, 1]] };
}
export class Mappa {
  constructor(tipo, seme) {
    const r = rng(seme), T = tipo === 'perle' ? laguna(r) : classica(r); Object.assign(this, T, { tipo }); const n = this.n = floor(T.w / C) + 1, m = this.m = floor((T.h - CIELO) / C) + 1, N = n * m, S = new Uint8Array(N); // S = 1 acqua o aria
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) S[y * n + x] = T.f(x * C, CIELO + y * C) ? 1 : 0; for (let x = 0; x < n; x++) S[(m - 1) * n + x] = 0;
    // le bolle senza uscita diventano roccia
    const V = new Uint8Array(N), Q = [floor(n / 2)]; V[Q[0]] = 1; while (Q.length) { const i = Q.pop(), x = i % n, y = floor(i / n); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b, k = v * n + u; if (u >= 0 && v >= 0 && u < n && v < m && S[k] && !V[k]) { V[k] = 1; Q.push(k); } } }
    const e = edt(V, n, m), q = edt(V.map(v => 1 - v), n, m); this.D_ = new Float32Array(N); for (let i = 0; i < N; i++) this.D_[i] = (V[i] ? e[i] - .5 : .5 - q[i]) * C; for (let k = 0; k < 2; k++) sfuma(this.D_, n, m);
    this.semina(r); this.maglia();
  }
  // distanza dalla roccia, e verso dove si allontana
  D(x, y) { const n = this.n, u = clamp(x / C, 0, n - 1.001), v = clamp((y - CIELO) / C, 0, this.m - 1.001), i = floor(u), j = floor(v), a = u - i, b = v - j, k = j * n + i, d = this.D_; return (d[k] * (1 - a) + d[k + 1] * a) * (1 - b) + (d[k + n] * (1 - a) + d[k + n + 1] * a) * b; }
  G(x, y) { const a = this.D(x + 5, y) - this.D(x - 5, y), b = this.D(x, y + 5) - this.D(x, y - 5), l = hypot(a, b) || 1; return [a / l, b / l]; }
  zona(x, y) { // che acqua è: due numeri fra 0 e 1 per il sale, uno per il freddo, uno per la profondità
    if (this.perle) return { dolce: 0, salata: 1, freddo: 0, caldo: 1, fondo: y > AB ? 1 : 0, alto: y < AB - 90 ? 1 : 0 };
    return { dolce: x < 500 ? 1 : 0, salata: x > 600 ? 1 : 0, freddo: x > 2110 && y < 600 ? 1 : 0, caldo: x < 1990 && y < AB ? 1 : 0, fondo: y > AB ? 1 : 0, alto: y < AB - 100 ? 1 : 0 };
  }
  luogo(x, y) { if (y > AB - 40) return 'abisso'; if (this.perle) return abs(x - this.w / 2) < 370 ? 'mare' : 'barriera'; return x < 560 ? 'dolce' : x < 1120 ? 'barriera' : x < 2080 ? 'mare' : 'ghiaccio'; }
  // il primo fondale sotto un punto
  suolo(x, y) { let q = y; for (let i = 0; i < 160; i++) { const d = this.D(x, q); if (d < .8) return q; q += max(1.2, d * .8); if (q > this.h) break; } return this.h; }
  libero(x, y, r) { for (let i = 0; i < 14; i++) { const d = this.D(x, y); if (d >= r) return [x, y]; const [a, b] = this.G(x, y); x = clamp(x + a * (r - d + 1), r, this.w - r); y = clamp(y + b * (r - d + 1), CIELO + r, this.h - r); } const o = this.vicino(x, y, r); return o || [x, y]; }
  // piante, coralli, anemoni, bocche calde. piante = nascondigli [x, y del fondo, mezza larghezza, altezza, tipo]
  semina(r) {
    this.piante = []; this.anemoni = []; this.bocche = []; this.cose = []; const passi = []; for (let x = 40; x < this.w - 30; x += 13) for (let y = CIELO + 40; y < this.h - 16; y += 9) if (this.D(x, y) > 6 && this.D(x, y + 9) <= 6 && this.G(x, y + 9)[1] < -.55) passi.push([x, this.suolo(x, y)]);
    this.passi = passi; let ultima = {}; for (const [x, y] of r.shuffle(passi.slice())) {
      const l = this.luogo(x, y), alto = this.D(x, y - 60), vicina = (L, d) => L.some(p => hypot((p.x ?? p[0]) - x, (p.y ?? p[1]) - y) < d); if (y < 14) { if (y < -4 && !vicina(this.cose, 34)) this.cose.push({ x, y, k: l === 'dolce' || this.tipo !== 'perle' && x < 600 ? 'mangrovia' : l === 'ghiaccio' ? 'neve' : 'palma', s: .8 + r() * .5, v: floor(r() * 9) }); continue; }
      if (this.conche && y < 400 && this.conche.some(([q]) => min(abs(x - q), abs(this.w - x - q)) < 58)) continue; // attorno alle conchiglie il fondo resta libero
      if (l === 'barriera' && y < 330 && !vicina(this.anemoni, 105) && this.anemoni.length < 9 && alto > 30) { this.anemoni.push({ x, y, v: floor(r() * 3) }); continue; }
      if (l === 'abisso' && !vicina(this.bocche, 250) && y > AB + 170 && alto > 20) { this.bocche.push({ x, y }); continue; }
      const tipo = l === 'dolce' ? 'canne' : l === 'barriera' ? 'erba' : l === 'abisso' ? 'tubi' : 'kelp', d = tipo === 'kelp' ? 130 : 150, h = tipo === 'kelp' ? 118 : tipo === 'canne' ? 84 : tipo === 'erba' ? 54 : 48, mw = tipo === 'kelp' ? 40 : 34; if (alto > 34 && !vicina(this.piante, d) && !vicina(this.anemoni, 60) && !vicina(this.bocche, 70)) { const H = min(h * (.85 + r() * .4), y - 12); if (H > 30) this.piante.push({ x, y, w: mw * (.8 + r() * .5), h: H, k: tipo, v: floor(r() * 99) }); continue; }
      if (!vicina(this.cose, l === 'barriera' ? 19 : 44) && !vicina(this.anemoni, 24) && !vicina(this.bocche, 26)) this.cose.push({ x, y, k: l === 'barriera' ? 'corallo' : l === 'abisso' ? 'spugna' : l === 'ghiaccio' ? 'stella' : l === 'dolce' ? 'radice' : 'sasso', s: .7 + r() * .7, v: floor(r() * 9) });
    }
    this.cose.sort((a, b) => a.x - b.x);
  }
  // ---------- le strade: una maglia più larga, con lo spazio libero in ogni punto
  maglia() { const S = this.S = 20, a = this.an = floor(this.w / S), b = this.am = floor((this.h - CIELO) / S), N = a * b; this.L = new Float32Array(N); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) this.L[j * a + i] = this.D((i + .5) * S, CIELO + (j + .5) * S); this.g_ = new Float32Array(N); this.v_ = new Int32Array(N); this.p_ = new Int32Array(N); this.giro = 0; }
  cella(x, y) { return clamp(floor((y - CIELO) / 20), 0, this.am - 1) * this.an + clamp(floor(x / 20), 0, this.an - 1); }
  punto(i) { return [(i % this.an + .5) * 20, CIELO + (floor(i / this.an) + .5) * 20]; }
  vicino(x, y, r) { let b = 1e18, k = -1; for (let i = 0; i < this.L.length; i++) if (this.L[i] >= r) { const [u, v] = this.punto(i), d = (u - x) ** 2 + (v - y) ** 2; if (d < b) { b = d; k = i; } } return k < 0 ? null : this.punto(k); }
  // si va dritti da qui a lì? tetto = -1 per chi non può uscire dall'acqua
  dritto(x, y, X, Y, r, tetto) { const d = hypot(X - x, Y - y); if (d < 1) return true; const a = (X - x) / d, b = (Y - y) / d; for (let s = 0; s < d;) { const u = x + a * s, v = y + b * s, q = this.D(u, v); if (q < r || tetto && v < tetto - 2) return false; s += max(5, q - r); } return true; }
  // la strada più corta: verso un punto, o verso la prima cella che va bene a buona(x, y). costo(x, y) rende care le acque sbagliate
  strada(x, y, r, vola, meta, buona, costo, tetto = 2600) {
    const n = this.an, m = this.am, L = this.L, g = this.g_, V = this.v_, P = this.p_, G = ++this.giro; let s = this.cella(x, y); if (L[s] < r) { let b = 1e9, k = s; const sx = s % n, sy = floor(s / n); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const u = sx + i, v = sy + j; if (u < 0 || v < 0 || u >= n || v >= m) continue; const q = v * n + u, [a, c] = this.punto(q), d = hypot(a - x, c - y); if (L[q] >= r && d < b) { b = d; k = q; } } s = k; }
    const e = meta ? this.cella(meta[0], meta[1]) : -1, ex = e % n, ey = floor(e / n), H = [[0, s]]; g[s] = 0; V[s] = G; P[s] = -1; let fatte = 0, arrivo = -1, bd = 1e9, bk = s;
    while (H.length && fatte++ < tetto) {
      const [f, i] = pesca(H), X = i % n, Y = floor(i / n); if (meta) { const d = max(abs(X - ex), abs(Y - ey)); if (d < bd) { bd = d; bk = i; } if (d <= 0) { arrivo = i; break; } } else { const [a, b] = this.punto(i); if (buona(a, b)) { arrivo = i; break; } } if (f > g[i] + (meta ? hypot(X - ex, Y - ey) : 0) + .01) continue;
      for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { if (!j && !k) continue; const u = X + k, v = Y + j; if (u < 0 || v < 0 || u >= n || v >= m) continue; const q = v * n + u; if (L[q] < r || (!vola && v < 13)) continue; if (j && k && (L[Y * n + u] < r * .7 || L[v * n + X] < r * .7)) continue; const [a, b] = this.punto(q), c = g[i] + (j && k ? 1.414 : 1) * (costo ? costo(a, b) : 1) + (L[q] < r + 8 ? .5 : 0); if (V[q] !== G || c < g[q] - .001) { V[q] = G; g[q] = c; P[q] = i; metti(H, [c + (meta ? hypot(u - ex, v - ey) : 0), q]); } }
    }
    if (arrivo < 0) { if (!meta || bk === s) return null; arrivo = bk; } const R = []; for (let i = arrivo; i !== -1; i = P[i]) R.push(this.punto(i)); R.reverse(); if (meta && arrivo === e && this.D(meta[0], meta[1]) >= r) R.push(meta); return R;
  }
}
const metti = (H, v) => { let i = H.push(v) - 1; while (i) { const p = i - 1 >> 1; if (H[p][0] <= v[0]) break; H[i] = H[p]; i = p; } H[i] = v; };
const pesca = H => { const t = H[0], v = H.pop(); if (H.length) { let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= v[0]) break; H[i] = H[c]; i = c; } H[i] = v; } return t; };
function edt(V, n, m) { // distanza esatta dalla cella a 0 più vicina
  const F = new Float64Array(n * m), I = 1e12, U = max(n, m), f = new Float64Array(U), v = new Int32Array(U), z = new Float64Array(U + 1), d = new Float64Array(U);
  const riga = l => { let k = 0; v[0] = 0; z[0] = -I; z[1] = I; for (let q = 1; q < l; q++) { let s; do { const p = v[k]; s = ((f[q] + q * q) - (f[p] + p * p)) / (2 * q - 2 * p); } while (s <= z[k] && --k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = I; } k = 0; for (let q = 0; q < l; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + f[v[k]]; } };
  for (let i = 0; i < n * m; i++) F[i] = V[i] ? 1e7 : 0; for (let x = 0; x < n; x++) { for (let y = 0; y < m; y++) f[y] = F[y * n + x]; riga(m); for (let y = 0; y < m; y++) F[y * n + x] = d[y]; } for (let y = 0; y < m; y++) { for (let x = 0; x < n; x++) f[x] = F[y * n + x]; riga(n); for (let x = 0; x < n; x++) F[y * n + x] = d[x]; } return F.map(sqrt);
}
function sfuma(D, n, m) { const E = D.slice(); for (let y = 1; y < m - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; D[i] = (E[i] * 4 + E[i - 1] * 2 + E[i + 1] * 2 + E[i - n] * 2 + E[i + n] * 2 + E[i - n - 1] + E[i - n + 1] + E[i + n - 1] + E[i + n + 1]) / 16; } }
