// La soffiata: le regole, senza disegno. Lo stato G è tutto JSON.
// Un giro: notizie → carte → asta → apre → spia → vende → scopre. Le mosse di chi gioca e degli altri passano dalle stesse funzioni.
export const TITOLI = [
  { n: 'Cantiere', art: 'il', d: 'Cantiere navale di Portofiorito' }, { n: 'Vetreria', art: 'la', d: 'Vetreria Alta Valle' }, { n: 'Caffè', art: 'il', d: 'Torrefazione Moretta' },
  { n: 'Ferrovia', art: 'la', d: 'Ferrovia del Passo' }, { n: 'Cotone', art: 'il', d: 'Cotonificio Rivabella' }, { n: 'Miniera', art: 'la', d: 'Miniera di Montescuro' }];
export const MOSSE = { 5: [4, 3, 1, -2, -3], 6: [4, 3, 1, -1, -2, -3] };
export const SCALA = [0, 1, 3, 5, 8, 11, 15, 19, 24], TETTO = 12, PARTE = 5, SOLDI = 20, MAXC = 4;
export const POTERI = {
  cassa: { n: 'Cassa piena', d: 'Si parte con 6 monete in più.' },
  spese: { n: 'Conto aperto', d: 'Le carte spesa non si pagano.' },
  ultimo: { n: 'Ultima parola', d: 'Si vende sempre per ultimi, qualunque sia l’offerta.' },
  fonte: { n: 'Seconda fonte', d: 'Al secondo e al quarto giro si legge anche la soffiata di un’altra persona.' },
  scorta: { n: 'Vecchia azione', d: 'Si parte con un’azione in più, di un titolo a sorte.' },
  mano: { n: 'Mano larga', d: 'Si ricevono tre carte e se ne mettono due.' },
};
export const TIPI = {
  prudente: { n: 'non rischia', d: 'Non offre mai più di 8. Vende tutto ciò che non è sicuro di veder salire: se tiene un titolo, sa qualcosa di buono.' },
  raccoglie: { n: 'tiene tutto', d: 'Tiene ogni azione finché può. Vende solo se sa che un titolo scende: una sua vendita è quasi una notizia.' },
  finta: { n: 'fa finte', d: 'La sua prima offerta, se bassa, può essere una finta su un titolo che scende. Dalla seconda in poi, o sopra 3, fa sul serio.' },
  diretta: { n: 'salta in alto', d: 'Quando sa che un titolo sale, offre subito due gradini più del necessario. Se sale di un gradino solo, non sa niente di buono su quel mucchio.' },
  poco: { n: 'rilancia poco', d: 'Sale sempre di un gradino e torna sullo stesso mucchio finché gli conviene. Il mucchio su cui insiste contiene il suo titolo.' },
  segue: { n: 'guarda gli altri', d: 'Osserva offerte e vendite di tutti e ci si adegua. Le sue mosse raccontano spesso ciò che sanno gli altri.' },
};
export const segno = m => (m > 0 ? '+' : '−') + Math.abs(m);
export const valoreCarta = (c, pr) => c.t === 'a' ? c.q * pr[c.x] : c.t === 's' ? -c.n : 0;

export function nuova(r, chi, giri = 5) { // chi: [{ n, tipo, pot }], chi[0] è chi gioca
  const N = chi.length, K = N > 4 ? 6 : 5, tit = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, K);
  const G = { N, K, tit, max: giri, g: 0, primo: Math.floor(r() * N), pr: Array(K).fill(PARTE), P: chi.map(c => ({ ...c, soldi: SOLDI + (c.pot === 'cassa' ? 6 : 0), az: Array(K).fill(0) })), ev: [], sto: [] };
  G.P.forEach(p => { if (p.pot === 'scorta') r.shuffle([...Array(K).keys()]).slice(0, 1).forEach(x => p.az[x]++); });
  giro(G, r); return G;
}
function mazzo(r, K) { const M = []; for (let x = 0; x < K; x++) { for (let i = 0; i < 4; i++) M.push({ t: 'a', x, q: 1 }); M.push({ t: 'a', x, q: 2 }); } M.push({ t: 's', n: 2 }, { t: 's', n: 3 }, { t: 's', n: 3 }, { t: 's', n: 4 }, { t: 'f' }, { t: 'f' }); return r.shuffle(M); }
export function giro(G, r) {
  const { N, K } = G; G.g++; G.fase = 'notizie'; const X = r.shuffle([...Array(K).keys()]), M = r.shuffle([...MOSSE[K]]);
  G.mov = Array(K); X.forEach((x, i) => { G.mov[x] = M[i]; }); G.tip = X.slice(0, N); G.pub = [X[N]]; // un titolo a testa, uno pubblico; se ne avanza uno non lo sa nessuno
  G.sa = Array.from({ length: N }, () => []); // di chi si è letta la soffiata
  G.P.forEach((p, i) => { if (p.pot === 'fonte' && (G.g === 2 || G.g === 4)) G.sa[i].push((i + 1 + Math.floor(r() * (N - 1))) % N); });
  const Z = mazzo(r, K); let id = 0; const pesca = () => ({ ...Z.pop(), id: `${G.g}.${id++}` });
  G.lotti = Array.from({ length: N }, () => { let c = pesca(); while (c.t !== 'a') { Z.unshift(c); c = pesca(); } return { c: [{ ...c, da: -1 }], off: null }; });
  G.mani = G.P.map(p => Array.from({ length: p.pot === 'mano' ? 3 : 2 }, pesca)); G.ord = Array.from({ length: N }, (_, i) => (G.primo + i) % N); G.q = 0; G.posa = 0; G.offerte = Array(N).fill(0); G.aste = []; G.fatti = Array.from({ length: N }, () => []); G.L = null;
}
export const tocca = G => ['carte', 'asta', 'spia', 'vende'].includes(G.fase) ? G.fase === 'asta' ? G.chi : G.fase === 'spia' ? G.spie[0] : G.ord[G.q] : -1;
export function comincia(G) { G.fase = 'carte'; G.q = 0; }
// una carta della mano nel mucchio: la prima scoperta, la seconda coperta
export const cabe = (G, l) => G.lotti[l].c.length < MAXC;
export function metti(G, i, k, l) {
  if (G.fase !== 'carte' || tocca(G) !== i || !G.mani[i][k] || !cabe(G, l)) return false; const [c] = G.mani[i].splice(k, 1), cop = G.posa === 1; G.lotti[l].c.push({ ...c, da: i, cop }); G.ev.push({ k: 'metti', i, l, c: { ...c, cop } }); G.fatti[i].push({ k: 'metti', l, cop, id: c.id });
  if (++G.posa === 2) { G.posa = 0; G.mani[i] = []; if (++G.q === G.N) { G.fase = 'asta'; prossimo(G); } } return true;
}
const prossimo = G => { G.chi = G.ord.find(i => !G.lotti.some(l => l.off?.i === i)) ?? -1; if (G.chi < 0) G.fase = 'apre'; };
export const minimo = (G, l) => G.lotti[l].off ? G.lotti[l].off.g + 1 : 0;
export const puo = (G, i, l, g) => G.fase === 'asta' && G.chi === i && g >= minimo(G, l) && g < SCALA.length && SCALA[g] <= G.P[i].soldi;
export function offri(G, i, l, g) {
  if (!puo(G, i, l, g)) return false; const via = G.lotti[l].off?.i; G.lotti[l].off = { i, g }; G.offerte[i]++; G.fatti[i].push({ k: 'offre', l, g, vede: [...new Set(G.lotti[l].c.filter(c => c.t === 'a' && !c.cop).map(c => c.x))] }); G.ev.push({ k: 'offre', i, l, g, via });
  if (via != null) G.chi = via; else prossimo(G); return true;
}
// i mucchi si aprono: si paga, le azioni si mettono davanti a sé, le spese si pagano. L'ordine di vendita: chi ha offerto meno comincia
export function apri(G, l) {
  const L = G.lotti[l], i = L.off.i, p = G.P[i], paga = SCALA[L.off.g]; p.soldi -= paga; let sp = 0; for (const c of L.c) { c.cop = false; if (c.t === 'a') p.az[c.x] += c.q; if (c.t === 's' && p.pot !== 'spese') sp += c.n; } sp = Math.min(sp, p.soldi); p.soldi -= sp; L.preso = i; G.ev.push({ k: 'apre', i, l, paga, sp });
}
export function dopoApre(G) {
  G.spie = []; for (const L of G.lotti) for (const c of L.c) if (c.t === 'f') G.spie.push(L.off.i); const f = i => (G.P[i].pot === 'ultimo' ? 1000 : 0) + G.lotti.find(l => l.off.i === i).off.g * 10; const giroOrd = G.ord.slice(); G.ord = giroOrd.slice().sort((a, b) => f(a) - f(b) || giroOrd.indexOf(a) - giroOrd.indexOf(b)); G.q = 0; G.fase = G.spie.length ? 'spia' : 'vende';
}
export const spiabili = (G, i) => [...Array(G.N).keys()].filter(j => j !== i && !G.sa[i].includes(j));
export function spia(G, i, j) { if (G.fase !== 'spia' || G.spie[0] !== i || !spiabili(G, i).includes(j)) return false; G.sa[i].push(j); G.ev.push({ k: 'spia', i, j }); G.fatti[i].push({ k: 'spia', j }); G.spie.shift(); while (G.spie.length && !spiabili(G, G.spie[0]).length) G.spie.shift(); if (!G.spie.length) G.fase = 'vende'; return true; }
// (nella partita guidata nel primo giro non si compra ancora)
// si vendono titoli interi, quanti se ne vogliono, e si possono comprare fino a due azioni di un titolo solo, al prezzo di adesso
export const COMPRA = 2;
export const quante = (G, i, c, X = []) => c == null || X.includes(c) || G.guida && G.g === 1 ? 0 : Math.min(COMPRA, Math.floor((G.P[i].soldi + X.reduce((a, x) => a + G.P[i].az[x] * G.pr[x], 0)) / G.pr[c]));
export function vendi(G, i, X, c = null) {
  if (G.fase !== 'vende' || tocca(G) !== i) return false; const p = G.P[i]; X = X.filter(x => p.az[x] > 0); const nc = quante(G, i, c, X); if (c != null && !nc) return false; const V = X.map(x => ({ x, n: p.az[x], s: p.az[x] * G.pr[x] })); const tiene = p.az.map((n, x) => [x, n]).filter(([x, n]) => n && !X.includes(x));
  for (const v of V) { p.soldi += v.s; p.az[v.x] = 0; } const C = nc ? { x: c, n: nc, s: nc * G.pr[c] } : null; if (C) { p.soldi -= C.s; p.az[c] += nc; } G.fatti[i].push({ k: 'vende', V, C, tiene: tiene.map(([x, n]) => ({ x, n })) }); G.ev.push({ k: 'vende', i, V, C, tiene: tiene.map(t => t[0]) }); if (++G.q === G.N) G.fase = 'scopre'; return true;
}
// un titolo si muove. A 12 ogni azione diventa due e il prezzo si dimezza; a zero le azioni si perdono e il titolo riparte da 4
export function muovi(G, x) {
  const m = G.mov[x], da = G.pr[x]; let a = da + m, k = 'muove'; const n = G.P.map(p => p.az[x]); if (a <= 0) { k = 'crolla'; G.P.forEach(p => { p.az[x] = 0; }); G.pr[x] = 4; a = 0; } else if (a >= TETTO) { k = 'doppia'; G.P.forEach(p => { p.az[x] *= 2; }); G.pr[x] = Math.ceil(a / 2); } else G.pr[x] = a;
  G.ev.push({ k, x, m, da, a, pr: G.pr[x], n, chi: G.tip.indexOf(x) });
}
export const patrimonio = (G, i) => G.P[i].soldi + G.P[i].az.reduce((a, n, x) => a + n * G.pr[x], 0);
export function chiudi(G, r) { G.sto.push(G.P.map((_, i) => patrimonio(G, i))); G.primo = (G.primo + 1) % G.N; if (G.g >= G.max) { G.fase = 'finita'; return; } giro(G, r); }
