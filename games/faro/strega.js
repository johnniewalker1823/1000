// La strega del cratere: compare in più copie, e solo quella vera fa ombra. Chi colpisce una copia libera il fuoco che ha dentro. Niente disegno: si prova con node.
import { Mondo, T } from './mondo.js';
const { min, max, abs, sign, sin, floor } = Math, SUOLO = 160, ALTA = 24;
export const COLPI = 4, NEBBIA = [1.5, 1.3]; // quanto si vede il suolo, quanto lo copre il vapore
const POSTI = [70, 120, 170, 220, 270, 320, 370, 420];
export class Strega extends Mondo {
  popola() { super.popola(); this.fatte = 0; this.S = []; this.g = { f: 'dorme' }; this.f = 'attesa'; this.tf = 0; this.gira = 0; this.ride = 0; this.seme = (this.seme || 7) * 7 + 3; }
  caso() { const v = sin(++this.seme * 127.1 + 31.7) * 43758.5453; return v - floor(v); }
  va(f) { this.f = f; this.tf = 0; }
  // le copie si dispongono lontano da chi gioca, mai due nello stesso posto
  schiera() {
    const h = this.h_, n = [3, 3, 4, 4][this.fatte] || 4, P = POSTI.filter(x => abs(x - h.x) > 44).sort(() => this.caso() - .5).slice(0, n), v = floor(this.caso() * P.length); this.S = P.map((x, i) => ({ x, x0: x, y: SUOLO - ALTA, vera: i === v, t: this.caso() * 6, d: sign(h.x - x) || 1 })); this.va('appare'); this.dico('appare', this.S[v].x, SUOLO - 50);
  }
  // da quanto si vede l'ombra: dal terzo colpo in poi il vapore ogni tanto copre il suolo
  get nebbia() { if (this.fatte < 2 || this.f !== 'aspetta') return 0; const q = this.tf % (NEBBIA[0] + NEBBIA[1]); return q < NEBBIA[0] ? 0 : min(1, (q - NEBBIA[0]) * 5, (NEBBIA[0] + NEBBIA[1] - q) * 5); }
  get attesa() { return [4.2, 3.8, 4.6, 4.2][this.fatte] || 4; }
  lancia(s, v = 125, l = 1.15) { for (const d of [-1, 1]) this.fi.push({ x: s.x + d * 10, y: SUOLO, d, t: 0, v, l }); this.dico('sputa', s.x, SUOLO - 20); }
  passo_(dt, c) {
    super.passo_(dt, c); if (this.stato !== 'va') return; const h = this.h_, f = this.f; this.tf += dt; for (const s of this.S) { s.t += dt; s.y = SUOLO - ALTA + sin(s.t * 2.4) * 3; }
    if (f === 'attesa') { if (h.x > 7 * T) { this.g.f = 'va'; this.S = [{ x: 330, x0: 330, y: SUOLO - ALTA, vera: true, t: 0, d: -1 }]; this.va('sola'); this.dico('sveglia', 330, SUOLO - 60); } }
    else if (f === 'sola') { if (this.tf > 2.2) this.va('svanisce'); } // all'inizio è una, e l'ombra c'è: poi si moltiplica
    else if (f === 'appare') { if (this.tf > .5) this.va('aspetta'); }
    else if (f === 'aspetta') {
      if (this.fatte) for (const s of this.S) { const a = [0, 20, 16, 34][this.fatte]; s.x = max(30, min(this.w * T - 30, s.x0 + sin(this.tf * 1.5) * a)); }
      if (this.tf > this.attesa) { this.va('carica'); this.dico('gonfia', h.x, SUOLO - 60); }
    } else if (f === 'carica') { if (this.tf > .7) { for (const s of this.S) this.lancia(s); this.va('lancia'); } }
    else if (f === 'lancia') { if (this.tf > 1.3) this.va('svanisce'); }
    else if (f === 'svanisce') { if (this.tf > .5) this.schiera(); }
    else if (f === 'colpita') { if (this.tf > 1.3) { if (this.fatte >= COLPI) { this.stato = 'fatta'; this.punti += 1000; this.dico('vinta', this.S[0].x, SUOLO - 30); return; } this.va('svanisce'); } }
    else if (f === 'scoppio') { if (this.tf > .28 && !this.sco) { this.sco = 1; this.lancia({ x: this.xs }, 150, 1); } if (this.tf > 1.1) this.va('svanisce'); }
    if (!['aspetta', 'carica', 'sola'].includes(this.f)) return; const P = h.pu > .06 ? [[h.x + h.d * 15, h.y - 15, 22]] : []; for (const o of this.onde) P.push([o.x, o.y, 18, o]);
    for (const [x, y, l, o] of P) { const s = this.S.filter(s => abs(s.x - x) < l && y > s.y - 58 && y < s.y + 12).sort((a, b) => abs(a.x - x) - abs(b.x - x))[0]; if (!s) continue; if (o) o.t = 9;
      if (this.f === 'sola') { if (!(this.ride > this.t)) { this.ride = this.t + .5; this.dico('para', s.x, s.y - 20); } continue; } // ha appena cominciato: ride e basta
      if (s.vera) { this.fatte++; this.S = [s]; this.fi = []; this.punti += 400; this.va('colpita'); this.dico('colpita', s.x, s.y - 30); } else { this.S = this.S.filter(q => q !== s); this.xs = s.x; this.sco = 0; this.va('scoppio'); this.dico('scoppio', s.x, s.y - 24); } return; }
  }
}
// chi gioca simulato: 'furbo' guarda le ombre (le vede con un ritardo, e non attraverso il vapore), 'caso' picchia la più vicina, 'fugge' salta le fiamme e basta
export function persona(testa = 'furbo', rit = .3, seme = 1) {
  let scelta = null, giro = -1, visto = 0, n = seme * 71; const r = () => { const v = sin(++n * 127.1 + 31.7) * 43758.5453; return v - floor(v); }, S = [];
  return m => {
    const h = m.h_, c = { x: 0, salto: h.vy < 0, su: false, pugno: 0 }, salta = () => { if (h.terra) c.su = c.salto = true; }; if (testa === 'fermo') { c.x = h.x < 130 ? 1 : 0; return c; } S.push([m.t, m.fi.map(f => [f.x, f.d, f.v])]); while (S[1]?.[0] <= m.t - .2) S.shift(); if (m.f === 'attesa') { c.x = 1; return c; }
    for (const [x, d, v] of S[0][1]) { const q = (h.x - x) * d - v * .2; if (q > -4 && q < 40) salta(); }
    if (m.f === 'appare') { scelta = null; visto = 0; giro = m.t; } if (!['aspetta', 'carica'].includes(m.f) || testa === 'fugge') return c;
    if (!scelta) { if (testa === 'furbo') { if (m.nebbia < .5) visto += 1 / 60; if (visto > rit) scelta = m.S.find(s => s.vera); } else if (testa === 'caso') scelta = [...m.S].sort((a, b) => abs(a.x - h.x) - abs(b.x - h.x))[r() < .7 ? 0 : 1]; }
    if (scelta && m.S.includes(scelta)) { const dx = scelta.x - h.x, d = sign(dx) || 1, mezzo = m.S.find(s => s !== scelta && (s.x - h.x) * d > 0 && abs(s.x - h.x) < abs(dx)); void mezzo; if (abs(dx) > 26) c.x = d; else if (!(h.ric > 0)) c.pugno = d; } return c;
  };
}
