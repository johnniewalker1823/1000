// La striscia di lettere: le stesse lettere, prima divise in lettere e cose, poi in parole. Quando cambia divisione, scorrono solo gli spazi.
import { pezzi, parole } from './regole.js';
export const COL = ['#ffc233', '#5fe0b0', '#6cc4ff', '#ff8fb8'];
export class Striscia {
  constructor(r) {
    this.r = r; this.P = pezzi(r); const e = this.el = document.createElement('div'); e.className = 'rb-st'; e.setAttribute('aria-hidden', 'true'); this.S = [];
    this.P.forEach((p, j) => [...p.t].forEach(c => { const s = document.createElement('span'); s.textContent = c.toUpperCase(); s.className = p.g === 'g' ? 'g' : 'c'; s.style.setProperty('--k', COL[p.i % 4]); e.append(s); this.S.push({ s, j, i: p.i }); }));
    this.modo = 'prima';
  }
  // gruppi di lettere, con lo spazio che li precede
  gruppi() { let q = 0; if (this.modo === 'prima') return this.P.map((p, j) => ({ da: q, a: q += p.t.length, v: j === 0 ? 0 : p.i !== this.P[j - 1].i ? 22 : 9 })); return parole(this.r.f).map((w, j) => ({ da: q, a: q += w.length, v: j ? 22 : 0 })); }
  // viste = quante chiavi si vedono già
  metti(modo, viste) { this.alte = Math.max(...['prima', 'frase'].map(m => this.disponi(m, viste))); this.modo = modo; this.disponi(modo, viste, 1); }
  disponi(modo, viste, vero) {
    this.modo = modo; const W = this.el.clientWidth || 340, n = this.S.length, l = Math.min(30, Math.max(17, (W - 60) / Math.min(n, 13) - 2)), h = l * 1.36, righe = [[]]; let x = 0;
    for (const g of this.gruppi()) { const w = (g.a - g.da) * (l + 2) - 2; if (righe.at(-1).length && x + g.v + w > W) { righe.push([]); x = 0; } const v = righe.at(-1).length ? g.v : 0; righe.at(-1).push({ ...g, x: x + v }); x += v + w; }
    if (!vero) return righe.length;
    righe.forEach((R, y) => { const f = R.at(-1), tot = f.x + (f.a - f.da) * (l + 2) - 2, sx = (W - tot) / 2; for (const g of R) for (let q = g.da; q < g.a; q++) { const o = this.S[q]; o.s.style.cssText = `--k:${COL[o.i % 4]};width:${l}px;height:${h}px;line-height:${h}px;font-size:${l * .78}px;transform:translate(${sx + g.x + (q - g.da) * (l + 2)}px,${y * (h + 8)}px);opacity:${o.i < viste ? 1 : 0};transition-delay:${modo === 'frase' ? q * 22 : 0}ms`; } });
    this.el.style.height = this.alte * (h + 8) + 'px';
  }
  // le lettere della chiave i partono dal loro posto nella scena
  daScena(i, rett) { const R = this.el.getBoundingClientRect(); this.S.filter(o => o.i === i).forEach((o, j) => { const t = o.s.style.transform; o.s.animate([{ transform: `translate(${rett.left + rett.width / 2 - R.left}px,${rett.top + rett.height / 2 - R.top}px) scale(1.5)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: t, opacity: 1 }], { duration: 850, delay: 500 + j * 60, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'backwards' }); }); }
}
