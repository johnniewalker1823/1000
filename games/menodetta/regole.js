// Regole senza disegno, si provano con node (prova.mjs). Fonte del meccanismo: voce «Pointless» di Wikipedia in inglese.
//  · ogni risposta giusta vale tanti punti quanta più gente la dice, quella che nessuno dice vale zero, quella sbagliata cento; vince chi fa meno punti
//  · due manche a eliminazione con due giri ciascuna: nel secondo giro si risponde nell'ordine inverso, esce chi ha il totale più alto; poi la sfida a due, al meglio di tre
//  · finale: tre risposte in sessanta secondi, basta che una valga zero per vincere il montepremi; il montepremi cresce di 250 per ogni risposta da zero data prima, e se non si vince passa alla volta dopo, con mille in più
// Nostri: si gioca da soli e non in coppia, le risposte si scelgono da un tabellone, e i punti vengono dai conteggi dei sottotitoli invece che da un sondaggio.
export const LIVELLI = [{ sa: .3, no: .45, sec: 30 }, { sa: .45, no: .62, sec: 25 }, { sa: .62, no: .8, sec: 20 }];
export const PARTE = 1000, ZERO = 250, FINALE = 11;
// da 0 (la più rara dell'elenco) a 90 (la più comune), in proporzione a quante cifre ha il numero e non al numero stesso, altrimenti quasi tutto varrebbe zero
export const punti = (E, i) => { const v = E.si.map(x => x[1]), a = Math.min(...v), b = Math.max(...v); return Math.round(90 * Math.log((E.si[i][1] + 1) / (a + 1)) / Math.log((b + 1) / (a + 1))); };
// un tabellone: g giuste sparse fra comuni e rare, s sbagliate. zero (la finale): ce n'è per forza una da zero punti, e le altre sono quasi tutte rare
export function tavola(E, g, s, r, zero) {
  const L = E.si.map((x, i) => [i, punti(E, i)]).sort((a, b) => a[1] - b[1]), n = zero ? Math.max(g, Math.ceil(L.length * .6)) : L.length, scelte = new Set(); if (zero) scelte.add(0);
  for (let k = 0; k < g && scelte.size < Math.min(g, n); k++) { const a = Math.floor(k * n / g), b = Math.max(a + 1, Math.floor((k + 1) * n / g)); scelte.add(a + Math.floor(r() * (b - a))); }
  while (scelte.size < Math.min(g, n)) scelte.add(Math.floor(r() * n));
  const si = [...scelte].slice(0, g).map(k => ({ t: E.si[L[k][0]][0], p: L[k][1], n: E.si[L[k][0]][1] })), no = r.shuffle(E.no.map((_, i) => i)).slice(0, s).map(i => ({ t: E.no[i][0], p: 100, m: E.no[i][1] })); return r.shuffle([...si, ...no]);
}
// quello che crede chi gioca contro di noi: conosce più facilmente ciò che si sente spesso, e più nelle sue materie
export function crede(o, lv, forte, debole, r) { const L = LIVELLI[lv], b = (forte ? .13 : 0) - (debole ? .15 : 0); return o.m === undefined ? r() < Math.min(.98, L.sa + b + .6 * o.p / 90) ? 'si' : '?' : r() < Math.min(.95, L.no + b) ? 'no' : r() < .35 ? 'si' : '?'; }
export function scelta(T, prese, lv, chi, r) {
  const F = T.map((o, i) => i).filter(i => !prese.includes(i)), C = Object.fromEntries(F.map(i => [i, crede(T[i], lv, chi.forte, chi.debole, r)])), si = F.filter(i => C[i] === 'si'), q = F.filter(i => C[i] === '?');
  if (q.length && (!si.length || r() < chi.rischio * .25)) return q[Math.floor(r() * q.length)]; if (!si.length) return F[Math.floor(r() * F.length)];
  return si.map(i => [(T[i].m === undefined ? T[i].p : 20) + (r() - .5) * 36, i]).sort((a, b) => a[0] - b[0])[0][1];
}
export const materia = m => ({ mito: 'storia', letteratura: 'lingua', vita: 'casa' })[m] || m;
