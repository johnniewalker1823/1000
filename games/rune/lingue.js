// Mette insieme i testi italiani (testi.js) e i quattro file di lingue/, uno per lingua: stessa chiave, una riga per frase. Prova: node tests/lingue.mjs rune
import { TESTI } from './testi.js'; import { CAST } from './cast.js';
import en, { voci as ven } from './lingue/en.js'; import de, { voci as vde } from './lingue/de.js'; import ru, { voci as vru, nomi as nru } from './lingue/ru.js'; import zh, { voci as vzh, nomi as nzh, pinyin } from './lingue/zh.js';
const per = t => new Map(t.trim().split('\n').filter(Boolean).map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; })), L = { en: per(en), de: per(de), ru: per(ru), zh: per(zh) };
for (const l in L) for (const k of L[l].keys()) if (!(k in TESTI)) throw new Error(`lingue/${l}.js: ${k} non c’è in testi.js`);
const N = CAST.map((x, i) => ({ it: x.n, en: x.n, de: x.n, ru: nru.split(' ')[i], zh: nzh.split(' ')[i], p: pinyin.split(' ')[i] }));
export default Object.entries(TESTI).map(([k, it]) => it + Object.keys(L).map(l => L[l].has(k) ? `\n  ${l} ${L[l].get(k)}` : '').join('')).join('\n') + '\n' + N.map(x => `${x.it}\n  en ${x.en}\n  de ${x.de}\n  ru ${x.ru}\n  zh ${x.zh}`).join('\n');
const nomi = l => N.map(x => `${x[l]}=${x.it}${l === 'zh' ? '|' + x.p : ''}`).join('; ') + '; ';
export const voci = { en: nomi('en') + ven, de: nomi('de') + vde, ru: nomi('ru') + vru, zh: nomi('zh') + vzh };

// le parole portanti di una scuola di magia, oltre il livello 4 cinese: tornano di continuo e si imparano giocando
export const trama = '石头 符文 魔法 魔法师 钟 水晶 轮子 树枝 磨坊 宝石 符号 火盆 铁板 绳子 重量 水池 洞 花房 台阶 灭 灭掉 篮子 狐狸 小灰 黑暗 碰到 刺 打破 墙 手指 圈 呼吸 点火 龙 灯塔'.split(' ');
