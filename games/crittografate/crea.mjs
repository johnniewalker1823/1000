// Crea gli schemi (si usa solo con node): node crea.mjs quanti seme lato dati [ms] → righe su stdout. Un solo modo di completarli con TUTTE le forme del vocabolario, e nessun passo a indovinare.
import { NOTE, BUONE, TUTTE } from './vocabolario.mjs'; import { rng } from '../../js/util.js'; import { indice } from '../../js/crucigen.js'; import { griglia, riempi } from './forme.mjs';
import { perForma, corse, soluzioni, ragiona, fatica, scrivi } from './regole.js';
const [Q, seme, n, nd, ms] = process.argv.slice(2).map(Number), r = rng(seme), I = indice([...BUONE]), IN = perForma(NOTE), IT = perForma(TUTTE), fine = Date.now() + (ms || 100000), usi = {}, out = [], B = [], gira = c => r() < .5 ? c : c.map((_, i) => c[(i % n) * n + (i / n | 0)]); const st = { schemi: 0, doppie: 0, indovina: 0 };
while (out.length < Q && Date.now() < fine) {
  const vieta = Object.keys(usi).filter(w => usi[w] > 3), vive = B.filter(g => g.usi < 30), G = vive.length > 5 && r() < .85 ? r.pick(vive.sort((a, b) => b.ok / b.t - a.ok / a.t).slice(0, 24)) : { c: griglia(n, r, n < 10 ? 8 : 9, n < 10 ? .33 : n < 11 ? .38 : .43).c, ok: 0, t: 0, usi: 0 }; let q = null;
  for (let k = 0; k < 3 && !q; k++) { const g = gira(G.c); G.t++; q = riempi(I, g, n, r, vieta, 200); } if (!q) continue; if (!G.ok++) B.push(G); st.schemi++;
  const c = q, V = corse(c, n), L = [...new Set(c.filter(Boolean))], ord = r.shuffle([...L]), num = Object.fromEntries(ord.map((l, i) => [l, i + 1])), S = V.map(v => v.p.map(i => num[c[i]])), sol = Object.fromEntries(ord.map((l, i) => [i + 1, l])), conta = {}; for (const x of c) if (x) conta[x] = (conta[x] || 0) + 1;
  if (L.length < 13 ) continue;
  // lettere date: mai solo le più rare né tutte vocali; si provano più terne e si tiene quella con cui il ragionamento fila
  let m = null; const visti = new Set(); for (let t = 0; t < 14; t++) { const P = L.filter(l => conta[l] > 2), d = r.shuffle([...P]).slice(0, nd).sort(), k = d.join(''); if (visti.has(k) || d.every(x => 'aeiou'.includes(x)) && nd > 1) continue; visti.add(k); const dati = Object.fromEntries(d.map(l => [num[l], l])), P2 = ragiona(IN, S, dati, sol); if (!P2) { st.indovina++; continue; } const U = soluzioni(IT, S, dati, 2); if (U.length !== 1 || U.troppo) { st.doppie++; continue; } const f = fatica(P2); m = { d, f, passi: P2.length }; break; }
  if (!m) continue; for (const v of V) { const w = v.p.map(i => c[i]).join(''); if (w.length > 2) usi[w] = (usi[w] || 0) + 1; }
  G.usi++; out.push(m); console.log(scrivi({ n, c, num, dati: m.d, d: m.f.toFixed(2) }));
}
console.error(n, nd, 'tenuti', out.length, JSON.stringify(st), 'fatica', out.map(x => x.f).sort((a, b) => a - b).filter((_, i, A) => i % Math.ceil(A.length / 10) === 0).map(x => x.toFixed(1)).join(' '));
