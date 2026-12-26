// Pianeti dipinti pixel per pixel: superfici generate una volta sola, avvolte su una sfera illuminata che gira piano, con le nubi più svelte del suolo.
import { rng, TAU } from '../../js/util.js';
export const COL = ['#55ccff', '#ff6b4a', '#ffcb47', '#c98bff'], NEU = '#9fb0b8';
export const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, velo = (c, a) => { const [r, g, b] = rgb(c); return `rgba(${r},${g},${b},${a})`; };
const TW = 256, TH = 128, L = (() => { const v = [-.56, -.52, .64], l = Math.hypot(...v); return v.map(x => x / l); })();

// ---- rumore sulla sfera: nessuna cucitura
const PER = new Uint8Array(512), VAL = new Float32Array(256); { const r = rng(4711); const p = [...Array(256).keys()]; r.shuffle(p); for (let i = 0; i < 512; i++) PER[i] = p[i & 255]; for (let i = 0; i < 256; i++) VAL[i] = r(); }
function nota(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z; const u = x * x * (3 - 2 * x), v = y * y * (3 - 2 * y), w = z * z * (3 - 2 * z), h = (a, b, c) => VAL[PER[PER[PER[X + a & 255] + (Y + b & 255)] + (Z + c & 255)]], m = (a, b, k) => a + (b - a) * k; return m(m(m(h(0, 0, 0), h(1, 0, 0), u), m(h(0, 1, 0), h(1, 1, 0), u), v), m(m(h(0, 0, 1), h(1, 0, 1), u), m(h(0, 1, 1), h(1, 1, 1), u), v), w); }
const fbm = (x, y, z, n) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * nota(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 11.3; a *= .5; } return s / (1 - a * 2); };
const sfuma = (S, v) => { for (let i = 1; i < S.length; i++) if (v <= S[i][0]) { const a = S[i - 1], b = S[i], k = Math.max(0, (v - a[0]) / (b[0] - a[0])); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; } const z = S.at(-1); return [z[1], z[2], z[3]]; }, S = (...a) => a.map(([k, c]) => [k, ...rgb(c)]);
const pass = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const TERRE = [S([0, '#0b2f66'], [.44, '#1668a8'], [.497, '#3fb0c4'], [.505, '#d9c98a'], [.54, '#5c9a4a'], [.62, '#2f7040'], [.7, '#7d6a48'], [.8, '#e8e4dc']), S([0, '#0e4a58'], [.42, '#1f8a90'], [.495, '#6fd0bd'], [.505, '#e6cf92'], [.55, '#a3a84e'], [.64, '#5f8a3c'], [.72, '#8f6a44'], [.8, '#efe6d6'])];
const FASCE = [S([0, '#8a5a3a'], [.25, '#d9a266'], [.4, '#f3dcae'], [.55, '#c98a56'], [.7, '#f0d09a'], [.85, '#a96c46'], [1, '#e9c48c']), S([0, '#5a5f8e'], [.25, '#97a6cc'], [.4, '#e6e4ee'], [.55, '#8f8fbd'], [.7, '#d6cfe2'], [.85, '#6c6fa2'], [1, '#c5c6de'])];
// tinta: rgb; nub: velo di nubi 0-1; luce: quanto brilla da sé 0-1
function stoffa(k, v) {
  const n = TW * TH, tinta = new Uint8Array(n * 3), nub = new Uint8Array(n), luce = new Uint8Array(n), r = rng(k.length * 97 + v * 31 + 5), o = v * 19.3 + k.length * 5.1;
  const cr = Array.from({ length: k === 'bastione' ? 26 : 0 }, () => { const a = r() * TAU, z = r() * 2 - 1, q = Math.sqrt(1 - z * z); return [Math.cos(a) * q, z, Math.sin(a) * q, .06 + r() * r() * .26]; });
  for (let j = 0; j < TH; j++) { const la = (j + .5) / TH * Math.PI, y = Math.cos(la), q = Math.sin(la); for (let i = 0; i < TW; i++) {
    const lo = i / TW * TAU, x = Math.cos(lo) * q, z = Math.sin(lo) * q, p = j * TW + i; let c, nu = 0, lu = 0;
    if (k === 'vivo') { const w = fbm(x * 1.5 + o, y * 1.5, z * 1.5, 3) - .5, h = fbm(x * 1.9 + o + w, y * 1.9 + w, z * 1.9, 5); c = sfuma(TERRE[v], .5 + (h - .49) * 1.5); const po = pass(.8, .9, Math.abs(y) + (h - .5) * .5); c = c.map(a => a + (236 - a) * po); const s = fbm(x * 2.2 + o + 40 + w * 3, y * 4.4 + w * 2, z * 2.2, 4); nu = pass(.5, .68, s) * .92; }
    else if (k === 'fucina') { const w = fbm(x * 2 + o, y * 2, z * 2, 3) - .5, h = fbm(x * 3 + o, y * 3, z * 3, 4), cre = 1 - Math.abs(fbm(x * 2.4 + o + w * 2, y * 2.4 + w * 2, z * 2.4 + 9, 4) - .5) * 9, lago = pass(.6, .72, fbm(x * 1.6 + o + 60, y * 1.6, z * 1.6, 3)); lu = Math.max(pass(.35, .95, cre), lago * .95); const b = 34 + h * 62; c = [b * 1.12, b * .82, b * .74]; const f = [255, 96 + 130 * Math.max(0, cre) ** 3 + lago * 30, 22 + 60 * Math.max(0, cre) ** 5]; c = c.map((a, m) => a + (f[m] - a) * lu); nu = pass(.62, .8, fbm(x * 2 + o + 90, y * 4, z * 2, 3)) * .4; }
    else if (k === 'bastione') { let h = fbm(x * 2.6 + o, y * 2.6, z * 2.6, 5), b = 112 + (h - .5) * 150; for (const [a, e, f, g] of cr) { const d = Math.acos(Math.max(-1, Math.min(1, x * a + y * e + z * f))) / g; if (d < 1.25) b += d < .82 ? -30 * (1 - d * d * .7) : 34 * (1 - Math.abs(d - .98) / .27); } c = [b * .93, b * .99, b * 1.12]; const u = lo / TAU * 16, t = la / Math.PI * 9, gr = Math.min(Math.abs(u - Math.round(u)), Math.abs(t - Math.round(t))); if (gr < .035 && q > .3) { c = [64, 74, 96]; } if (Math.hypot(u - Math.round(u), t - Math.round(t)) < .11 && q > .3) { lu = 1; c = [255, 226, 160]; } }
    else if (k === 'gigante') { const w = fbm(x * 2 + o, y * 3, z * 2, 4) - .5, w2 = fbm(x * 6 + o, y * 14, z * 6, 3) - .5, t = y * 3.1 + w * .55 + w2 * .22 + 40, u = Math.abs(((t % 2) + 2) % 2 - 1); c = sfuma(FASCE[v], u); const d = Math.hypot(((lo - 2.1 + Math.PI * 3) % TAU - Math.PI) * q * 1.0, (y + .32) * 2.1); if (d < .42) { const m = 1 - pass(.24, .42, d), g = v ? [240, 240, 250] : [196, 82, 52]; c = c.map((a, e) => a + (g[e] * (.86 + .28 * Math.sin(d * 34 + w * 8)) - a) * m * .85); } }
    else { const h = fbm(x * 5 + o, y * 5, z * 5, 4), g = fbm(x * 11, y * 11 + o, z * 11, 2); lu = 1; const m = pass(.34, .7, h * .7 + g * .3); c = [255, 150 + 90 * m, 40 + 120 * m]; if (h < .36) c = [226, 96, 24]; }
    tinta[p * 3] = Math.max(0, Math.min(255, c[0])); tinta[p * 3 + 1] = Math.max(0, Math.min(255, c[1])); tinta[p * 3 + 2] = Math.max(0, Math.min(255, c[2])); nub[p] = nu * 255; luce[p] = lu * 255;
  } }
  return { tinta, nub, luce, nubi: k === 'vivo' || k === 'fucina' };
}
const MAG = new Map(); const prendi = (k, v) => { const c = k + v; let s = MAG.get(c); if (!s) MAG.set(c, s = stoffa(k, v)); return s; };
// si preparano prima di cominciare, un po' alla volta
export async function prepara() { for (const k of ['vivo', 'fucina', 'bastione', 'gigante']) for (const v of [0, 1]) { prendi(k, v); await new Promise(f => setTimeout(f)); } prendi('sole', 0); }
export const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const ARIA = { vivo: [130, 200, 255], fucina: [255, 130, 60], bastione: [150, 175, 220], gigante: [255, 232, 196], sole: [255, 210, 120] };

export class Sfera {
  constructor(k, v, R, sd) {
    this.k = k; this.st = prendi(k, v); const N = this.N = Math.ceil(R) * 2 + 2; this.R = R; this.c = tela(N, N); this.g = this.c.getContext('2d'); this.im = this.g.createImageData(N, N); const r = rng(sd * 13 + 7), inc = (r() - .5) * .8, ci = Math.cos(inc), si = Math.sin(inc); this.giro = r() * TW; this.vel = (k === 'gigante' ? 3.4 : k === 'sole' ? 1.6 : 2) * (.8 + r() * .5);
    const P = [], A = ARIA[k]; this.A = A;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = (x + .5 - N / 2) / R, Y = (y + .5 - N / 2) / R, q = X * X + Y * Y, d = Math.sqrt(q), al = Math.max(0, Math.min(1, (1 - d) * R + .5)); if (!al) continue; const z = Math.sqrt(Math.max(0, 1 - q)), a = X * ci - Y * si, b = X * si + Y * ci, la = Math.acos(Math.max(-1, Math.min(1, -b))), lo = Math.atan2(a, z), lam = X * L[0] + Y * L[1] + z * L[2];
      P.push([y * N + x, Math.min(TH - 1, la / Math.PI * TH | 0) * TW, lo / TAU * TW + TW, k === 'sole' ? .72 + z * .34 : .05 + 1.12 * pass(-.12, .95, lam), k === 'sole' ? 0 : (1 - z) ** 2.6 * pass(-.35, .6, lam) * .95, al * 255, k === 'sole' ? 0 : pass(-.2, .25, lam)]); }
    const n = this.n = P.length; this.i = new Int32Array(n); this.rg = new Int32Array(n); this.u = new Float32Array(n); this.li = new Float32Array(n); this.bo = new Float32Array(n); this.al = new Uint8Array(n); P.forEach((p, j) => { this.i[j] = p[0] * 4; this.rg[j] = p[1]; this.u[j] = p[2]; this.li[j] = p[3]; this.bo[j] = p[4]; this.al[j] = p[5]; }); this.fai(0);
  }
  fai(t) {
    const { n, i, rg, u, li, bo, al, st, A } = this, { tinta, nub, luce, nubi } = st, d = this.im.data, ro = ((this.giro + t * this.vel) % TW + TW) % TW, rn = ((this.giro + t * (this.vel * 1.6 + .5)) % TW + TW) % TW, a0 = A[0], a1 = A[1], a2 = A[2];
    for (let j = 0; j < n; j++) {
      const U = u[j] + ro, a = U | 0, f = U - a, p = rg[j] + a % TW, q = rg[j] + (a + 1) % TW, e = 1 - f; let R = tinta[p * 3] * e + tinta[q * 3] * f, G = tinta[p * 3 + 1] * e + tinta[q * 3 + 1] * f, B = tinta[p * 3 + 2] * e + tinta[q * 3 + 2] * f, l = li[j]; const s = (luce[p] * e + luce[q] * f) / 255;
      if (nubi) { const V = u[j] + rn, b = V | 0, h = V - b, m = (nub[rg[j] + b % TW] * (1 - h) + nub[rg[j] + (b + 1) % TW] * h) / 255; R += (250 - R) * m; G += (250 - G) * m; B += (252 - B) * m; }
      if (s > 0) l += (1.05 - l) * s; const k = bo[j], z = i[j]; R = R * l * (1 - k * .5) + a0 * k; G = G * l * (1 - k * .5) + a1 * k; B = B * l * (1 - k * .5) + a2 * k; d[z] = R > 255 ? 255 : R; d[z + 1] = G > 255 ? 255 : G; d[z + 2] = B > 255 ? 255 : B; d[z + 3] = al[j];
    }
    this.g.putImageData(this.im, 0, 0);
  }
}

// alone attorno a un pianeta, del colore di chi lo tiene
export function alone(c, R, forza = 1) { const Q = R * 1.75, t = tela(Q * 2, Q * 2), g = t.getContext('2d'), z = g.createRadialGradient(Q, Q, R * .86, Q, Q, Q); z.addColorStop(0, velo(c, .62 * forza)); z.addColorStop(.18, velo(c, .34 * forza)); z.addColorStop(.5, velo(c, .1 * forza)); z.addColorStop(1, velo(c, 0)); g.fillStyle = z; g.fillRect(0, 0, Q * 2, Q * 2); return t; }
// anelli del gigante, metà dietro e metà davanti
export function anelli(R, v, davanti) {
  const Q = R * 2.05, t = tela(Q * 2, Q * 2), g = t.getContext('2d'); g.translate(Q, Q); g.rotate(-.34); g.beginPath(); g.rect(-Q * 1.2, davanti ? 0 : -Q, Q * 2.4, Q); g.clip(); g.scale(1, .27); const T = v ? ['#c9cfe6', '#8f97bd', '#e8e9f4'] : ['#e6cfa0', '#b08a5c', '#f5e6c6'];
  const r = rng(v + 3); for (let q = 1.3; q < 1.95; q += .035) { if (q > 1.62 && q < 1.69) continue; g.strokeStyle = velo(T[r.int(0, 2)], .3 + r() * .55); g.lineWidth = R * .04; g.beginPath(); g.arc(0, 0, R * q, 0, TAU); g.stroke(); }
  if (!davanti) { g.globalCompositeOperation = 'source-atop'; const z = g.createLinearGradient(-R, 0, R * 1.9, 0); z.addColorStop(.45, 'rgba(4,8,20,0)'); z.addColorStop(.62, 'rgba(4,8,20,.8)'); z.addColorStop(.95, 'rgba(4,8,20,0)'); g.fillStyle = z; g.fillRect(-Q * 1.2, -Q * 4, Q * 2.4, Q * 8); } return t;
}
// una nave per ogni flotta: quattro scafi diversi, guardano a destra, con la scia dietro. u = quanti punti vale una unità di mappa
export function nave(o, u, scia = true) {
  const w = 26 * u, h = 11 * u, t = tela(w, h), g = t.getContext('2d'), c = COL[o]; g.scale(u, u); g.translate(19, 5.5);
  if (scia) { const z = g.createLinearGradient(-19, 0, -3, 0); z.addColorStop(0, velo(c, 0)); z.addColorStop(.7, velo(c, .32)); z.addColorStop(1, 'rgba(255,255,255,.85)'); g.fillStyle = z; g.beginPath(); g.moveTo(-19, 0); g.lineTo(-3, -1.25); g.lineTo(-3, 1.25); g.fill(); }
  const S = [[[5.6, 0], [-1, -1.5], [-4, -3.7], [-2.9, 0], [-4, 3.7], [-1, 1.5]], [[3, -1], [5.4, -2.9], [.4, -3.5], [-3.6, -1.9], [-2.6, 0], [-3.6, 1.9], [.4, 3.5], [5.4, 2.9], [3, 1]], [[5, 0], [2.4, -2.5], [-1.4, -2.8], [-3.9, -1.2], [-3.9, 1.2], [-1.4, 2.8], [2.4, 2.5]], [[5.8, 0], [1.2, -1.1], [.4, -3.9], [-1.4, -1.6], [-4, -2], [-3, 0], [-4, 2], [-1.4, 1.6], [.4, 3.9], [1.2, 1.1]]][o];
  g.beginPath(); S.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); const z = g.createLinearGradient(0, -3.8, 0, 3.8); z.addColorStop(0, '#ffffff'); z.addColorStop(.42, c); z.addColorStop(1, scura(c, .55)); g.fillStyle = z; g.strokeStyle = '#050a14'; g.lineWidth = .8; g.lineJoin = 'round'; g.stroke(); g.fill(); g.fillStyle = '#0a1826'; g.beginPath(); g.ellipse(1.5, 0, 1.5, .75, 0, 0, TAU); g.fill(); return t;
}
export const scura = (c, k) => { const [r, g, b] = rgb(c); return `rgb(${r * k | 0},${g * k | 0},${b * k | 0})`; };
export function scintilla(R, c = '#ffd9a0') { const t = tela(R * 2, R * 2), g = t.getContext('2d'), z = g.createRadialGradient(R, R, 0, R, R, R); z.addColorStop(0, 'rgba(255,255,255,1)'); z.addColorStop(.25, velo(c, .8)); z.addColorStop(1, velo(c, 0)); g.fillStyle = z; g.fillRect(0, 0, R * 2, R * 2); return t; }
// il cielo dietro: due nebulose, polvere e stelle di grandezza diversa
export function cielo(W, H, sd) {
  const t = tela(W, H), g = t.getContext('2d'), r = rng(sd * 71 + 9), T = r.pick([['#0d1a3a', '#2b5f8f', '#7a3f8a'], ['#0c1d2e', '#1f7a78', '#3a4f9a'], ['#170f30', '#6a3a8a', '#b0584a'], ['#0b1828', '#2a4f8a', '#8a6a3a'], ['#120f2a', '#3d3f94', '#2a8a86']]).map(rgb), s = Math.ceil(Math.max(W, H) / 150), w = Math.ceil(W / s), h = Math.ceil(H / s), q = tela(w, h), k = q.getContext('2d'), im = k.createImageData(w, h), o = r() * 90;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / 46, v = y / 46, z = fbm(u + o, v, o, 3) - .5, a = pass(.46, .82, fbm(u * 1.2 + z * 2 + o, v * 1.2 + z * 2, 3 + o, 5)) * .62, b = pass(.5, .85, fbm(u * 1.1 - z * 2, v * 1.1 + o, 30 + o, 5)) * .55, p = (y * w + x) * 4, buio = pass(.55, .8, fbm(u * 2 + 50, v * 2 + o, 60, 4)) * .5; for (let i = 0; i < 3; i++) im.data[p + i] = (T[0][i] * .5 + T[1][i] * a + T[2][i] * b) * (1 - buio) * 1.05; im.data[p + 3] = 255; }
  k.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(q, 0, 0, W, H); const n = W * H / 1900; for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, m = r() ** 7, c = r.pick(['255,255,255', '200,220,255', '255,232,205']); g.fillStyle = `rgba(${c},${.25 + r() * .6})`; const d = .5 + m * 1.9; g.beginPath(); g.arc(x, y, d * (W > 700 ? 1 : .7), 0, TAU); g.fill(); if (m > .72) { const z = g.createRadialGradient(x, y, 0, x, y, d * 4.5); z.addColorStop(0, `rgba(${c},.3)`); z.addColorStop(1, `rgba(${c},0)`); g.fillStyle = z; g.fillRect(x - d * 6, y - d * 6, d * 12, d * 12); } }
  return t;
}
