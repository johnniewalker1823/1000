// Le prove, generate a parte dal disegno. Ogni domanda viene controllata dall'orecchio calcolato: niente manopole mute, niente scatti che non si sentono, niente seconda risposta giusta.
import { P, IDS, ZERO, frase, spenta, scritto, valori } from './suono.js';
import { analisi, distanza } from './modello.js';
import { RICETTE } from './ricette.js';
export { P, IDS, ZERO, frase, scritto, spenta };
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), lin = (l, a, b) => a + (b - a) * cl((l - 1) / 59, 0, 1);
export const pieno = p => ({ ...ZERO, ...p });
// ---- tipi di suono da cui nascono le prove: f = frasi, p = scatti di partenza (una lista = a caso), k = manopole che lì contano davvero
export const TIPI = {
  basso: { f: ['basso', 'basso', 'bassa'], p: { onda: [2, 3, 2], taglio: [5, 6, 7, 8], s: [1, 2, 3], d: [2, 3], r: 1, sub: [0, 1, 2, 3], ris: [0, 1, 2], fq: [2, 4, 5], fd: [1, 2] }, k: ['taglio', 'onda', 'd', 's', 'larg', 'ris', 'sub', 'fq', 'fd', 'r', 'rum', 'vol2', 'scord', 'fa', 'onda2', 'int2', 'tipo', 'a'] },
  acido: { f: ['basso', 'legata'], p: { onda: [2, 3], taglio: [3, 4, 5], ris: [2, 3, 4], fq: [4, 5, 6], fd: [1, 2], s: [2, 3], d: 2, r: 1, port: [0, 0, 1] }, k: ['taglio', 'ris', 'fq', 'fd', 'onda', 'larg', 'port', 'd', 's', 'eco', 'ecot', 'sub', 'fa', 'r'] },
  voce: { f: ['melodia', 'legata', 'lunga'], p: { onda: [1, 2, 3], larg: [0, 1, 2], taglio: [6, 7, 8, 9, 10], a: [0, 1, 2], s: [3, 4], d: 3, r: [1, 2], lfop: [0, 0, 1, 2], lfov: 5, eco: [0, 0, 2] }, k: ['onda', 'taglio', 'a', 'r', 'larg', 'lfop', 'lfov', 'lfod', 'port', 'vol2', 'int2', 'scord', 'onda2', 'rum', 'eco', 'ecot', 'riv', 'ris', 'sub', 'tipo', 'fq', 'fa', 'fd'] },
  tappeto: { f: ['tappeto', 'accordo', 'lunga'], p: { onda: [2, 3], larg: [0, 1, 3], vol2: [0, 3, 4], int2: [1, 1, 6], scord: [0, 2, 3], taglio: [5, 6, 7, 8, 9], a: [2, 3, 4, 5], r: [2, 3, 4], s: 4, riv: [0, 0, 1, 2] }, k: ['a', 'taglio', 'r', 'onda', 'scord', 'vol2', 'larg', 'ris', 'lfop', 'lfov', 'lfod', 'riv', 'int2', 'onda2', 'fq', 'fa', 'fd', 'rum', 'sub', 'tipo'] },
  organo: { f: ['accordo', 'melodia', 'tappeto'], p: { onda: [0, 1, 3], onda2: [0, 1], vol2: [2, 3, 4], int2: [6, 7, 8], a: 0, r: 0, taglio: [8, 10, 13], s: 4 }, k: ['onda', 'int2', 'vol2', 'onda2', 'taglio', 'sub', 'lfop', 'lfov', 'lfod', 'r', 'a', 'riv', 'larg', 'tipo'] },
  pizzico: { f: ['pizzico', 'accordo', 'melodia'], p: { onda: [1, 2, 3], taglio: [5, 6, 7, 8, 9], s: [0, 1], d: [2, 3, 4], r: [1, 2, 3], fq: [2, 3, 4], fd: [1, 2], eco: [0, 0, 2, 3] }, k: ['d', 'taglio', 'onda', 's', 'a', 'r', 'fq', 'fd', 'ris', 'eco', 'ecot', 'riv', 'larg', 'vol2', 'int2', 'scord', 'onda2', 'rum', 'tipo'] },
  ottoni: { f: ['melodia', 'accordo', 'lunga'], p: { onda: 2, taglio: [3, 4, 5], fq: [4, 5], fa: [1, 2, 3], fd: [3, 4], a: [1, 2], s: 4, r: 1, vol2: [0, 4], scord: [1, 2] }, k: ['fa', 'fq', 'taglio', 'fd', 'onda', 'a', 'ris', 'r', 'vol2', 'scord', 'int2', 'lfop', 'lfov', 'lfod', 'riv', 'rum'] },
  cassa: { f: ['cassa'], p: { onda: [0, 1], s: 0, d: [2, 3, 4], r: 1, pe: [2, 3, 4], pet: [0, 1, 2], rum: [0, 0, 1], taglio: [10, 13] }, k: ['pe', 'pet', 'd', 'onda', 'rum', 'a', 'riv', 'eco', 'ecot', 'sub', 'taglio'] },
  colpi: { f: ['colpi'], p: { onda: [0, 1, 3], s: 0, d: [1, 2, 3], r: 0, rum: [2, 3, 4], tipo: [0, 1, 2], taglio: [5, 6, 7, 8, 9], ris: [0, 1, 2], pe: [0, 1] }, k: ['d', 'taglio', 'tipo', 'rum', 'ris', 'pe', 'pet', 'a', 'riv', 'eco', 'ecot', 'fq', 'fd'] },
  campana: { f: ['rintocchi', 'pizzico', 'lunga'], p: { onda: 0, fm: [2, 3, 4], fmr: [1, 2, 3, 5, 6, 7], fmd: [1, 2, 3], s: 0, d: [3, 4, 5], r: [3, 4], riv: [0, 1, 2] }, k: ['fm', 'fmr', 'fmd', 'd', 'a', 'r', 'riv', 'vol2', 'int2', 'onda2', 'lfop', 'lfov', 'lfod', 'taglio'] },
  vento: { f: ['soffio'], p: { onda: 0, rum: [4, 5], tipo: [0, 1, 1], taglio: [4, 5, 6, 7], ris: [1, 2, 3, 4], a: [4, 5], r: [3, 4], lfop: [0, 1, 2], lfod: 2, lfov: [0, 1, 2], s: 4 }, k: ['taglio', 'ris', 'tipo', 'lfop', 'lfov', 'a', 'riv', 'rum', 'fq', 'fa', 'fd'] },
};
const NT = Object.keys(TIPI);
// quante manopole, quanto fini gli scatti, quanto deve somigliare
export function regole(l) { const n = l < 9 ? 1 : l < 18 ? 2 : l < 26 ? 3 : l < 33 ? 4 : l < 39 ? 5 : l < 44 ? 6 : l < 48 ? 7 : l < 52 ? 9 : l < 56 ? 11 : 13; return { n, scatti: l < 4 ? 3 : l < 9 ? 4 : l < 15 ? 5 : l < 24 ? 6 : l < 36 ? 8 : 14, margine: l < 4 ? 2.4 : lin(l, 2.2, 1.2), zero: l >= 40, ascolti: 5 + n + (l < 10 ? 2 : 0) }; }
// l'errore ammesso è sotto uno scatto finché le manopole sono poche; con molte manopole insieme si perdona qualche inezia
export const soglia = n => n <= 3 ? 1 : n <= 6 ? 1.15 : 1 + n * .07;
export const somiglia = d => Math.round(100 * Math.exp(-(d < .35 ? 0 : d - .35) * .055));
// scatti a distanza d'orecchio pari, camminando dal valore giusto nei due versi
export function scala(p, F, k, t, margine, massimo, cf) {
  const V = P[k].V, A = {}, an = i => A[i] ??= analisi({ ...p, [k]: i }, F), S = [t]; if (P[k].sc) { for (let i = 0; i < V.length; i++) if (i !== t && S.every(j => distanza(an(i), an(j), cf) >= margine)) S.push(i); return S.sort((a, b) => a - b); }
  for (const v of [1, -1]) { let u = t; for (let i = t + v; i >= 0 && i < V.length; i += v) if (distanza(an(i), an(u), cf) >= margine && distanza(an(i), an(t), cf) >= margine) { S.push(i); u = i; } }
  S.sort((a, b) => a - b); const i = S.indexOf(t); if (S.length <= massimo) return S; return S.slice(cl(i - (massimo >> 1), 0, S.length - massimo)).slice(0, massimo);
}
const pesca = (r, T) => { const p = pieno({}); for (const [k, v] of Object.entries(T.p)) p[k] = Array.isArray(v) ? r.pick(v) : v; return p; };
export const parente = { lfov: 'lfop', lfod: 'lfop', fd: 'fq', fa: 'fq', pet: 'pe', ecot: 'eco', fmr: 'fm', fmd: 'fm', int2: 'vol2', scord: 'vol2', onda2: 'vol2', larg: 'onda', d: 's' };
// accende ciò che serve perché la manopola k si senta
function accendi(r, p, k) { const f = parente[k]; if (k === 'larg') p.onda = 3; else if (k === 'd') p.s = Math.min(p.s, r.int(0, 1)); else if (f === 'vol2' && p.vol2 < 2) p.vol2 = r.int(3, 4); else if (f === 'lfop' && !p.lfop) p.lfop = r.int(2, 3); else if (f === 'fq' && Math.abs(p.fq - 2) < 1) { p.fq = r.int(4, 6); p.taglio = Math.min(p.taglio, 6); } else if (f === 'pe' && !p.pe) p.pe = r.int(2, 4); else if (f === 'eco' && !p.eco) p.eco = r.int(2, 3); else if (f === 'fm' && !p.fm) p.fm = r.int(2, 4); if (['fm', 'fmr', 'fmd'].includes(k)) p.onda = 0; if (k === 'ris' && p.taglio > 10) p.taglio = r.int(5, 8); if (['port'].includes(k) && !p.port) p.port = r.int(1, 3); if (k === 'eco' || k === 'ecot') p.r = Math.min(p.r, 1); }
// una prova «rifai»: visti = manopole già incontrate, obbligo = manopola che deve esserci
export function rifai(r, l, visti, obbligo) {
  const G = regole(l); for (let giro = 0; giro < 400; giro++) { if (giro === 300) G.zero = false;
    const T = TIPI[r.pick(obbligo ? NT.filter(t => TIPI[t].k.includes(obbligo)) : NT)], ok = k => (!visti || visti.has(k)) && (P[k].da <= l || k === obbligo) || k === obbligo; const C = r.shuffle(T.k.filter(ok)); const nu = Math.min(C.length, Math.max(1, G.n - Math.floor(giro / 60))); if (!nu || giro < 60 && !visti && nu < G.n) continue;
    // da zero: prima le manopole che fanno il carattere, poi le altre
    const p = pesca(r, T), K = obbligo ? [obbligo, ...C.filter(k => k !== obbligo)].slice(0, nu + (nu > 1 ? 1 : 0)) : G.n > 6 ? [...T.k.filter(ok).slice(0, 5), ...r.shuffle(T.k.filter(ok).slice(5)).sort((a, b) => (p[b] !== ZERO[b] || !!parente[b] && r() < .5) - (p[a] !== ZERO[a] || !!parente[a] && r() < .5))].slice(0, nu + 4) : C.slice(0, nu + (nu > 1 ? 2 : 0));
    const F = frase(r, (k => K.includes('port') ? 'legata' : k)(r.pick(T.f))); for (const k of K) accendi(r, p, k); for (const k of K) if (['taglio', 'a', 'r', 'd', 's', 'ris', 'sub', 'rum', 'scord'].includes(k) && r() < .5) p[k] = cl(p[k] + r.pick([-1, 1]), 0, P[k].V.length - 1);
    if (G.zero && K.filter(k => p[k] !== ZERO[k]).length < K.length * .65) continue;
    if (l < 26) { for (const k of ['port', 'eco', 'riv', 'lfop']) if (!K.includes(k) && !K.some(q => parente[q] === k)) p[k] = 0; }
    const q = componi(r, p, F, K, G, nu, obbligo); if (q) return { ...q, tipo: NT.find(t => TIPI[t] === T) };
  } return null;
}
// dal suono giusto p alla domanda: scatti, partenza, controlli. Le manopole che in quel suono non si sentono si scartano; null se ne restano troppo poche
export function componi(r, p, F, L, G, n, obbligo) {
  const S = {}, K = [], giusto = analisi(p, F); if (giusto.mB < 5) return null; for (const k of L) { if (K.length >= n) break; if (!spenta(p, k)) { const s = scala(p, F, k, p[k], G.margine, G.scatti); if (s.length >= Math.min(G.n > 6 ? 2 : 3, P[k].V.length > 4 ? 3 : 2)) { S[k] = s; K.push(k); } } if (k === obbligo && !S[k]) return null; } if (K.length < n) return null;
  for (let g = 0; g < 12; g++) { const m = {}; for (const k of K) { const s = S[k]; m[k] = G.zero ? s.reduce((a, b) => Math.abs(b - ZERO[k]) < Math.abs(a - ZERO[k]) ? b : a) : r.pick(K.length < 3 || r() < .8 ? s.filter(i => i !== p[k]) : s); } if (G.zero && K.filter(k => m[k] !== p[k]).length < K.length * .65) return null; const via = analisi({ ...p, ...m }, F); if (via.mB < 5 || distanza(via, giusto) < soglia(K.length) * 1.7) { if (G.zero) return null; continue; } return { k: 'rifai', F, p, K: [...K].sort((a, b) => IDS.indexOf(a) - IDS.indexOf(b)), S, m, gi: G.ascolti }; }
  return null;
}
// una prova «che cosa è cambiato»: A e B differiscono per una manopola sola, e nessuna delle altre offerte potrebbe fare lo stesso
export function quale(r, l, visti, obbligo) {
  for (let giro = 0; giro < 300; giro++) {
    const T = TIPI[r.pick(obbligo ? NT.filter(t => TIPI[t].k.includes(obbligo)) : NT)], ok = k => k === obbligo || (!visti || visti.has(k)) && P[k].da <= l, C = r.shuffle(T.k.filter(ok)), n = Math.min(C.length, l < 8 ? 2 : l < 20 ? 3 : 4); if (n < 2) continue; const k = obbligo || C[0], F = frase(r, k === 'port' ? 'legata' : r.pick(T.f)), A = pesca(r, T); accendi(r, A, k); if (spenta(A, k)) continue;
    const a = analisi(A, F), V = P[k].V.map((_, i) => i).filter(i => i !== A[k]), min = lin(l, 5, 1.7), max = min * 2.6 + 1.5, i = r.shuffle(V).find(i => { const d = distanza(analisi({ ...A, [k]: i }, F), a); return d >= min && (d <= max || P[k].sc); }); if (i === undefined || a.mB < 5) continue; const B = { ...A, [k]: i }, b = analisi(B, F); if (b.mB < 5 || spenta(B, k)) continue;
    const D = C.filter(j => j !== k && !spenta(A, j) && P[j].V.every((_, v) => v === A[j] || distanza(analisi({ ...A, [j]: v }, F), b) >= 1.15)).slice(0, n - 1); if (D.length < n - 1) continue; const o = r.shuffle([k, ...D]);
    return { k: 'scegli', t: 'Una sola manopola è stata girata. Quale?', F, A, B, o: o.map(x => ({ id: x })), ok: o.indexOf(k), id: k, gi: 6 };
  } return null;
}
// una prova «dove sta»: la manopola parte da un punto noto e finisce in uno dei tre
export function dove(r, l, id) {
  for (let giro = 0; giro < 800; giro++) {
    const T = TIPI[r.pick(NT.filter(t => TIPI[t].k.includes(id)))], F = frase(r, id === 'port' ? 'legata' : r.pick(T.f)), A = pesca(r, T); accendi(r, A, id); if (spenta(A, id)) continue; const m = lin(l, 2.6, 1.4), a = analisi(A, F); if (a.mB < 5) continue; let S = scala(A, F, id, A[id], m, 99); if (S.length < 3) continue; S = r.shuffle(S.filter(i => i !== A[id])).slice(0, 3); if (S.length < 2) continue; const an = S.map(i => analisi({ ...A, [id]: i }, F)); if (an.some((x, i) => x.mB < 5 || an.some((y, j) => j > i && distanza(x, y) < m) || distanza(x, a) < m)) continue; S.sort((x, y) => x - y); const ok = r.int(0, S.length - 1);
    return { k: 'scegli', t: `${P[id].n}: prima sta su ${scritto(id, A[id])}. Dopo, dove sta?`, F, A, B: { ...A, [id]: S[ok] }, o: S.map(v => ({ id, v })), ok, id, gi: 6 };
  } return null;
}
// ricetta da rifare: parte da zero, con le manopole della ricetta
export function daRicetta(r, R) {
  const p = pieno(R.p), F = R.F, A = analisi(p, F), S = {}, m = {}, K = IDS.filter(k => { if (!(k in R.p) || spenta(p, k)) return false; for (const margine of [1.3, 1, .75]) { const s = scala(p, F, k, p[k], margine, 8, 1); if (s.length > 1) { S[k] = s; m[k] = s.reduce((a, b) => Math.abs(b - ZERO[k]) < Math.abs(a - ZERO[k]) ? b : a); return true; } } return false; });
  return K.length && distanza(analisi({ ...p, ...m }, F), A, 1) > soglia(K.length) * 1.5 ? { k: 'rifai', cf: 1, F, p, K, S, m, gi: 0, ric: R.id } : null;
}
// quanto è venuto simile
export function giudica(c) { const d = distanza(analisi({ ...c.p, ...c.m }, c.F), analisi(c.p, c.F), c.cf); return { d, s: somiglia(d), ok: d <= soglia(c.K.length), uguali: c.K.filter(k => c.m[k] === c.p[k]).length }; }
// spiegazione: per ogni manopola diversa, quanto pesa da sola e che cosa si sentiva
export function differenze(c) {
  const T = analisi(c.p, c.F); return c.K.filter(k => c.m[k] !== c.p[k]).map(k => { const q = { ...c.p, [k]: c.m[k] }, d = distanza(analisi(q, c.F), T, c.cf), x = P[k], su = c.p[k] > c.m[k]; return { k, d, tuo: scritto(k, c.m[k]), suo: scritto(k, c.p[k]), t: d < .8 ? 'da sola non cambia quasi niente all’orecchio' : x.cosa ? x.cosa[c.p[k]] : su ? x.su : x.giu }; }).sort((a, b) => b.d - a.d);
}
export { RICETTE, valori };
