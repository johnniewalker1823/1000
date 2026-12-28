// Mette insieme i testi italiani (testi.js) e i quattro file di lingue/, uno per lingua: stessa chiave, una riga per frase. Prova: node tests/lingue.mjs collegio
import { TESTI } from './testi.js'; import en, { voci as ven } from './lingue/en.js'; import de, { voci as vde } from './lingue/de.js'; import ru, { voci as vru } from './lingue/ru.js'; import zh, { voci as vzh } from './lingue/zh.js'; import { BRANI } from './repertorio.js';
const per = t => new Map(t.trim().split('\n').filter(Boolean).map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; })), L = { en: per(en), de: per(de), ru: per(ru), zh: per(zh) };
for (const l in L) for (const k of L[l].keys()) if (!(k in TESTI)) throw new Error(`lingue/${l}.js: ${k} non c’è in testi.js`);
// due chiavi con la stessa frase italiana usano la stessa traduzione
const viste = new Set(); export default Object.entries(TESTI).filter(([, it]) => !viste.has(it) && viste.add(it)).map(([k, it]) => it + Object.keys(L).map(l => L[l].has(k) ? `\n  ${l} ${L[l].get(k)}` : '').join('')).join('\n');
export const voci = { en: ven, de: vde, ru: vru, zh: vzh };
// i titoli dei brani e i nomi dei compositori restano come sono
export const fuori = BRANI.flatMap(b => [b.titolo, b.autore]);
// le parole della musica, portanti in tutto il gioco: si contano a parte
export const trama = '小提琴 小号 钢琴 音阶 节奏 乐谱 音符 演奏 乐器 乐队 琴 弓 和弦 评委 四重奏 大提琴 练琴 曲子 学院 旋律'.split(' ');
