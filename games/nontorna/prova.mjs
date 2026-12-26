// Controllo dei casi e partite simulate: node games/nontorna/prova.mjs [elenco]
import { CASI, caselle, inizio, vale, altroFatto, smentisci, puoComporre, proponi, seme, COSTO } from './logica.js';
let ko = 0; const no = (c, t) => { ko++; console.log(c.id, t); }, ids = new Set();
for (const c of CASI) {
  if (ids.has(c.id)) no(c, 'id doppio'); ids.add(c.id); const n = c.f.length; if (n < 4 || n > 6) no(c, `${n} fatti`); if (c.i.length !== 4) no(c, `${c.i.length} ipotesi`);
  c.i.forEach(([t, L, p]) => { if (!L.length || L.some(f => f < 0 || f > n) || !p) no(c, 'ipotesi senza fatto valido: ' + t); if (t.length > 74) no(c, 'ipotesi lunga: ' + t); });
  const K = caselle(c); if (K.length !== 3) no(c, 'caselle'); K.forEach(k => { if (k.voci.length < 3) no(c, 'poche voci: ' + k.n); k.voci.forEach(v => { if (!v.ok && !(v.f >= 0 && v.f <= n)) no(c, 'pezzo senza fatto: ' + v.t); if (v.t.length > 62) no(c, 'pezzo lungo ' + v.t); }); if (new Set(k.voci.map(v => v.t)).size !== k.voci.length) no(c, 'voci uguali'); });
  // con quanti fatti si possono già scartare due ipotesi
  let m = 0; while (c.i.filter(x => x[1].some(f => f <= m)).length < 2) m++; if (m > 4) no(c, `due ipotesi solo dopo ${m} fatti`);
  for (const t of [c.x, ...c.f.flat(), c.e]) if (/\bto do\b|undefined/.test(t)) no(c, t); if (c.x.length > 330) no(c, 'racconto lungo ' + c.x.length); if (c.e.length > 330) no(c, 'finale lungo ' + c.e.length);
}
console.log(CASI.length, 'casi:', [1, 2, 3].map(d => CASI.filter(c => c.d === d).length).join(' + '), '| combinazioni per caso', Math.min(...CASI.map(c => caselle(c).reduce((a, k) => a * k.voci.length, 1))), '-', Math.max(...CASI.map(c => caselle(c).reduce((a, k) => a * k.voci.length, 1))));
const r = seme('prova'), pick = L => L[r() * L.length | 0];
const gioca = (c, come) => { const s = inizio(c), K = caselle(c); let g = 0;
  while (!s.fine && g++ < 300) { const A = c.i.map((_, i) => i).filter(i => !s.via[i]);
    if (come === 'caso') { if (!puoComporre(s) || (A.length && r() < .4)) { if (s.n < c.f.length && r() < .3) altroFatto(c, s); else if (A.length) smentisci(c, s, pick(A), r() * (s.n + 1) | 0); continue; } K.forEach((k, i) => { s.scelte[i] = pick(k.voci.map((_, j) => j).filter(j => !s.no[i].includes(j))); }); proponi(c, s); continue; }
    // ragiona: scarta ciò che i fatti noti escludono; compone quando ogni casella ha una voce sola possibile, altrimenti chiede
    const q = A.find(i => c.i[i][1].some(f => f <= s.n)); if (q !== undefined) { smentisci(c, s, q, c.i[q][1].find(f => f <= s.n)); continue; }
    const P = K.map((k, i) => k.voci.map((v, j) => j).filter(j => !s.no[i].includes(j) && (k.voci[j].ok || k.voci[j].f > s.n))), dubbi = P.reduce((a, x) => a * x.length, 1);
    if ((dubbi > 1 || !puoComporre(s)) && s.n < c.f.length) { altroFatto(c, s); continue; } P.forEach((x, i) => { s.scelte[i] = pick(x); }); proponi(c, s); }
  return [s.fine === 1, vale(s), s.n]; };
for (const come of ['caso', 'ragiona']) { let v = 0, p = 0, n = 0, t = 0; for (let k = 0; k < 40; k++) for (const c of CASI) { const [a, b, f] = gioca(c, come); t++; if (a) { v++; p += b; } n += f; } console.log(come, 'risolti', (v / t * 100).toFixed(1) + '%', 'punti medi', (p / v).toFixed(0), 'fatti', (n / t).toFixed(1)); }
if (process.argv[2]) for (const c of CASI) console.log(`\n## ${c.id} (${c.d}) ${c.t}\n${c.x}\n${c.f.map((f, i) => `${i + 1}. ${f[0]}`).join('\n')}\n${Object.entries(c.k).map(([n, k]) => n + ': ' + k.map(x => Array.isArray(x) ? `${x[0]} [${x[1]}]` : '*' + x).join(' / ')).join('\n')}`);
process.exit(ko ? 1 : 0);
