// Quanto si vince giocando in modi diversi. p(grado) = quanto spesso si sa la risposta senza studiare
import { DOMANDE as D } from '../quindici/domande.js'; import { SANNO, MATERIE } from '../quindici/regole.js'; import * as R from './regole.js';
const r = () => Math.random(); r.pick = L => L[Math.floor(r() * L.length)]; r.shuffle = L => { L = [...L]; for (let i = L.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
const su = Math.min(.97, 1); for (const lv of [0, 1, 2]) for (const modo of ['lascia subito', 'sempre avanti', 'a caso sul quaderno', 'ragiona']) {
  let tot = 0, otto = 0, max = 0; const N = 4000; for (let g = 0; g < N; g++) {
    const m = r.pick(Object.keys(MATERIE).filter(x => x !== 'modi')), LI = R.LIVELLI[lv], V = [], sa = k => SANNO[D[k].g] + (1 - SANNO[D[k].g]) * .35, vince = 0; let f = 0, ok = 1; // un appassionato: sa di più della media nella sua materia
    for (; f < 8; f++) { const k = R.domanda(D, m, LI.sera[f], V, new Set(), r); V.push(k); if (r() > sa(k)) { ok = 0; break; } } if (!ok) { tot += f >= 5 ? R.GETTONE : 0; continue; } otto++; let som = R.SCALA[8];
    for (let w = 0; w < 4 && modo !== 'lascia subito'; w++) { const Q = R.quaderno(D, m, LI.sett[w], V, new Set(), r); if (Q.length < R.VOCI) throw Error(m); const so = new Map(Q.map(k => [k, r() < sa(k)])), st = modo === 'ragiona' ? [...Q].sort((a, b) => so.get(a) - so.get(b)).slice(0, LI.apre) : r.shuffle(Q).slice(0, LI.apre), p = k => st.includes(k) || so.get(k) ? .97 : .28, me = Q.reduce((a, k) => a + p(k), 0) / Q.length; if (modo === 'ragiona' && !R.conviene(w === 3 ? me ** 3 : me)) break; const C = w === 3 ? r.shuffle(Q).slice(0, 3) : [r.pick(Q)]; if (C.every(k => r() < p(k))) { som *= 2; if (w === 3) max++; } else { som = 0; break; } V.push(...C); }
    tot += som;
  } console.log(['facile', 'medio', 'difficile'][lv], modo.padEnd(20), 'media lire', Math.round(tot / N), '· otto su otto', (otto / N * 100).toFixed(0) + '%', '· cinque milioni', (max / N * 100).toFixed(1) + '%');
}
for (const m of Object.keys(MATERIE)) if (m !== 'modi') { const n = D.filter(d => d.m === m && !R.parla(d)).length; if (n < 40) console.log('poche voci', m, n); }
