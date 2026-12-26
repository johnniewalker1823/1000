// Chi gioca da solo: esegue una soluzione scritta come [mestiere, x, y, verso, {st, n, dopo, ty}] e ne ricava il registro degli ordini. Serve alle prove, ai suggerimenti e al generatore.
import { Mondo } from './motore.js';
// p è nel punto giusto per il passo s?
const qui = (p, [k, x, y, d, o]) => !p.via && !(k === 'gradini' && p.st === k) && (o?.st ? p.st === o.st : p.st !== 'ferma') && (d === 0 || p.d === d) && (d === 0 ? Math.abs(p.x - x) <= 3 : (p.x - x) * d >= 0 && (p.x - x) * d <= 3) && Math.abs(p.y - y) <= (o?.ty || 9);
export class Robot {
  constructor(w, sol) { this.w = w; this.sol = sol; this.i = 0; this.da = 0; this.saltati = new Set(); this.quando = []; }
  passo() {
    const w = this.w; for (let g = 0; g < 6; g++) {
      const s = this.sol[this.i]; if (!s) return; const o = s[s.length - 1]?.constructor === Object ? s[s.length - 1] : null; if (o?.dopo && w.t < this.da + o.dopo) return;
      if (s[0] === 'ritmo') { w.passoRitmo(s[1]); this.avanza(); continue; } let fatto = false;
      for (const p of w.P) if (qui(p, s)) { if (o?.n && !this.saltati.has(p.id) && this.saltati.size < o.n) { this.saltati.add(p.id); continue; } if (this.saltati.has(p.id)) continue; if (w.puo(p, s[0])) { w.dai(p.id, s[0]); fatto = true; break; } }
      if (!fatto) return; this.avanza();
    }
  }
  avanza() { this.quando[this.i] = this.w.t; this.i++; this.da = this.w.t; this.saltati.clear(); }
}
// tetto = battute al massimo; basta = si ferma appena ne sono salvi abbastanza
export function esegui(l, sol, { tetto = 1e9, basta = false, muto = true, pazienza = 1e9 } = {}) { const w = new Mondo(l), r = new Robot(w, sol); w.muto = muto; while (!w.fine && w.t < tetto && (w.salvi || w.t < r.da + pazienza)) { r.passo(); w.passo(); if (basta && w.salvi >= l.sal || basta && l.n - w.persi < l.sal) break; } w.r = r; return w; }
