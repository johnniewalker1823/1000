// Le definizioni della ruota, divise in sette file: da testo a elenco { l lettera, c contiene, g grado, w giusta, s sbagliate, d definizione }
import a from './p1.js'; import b from './p2.js'; import c from './p3.js'; import d from './p4.js'; import e from './p5.js'; import f from './p6.js'; import g from './p7.js';
export const leggi = t => { const L = []; let k = null; for (const r of t.split('\n')) { const m = r.match(/^=([A-Z])(\+?)([123])$/); if (m) { k = { l: m[1].toLowerCase(), c: m[2] ? 1 : 0, g: +m[3] }; continue; } const p = r.split('|'); if (k && p.length === 5) L.push({ ...k, w: p[0], s: p.slice(1, 4), d: p[4] }); } return L; };
export const DEFINIZIONI = [a, b, c, d, e, f, g].flatMap(leggi);
