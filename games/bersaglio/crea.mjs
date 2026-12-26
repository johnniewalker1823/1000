// Propone schemi (solo node): node crea.mjs seme coppie falsePisteMin falsePisteMax quanti [file dei già fatti]. Ogni proposta si rilegge a mano prima di entrare in schemi.js.
import { readFileSync, existsSync } from 'node:fs'; import { rng } from '../../js/util.js'; import { vicine } from '../../js/vicine.js'; import { TUTTE } from '../crittografate/vocabolario.mjs';
import { COPPIE_, legami, finali, piana, inpiu, chiave } from './regole.js';
const [seme, K, fmin, fmax, Q] = process.argv.slice(2).map(Number), r = rng(seme), F = new Set(TUTTE), V = await vicine('it'), PM = new Map(V.w.map((w, i) => [piana(w), i])), sim = (a, b) => { const x = PM.get(piana(a)), y = PM.get(piana(b)); return x === undefined || y === undefined ? 0 : V.sim(x, y); };
const uP = {}, uW = {}, f0 = process.argv[7]; const no = existsSync('/tmp/no.txt') ? new Set(readFileSync('/tmp/no.txt', 'utf8').split(/\s+/)) : new Set();
if (f0 && existsSync(f0)) for (const x of readFileSync(f0, 'utf8').trim().split('\n').filter(Boolean)) { const [c, z] = x.split('|').slice(-2); for (const y of c.trim().split(' ')) { const [a, b] = y.split('-'); uP[chiave(a, b)] = 9; for (const w of [a, b]) uW[w] = (uW[w] || 0) + 1; } uW[z.trim()] = (uW[z.trim()] || 0) + 1; }
const cache = new Map(), fra = (a, b) => { const k = chiave(a, b); let v = cache.get(k); if (v === undefined) { const A = piana(a), B = piana(b); v = legami(a, b).length ? 1 : no.has(k) || inpiu(a, b) || F.has(A + B) || F.has(B + A) || sim(a, b) > .42 || A.length > 3 && B.length > 3 && A.slice(0, Math.max(4, Math.min(A.length, B.length) - 1)) === B.slice(0, Math.max(4, Math.min(A.length, B.length) - 1)) || A === B ? -1 : 0; cache.set(k, v); } return v; };
const TT = [...new Set(COPPIE_.flatMap(x => [x[1], x[2]]))]; let fatti = 0;
for (let g = 0; g < 4000 && fatti < Q; g++) {
  const C = [], W = [], nt = {}; let falsi = 0; const maxT = Math.ceil(K / 3) + (K > 7 ? 0 : 0);
  for (let t = 0; t < 400 && C.length < K; t++) {
    const x = r.pick(COPPIE_), [ty, a, b, k] = x; if (uP[k] || (uW[a] || 0) > 1 || (uW[b] || 0) > 1 || W.includes(a) || W.includes(b) || (nt[ty] || 0) >= maxT || W.some(w => piana(w) === piana(a) || piana(w) === piana(b))) continue; const L = W.flatMap(w => [fra(w, a), fra(w, b)]); if (L.includes(-1)) continue; const f = L.filter(x => x === 1).length; if (falsi + f > fmax) continue; if (!f && C.length > 1 && falsi < fmin && t < 330) continue; C.push(x); W.push(a, b); nt[ty] = (nt[ty] || 0) + 1; falsi += f; if (finali(W, null, 2).R.length !== 1 && W.length % 2 === 0 && false) break;
  }
  if (C.length < K || falsi < fmin || Object.keys(nt).length < 4) continue; let z = null; for (let t = 0; t < 300 && !z; t++) { const w = r.pick(TT); if (!(uW[w] > 0) && !W.includes(w) && W.every(y => fra(w, y) === 0) && W.filter(y => sim(w, y) > .2).length) z = w; } if (!z) continue;
  const T = r.shuffle([...W, z]), u = finali(T, null, 3); if (u.R.length !== 1 || T[u.R[0][0]] !== z) continue; fatti++;
  for (const x of C) { uP[x[3]] = 1; for (const w of [x[1], x[2]]) uW[w] = (uW[w] || 0) + 1; } uW[z] = 1;
  const fp = []; for (let i = 0; i < T.length; i++) for (const j of u.E[i]) if (j > i && !C.some(x => x[3] === chiave(T[i], T[j]))) fp.push(T[i] + '~' + T[j]); console.log(`${C.map(x => x[1] + '-' + x[2]).join(' ')}|${z}`); if (process.env.V) console.log('     ' + fp.join(' '));
}
console.error('fatti', fatti);
