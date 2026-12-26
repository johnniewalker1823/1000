// Una per cinque: tutte le regole, senza disegno. Seguono il regolamento ufficiale del programma, stagione 2026/27 (leredita.it):
// in sette; quattro prove, ognuna finisce con un duello che ne fa uscire uno; in tre sei caselle; in due cento secondi; poi cinque coppie e una parola.
import { bravura } from '../../js/studio.js';
export const VER = 2;
export const TIPI = {
  correggi: { n: 'Correggi la frase', d: 'In ogni frase una parola è sbagliata. Trova quella giusta e scrivila con le lettere.', mat: 'lingua' },
  indizi: { n: 'Tre indizi', d: 'Tre parole portano a una sola risposta. Scrivila con le lettere.', mat: 'arte' },
  date: { n: 'Quattro anni', d: 'Quattro anni restano fissi per tutti. Ti leggono un fatto: tocca l’anno giusto. Se è sbagliato, la stessa domanda passa a chi viene dopo.', mat: 'storia' },
  scintilla: { n: 'La scintilla', d: 'Una domanda e nove risposte. Quella esatta è la scintilla: va evitata! Tocca una delle altre. Qui basta un errore.', mat: 'geografia' }
};
export const ORDINE = ['correggi', 'indizi', 'date', 'scintilla'];
export const TDUELLO = 45, TULTIMO = 60, TSPAREGGIO = 30, RAFFICA = 100, MINUTO = 60, OGNI = 3, EREDITA = 10000;
// secondi per rispondere, livello per livello (0 = senza fretta). In tv si parla: qui si scrive, e serve più tempo
export const SCRIVI = [0, 45, 25], TOCCA = [0, 25, 12], SECCA = [25, 18, 12];
export const nudo = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
// una risposta che si dice in due modi vale in tutti e due
const PARI = { castagne: ['castagna'], pulci: ['pulce'], scarpe: ['scarpa'], capelli: ['capello'], fiori: ['fiore'], cioccolato: ['cioccolata'], nonna: ['nonne'], orecchio: ['orecchie', 'orecchi'], dente: ['denti'], guanto: ['guanti'], fungo: ['funghi'], paesibassi: ['olanda'], ulivo: ['olivo'], inca: ['incas'], carte: ['carta'], cajkovskij: ['ciaikovski', 'ciaikovskij', 'cajkovski', 'tchaikovsky'], melanzane: ['melanzana'], ceci: ['cece'], occhi: ['occhio'], egizi: ['egiziani'], tolstoj: ['tolstoi'], tarassaco: ['dentedileone'], everest: ['monteeverest'], motociclismo: ['moto'], beatles: ['ibeatles'], psyco: ['psycho'] };
export const giusta = (p, x) => nudo(x) === nudo(p) || (PARI[nudo(p)] || []).includes(nudo(x));
// quello che si scrive: senza articolo, e delle persone basta il cognome
const INTERI = new Set(['Robin Hood', 'Peter Pan', 'Santa Maria', 'Maria Antonietta', 'Van Gogh', 'De Sica', 'De André', 'Paesi Bassi', 'Muhammad Ali']), CORTE = { 'la Città del Vaticano': 'Vaticano', 'Vincent van Gogh': 'Van Gogh', 'Il muro di Berlino': 'Berlino', 'Fabrizio De André': 'De André', 'Vino bianco': 'Vino', 'Balenottera azzurra': 'Balenottera' };
export function breve(g) { if (CORTE[g]) return CORTE[g]; const t = g.replace(/^(il|lo|la|i|gli|le|un|una)\s+|^(l|un)[’']/i, ''); return INTERI.has(t) || !t.includes(' ') ? t : t.split(' ').at(-1); }
// una lettera fuori posto in una parola lunga non è ignoranza: vale
const quasi = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); };
export function esatta(q, x) { const n = nudo(x), p = nudo(q.p); if (!n) return false; if (giusta(q.p, x) || n === nudo(q.g)) return true; if ((q.alt || []).some(a => nudo(a) === n || nudo(breve(a)) === n)) return false; return !/\d/.test(p) && p.length > 6 && n[0] === p[0] && quasi(n, p); }
// domande dei cento secondi: solo quelle che hanno una risposta sola anche senza scelte davanti
const NOSECCHE = /di questi|scritta bene|forma è giusta|è un avverbio|è un aggettivo|accrescitivo|vuol dire|sinonimo|contrario|primo re d|Re Sole|Gutenberg|mercati e le piazze|Bonifacio|vitamina|studia|letargo|zafferano\?|perla\?|quarto stato|gattopardo|pugni e i fagioli|Bolt|resti|a neve|caponata|minuti impiega|«scacco»|cambia colore|più grande del mondo/;
export const secca = x => !NOSECCHE.test(x.q) && nudo(breve(x.g)).length <= 13;

export function nuova(r, gente, B) { const vivi = r.shuffle(['tu', ...gente]); return { v: VER, fase: 'inizio', vivi, fuori: [], err: {}, soldi: Object.fromEntries(vivi.map(x => [x, EREDITA])), np: -1, tipi: [...ORDINE], cor: B, turno: 0, giro: 0 }; }
const prende = (s, k) => { const c = s.cor[k], i = c.shift(); c.push(i); return i; };
// ---- le quattro prove
export function prova(s, da) { s.np++; s.tipo = s.tipi[s.np]; s.err = Object.fromEntries(s.vivi.map(x => [x, 0])); s.turno = (da || 0) % s.vivi.length; s.n = 0; s.tab = null; }
const quattro = (s, D) => { const T = []; let giri = 0; while (T.length < 4 && giri++ < 60) { const k = prende(s, 'date'), a = D.date[k].a; if (T.every(x => Math.abs(x.a - a) >= 3)) T.push({ k, a }); } return T.sort((a, b) => a.a - b.a); };
export function domanda(s, r, D) {
  const t = s.tipo, o = { tipo: t, i: null, spenti: [] };
  if (t === 'correggi') { const k = prende(s, t), x = D.correggi[k]; Object.assign(o, { k, scrive: 1, prima: x.prima, sb: x.sb, dopo: x.dopo, g: x.g, p: breve(x.g), alt: x.alt }); }
  if (t === 'indizi') { const k = prende(s, t), x = D.indizi[k]; Object.assign(o, { k, scrive: 1, q: x.q, g: x.g, p: breve(x.g), alt: x.alt }); }
  if (t === 'date') { if (!s.tab || s.tab.every(x => x.via)) s.tab = quattro(s, D); const x = r.pick(s.tab.filter(x => !x.via)); x.via = 1; Object.assign(o, { k: x.k, f: D.date[x.k].f, op: s.tab.map(y => String(y.a)), g: s.tab.indexOf(x) }); }
  if (t === 'scintilla') {
    if (!s.tab || s.tab.via.filter(x => !x).length < 2) { const k = prende(s, t), x = D.scintille[k], op = r.shuffle([x.no, ...x.si]); s.tab = { k, q: x.q, op, no: op.indexOf(x.no), via: op.map(() => false) }; }
    const T = s.tab; Object.assign(o, { k: T.k, q: T.q, op: T.op, via: [...T.via], no: T.no });
  }
  s.q = o;
}
export const vaBene = (q, i) => q.tipo === 'scintilla' ? i !== q.no : i === q.g;
export function risponde(s, i) { const q = s.q, ok = vaBene(q, i), chi = s.vivi[s.turno]; q.i = i; q.ok = ok; if (!ok) { s.err[chi] += q.tipo === 'scintilla' ? 2 : 1; if (q.tipo === 'date') q.spenti.push(i); } if (q.tipo === 'scintilla') s.tab.via[i] = true; return ok; }
export function scritta(s, testo) { const q = s.q, ok = esatta(q, testo); q.i = 0; q.ok = ok; q.t = testo; if (!ok) s.err[s.vivi[s.turno]]++; return ok; }
// null: si continua. La domanda sbagliata sugli anni passa a chi viene dopo, le altre no
export function dopoProva(s) { const chi = s.vivi[s.turno]; s.n++; if (s.err[chi] >= 2) return chi; s.turno = (s.turno + 1) % s.vivi.length; s.passa = s.tipo === 'date' && !s.q.ok; return null; }
// che cosa risponde un concorrente: con la sua bravura azzecca, altrimenti va a caso fra quello che resta
export function sceltaBot(s, r, id, lv, mat) {
  const q = s.q, L = q.op.map((_, i) => i).filter(i => !q.via?.[i] && !q.spenti?.includes(i)), sa = r() < bravura(id, mat || TIPI[q.tipo]?.mat || q.m, lv);
  if (q.tipo === 'scintilla') return r.pick(sa ? L.filter(i => i !== q.no) : L);
  return sa || L.length < 2 ? q.g : r.pick(L.filter(i => i !== q.g));
}
export const diceBot = (s, r, id, lv, mat) => r() < bravura(id, mat || TIPI[s.q.tipo]?.mat, lv) - .04 ? s.q.g : r.pick(s.q.alt);
// ---- il duello: due orologi, corre quello di chi ha la mano
export function duello(s, a, b, r, D, T, piu) { s.du = { a, b, t: { [a]: T, [b]: T }, max: T, mano: a, fatte: { [a]: 0, [b]: 0 }, ...piu }; parola(s, r, D); }
export function parola(s, r, D) { const k = prende(s, 'duelli'), p = D.duelli[k].p; s.du.k = k; s.du.p = p; s.du.vis = [0]; s.du.ord = r.shuffle([...p].map((_, i) => i).slice(1)); s.du.prox = OGNI; s.scr = nudo(p)[0]; }
export function scopre(s) { const d = s.du; if (d.ord.length > 1) d.vis.push(d.ord.shift()); d.prox = OGNI; }
export const altro = d => d.mano === d.a ? d.b : d.a;
export const tempoBot = (r, id, lv) => 3 + (1 - bravura(id, 'lingua', lv)) * r() * 23;
export function esce(s, id) { s.vivi = s.vivi.filter(x => x !== id); s.fuori.unshift(id); }
// ---- il terzetto: sei caselle con l'argomento in vista e il valore coperto; due sono «pigliatutto»
export function terzetto(s, r, D) { const M = [...new Set(D.domande.slice(0, D.domande.base).map(x => x.m))], V = r.shuffle([20000, 30000, 30000, 50000, 0, 0]); s.cas = V.map(v => ({ m: r.pick(M), v })); s.vivi.sort((a, b) => s.soldi[a] - s.soldi[b]); s.turno = 0; s.filo = Object.fromEntries(s.vivi.map(x => [x, 0])); }
const daMateria = (s, D, m) => { const c = s.cor.domande, j = Math.max(0, c.findIndex(i => D.domande[i].m === m)), i = c.splice(j, 1)[0]; c.push(i); return i; };
export function apri(s, r, D, n) { const c = s.cas[n], k = daMateria(s, D, c.m), x = D.domande[k], op = r.shuffle([x.g, ...x.alt]); c.presa = 1; s.q = { tipo: 'materia', n, k, m: x.m, v: c.v, q: x.q, op, g: op.indexOf(x.g), i: null, spenti: [], chi: s.vivi[s.turno], giri: 0 }; }
// torna 'si', 'passa' (tocca a un altro sulla stessa domanda) o 'chiusa' (pigliatutto senza risposta giusta)
export function rispondeT(s, i, r) {
  const q = s.q, chi = s.vivi[s.turno]; q.i = i; q.ok = i === q.g; q.giri++;
  if (q.ok) { if (q.giri === 1) s.filo[chi]++; q.preso = q.v; if (!q.v && q.con) { const da = chi === q.chi ? q.con : q.chi; q.preso = chi === q.chi ? s.soldi[da] : Math.round(s.soldi[da] / 2); s.soldi[da] -= q.preso; } s.soldi[chi] += q.preso; return 'si'; }
  q.spenti.push(i ?? r.pick(q.op.map((_, j) => j).filter(j => j !== q.g && !q.spenti.includes(j)))); if (chi === 'tu') q.mio = 1;
  if (!q.v) { if (q.con && chi === q.chi) { s.turno = s.vivi.indexOf(q.con); return 'passa'; } s.turno = q.con ? s.vivi.findIndex(x => x !== q.con && x !== q.chi) : (s.turno + 1) % 3; return 'chiusa'; }
  s.turno = (s.turno + 1) % 3; return 'passa';
}
export const bersagli = s => s.vivi.filter(x => x !== s.vivi[s.turno] && s.soldi[x] > 0);
export const finitoT = s => s.cas.every(c => c.presa);
export const filotto = s => s.vivi.find(x => s.filo[x] === s.cas.length);
export const ultimi = s => { const m = Math.min(...s.vivi.map(x => s.soldi[x])); return s.vivi.filter(x => s.soldi[x] === m); };
export const botCasella = (s, r, id, lv) => { let me = null; s.cas.forEach((c, n) => { if (c.presa) return; const x = bravura(id, c.m, lv) + r() * .2; if (!me || x > me.x) me = { n, x }; }); return me.n; };
// ---- cento secondi: domande secche. Chi sbaglia rischia di farsi strappare la mano
export function raffica(s, r, D) { s.vivi.sort((a, b) => s.soldi[b] - s.soldi[a]); s.mano = 0; s.oro = RAFFICA; s.ultima = 0; s.jolly = s.soldi[s.vivi[0]] > s.soldi[s.vivi[1]] ? s.vivi[0] : null; s.monte = s.soldi[s.vivi[0]] + s.soldi[s.vivi[1]]; chiedeR(s, r, D); }
export function chiedeR(s, r, D) { let k; do k = prende(s, 'domande'); while (!secca(D.domande[k])); const x = D.domande[k]; s.turno = s.mano; s.q = { tipo: 'secca', k, m: x.m, q: x.q, g: x.g, p: breve(x.g), alt: x.alt, scrive: 1, i: null }; s.scr = ''; }
// 'si': tiene (o strappa) la mano; 'gira': la stessa domanda va all'altro; 'due': hanno sbagliato in due, la mano resta dov'era
export function rispondeR(s, testo) { const q = s.q; q.t = testo; q.ok = esatta(q, testo); if (q.ok) { q.strappa = s.turno !== s.mano; s.mano = s.turno; return 'si'; } if (s.turno === s.mano) { s.turno = 1 - s.mano; return 'gira'; } return 'due'; }
// ---- il finale: per ogni indizio un intruso che non leghi con la parola
export function finale(s, r, D) {
  const k = prende(s, 'finali'), F = D.finali[k], p = nudo(F.p), I = F.i.map(x => x[0]), usati = new Set(I.map(nudo));
  const no = x => { const n = nudo(x); if (n === p || usati.has(n) || n.length < 3) return true; for (const f of D.finali) { const a = nudo(f.p); if (a === p && f.i.some(y => nudo(y[0]) === n)) return true; if (a === n && f.i.some(y => nudo(y[0]) === p || nudo(y[1]).includes(p))) return true; if (f.i.some(y => nudo(y[0]) === n && nudo(y[1]).includes(p))) return true; } return false; };
  const cop = I.map(x => { let y, n = 0; do { const f = r.pick(D.finali); y = r.pick(f.i)[0]; } while (no(y) && n++ < 400); usati.add(nudo(y)); return r() < .5 ? [x, y] : [y, x]; });
  s.fin = { k, p: F.p, i: F.i, cop, n: 0, sc: [], monte0: s.monte }; s.scr = '';
}
export function coppia(s, j) { const f = s.fin, ok = f.cop[f.n][j] === f.i[f.n][0]; f.sc.push(j); if (!ok) s.monte = Math.max(100, Math.round(s.monte / 2)); f.n++; return ok; }
