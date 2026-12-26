// Farsi amica una creatura sulla mappa. Ogni modo ha i suoi gesti: qui il comportamento, senza disegno.
// q: la creatura · m: il mondo (m.o chi gioca, m.str la strada) · di(che, q): racconta a game.js che cosa succede
import { SPECIE } from './specie.js';
const hyp = Math.hypot, ATTESA = 11;
export const raggio = { calma: 6.5, attesa: 3.4, orme: 6 };
const lib = (m, q, x, y) => m.str.vuoto(x, y, .4) && m.str.vede(q.x, q.y, x, y);
function gira(m, q, r) { for (let i = 0; i < 9; i++) { const x = q.x0 + (Math.random() - .5) * r * 2, y = q.y0 + (Math.random() - .5) * r * 1.4; if (lib(m, q, x, y)) return m.va(q, x, y); } }
// punti della corsa: lontani fra loro ma raggiungibili a piedi
export function corsa(m, q) { const P = []; let x = q.x0, y = q.y0; for (let k = 0; k < 4; k++) { let b = null, bv = -1; for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, r = 4 + Math.random() * 3, u = x + Math.cos(a) * r, v = y + Math.sin(a) * r * .9; if (u < 1.6 || v < 1.6 || u > m.m.w - 1.6 || v > m.m.h - 1.6 || !m.str.vuoto(u, v, .6) || m.porte.some(p => hyp(p.x + p.w / 2 - u, p.y + p.h / 2 - v) < 3)) continue; const V = m.str.via(x, y, u, v); if (!m.str.giunto) continue; let l = 0, px = x, py = y; for (const [a_, b_] of V) { l += hyp(a_ - px, b_ - py); px = a_; py = b_; } if (l > 11) continue; const s = l + Math.min(...[[q.x0, q.y0], ...P].map(z => hyp(z[0] - u, z[1] - v))); if (s > bv) { bv = s; b = [u, v]; } } if (!b) break; P.push(b); [x, y] = b; } return P; }
export function passo(m, q, dt, di) {
  const o = m.o, d = hyp(q.x - o.x, q.y - o.y), s = SPECIE[q.id], muove = (o.vel || 0) > .12; q.att -= dt; q.vmax = 1.2; q.avv = Math.max(0, (q.avv || 0) - dt * .25);
  if (!q.via?.length) q.verso = o.x > q.x ? 1 : -1;
  if (q.mandria) { q.testa = q.att > 1.4 ? 1 : 0; if (q.att < 0) { q.att = 3 + Math.random() * 6; if (!q.ferma && Math.random() < .35) gira(m, q, .9); } return; }
  if (!q.nota || !s.come) { if (q.att < 0 && !q.via?.length) { q.att = 2 + Math.random() * 4; if (s.come !== 'nodi') gira(m, q, .9); } return; }
  if (s.come === 'calma') {
    if (q.st === 'scappa') { q.vmax = 5.5; if (!q.via?.length) { q.st = 'guarda'; q.att = 1.5; } return; }
    if (d > raggio.calma) { if (q.att < 0) { q.att = 3; q.st = 'mangia'; if (Math.random() < .3) gira(m, q, .8); } q.testa = 1; return; }
    q.st ||= 'mangia'; if (q.via?.length && q.st !== 'scappa') q.via = [];
    if (q.att < 0) { if (q.st === 'mangia') { q.st = 'sente'; q.att = .75; di('sente', q); } else if (q.st === 'sente') { q.st = 'guarda'; q.att = 1.3 + Math.random() * 1.1; } else { q.st = 'mangia'; q.att = 1.9 + Math.random() * 1.7; } }
    q.testa = q.st === 'mangia' ? 1 : q.st === 'sente' ? .45 : 0;
    if (q.st === 'guarda' && muove) { q.st = 'scappa'; let b = null, bd = -1; for (let i = 0; i < 24; i++) { const a = i * .2618, x = q.x0 + Math.cos(a) * 3.2, y = q.y0 + Math.sin(a) * 2.6, z = hyp(x - o.x, y - o.y); if (z > bd && lib(m, q, x, y)) { bd = z; b = [x, y]; } } if (b) { m.va(q, ...b); q.x0 = q.x0 * .6 + b[0] * .4; q.y0 = q.y0 * .6 + b[1] * .4; } di('scappa', q); return; }
    if (d < 1.35 && q.st !== 'guarda') di('amica', q); return;
  }
  if (s.come === 'attesa') {
    const vic = d < raggio.attesa; if (!vic) { q.pas = 0; if (hyp(q.x - q.x0, q.y - q.y0) > .3 && !q.via?.length) m.va(q, q.x0, q.y0); return; }
    if (muove || o.via?.length) { if (q.pas > 1.5) { di('disturbo', q); m.va(q, q.x0, q.y0); } q.pas = 0; return; } const pr = q.pas || 0; q.pas = pr + dt; if (Math.floor(pr / 2.6) !== Math.floor(q.pas / 2.6) && d > 1) { const k = Math.min(.42, (d - .85) / d), x = q.x + (o.x - q.x) * k, y = q.y + (o.y - q.y) * k; if (m.str.vuoto(x, y, .3)) m.va(q, x, y); } q.vmax = .8; if (q.pas > ATTESA) di('amica', q); return;
  }
  if (s.come === 'orme') {
    if (!q.giri) return; q.vmax = 5; if (q.via?.length) { q.tempo = 0; return; } const fine = q.k >= q.giri.length; if (d < 1.7) { if (fine) return di('amica', q); q.k++; if (q.k >= q.giri.length) return di('amica', q); m.va(q, ...q.giri[q.k]); q.lim = 0; di('corre', q); return; }
    if (!q.lim) { m.str.via(o.x, o.y, q.x, q.y); q.lim = 3.6 + d / 4.3 * 1.9; } q.tempo = (q.tempo || 0) + dt; q.resto = 1 - q.tempo / q.lim; if (q.tempo > q.lim) { q.giri = null; q.k = 0; m.va(q, q.x0, q.y0); di('offesa', q); } return;
  }
  if (q.att < 0 && !q.via?.length) { q.att = 2 + Math.random() * 4; if (s.come !== 'nodi') gira(m, q, .8); }
}
// mani leggere: tre nodi, si tiene premuto e si lascia quando trema
export class Nodi {
  constructor() { this.n = 0; this.p = 0; this.t = 0; this.pr = 1.6; this.tre = 0; this.pena = 0; }
  passa(dt, giu) { this.t += dt; this.pena = Math.max(0, this.pena - dt); if (this.tre > 0) { this.tre -= dt; if (this.tre < 1.05 && giu && !this.pena) { this.p = Math.max(0, this.p - .45); this.pena = 1; this.tre = 0; this.pr = 1.2; return 'male'; } if (this.tre <= 0) this.pr = .9 + Math.random() * 1.7; } else { this.pr -= dt; if (this.pr < 0 && this.n < 3) { this.tre = 1.5; return 'trema'; } if (giu && !this.pena) { this.p += dt * .27; if (this.p >= 1) { this.p = 0; this.n++; this.pr = 1 + Math.random(); return this.n >= 3 ? 'libera' : 'nodo'; } } } return null; }
}
