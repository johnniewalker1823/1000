// Le prove di dizione, senza disegno: si controllano a migliaia con node.
import { PAROLE, USO, REGOLE } from './parole.js'; import { FRASI, BRANI, SCIO } from './testi.js'; import { COPPIE, RAF } from './coppie.js'; import { FORM, TIMBRI, fra } from './suoni.js';
export { BRANI, FRASI, SCIO, COPPIE, REGOLE, RAF };
const NUDA = { à: 'a', è: 'e', é: 'e', ì: 'i', ò: 'o', ó: 'o', ù: 'u', ê: 'e', ô: 'o', ṡ: 's', ż: 'z', ŝ: 's', ẑ: 'z' }, ACC = /[àèéìòóùêô]/;
export const nuda = m => m.replace(/[àèéìòóùêôṡżŝẑ]/g, c => NUDA[c]);
// come si scrive davvero: l'accento resta solo sull'ultima vocale
export const scritta = m => { const n = nuda(m), u = m.at(-1); return ACC.test(u) ? n.slice(0, -1) + u : n; };
const RX = REGOLE.map(r => ({ id: r[0], n: r[1], v: r[2], rx: new RegExp(r[3]), si: r[4], tot: r[5], ecc: r[6] ? r[6].split(' ') : [] })), PER = Object.fromEntries(RX.map(r => [r.id, r]));
export const regola = id => PER[id];
let P, M;
export function parole() {
  if (P) return P; P = []; M = new Map(); for (const g of 'ABCD') PAROLE[g].split(' ').forEach((m, i) => { const r = USO[g].findIndex(n => i < n), x = { m, g, w: scritta(m), i: m.search(ACC), r: r < 0 ? 11 : r }; x.v = m[x.i]; const n = nuda(m); if ('èéòó'.includes(x.v)) for (const q of RX) { const z = q.rx.exec(n); if (!z || nuda(q.v) !== nuda(x.v)) continue; const k = q.id === 'ie' || q.id === 'uo' ? z.index + 1 : z.index + z[0].indexOf(nuda(q.v)); if (k !== x.i) continue; x.q = q.id; x.segue = q.v === x.v; break; } M.set(x.w, x); P.push(x); });
  P.sort((a, b) => a.r - b.r); return P;
}
export const trova = w => { parole(); return M.get(w); };
export const perche = x => { if (!x) return ''; const a = 'èò'.includes(x.v) ? 'aperta' : 'chiusa'; if (!x.q) return `${a}: nessuna regola, si impara`; const q = PER[x.q]; return x.segue ? `${a}: ${q.n}` : `${a}: eccezione a ${q.n.split(',')[0]}`; };
const VOC = x => x.g !== 'D' && 'èéòó'.includes(x.v) && !(x.i === x.m.length - 1);
// ---- tecniche: da quale livello, che cosa si allena
export const TEC = {
  e1: { n: 'La e: le prime terminazioni', da: 1, chi: ['mente', 'ezza'], ap: ['ente', 'enza', 'endo'], v: 'e' },
  o1: { n: 'La o: le prime terminazioni', da: 2, chi: ['one', 'ore'], ap: ['uo', 'ocvv'], v: 'o' },
  ore: { n: 'L’orecchio', da: 3 },
  e2: { n: 'La e: ie, -ello, -evole', da: 4, chi: ['evole', 'ere', 'ese'], ap: ['ie', 'ello', 'evoc'], v: 'e' },
  intr: { n: 'L’intrusa', da: 6 },
  o2: { n: 'La o: -ondo, -oce, -odo, -oggio', da: 7, chi: ['ondo', 'onto', 'oce', 'ogno'], ap: ['odo', 'oggio', 'ologo', 'osso'], v: 'o' },
  s: { n: 'La s sorda e la s sonora', da: 9 },
  e3: { n: 'La e: -erno, -erto, -eggio, -esco', da: 11, chi: ['eggio', 'egno', 'esco', 'eccio', 'mettere'], ap: ['erno', 'erto', 'erro', 'erso', 'ervo', 'erbo', 'estro'], v: 'e' },
  acc: { n: 'Dove cade l’accento', da: 13 },
  z: { n: 'La z sorda e la z sonora', da: 15 },
  fra: { n: 'Dentro una frase', da: 17 },
  e4: { n: 'La e: -endere, -enso, -eco, premio', da: 19, chi: ['evole', 'mente', 'ese'], ap: ['ecvv', 'endere', 'enne', 'enso', 'eco', 'eda'], v: 'e' },
  cop: { n: 'Uguali sulla carta, diverse a voce', da: 21 },
  mis: { n: 'Le terminazioni con due facce', da: 23, due: ['etto', 'olo', 'oso'] },
  bra: { n: 'Un brano da leggere', da: 25 },
  raf: { n: 'Il rafforzamento: a casa si dice «accasa»', da: 28 },
  lib: { n: 'Parole senza regola', da: 30 },
  err: { n: 'Trova il segno sbagliato', da: 33 },
  ecc: { n: 'Le eccezioni', da: 36 },
};
export const ORD = Object.keys(TEC);
const cres = (l, a, b) => a + (b - a) * Math.max(0, Math.min(1, (l - 1) / 59)), quante = l => l < 10 ? 2 : l < 20 ? 3 : l < 38 ? 4 : 5;
const URO = l => l < 8 ? 3 : l < 16 ? 5 : l < 28 ? 8 : 11; // fin dove si pesca nella classifica d'uso
const LET = { e: ['é', 'è'], o: ['ó', 'ò'] };
const rigaV = x => ({ t: 'v', w: x.w, m: x.m, i: x.i, n: 1, o: LET[nuda(x.v)], ok: 'èò'.includes(x.v) ? 1 : 0, key: 'v:' + x.w, p: perche(x) });
// bersagli s e z: [posto, quante lettere, sonora?, perché]
export function bersagli(m) {
  const n = nuda(m), L = [], vo = /[aeiou]/; for (let i = 0; i < n.length; i++) { const c = m[i], p = n[i - 1], d = n[i + 1];
    if (n[i] === 's') { if (c === 'ŝ') return []; if (d === 's') { L.push(['s', i, 2, 0, 'ss: sempre sorda']); i++; continue; } if (d === 'c' && /[ei]/.test(n[i + 2] || '')) continue; const so = c === 'ṡ' ? 1 : 0; L.push(['s', i, 1, so, !p && vo.test(d) ? 'all’inizio, davanti a vocale: sorda' : d && !vo.test(d) ? so ? 'davanti a consonante sonora' : `davanti a ${d}: sorda` : p && !vo.test(p) ? 'dopo una consonante: sorda' : so ? 'fra vocali: di regola sonora' : 'fra vocali, ma sorda: eccezione']); }
    if (n[i] === 'z') { if (c === 'ẑ') return []; const so = c === 'ż' ? 1 : 0, du = d === 'z', e = n.slice(i); let q = 'nessuna regola, si impara'; if (p === 'l' && !so) q = 'dopo la l'; else if (/^zi[aeou]/.test(e) && !so) q = 'z, i e un’altra vocale'; else if (/^nz[ao]$|^z[ao]$/.test(e) && /[ae]nza$/.test(n) && !so) q = '-anza, -enza'; else if (/(e|o)zza$|uzzo$/.test(n) && !so && du) q = '-ezza, -ozza, -uzzo'; else if (/izza/.test(n.slice(i - 1)) && so) q = 'verbi in -izzare'; else if (/azzare$/.test(n) && !so) q = '-azzare'; else if (!i && so) q = 'all’inizio della parola'; L.push(['z', i, du ? 2 : 1, so, (so ? 'sonora: ' : 'sorda: ') + q]); if (du) i++; } }
  return L;
}
const rigaS = (x, b) => ({ t: b[0], w: x.w, m: x.m, i: b[1], n: b[2], o: [b[0] === 's' ? 's' : 'z', b[0] === 's' ? 'ṡ' : 'ż'], ok: b[3], key: b[0] + ':' + x.w, p: b[4] });
const pesca = (r, L, n, f = x => x.w ?? (Array.isArray(x) ? x[0].w || x[0] : x)) => { const V = new Set(), O = []; for (let i = 0; i < n * 40 && O.length < n && L.length; i++) { const x = r.pick(L); if (V.has(f(x))) continue; V.add(f(x)); O.push(x); } return O; };
// metà e metà: mai tutte uguali quando sono tre o più
const misto = (r, A, B, n) => { const a = n < 2 ? r.int(0, 1) : r.int(1, n - 1); return r.shuffle([...pesca(r, A, a), ...pesca(r, B, n - a)]); };
const unici = (L, n) => [...new Set(L)].slice(0, n);
const conosciute = l => ORD.filter(k => TEC[k].chi && TEC[k].da <= l);
export const sana = c => c && (c.k !== 'righe' || c.R.length > 0);
// la prova: k tecnica, l livello, rip parole da ripassare (chiavi)
export function prova(r, l, k, rip = []) { for (let i = 0; i < 30; i++) { const c = crea(r, l, k, rip); if (sana(c)) return { ...c, tec: k }; } return { ...crea(r, l, 'e1', []), tec: 'e1' }; }
function crea(r, l, k, rip) {
  const T = parole(), n = quante(l), t = TEC[k], U = URO(l), W = T.filter(x => VOC(x) && x.r <= U);
  const rit = p => rip.filter(q => q.startsWith(p + ':')).map(q => q.slice(2)).slice(0, 1);
  if (t.chi || k === 'mis' || k === 'lib' || k === 'ecc') {
    let A, B; const ap = x => 'èò'.includes(x.v), g = x => nuda(x.v);
    if (t.chi) { const vecchie = l > 14 ? conosciute(l).filter(j => TEC[j].v === t.v) : [k], C = new Set(vecchie.flatMap(j => TEC[j].chi)), D = new Set(vecchie.flatMap(j => TEC[j].ap)), ec = l > 12, v = x => x.segue || ec && r() < .3; A = W.filter(x => g(x) === t.v && x.segue && C.has(x.q)); B = W.filter(x => g(x) === t.v && x.segue && D.has(x.q)); const a2 = A.filter(x => t.chi.includes(x.q)), b2 = B.filter(x => t.ap.includes(x.q)); if (r() < .6) { A = a2; B = b2; } }
    else { const L = k === 'mis' ? W.filter(x => t.due.includes(x.q)) : k === 'lib' ? W.filter(x => !x.q && x.r >= (l > 45 ? 3 : 0)) : T.filter(x => VOC(x) && x.q && !x.segue); if (k === 'ecc') { const E = pesca(r, L, Math.max(1, n - 2)), Q = new Set(E.map(x => x.q)); return { k: 'righe', t: 'Regola o eccezione?', R: r.shuffle([...E, ...pesca(r, W.filter(x => x.segue && Q.has(x.q)), n - E.length)]).map(rigaV) }; } A = L.filter(x => !ap(x)); B = L.filter(ap); }
    // la terminazione più numerosa non deve coprire le altre: si sceglie prima la regola
    const pari = L => { const G = {}; for (const x of L) (G[x.q || x.v + (x.i > 2 ? 1 : 0)] ??= []).push(x); const q = Object.values(G); return Array.from({ length: 12 }, () => r.pick(r.pick(q) || L)).filter(Boolean); };
    const Rp = rip.filter(q => q.startsWith('v:')).map(q => trova(q.slice(2))).filter(x => x && VOC(x)).slice(0, n > 2 ? 1 : 0), O = misto(r, pari(A), pari(B), n - Rp.length).filter(x => !Rp.includes(x));
    return { k: 'righe', t: n === 1 ? 'Aperta o chiusa?' : 'Aperta o chiusa, una per una', R: r.shuffle([...Rp, ...O]).map(rigaV), aiuto: l < 7 && t.chi ? 1 : 0 };
  }
  if (k === 'intr') { const m = Math.min(6, 3 + Math.floor(l / 14)), v = r.pick(['e', 'o']), K = l < 30 ? W.filter(x => x.segue && conosciute(l).some(j => TEC[j].chi.includes(x.q) || TEC[j].ap.includes(x.q))) : W, a = r.int(0, 1), S = K.filter(x => x.v === LET[v][a]), D = K.filter(x => x.v === LET[v][1 - a]); if (S.length < m || !D.length) return null; const uno = r.pick(D), O = r.shuffle([uno, ...pesca(r, S.filter(x => l < 30 || !x.q || r() < .4), m - 1)]); return O.length < 3 ? null : { k: 'intr', t: `${['', '', 'Due', 'Tre', 'Quattro', 'Cinque'][O.length - 1]} hanno la stessa ${v}. Una no: quale?`, O: O.map(x => ({ m: x.m, i: x.i, w: x.w, p: perche(x) })), ok: O.indexOf(uno) }; }
  if (k === 's' || k === 'z') { const Q = T.filter(x => x.g !== 'D' && x.r <= U).flatMap(x => bersagli(x.m).filter(b => b[0] === k).map(b => [x, b])), f = b => l < 24 ? !/eccezione|nessuna/.test(b[4]) : l > 40 ? /fra vocali|nessuna/.test(b[4]) || r() < .25 : 1; const O = [...rit(k).map(w => trova(w)).filter(Boolean).flatMap(x => bersagli(x.m).filter(b => b[0] === k).slice(0, 1).map(b => [x, b])), ...misto(r, Q.filter(q => !q[1][3] && f(q[1])), Q.filter(q => q[1][3] && f(q[1])), n)].filter((q, i, L) => L.findIndex(z => z[0] === q[0]) === i).slice(0, n); return { k: 'righe', t: `La ${k}: sorda o sonora?`, R: O.map(q => rigaS(...q)) }; }
  if (k === 'acc') { const Q = T.filter(x => x.g === 'A' && x.r <= U && x.i < x.m.length - 1 && !/[aeiou]{2}/.test(nuda(x.m)) && (nuda(x.m).match(/[aeiou]/g) || []).length > 2 && (nuda(x.m).match(/[aeiou]/g) || []).length < 6 && x.m.length < 13), sdr = x => (nuda(x.m).slice(x.i + 1).match(/[aeiou]/g) || []).length > 1, m = Math.min(4, n); return { k: 'acc', t: m > 1 ? 'Tocca la vocale su cui cade l’accento, in ogni parola' : 'Tocca la vocale su cui cade l’accento', R: misto(r, Q.filter(sdr), Q.filter(x => !sdr(x) && !/(are|ire|mente|zione|ento)$/.test(nuda(x.m))), m).map(x => ({ m: x.m, w: x.w, ok: x.i, p: sdr(x) ? 'sdrucciola: terzultima sillaba' : 'piana: penultima sillaba' })) }; }
  if (k === 'fra') { const F = r.pick(FRASI.filter(f => f[1])), W2 = pezzi(F[0]).filter(p => p.v), O = pesca(r, W2, Math.min(n, 4, W2.length), x => x.t).sort((a, b) => a.j - b.j); return O.length ? { k: 'righe', t: 'Leggi la frase, poi scegli', f: F[0], J: O.map(x => x.j), R: O.map(x => { const y = trova(x.t.toLowerCase()); return { t: 'v', w: x.t.toLowerCase(), m: x.m.toLowerCase(), i: x.i, n: 1, o: LET[nuda(x.v)], ok: 'èò'.includes(x.v) ? 1 : 0, key: y ? 'v:' + y.w : '', p: y ? perche(y) : 'èò'.includes(x.v) ? 'aperta' : 'chiusa' }; }) } : null; }
  if (k === 'cop') { const m = l < 30 ? 1 : 2; return { k: 'righe', t: m > 1 ? 'Stessa scrittura, due voci: scegli per ogni frase' : 'Quale delle due è?', R: unici([...COPPIE.filter(c => rit('c').includes(c[0])), ...pesca(r, COPPIE, m, c => c[0])], m).map(c => { const j = r.int(0, 1), q = c[1 + j]; return { t: 'c', w: c[0], f: r.pick(q[3]), o: [c[1][0], c[2][0]], ok: j, key: 'c:' + c[0], p: `${q[1][0].toUpperCase() + q[1].slice(1)}. ${q[2][0].toUpperCase() + q[2].slice(1)}.`, s: [c[1][1], c[2][1]] }; }) }; }
  if (k === 'raf') { const m = Math.max(2, n), O = unici([...RAF.filter(q => rit('r').includes(q[0])), ...misto(r, RAF.filter(q => q[1]), RAF.filter(q => !q[1]), m)], m); return { k: 'righe', t: 'La seconda parola: consonante semplice o rafforzata?', R: O.map(q => { const i = q[0].indexOf(' ') + 1, c = q[0][i].toLowerCase(), g = q[0].slice(i, i + 2); return { t: 'r', w: q[0], m: q[0], i, n: 1, o: [c, g === 'ch' ? 'cch' : g === 'qu' ? 'cq' : c + c], ok: q[1], key: 'r:' + q[0], p: q[2] }; }) }; }
  if (k === 'bra') { const m = l < 34 ? 1 : l < 48 ? 2 : 3, chi = l > 40 && r() < .5, F = pesca(r, FRASI.filter(f => f[1] && pezzi(f[0]).some(p => (chi ? 'éó' : 'èò').includes(p.v || '-'))), m, f => f[0]); return { k: 'bra', t: `Tocca le parole con la e o la o ${chi ? 'chiusa' : 'aperta'}`, chi, F: F.map(f => f[0]) }; }
  if (k === 'err') { const m = l < 42 ? 1 : l < 52 ? 2 : 3, F = pesca(r, FRASI.filter(f => f[1] && pezzi(f[0]).filter(p => p.v && trova(p.t.toLowerCase())).length > 1), m, f => f[0]).map(f => f[0]), Q = F.flatMap((f, a) => pezzi(f).filter(p => p.v && trova(p.t.toLowerCase())).map(p => [a, p])), [a, p] = r.pick(Q), G = { è: 'é', é: 'è', ò: 'ó', ó: 'ò' }; const L = pezzi(F[a]); L[p.j].m = p.m.replace(/[èéòó]/, c => G[c]); return { k: 'err', t: 'Una vocale è segnata male. Tocca la parola', F: F.map((f, i) => i === a ? L.map(x => x.m).join('') : f), a, j: p.j, giusta: p.m, p: perche(trova(p.t.toLowerCase())) }; }
  if (k === 'ore') return ore(r, l);
}
// ---- orecchio: suoni fatti da noi. t: 0 = chiusa, 1 = aperta
export const strada = (v, t) => fra(FORM[v === 'e' ? 'é' : 'ó'], FORM[v === 'e' ? 'è' : 'ò'], t);
export function ore(r, l) {
  const v = r.pick(['e', 'o']), T = r.int(0, l < 10 ? 1 : TIMBRI.length - 1), z = r();
  if (l > 11 && z < .35) { const n = Math.round(cres(l, 2, 6)), L = l < 20 ? ['a', 'è', 'é', 'i', 'u'] : ['a', 'è', 'é', 'i', 'ò', 'ó', 'u'], S = []; while (S.length < n) { const x = r.pick(L); if (x !== S.at(-1)) S.push(x); } return { k: 'fila', t: `${n} vocali di fila: toccale nello stesso ordine`, L, S, T }; }
  if (l > 6 && z < .75) { const d = Math.max(.16, 1 - l * .0155), c = r() * (1 - d), a = r.int(0, 1), S = [strada(v, c), strada(v, c + d)]; return { k: 'ore', tipo: 2, t: `Due ${v}: quale è più aperta?`, v, T, S: a ? S : S.reverse(), ok: a }; }
  const ok = r.int(0, 1), m = Math.min(.36, l * .009); return { k: 'ore', tipo: 1, t: `Questa ${v} è aperta o chiusa?`, v, T, S: [strada(v, ok ? 1 - r() * m : r() * m)], ok, aiuto: l < 25 };
}
// frase segnata → pezzi: t scritta, m segnata, v vocale tonica segnata, i posto, j indice
export function pezzi(f) { return f.split(/([A-Za-zÀ-ÿṡżŝẑ]+)/).map((m, j) => { if (!/^[A-Za-zÀ-ÿṡżŝẑ]/.test(m)) return { m, t: m, j, z: 1 }; const y = /[èéòó]/.exec(m.toLowerCase()), n = m.toLowerCase(), mono = (nuda(n).match(/[aeiou]+/g) || []).length < 2, v = y && !mono ? y[0] : ''; return { m, t: mono || !v ? m.replace(/[ṡżŝẑ]/g, c => NUDA[c]) : m[0] === m[0].toLowerCase() ? scritta(n) : scritta(n)[0].toUpperCase() + scritta(n).slice(1), v, i: v ? y.index : -1, j }; }); }
// regole di s e z lette nella stessa voce e contate sulle nostre parole (quelle con due pronunce ammesse non contano): [lettera, dove, sonora, quante, su quante, esempi, eccezioni]
export const RSZ = [['s', 'all’inizio, davanti a vocale', 0, 482, 482, 'sapére sentìre sembràre', ''], ['s', 'scritta doppia', 0, 328, 328, 'èssere passàto gròsso', ''], ['s', 'dopo una consonante', 0, 303, 303, 'pensàre vèrso sènso', ''], ['s', 'davanti a c, f, p, q, t', 0, 1196, 1196, 'quésto stòria spiegàre', ''], ['s', 'davanti a b, d, g, l, m, n, r, v', 1, 126, 126, 'ṡméttere ṡvilùppo ṡvelàre', ''], ['s', 'fra due vocali', 1, 323, 340, 'càṡo uṡàre bàṡe', 'presidènte staséra presentìre'],
  ['z', 'dopo la l', 0, 13, 13, 'alzàre', ''], ['z', 'davanti a i e un’altra vocale', 0, 492, 494, 'gràzie situazióne traduzióne', 'ażiènda'], ['z', 'in -anza, -enza', 0, 148, 148, 'sènza stànza partènza', ''], ['z', 'in -ezza, -ozza, -uzzo', 0, 44, 44, 'sicurézza dolcézza', ''], ['z', 'in -azzare', 0, 5, 5, 'ammazzàre', ''], ['z', 'in -izzare', 1, 32, 35, 'utiliżżàre', 'indirizzàre schizzàre raddrizzàre'], ['z', 'all’inizio della parola', 1, 8, 9, 'żòna', 'zìi']];
