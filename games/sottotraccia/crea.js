// Schemi nuovi con l'AI. La griglia la riempie il telefono con parole comuni; l'AI scrive solo le definizioni,
// che passano lo stesso controllo lettera per lettera di quelle già pronte. Quelle che non reggono si richiedono, poi lo schema si scarta.
import { carica } from '../../js/parole.js';
import { scorta } from '../../js/scorta.js';
import { SCHEMI, SCUOLA, SCIOLTE } from './dati.js';
import { leggi, controlla, monta, posti } from './analisi.js';
import { SIGLE } from './sigle.js';
import { senso, aggiungi } from './voci.js';
const FORME = ['...../.#.#./...../.#.#./.....', '.....##/.#.#.##/......./.#.#.#./......./##.#.#./##.....'];
const NO = new Set('rape raped rapes nazi nazis penis vagina bitch whore slut dick cock tits porn nigga negro dildo semen anal anus boobs shit fuck fucks damn crap piss arse kills color honor favor labor humor rumor center meter liter theater fiber gray honey jesus christ allah texas miami james david peter henry sarah maria susan jason kevin brian billy bobby tommy jimmy johnny harry frank danny larry jerry terry barry roger simon oscar laura karen julia diana linda alice helen emily lucas louis marco pedro carlos'.split(' '));
export function riempi(s, D, usate, caso = Math.random) {
  const q = posti(s), P = {}; for (const [w, x] of D.per) if (x.i < 4000 && /^[a-z]{3,7}$/.test(w) && x.t !== 'p' && D.ha(w) && !NO.has(w) && !usate.has(w)) (P[w.length] ??= []).push(w);
  for (let g = 0; g < 60; g++) { let nodi = 0; const c = Array(q.n * q.n).fill(''), va = u => { if (++nodi > 3000) return false; let m, L; for (const v of q.V) { if (v.p.every(i => c[i])) continue; const K = (P[v.p.length] || []).filter(w => !u.has(w) && v.p.every((i, k) => !c[i] || c[i] === w[k])); if (!K.length) return false; if (!m || K.length < L.length) { m = v; L = K; } } if (!m) return true; const era = m.p.map(i => c[i]); for (const w of L.map(w => [caso(), w]).sort((a, b) => a[0] - b[0]).slice(0, 12).map(x => x[1])) { m.p.forEach((i, k) => { c[i] = w[k]; }); if (va(new Set([...u, w]))) return true; m.p.forEach((i, k) => { c[i] = era[k]; }); } return false; };
    if (va(new Set())) { const W = q.V.map(v => v.p.map(i => c[i]).join('')); if (new Set(W).size === W.length) return W; } }
  return null;
}
const ESEMPI = () => { const T = [...SCUOLA.trim().split('\n'), ...SCIOLTE.trim().split('\n')], V = new Set(), O = []; for (const r of T) { const t = leggi(r).tipo; if (['cd', 'pal', 'tra'].includes(t) || V.has(t)) continue; V.add(t); O.push(r); } return O; };
const REGOLE = `Sei un autore esperto di cryptic crossword britannici, di scuola ximeneana: ogni definizione ha una definizione esatta a un capo, un gioco di parole esatto e niente altro. La superficie deve leggersi come una frase inglese naturale. Ortografia britannica.
Scrivi ogni definizione in UNA riga con cinque campi separati da |
SOLUZIONE|testo inglese a pezzi|costruzione|traduzione italiana della frase così come si legge|note italiane
Pezzi del testo: <d ...> definizione; <i ...> segnale; <1 ...> <2 ...> <3 ...> materiale, numerato nell'ordine; <l ...> parola di cerniera fra definizione e gioco (solo: for, to, in, is, are, by, from, as, of, with, gives, makes, gets, has); <c ...> parola che accosta i pezzi di una sciarada (solo: with, and, after, before, by, given, needing, on). Ogni parola sta dentro un pezzo.
Costruzione, solo queste operazioni: 1 = le lettere del pezzo 1 così come sono; 1=abc = il pezzo 1 vuol dire abc; + mette in fila; ana.i(1) anagramma (il materiale va scritto per intero nel testo); rev.i(1=abc) al contrario; hid.i(1) nascosta dentro il pezzo 1; in.i(1=ab,2=cd) il primo entra nel secondo; tes.i(1=abc) perde la prima lettera; cod.i(1=abc) perde l'ultima; cuo.i(1=abc) perde quella di mezzo; ini.i(1) prime lettere delle parole; hom.i(1=abc) stesso suono nell'inglese britannico; dd(1,2) due definizioni, senza <d>.
Note: «1 perché il pezzo 1 vuol dire abc;2 ...;d significato italiano della soluzione», separate da punto e virgola senza spazio dopo. Dentro una nota niente punto e virgola. Una nota per ogni pezzo con =, e sempre d.
Mai la soluzione o una sua parente nel testo. Al massimo 60 caratteri di testo. Varia i tipi di gioco. Controlla le lettere una per una.
Sigle ammesse: ${SIGLE.filter(x => x[0].length < 4).map(x => `${x[0]}=${x[1].replace(/ \*/g, '')}`).join('; ')}.
Esempi giusti:
`;
const SCHEMA = { type: 'object', additionalProperties: false, required: ['definizioni'], properties: { definizioni: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['riga', 'parole'], properties: { riga: { type: 'string' }, parole: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['w', 's'], properties: { w: { type: 'string' }, s: { type: 'string' } } } } } } } } };
export async function genera(ai) {
  const D = await carica('en'), usate = new Set([...SCHEMI.flatMap(z => z.d.trim().split('\n')), ...SCUOLA.trim().split('\n'), ...SCIOLTE.trim().split('\n'), ...scorta.pacchetti('sottotraccia').flatMap(z => z.d)].map(r => r.split('|')[0].toLowerCase())), Z = [];
  for (const s of FORME) { const W = riempi(s, D, usate); if (W) { W.forEach(w => usate.add(w)); Z.push({ s, W }); } }
  const buone = new Map(), voci = new Map(); let manca = Z.flatMap(z => z.W), perche = {};
  for (let g = 0; g < 3 && manca.length; g++) {
    const r = await ai.chiedi(`${REGOLE}${ESEMPI().join('\n')}\n\nScrivi una definizione per ognuna di queste soluzioni: ${manca.map(w => w.toUpperCase()).join(', ')}.${g ? `\nLa volta scorsa queste non hanno passato il controllo: ${manca.map(w => `${w.toUpperCase()} (${perche[w] || 'manca'})`).join('; ')}. Cambia gioco, se serve.` : ''}\nPer ognuna aggiungi in «parole» ogni parola inglese del testo con il suo senso in italiano, breve, in quella frase, senza dire la soluzione.`, [], SCHEMA);
    for (const x of r?.definizioni || []) {
      const riga = String(x.riga || '').replace(/'/g, '’').replace(/[\n\r]/g, ' ').trim(), w = riga.split('|')[0].trim().toLowerCase(); if (!manca.includes(w) || buone.has(w)) continue;
      try { const q = leggi(riga), E = controlla(q, D); if (/[<>]/.test(q.testo + q.it)) E.push('segni di pezzo non chiusi'); const S = new Map((x.parole || []).map(p => [String(p.w).toLowerCase().replace(/'/g, '’'), String(p.s)])); for (const p of q.testo.match(/[A-Za-z][A-Za-z’'-]*/g) || []) if (!S.has(p.toLowerCase()) && !senso(w, p)) E.push(`manca il senso di ${p}`); if (E.length) perche[w] = E.slice(0, 2).join(', '); else { buone.set(w, riga); for (const v of S) voci.set(v[0], v[1]); } } catch (e) { perche[w] = e.message; }
    }
    manca = manca.filter(w => !buone.has(w));
  }
  const O = []; for (const z of Z) { if (!z.W.every(w => buone.has(w))) continue; const o = { s: z.s, n: z.s.split('/').length, d: z.W.map(w => buone.get(w)) }; if (monta({ ...o, id: 'nuovo', liv: 0 }).E.length) continue; const T = new Set(o.d.flatMap(r => (leggi(r).testo.match(/[A-Za-z][A-Za-z’'-]*/g) || []).map(w => w.toLowerCase()))); o.voci = [...voci].filter(([w]) => T.has(w)); aggiungi(o.voci); O.push(o); }
  if (!O.length) throw new Error('Nessuno schema ha passato il controllo delle lettere. Riprova.'); return O;
}
