// Controlla le domande e misura quanto vince chi gioca in modi diversi (stesse regole del gioco, senza disegno)
import { DOMANDE as D, PERSONE } from './domande.js'; import * as R from './regole.js';
const r = () => Math.random(); r.shuffle = L => { L = [...L]; for (let i = L.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
let male = 0; const no = (...a) => { male++; console.log('NO', ...a); }; for (const d of D) { if (d.r.length < 5 || d.r.length > 8) no(d.id, 'risposte', d.r.length); if (d.r.some((x, i) => i && x[1] > d.r[i - 1][1])) no(d.id, 'ordine'); if (d.r.some(x => !(x[1] > 0 && x[1] <= PERSONE))) no(d.id, 'voti'); if (d.r.length + d.no.length < 12) no(d.id, 'parole', d.r.length + d.no.length); const T = [...d.r.map(x => x[0]), ...d.no]; if (new Set(T).size !== T.length) no(d.id, 'doppie'); for (const t of T) if (t.length > 24) no(d.id, 'lunga', t); }
if (new Set(D.map(d => d.id)).size !== D.length) no('id doppi');
if (R.testa(D[0], [{ k: 0 }]) !== 0 || R.testa(D[0], [{ k: 1 }]) !== null || R.testa(D[0], [{ k: -1 }, { k: 3 }]) !== 1 || R.testa(D[0], [{ k: 2 }, { k: 1 }]) !== 1 || R.testa(D[0], [{ k: -1 }, { k: -2 }]) !== null) no('faccia a faccia');
const TU = { 'a caso': (d, g, x) => { const L = g.filter(k => !x.includes(k)); return L[Math.floor(r() * L.length)]; }, 'come la gente': (d, g, x) => R.risponde(d, g, x, 4, r), 'ragiona': (d, g, x) => { const A = [0, 1, 2, 3].map(() => R.risponde(d, g, x, 3, r)); return A.sort((a, b) => R.voti(d, b) - R.voti(d, a) + (r() - .5) * 14)[0]; } };
for (const lv of [0, 1, 2]) for (const [nome, tu] of Object.entries(TU)) {
  const LI = R.LIVELLI[lv], N = 3000; let v = 0, f = 0, man = 0; const osa = { 'a caso': .35, 'come la gente': .5, ragiona: .65 }[nome];
  for (let n = 0; n < N; n++) { const p = [0, 0]; let m = 0; const Q = r.shuffle(D); for (; p[0] < R.META && p[1] < R.META; m++) {
    const d = Q[m], g = R.griglia(d, r), x = [], t = [], fa = (sq, i) => { const k = sq ? R.risponde(d, g, x, LI.fuori, r) : i % 3 ? R.risponde(d, g, x, 3.6, r) : tu(d, g, x); x.push(k); if (k >= 0) t.push(k); return k; };
    let sq = r() < osa ? 0 : 1, capo = null, i = 0; while (capo === null && x.length < 8) { const a = fa(sq, i); if (a === 0) capo = sq; else { const b = fa(1 - sq, i), w = R.testa(d, [{ k: a }, { k: b }]); if (w !== null) capo = w ? 1 - sq : sq; } i++; } capo ??= sq; let e = 0; while (e < 3 && !R.finito(d, t)) if (fa(capo, i++) < 0) e++; if (!R.finito(d, t)) if (fa(1 - capo, 0) >= 0) capo = 1 - capo; p[capo] += R.somma(d, t) * R.vale(m); }
    man += m; if (p[0] > p[1]) { v++; let s = 0; for (const d of r.shuffle(D).slice(0, 5)) { const g = R.griglia(d, r, 9), a = R.risponde(d, g, [], 3, r), b = tu(d, g, [a]); s += R.voti(d, a) + R.voti(d, b); } if (s >= LI.finale) f++; } }
  console.log(['facile', 'medio', 'difficile'][lv], nome.padEnd(14), 'vince', (v / N * 100).toFixed(0) + '%', '· finale superata', (f / v * 100).toFixed(0) + '%', '· manche', (man / N).toFixed(1));
}
console.log(male ? male + ' problemi' : D.length + ' domande a posto');
