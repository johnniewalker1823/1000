// Regole della scalata, senza disegno: si provano a migliaia con node (prova.mjs).
// Fonte del meccanismo: voce «Chi vuol essere milionario?» di Wikipedia in italiano, letta il 27 dicembre 2026 (sezioni Regolamento, Aiuti, Edizioni).
//  · quindici domande a quattro risposte, sempre più difficili; al primo errore si torna all'ultima soglia sicura; prima di rispondere ci si può fermare con quanto si ha
//  · edizioni 2000-2010: soglie fisse alla quinta e alla decima; edizioni 2018-2020: la quinta è fissa, la seconda la sceglie chi gioca fra la sesta e la quattordicesima;
//    «formula rischio» 2010-2011: una soglia sola, scelta fra la prima e la quattordicesima, e tre aiuti
//  · aiuti, uno per partita ciascuno: metà delle risposte (due sbagliate tolte), pubblico in sala, telefonata di trenta secondi, cambio della domanda (stessa difficoltà, altro argomento)
//  · prova di velocità: quattro cose da mettere in ordine, sale chi fa giusto nel minor tempo
// Cifre, nomi, domande e percentuali sono nostri.
export const VER = 1, PREMI = [0, 300, 600, 1000, 1500, 2500, 4000, 7000, 12000, 18000, 25000, 40000, 80000, 160000, 350000, 1000000];
export const MATERIE = { storia: 'Storia', geografia: 'Geografia', scienza: 'Scienza', natura: 'Natura', lingua: 'Lingua italiana', modi: 'Modi di dire', letteratura: 'Letteratura', arte: 'Arte', musica: 'Musica', cinema: 'Cinema e tv', sport: 'Sport', cucina: 'Cucina', mito: 'Mitologia', tecnologia: 'Tecnologia', vita: 'Vita quotidiana' };
export const LIVELLI = [
  { gradi: [1, 1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12], fisse: [5, 10], sceglie: null, aiuti: ['meta', 'pubblico', 'telefono', 'cambio'] },
  { gradi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], fisse: [5], sceglie: { a: 5, da: 6, fino: 14 }, aiuti: ['meta', 'pubblico', 'telefono', 'cambio'] },
  { gradi: [2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 13, 14, 15, 15], fisse: [], sceglie: { a: 0, da: 1, fino: 14 }, aiuti: ['meta', 'pubblico', 'telefono'] },
];
// quanti adulti su cento, a occhio, sanno rispondere a una domanda di quel grado (il metodo è nel file delle domande)
export const SANNO = [0, .97, .95, .92, .87, .81, .74, .67, .6, .53, .46, .4, .35, .31, .28, .25];
export const TEMPO = p => p < 5 ? 30 : p < 10 ? 45 : 60;
export const ATTESA = [.6, .6, .7, .8, 1.1, 1.2, 1.4, 1.7, 2, 2.6, 2.6, 3, 3.5, 4, 5];
// chi risponde al telefono: per ogni materia quanto ne sa in più o in meno rispetto a una persona qualunque; sicuro = quanto tende a mostrarsi più certo di quello che è
export const AMICI = {
  adele: { forte: ['arte', 'storia', 'mito'], debole: ['sport', 'tecnologia'], sicuro: 0, dire: 'Se è sicura, di solito ha ragione.' },
  yuri: { forte: ['scienza', 'tecnologia', 'cinema'], debole: ['cucina', 'modi'], sicuro: .25, dire: 'Ne sa tante, ma si butta.' },
  irma: { forte: ['lingua', 'letteratura', 'modi'], debole: ['sport', 'natura'], sicuro: -.15, dire: 'Prudente: dubita anche quando sa.' },
  luca: { forte: ['natura', 'sport', 'geografia'], debole: ['arte', 'letteratura'], sicuro: .1, dire: 'Conosce il mondo più dei libri.' },
  dario: { forte: ['cucina', 'musica', 'vita'], debole: ['scienza', 'tecnologia'], sicuro: 0, dire: 'Parla piano, ma ragiona bene.' },
};
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), gauss = r => r() + r() + r() + r() - 2;
export const soglie = s => [...LIVELLI[s.lv].fisse, ...(s.soglia ? [s.soglia] : [])].sort((a, b) => a - b);
// ultimo gradino sicuro raggiunto, e i soldi che valgono in caso di errore
export const sicuro = s => soglie(s).filter(x => x <= s.fatti).at(-1) || 0;
export const nuova = lv => ({ v: VER, lv, fatti: 0, soglia: null, usati: [], viste: [], mat: [] });
// si cerca il grado giusto fra le mai viste (gia = posti già visti in altre partite), evitando le materie delle ultime tre; poi un grado vicino; solo alla fine si ripete
export function pesca(s, D, g, r, o = {}) {
  const gia = new Set([...s.viste, ...(o.gia || [])]), no = new Set([...s.mat.slice(-3), ...(o.evita || [])]), va = (d, i) => (!o.m || d.m === o.m) && !s.viste.includes(i);
  for (const nuove of [1, 0]) for (let d = 0; d < 15; d++) {
    if (nuove && d > 1 && !o.m) break;
    for (const gg of d ? r() < .5 ? [g - d, g + d] : [g + d, g - d] : [g]) { const C = []; D.forEach((x, i) => { if (x.g === gg && va(x, i) && !(nuove && gia.has(i))) C.push(i); }); if (!C.length) continue; const L = o.m ? C : C.filter(i => !no.has(D[i].m)), k = r.pick(L.length ? L : C); s.viste.push(k); s.mat.push(D[k].m); return k; }
  }
  return null;
}
export function apri(k, D, r) { const o = r.shuffle([0, 1, 2, 3]); return { k, o, giusta: o.indexOf(0), via: [], pub: null, scelta: null }; }
export const domanda = (s, D, r, o) => { const k = pesca(s, D, LIVELLI[s.lv].gradi[s.fatti], r, o); s.q = apri(k, D, r); return s.q; };
// due sbagliate tolte a caso, come nel gioco vero: resta la giusta e una qualunque
export function meta(q, r) { q.via = r.shuffle([0, 1, 2, 3].filter(i => i !== q.giusta)).slice(0, 2); }
// il pubblico: chi sa vota giusto, gli altri si dividono, e spesso una sbagliata attira più delle altre
export function pubblico(q, g, r) {
  const L = [0, 1, 2, 3].filter(i => !q.via.includes(i)), due = L.length === 2, sa = cl((SANNO[g] - .25) / .75 + gauss(r) * .11, .02, .97), P = [0, 0, 0, 0], X = L.filter(i => i !== q.giusta), tira = r() < .3 ? q.giusta : r.pick(X), w = {};
  for (const i of L) w[i] = .55 + r() * .5; w[tira] += r() * (due ? .5 : .5 + g * .09); const t = L.reduce((a, i) => a + w[i], 0); for (const i of L) P[i] = (1 - sa) * w[i] / t; P[q.giusta] += sa;
  const R = P.map(x => Math.round(x * 100)), M = L.reduce((a, i) => R[i] > R[a] ? i : a, L[0]); R[M] += 100 - R.reduce((a, b) => a + b, 0); return q.pub = R;
}
export const saAmico = (id, m, g) => { const a = AMICI[id]; return cl((SANNO[g] - .25) / .75 + (a.forte.includes(m) ? .38 : 0) - (a.debole.includes(m) ? .16 : 0) + .05, .04, .97); };
// la telefonata: che cosa pensa davvero, che cosa dice e quanto si mostra certo (0-100). La sicurezza aiuta, ma non è una garanzia
export function telefona(q, id, m, g, r) {
  const L = [0, 1, 2, 3].filter(i => !q.via.includes(i)), p = saAmico(id, m, g), sa = r() < p, X = L.filter(i => i !== q.giusta), a = AMICI[id];
  if (sa) { const c = cl(.84 + gauss(r) * .16 + a.sicuro * .4, .45, .99); return { id, tipo: 'dice', i: q.giusta, c: Math.round(c * 20) * 5 }; }
  const d = r(); if (d < .24) return { id, tipo: 'boh', i: null, c: 0 };
  if (d < .44 && X.length > 1) return { id, tipo: 'esclude', i: r.pick(X), c: Math.round(cl(.65 + gauss(r) * .15, .4, .85) * 20) * 5 };
  const i = r.pick(L), c = r() < .16 ? .85 : cl(.44 + gauss(r) * .26 + a.sicuro * .7, .2, .9); return { id, tipo: 'dice', i, c: Math.max(L.length === 2 ? 50 : 25, Math.round(c * 20) * 5) };
}
export function risponde(s, i) { const q = s.q, ok = i === q.giusta; q.scelta = i; q.ok = ok; if (ok) s.fatti++; else s.cade = sicuro(s); return ok; }
export const vinto = s => s.fine === 'cade' ? PREMI[s.cade] : PREMI[s.fatti];
export const arrivo = s => s.fine === 'cade' ? s.cade : s.fatti;
// ---- prova di velocità: chi ordina bene nel minor tempo
export const BRAVI = [.5, .6, .72];
export function sfidanti(r, L, lv) { return Object.fromEntries(L.map(id => [id, { ok: r() < BRAVI[lv], t: +([13, 10.5, 8][lv] + gauss(r) * 3.2 + r() * 3).toFixed(2) }])); }
export const vincitore = R => Object.entries(R).filter(x => x[1].ok).sort((a, b) => a[1].t - b[1].t)[0]?.[0] || null;
// quanto sale un altro concorrente, quando la prova la vince lui
export function salita(r, lv) { let f = 0; while (f < 15 && r() < SANNO[LIVELLI[lv].gradi[f]] + .09) f++; if (f === 15) return { f, soldi: PREMI[15], come: 'arriva in cima' }; if (f && r() < .45) return { f, soldi: PREMI[f], come: 'si ferma' }; return { f, soldi: PREMI[f >= 10 ? 10 : f >= 5 ? 5 : 0], come: 'sbaglia' }; }
