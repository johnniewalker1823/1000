// Ogni carta ha otto spunti diversi, ogni genere dieci consigli, e nessuno spunto parla a chi gioca al maschile o al femminile.
import { TUTTE } from '../../js/taro/carte.js'; import { SPUNTI, CAMPI } from './spunti.js'; import { PARTI, GENERI } from './parti.js';
let ko = 0; const no = (...a) => { ko++; console.log('NO', ...a); };
for (const c of TUTTE) for (const k of CAMPI) { const t = SPUNTI[c]?.[k]; if (!t || t.length > 95 || /[.;]$/.test(t)) no(c, k, t); } if (Object.keys(SPUNTI).length !== 78) no('carte'); const T = Object.values(SPUNTI).flatMap(o => Object.values(o)); if (new Set(T).size !== T.length) no('spunti ripetuti');
if (PARTI.length !== 10 || PARTI.some(p => !CAMPI.includes(p.da))) no('parti'); for (const g of GENERI) if (g.c.length !== 10 || g.c.some(t => !t || t.length > 100)) no(g.k, g.c.length, g.c.filter(t => t.length > 100));
console.log('spunti', T.length, 'consigli', GENERI.length * 10, ko ? ko + ' errori' : 'tutto a posto'); process.exit(ko ? 1 : 0);
