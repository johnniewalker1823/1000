export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export function rng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  r.pick = arr => arr[Math.floor(r() * arr.length)];
  r.shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = r.int(0, i); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  return r;
}
export const font = (px, w = 800) => w === 800 ? `800 ${px}px Display, sans-serif` : `${w} ${px}px Body, sans-serif`;
// w: peso (400, 600, 700, 800) oppure larghezza massima, e allora il peso è l'ultimo valore e la scritta si stringe se non ci sta
export function text(g, s, x, y, px, color, align = 'center', w = 800, peso) {
  if (peso !== undefined || w % 100 || w > 900 || w < 400) { const m = w; w = peso ?? 800; g.font = font(px, w); const l = g.measureText(s).width; if (l > m && m > 0) px *= Math.max(.45, m / l); }
  g.font = font(px, w); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
// Finestre di giudizio comuni a tutti i giochi, in secondi
export const JUDGE = [
  { max: 0.045, name: 'PERFETTO', pts: 300, color: '#ffc233' },
  { max: 0.09, name: 'BENE', pts: 200, color: '#5fe0b0' },
  { max: 0.14, name: 'OK', pts: 100, color: '#6cc4ff' },
];
export const judge = err => JUDGE.find(j => Math.abs(err) <= j.max);

// Particelle e scritte volanti
export class Fx {
  constructor() { this.p = []; this.s = []; this.last = 0; }
  burst(x, y, color, n = 10, v = 220) {
    for (let i = 0; i < n && this.p.length < 260; i++) {
      const a = Math.random() * TAU, s = v * (0.3 + Math.random() * 0.7);
      this.p.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, color, r: 2 + Math.random() * 3 });
    }
  }
  say(s, x, y, color, px = 26) { this.s = this.s.filter(o => Math.abs(o.x - x) > 30 || Math.abs(o.y0 - y) > 30); this.s.push({ s, x, y, y0: y, l: 1, color, px }); }
  draw(g, now) {
    const dt = clamp(now - this.last, 0, 0.05); this.last = now;
    for (const p of this.p) {
      p.l -= dt * 2.4; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96;
      if (p.l > 0) { g.globalAlpha = p.l; g.fillStyle = p.color; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
    }
    this.p = this.p.filter(p => p.l > 0);
    for (const o of this.s) { o.l -= dt * 1.7; o.y -= 40 * dt; if (o.l > 0) { g.globalAlpha = Math.min(1, o.l * 2); text(g, o.s, o.x, o.y, o.px, o.color); } }
    this.s = this.s.filter(o => o.l > 0); g.globalAlpha = 1;
  }
}
