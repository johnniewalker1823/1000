// Una tela di 320×200 punti a 32 colori, come sulle macchine a 16 bit: si disegna per numeri di colore, le sfumature sono a retino.
// Non usa il browser: le stesse immagini si fanno anche con node (vedi prova.mjs).
const { min, max, floor, ceil, sqrt, round, abs } = Math;
export const LW = 320, LH = 200;
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
// colori fissi: 0 nero, 1 contorno, 2-4 pelle, 5-7 pigiama, 8-9 capelli, 10-11 calzini, 12 bianco. Dal 13 in poi quelli della scena
const FISSI = ['#000', '#112', '#a64', '#d97', '#fca', '#631', '#b72', '#eb5', '#213', '#546', '#811', '#d32', '#ffe'];
const hex = c => { const v = c.length === 4 ? [1, 2, 3].map(i => parseInt(c[i], 16) * 17) : [1, 3, 5].map(i => round(parseInt(c.slice(i, i + 2), 16) / 17) * 17); return (255 << 24 | v[2] << 16 | v[1] << 8 | v[0]) >>> 0; };
// rampe: { nome: [scuro … chiaro] } → numeri di colore. giu/su: lo stesso colore un gradino più scuro o più chiaro, per ombre e luci
export function tavolozza(rampe) {
  const C = [...FISSI], P = { nora: [5, 6, 7], pelle: [2, 3, 4], cap: [8, 9], rosso: [10, 11] }; for (const k in rampe) P[k] = rampe[k].map(c => { const i = C.indexOf(c, 13); return i > 0 ? i : C.push(c) - 1; });
  P.col = new Uint32Array(64); C.forEach((c, i) => P.col[i] = hex(c)); P.quanti = C.length; P.giu = Uint8Array.from({ length: 64 }, (_, i) => i); P.su = P.giu.slice();
  for (const k of ['nora', 'pelle', 'cap', 'rosso', ...Object.keys(rampe)]) P[k].forEach((c, i) => { if (P.giu[c] === c) P.giu[c] = i ? P[k][i - 1] : 1; if (P.su[c] === c && i < P[k].length - 1) P.su[c] = P[k][i + 1]; }); P.giu[12] = P.giu[0] = 0; P.giu[1] = 0; P.giu[12] = P.pelle[2]; return P;
}
export class Tela {
  constructor(w = LW, h = LH) { this.w = w; this.h = h; this.p = new Uint8Array(w * h); this.ox = 0; this.oy = 0; }
  copia(t, da = 0) { if (t.w === this.w) this.p.set(t.p); else for (let y = 0; y < this.h; y++) this.p.set(t.p.subarray(y * t.w + da, y * t.w + da + this.w), y * this.w); }
  metti(x, y, c) { x = floor(x - this.ox); y = floor(y - this.oy); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; this.p[i] = typeof c === 'function' ? c(x + this.ox, y + this.oy, this.p[i]) : c; }
  // ogni figura è una prova «dentro o fuori» sul suo rettangolo
  area(x0, y0, x1, y1, dentro, c) {
    const { w, h, p, ox, oy } = this, f = typeof c === 'function'; x0 = max(0, floor(x0 - ox)); y0 = max(0, floor(y0 - oy)); x1 = min(w, ceil(x1 - ox)); y1 = min(h, ceil(y1 - oy));
    for (let y = y0; y < y1; y++) for (let x = x0, i = y * w + x0; x < x1; x++, i++) if (!dentro || dentro(x + ox + .5, y + oy + .5)) p[i] = f ? c(x + ox, y + oy, p[i]) : c;
  }
  rect(x, y, w, h, c) { x = round(x); y = round(y); this.area(x, y, x + round(w), y + round(h), null, c); }
  oval(x, y, a, b, c) { if (a > 0 && b > 0) this.area(x - a, y - b, x + a, y + b, (u, v) => { u = (u - x) / a; v = (v - y) / b; return u * u + v * v <= 1; }, c); }
  anello(x, y, a, b, s, c) { this.area(x - a, y - b, x + a, y + b, (u, v) => { u -= x; v -= y; const q = u * u / a / a + v * v / b / b; const r = u * u / (a - s) / (a - s) + v * v / (b - s) / (b - s); return q <= 1 && r > 1; }, c); }
  poli(P, c) {
    let y0 = 1e9, y1 = -1e9; for (const q of P) { y0 = min(y0, q[1]); y1 = max(y1, q[1]); } const { w, h, p, ox, oy } = this, f = typeof c === 'function';
    for (let y = max(0, floor(y0 - oy)); y < min(h, ceil(y1 - oy)); y++) { const v = y + oy + .5, X = []; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a[1] > v !== b[1] > v) X.push((b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]) + a[0]); } X.sort((a, b) => a - b); for (let k = 0; k + 1 < X.length; k += 2) for (let x = max(0, round(X[k] - ox)), e = min(w, round(X[k + 1] - ox)), i = y * w + x; x < e; x++, i++) p[i] = f ? c(x + ox, y + oy, p[i]) : c; }
  }
  // un bastone che può assottigliarsi: braccia, gambe, corde, tubi. tinta: numero, funzione, oppure rampa (tondo, con la luce da sinistra in alto)
  caps(x1, y1, r1, x2, y2, r2, c, lu = .15) {
    const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || .001, R = max(r1, r2); let nx = 0, ny = 0; const { w, h, p, ox, oy } = this, f = typeof c === 'function', ram = Array.isArray(c), n = ram ? c.length : 0;
    for (let y = max(0, floor(min(y1, y2) - R - oy)), ye = min(h, ceil(max(y1, y2) + R - oy)); y < ye; y++) for (let x = max(0, floor(min(x1, x2) - R - ox)), xe = min(w, ceil(max(x1, x2) + R - ox)), i = y * w + x; x < xe; x++, i++) {
      const u = x + ox + .5, v = y + oy + .5, t = max(0, min(1, ((u - x1) * dx + (v - y1) * dy) / L)), r = r1 + (r2 - r1) * t; nx = u - x1 - dx * t; ny = v - y1 - dy * t; if (nx * nx + ny * ny > r * r) continue;
      p[i] = ram ? c[max(0, min(n - 1, floor((.55 + lu - (nx * .45 + ny * .5) / (r || 1)) * (n - 1) + B4[(y & 3) * 4 + (x & 3)])))] : f ? c(x + ox, y + oy, p[i]) : c;
    }
  }
  filo(P, r, c) { for (let i = 1; i < P.length; i++) this.caps(P[i - 1][0], P[i - 1][1], r, P[i][0], P[i][1], r, c); }
  linea(x1, y1, x2, y2, c) { const n = max(1, ceil(max(abs(x2 - x1), abs(y2 - y1)))); for (let i = 0; i <= n; i++) this.metti(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, c); }
  // disegno a punti scritto a mano: righe di lettere, M dice che colore è ogni lettera; v = -1 guarda dall'altra parte
  punti(R, x, y, M, v = 1) { x = round(x); y = round(y); const n = R[0].length; R.forEach((r, j) => { for (let i = 0; i < n; i++) { const c = M[r[i]]; if (c !== undefined) this.metti(v > 0 ? x + i : x + n - 1 - i, y + j, c); } }); }
}
// ---------- tinte a retino
export const ret = (R, t, x, y) => R[max(0, min(R.length - 1, floor(t * (R.length - 1) + B4[(y & 3) * 4 + (x & 3)])))];
export const vert = (R, y0, y1) => (x, y) => ret(R, (y - y0) / (y1 - y0), x, y);
export const oriz = (R, x0, x1) => (x, y) => ret(R, (x - x0) / (x1 - x0), x, y);
export const raggio = (R, cx, cy, r, sy = 1) => (x, y) => { const a = x - cx, b = (y - cy) * sy; return ret(R, 1 - sqrt(a * a + b * b) / r, x, y); }; // chiaro al centro
export const palla = (R, cx, cy, a, b = a, lu = .5) => (x, y) => { const u = (x - cx) / a, v = (y - cy) / b; return ret(R, lu - u * .38 - v * .45 + .18 * (1 - u * u - v * v), x, y); };
export const cil = (R, x0, x1, l = .32) => (x, y) => { const u = (x - x0) / (x1 - x0); return ret(R, 1 - abs(u - l) / max(l, 1 - l) * 1.05, x, y); }; // cilindro in piedi
export const cilo = (R, y0, y1, l = .25) => (x, y) => { const u = (y - y0) / (y1 - y0); return ret(R, 1 - abs(u - l) / max(l, 1 - l) * 1.05, x, y); }; // cilindro sdraiato
export const ombra = (P, q = .5) => (x, y, v) => B4[(y & 3) * 4 + (x & 3)] < q ? P.giu[v] : v;
export const ombra2 = (P, q = .5) => (x, y, v) => B4[(y & 3) * 4 + (x & 3)] < q ? P.giu[P.giu[v]] : P.giu[v];
export const luce = (P, q = .5) => (x, y, v) => B4[(y & 3) * 4 + (x & 3)] < q ? P.su[v] : v;
export const luceT = (P, cx, cy, r, sy = 1, f = 1) => (x, y, v) => { const a = x - cx, b = (y - cy) * sy, q = f * (1 - sqrt(a * a + b * b) / r), z = B4[(y & 3) * 4 + (x & 3)]; return q > 1 + z ? P.su[P.su[v]] : q > z ? P.su[v] : v; };
export const vela = (c, q) => (x, y, v) => B4[(y & 3) * 4 + (x & 3)] < q ? c : v; // un colore steso a metà
// numeri a caso ma sempre gli stessi: legno, polvere, stelle
export const seme = n => { let a = n | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const grana = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const TELA_NUMERI = [['.##.', '#..#', '#..#', '#..#', '.##.'], ['.#..', '##..', '.#..', '.#..', '###.'], ['###.', '...#', '.##.', '#...', '####'], ['###.', '...#', '.##.', '...#', '###.'], ['#..#', '#..#', '####', '...#', '...#'], ['####', '#...', '###.', '...#', '###.'], ['.##.', '#...', '###.', '#..#', '.##.'], ['####', '...#', '..#.', '.#..', '.#..'], ['.##.', '#..#', '.##.', '#..#', '.##.'], ['.##.', '#..#', '.###', '...#', '.##.']];
