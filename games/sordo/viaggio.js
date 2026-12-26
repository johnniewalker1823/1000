// Lo stato del viaggio e le sue regole, senza disegno: chi si incontra, che cosa si è imparato, giorni di margine, porte chiuse.
import { ORDINE, GENTE, BASE, Duello, LIVELLI } from './duello.js';
import { bonus, SCENE, finale, GIRO, CAPITOLI, porti, promesse } from './trama.js';
export const UNICHE = ['ottavia', 'ottavia2', 'severo', 'muro']; // qui non c'è un domani
export class Viaggio {
  constructor(livello = 'facile', S = null) { this.livello = LIVELLI[livello] ? livello : 'facile'; this.S = S || { v: 1, i: 0, e: {}, f: {}, g: LIVELLI[this.livello].giorni, fase: 'mappa', visti: [], mem: null, d: null, sa: {}, lette: [], riga: 0 }; }
  get id() { return ORDINE[this.S.i]; } get p() { return GENTE[this.id]; }
  get imparati() { return ORDINE.slice(0, this.S.i).map(k => GENTE[k].impara?.[0]).filter(Boolean); }
  get modi() { return [...BASE, ...this.imparati.filter(k => k !== 'premi')]; }
  get preme() { return this.imparati.includes('premi'); }
  porti() { return porti(this.id, this.S); }
  capitolo(i = this.S.i) { let n = 0; CAPITOLI.forEach(([, k], j) => { if (ORDINE.indexOf(k) <= i) n = j; }); return n; }
  duello(r = Math.random) { const S = this.S, o = { livello: this.livello, modi: this.modi, premi: this.preme, promesse: promesse(S), r }; if (S.d) return new Duello(this.p, { ...o, s: S.d }); const d = new Duello(this.p, { ...o, bonus: bonus(this.id, S), mem: S.mem }); S.d = d.s; return d; }
  // lo scontro è finito: se è perso si può tornare domani
  tornabile() { return !UNICHE.includes(this.id) && this.S.g >= 1; }
  torna() { const S = this.S, d = S.d; S.g--; S.mem = { noV: d.noV, indizi: d.indizi, ecc: d.ecc }; S.d = null; S.fase = 'guarda'; S.visti = []; S.riga = 0; }
  costoSenza() { return UNICHE.includes(this.id) ? 0 : GIRO[this.id] || 0; }
  // si va avanti con l'esito avuto. Restituisce 'scena' | 'mappa' | 'finale'
  chiudi() { const S = this.S, id = this.id, es = S.d.esito; S.e[id] = es; S.mem = null; if (es === 'perso') S.g -= this.costoSenza(); if (S.g < 0 && id !== 'muro') return this.finisci('sedia'); if (id === 'muro') return this.finisci(finale(S)); S.riga = 0; if (SCENE[id]) return S.fase = 'scena'; return this.avanza(); }
  scegli(k) { const S = this.S, s = SCENE[this.id].s?.[k]; if (s) { S.f[s[1]] = s[2]; S.g -= s[3] || 0; } return s; }
  avanza() { const S = this.S; if (S.g < 0) return this.finisci('sedia'); S.i++; S.d = null; S.mem = null; S.visti = []; S.riga = 0; return S.fase = 'mappa'; }
  finisci(k) { this.S.fin = k; this.S.riga = 0; return this.S.fase = 'finale'; }
}
