// Il motore: una partita è un programma che si ferma a ogni scelta (yield) e riparte con la risposta.
// Lo stato s è tutto in JSON. Si salva com'era all'inizio del turno più le risposte date da allora: rifacendole si torna esattamente dov'eravamo.
import { C } from './carte.js';
export const FISSE = ['rame', 'argento', 'oro', 'platino', 'tenuta', 'ducato', 'provincia', 'colonia', 'maledizione'];
export const tip = (id, t) => C[id].t.includes(t); // A azione, X attacco, T tesoro, V vittoria, R reazione, D durata, M maledizione
export const caso = s => { let a = s.z = (s.z + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const mischia = (s, L) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(caso(s) * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
// o: K (le dieci pile), np, z (seme), plat (1 se ci sono Platino e Colonia)
export function nuovo(o) {
  const np = o.np, vit = np === 2 ? 8 : 12, s = { np, z: o.z | 0, K: o.K, pile: {}, c: [], eli: [], pl: [], chi: 0, giro: 1, liv: o.liv };
  const metti = (id, n) => s.pile[id] = Array(n).fill(id);
  metti('rame', 60 - 7 * np); metti('argento', 40); metti('oro', 30); metti('tenuta', vit); metti('ducato', vit); metti('provincia', vit); metti('maledizione', 10 * (np - 1));
  for (const id of o.K) { metti(id, tip(id, 'V') ? vit : 10); } if (o.plat) { metti('platino', 12); metti('colonia', vit); }
  for (const id of o.K) C[id].prepara?.(s, metti, id);
  for (let p = 0; p < np; p++) { const m = [...Array(7).fill('rame'), ...Array(3).fill('tenuta')].map(id => s.c.push(id) - 1); s.pl.push({ m: mischia(s, m), s: [], h: [], g: [], t: 0, st: {}, n: {}, dur: [] }); }
  const g = new Partita(s); for (let p = 0; p < np; p++) g.pesca(p, 5); s.dice = []; return s;
}
export class Partita {
  // st: mucchietti di carte messe da parte; n: gettoni; dur: effetti che aspettano il turno dopo ({ k carta, u, v dati, con: le carte che l'hanno fatta giocare di nuovo })
  constructor(s) {
    this.s = s; this.cor = []; this.imm = []; this.visto = 0; for (const x of s.pl) { x.n ??= {}; x.dur ??= []; } const H = h => s.K.filter(k => C[k][h]);
    this.qP = H('quando'); this.qT = H('tesoroGiocato'); this.qC = H('compro'); this.qR = H('ribasso'); const m = s.K.some(k => C[k].malT); C.maledizione.t = m ? 'MT' : 'M'; C.maledizione.m = m ? 1 : 0;
  }
  id(u) { return this.s.c[u]; }
  dici(p, t, x) { (this.s.dice ||= []).push([p, t, x]); if (this.s.dice.length > 60) this.s.dice.splice(0, 20); }
  // ---------- pile, costi, mazzi
  resta(id) { return this.s.pile[id]?.length || 0; }
  cima_(id) { return this.s.pile[id]?.at(-1); }
  costo(id) { return Math.max(0, C[id].c - (this.s.meno || 0) - (C[id].sconto?.(this) || 0) - (this.qR.length ? this.qR.reduce((a, k) => a + C[k].ribasso(this, id), 0) : 0)); }
  vuote() { return Object.values(this.s.pile).filter(x => !x.length).length; }
  pile(f) { return Object.keys(this.s.pile).filter(k => this.resta(k) && f(this.cima_(k), k)); }
  fino(n, f = () => true) { return this.pile(id => this.costo(id) <= n && f(id)); }
  tutte(p) { const x = this.s.pl[p]; return [...x.m, ...x.s, ...x.h, ...x.g, ...Object.values(x.st).flat().filter(Number.isInteger)]; }
  quante(p, k) { let n = 0; for (const u of this.s.pl[p].g) if (this.id(u) === k) n++; return n; } // in gioco
  zona(p, u) { const x = this.s.pl[p]; for (const z of ['h', 'g', 's', 'm']) if (x[z].includes(u)) return z; for (const k in x.st) if (x.st[k].includes(u)) return k; return null; }
  parte(p, u, z = 'parte') { this.togli(p, u); (this.s.pl[p].st[z] ||= []).push(u); }
  rendi(p, u) { this.togli(p, u); this.s.pile[this.id(u)].push(this.id(u)); this.s.rese = (this.s.rese || 0) + 1; } // torna nella sua pila
  rimescola(p) { const x = this.s.pl[p]; if (!x.s.length) return false; x.m = [...mischia(this.s, x.s), ...x.m]; x.s = []; this.visto++; return true; }
  pesca(p, n) { const x = this.s.pl[p], L = []; for (; n > 0; n--) { if (!x.m.length && !this.rimescola(p)) break; const u = x.m.pop(); x.h.push(u); L.push(u); this.visto++; } return L; }
  // toglie le prime n carte dal mazzo: restano in mano a chi chiama
  prime(p, n) { const x = this.s.pl[p], L = []; for (; n > 0; n--) { if (!x.m.length && !this.rimescola(p)) break; L.push(x.m.pop()); this.visto++; } return L; }
  togli(p, u) { const x = this.s.pl[p]; for (const z of ['h', 'g', 's', 'm']) { const i = x[z].lastIndexOf(u); if (i >= 0) { x[z].splice(i, 1); return z; } } for (const k in x.st) if (Array.isArray(x.st[k])) { const i = x.st[k].indexOf(u); if (i >= 0) { x.st[k].splice(i, 1); return k; } } return null; }
  altri(p) { const L = []; for (let i = 1; i < this.s.np; i++) { const q = (p + i) % this.s.np; if (!this.imm.at(-1)?.includes(q)) L.push(q); } return L; }
  sopra(p, L) { for (const u of [...L].reverse()) this.s.pl[p].m.push(u); } // la prima dell'elenco finisce in cima
  // ---------- scelte
  *carte(p, da, min, max, per, o = {}) {
    max = Math.min(max, da.length); min = Math.min(min, max); if (!max) return []; if (min === da.length) return [...da];
    if (min === max && new Set(da.map(u => this.id(u))).size === 1) return da.slice(0, min);
    const r = yield { t: 'carte', p, da: [...da], min, max, per, c: this.cor.at(-1), ...o }; return Array.isArray(r) && r.length >= min && r.length <= max && r.every(u => da.includes(u)) && new Set(r).size === r.length ? r : da.slice(0, min);
  }
  *una(p, da, per, o = {}) { return (yield* this.carte(p, da, o.no ? 0 : 1, 1, per, o))[0]; }
  *pila(p, ids, per, o = {}) { if (!ids.length) return null; if (ids.length === 1 && !o.no) return ids[0]; const r = yield { t: 'pila', p, ids, per, c: this.cor.at(-1), ...o }; return ids.includes(r) ? r : o.no ? null : ids[0]; }
  // voci: [simbolo, numero o parola]; ritorna gli indici scelti
  *modo(p, voci, k = 1, o = {}) { if (voci.length <= k) return voci.map((_, i) => i); const r = yield { t: 'modo', p, voci, k, c: this.cor.at(-1), ...o }; return Array.isArray(r) && r.length === k && new Set(r).size === k && r.every(i => voci[i]) ? r : [...Array(k).keys()]; }
  *si(p, per, o = {}) { return !!(yield { t: 'si', p, per, c: this.cor.at(-1), ...o }); }
  *ordina(p, L, per = 'ordina') { if (new Set(L.map(u => this.id(u))).size < 2) return L; const r = yield { t: 'ordina', p, da: [...L], per, c: this.cor.at(-1) }; return Array.isArray(r) && r.length === L.length && L.every(u => r.includes(u)) ? r : L; }
  // carte scoperte davanti a tutti: chi gioca le guarda, poi si va avanti da soli
  *mostra(p, L, per = 'rivela') { if (L.length) { this.visto++; this.dici(p, per, L.map(u => this.id(u))); yield { t: 'mostra', p, da: [...L], per, c: this.cor.at(-1) }; } }
  *gancio(k, h, ...a) { this.cor.push(k); yield* C[k][h](this, ...a); this.cor.pop(); } // un effetto che scatta: chi lo chiede è la carta k
  // ---------- azioni sulle carte
  *scarta(p, L, muto) { if (!L.length) return; const x = this.s.pl[p]; for (const u of L) { this.togli(p, u); x.s.push(u); } if (!muto) this.dici(p, 'scarta', L.map(u => this.id(u))); if (this.s.fase !== 'pulizia') for (const u of L) if (C[this.id(u)].scartata) yield* this.gancio(this.id(u), 'scartata', p, u); }
  *elimina(p, L) { for (const u of L) { this.togli(p, u); this.s.eli.push(u); this.dici(p, 'elimina', [this.id(u)]); if (C[this.id(u)].eliminata) yield* this.gancio(this.id(u), 'eliminata', p, u); } }
  *arriva(p, u, dove) { const x = this.s.pl[p]; x[dove].push(u); this.dici(p, 'ottiene', [this.id(u)]); (this.s.presi ||= []).push([p, this.id(u)]); if (C[this.id(u)].ottenuta) yield* this.gancio(this.id(u), 'ottenuta', p, u); for (const k of this.qP) yield* this.gancio(k, 'quando', p, u, this.id(u)); return u; }
  *ottieni(p, k, dove = 's') { if (!this.resta(k)) return null; const id = this.s.pile[k].pop(); if (this.s.vie?.includes(k)) { this.s.vie = this.s.vie.filter(x => x !== k); this.s.rotte++; } const u = this.s.c.push(id) - 1; return yield* this.arriva(p, u, dove); }
  *daEliminate(p, u, dove = 's') { const i = this.s.eli.indexOf(u); if (i < 0) return null; this.s.eli.splice(i, 1); return yield* this.arriva(p, u, dove); }
  // sceglie una pila e la ottiene
  *prendi(p, ids, dove = 's', o = {}) { const k = yield* this.pila(p, ids, 'ottieni', o); return k ? yield* this.ottieni(p, k, dove) : null; }
  *maledici(p, L) { for (const q of L) yield* this.ottieni(q, 'maledizione'); }
  *finoA(L, n) { for (const q of L) { const h = this.s.pl[q].h; if (h.length > n) yield* this.scarta(q, yield* this.carte(q, h, h.length - n, h.length - n, 'scarta')); } }
  // ---------- giocare una carta
  // da: da dove si prende ('h' la mano); null se è già in gioco e la si gioca di nuovo
  *gioca(p, u, da = 'h') {
    const s = this.s, id = this.id(u), d = C[id]; if (da) { if (this.togli(p, u) === null) return; s.pl[p].g.push(u); }
    if (tip(id, 'A')) s.az_n = (s.az_n || 0) + 1; this.dici(p, 'gioca', [id]); this.cor.push(id);
    this.imm.push(tip(id, 'X') ? yield* this.reazioni(p) : []);
    yield* this.effetto(p, id, u); this.imm.pop(); this.cor.pop(); if (this.qT.length && tip(id, 'T')) for (const k of this.qT) yield* this.gancio(k, 'tesoroGiocato', p, u, id);
  }
  // gioca u dalla mano n volte per effetto della carta t
  *piuVolte(p, t, u, n) { const x = this.s.pl[p], e = x.dur.length; for (let i = 0; i < n; i++) yield* this.gioca(p, u, i ? null : 'h'); for (const d of x.dur.slice(e)) if (d.u === u) (d.con ||= []).push(t); }
  *effetto(p, id, u) {
    const s = this.s, d = C[id], e = d.e; s.volte[id] = (s.volte[id] || 0) + 1; if (e) { if (e[0]) this.pesca(p, e[0]); if (p === s.chi) { s.az += e[1] || 0; s.mon += e[2] || 0; s.acq += e[3] || 0; } }
    if (d.m) s.mon += d.m; if (id === 'rame') s.mon += s.piuRame || 0; if (id === 'argento' && !s.argento_) { s.argento_ = 1; s.mon += s.mercanti || 0; } const v = d.f ? yield* d.f(this, p, u) : null; if (d.poi && v !== false) s.pl[p].dur.push({ k: id, u, v: v ?? null });
  }
  // prima di un attacco ognuno può mostrare le sue reazioni, una alla volta
  *reazioni(p) {
    const imm = []; for (let i = 1; i < this.s.np; i++) { const q = (p + i) % this.s.np, gia = []; if (this.s.pl[q].dur.some(d => C[d.k].scudo)) { imm.push(q); continue; }
      for (let n = 0; n < 12; n++) { const da = this.s.pl[q].h.filter(u => { const d = C[this.id(u)]; return d.reagisce && d.reagisce(this, q, imm) && !(d.una && gia.includes(this.id(u))); }); if (!da.length) break; const u = yield* this.una(q, da, 'reagisci', { no: 1, gia: [...gia] }); if (u === undefined) break; gia.push(this.id(u)); this.dici(q, 'mostra', [this.id(u)]); this.cor.push(this.id(u)); yield* C[this.id(u)].reazione(this, q, imm); this.cor.pop(); } }
    return imm;
  }
  // ---------- il turno
  lecita(p, id) { return !this.s.vietate?.includes(id) && !C[id].vieta?.(this, p); }
  *inizio(p) {
    const x = this.s.pl[p], D = x.dur; x.dur = []; D.sort((a, b) => (C[a.k].ult || 0) - (C[b.k].ult || 0));
    for (const d of D) { this.cor.push(d.k); if (!C[d.k].muta) this.dici(p, 'torna', [d.k]); yield* C[d.k].poi(this, p, d.v, d.u); this.cor.pop(); }
    for (let n = 0; n < 12; n++) { const da = x.h.filter(u => C[this.id(u)].inizio), u = yield* this.una(p, da, 'allinizio', { no: 1 }); if (u === undefined) break; yield* this.gioca(p, u); }
  }
  // restano in gioco le carte che hanno ancora qualcosa da fare
  *pulizia(p) {
    const s = this.s, x = s.pl[p], resta = (y, u) => y.dur.some(d => d.u === u || d.con?.includes(u)); s.fase = 'pulizia'; const via = [], chiedi = function* (g, da, n) { via.push(...yield* g.carte(p, da.filter(u => !resta(x, u) && !via.includes(u)), 0, n, 'riprendi')); };
    if (s.schemi) yield* chiedi(this, x.g.filter(u => tip(this.id(u), 'A')), s.schemi); const T = x.g.filter(u => C[this.id(u)].riprende?.(this, p)); if (T.length) yield* chiedi(this, T, 99);
    for (const y of s.pl) { y.s.push(...y.g.filter(u => !resta(y, u) && !via.includes(u))); y.g = y.g.filter(u => resta(y, u)); } x.s.push(...x.h); x.h = []; x.m.push(...via); s.meno = 0;
    x.ultimi = s.presi.filter(y => y[0] === p).map(y => y[1]); this.pesca(p, s.avamposto && !s.extra ? 3 : 5);
  }
  finita() { const n = this.vuote(); return !this.resta('provincia') || this.s.pile.colonia && !this.resta('colonia') || n >= (this.s.np > 4 ? 4 : 3); }
  fai_(p, n) { const x = this.s.pl[p]; x.n.punti = (x.n.punti || 0) + n; }
  punti(p) { const L = this.tutte(p).map(u => this.id(u)); return L.reduce((a, id) => a + (typeof C[id].pv === 'function' ? C[id].pv(L) : C[id].pv || 0), this.s.pl[p].n.punti || 0); }
  esito() { const P = this.s.pl.map((x, p) => ({ p, v: this.punti(p), t: x.t })); const m = P.reduce((a, b) => b.v > a.v || b.v === a.v && b.t < a.t ? b : a); return { P, primi: P.filter(x => x.v === m.v && x.t === m.t).map(x => x.p) }; }
  *corri(segna) {
    const s = this.s;
    while (!s.fine) {
      segna?.(); const p = s.chi, x = s.pl[p]; if (!s.extra) x.t++; Object.assign(s, { az: 1, acq: 1, mon: 0, meno: 0, az_n: 0, piuRame: 0, mercanti: 0, argento_: 0, presi: [], fase: 'azioni', volte: {}, comprate: [], vietate: [], arca: [], tiara: 0, raccolta: 0, cald: [], marinaio: 0, schemi: 0, avamposto: 0, persi: 0 }); this.dici(p, 'turno');
      yield* this.inizio(p);
      while (s.az > 0) { const da = x.h.filter(u => tip(this.id(u), 'A')); if (!da.length) break; const u = yield { t: 'azione', p, da }; if (!da.includes(u)) break; s.az--; yield* this.gioca(p, u); }
      s.fase = 'compra'; let comprato = 0;
      while (s.acq > 0) {
        const tes = comprato ? [] : x.h.filter(u => tip(this.id(u), 'T')), ids = this.fino(s.mon).filter(k => this.lecita(p, this.cima_(k))), r = yield { t: 'compra', p, tes, ids }; if (!r) break;
        if (r.u !== undefined && tes.includes(r.u)) yield* this.gioca(p, r.u); else if (r.tutti && tes.length) for (let n = 0; n < 99; n++) { const L = x.h.filter(u => tip(this.id(u), 'T')).sort((a, b) => (C[this.id(a)].dopo || 0) - (C[this.id(b)].dopo || 0)); if (!L.length) break; yield* this.gioca(p, L[0]); } else if (ids.includes(r.k)) { comprato = 1; s.acq--; s.mon -= this.costo(this.cima_(r.k)); const id = this.cima_(r.k); this.dici(p, 'compra', [id]); s.comprate.push(id); const u = yield* this.ottieni(p, r.k); if (C[id].comprata) yield* this.gancio(id, 'comprata', p, u); for (const k of this.qC) yield* this.gancio(k, 'compro', p, id, r.k); for (let i = s.gett?.[r.k] || 0; i > 0; i--) yield* this.ottieni(p, 'maledizione'); } else break;
      }
      yield* this.pulizia(p); if (this.finita()) { s.fine = 1; break; } if (s.avamposto && !s.extra) { s.extra = 1; continue; } s.extra = 0; s.chi = (p + 1) % s.np; if (!s.chi) s.giro++; if (s.giro > 80) s.fine = 1;
    }
  }
}
// tiene insieme partita, scelta in corso e risposte già date
export class Tavolata {
  constructor(sv) { this.riparti(sv); }
  riparti(sv) { this.snap = JSON.stringify(sv.s); this.passi = []; this.apri(); for (const r of sv.passi || []) { if (this.fatta) break; this.dai(r); } }
  apri() { this.g = new Partita(JSON.parse(this.snap)); let primo = 1; this.it = this.g.corri(() => { if (primo) { primo = 0; return; } this.snap = JSON.stringify(this.g.s); this.passi = []; }); this.d = null; this.avanza(); }
  avanza(r) { const x = this.it.next(r); this.fatta = x.done; this.d = x.done ? null : x.value; }
  dai(r) { this.passi.push(r); this.avanza(r); }
  salva() { return { s: JSON.parse(this.snap), passi: this.passi }; }
  // si può ripensarci finché non si è vista nessuna carta nuova
  indietro() { const P = this.passi.slice(0, -1), sn = this.snap; this.apri(); this.snap = sn; for (const r of P) this.dai(r); }
}
