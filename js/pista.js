// Corse viste dall'alto: circuito chiuso, fisica con derapata, scie, avversari che seguono la linea.
import { Base, C, text, clamp } from './base.js';
import { store } from './store.js';
export { C, text, clamp };
const mod = (a, n) => ((a % n) + n) % n;
// linea chiusa morbida per i punti dati, un campione ogni `passo` unità
export function linea(P, passo = 8) {
  const n = P.length, f = []; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => P[mod(i + k, n)]); for (let t = 0; t < 1; t += .02) { const q = t * t, w = q * t, h = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * w); f.push([h(0), h(1)]); } }
  const L = [f[0]]; let r = 0; for (let i = 1; i <= f.length; i++) { const p = f[i % f.length]; let q = L.at(-1), d = Math.hypot(p[0] - q[0], p[1] - q[1]); while (d >= passo) { const k = passo / d; q = [q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k]; L.push(q); d = Math.hypot(p[0] - q[0], p[1] - q[1]); } } if (Math.hypot(L[0][0] - L.at(-1)[0], L[0][1] - L.at(-1)[1]) < passo * .5) L.pop();
  return L.map((p, i) => { const q = L[(i + 1) % L.length]; return { x: p[0], y: p[1], a: Math.atan2(q[1] - p[1], q[0] - p[0]) }; });
}
export const dang = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
// automobile vista dall'alto rivolta a destra, lunga 2 larga 1.1 circa (in unità u)
export function autina(g, x, y, a, u, c, o = {}) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(u, u); g.fillStyle = '#0004'; g.beginPath(); g.roundRect(-.98, -.42, 2.02, 1.02, .2); g.fill(); g.fillStyle = '#15181a'; for (const [p, q] of [[-.62, -.58], [.58, -.58], [-.62, .4], [.58, .4]]) { g.save(); g.translate(p, q + .09); if (p > 0) g.rotate((o.st || 0) * .4); g.fillRect(-.2, -.11, .4, .22); g.restore(); }
  g.fillStyle = c; g.beginPath(); g.roundRect(-1, -.48, 2, .96, .22); g.fill(); g.fillStyle = '#1b2a36'; g.beginPath(); g.roundRect(-.5, -.38, .92, .76, .16); g.fill(); g.fillStyle = c; g.fillRect(-.36, -.32, .5, .64); if (o.riga) { g.fillStyle = o.riga; g.fillRect(-1, -.09, .5, .18); g.fillRect(-.36, -.09, .5, .18); g.fillRect(.42, -.09, .56, .18); } g.fillStyle = '#fff3c4'; g.fillRect(.86, -.4, .12, .2); g.fillRect(.86, .2, .12, .2); g.fillStyle = '#ff4a3a'; g.fillRect(-1, -.4, .1, .2); g.fillRect(-1, .2, .1, .2); if (o.lampi !== undefined) { g.fillStyle = o.lampi ? '#ff3a3a' : '#701818'; g.fillRect(-.24, -.32, .2, .3); g.fillStyle = o.lampi ? '#18306a' : '#4a8aff'; g.fillRect(-.24, .02, .2, .3); } g.restore();
}
export class Pista extends Base {
  constructor(api) { super(api); this.cx = 0; this.cy = 0; this.zoom = 1; this.segni = []; const c = this.A.ctx; this.mg = c.createGain(); this.mg.gain.value = 0; const f = c.createBiquadFilter(); f.frequency.value = 700; this.mo = c.createOscillator(); this.mo.type = 'sawtooth'; this.mo.frequency.value = 60; this.mo.connect(f); f.connect(this.mg); this.mg.connect(this.bus); this.mo.start(); if (api.opt.guida === 'inclina') { this.gy = e => { if (e.gamma === null) return; const a = screen.orientation?.angle ?? 0; this.tilt = clamp((a === 90 ? e.beta : a === 270 ? -e.beta : e.gamma) / 24, -1, 1); }; addEventListener('deviceorientation', this.gy); } }
  close() { if (this.gy) removeEventListener('deviceorientation', this.gy); try { this.mo.stop(); } catch {} }
  suonafondo(m, vol = .32) { if (!store.get('sottofondo', false)) return; const r = this.r; this.startSong(`gen:${m}:${[0, 0, 0, 0].map(() => r.int(1, 46000)).join(':')}`, { loop: true, delay: .4, count: 0 }); this.pl.out.gain.value *= vol; }
  motore(k, su = true) { this.mg.gain.setTargetAtTime(su && !this.over ? .022 + k * .02 : 0, this.ct, .06); this.mo.frequency.setTargetAtTime(50 + ((k * 3) % 1) * 45 + k * 70, this.ct, .05); }
  // «dito»: l'auto va dove punta il dito sullo schermo; «volante»: destra e sinistra viste da chi guida
  get punta() { return this.api.opt.guida === undefined || this.api.opt.guida === 'dito'; }
  touch(p) { this.dito = p.id; this.dx0 = p.x; this.dy0 = p.y; this.dx = this.dy = 0; }
  move(p) { if (p.id !== this.dito) return; const R = 56; let d = p.x - this.dx0, e = this.punta ? p.y - this.dy0 : 0; const q = Math.hypot(d, e); if (q > R) { d *= R / q; e *= R / q; this.dx0 = p.x - d; if (this.punta) this.dy0 = p.y - e; } this.dx = d / R; this.dy = e / R; }
  lift(p) { if (p.id === this.dito) { this.dito = null; this.dx = this.dy = 0; } this.tenuti?.delete(p.id); } cancel() { this.dito = null; this.dx = this.dy = 0; this.tenuti?.clear(); }
  levetta() { if (this.dito == null || !this.punta) return; const g = this.g, x = this.dx0, y = this.dy0; g.save(); g.lineWidth = 3; g.strokeStyle = '#ffffff80'; g.beginPath(); g.arc(x, y, 56, 0, 7); g.stroke(); g.fillStyle = '#ffffffb0'; g.beginPath(); g.arc(x + this.dx * 56, y + this.dy * 56, 22, 0, 7); g.fill(); g.restore(); }
  key(k) { if (k === 'ArrowLeft') { this.kx = -1; this.kt = this.now + .16; } if (k === 'ArrowRight') { this.kx = 1; this.kt = this.now + .16; } }
  tieni(nome, x, y, w, h, o) { this.tenuti ||= new Map(); this.btn(nome, x, y, w, h, p => this.tenuti.set(p.id, nome), { ...o, bg: this.preme(nome) ? C.ink : o?.bg }); } preme(n) { return !!this.tenuti && [...this.tenuti.values()].includes(n); }
  get volante() { if (this.bot !== undefined) return this.bot; if (this.now < this.kt) return this.kx; if (this.punta && this.dito != null) { const m = this.mia; return m && Math.hypot(this.dx, this.dy) > .22 ? clamp(dang(m.a, Math.atan2(this.dy, this.dx)) * 2.6, -1, 1) : 0; } return clamp((this.dito != null ? this.dx : 0) * 1.15 + (this.tilt || 0), -1, 1); }
  // un'auto: x,y,a direzione; vx,vy velocità; la componente laterale si smorza con l'aderenza
  fisica(c, dt, { st = 0, gas = 1, max = 260, acc = 260, presa = 5, giro = 3.1, attr = .6 }) {
    const ca = Math.cos(c.a), sa = Math.sin(c.a); let vf = c.vx * ca + c.vy * sa, vl = -c.vx * sa + c.vy * ca; const k = clamp(Math.abs(vf) / 120, 0, 1); c.a += st * giro * k * dt * (vf < 0 ? -1 : 1) * (1 - clamp(vf / 900, 0, .35)); if (gas > 0) vf += acc * gas * dt * Math.max(0, 1 - vf / max); else vf += gas * 420 * dt; vf -= vf * attr * dt * (vf > max ? 2 : .15); if (gas <= 0 && vf < -60) vf = -60; vl *= Math.exp(-presa * dt); c.lat = vl; c.vf = vf; const cb = Math.cos(c.a), sb = Math.sin(c.a), cm = (ca + cb) / 2, sm = (sa + sb) / 2; c.vx = cm * vf - sm * vl; c.vy = sm * vf + cm * vl; c.x += c.vx * dt; c.y += c.vy * dt; c.st = st;
  }
  // punto della linea più vicino, cercato vicino all'ultimo noto
  vicino(c, L = this.L) { let b = c.i ?? 0, bd = 1e9; const n = L.length, da = c.i === undefined ? 0 : -14, a = c.i === undefined ? n : 26; for (let k = da; k < a; k++) { const i = mod((c.i ?? 0) + k, n), d = (L[i].x - c.x) ** 2 + (L[i].y - c.y) ** 2; if (d < bd) { bd = d; b = i; } } if (c.i !== undefined) { const q = dgiro(c.i, b, n); c.pr = (c.pr || 0) + q; } c.i = b; c.d = Math.sqrt(bd); return c.d; }
  ia(c, avanti = 8, lato = 0, L = this.L) { const p = L[mod(c.i + avanti, L.length)], tx = p.x - Math.sin(p.a) * lato, ty = p.y + Math.cos(p.a) * lato; return clamp(dang(c.a, Math.atan2(ty - c.y, tx - c.x)) * 3, -1, 1); }
  scia(c, u, forza = 1) { if (Math.abs(c.lat || 0) > 34 * forza && this.segni.length < 900) for (const q of [-.45, .45]) this.segni.push([c.x - Math.cos(c.a) * u * .6 - Math.sin(c.a) * u * q, c.y - Math.sin(c.a) * u * .6 + Math.cos(c.a) * u * q]); if (this.segni.length > 860) this.segni.splice(0, 60); }
  vista(x, y, z) { const { g, W, H } = this; g.save(); g.translate(W / 2, H * (this.ycam || .5)); g.scale(z, z); g.translate(-x, -y); this.vx0 = x - W / 2 / z; this.vy0 = y - H * (this.ycam || .5) / z; this.vw = W / z; this.vh = H / z; }
  strada(L, w, c, bordo, cb) { const g = this.g, k = L.p2 ||= (() => { const p = new Path2D(); L.forEach((q, i) => p[i ? 'lineTo' : 'moveTo'](q.x, q.y)); p.closePath(); return p; })(); g.lineJoin = 'round'; if (bordo) { g.strokeStyle = cb; g.lineWidth = w + bordo * 2; g.stroke(k); } g.strokeStyle = c; g.lineWidth = w; g.stroke(k); }
  urti(cs, r, f) { for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], b = cs[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < r) { const nx = dx / d, ny = dy / d, o = (r - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { a.vx += nx * v * .8; a.vy += ny * v * .8; b.vx -= nx * v * .8; b.vy -= ny * v * .8; f?.(a, b, -v, nx, ny); } } } }
}
const dgiro = (a, b, n) => { let d = b - a; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
export { mod, dgiro };
export const TINTE2 = ['#e0452f', '#3f86d0', '#f0b428', '#3fa86a', '#8a5ac0', '#e87ab0', '#e8e4d8'];
