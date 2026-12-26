// Quello che si vede camminando: il fondale, le persone, le porte. E la tela del fondale, in comune con gli assalti.
import { dipingi, LUOGHI, SU, GIU } from './scene.js';
import { corpo, inPiedi, scuro } from './figura.js';
import { G, PASSA, chi } from './gente.js';
import { andatura } from '../../js/passo.js';
import { text, clamp } from '../../js/util.js';
const PU = .0187; // un’unità del passo, in metri
export const uomo = (g, sc, z, e, d, t, L, q = {}) => corpo(g, sc, z, inPiedi(e, d, t, L), L, { disarmo: 1, ...q });
let cache = {};
// la tela di un luogo, con o senza folla. Se ne tiene una sola per volta
export function fondale(id, ora, P, festa, folla) {
  const k = [id, ora, Math.round(P), !!festa, folla || 0].join(); if (cache.k === k) return cache.c; const c = dipingi(id, ora, P, festa); if (folla) { const g = c.getContext('2d'), Wm = LUOGHI[id].w; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; let i = 0; const chi_ = (x, y, s, L, es, ge) => uomo(g, (a, b) => [(x + (a - x) * s) * P, (SU - y - b * s) * P], P * s, { x, f0: i, gesto: ge }, x < folla ? 1 : -1, i, L, { es }); for (const [y, sx, s] of [[.12, .27, .88], [-.04, 0, .92]]) for (let x = Math.max(.6, folla - 7.4) + sx; x < Math.min(Wm - .4, folla + 7.4); x += .54 + (i % 3) * .06, i++) { if (y < 0 && Math.abs(x - folla) < .42) continue; const n = (i * 3 + (y < 0 ? 1 : 0)) % PASSA.length, L = { ...PASSA[n], c: ['#7a5a3a', '#5a6048', '#4a5a7a', '#6a3c38', '#8a6a34', '#4c4a5a'][(i * 5 + n) % 6] }; chi_(x, y, s * (.96 + (i * 7 % 5) * .02), L, ['calmo', 'sorride', 'stupore', 'ride'][i % 4], i % 7 === 2 ? 1 : 0); } chi_(folla, -.05, .95, G.giudice.L, 'duro', 0); const v = g.createLinearGradient(0, (SU - 2.2) * P, 0, SU * P); v.addColorStop(0, '#2a1c2400'); v.addColorStop(.25, '#2a1c2470'); v.addColorStop(1, '#2a1c2488'); g.fillStyle = v; g.fillRect(0, (SU - 2.2) * P, c.width, 2.3 * P); } cache = { k, c }; return c;
}
const MINI = {};
export function mini(id, ora, l = 300) { const k = id + ora + l; if (MINI[k]) return MINI[k]; const L = LUOGHI[id], c = document.createElement('canvas'); c.width = l; c.height = Math.round(l * .62); const P = c.height / 5.4, t = dipingi(id, ora, P, 0), x0 = clamp((id === 'ponte' ? 5 : id === 'piazza' ? 11 : L.w / 2) * P - l / 2, 0, Math.max(0, t.width - l)); c.getContext('2d').drawImage(t, x0, (SU - 4.5) * P, l, c.height, 0, 0, l, c.height); return MINI[k] = c.toDataURL('image/jpeg', .82); }
export class Mondo {
  constructor(api) { this.api = api; this.g = api.g; this.o = { x: 3, d: 1, es: 'calmo' }; this.gente = []; this.pass = []; this.t = 0; }
  carica(id, x, ora, festa) { this.id = id; this.ora = ora; this.festa = festa; this.L = LUOGHI[id]; Object.assign(this.o, { x, vp: 0, am: 0, via: null }); this.cam = null; this.pass = []; if (!this.L.int && ora !== 'notte') for (let i = 0; i < (id === 'piazza' ? 4 : 2); i++) this.pass.push({ x: 2 + (i * 5.3 + 1.7) % (this.L.w - 3), v: (i % 2 ? 1 : -1) * (.95 + i * .13), d: i % 2 ? 1 : -1, L: PASSA[(i + id.length) % PASSA.length], f0: i * 2, sosta: 0 }); }
  popola(L) { const v = this.gente; this.gente = L.map(q => v.find(z => z.id === q.id && Math.abs(z.x - q.x) < .5) || { ...q, d: q.x > this.o.x ? -1 : 1, f0: q.x * 3, es: 'calmo' }); }
  misure() { const { W, H } = this.api; this.Yg = Math.round(H * .70); this.z = clamp(H * .105, 62, 118); if (this.z * this.L.w < W) this.z = W / this.L.w; return this; }
  va(x, poi) { this.o.via = clamp(x, .1, this.L.w - .1); this.o.poi = poi || null; }
  vicino(q, poi) { const d = this.o.x < q.x ? -1 : 1; let x = q.x + d * .95; if (x < .5 || x > this.L.w - .5) x = q.x - d * .95; this.va(x, () => { this.o.d = q.x > this.o.x ? 1 : -1; q.d = -this.o.d; poi?.(); }); }
  aX(px) { return (px - this.api.W / 2) / this.z + (this.cam ?? 0); }
  chiSta(px, py) { const x = this.aX(px), y = (this.Yg + .3 * this.z - py) / this.z; let b = null; for (const q of this.gente) { const d = Math.abs(q.x - x); if (d < .48 && y > -.45 && y < 2.3 && (!b || d < Math.abs(b.x - x))) b = q; } return b; }
  passa(dt, fermo) {
    this.t += dt; const o = this.o; this.misure(); if (this.dito && !fermo) { const x = this.aX(this.dito.x); if (Math.abs(x - o.x) > .15) this.va(x); }
    let v = 0; if (!fermo && o.via !== null && o.via !== undefined) { const d = o.via - o.x; if (Math.abs(d) < .05) { const p = o.poi; o.via = o.poi = null; if (p) { p(); } } else { o.d = Math.sign(d); v = clamp(Math.abs(d) * 3.2, .35, 2.15); } } andatura(this.asse(o, o.d), v, dt, PU, 9); o.x = clamp(o.x, .05, this.L.w - .05);
    for (const p of this.pass) { if (p.sosta > 0) { p.sosta -= dt; andatura(this.asse(p, p.d), 0, dt, PU); continue; } andatura(this.asse(p, p.d), Math.abs(p.v), dt, PU, 3); if (p.x < -.8 || p.x > this.L.w + .8) { p.d = p.x < 0 ? 1 : -1; } else if (Math.random() < dt * .04) p.sosta = 2 + Math.random() * 3; }
    const m = this.api.W / 2 / this.z, c = clamp(o.x + o.d * .5, m, this.L.w - m); this.cam = this.cam === null || this.cam === undefined ? c : this.cam + (c - this.cam) * (1 - Math.exp(-dt * 4));
  }
  // andatura() va sempre avanti: qui la strada si percorre nel verso in cui si guarda
  asse(e, d) { return e.a_ ||= new Proxy(e, { get: (o, k) => k === 'x' ? 0 : o[k], set: (o, k, v) => { if (k === 'x') o.x += v * o.d; else o[k] = v; return true; } }); }
  disegna(meta, porte, fermo) {
    const { g, z, Yg } = this, { W, H } = this.api, P = Math.min(150, z * (window.devicePixelRatio || 1)), c = fondale(this.id, this.ora, P, this.festa, 0), x0 = W / 2 - this.cam * z; g.fillStyle = this.L.int ? '#1c1412' : '#6a6050'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(c, x0, Yg - SU * z, this.L.w * z, (SU + GIU) * z); if (Yg - SU * z > 0) { g.fillStyle = this.L.int ? '#1c1412' : { giorno: '#9cc4dc', sera: '#4a4a78', notte: '#0c1430', mattina: '#8ab0d0' }[this.ora]; g.fillRect(0, 0, W, Yg - SU * z + 1); }
    const sc = (dy) => (x, y) => [x0 + x * z, Yg + dy * z - y * z]; for (const p of this.pass) uomo(g, sc(.10), z * .97, { ...p, x: p.x / 1 }, p.d, this.t, p.L); // le porte
    if (!fermo) for (const p of porte) { const px = x0 + (p.x + p.w / 2) * z, n = p.nome, y = p.lato ? Yg - 2.55 * z : Yg - 2.75 * z; g.font = '700 15px Body, sans-serif'; const w = g.measureText(n).width + (p.lato ? 40 : 20), x = clamp(px, w / 2 + 4, W - w / 2 - 4); if (px < -40 || px > W + 40) continue; g.globalAlpha = .94; g.fillStyle = p.qui ? '#d9a441' : '#231a16'; g.beginPath(); g.roundRect(x - w / 2, y - 15, w, 30, 9); g.fill(); g.globalAlpha = 1; const c = p.qui ? '#231a16' : '#f1e4c8', s = p.lato ? (p.x < 1 ? -1 : 1) : 0; text(g, n, x - s * 9, y + 1, 15, c, 'center', 700); if (s) { g.fillStyle = c; g.beginPath(); g.moveTo(x + s * (w / 2 - 6), y); g.lineTo(x + s * (w / 2 - 16), y - 7); g.lineTo(x + s * (w / 2 - 16), y + 7); g.fill(); } }
    for (const q of [...this.gente].sort((a, b) => a.x - b.x)) { const L = chi(q.id).L; uomo(g, sc(.22), z * (q.id === 'nino' ? .88 : 1), { ...q, x: q.id === 'nino' ? q.x / .88 * .88 : q.x }, q.d, this.t, L, { es: q.es }); const [nx, ny] = sc(.22)(q.x, q.id === 'nino' ? 1.78 : 1.98); if (!fermo) { text(g, chi(q.id).nome, nx + 1, ny + 1, 16, '#000000aa', 'center', 800); text(g, chi(q.id).nome, nx, ny, 16, chi(q.id).col, 'center', 800); } }
    uomo(g, sc(.30), z, this.o, this.o.d, this.t, G.fiore.L, { es: this.o.es });
    if (meta && !fermo) { const s = Math.sin(this.t * 4) * 4, X = x0 + meta.x * z, su = meta.chi ? 2.28 : meta.porta ? 3.25 : 1.2; if (X < 14 || X > W - 14) { const d = X < 14 ? -1 : 1, x = d < 0 ? 20 + s : W - 20 + s, y = Yg - 1.2 * z; g.fillStyle = '#ffc84a'; g.strokeStyle = '#231a16'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + d * 12, y); g.lineTo(x - d * 10, y - 16); g.lineTo(x - d * 10, y + 16); g.closePath(); g.stroke(); g.fill(); } else { const y = Yg - su * z + s; g.fillStyle = '#ffc84a'; g.strokeStyle = '#231a16'; g.lineWidth = 3; g.beginPath(); g.moveTo(X, y + 12); g.lineTo(X - 13, y - 9); g.lineTo(X + 13, y - 9); g.closePath(); g.stroke(); g.fill(); } }
  }
}
