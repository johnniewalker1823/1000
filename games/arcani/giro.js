// Le tappe del viaggio e le domande di ogni serata. File puro: si prova con node games/arcani/prova.mjs.
import { TUTTE, MAGGIORI, mag, num, seme, nome, SEMI } from '../../js/taro/carte.js';
import { lettura, ROVESCI } from '../../js/taro/letture.js';
import * as R from '../../js/taro/regole.js';
// i numeri ripetuti insegnati nella lezione di Waite [numero, quante carte]
export const RIP = [[8, 3], [3, 4], [1, 2], [14, 4], [9, 3], [13, 2]];
// L = chi siede al tavolo, N = chi è appena arrivato, T = tecniche che si provano, P = pagine della lezione { m, t, c: carte, r: rovesciate }
export const TAPPE = [
  { id: 'parigi', t: 'Un salotto di Parigi', a: 1781, mz: 'marsiglia', N: ['mellet'], L: ['mellet'], T: ['eta', 'mezzo'], P: [
    { m: 'mellet', h: 'La prima volta', c: ['M21', 'M20', 'M19'], t: 'Il conte de Mellet scrive il primo saggio su come si leggono i tarocchi. Per lui le ventidue carte maggiori sono un libro egizio, e si comincia dal fondo: prima il Mondo, poi il Giudizio, poi il Sole.' },
    { m: 'mellet', h: 'Tre età', c: ['M15', 'M8', 'M7'], t: 'La storia peggiora scendendo. Dal 21 al 15 è l’età dell’oro: la creazione, poi arriva Tifone. Dal 14 all’8 è l’argento: si impara a vivere. Dal 7 all’1 è il ferro: guerre, re e inganni.' },
    { m: 'mellet', h: 'I semi', c: ['b10', 'c10', 's10', 'd10'], t: 'Sulle carte comuni conta il seme. Bastoni: riuscita e denaro. Coppe: felicità. Spade: affanni e perdite. Denari: campagna, indifferenza.' },
    { m: 'mellet', h: 'Le vicine cambiano la carta', c: ['b9', 's9', 'b10'], t: 'Una carta di Spade fra due di Bastoni fa meno male. Una di Bastoni fra due di Spade porta meno fortuna. Negli altri casi la carta resta com’è.' }] },
  { id: 'etteilla', t: 'La bottega di Etteilla', a: 1791, mz: 'etteilla', N: ['etteilla'], L: ['etteilla', 'mellet'], T: ['gira', 'gira'], P: [
    { m: 'etteilla', h: 'Un mazzo tutto suo', c: ['M5', 'M19', 'b14'], t: 'Etteilla rimescola l’ordine e ridisegna le figure. La carta numero 1 è chi domanda, se è un uomo; la 8 se è una donna. E sulla carta c’è scritta la parola che porta.' },
    { m: 'etteilla', h: 'Dritta e rovesciata', c: ['d2', 'd2'], r: [0, 1], t: 'È lui a dare a ogni carta due parole. Il Due di Denari dritto è «imbarazzo», rovesciato è «lettera». Il rovescio non è sempre il contrario: spesso è un’altra cosa.' },
    { m: 'etteilla', h: 'Le parole fanno frasi', c: ['c12', 'd2', 'c2'], r: [0, 1, 0], t: 'Le carte si leggono di fila, come parole: «arrivo», «lettera», «amore». Girarne una, o spostarla, cambia la frase.' }] },
  { id: 'levi', t: 'Lo studio di Lévi', a: 1856, mz: 'marsiglia', N: ['levi', 'christian'], L: ['levi', 'christian', 'etteilla', 'mellet'], T: ['quale', 'quale'], P: [
    { m: 'levi', h: 'Princìpi, non previsioni', c: ['M1', 'M3', 'M8'], t: 'Per Lévi i ventidue maggiori sono le ventidue lettere dell’alfabeto ebraico. Ogni carta è un principio: 1 è Dio e l’unità, 3 la pienezza della natura, 8 l’equilibrio fra ciò che attira e ciò che respinge.' },
    { m: 'levi', h: 'Come riconoscerlo', c: ['M15', 'M18', 'M4'], t: 'Quando si parla di santuari, elementi, microcosmo, pietra cubica, è quasi sempre lui. Non dice mai «ti capiterà».' },
    { m: 'christian', h: 'La prova del tempio', c: ['M1', 'M6', 'M11'], t: 'Christian racconta gli stessi ventidue come un’iniziazione. Il centro è la volontà: ogni carta è una prova, e porta un consiglio. Il Bagatto è la Volontà, gli Amanti la Prova, la Forza rimane la Forza.' },
    { m: 'christian', h: 'Come riconoscerlo', c: ['M0', 'M16', 'M21'], t: 'Comincia con una parola secca, poi una massima rivolta a chi ascolta: «gli ostacoli sono fantasmi». Il Matto è il cieco che cammina verso il coccodrillo.' }] },
  { id: 'papus', t: 'Il dottor Papus', a: 1889, mz: 'marsiglia', N: ['papus'], L: ['papus', 'christian', 'levi', 'etteilla'], T: ['comp', 'comp', 'croce4', 'comp'], P: [
    { m: 'papus', h: 'Niente a memoria', c: ['b1', 'c1', 's1', 'd1'], t: 'Papus vuole una regola. Il seme dice di che cosa si parla: Bastoni l’impresa, Coppe l’amore, Spade l’odio, Denari il denaro. L’Asso dice: comincia.' },
    { m: 'papus', h: 'I numeri camminano', c: ['c2', 'c3', 'c4', 'c5', 'c6'], t: '1 comincia, 2 un primo intoppo, 3 prende corpo. 4 ostacoli seri, 5 gli ostacoli sono vinti, 6 vincono gli ostacoli.' },
    { m: 'papus', h: 'La terza terna', c: ['d7', 'd8', 'd9', 'd10'], t: '7 riesce di sicuro, 8 riesce in parte, 9 dura. 10 è incerto: lo dirà la carta che segue. Attenzione alle Spade: se l’odio riesce, per te è una cattiva notizia.' },
    { m: 'papus', h: 'La stesa rapida', c: ['c3', 'c5', 'c4', 'c7'], t: 'Si prende solo il seme della domanda e si posano quattro carte in croce: a sinistra l’inizio, in alto il punto più alto, a destra gli ostacoli, in basso la fine. In mezzo, tre maggiori: passato, presente, futuro.' }] },
  { id: 'londra', t: 'La Golden Dawn', a: 1888, mz: 'marsiglia', N: ['mathers'], L: ['mathers', 'papus', 'etteilla', 'levi'], T: ['dign', 'conta', 'prev', 'dign'], P: [
    { m: 'mathers', h: 'Ogni carta ha un titolo', c: ['b2', 'c2', 's10'], t: 'Nelle dispense dell’ordine ogni minore è un Signore: del Dominio, dell’Amore, della Rovina. Il titolo viene da un pianeta in un segno: Marte in Ariete, Venere in Cancro, il Sole in Gemelli.' },
    { m: 'mathers', h: 'Quattro elementi', c: ['b1', 'c1', 's1', 'd1'], t: 'Bastoni sono fuoco, Coppe acqua, Spade aria, Denari terra. Fuoco e acqua sono nemici. Aria e terra sono nemici. Gli altri vanno d’accordo.' },
    { m: 'mathers', h: 'Niente carte rovesciate', c: ['c3', 'b5', 'c8'], t: 'La carta si pesa con le vicine. Stesso seme ai lati: più forte, nel bene e nel male. Nemiche ai lati: più debole. Se le due vicine sono nemiche fra loro, si annullano e la carta resta da sola.' },
    { m: 'mathers', h: 'Si conta', c: ['b4', 'c7', 'd12', 's1'], t: 'La storia si trova contando, compresa la carta da cui si parte. I numeri contano il loro valore, l’Asso 11, il Fante 7, le altre figure 4. Dove arrivi, lì continua il racconto.' }] },
  { id: 'waite', t: 'Waite e la pittrice', a: 1910, mz: 'waite', N: ['waite'], L: ['waite', 'mathers', 'papus', 'etteilla', 'christian'], T: ['celt', 'rip', 'celt', 'rip'], P: [
    { m: 'waite', h: 'Anche i minori sono scene', c: ['c5', 's9', 'd5'], t: 'Pamela Colman Smith disegna una scena per ogni carta. Tre coppe a terra e due in piedi: si è perso qualcosa, non tutto. Con Waite spesso basta guardare.' },
    { m: 'waite', h: 'Parole di seconda mano', c: ['d2', 's5'], t: 'Molte parole di Waite sono quelle di Etteilla. Quando i due dicono la stessa cosa, qui non ti si chiede mai di chi è. E lui stesso avverte che gran parte della cartomanzia è «impertinenza».' },
    { m: 'waite', h: 'La croce celtica', c: ['M9', 's3', 'M19'], t: 'Dieci carte. Una copre la domanda, una la incrocia. Sopra il meglio possibile, sotto la base, dietro il passato, davanti ciò che arriva. Poi una colonna: sé stesso, la casa, speranze e timori, l’esito.' },
    { m: 'waite', h: 'Numeri che ritornano', c: ['b8', 'c8', 'd8'], t: 'Se nella stesa un numero si ripete, dice qualcosa in più. Tre Otto: un matrimonio. Quattro Tre: progresso. Due Assi: un inganno. Quattro Re: grande onore. Tre Nove: un successo. Due Regine: amicizie sincere.' }] },
  { id: 'dentro', t: 'Le carte come specchio', a: 1922, mz: 'waite', N: ['uspenskij', 'case'], L: ['case', 'uspenskij', 'waite', 'levi', 'christian'], T: ['copU', 'copC', 'copU', 'copC'], P: [
    { m: 'uspenskij', h: 'Due carte, una cosa sola', c: ['M10', 'M13'], t: 'Per Uspenskij ogni carta ha una compagna che la completa. Il Bagatto va col Matto. Per le altre, la somma fa 23: la Ruota (10) e la Morte (13), la Papessa (2) e il Mondo (21).' },
    { m: 'uspenskij', h: 'Come riconoscerlo', c: ['M0', 'M14', 'M7'], t: 'Parla di come vediamo il mondo: ciò che appare e ciò che è. Il Matto è l’uomo comune, la Temperanza è il Tempo, il Carro è chi si illude da solo.' },
    { m: 'case', h: 'Un ritratto di chi guarda', c: ['M1', 'M2', 'M3', 'M4'], t: 'Per Case ogni maggiore è una parte di te: il Bagatto l’attenzione, la Papessa la memoria, l’Imperatrice l’immaginazione, l’Imperatore la ragione. Si guarda la carta per esercitare quella parte.' },
    { m: 'case', h: 'Due a due', c: ['M0', 'M1', 'M2', 'M3'], t: 'Anche lui accoppia le carte, ma in fila: 0 con 1, 2 con 3, 4 con 5. L’una fa da contrasto all’altra. Nei suoi numeri la Forza è 8 e la Giustizia 11.' }] },
  { id: 'circolo', t: 'Il circolo al completo', a: 0, mz: 'waite', N: [], L: ['waite', 'etteilla', 'papus', 'mathers', 'mellet', 'levi', 'christian', 'uspenskij', 'case'], T: ['mezzo', 'gira', 'comp', 'dign', 'conta', 'celt', 'rip', 'copU', 'croce4', 'copC', 'prev', 'eta'], P: [] },
];
export const tappa = id => TAPPE.find(t => t.id === id);
const mescola = (r, a) => r.shuffle([...a]);
const di = (r, m, c) => ROVESCI.includes(m) && r() < .35 && lettura(m, c, true) ? 1 : 0;
// chi, fra quelli seduti, ha letto questa carta in modo riconoscibile (nessuna parola in comune con gli altri)
export const distinti = (c, L, r0 = 0) => L.filter(m => { const a = lettura(m, c, r0 && ROVESCI.includes(m)); return a && L.every(q => { if (q === m) return true; const b = lettura(q, c, r0 && ROVESCI.includes(q)); return !b || !R.simili(testo(a), testo(b)); }); });
export const testo = x => (x.ti ? x.ti + '. ' : '') + x.t;
const chiave = (m, c, r) => `${c}${r ? 'r' : ''}:${m}`;
// una serata: { L seduti, Q domande }. S = quaderno { v: { 'M3:waite': 1 }, e: ['M3:waite', …] } con ciò che si è già sentito e ciò che si è sbagliato; dur 0…3
export function serata(r, id, S = { v: {}, e: [] }, dur = 1) {
  const T = tappa(id); let L = T.L; if (id === 'circolo') { const X = mescola(r, L.filter(m => !['waite', 'etteilla', 'papus', 'mathers'].includes(m))); L = mescola(r, [...mescola(r, ['waite', 'etteilla', 'papus', 'mathers']).slice(0, dur > 1 ? 3 : 2), ...X.slice(0, 2)]); }
  // prima le carte sbagliate, poi quelle mai viste, infine le altre
  const parlano = c => L.filter(m => lettura(m, c)).length, seen = c => L.filter(m => S.v[chiave(m, c, 0)] || S.v[chiave(m, c, 1)]).length;
  const minimo = L.length > 1 ? 2 : 1, buone = TUTTE.filter(c => parlano(c) >= minimo && (L.length < 2 || distinti(c, L).length > 0) && (!T.N.length || T.N.some(m => lettura(m, c))));
  const err = mescola(r, [...new Set(S.e.map(x => x.split(':')[0].replace('r', '')))]).filter(c => buone.includes(c)).slice(0, 1);
  const peso = new Map(buone.map(c => [c, (seen(c) ? 2 : 0) + r() + (mag(c) ? 0 : .35)])), ord = buone.filter(c => !err.includes(c)).sort((a, b) => peso.get(a) - peso.get(b));
  const C = [...err, ...ord].slice(0, 4), Q = [], tec = mescola(r, T.T), ques = c => domande(r, c, L, T.N, C, dur, S);
  let j = 0; C.forEach((c, i) => {
    const rv = L.some(m => ROVESCI.includes(m)) && r() < .3 && L.length > 1 && distinti(c, L, 1).length ? 1 : 0; Q.push({ k: 'ascolta', c, r: rv });
    const D = ques([c, rv]); Q.push(D[0]); if (i) { const p = Q.filter(q => q.k === 'ascolta')[r.int(0, i - 1)], E = domande(r, [p.c, p.r], L, T.N, C, dur, S); Q.push(E[Math.min(1, E.length - 1)]); }
    const t = tec[j++ % tec.length]; if (i < 3) Q.push(tecnica(r, t, T, L));
  });
  return { L, Q: Q.filter(Boolean) };
}
function domande(r, [c, rv], L, N, C, dur) {
  const O = [], vr = m => rv && ROVESCI.includes(m) ? 1 : 0, l = (m, x = c) => lettura(m, x, vr(m)), P = L.filter(m => l(m)), D = distinti(c, L, rv), pref = D.filter(m => N.includes(m)), cap = pref.length && r() < .6 ? pref : D;
  if (P.length > 1 && D.length) { const m = r.pick(cap); O.push({ k: 'chi', c, r: rv, m, t: l(m).t, ti: l(m).ti }); }
  if (P.length > 2 && D.length) { const m = r.pick(D), A = mescola(r, P.filter(q => q !== m && !R.simili(testo(l(q)), testo(l(m))))).slice(0, dur > 1 ? 3 : 2); if (A.length > 1) O.push({ k: 'veci', c, r: rv, m, o: mescola(r, [m, ...A]) }); }
  const X = P.filter(m => l(m).v), pi = X.filter(m => l(m).v > 0), me = X.filter(m => l(m).v < 0); if (pi.length && me.length) { const v = r() < .5 ? 1 : -1, a = r.pick(v > 0 ? pi : me), b = r.pick(v > 0 ? me : pi); O.push({ k: 'contra', c, r: rv, v, m: a, o: mescola(r, [a, b]) }); }
  // la stessa voce, altre carte: riconoscere la sua lettura fra tre sue
  const m = r.pick(N.filter(q => l(q)).length ? N.filter(q => l(q)) : P), y = l(m), alt = []; for (const x of mescola(r, TUTTE)) { if (alt.length === (dur > 1 ? 3 : 2)) break; const z = x !== c && mag(x) === mag(c) && l(m, x); if (z && !R.simili(testo(z), testo(y)) && alt.every(q => !R.simili(testo(z), testo(l(m, q))))) alt.push(x); }
  if (alt.length > 1) O.push({ k: 'cosa', c, r: rv, m, o: mescola(r, [c, ...alt]) });
  return mescola(r, O);
}
const minore = (r, s, a = 1, b = 10) => (s || r.pick(['b', 'c', 's', 'd'])) + r.int(a, b);
const nuove = (r, n, f) => { const L = []; for (let i = 0; L.length < n && i < 400; i++) { const c = f(L.length); if (!L.includes(c)) L.push(c); } return L; };
// le prove di tecnica: ognuna con la regola scritta nella domanda o vista nella lezione
export function tecnica(r, t, T, L) {
  const S = ['b', 'c', 's', 'd'];
  if (t === 'eta') { const g = r.pick(['oro', 'argento', 'ferro']), C = nuove(r, 1, () => 'M' + r.int(1, 21)); return { k: 'eta', m: 'mellet', C, g: R.eta(C[0]) }; }
  if (t === 'mezzo') { const w = r.pick(['meno', 'magra', 'com']), sem = w === 'meno' ? ['b', 's', 'b'] : w === 'magra' ? ['s', 'b', 's'] : r.pick([['c', 's', 'd'], ['b', 'c', 'b'], ['s', 'c', 's'], ['b', 's', 'c'], ['c', 'b', 's'], ['d', 'b', 'd']]); const C = nuove(r, 3, i => sem[i] + r.int(7, 10)); return { k: 'mezzo', m: 'mellet', C, g: R.mezzoM(...C) }; }
  if (t === 'gira') { let C; for (let i = 0; i < 60; i++) { C = nuove(r, 3, () => r() < .3 ? 'M' + r.int(0, 21) : minore(r, '', 1, 14)); if (C.every(c => !R.simili(lettura('etteilla', c).t, lettura('etteilla', c, 1).t))) break; } let g = C.map(() => r.int(0, 1)); if (!g.some(Boolean)) g[r.int(0, 2)] = 1; return { k: 'gira', m: 'etteilla', C, g }; }
  if (t === 'quale') { const m = r.pick(['levi', 'christian']), C = []; for (const c of mescola(r, MAGGIORI)) if (C.length < 3 && C.every(q => !R.simili(testo(lettura(m, c)), testo(lettura(m, q))))) C.push(c); return { k: 'quale', m, C, g: r.int(0, 2) }; }
  if (t === 'comp') { const c = minore(r, '', 1, 10); return { k: 'comp', m: 'papus', C: [c] }; }
  if (t === 'croce4') { const s = r.pick(S); return { k: 'croce4', m: 'papus', s, C: nuove(r, 4, () => s + r.int(1, 10)), M: nuove(r, 3, () => 'M' + r.int(0, 21)), g: r.int(0, 6) }; }
  if (t === 'dign') { const w = r.pick(['forte', 'debole', 'sola']); for (;;) { const s = r.pick(S), n = { b: 'c', c: 'b', s: 'd', d: 's' }[s], z = r.pick(S.filter(x => x !== s && x !== n)), q = w === 'forte' ? [s, s, s] : w === 'debole' ? [n, s, n] : r.pick([[s, s, n], [z, s, { b: 'c', c: 'b', s: 'd', d: 's' }[z]], [n, s, s]]), C = nuove(r, 3, i => q[i] + r.int(2, 10)); if (R.dignita(...C) === w) return { k: 'dign', m: 'mathers', C, g: w }; } }
  if (t === 'conta') { for (;;) { const C = nuove(r, 7, () => minore(r, '', 1, 14)), da = r.int(0, 6), g = R.arrivo(C, da); if (g !== da) return { k: 'conta', m: 'mathers', C, da, g }; } }
  if (t === 'prev') { for (;;) { const s = r.pick(S), C = mescola(r, nuove(r, 8, i => i < 4 ? s + r.int(2, 14) : i < 6 ? 'M' + r.int(0, 21) : minore(r, r.pick(S.filter(x => x !== s)), 2, 14))); if (R.prevale(C) === s) return { k: 'prev', m: 'mathers', C, g: s }; } }
  if (t === 'celt') { const D = r.shuffle([...TUTTE]).slice(0, 10); return { k: 'celt', m: 'waite', C: D, g: r.int(0, 9) }; }
  if (t === 'rip') { const [n, q] = r.pick(RIP), V = R.RIPETE[n][4 - q], X = mescola(r, RIP.map(([a, b]) => R.RIPETE[a][4 - b]).filter(v => v !== V)).slice(0, 2); return { k: 'rip', m: 'waite', C: mescola(r, S).slice(0, q).map(s => s + n), g: V, o: mescola(r, [V, ...X]) }; }
  if (t === 'copU' || t === 'copC') { const f = t === 'copU' ? R.coppiaU : R.coppiaC, c = 'M' + r.int(0, 21), g = f(c), altra = (t === 'copU' ? R.coppiaC : R.coppiaU)(c), X = [g]; if (altra !== c) X.push(altra); for (const x of mescola(r, MAGGIORI)) if (X.length < 4 && x !== c && !X.includes(x)) X.push(x); return { k: 'cop', m: t === 'copU' ? 'uspenskij' : 'case', C: [c], g, o: mescola(r, [...new Set(X)]) }; }
  throw Error('tecnica ' + t);
}
export const LETTURE = q => q.o; export { chiave, SEMI, seme, nome, num };
