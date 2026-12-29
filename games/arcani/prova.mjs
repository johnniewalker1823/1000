// node games/arcani/prova.mjs: ogni serata ha domande con una risposta sola, e le regole tornano
import { TAPPE, serata, distinti, testo } from './giro.js'; import { lettura, FONTI, ROVESCI } from '../../js/taro/letture.js'; import { TUTTE, MAGGIORI, etteilla } from '../../js/taro/carte.js'; import * as R from '../../js/taro/regole.js'; import { rng } from '../../js/util.js';
let e = 0, K = {}; const no = (...a) => { e++; if (e < 20) console.log('NO', ...a); };
if (new Set(TUTTE.map(etteilla)).size !== 78) no('numeri di Etteilla');
for (const c of MAGGIORI) { if (R.coppiaU(R.coppiaU(c)) !== c || R.coppiaC(R.coppiaC(c)) !== c) no('coppia', c); }
if (R.coppiaC('M11') !== 'M9' || R.coppiaC('M8') !== 'M10') no('Forza e Giustizia di Case', R.coppiaC('M11'), R.coppiaC('M8'));
for (const T of TAPPE) for (let s = 0; s < 400; s++) {
  const r = rng(TAPPE.indexOf(T) * 1000 + s), G = serata(r, T.id, { v: {}, e: s % 3 ? [] : ['M3:waite', 's5r:etteilla'] }, s % 4); if (G.Q.length < 10 || G.Q.length > 14) no(T.id, 'domande', G.Q.length);
  for (const q of G.Q) { K[T.id + ' ' + q.k] = (K[T.id + ' ' + q.k] || 0) + 1; const L = m => lettura(m, q.c, q.r && ROVESCI.includes(m));
    if (q.k === 'chi') { if (!G.L.includes(q.m)) no('chi assente'); for (const m of G.L) if (m !== q.m && L(m) && R.simili(testo(L(m)), testo(L(q.m)))) no('chi simile', q.c, m, q.m); }
    if (q.k === 'contra' && !(L(q.m).v === q.v && q.o.filter(m => L(m).v === q.v).length === 1)) no('contra', q);
    if (q.o && !q.o.includes(q.k === 'cosa' ? q.c : q.k === 'rip' || q.k === 'cop' ? q.g : q.m)) no('manca la giusta', q);
    if (q.o && new Set(q.o).size !== q.o.length) no('doppie', q); if (q.C && new Set(q.C).size !== q.C.length) no('carte doppie', q);
  }
}
console.log(Object.entries(K).map(([k, v]) => k + ' ' + v).join('\n')); console.log(e ? e + ' errori' : 'tutto a posto'); process.exit(e ? 1 : 0);
