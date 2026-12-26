// Motore delle definizioni criptiche, senza disegno: legge una riga di dati.js, la smonta, controlla che regga lettera per lettera
// e prepara i passi dell'animazione. Lo usano il gioco, la prova a macchina e gli schemi creati con l'AI.
import { SIGLE } from './sigle.js';
export const piana = t => t.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
const parole = t => t.split(/[\s,.;:!?]+/).map(piana).filter(Boolean);
export const TIPI = {
  ana: ['Anagram', 'le lettere del materiale si mescolano'], cha: ['Charade', 'i pezzi si mettono in fila, uno dopo l’altro'], in: ['Container', 'un pezzo entra dentro un altro'],
  hid: ['Hidden word', 'la soluzione è già scritta, nascosta fra le parole'], rev: ['Reversal', 'una parola letta al contrario'], hom: ['Homophone', 'una parola che ha lo stesso suono'],
  del: ['Deletion', 'una parola che perde una lettera'], ini: ['Letter selection', 'si prendono solo certe lettere: le prime, le ultime, una sì e una no'], sub: ['Substitution', 'una lettera ne sostituisce un’altra'],
  dd: ['Double definition', 'due definizioni, una accanto all’altra, per la stessa parola'], cd: ['Cryptic definition', 'una sola definizione, da leggere in un modo inatteso'],
  lit: ['&lit', 'tutta la frase è insieme gioco di parole e definizione'], pal: ['Palindrome', 'la parola è uguale letta nei due versi'], mix: ['Combinazione', 'due o più giochi insieme'], tra: ['Traduzione', 'una parola straniera che esiste anche in inglese'],
};
// ---- lettura
export function leggi(riga) {
  const [sol, def, come, it = '', note = ''] = riga.split('|').map(x => x.trim()); if (!def || !come) throw new Error('manca un pezzo della riga');
  const P = []; let i = 0; for (const m of def.matchAll(/<([dicl1-9]) ?([^<>]*)>/g)) { if (m.index > i) P.push({ k: '', t: def.slice(i, m.index) }); P.push({ k: m[1], t: m[2] }); i = m.index + m[0].length; } if (i < def.length) P.push({ k: '', t: def.slice(i) });
  const N = {}; for (const x of note.split(/;(?=[di1-9] )/)) if (x) N[x[0]] = x.slice(2).trim();
  const r = { sol: sol.toLowerCase(), P, testo: P.map(p => p.t).join(''), come, it, N, a: capisci(come) }; r.tipo = tipo(r.a); return r;
}
// costruzione → albero
function capisci(s) {
  let i = 0; const via = c => { if (s[i] !== c) throw new Error(`nella costruzione, al posto ${i + 1}, serve ${c}`); i++; };
  const somma = () => { const L = [uno()]; while (s[i] === '+') { i++; L.push(uno()); } return L.length > 1 ? { op: 'cha', x: L } : L[0]; };
  const uno = () => {
    if (/[1-9]/.test(s[i] || '')) { const n = s[i++]; if (s[i] === '=') { i++; const m = /^[a-z]+/.exec(s.slice(i)); if (!m) throw new Error('manca la parola dopo ='); i += m[0].length; return { op: 'let', n, w: m[0] }; } return { op: 'let', n }; }
    const m = /^[a-z]+/.exec(s.slice(i)); if (!m) throw new Error(`costruzione non chiara al posto ${i + 1}`); i += m[0].length; const q = { op: m[0], x: [] }; if (s[i] === '.') { i++; via('i'); q.i = true; } if (s[i] === '(') { i++; q.x.push(somma()); while (s[i] === ',') { i++; q.x.push(somma()); } via(')'); } return q;
  };
  const a = somma(); if (i < s.length) throw new Error('costruzione con qualcosa in più'); return a;
}
const VIE = ['tes', 'cod', 'cuo'], SCELTE = ['ini', 'fin', 'dis'], ops = a => [a.op, ...(a.x || []).flatMap(ops)].filter(o => o !== 'let');
function tipo(a) { const o = ops(a); if (o[0] === 'lit') return 'lit'; if (a.op === 'let') return 'tra'; if (o.length > 1 && !(o.length === 2 && o[0] === 'ana' && o[1] === 'cha')) return 'mix'; return VIE.includes(o[0]) ? 'del' : SCELTE.includes(o[0]) ? 'ini' : o[0]; }
const foglie = a => a.op === 'let' ? [a] : (a.x || []).flatMap(foglie);
// ---- le lettere: ogni tessera ha un nome suo, così nell'animazione si vede dove va
export function smonta(r) {
  const mat = Object.fromEntries(r.P.filter(p => /[1-9]/.test(p.k)).map(p => [p.k, p.t])), segni = r.P.filter(p => p.k === 'i').map(p => p.t).join(' … '); let id = 0; const T = w => [...w].map(c => ({ c, id: id++ }));
  const S = T => T.map(x => x.c).join(''), no = m => { throw new Error(m); };
  const lung = a => { const n = a.x?.map(lung); switch (a.op) { case 'let': return (a.w || piana(mat[a.n] || '')).length; case 'cha': case 'in': return n.reduce((p, q) => p + q, 0); case 'ana': case 'rev': return n[0]; case 'tes': case 'cod': case 'cuo': return n[0] - 1; case 'ini': case 'fin': return parole(mat[a.x[0].n]).length; case 'dis': return Math.ceil(n[0] / 2); case 'sub': return n[0] - n[2] + n[1]; default: return r.sol.length; } };
  // passi: { q: che cosa, testo, G: gruppi di tessere dopo il passo, via: tessere che cadono }
  const passi = []; let G = []; const foto = (q, o = {}) => passi.push({ q, ...o, G: G.map(g => g.map(t => ({ ...t }))) });
  const metti = (vecchi, nuovo) => { const p = Math.min(...vecchi.map(v => G.indexOf(v))); G = G.filter(g => !vecchi.includes(g)); G.splice(p < 0 ? G.length : p, 0, nuovo); return nuovo; };
  const tieni = (g, ok, q, n) => { const via = g.filter((t, i) => !ok(t, i)).map(t => t.id); foto(q + '1', { via, n }); return metti([g], g.filter((t, i) => ok(t, i))); };
  const prova = (f) => { const g = G, p = passi.length, i = id; try { return f(); } catch (e) { G = g; passi.length = p; id = i; throw e; } };
  const va = (a, V) => {
    const x = a.x || [];
    if (a.op === 'let') { if (!(a.n in mat)) no(`manca il pezzo ${a.n}`); const w = a.w || piana(mat[a.n]); if (V != null && w !== V) no(`${w} non è ${V}`); const g = T(w); let sp = 0; if (!a.w) { let k = 0; for (const p of parole(mat[a.n])) { k += p.length; if (g[k]) g[k].sp = 1; } } g.forEach(t => { t.n = a.n; }); G = [...G, g]; foto('let', { n: a.n, w, sin: !!a.w }); return g; }
    if (a.op === 'cha') { let k = 0; const L = x.map(y => { const n = lung(y), g = va(y, V == null ? null : V.slice(k, k + n)); k += n; return g; }); if (V != null && k !== V.length) no(`i pezzi fanno ${k} lettere, ne servono ${V.length}`); const g = metti(L, L.flat().map(t => ({ ...t, sp: 0 }))); if (!a.zitta) foto('cha'); return g; }
    if (a.op === 'ana') { if (foglie(x[0]).some(f => f.w && f.w.length > 2)) no('anagramma di una parola che non è scritta nella definizione'); if (x[0].op === 'cha') x[0].zitta = true; const g = va(x[0], null); if (V == null) no('anagramma senza bersaglio'); if ([...S(g)].sort().join('') !== [...V].sort().join('')) no(`le lettere di ${S(g)} non fanno ${V}`); if (S(g) === V) no('l’anagramma non cambia niente'); const R = [...g], n = [...V].map(c => R.splice(R.findIndex(t => t.c === c), 1)[0]); const o = metti([g], n.map(t => ({ ...t, sp: 0 }))); foto('ana'); return o; }
    if (a.op === 'rev') { const g = va(x[0], V == null ? null : [...V].reverse().join('')), o = metti([g], [...g].reverse().map(t => ({ ...t, sp: 0 }))); if (S(g) === S(o)) no('al contrario è uguale'); foto('rev'); return o; }
    if (a.op === 'hid') { const f = va(x[0], null), s = S(f), k = s.indexOf(V); if (k < 0) no(`${V} non è nascosta in ${s}`); const W = parole(mat[x[0].n]); if (k + V.length <= s.length - W.at(-1).length || k >= W[0].length) no('ci sono parole che non servono a nascondere'); if (k === 0 && V.length === s.length) no('non è nascosta'); const o = tieni(f, (t, i) => i >= k && i < k + V.length, 'hid', x[0].n); o.forEach(t => { t.sp = 0; }); foto('stretto'); return o; }
    if (SCELTE.includes(a.op)) { const f = va(x[0], null), W = parole(mat[x[0].n]), B = new Set(); let k = 0; for (const w of W) { B.add(a.op === 'ini' ? k : k + w.length - 1); k += w.length; } const o = tieni(f, (t, i) => a.op === 'dis' ? i % 2 === 0 : B.has(i), a.op, x[0].n); o.forEach(t => { t.sp = 0; }); if (V != null && S(o) !== V) no(`restano ${S(o)}, non ${V}`); foto('stretto'); return o; }
    if (VIE.includes(a.op)) { const f = va(x[0], null), n = f.length, j = a.op === 'tes' ? 0 : a.op === 'cod' ? n - 1 : (n - 1) / 2; if (j % 1) no('il cuore di una parola con lettere pari non è una lettera sola'); const o = tieni(f, (t, i) => i !== j, a.op); if (V != null && S(o) !== V) no(`resta ${S(o)}, non ${V}`); foto('stretto'); return o; }
    if (a.op === 'in') { if (V == null) no('serve il bersaglio'); const d = lung(x[0]), f = lung(x[1]); if (d + f !== V.length) no(`i pezzi fanno ${d + f} lettere, ne servono ${V.length}`); let err; for (let p = 1; p < f; p++) try { return prova(() => { const A = va(x[0], V.slice(p, p + d)), B = va(x[1], V.slice(0, p) + V.slice(p + d)); foto('apri', { p }); const o = metti([A, B], [...B.slice(0, p), ...A, ...B.slice(p)].map(t => ({ ...t, sp: 0 }))); foto('in'); return o; }); } catch (e) { err = e; } no(`uno dentro l’altro non danno ${V}: ${err?.message || ''}`); }
    if (a.op === 'sub') { const f = va(x[0], null), n = x[1].w, v = x[2].w; if (!n || !v) no('servono la lettera nuova e quella vecchia'); const w = S(f); let k = -1; for (let i = w.indexOf(v); i >= 0; i = w.indexOf(v, i + 1)) if (V == null || w.slice(0, i) + n + w.slice(i + v.length) === V) { k = i; break; } if (k < 0) no(`con ${n} al posto di ${v}, ${w} non diventa ${V}`); foto('sub1', { via: f.slice(k, k + v.length).map(t => t.id), n: x[1].n, v: x[2].n, nu: n, ve: v }); const o = metti([f], [...f.slice(0, k), ...T(n).map(t => ({ ...t, n: x[1].n })), ...f.slice(k + v.length)]); foto('sub', { nu: n, ve: v }); return o; }
    if (a.op === 'hom') { const w = x[0].w || piana(mat[x[0].n]); if (w === r.sol) no('il suono è la parola stessa'); const g = va(x[0], null); foto('suono'); const o = metti([g], T(r.sol)); foto('hom', { w }); return o; }
    if (a.op === 'dd') { const g = T(r.sol); G = [g]; foto('dd'); return g; }
    if (a.op === 'cd') { const g = T(r.sol); G = [g]; foto('cd'); return g; }
    if (a.op === 'pal') { if ([...r.sol].reverse().join('') !== r.sol) no('non è un palindromo'); const g = T(r.sol); G = [g]; foto('let', { pal: 1 }); G = [[...g].reverse()]; foto('pal'); return G[0]; }
    if (a.op === 'lit') return va(x[0], V);
    no(`operazione sconosciuta: ${a.op}`);
  };
  const g = va(r.a, r.sol); if (S(g) !== r.sol) no(`viene ${S(g)}`); return { passi, segni };
}
// ---- le regole classiche: definizione a un capo, gioco che regge, niente parole in più
const CERNIERE = new Set('for|to|in|is|are|and|but|with|by|from|as|of|on|at|has|gets|using|that’s|’s|’|to become|seen in|gives|makes|becomes|finds|showing'.split('|')), GIUNTE = new Set('with|and|after|before|by|given|needing|to meet|meets|next to|on|’s|,'.split('|')), NOMI = new Set(['dover', 'easter', 'macs']);
const UTILI = { ana: 'i', rev: 'i', hid: 'i', ini: 'i', fin: 'i', dis: 'i', tes: 'i', cod: 'i', cuo: 'i', in: 'i', sub: 'i', hom: 'i', pal: 'i' };
export function controlla(r, D, { note = true } = {}) {
  const E = [], P = r.P, pieni = P.filter(p => p.k), k = pieni.map(p => p.k), O = ops(r.a), usati = foglie(r.a), mat = k.filter(x => /[1-9]/.test(x));
  for (const p of P) if (!p.k && /[a-z0-9]/i.test(p.t)) E.push(`parola senza compito: ${p.t.trim()}`);
  if (O[0] === 'lit') { if (k.includes('d') || k.includes('l')) E.push('in una &lit tutta la frase è definizione'); } else if (O[0] !== 'dd') { if (k.filter(x => x === 'd').length !== 1) E.push('serve una definizione sola'); else if (k[0] !== 'd' && k.at(-1) !== 'd') E.push('la definizione deve stare all’inizio o alla fine'); }
  const di = O.filter(o => UTILI[o]).length, ci = k.filter(x => x === 'i').length; if (di && !ci) E.push('manca il segnale'); if (!di && ci) E.push('un segnale che non serve'); if (ci < (O.filter(o => UTILI[o] && o !== 'pal').length)) E.push('meno segnali che operazioni');
  if (mat.length !== new Set(mat).size) E.push('due pezzi con lo stesso numero'); if (O[0] !== 'cd' && O[0] !== 'pal') for (const n of mat) if (usati.filter(f => f.n === n).length !== 1) E.push(`il pezzo ${n} va usato una volta sola`);
  for (const p of pieni) { if (p.k === 'l' && !CERNIERE.has(p.t.toLowerCase())) E.push(`cerniera insolita: ${p.t}`); if (p.k === 'c' && !GIUNTE.has(p.t.toLowerCase())) E.push(`accostamento insolito: ${p.t}`); if (p.k === 'c' && !O.includes('cha')) E.push(`parola in più: ${p.t}`); }
  // la cerniera sta fra definizione e gioco
  for (let i = 0; i < pieni.length; i++) if (pieni[i].k === 'l' && O[0] !== 'dd' && O[0] !== 'cd') { let di = pieni.findIndex(p => p.k === 'd'); if (Math.abs(di - i) !== 1) E.push(`la cerniera ${pieni[i].t} non tocca la definizione`); }
  // ordine dei pezzi in fila
  const fila = (a) => { if (a.op === 'cha') { const p = a.x.map(y => Math.min(...foglie(y).map(f => pieni.findIndex(q => q.k === f.n)))); const giu = p.every((x, i) => !i || x > p[i - 1]), dopo = pieni.some(q => q.k === 'c' && /^after$/i.test(q.t)); if (dopo ? giu : !giu) E.push('i pezzi non sono nell’ordine detto dalla frase'); } a.x?.forEach(fila); }; fila(r.a);
  // il segnale tocca il suo materiale
  const attacco = a => { if (UTILI[a.op] && a.op !== 'pal' && a.op !== 'sub') { const L = foglie(a).map(f => pieni.findIndex(q => q.k === f.n)); if (!L.some(p => pieni[p - 1]?.k === 'i' || pieni[p + 1]?.k === 'i')) E.push('il segnale è lontano dal suo materiale'); } a.x?.forEach(attacco); }; attacco(r.a);
  if (parole(r.testo).includes(r.sol)) E.push('la soluzione è scritta nella definizione'); if (r.testo.length > 64) E.push('definizione troppo lunga'); if (parole(r.testo).length < 2) E.push('definizione troppo corta');
  for (const f of usati) if (f.w) { const t = piana(r.P.find(p => p.k === f.n)?.t || ''); if (f.w === r.sol && r.a.op !== 'let') E.push('il gioco usa la soluzione stessa'); if (f.w === t) E.push(`${f.w} è già scritto: basta il numero`); if (f.w.length < 3 ? !SIGLE.some(s => s[0].toLowerCase() === f.w) && !D?.per.has(f.w) : D && !D.ha(f.w) && !NOMI.has(f.w) && !SIGLE.some(s => s[0].toLowerCase() === f.w)) E.push(`${f.w} non è una parola o una sigla nota`); if (note && !r.N[f.n]) E.push(`manca la spiegazione del pezzo ${f.n}`); }
  if (O[0] === 'dd' && note && (!r.N[1] || !r.N[2])) E.push('mancano le spiegazioni delle due definizioni'); if (note && (!r.N.d || !r.it)) E.push('mancano la traduzione o il senso della soluzione');
  if (D && !D.ha(r.sol) && !['spain', 'rome'].includes(r.sol)) E.push('soluzione che non è nel dizionario');
  try { smonta(r); } catch (e) { E.push(e.message); } return E;
}
// ---- schemi alla britannica
export function posti(s) { const G = s.split('/'), n = G.length, V = []; for (const o of [1, 0]) for (let a = 0; a < n; a++) { let p = []; for (let b = 0; b <= n; b++) { const x = o ? b : a, y = o ? a : b; if (b < n && G[y][x] !== '#') p.push(y * n + x); else { if (p.length > 1) V.push({ o, p }); p = []; } } } const nere = G.join(''), num = {}; let k = 0; for (let i = 0; i < n * n; i++) if (V.some(v => v.p[0] === i)) num[i] = ++k; return { n, nere, V: V.map(v => ({ ...v, num: num[v.p[0]] })).sort((a, b) => b.o - a.o || a.num - b.num), num }; }
export function monta(z) {
  const q = posti(z.s), R = (Array.isArray(z.d) ? z.d : z.d.trim().split('\n')).map(leggi), sol = Array(q.n * q.n).fill(null), E = []; if (R.length !== q.V.length) throw new Error(`${z.id}: ${R.length} definizioni per ${q.V.length} posti`);
  q.V.forEach((v, i) => { const r = v.r = R[i]; if (r.sol.length !== v.p.length) E.push(`${r.sol}: servono ${v.p.length} lettere`); v.p.forEach((c, k) => { if (sol[c] && sol[c] !== r.sol[k]) E.push(`${r.sol} non incrocia alla casella ${c}`); sol[c] = r.sol[k]; }); });
  if ([...q.nere].reverse().join('') !== q.nere) E.push('schema non simmetrico'); for (const v of q.V) { const inc = v.p.filter(i => q.V.some(w => w !== v && w.p.includes(i))).length; if (inc * 2 < v.p.length) E.push(`${v.r.sol} ha meno di metà lettere incrociate`); if (v.p.length < 3) E.push('parola di due lettere'); }
  for (let i = 0; i < q.n * q.n; i++) if (q.nere[i] !== '#' && !q.V.some(v => v.p.includes(i))) E.push('casella isolata'); if (new Set(R.map(r => r.sol)).size !== R.length) E.push('parola doppia'); return { ...q, sol, E, id: z.id, liv: z.liv };
}
