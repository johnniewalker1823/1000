// I comandi al volante: sterzo a sinistra (volante o due tasti), freno e gas a destra. Si appoggia il pollice dove capita; il volante torna dritto da solo.
import { text, clamp } from '../../js/util.js';
const { min, max, abs, sign, exp, PI, sin, cos, hypot } = Math, TAU = 2 * PI;
export const CORSA = 62; // quanti pixel di dito per lo sterzo pieno
export class Comandi {
  constructor(o = {}) { Object.assign(this, { modo: o.sterzo || 'volante', solo: !!o.solo, st: 0, dita: new Map(), g: 0, f: 0, retro: false, gira: 0 }); }
  misura(W, H, alto) { this.W = W; this.H = H; this.y0 = H - alto; this.alto = alto; const cy = this.cy = H - alto / 2 - 2; this.r = min(59, alto / 2 - 14); this.xv = 12 + this.r; const w = 57, h = min(136, alto - 24); this.pf = { x: W - 2 * w - 18, y: cy - h / 2, w, h }; this.pg = { x: W - w - 9, y: cy - h / 2, w, h }; this.largo = 2 * this.r + 22; }
  zona(p) { if (p.y < this.y0 - 6) return null; if (p.x < this.largo + 6) return 'sterzo'; if (p.x > this.pf.x - 8) return p.x < (this.pf.x + this.pf.w + this.pg.x) / 2 ? 'freno' : 'gas'; return null; }
  down(p, v) { const z = this.zona(p); if (!z) return false; const d = { z, x0: p.x, x: p.x, y0: p.y, t: this.t || 0, mosso: 0 }; if (z === 'sterzo') { for (const q of this.dita.values()) if (q.z === 'sterzo') return false; d.da = this.st; } if (z === 'freno') this.retro = abs(v) < .35 || v < 0; this.dita.set(p.id ?? 0, d); return true; }
  move(p, v) { const d = this.dita.get(p.id ?? 0); if (!d) return; d.x = p.x; d.mosso = max(d.mosso, abs(p.x - d.x0)); if (d.z !== 'sterzo') { const z = p.x < (this.pf.x + this.pf.w + this.pg.x) / 2 ? 'freno' : 'gas'; if (z !== d.z) { d.z = z; if (z === 'freno') this.retro = abs(v) < .35; } } }
  up(p) { const d = this.dita.get(p.id ?? 0); this.dita.delete(p.id ?? 0); if (d?.z === 'sterzo' && this.modo === 'volante' && d.mosso < 7 && (this.t || 0) - d.t < .28 && hypot(d.x0 - this.xv, d.y0 - this.cy) < 26) this.bip = true; }
  libera() { this.dita.clear(); this.st = 0; this.g = this.f = 0; this.retro = false; }
  get gasGiu() { return [...this.dita.values()].some(d => d.z === 'gas'); }
  // tetto: con «Gas: da sé», la velocità che la strada permette lì (la dice il gioco)
  passo(dt, v, tetto = 9) {
    this.t = (this.t || 0) + dt; let s = null, gas = false, freno = false; for (const d of this.dita.values()) { if (d.z === 'sterzo') s = d; else if (d.z === 'gas') gas = true; else freno = true; }
    if (this.modo === 'volante') { if (s) { const m = clamp(s.da * CORSA + s.x - s.x0, -CORSA * 1.12, CORSA * 1.12); this.st += (clamp(m / CORSA, -1, 1) - this.st) * (1 - exp(-dt * 26)); } else this.st *= exp(-dt * 9); }
    else { const k = s ? s.x < this.xv ? -1 : 1 : 0; if (k) { if (sign(k) !== sign(this.st)) this.st *= exp(-dt * 16); this.st = clamp(this.st + k * dt * 2.6, -1, 1); } else this.st -= sign(this.st) * min(abs(this.st), dt * 3.4); } if (abs(this.st) < .004) this.st = 0;
    if (!freno) this.retro = false; if (gas) this.parte = true; if (freno) this.parte = v > 1.2 && this.parte; // chi guida con un dito solo: dopo il primo tocco sul gas l'auto va da sé
    const da = this.solo && !gas && !freno && this.parte && v > -.1, vv = min(8.6, tetto) - abs(this.st) * min(3.2, tetto * .3), gg = gas ? 1 : da ? clamp((vv - v) * .9, 0, .65) : 0; this.g += ((gas ? 1 : 0) - this.g) * (1 - exp(-dt * 22)); this.f += ((freno ? 1 : 0) - this.f) * (1 - exp(-dt * 22));
    const fr = freno && !this.retro ? min(1, .38 + (this.tf = (this.tf || 0) + dt) * .42) : (this.tf = 0); return { st: this.st, gas: gg, freno: fr || (da && v > vv + .4 ? clamp((v - vv) * .22, .08, .6) : 0), retro: freno && this.retro };
  }
  disegna(g, v, libero) {
    const { xv: X, cy: Y, r } = this; g.fillStyle = '#0d2526'; if (!libero) g.fillRect(0, this.y0, this.W, this.alto); else { g.globalAlpha = .55; g.beginPath(); g.arc(X, Y, r + 9, 0, TAU); g.fill(); g.globalAlpha = 1; } g.save();
    if (this.modo === 'volante') {
      g.strokeStyle = '#ffffff1c'; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, r + 5, PI * 1.08, PI * 1.92); g.stroke(); if (abs(this.st) > .02) { g.strokeStyle = '#ffc233'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(X, Y, r + 5, -PI / 2, -PI / 2 + this.st * 1.3, this.st < 0); g.stroke(); }
      g.translate(X, Y); g.rotate(this.st * 1.75); g.lineCap = 'butt'; g.strokeStyle = '#0006'; g.lineWidth = 16; g.beginPath(); g.arc(0, 2.5, r - 9, 0, TAU); g.stroke(); g.strokeStyle = '#33393f'; g.lineWidth = 15; g.beginPath(); g.arc(0, 0, r - 9, 0, TAU); g.stroke(); g.strokeStyle = '#565f68'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r - 13, 0, TAU); g.stroke(); g.fillStyle = '#ffc233'; g.fillRect(-2.5, -r + 2, 5, 14); g.fillStyle = '#33393f'; g.beginPath(); g.moveTo(-r + 14, -7); g.lineTo(r - 14, -7); g.lineTo(r - 16, 8); g.lineTo(8, 14); g.lineTo(7, r - 12); g.lineTo(-7, r - 12); g.lineTo(-8, 14); g.lineTo(-r + 16, 8); g.fill(); g.fillStyle = '#454d55'; g.beginPath(); g.arc(0, 0, 19, 0, TAU); g.fill(); g.fillStyle = '#ffc233'; g.beginPath(); g.moveTo(-9, -3); g.lineTo(-4, -3); g.lineTo(5, -8); g.lineTo(5, 8); g.lineTo(-4, 3); g.lineTo(-9, 3); g.fill(); g.strokeStyle = '#ffc233'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(4, 0, 7, -.7, .7); g.stroke();
    } else for (const k of [-1, 1]) { const w = r - 3, x = X + k * (w / 2 + 3) - w / 2, on = [...this.dita.values()].some(d => d.z === 'sterzo' && sign(d.x - X || 1) === k), h = this.pg.h; g.fillStyle = on ? '#ffc233' : '#1d3f42'; g.beginPath(); g.roundRect(x, Y - h / 2, w, h, 16); g.fill(); g.fillStyle = on ? '#0d2526' : '#f6ecd8'; g.beginPath(); const c = x + w / 2; g.moveTo(c + 13 * k, Y); g.lineTo(c - 8 * k, Y - 16); g.lineTo(c - 8 * k, Y + 16); g.fill(); }
    g.restore();
    const ped = (b, t, k, col, sotto) => { const giu = k * 6; g.fillStyle = '#0006'; g.beginPath(); g.roundRect(b.x, b.y + 4, b.w, b.h, 13); g.fill(); g.fillStyle = k > .5 ? col : '#3b434a'; g.beginPath(); g.roundRect(b.x + giu / 3, b.y + giu / 2, b.w - giu / 1.5, b.h - giu / 2, 13); g.fill(); g.fillStyle = k > .5 ? '#0d252655' : '#22282d'; for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(b.x + 11, b.y + 14 + i * (b.h - 62) / 3 + giu / 2, b.w - 22, 7, 3.5); g.fill(); } text(g, t, b.x + b.w / 2, b.y + b.h - 20 + giu / 3, 16, k > .5 ? '#0d2526' : '#f6ecd8', 'center', 800); };
    const re = this.retro || abs(v) < .35 && !this.gasGiu; ped(this.pf, re ? 'Retro' : 'Freno', this.f, re ? '#dfe6ea' : '#ff7a5c'); ped(this.pg, 'Gas', this.g, '#5fd08a');
  }
}
