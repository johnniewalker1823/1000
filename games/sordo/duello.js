// Il duello a parole, senza disegno. Ogni frase è una mossa; il corpo dell'altro dice come sta, e come sta decide quali mosse passano.
import P1 from './persone1.js'; import P2 from './persone2.js'; import P3 from './persone3.js';
export const STATI = { F: 'attacca', C: 'si chiude', S: 'scappa dal discorso', R: 'ragiona', A: 'si apre' };
// mani: la posa vera (figure di js/attori.js); viso: l'espressione se la battuta non ne chiede un'altra
export const CORPO = { F: ['gesto', 'rabbia'], C: ['conserte', 'duro'], S: ['', 'imbarazzo'], R: ['mento', 'pensa'], A: ['giunte', 'triste'] };
export const MODI = {
  chiedi: { n: 'Chiedere', v: { F: -1, C: -1, S: 1, R: 0, A: 1 }, d: 'Una domanda riporta chi scappa e fa andare avanti chi si è aperto.' },
  taci: { n: 'Tacere', v: { F: 0, C: 1, S: -1, R: -1, A: 1 }, d: 'Lasciare spazio. Chi scappa ne approfitta, e chi ragiona crede di avere vinto.' },
  fermo: { n: 'Tenere fermo', v: { F: 1, C: -1, S: 1, R: 0, A: -1 }, d: 'Un muro calmo per chi attacca. Per chi si apre è uno schiaffo.' },
  mostra: { n: 'Mostrare un fatto', v: { F: -1, C: 0, S: 0, R: 1, A: -1 }, d: 'Date, numeri, carte. Per chi sta ragionando, e per nessun altro.' },
  rispecchia: { n: 'Dire che cosa prova', v: { F: 0, C: 1, S: -1, R: -1, A: 1 }, d: 'Dare un nome a quello che l’altro ha addosso.' },
  taglia: { n: 'Andare al punto', v: { F: 0, C: -1, S: 1, R: 1, A: -1 }, d: 'Togliere tutto il resto. Fa male a chi è già scoperto.' },
  racconta: { n: 'Raccontare di sé', v: { F: -1, C: 1, S: 0, R: -1, A: 1 }, d: 'Mettere sul tavolo qualcosa di tuo, e aspettare.' },
  ripeti: { n: 'Ridare le sue parole', v: { F: 1, C: 0, S: 1, R: 0, A: -1 }, d: 'Le sue ultime parole, tali e quali: chi grida si sente gridare.' },
  ammetti: { n: 'Ammettere', v: { F: 1, C: 1, S: 0, R: -1, A: 0 }, d: 'Un torto, o di non sapere. Toglie il muro contro cui l’altro spinge.' },
  scherza: { n: 'Alleggerire', v: { F: -1, C: 1, S: -1, R: 1, A: -1 }, d: 'Una battuta secca. Chi grida, o chi si è aperto, la prende male.' },
  proponi: { n: 'Disegnare il dopo', v: { F: -1, C: 0, S: 0, R: 1, A: 1 }, d: 'Far vedere che cosa succede domani, se oggi si trova un accordo.' }
};
export const BASE = ['chiedi', 'taci', 'fermo', 'mostra'];
const t = s => s.trim();
export function leggi(id, x) {
  const p = { id, ...x, prima: [], cose: [], battute: [], vuole: null, teme: null, gia: [], fini: {} }; let b = null; delete p.d;
  for (const riga of x.d.split('\n')) {
    const l = riga.trim(); if (!l) continue; const k = l.split(' ')[0], r = l.slice(k.length + 1), S = r.split(' | ').map(t);
    if (k === 'prima') p.prima.push(r); else if (k === '?') p.cose.push({ i: S[0], n: S[1], t: S[2] });
    else if (k === '>') { const f = S[0].split(' '); b = { st: f[0], uno: f.includes('1'), K: f.includes('K'), h: f.includes('h'), es: f.find(y => y.startsWith('es='))?.slice(3), g: S[1], t: S[2], r: [] }; p.battute.push(b); }
    else if (k === 'vuole' || k === 'teme') p[k] = S; else if (['vrep', 'vno', 'trep', 'tno', 'via'].includes(k)) p[k] = r;
    else if (k === 'dai') p.dai = S; else if (k === 'gia') p.gia = S; else if (['capire', 'piegare', 'promessa', 'perso'].includes(k)) p.fini[k] = r;
    else if (k === 'impara') p.impara = [r.split(' | ')[0], S[1]];
    else { const m = k.match(/^([a-z]+)([*!]*)$/); if (!m || !MODI[m[1]] || S.length !== 2) throw new Error(id + ': ' + l); b.r.push({ m: m[1], de: m[2].includes('*'), pa: m[2].includes('!'), t: S[0], r: S[1] }); }
  }
  return p;
}
export const GENTE = Object.fromEntries(Object.entries({ ...P1, ...P2, ...P3 }).map(([k, x]) => [k, leggi(k, x)]));
export const ORDINE = ['ottavia', 'bastiano', 'delia', 'tullio', 'irma', 'livia', 'fausto', 'agnese', 'piero', 'amos', 'gemma', 'ruben', 'orsola', 'nora', 'elvio', 'livia2', 'ilario', 'dora', 'zeno', 'ottavia2', 'severo', 'muro'];
// tappe = vicinanza per dire che cosa vuole; turni = quanto ascolta; via = vicinanza di partenza
export const LIVELLI = { facile: { turni: 10, vic: 2, soglia: 8, rompe: 6, giorni: 9 }, medio: { turni: 10, vic: 1, soglia: 9, rompe: 6, giorni: 6 }, difficile: { turni: 10, vic: 0, soglia: 10, rompe: 6, giorni: 4 } };
export const PIENO = 10;
// quanto vale un modo contro quella persona in quello stato (con la sua eccezione)
export const vale = (p, st, m) => p.q && p.q[0] === st && p.q[1] === m ? p.q[2] : MODI[m].v[st];
export class Duello {
  // modi: conosciuti · bonus: { vic, ten, turni } dalla storia · mem: quello che si sa da un tentativo precedente
  constructor(p, { livello = 'medio', modi = BASE, bonus = {}, premi = false, promesse = 0, mem = null, r = Math.random, s = null } = {}) {
    this.p = p; this.L = LIVELLI[livello] || LIVELLI.medio; this.modi = modi; this.r = r; this.puoPremere = premi; this.promesse = promesse;
    const mis = n => [...Array(n).keys()].map(i => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    this.s = s || { vic: Math.max(0, Math.min(4, this.L.vic + (bonus.vic || 0))), ten: Math.max(0, 1 + (bonus.ten || 0)), turni: this.L.turni + (bonus.turni || 0), usi: {}, ult: null, fatte: [], ora: -1, contro: 0, kfatta: false, vo: mis(4), te: mis(4), noV: mem?.noV || [], indizi: mem?.indizi || { v: 0, t: 0 }, ecc: mem?.ecc || false, esito: null, detti: [], n: 0 };
    if (!s) this.prossima(true);
  }
  get b() { return this.p.battute[this.s.ora]; }
  // le risposte possibili adesso: l'ordine cambia ma resta fermo per tutta la battuta
  risposte() { return this.b.r.map((x, i) => ({ ...x, i })).filter(x => this.modi.includes(x.m)).sort((a, b) => (this.s.ord?.[a.i] ?? 0) - (this.s.ord?.[b.i] ?? 0)); }
  consumato(m) { return this.s.ult === m || (this.s.usi[m] || 0) >= 2; }
  // effetto di una risposta: { v: vicinanza, t: tensione, passa, gia }
  effetto(x) {
    const s = this.s, base = vale(this.p, this.b.st, x.m), gia = this.consumato(x.m), v = Math.max(-1, base - (gia ? 1 : 0)), k = this.b.K ? 2 : 1; let dv = 0, dt = 0;
    if (v > 0) { dv = x.de || this.b.K ? 2 : 1; if (x.pa) { dt = 1; dv += s.vic >= 3 ? 1 : 0; } else if (s.ten > 0 && (x.de || this.b.K)) dt = -1; }
    else if (v < 0) { dv = -k; dt = k + (x.pa ? 1 : 0); }
    else if (x.pa) dt = 1;
    return { v: dv, t: dt, segno: v, gia };
  }
  rispondi(i) {
    const s = this.s, b = this.b, x = b.r[i], e = this.effetto(x), p = this.p, va = s.vic, ta = s.ten;
    s.vic = Math.max(0, Math.min(PIENO, s.vic + e.v)); s.ten = Math.max(0, Math.min(6, s.ten + e.t)); s.usi[x.m] = (s.usi[x.m] || 0) + 1; s.ult = x.m; s.turni--; s.n++;
    if (p.q && p.q[0] === b.st && p.q[1] === x.m) s.ecc = true; if (e.segno > 0) { if (x.de) s.indizi.v++; if (x.pa) s.indizi.t++; if (b.st === 'A') s.indizi.t += .5; } if (b.K) s.kfatta = true;
    const rep = e.gia && e.segno < vale(p, b.st, x.m) ? p.gia[(s.usi[x.m] + s.n) % p.gia.length] : x.r;
    s.detti.push({ g: b.g, t: b.t, st: b.st, m: x.m, io: x.t, r: rep, e: e.segno }); if (e.segno < 0) s.contro++;
    if (s.ten >= this.L.rompe) s.esito = 'perso'; else if (s.turni <= 0 && !this.puoDire()) s.esito = 'perso'; else if (s.turni < 0) s.esito = 'perso';
    if (!s.esito) this.prossima(e.segno > 0); return { ...e, rep, dv: s.vic - va, dt: s.ten - ta, esito: s.esito, x };
  }
  // L'altro sceglie come continuare: dopo un colpo a vuoto contrattacca; altrimenti cerca il modo di stare in cui le tue mosse valgono meno.
  prossima(passata) {
    const s = this.s, B = this.p.battute; if (s.ora >= 0 && !s.fatte.includes(s.ora)) s.fatte.push(s.ora);
    let L = B.map((b, i) => i).filter(i => !s.fatte.includes(i) && (B[i].st !== 'A' || s.vic >= 2) && !B[i].K && !B[i].uno); const k = B.findIndex(b => b.K);
    if (s.ora < 0) s.ora = B.findIndex(b => b.uno); else if (!s.kfatta && k >= 0 && (s.contro >= 2 || s.vic >= 4 || !L.length)) s.ora = k;
    else { if (!L.length) { L = B.map((b, i) => i).filter(i => !s.fatte.includes(i)); } if (!L.length) { s.fatte = [s.ora]; L = B.map((b, i) => i).filter(i => i !== s.ora && !B[i].K && !B[i].uno); }
      const st = B[s.ora].st, V = L.map(i => { const b = B[i], m = b.r.filter(x => this.modi.includes(x.m)).map(x => Math.max(-1, vale(this.p, b.st, x.m) - (this.consumato(x.m) ? 1 : 0))), su = Math.max(...m); let w = 1.2 - su * .8 - m.reduce((a, v) => a + v, 0) / m.length * .6; if (b.st === st) w -= .5; if (b.st === 'A') w += s.vic >= 3 && passata ? 1.4 : -.4; return [w + this.r() * 1.1, i]; }).sort((a, b) => b[0] - a[0]); s.ora = V[0][1]; }
    const n = B[s.ora].r.length; s.ord = [...Array(n).keys()].map(() => this.r());
  }
  puoDire() { return this.s.vic >= this.L.soglia; }
  puoPromettere() { return this.s.vic >= this.L.soglia - 2 && this.promesse < 3 && !!this.p.dai; }
  premibile() { return this.puoPremere && this.s.ten >= 4 && this.s.turni > 0; }
  dici(i) { const s = this.s; if (i === 0) { s.esito = 'capire'; return { ok: true, rep: this.p.vrep, esito: s.esito }; } s.noV.push(i); s.vic = Math.max(0, s.vic - 2); s.ten = Math.min(6, s.ten + 1); s.turni--; if (s.ten >= this.L.rompe || s.turni <= 0) s.esito = 'perso'; else this.prossima(false); return { ok: false, rep: this.p.vno, esito: s.esito }; }
  premi(i) { const s = this.s; s.esito = i === 0 ? 'piegare' : 'perso'; return { ok: i === 0, rep: i === 0 ? this.p.trep : this.p.tno, esito: s.esito }; }
  prometti() { this.s.esito = 'promessa'; return { ok: true, rep: this.p.dai[2], esito: 'promessa' }; }
}
