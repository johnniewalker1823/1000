// Le regole dei quesiti che si provano davvero. Solo logica, nessun disegno: ogni soluzione si verifica con node.
// Ogni motore: inizio(p) → stato JSON · mosse(p, s) → mosse possibili · fai(p, s, m) → { s, no: perché non si può } · vinto(p, s)
const pari = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const insiemi = (L, max) => { const o = []; const giu = (i, a) => { if (a.length) o.push(a); if (a.length < max) for (let j = i; j < L.length; j++) giu(j + 1, [...a, L[j]]); }; giu(0, []); return o; };
export const barca = {
  // chi: [{ n, r rema, p peso, t minuti }], posti, peso, tempo, viaggi (quelli che bastano); vieta: [[a, b, custode]], meno: [A, B], coppie: [[grande, piccolo]]
  inizio: p => ({ l: p.chi.map(() => 0), b: 0, v: 0, t: 0 }),
  carico(p, s, su) { if (!su.length) return 'La barca non parte vuota: serve qualcuno a bordo.'; if (su.length > p.posti) return `C’è posto per ${p.posti}.`; if (p.peso && su.reduce((a, i) => a + p.chi[i].p, 0) > p.peso) return `Troppo peso: al massimo ${p.peso} chili.`; if (!su.some(i => p.chi[i].r)) return p.nessuno || 'A bordo non c’è nessuno che sappia remare.'; },
  // chi litiga con chi, su una riva
  guaio(p, R) {
    for (const [a, b, g] of p.vieta || []) if (R.includes(a) && R.includes(b) && !R.includes(g)) return [a, b];
    if (p.meno) { const A = R.filter(i => p.meno[0].includes(i)), B = R.filter(i => p.meno[1].includes(i)); if (A.length && B.length > A.length) return R; }
    for (const [g, k] of p.coppie || []) if (R.includes(k) && !R.includes(g)) { const x = p.coppie.find(c => c[0] !== g && R.includes(c[0])); if (x) return [k, x[0]]; }
  },
  fai(p, s, su) { const c = this.carico(p, s, su); if (c) return { no: c }; const l = s.l.map((x, i) => su.includes(i) ? 1 - x : x), n = { l, b: 1 - s.b, v: s.v + 1, t: s.t + (p.tempo ? Math.max(...su.map(i => p.chi[i].t)) : 0) }; for (const q of [0, 1]) { const g = this.guaio(p, l.map((x, i) => x === q ? i : -1).filter(i => i >= 0)); if (g) return { s: n, no: 'guaio', g }; } return { s: n }; },
  mosse: (p, s) => insiemi(s.l.map((x, i) => x === s.b ? i : -1).filter(i => i >= 0), p.posti),
  vinto: (p, s) => s.l.every(x => x) && (!p.tempo || s.t <= p.tempo), chiave: s => s.l.join('') + s.b
};
export const travaso = {
  // cap, da (quantità di partenza), fonte (c'è acqua a volontà e si può svuotare), meta: numero in un recipiente qualsiasi, oppure elenco esatto
  inizio: p => ({ q: [...(p.da || p.cap.map(() => 0))], n: 0 }),
  fai(p, s, [a, b]) { const q = [...s.q]; if (a === -1) { if (q[b] === p.cap[b]) return { no: 'È già piena.' }; q[b] = p.cap[b]; } else if (b === -1) { if (!q[a]) return { no: 'È già vuota.' }; q[a] = 0; } else { const x = Math.min(q[a], p.cap[b] - q[b]); if (!q[a]) return { no: 'Quella da cui versi è vuota.' }; if (!x) return { no: 'Quella in cui versi è già piena.' }; q[a] -= x; q[b] += x; } return { s: { q, n: s.n + 1 } }; },
  mosse(p) { const o = []; p.cap.forEach((_, a) => { p.cap.forEach((_, b) => { if (a !== b) o.push([a, b]); }); if (p.fonte) o.push([-1, a], [a, -1]); }); return o; },
  vinto: (p, s) => Array.isArray(p.meta) ? pari(s.q, p.meta) : s.q.includes(p.meta), chiave: s => s.q.join()
};
export const clessidre = {
  // cap: minuti di ogni clessidra; meta: minuti da misurare fra «via» e «stop»
  inizio: p => ({ t: 0, r: p.cap.map(() => 0), via: -1, stop: -1, n: 0 }),
  fai(p, s, m) { const c = { ...s, r: [...s.r], n: s.n + 1 }; if (m === 'aspetta') { const V = s.r.filter(x => x > 0); if (!V.length) return { no: 'Nessuna sabbia scende: prima gira una clessidra.' }; const d = Math.min(...V); c.t += d; c.r = s.r.map(x => Math.max(0, x - d)); c.d = d; return { s: c }; } if (m === 'via') { if (s.via >= 0) return { no: 'Hai già cominciato.' }; if (p.subito && s.t > 0) return { no: 'Qui bisognava cominciare subito, al minuto zero. Riparti da capo.' }; c.via = s.t; return { s: c }; } if (m === 'stop') { if (s.via < 0) return { no: 'Non hai ancora cominciato.' }; c.stop = s.t; return { s: c }; } c.r[m] = p.cap[m] - s.r[m]; return { s: c }; },
  mosse: (p, s) => s.stop >= 0 ? [] : [...p.cap.map((_, i) => i), 'aspetta', ...(s.via < 0 ? p.subito && s.t ? [] : ['via'] : ['stop'])].filter(() => s.t <= Math.max(p.meta * 1.5, 30)),
  vinto: (p, s) => s.stop >= 0 && s.stop - s.via === p.meta, chiave: s => [s.t, s.r, s.via, s.stop].join('|')
};
export const strada = {
  // nodi: [[x, y, nome, figura]], archi: [[a, b, lunghezza]]; modo: 'archi' (ogni strada una volta), 'nodi' (ogni luogo una volta), 'breve' (arrivare con al massimo max), 'giusto' (arrivare con esattamente max), 'giro' (toccare i luoghi in tocca e tornare, al massimo max), 'postino' (tutte le strade, anche ripetute, e ritorno, al massimo max)
  inizio: p => ({ p: p.da === undefined ? [] : [p.da], e: [], l: 0 }), arco: (p, a, b, via = []) => p.archi.findIndex((e, i) => !via.includes(i) && (e[0] === a && e[1] === b || e[0] === b && e[1] === a)),
  usati: (p, s) => s.e,
  fai(p, s, b) { if (!s.p.length) return { s: { p: [b], e: [], l: 0 } }; const a = s.p.at(-1); if (a === b) return { no: 'Sei già lì.' }; if (this.arco(p, a, b) < 0) return { no: 'Non c’è una strada diretta fra questi due punti.' }; const k = this.arco(p, a, b, p.modo === 'archi' ? s.e : []); if (k < 0) return { no: 'Questa strada è già fatta.' }; const e = p.archi[k]; if ((p.modo === 'nodi' || p.modo === 'giusto') && s.p.includes(b)) return { no: 'Questo punto è già nel giro: si tocca una volta sola.' }; const l = s.l + (e[2] || 1); if (p.max && l > p.max) return { no: `Così la strada diventa ${l}: il limite è ${p.max}.` }; return { s: { p: [...s.p, b], e: [...s.e, k], l } }; },
  mosse: (p, s) => s.p.length ? p.archi.flatMap(e => e[0] === s.p.at(-1) ? [e[1]] : e[1] === s.p.at(-1) ? [e[0]] : []) : p.nodi.map((_, i) => i),
  vinto(p, s) { const z = s.p.at(-1); if (p.a !== undefined && z !== p.a) return false; switch (p.modo) { case 'archi': return s.p.length === p.archi.length + 1; case 'nodi': return s.p.length === p.nodi.length; case 'breve': return s.l <= p.max; case 'giusto': return s.l === p.max; case 'giro': return s.p.length > 1 && z === p.da && p.tocca.every(x => s.p.includes(x)); case 'postino': return z === p.da && new Set(this.usati(p, s)).size === p.archi.length; } },
  chiave(s, p) { return p.modo === 'breve' ? s.p.at(-1) + ':' + s.l : p.modo === 'giro' ? s.p.at(-1) + ':' + [...new Set(s.p)].sort() + ':' + s.l : p.modo === 'postino' ? s.p.at(-1) + ':' + [...new Set(this.usati(p, s))].sort() + ':' + s.l : p.modo === 'archi' ? s.p.at(-1) + ':' + [...s.e].sort((a, b) => a - b) : s.p.at(-1) + ':' + [...s.p].sort(); }
};
// un oggetto falso fra tanti: la bilancia risponde sempre nel modo peggiore possibile, così non si vince per fortuna
export const falsa = {
  // n oggetti, segno: 1 pesa di più, -1 pesa di meno, 0 non si sa; pesate; dire: bisogna anche dire se pesa di più o di meno
  inizio: p => ({ c: Array.from({ length: p.n }, (_, i) => p.segno ? [[i, p.segno]] : [[i, 1], [i, -1]]).flat(), h: [] }),
  esito: ([i, k], L, R) => L.includes(i) ? k : R.includes(i) ? -k : 0, // 1 scende la sinistra
  // si può ancora arrivare in fondo? Conta per specie: ignoti, forse pesanti, forse leggeri, sicuramente buoni
  classi(p, C) { const h = new Set(C.filter(c => c[1] > 0).map(c => c[0])), l = new Set(C.filter(c => c[1] < 0).map(c => c[0])); let u = 0, a = 0, b = 0; for (let i = 0; i < p.n; i++) h.has(i) && l.has(i) ? u++ : h.has(i) ? a++ : l.has(i) ? b++ : 0; return [u, a, b, p.n - u - a - b]; },
  basta(q, w, dire, memo = {}) {
    const [u, h, l, g] = q; if ((dire ? 2 * u + h + l : u + h + l) <= 1) return true; if (!w) return false; const k = q + ':' + w; if (memo[k] !== undefined) return memo[k]; let ok = false;
    for (let u1 = 0; u1 <= u && !ok; u1++) for (let u2 = 0; u2 <= Math.min(u - u1, u1 + 99) && !ok; u2++) for (let h1 = 0; h1 <= h && !ok; h1++) for (let h2 = 0; h2 <= h - h1 && !ok; h2++) for (let l1 = 0; l1 <= l && !ok; l1++) for (let l2 = 0; l2 <= l - l1 && !ok; l2++) { const a = u1 + h1 + l1, b = u2 + h2 + l2; if (!a && !b || Math.abs(a - b) > g || a < b) continue; const n = u + h + l + g;
      ok = this.basta([u - u1 - u2, h - h1 - h2, l - l1 - l2, 0].map((x, i, A) => i === 3 ? n - A[0] - A[1] - A[2] : x), w - 1, dire, memo) && this.basta([0, u1 + h1, u2 + l2, n - u1 - h1 - u2 - l2], w - 1, dire, memo) && this.basta([0, u2 + h2, u1 + l1, n - u2 - h2 - u1 - l1], w - 1, dire, memo); }
    return memo[k] = ok; },
  pesa(p, s, L, R) { if (!L.length || L.length !== R.length) return { no: L.length || R.length ? 'Metti lo stesso numero di pezzi su ogni piatto, altrimenti la pesata non dice niente.' : 'Prima metti qualcosa sui due piatti.' }; if (s.h.length >= p.pesate) return { no: 'Le pesate sono finite: adesso bisogna decidere.' }; const E = [1, -1, 0].map(e => [e, s.c.filter(c => this.esito(c, L, R) === e)]).filter(x => x[1].length), w = p.pesate - s.h.length - 1; E.sort((a, b) => (this.basta(this.classi(p, a[1]), w, p.dire) ? 1 : 0) - (this.basta(this.classi(p, b[1]), w, p.dire) ? 1 : 0) || b[1].length - a[1].length || b[0] ** 2 - a[0] ** 2); const [e, c] = E[0]; return { s: { c, h: [...s.h, [L, R, e]] }, e }; },
  // risposta: indice (e segno se serve). Vale solo se è l'unica possibilità rimasta
  giusta: (p, s, i, k) => s.c.every(c => c[0] === i && (!p.dire || c[1] === k)),
  // la mossa migliore, per la dimostrazione
  consiglia(p, s) { const w = p.pesate - s.h.length - 1, C = s.c, chi = i => C.filter(c => c[0] === i).map(c => c[1]), G = { u: [], h: [], l: [], g: [] }; for (let i = 0; i < p.n; i++) { const c = chi(i); (c.length === 2 ? G.u : c[0] > 0 ? G.h : c[0] < 0 ? G.l : G.g).push(i); } const memo = {}; let best = null;
    for (let u1 = 0; u1 <= G.u.length && !best; u1++) for (let u2 = 0; u2 <= Math.min(G.u.length - u1, u1) && !best; u2++) for (let h1 = 0; h1 <= G.h.length && !best; h1++) for (let h2 = 0; h2 <= G.h.length - h1 && !best; h2++) for (let l1 = 0; l1 <= G.l.length && !best; l1++) for (let l2 = 0; l2 <= G.l.length - l1 && !best; l2++) { const L = [...G.u.slice(0, u1), ...G.h.slice(0, h1), ...G.l.slice(0, l1)], R = [...G.u.slice(u1, u1 + u2), ...G.h.slice(h1, h1 + h2), ...G.l.slice(l1, l1 + l2)], d = L.length - R.length; if (!L.length && !R.length || Math.abs(d) > G.g.length) continue; (d > 0 ? R : L).push(...G.g.slice(0, Math.abs(d))); if ([1, -1, 0].every(e => this.basta(this.classi(p, C.filter(c => this.esito(c, L, R) === e)), w, p.dire, memo))) best = [L, R]; } return best; }
};
// pesi su tutti e due i piatti: l'oggetto sta a sinistra
export const pesi = { inizio: p => ({ l: p.pesi.map(() => 0) }), somma: (p, s) => [p.ogg + p.pesi.reduce((a, x, i) => a + (s.l[i] < 0 ? x : 0), 0), p.pesi.reduce((a, x, i) => a + (s.l[i] > 0 ? x : 0), 0)], vinto(p, s) { const [a, b] = this.somma(p, s); return a === b; },
  soluzioni(p) { const o = []; for (let k = 0; k < 3 ** p.pesi.length; k++) { const l = p.pesi.map((_, i) => Math.floor(k / 3 ** i) % 3 - 1); if (this.vinto(p, { l })) o.push(l); } return o; } };
// sinceri e bugiardi: i mondi possibili si provano tutti
export const ruoli = p => p.ruoli || ['Sincero', 'Bugiardo'];
export function mondi(p) { const n = p.chi.length, R = ruoli(p).length, o = []; for (let k = 0; k < R ** n; k++) { const t = Array.from({ length: n }, (_, i) => Math.floor(k / R ** i) % R); if (p.valido(t.map(x => R === 2 ? !x : x))) o.push(t); } return o; }
// ricerca della strada più corta, per tutti i motori a stati
export function risolvi(M, p, da = M.inizio(p), costo = 0) {
  if (costo) { const Q = [[0, da, []]], v = new Map(); while (Q.length) { Q.sort((a, b) => a[0] - b[0]); const [c, s, S] = Q.shift(), k = M.chiave(s, p); if (v.has(k) && v.get(k) <= c) continue; v.set(k, c); if (s.l.every(x => x)) return S; for (const m of M.mosse(p, s)) { const r = M.fai(p, s, m); if (!r.no) Q.push([r.s.t, r.s, [...S, m]]); } } return null; }
  const Q = [[da, []]], v = new Set([M.chiave(da, p)]); if (M.vinto(p, da)) return []; for (let i = 0; i < Q.length && i < 400000; i++) { const [s, S] = Q[i]; for (const m of M.mosse(p, s)) { const r = M.fai(p, s, m); if (r.no) continue; const k = M.chiave(r.s, p); if (v.has(k)) continue; v.add(k); if (M.vinto(p, r.s)) return [...S, m]; Q.push([r.s, [...S, m]]); } } return null;
}
export const MOTORI = { barca, travaso, clessidre, strada };
