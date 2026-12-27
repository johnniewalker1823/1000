// Riempie soluzioni.js: per ogni stanza e ogni insieme di rune con cui può capitare, almeno tre modi davvero diversi (nessuno contiene un altro).
// node games/rune/trova.mjs [id,id|-] [secondi in tutto] [quanti modi] [passi]   · RIFA=1 butta via quelle di prima
import { writeFileSync } from 'node:fs'; import { Mondo, rifai } from './mondo.js'; import { STANZE, NOTE } from './stanze.js'; import { cerca, chiave, pulita } from './cerca.js'; import VECCHIE from './soluzioni.js';
const [, , ids = '-', sec = 50, quanti = 4, passi = 3] = process.argv, t0 = Date.now(), S = { ...VECCHIE };
export const parti = k => k.split(',').flatMap(x => x.split('+')); const sotto = (a, b) => { const A = parti(a), B = parti(b); return A.length < B.length && A.every(x => B.includes(x)); }, minimi = K => K.filter(k => !K.some(j => sotto(j, k)));
const scrivi = () => writeFileSync(new URL('./soluzioni.js', import.meta.url), '// Trovate da trova.mjs, controllate da prova.mjs. [rune, x, y, x2, y2] in caselle\nexport default {\n' + Object.entries(S).map(([k, v]) => `  ${k}: [${v.map(L => '\n    ' + JSON.stringify(L.map(q => [[].concat(q[0]).join(' '), ...q.slice(1, 5)])).replace(/,null,null\]/g, ']')).join(',')}],`).join('\n') + '\n};\n');
const apri = L => L.map(([r, x, y, a = null, b = null]) => [Array.isArray(r) ? r : r.split(' '), x, y, a, b, 1]);
const T = STANZE.filter(s => ids === '-' || ids.split(',').includes(s.id) || ids === 'a' + s.anno);
for (const st of T) {
  let L = [...(process.env.RIFA ? [] : S[st.id] || []), ...Object.values(st.sol).map(Q => Q.map(([r, x, y, a, b]) => [r, x + .5, y + .5, ...(a == null ? [] : [a + .5, b + .5])]))].map(apri).filter(Q => rifai(st, Q).fatta).map(Q => pulita(st, Q)); const K = new Map(); for (const Q of L) { const k = chiave(Q); if (!K.has(k) || K.get(k).length > Q.length) K.set(k, Q); }
  const conta = N => minimi([...K].filter(([, Q]) => Q.every(q => q[0].every(r => N.includes(r)))).map(x => x[0])), R = []; const NN = NOTE(st);
  for (const N of NN) { let giri = 0; while (conta(N).length < +quanti && Date.now() - t0 < sec * 1000 && giri++ < (+process.env.GIRI || 3)) { const { T: X } = cerca(st, N, { ms: Math.min(2500, sec * 1000 - Date.now() + t0), passi: +passi, seme: giri * 7 + (Date.now() % 997) }); for (const [k, Q] of X) if (!K.has(k) || K.get(k).length > Q.length) K.set(k, Q); } R.push(conta(N)); }
  const tieni = new Set(R.flat()); S[st.id] = [...K].filter(([k]) => tieni.has(k)).map(x => x[1]).sort((a, b) => a.length - b.length).slice(0, 14); if (!S[st.id].length) delete S[st.id]; scrivi(); console.log(R.every(x => x.length >= 3) ? 'ok' : '✗ ', st.anno, st.id, R.map(x => x.length + ' [' + x.slice(0, 5).join(' | ') + ']').join('  ')); if (Date.now() - t0 > sec * 1000) { console.log('fermo a', st.id); break; }
}
