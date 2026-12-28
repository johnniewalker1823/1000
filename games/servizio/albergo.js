// L'albergo: tre piani, sei porte per piano (tre per lato), l'ascensore in mezzo. Solo regole.
import { GIOCHI, VUOTE } from './camere.js';
const { abs, min, max, sign, floor } = Math, lim = (v, a, b) => max(a, min(b, v)), verso = (v, t, d) => v < t ? min(t, v + d) : max(t, v - d);
export const LUNGO = 520, PORTE = [36, 100, 164, 356, 420, 484], CENTRO = 260, VITE = [5, 5, 3], CHI = ['direttore', 'carrello', 'fantasma'];
// misure in punti dello schermo a 320×200, come sull'originale: porte a 64 punti l'una dall'altra, tre per parte, piani a 56
// forma di chi gira: mezza larghezza e altezza del disegno, in punti; MIO: la mezza larghezza di chi gioca
export const FORME = { direttore: [5, 17], carrello: [9, 11], fantasma: [6, 17] }, ATTESA = 1.4, MIO = 4.5, SPINTA = 101, PESO = 232, PASSO_MIO = 112;
export class Albergo {
  constructor(lv, seme, d) {
    if (d) return void Object.assign(this, d, { ev: [] });
    this.lv = lv; this.seme = seme >>> 0; this.giro = 1; this.punti = 0; this.vite = VITE[lv]; this.viste = []; this.stanza = -1; this.ev = []; this.t = 0; this.giocate = 0; this.mescola();
    this.h = { x: CENTRO, p: 1, y: 0, vy: 0, vx: 0, dir: 1, dove: 'cabina', imm: 0, att: 0, corsa: 0, poi: 0, tiene: 0 }; this.cab = 1;
    this.N = CHI.map((chi, p) => ({ chi, p, x: p % 2 ? 90 : 440, d: p % 2 ? 1 : -1, v: 0, guarda: 0, prox: 3 + p }));
  }
  r() { let a = this.seme = (this.seme + 0x6D2B79F5) >>> 0, t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  // che cosa c'è dietro ogni porta si decide a sorte, e si rimescola a ogni giro
  mescola() { const S = [...GIOCHI, ...VUOTE]; for (let i = S.length - 1; i > 0; i--) { const j = floor(this.r() * (i + 1)); [S[i], S[j]] = [S[j], S[i]]; } this.stanze = S; this.viste = []; }
  get foga() { return [.95, 1.3, 1.65][this.lv] * (1 + .5 * (this.giro - 1)); }
  get restano() { return 18 - this.viste.length; }
  porta() { const h = this.h, i = PORTE.findIndex(x => abs(x - h.x) < 18); return h.dove === 'corridoio' && !h.y && i >= 0 ? h.p * 6 + i : -1; }
  alla() { const h = this.h; return h.dove === 'corridoio' && !h.y && abs(h.x - CENTRO) < 24; }
  chiusa(s) { return this.viste.includes(s) && !VUOTE.includes(this.stanze[s]); }
  // i: { x, ap: entra, bp: salta, su, giu }
  passo(dt, i) {
    const h = this.h; this.t += dt; if (h.imm > 0) h.imm -= dt; for (const n of this.N) this.gira(n, dt);
    // l'ascensore: appena entrati si sceglie su; senza comando scende da solo. Arrivati si esce davanti, quando il passaggio è libero
    if (h.dove === 'cabina') {
      if (!i.x) h.tiene = 0; const vai = d => { h.p += d; h.corsa = 1; h.poi = 0; h.att = 0; this.ev.push(['parte']); }, fuori = () => { h.dove = 'corridoio'; h.imm = max(h.imm, .5); h.corsa = 0; this.ev.push(['esce']); };
      if (abs(this.cab - h.p) > .001) { if (i.su) h.poi = -1; else if (i.giu) h.poi = 1; this.cab = verso(this.cab, h.p, 1.5 * dt); if (abs(this.cab - h.p) < .001) { this.cab = h.p; h.att = 0; this.ev.push(['arrivo', h.p]); if (h.poi && h.p + h.poi >= 0 && h.p + h.poi < 3) vai(h.poi); } return; }
      h.att += dt; if (i.su && h.p > 0) return vai(-1); if (i.giu && h.p < 2) return vai(1); if (i.x && !h.tiene) { h.dir = sign(i.x); return fuori(); }
      if (h.scende && !h.corsa && h.p < 2) { if (h.att > ATTESA) vai(1); return; } const n = this.N[h.p], D = n.x - CENTRO, lib = abs(D) > (D * n.d < 0 ? 78 : 30); if (h.att > (h.corsa ? .3 : ATTESA) && lib || h.att > 6) fuori(); return;
    }
    h.vx = verso(h.vx, (i.x || 0) * PASSO_MIO, (h.y ? 430 : 820) * dt); if (i.x) h.dir = sign(i.x); h.x = lim(h.x + h.vx * dt, 8, LUNGO - 8);
    if (i.bp && !h.y) { h.vy = SPINTA; h.y = .01; this.ev.push(['salto']); } if (h.y) { h.vy -= PESO * dt; h.y += h.vy * dt; if (h.y <= 0) { h.y = 0; h.vy = 0; this.ev.push(['atterra']); } }
    if (i.ap) { const s = this.porta(); if (s >= 0) { if (this.chiusa(s)) this.ev.push(['chiusa', s]); else { this.stanza = s; h.vx = 0; h.x = PORTE[s % 6]; this.ev.push(['entra', s, this.stanze[s]]); return; } } else if (this.alla()) { h.dove = 'cabina'; h.scende = true; h.tiene = 1; h.corsa = 0; h.poi = 0; h.att = 0; h.x = CENTRO; h.vx = 0; this.ev.push(['cabina']); return; } }
    if (h.imm > 0) return; const n = this.N[h.p], [a, b] = FORME[n.chi]; if (abs(n.x - h.x) < a + MIO && h.y < b) { this.vite--; this.ev.push(['preso', n.chi, h.x, h.p]); h.imm = 2.2; h.dove = 'cabina'; h.scende = false; h.tiene = 1; h.corsa = 0; h.poi = 0; h.att = 0; h.x = CENTRO; h.y = 0; h.vy = 0; h.vx = 0; this.cab = h.p; }
  }
  // girano per il corridoio e basta: non inseguono nessuno. Prima di voltarsi si fermano, così si vede
  gira(n, dt) { if (n.guarda > 0) { n.v = verso(n.v, 0, 260 * dt); if ((n.guarda -= dt) <= 0) n.d *= -1; return; } n.v = verso(n.v, n.d * 57 * this.foga, 210 * dt); n.x = lim(n.x + n.v * dt, 16, LUNGO - 16); if (n.d < 0 && n.x <= 16 || n.d > 0 && n.x >= LUNGO - 16) { n.guarda = .45; n.prox = 2 + 4 * this.r(); } else if ((n.prox -= dt) < 0) { n.prox = 2.5 + 5 * this.r(); if (this.r() < .4) n.guarda = .6; } }
  // si esce dalla stanza con i punti fatti; il totale è la somma delle stanze. Finite tutte, l'albergo ricomincia più svelto
  esci(punti) { const s = this.stanza, h = this.h; this.punti += punti; if (!this.viste.includes(s)) this.viste.push(s); if (GIOCHI.includes(this.stanze[s])) this.giocate++; this.stanza = -1; h.imm = 1.7; h.dove = 'corridoio'; h.vx = 0; h.y = 0; h.vy = 0; if (this.viste.length >= 18) { this.giro++; this.mescola(); this.ev.push(['giro', this.giro]); } }
}
