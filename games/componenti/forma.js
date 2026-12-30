// Disposizione dei pezzi: un albero di { o: 'H' affiancati | 'V' sovrapposti | 'E' uno dentro l'altro, p: [...] }; una foglia è un pezzo.
import { TESSERE } from './hanzi.js';
import { STRUTTURE, KANGXI, CINA, GIAPPONE, MEMORIA } from './strutture.js';
const PIU = { 玉: '𤣩', 竹: '𥫗', 足: '𧾷', 日: '曰', 月: '⺝⺼', 手: '龵', 羊: '⺷', 人: '𠆢', 牛: '⺧', 西: '覀', 己: '已巳', 示: '⺬', 匚: '匸', 儿: '𠒆', 彐: '⺕', 耂: '⺹', 食: '𩙿' };
export const BASE = {}, GRUPPI = {};
for (const t of TESSERE) { const [b, ...f] = [...t]; if (f.length) { GRUPPI[b] = f; for (const x of f) BASE[x] = b; } }
for (const b in PIU) { const k = BASE[b] || b; GRUPPI[k] ??= []; for (const x of PIU[b]) { BASE[x] = k; if (x !== k) GRUPPI[k].push(x); } }
export const base = c => BASE[c] || c;
const OP = { '⿰': ['H', 2], '⿱': ['V', 2], '⿲': ['H', 3], '⿳': ['V', 3] };
function leggi(s) { const L = [...s]; let i = 0; const f = () => { const c = L[i++]; if (c >= '⿰' && c <= '⿿') { const [o, n] = OP[c] || ['E', 2]; return { o, k: c, p: Array.from({ length: n }, f) }; } return c; }; return f(); }
const STR = {}, GREZZI = {}; for (const r of STRUTTURE.split('\n')) { const c = [...r][0]; GREZZI[c] = r.slice(c.length); }
export const strutture = c => STR[c] ??= GREZZI[c] ? GREZZI[c].split('/').map(leggi) : [];
export const foglie = t => !t ? [] : t.o ? t.p.flatMap(foglie) : [t];
// ogni pezzo si apre fino in fondo: così la stessa cosa fatta con pezzi grandi o piccoli dà la stessa scrittura
const MEMO = {};
function unisci(o, P) { if (o === 'E') return `E(${[...P].sort().join()})`; return `${o}(${P.map(x => x[0] === o && x[1] === '(' ? x.slice(2, -1) : x).join()})`; }
export function scrittura(t, prof = 0) {
  if (t.o) return unisci(t.o, t.p.map(x => scrittura(x, prof)));
  const b = base(t); if (MEMO[b]) return MEMO[b]; const S = !GRUPPI[b] && prof < 9 && strutture(b)[0]; return MEMO[b] = S ? scrittura(S, prof + 1) : b;
}
// tutte le scritture valide di un carattere; «larga» accetta anche chi mette accanto o sopra un pezzo che in parte abbraccia l'altro
export const scritture = c => [...new Set(strutture(c).map(t => scrittura(t)))];
const LARGO = { '⿸': [['V', 0], ['H', 0]], '⿺': [['H', 0]], '⿹': [['V', 0], ['H', 1]], '⿵': [['V', 0]], '⿶': [['V', 1]], '⿷': [['H', 0]] };
export const larghe = c => strutture(c).flatMap(t => (LARGO[t.k] || []).map(([o, gira]) => scrittura({ o, p: gira ? [t.p[1], t.p[0]] : t.p })));
export const sacco = s => (s.match(/[^HVE(),]/gu) || []).sort().join('');
// le tradizioni di pezzi. Nelle chiavi giapponesi alcune forme sono indicate da un carattere che le contiene
const GIA = { 化: '亻', 个: '人', 刈: '刂', 込: '辶', 尚: '小', 忙: '忄', 扎: '扌', 汁: '氵', 犯: '犭', 艾: '艹', 邦: '阝', 阡: '阝', 杰: '灬', 礼: '礻', 疔: '疒', 初: '衤', 買: '罒', 并: '丷', 乞: '𠂉', ハ: '八', マ: '龴', ヨ: '彐', '｜': '丨', ノ: '丿' }, TRATTI = new Set([...'丨丿丶亅㇒㇏乚㇉㇆𠃌㇇㇀乀乁〡⺀⺊〢𠃊𠄌𠃍㇄㇅㇈㇊㇋㇎']);
const ins = (L, tratti) => new Set(L.map(base).filter(c => tratti || !TRATTI.has(c)));
export const TRADIZIONI = { kangxi: ins([...KANGXI], 1), cina: ins([...CINA]), giappone: ins([...GIAPPONE].map(c => GIA[c] || c)), memoria: ins([...MEMORIA], 1), prima: ins(TESSERE.map(t => [...t][0])) };
TRADIZIONI.tutte = new Set([...TRADIZIONI.kangxi, ...TRADIZIONI.cina, ...TRADIZIONI.giappone, ...TRADIZIONI.memoria, ...TRADIZIONI.prima].filter(c => !TRATTI.has(c)));
// i modi di comporre un carattere con i pezzi di un insieme: prima con i più grandi, poi aprendone uno
export function modi(c, P, max = 5) {
  const riduci = (x, prof = 0) => { if (x.o) { const p = x.p.map(y => riduci(y, prof)); return p.includes(null) ? null : { ...x, p }; } const b = base(x); if (P.has(b)) return b; if (GRUPPI[b]) return null; const S = prof < 6 && strutture(x)[0]; return S ? riduci(S, prof + 1) : null; }, O = [], gia = new Set();
  const piano = t => { if (!t.o) return t; const p = t.p.map(piano); return t.o === 'E' ? { ...t, p } : { ...t, p: p.flatMap(x => x.o === t.o ? x.p : [x]) }; }, metti = t => { if (!t || !t.o) return; t = piano(t); const f = foglie(t); if (f.length > max || f.includes(c)) return; const k = JSON.stringify(t); if (!gia.has(k)) { gia.add(k); O.push(t); } };
  for (const S of strutture(c).slice(0, 2)) metti(riduci(S)); const t0 = O[0];
  if (t0) { const apri = (x, i) => { let n = -1; const f = y => { if (y.o) return { ...y, p: y.p.map(f) }; if (++n !== i || GRUPPI[y]) return y; const S = strutture(y)[0]; return S && riduci(S) || y; }; return f(x); }; for (let i = 0; i < foglie(t0).length; i++) metti(apri(t0, i)); } return O.slice(0, 4);
}
// mosse sull'albero. via = posizione ('' = tutto, '0.1' = secondo pezzo del primo), dove = s d a b (sinistra, destra, sopra, sotto) i (dentro) f (attorno)
export const abbraccia = (pz, t) => CIRC.has(pz) && !(typeof t === 'string' && CIRC.has(t));
const CIRC = new Set([...'囗门广疒辶廴厂尸走匚冂凵勹气户鬼风戈弋几耂虍𠂇麻麦是毛鬥⺆冖穴宀行衣飞九']);
export const prendi = (A, via) => via === '' ? A : via.split('.').reduce((t, i) => t.p[+i], A);
export function metti(A, via, dove, pz) {
  if (!A) return pz; const V = via === '' ? [] : via.split('.').map(Number), o = 'sd'.includes(dove) ? 'H' : 'ab'.includes(dove) ? 'V' : 'E', prima = 'saf'.includes(dove);
  const f = (t, V) => { if (V.length) { const [i, ...R] = V; if (!R.length && t.o === o && o !== 'E') { const p = [...t.p]; p.splice(prima ? i : i + 1, 0, pz); return { ...t, p }; } return { ...t, p: t.p.map((x, j) => j === i ? f(x, R) : x) }; } if (t.o === o && o !== 'E') return { ...t, p: prima ? [pz, ...t.p] : [...t.p, pz] }; const fuori = prima; return { o, p: fuori ? [pz, t] : [t, pz] }; }; return f(A, V);
}
export function togli(A, via) { if (via === '') return null; const V = via.split('.').map(Number), f = (t, [i, ...R]) => { if (R.length) return unito({ ...t, p: t.p.map((x, j) => j === i ? f(x, R) : x) }); const p = t.p.filter((_, j) => j !== i); return p.length > 1 ? { ...t, p } : p[0]; }, unito = t => t.o === 'E' ? t : { ...t, p: t.p.flatMap(x => x.o === t.o ? x.p : [x]) }; return f(A, V); }
// le mosse che costruiscono un albero, una alla volta: [via, dove, pezzo]
export function passi(t) { const O = [], primo = x => x.o ? primo(x.p[0]) : x, f = (x, via) => { if (!x.o) return; x.p.slice(1).forEach((y, i) => O.push([i && x.o !== 'E' && via !== '' ? (via ? via + '.' : '') + i : via, x.o === 'H' ? 'd' : x.o === 'V' ? 'b' : 'i', primo(y)])); x.p.forEach((y, i) => f(y, (via ? via + '.' : '') + i)); }; f(t, ''); return [['', 'i', primo(t)], ...O]; }
// dove sta ogni pezzo nel quadrato. ospite: come un pezzo abbraccia l'altro
const VERSO = { 囗: '⿴', 门: '⿵', 冂: '⿵', 几: '⿵', 风: '⿵', 冖: '⿱', 宀: '⿱', 穴: '⿱', 凵: '⿶', 匚: '⿷', 广: '⿸', 疒: '⿸', 厂: '⿸', 尸: '⿸', 户: '⿸', 耂: '⿸', 虍: '⿸', 𠂇: '⿸', 麻: '⿸', 辶: '⿺', 廴: '⿺', 走: '⿺', 鬼: '⿺', 是: '⿺', 麦: '⿺', 毛: '⿺', 九: '⿺', 勹: '⿹', 气: '⿹', 戈: '⿹', 弋: '⿹' };
const DENTRO = { '⿴': [.25, .22, .5, .56], '⿵': [.2, .3, .6, .66], '⿶': [.25, .04, .5, .66], '⿷': [.26, .2, .7, .6], '⿸': [.3, .32, .68, .66], '⿺': [.36, .04, .6, .66], '⿹': [.04, .34, .62, .62], '⿱': [.1, .36, .8, .62], '⿻': [.24, .28, .56, .56] };
const SX = { 人: '亻', 水: '氵', 手: '扌', 心: '忄', 言: '讠', 糸: '纟', 金: '钅', 食: '饣', 犬: '犭', 示: '礻', 衣: '衤', 足: '⻊', 牛: '牜', 玉: '王', 阝: '阝' }, DX = { 刀: '刂', 攵: '攵' }, SU = { 艹: '艹', 竹: '⺮', 爪: '爫', 网: '罒', 罒: '罒', 小: '⺌', 羊: '⺶' }, GIU = { 火: '灬', 心: '心', 水: '水' };
const stretto = c => typeof c === 'string' && (SX[c] || DX[c] || '彳丨犭阝冫忄丬'.includes(c)), basso = c => typeof c === 'string' && '艹⺮宀冖灬一亠竹火爪罒丷⺈龴小'.includes(c);
export function scatole(A, x = 0, y = 0, w = 1, h = 1) {
  const O = [], f = (t, x, y, w, h, via, posto, padre) => {
    if (!t.o) { const v = posto === 's' ? SX[t] : posto === 'd' ? DX[t] : posto === 'a' ? SU[t] : posto === 'b' ? GIU[t] : 0; O.push({ c: t, g: v || t, x, y, w, h, via, posto, padre }); return; } const giu = i => (via ? via + '.' : '') + i;
    if (t.o === 'E') { const k = VERSO[t.p[0]] || (t.k && t.k !== '⿻' && DENTRO[t.k] ? t.k : '⿻'), D = DENTRO[k]; if (k === '⿱') { f(t.p[0], x, y, w, h * .36, giu(0), 'o', 'E'); f(t.p[1], x + w * .04, y + h * .38, w * .92, h * .6, giu(1), 'i', 'E'); return; } f(t.p[0], x, y, w, h, giu(0), 'o', 'E'); { const q = O.at(-1), L = [[x, y, w, h * D[1]], [x, y, w * D[0], h], [x, y + h * (D[1] + D[3]), w, h * (1 - D[1] - D[3])], [x + w * (D[0] + D[2]), y, w * (1 - D[0] - D[2]), h]], r = L.sort((a, b) => Math.min(b[2], b[3]) - Math.min(a[2], a[3]))[0]; if (q.posto === 'o') q.presa = { x: r[0], y: r[1], w: r[2], h: r[3] }; } f(t.p[1], x + w * D[0], y + h * D[1], w * D[2], h * D[3], giu(1), 'i', 'E'); return; }
    const n = t.p.length, H = t.o === 'H', P = t.p.map((c, i) => H ? stretto(c) && (i === 0 && (SX[c] || '彳丨阝冫丬'.includes(c)) || i === n - 1 && (DX[c] || c === '阝')) ? .55 : 1 : basso(c) && (i === 0 || c === '火' || c === '一') ? .5 : c.o === 'V' ? 1.5 : 1), T = P.reduce((a, b) => a + b, 0); let q = 0;
    t.p.forEach((c, i) => { const r = P[i] / T; H ? f(c, x + w * q, y, w * r, h, giu(i), i === 0 ? 's' : i === n - 1 ? 'd' : 'm', 'H') : f(c, x, y + h * q, w, h * r, giu(i), i === 0 ? 'a' : i === n - 1 ? 'b' : 'm', 'V'); q += r; });
  }; if (A) f(A, x, y, w, h, '', 'x', ''); return O;
}
// dove si può lasciare il pezzo che si ha in mano, nel riquadro intero (0-1): il bordo vale per tutta la composizione, l'interno per i singoli pezzi
export const BORDO = .162;
export function zone(A, pz) {
  if (!A) return [{ via: '', dove: 'i', x: 0, y: 0, w: 1, h: 1 }]; const B = BORDO, C = 1 - 2 * B, O = [['a', B, 0, C, B], ['b', B, 1 - B, C, B], ['s', 0, B, B, C], ['d', 1 - B, B, B, C], ['f', 1 - B, 0, B, B]].map(([dove, x, y, w, h]) => ({ via: '', dove, x, y, w, h }));
  let host; for (let f of scatole(A, B, B, C, C)) {
    if (f.posto === 'o') { host = f; continue; } const Z = (dove, x, y, w, h) => O.push({ via: f.via, dove, x: f.x + f.w * x, y: f.y + f.h * y, w: f.w * w, h: f.h * h }), m = f.via.includes('.'), dentro = abbraccia(pz, f.c) ? 'f' : 'i';
    if (!f.padre) Z(dentro, 0, 0, 1, 1); else if (f.padre === 'E') { const o = host; f = { ...f, x: o.x, y: o.y, w: o.w, h: o.h }; Z('a', 0, 0, 1, .33); Z('s', 0, .33, .5, .34); Z('d', .5, .33, .5, .34); Z('b', 0, .67, 1, .33); }
    else if (f.padre === 'H') { const u = m && f.posto === 'd' ? .34 : 0; Z('a', 0, 0, 1 - u, 1 / 3); Z(dentro, 0, 1 / 3, 1 - u, 1 / 3); Z('b', 0, 2 / 3, 1 - u, 1 / 3); if (u) Z('d', 1 - u, 0, u, 1); }
    else { const u = m && f.posto === 'b' ? .34 : 0; Z('s', 0, 0, 1 / 3, 1 - u); Z(dentro, 1 / 3, 0, 1 / 3, 1 - u); Z('d', 2 / 3, 0, 1 / 3, 1 - u); if (u) Z('b', 0, 1 - u, 1, u); }
  } return O;
}
// un modo si propone solo se si può fare davvero con quelle zone; dà gli stati attraversati
export function strada(t) { let A = null; const O = []; for (const [via, dove, pz] of passi(t)) { if (A && !zone(A, pz).some(z => z.via === via && z.dove === dove)) return null; O.push({ A, via, dove, pz }); A = metti(A, via, dove, pz); } O.push({ A }); return O; }
