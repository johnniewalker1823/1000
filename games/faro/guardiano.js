// Il guardiano di pietra: i pugni non li sente. È pesante: se atterra su una lastra sottile ci passa attraverso. Niente disegno: si prova con node.
import { Mondo, T } from './mondo.js';
const { min, max, abs, sign, sin, PI } = Math, SUOLO = 160, VOLO = .8, ACQ = .6;
export class Arena extends Mondo {
  popola() { super.popola(); this.G = this.st.G.map(r => [...r]); this.fatte = 0; this.lastre = this.st.lastre.map(([c, n]) => ({ x: (c + n / 2) * T, c, n })); this.sassi = []; this.g = { x: 27 * T, y: SUOLO, d: -1, f: 'dorme', t: 0 }; }
  piena(x) { return this.lastre.some(l => l.rotta && abs(x - l.x) < l.n * T / 2 + 8); }
  passo_(dt, c) {
    super.passo_(dt, c); if (this.stato !== 'va') return; const g = this.g, h = this.h_, va = f => { g.f = f; g.t = 0; }, dx = h.x - g.x, v = 1 + this.fatte * .14; g.t += dt;
    if (g.f === 'dorme') { if (h.x > 7 * T) { va('sveglia'); this.dico('sveglia', g.x, g.y - 60); } }
    else if (g.f === 'sveglia') { if (g.t > 1.300) va('cammina'); }
    else if (g.f === 'cammina') { g.d = sign(dx) || g.d; const x = g.x + g.d * 34 * v * dt, buco = this.piena(x + g.d * 14); if (!buco) g.x = x; g.p = (g.p || 0) + dt; if (g.p > .55 / v) { g.p = 0; this.dico('passo', g.x, SUOLO); } if (g.t > .9 / v) { if (abs(dx) < 66 && h.y > SUOLO - 50) va('alza'); else if (buco || g.t > 1.500 / v) { va('piega'); this.dico('piega', g.x, g.y); } } }
    else if (g.f === 'alza') { if (g.t > .62 / v) { va('pugno'); this.dico('schianto', g.x + g.d * 40, SUOLO); this.sassi.push({ x: g.x + g.d * 46, d: g.d, t: 0 }); } }
    else if (g.f === 'pugno') { if (g.t < .16 && abs(h.x - g.x - g.d * 36) < 24 && h.y > SUOLO - 40) this.ferisci(sign(dx) || 1); if (g.t > .8 / v) va('cammina'); }
    else if (g.f === 'piega') { g.d = sign(dx) || g.d; if (g.t > ACQ / v) { g.da = g.x; g.a = max(30, min(this.w * T - 30, h.x)); const b = this.lastre.find(l => l.rotta && abs(g.a - l.x) < l.n * T / 2 + 10); if (b) g.a = b.x + (sign(g.x - b.x) || 1) * (b.n * T / 2 + 22); va('salta'); this.dico('slancio', g.x, g.y); } }
    else if (g.f === 'salta') { const q = min(1, g.t / VOLO); g.x = g.da + (g.a - g.da) * q; g.y = SUOLO - sin(q * PI) * 92; if (q >= 1) { g.y = SUOLO; const l = this.lastre.find(l => !l.rotta && abs(g.x - l.x) < 19); if (l) { l.rotta = 1; for (let i = 0; i < l.n; i++) this.G[10][l.c + i] = '.'; this.fatte++; this.punti += 400; va('cade'); g.l = l; this.dico('crolla', l.x, SUOLO); } else { va('fermo'); this.dico('tonfo', g.x, SUOLO); if (h.terra && abs(h.x - g.x) < 74) h.vx = 0; for (const d of [-1, 1]) this.sassi.push({ x: g.x + d * 34, d, t: 0 }); } } }
    else if (g.f === 'fermo') { if (g.t > .7 / v) va('cammina'); }
    else if (g.f === 'cade') { g.x = g.l.x; g.y = SUOLO + 260 * g.t * g.t; if (g.t > 1.600) { if (this.fatte >= 3) { this.stato = 'fatta'; this.punti += 1000; this.dico('vinta', g.x, SUOLO - 20); return; } g.y = SUOLO; const R = this.lastre.filter(l => !l.rotta), E = [60, this.w * T - 60], m = R.reduce((a, l) => a + l.x, 0) / R.length, X = E.sort((a, b) => (abs(a - h.x) < 130 ? 999 : 0) - abs(a - m) - (abs(b - h.x) < 130 ? 999 : 0) + abs(b - m))[0]; g.da = g.l.x; g.a = X; va('risale'); this.dico('slancio', g.x, SUOLO); } }
    else if (g.f === 'risale') { const q = min(1, g.t / 1.100); g.x = g.da + (g.a - g.da) * q; g.y = SUOLO + 60 * (1 - q) - sin(q * PI) * 120; if (q >= 1) { g.y = SUOLO; va('fermo'); this.dico('tonfo', g.x, SUOLO); } }
    for (const s of this.sassi) { s.t += dt; s.x += s.d * 128 * dt; if (s.t > 1 || s.x < 8 || s.x > this.w * T - 8 || this.piena(s.x)) s.via = 1; else if (abs(s.x - h.x) < 11 && h.y > SUOLO - 11) { s.via = 1; this.ferisci(s.d); } } this.sassi = this.sassi.filter(s => !s.via);
    if (!['dorme', 'sveglia', 'cade', 'risale'].includes(g.f) && abs(h.x - g.x) < 25 && h.y > g.y - 60 && h.y - 26 < g.y) this.ferisci(sign(dx) || 1);
    for (const o of this.onde) if (abs(o.x - g.x) < 24) o.t = 9; if (h.pu > .06 && abs(h.x + h.d * 15 - g.x) < 30 && !g.sente && h.y > g.y - 60) { g.sente = .4; this.dico('para', h.x + h.d * 18, h.y - 14); } if (g.sente > 0) g.sente -= dt; else g.sente = 0;
  }
}
// chi gioca simulato: 'furbo' aspetta sulle lastre e si sposta, 'fugge' gli sta lontano, 'picchia' gli va addosso
export function persona(testa = 'furbo', rit = .22, seme = 1) {
  let n = seme * 71, S = []; const r = () => { const v = sin(++n * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); };
  return m => {
    const h = m.h_; S.push({ t: m.t, g: { ...m.g }, s: m.sassi.map(s => [s.x, s.d]) }); while (S[1]?.t <= m.t - rit) S.shift(); const { g, s } = S[0], c = { x: 0, salto: h.vy < 0, su: false, pugno: 0 }, dx = h.x - g.x, salta = () => { if (h.terra) c.su = c.salto = true; };
    if (testa === 'fermo') { c.x = h.x < 130 ? 1 : 0; return c; } if (testa === 'picchia') { c.x = sign(-dx); if (r() < .06) c.pugno = sign(-dx); if (r() < .02) salta(); return c; }
    for (const [x, d] of s) if ((h.x - x) * d > 0 && abs(h.x - x) < 46) salta(); const buco = d => m.lastre.some(l => l.rotta && (l.x - h.x) * d > 0 && abs(l.x - h.x) < 38), vai = X => { c.x = abs(X - h.x) < 5 ? 0 : sign(X - h.x); if (c.x && buco(c.x)) salta(); };
    if (h.x < 7.5 * T && g.f === 'dorme') { c.x = 1; return c; } if (testa === 'fugge') { if (abs(dx) < 120) vai(h.x + (sign(dx) || 1) * 60); if (h.x < 40 || h.x > m.w * T - 40) { vai(m.w * T / 2); if (abs(dx) < 60) salta(); } return c; }
    if (g.f === 'salta' || g.f === 'risale') { if (abs(h.x - g.a) < 78) vai(h.x + (h.x < 60 ? 1 : h.x > m.w * T - 60 ? -1 : sign(h.x - g.a) || sign(dx) || 1) * 60); return c; } if (g.f === 'alza') { vai(h.x + (sign(dx) || 1) * 60); return c; }
    const L = m.lastre.filter(l => !l.rotta).sort((a, b) => (abs(a.x - g.x) < 84 ? 900 : 0) + abs(a.x - h.x) - (abs(b.x - g.x) < 84 ? 900 : 0) - abs(b.x - h.x))[0]; if (L && abs(L.x - g.x) > 84) vai(L.x); else if (abs(dx) < 110) vai(h.x + (h.x < 50 ? 1 : h.x > m.w * T - 50 ? -1 : sign(dx) || 1) * 60); if (c.x && sign(g.x - h.x) === c.x && abs(dx) < 60) vai(h.x - c.x * 60); return c;
  };
}
