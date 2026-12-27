// Mette insieme i testi italiani (testi.js) e i quattro file di lingue/, uno per lingua: stessa chiave, una riga per frase. Prova: node tests/lingue.mjs testalta
import { TESTI } from './testi.js'; import en, { voci as ven } from './lingue/en.js'; import de, { voci as vde } from './lingue/de.js'; import ru, { voci as vru } from './lingue/ru.js'; import zh, { voci as vzh } from './lingue/zh.js';
const per = t => new Map(t.trim().split('\n').map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; })), L = { en: per(en), de: per(de), ru: per(ru), zh: per(zh) };
for (const l in L) for (const k of L[l].keys()) if (!(k in TESTI)) throw new Error(`lingue/${l}.js: ${k} non c’è in testi.js`);
export default Object.entries(TESTI).map(([k, it]) => it + Object.keys(L).map(l => L[l].has(k) ? `\n  ${l} ${L[l].get(k)}` : '').join('')).join('\n');
export const voci = { en: ven, de: vde, ru: vru, zh: vzh };
// le parole del calcio, portanti in tutto il gioco: si contano a parte
export const trama = '传球 传 对手 线 空地 队友 上场 射门 守门员 护球 抢球 防守 球衣'.split(' ');
