// Una per cinque: tutte le regole, senza disegno. Sei al leggio; tre prove, ognuna finisce con un duello che ne fa uscire uno.
// Poi il terzetto con le materie, i cento secondi in due, e il finale: cinque parole, una parola che le lega.
import { bravura } from '../../js/studio.js';
export const VER = 4;
export const TIPI = {
  correggi: { n: 'Correggi la frase', d: 'In ogni frase c’è una parola sbagliata. Scegli quella che ci va al suo posto.', mat: 'lingua' },
  indizi: { n: 'Tre indizi', d: 'Tre parole portano a una sola risposta.', mat: 'arte' },
  date: { n: 'Quattro date', d: 'Un fatto e quattro anni: trova quello giusto. Gli anni usati si spengono.', mat: 'storia' },
  scintilla: { n: 'La scintilla', d: 'Nove risposte: otto sono giuste, una è la scintilla. Tocca una giusta.', mat: 'geografia' }
};
export const TDUELLO = 45, TBREVE = 16, RAFFICA = 100, MINUTO = 60, PASSO = 3, OGNI = 2.2;
export const VAL = [10000, 20000, 30000];
export const nudo = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
// una parola che si dice in due modi vale in tutti e due
const PARI = { castagne: ['castagna'], pulci: ['pulce'], scarpe: ['scarpa'], capelli: ['capello'], fiori: ['fiore'], maglia: [], dodici: [], cioccolato: ['cioccolata'], nonna: ['nonne'], orecchio: ['orecchie', 'orecchi'], dente: ['denti'], guanto: ['guanti'], fungo: ['funghi'] };
export const giusta = (p, x) => nudo(x) === nudo(p) || (PARI[p] || []).includes(nudo(x));

export function nuova(r, gente, B) {
  const tipi = r.shuffle(Object.keys(TIPI)).slice(0, 3);
  return { v: VER, fase: 'inizio', vivi: r.shuffle(['tu', ...gente]), fuori: [], err: {}, soldi: {}, np: -1, tipi, cor: B, turno: 0, giro: 0 };
}
const prende = (s, k) => { const c = s.cor[k], i = c.shift(); c.push(i); return i; };
// ---- le tre prove
export function prova(s) { s.np++; s.tipo = s.tipi[s.np]; s.err = Object.fromEntries(s.vivi.map(x => [x, 0])); s.turno = 0; s.n = 0; s.tab = null; }
export function domanda(s, r, D) {
  const t = s.tipo, o = { tipo: t, i: null };
  if (t === 'correggi') { const k = prende(s, t), x = D.correggi[k]; Object.assign(o, { k, prima: x.prima, sb: x.sb, dopo: x.dopo, op: r.shuffle([x.g, ...x.alt]) }); o.g = o.op.indexOf(x.g); }
  if (t === 'indizi') { const k = prende(s, t), x = D.indizi[k]; Object.assign(o, { k, q: x.q, op: r.shuffle([x.g, ...x.alt]) }); o.g = o.op.indexOf(x.g); }
  if (t === 'date') {
    if (!s.tab || s.tab.filter(x => !x.via).length < 2) { const T = []; let giri = 0; while (T.length < 4 && giri++ < 60) { const k = prende(s, t), a = D.date[k].a; if (T.every(x => Math.abs(x.a - a) >= 3)) T.push({ k, a }); } T.sort((a, b) => a.a - b.a); s.tab = T; }
    const L = s.tab.filter(x => !x.via), x = r.pick(L); Object.assign(o, { k: x.k, f: D.date[x.k].f, op: s.tab.map(y => String(y.a)), via: s.tab.map(y => !!y.via) }); o.g = s.tab.indexOf(x);
  }
  if (t === 'scintilla') {
    if (!s.tab || s.tab.preso || s.tab.via.filter(x => !x).length < 3) { const k = prende(s, t), x = D.scintille[k], op = r.shuffle([x.no, ...x.si]); s.tab = { k, q: x.q, op, no: op.indexOf(x.no), via: op.map(() => false) }; }
    const T = s.tab; Object.assign(o, { k: T.k, q: T.q, op: T.op, via: [...T.via], no: T.no });
  }
  s.q = o;
}
export const vaBene = (q, i) => q.tipo === 'scintilla' ? i !== q.no : i === q.g;
export function risponde(s, i) {
  const q = s.q, ok = vaBene(q, i), chi = s.vivi[s.turno]; q.i = i; q.ok = ok; if (!ok) s.err[chi]++;
  if (q.tipo === 'date') s.tab[q.g].via = 1; if (q.tipo === 'scintilla') { s.tab.via[i] = true; if (!ok) s.tab.preso = 1; }
  return ok;
}
// chi va al duello: al secondo errore, oppure chi ne ha di più dopo quattro giri
export function dopoProva(s) {
  const chi = s.vivi[s.turno]; s.n++; if (s.err[chi] >= 2) return chi;
  if (s.n >= s.vivi.length * 4) { const m = Math.max(...Object.values(s.err)); if (m > 0) return s.vivi.find(x => s.err[x] === m); }
  s.turno = (s.turno + 1) % s.vivi.length; return null;
}
// che cosa sceglie un concorrente: con la sua bravura azzecca, altrimenti va a caso fra quello che resta
export function sceltaBot(s, r, id, lv, mat) {
  const q = s.q, L = q.op.map((_, i) => i).filter(i => !q.via?.[i] && !q.spenti?.includes(i)), sa = r() < bravura(id, mat || TIPI[q.tipo]?.mat || q.m, lv);
  if (q.tipo === 'scintilla') return r.pick(sa ? L.filter(i => i !== q.no) : L);
  return sa ? q.g : r.pick(L.length > 1 ? L.filter(i => i !== q.g) : L);
}
// ---- il duello: due orologi, corre quello di chi ha la mano
export function duello(s, a, b, r, D) { const T = a === 'tu' || b === 'tu' ? TDUELLO : TBREVE; s.du = { a, b, t: { [a]: T, [b]: T }, max: T, mano: a, fatte: { [a]: 0, [b]: 0 } }; parola(s, r, D); }
export function parola(s, r, D) { const k = prende(s, 'duelli'), p = D.duelli[k].p; s.du.k = k; s.du.p = p; s.du.vis = [0]; s.du.ord = r.shuffle([...p].map((_, i) => i).slice(1)); s.du.prox = OGNI; s.scr = nudo(p)[0]; s.tes = r.shuffle([...nudo(p).slice(1)]); s.usate = []; }
export function scopre(s) { const d = s.du; if (d.ord.length > 1) d.vis.push(d.ord.shift()); d.prox = OGNI; }
export const altro = d => d.mano === d.a ? d.b : d.a;
export const tempoBot = (r, id, lv) => 2.3 + (1 - bravura(id, 'lingua', lv)) * r() * 21;
export function esce(s, id) { s.vivi = s.vivi.filter(x => x !== id); s.fuori.unshift(id); }
// ---- il terzetto: quattro materie per tre valori, tre scelte a testa
export function terzetto(s, r, D) {
  const M = [...new Set(D.domande.slice(0, D.domande.base).map(x => x.m))]; s.mat = r.shuffle(M).slice(0, 4); s.prese = []; s.soldi = Object.fromEntries(s.vivi.map(x => [x, 0])); s.turno = 0; s.n = 0; s.spar = null;
}
const daMateria = (s, D, m) => { const c = s.cor.domande, j = Math.max(0, c.findIndex(i => D.domande[i].m === m)), i = c.splice(j, 1)[0]; c.push(i); return i; };
export function apri(s, r, D, m, v) { const k = m ? daMateria(s, D, m) : prende(s, 'domande'), x = D.domande[k], op = r.shuffle([x.g, ...(v === 10000 || !v ? r.shuffle([...x.alt]).slice(0, 2) : x.alt)]); s.q = { tipo: 'materia', k, m: x.m, v, q: x.q, op, g: op.indexOf(x.g), i: null }; if (m && !s.spar) s.prese.push(m + v); }
export function rispondeT(s, i) { const q = s.q, chi = s.vivi[s.turno]; q.i = i; q.ok = i === q.g; if (q.ok) s.soldi[chi] += q.v; else if (q.v === 30000) s.soldi[chi] = Math.max(0, s.soldi[chi] - 30000); return q.ok; }
export function botCasella(s, r, id, lv) {
  let me = null; const min = Math.min(...s.vivi.filter(x => x !== id).map(x => s.soldi[x])), dietro = s.soldi[id] <= min && s.n >= 3;
  for (const m of s.mat) for (const v of VAL) { if (s.prese.includes(m + v)) continue; const p = bravura(id, m, lv) + (v === 10000 ? .06 : 0), osa = v === 30000 ? (dietro ? .1 : -.25 + rischio(id) * .35) : 0, x = p * v / 10000 - (v === 30000 ? (1 - p) * 2 : 0) + osa * 3 + r() * .5; if (!me || x > me.x) me = { m, v, x }; }
  return me;
}
import { GENTE_TV } from '../../js/studio.js';
const rischio = id => GENTE_TV[id].rischio;
// null: si continua; altrimenti chi esce
export function dopoTerzetto(s) {
  s.n++; const G = s.spar || s.vivi;
  if (s.n < G.length * (s.spar ? 1 : 3)) { let t = s.turno; do t = (t + 1) % s.vivi.length; while (!G.includes(s.vivi[t])); s.turno = t; return null; }
  const min = Math.min(...G.map(x => s.soldi[x])), U = G.filter(x => s.soldi[x] === min); if (U.length === 1) return U[0];
  s.spar = U; s.n = 0; s.turno = s.vivi.indexOf(U[0]); return null;
}
// ---- cento secondi
export function raffica(s, r, D) { s.vivi.sort((a, b) => s.soldi[b] - s.soldi[a]); s.turno = 0; s.oro = RAFFICA; s.fatte = 0; s.ultima = false; s.monte = Math.max(20000, s.soldi[s.vivi[0]] + s.soldi[s.vivi[1]]); apri(s, r, D); }
// Regola vera (prova dei cento secondi): chi non sa, sbaglia o tace perde la mano, e la STESSA domanda va all'altro. Se la prende l'altro, la mano è sua; se sbaglia anche lui, la mano torna a chi l'aveva.
// Ogni risposta ha poco tempo, e quando finiscono i cento secondi la domanda aperta si chiude lo stesso: aspettare non serve a niente. i = -1: silenzio
export const RISP = [10, 8, 6.5], RUBA = [7, 5.5, 4.5];
export function rispondeR(s, i) {
  const q = s.q; q.i = i; q.ok = i === q.g;
  if (!q.ruba) { if (!q.ok) { q.ruba = true; q.mezzo = true; q.spenti = i >= 0 ? [i] : []; s.turno = 1 - s.turno; return 'passa'; } s.fatte++; return 'tiene'; }
  q.mezzo = false; s.fatte++; if (!q.ok) s.turno = 1 - s.turno; return q.ok ? 'presa' : 'torna';
}
// ---- il finale: per ogni indizio un intruso che non leghi con la parola
export function finale(s, r, D) {
  const k = prende(s, 'finali'), F = D.finali[k], p = nudo(F.p), I = F.i.map(x => x[0]), usati = new Set(I.map(nudo));
  const no = x => { const n = nudo(x); if (n === p || usati.has(n) || n.length < 3) return true; for (const f of D.finali) { const a = nudo(f.p); if (a === p && f.i.some(y => nudo(y[0]) === n)) return true; if (a === n && f.i.some(y => nudo(y[0]) === p || nudo(y[1]).includes(p))) return true; if (f.i.some(y => nudo(y[0]) === n && nudo(y[1]).includes(p))) return true; } return false; };
  const cop = I.map(x => { let y, n = 0; do { const f = r.pick(D.finali); y = r.pick(f.i)[0]; } while (no(y) && n++ < 400); usati.add(nudo(y)); return r() < .5 ? [x, y] : [y, x]; });
  s.fin = { k, p: F.p, i: F.i, cop, n: 0, sc: [], monte0: s.monte }; s.scr = ''; s.usate = [];
  // le lettere del finale: quelle della parola e altre in mezzo, sempre meno generose salendo di livello
  const L = [...p], altre = [...'aeioaeiolnrstcdmpgbfvuz']; while (L.length < s.quante) L.push(r.pick(altre)); s.tesF = r.shuffle(L);
}
export function coppia(s, j) { const f = s.fin, ok = f.cop[f.n][j] === f.i[f.n][0]; f.sc.push(j); if (!ok) s.monte = Math.max(100, Math.round(s.monte / 2)); f.n++; return ok; }
