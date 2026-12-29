// Come si uniscono le parole nella recitazione del Ṛgveda, con l'accento. Provato su tutto il testo vero (prova in tests, dati VedaWeb).
// Una parola è una fila di suoni {s, a}: a = 0 senza accento, 1 udātta, 2 svarita che non dipende da un udātta prima.
const VO = new Set(['a', 'ā', 'i', 'ī', 'u', 'ū', 'r̥', 'r̥̄', 'l̥', 'e', 'o', 'ai', 'au']);
export const vocale = x => VO.has(x?.s);
export function leggi(w) {
  const g = w.normalize('NFD').match(/[^\u0300-\u036f][\u0300-\u036f]*/g) || [], o = [];
  for (const c of g) {
    if (/^s\u0301/.test(c)) { o.push({ s: 'ś', a: 0 }); continue; } const a = c.includes('\u0301') ? 1 : c.includes('\u0300') ? 2 : 0, dop = c.includes('\u0308'), s = c.replace(/[\u0300\u0301\u0308]/g, '').normalize('NFC').replace('r̥', 'r̥'), p = o[o.length - 1];
    if (s === 'h' && p && /^[kgcjtdpbṭḍ]$/.test(p.s)) { p.s += 'h'; continue; }
    if ((s === 'i' || s === 'u') && p?.s === 'a' && !dop) { p.s += s; p.a = p.a || a; continue; }
    if (s === "'" || s === '’') { o.push({ s: 'ऽ', a: 0 }); continue; } o.push({ s, a });
  }
  return o;
}
const LU = { a: 'ā', i: 'ī', u: 'ū' }, br = v => ({ ā: 'a', ī: 'i', ū: 'u' })[v] || v, lungo = v => LU[v] || v;
const SON = new Set('g gh ṅ j jh ñ ḍ ḍh ṇ d dh n b bh m y r l v h ḷ'.split(' ')), NAS = { k: 'ṅ', ṭ: 'ṇ', t: 'n', p: 'm' }, VC = { k: 'g', ṭ: 'ḍ', t: 'd', p: 'b' };
const RF = new Set(['punaḥ', 'antaḥ', 'prātaḥ', 'svaḥ', 'ahaḥ', 'vadhaḥ', 'ūdhaḥ', 'sasvaḥ', 'sanutaḥ', 'suvaḥ', 'akaḥ', 'āvaḥ', 'bhāḥ', 'vāḥ', 'dvāḥ']), SA = new Set(['saḥ', 'eṣaḥ', 'syaḥ']);
export const nudo = P => P.map(x => x.s).join('');
// unisce due parole: torna la fila di suoni; ogni suono ricorda da quale delle due viene (w) e se il punto d'incontro è cambiato
export function unisci(A, B) {
  A = A.map(x => ({ ...x })); B = B.map(x => ({ ...x })); if (!A.length) return B; if (!B.length) return A;
  const f = A[A.length - 1], i = B[0], p = A[A.length - 2], tut = nudo(A), v = vocale(i), so = SON.has(i.s); const S = (n, x) => A.splice(A.length - n, n, ...x);
  if (f.s === 'ḥ') {
    if (RF.has(tut) && (v || so)) { if (i.s === 'r') { S(2, [{ ...p, s: lungo(p.s) }]); } else f.s = 'r'; }
    else if (SA.has(tut) && !v) S(1, []);
    else if (p.s === 'a') { if (i.s === 'a') return abhi(A, B, { ...p, s: 'o' }, 2); if (v) S(1, []); else if (so) S(2, [{ ...p, s: 'o' }]); else sib(f, i); }
    else if (p.s === 'ā') { if (v || so) S(1, []); else sib(f, i); }
    else if (i.s === 'r') S(2, [{ ...p, s: lungo(p.s) }]); else if (v || so) f.s = 'r'; else sib(f, i);
  } else if (f.s === 'm') { if (!v) f.s = 'ṁ'; }
  else if (f.s === 'n') {
    if (v) { if (p.s === 'ā') S(1, [{ s: 'm̐', a: 0 }]); else if (p.s === 'ī' || p.s === 'ū' || p.s === 'r̥̄') S(1, [{ s: 'm̐', a: 0 }, { s: 'r', a: 0 }]); else if (['a', 'i', 'u', 'r̥'].includes(p.s)) A.push({ s: 'n', a: 0 }); }
    else if (i.s === 'j') f.s = 'ñ'; else if (i.s === 'c' || i.s === 'ch') f.s = 'ñ'; else if (i.s === 'ś') { f.s = 'ñ'; i.s = 'ch'; } else if (i.s === 'l') S(1, [{ s: 'l̐', a: 0 }]); else if (i.s === 's') A.push({ s: 't', a: 0 });
  } else if (f.s in VC) {
    if (f.s === 't' && 'c ch'.split(' ').includes(i.s)) f.s = 'c'; else if (f.s === 't' && i.s === 'j') f.s = 'j'; else if (f.s === 't' && i.s === 'l') f.s = 'l'; else if (f.s === 't' && i.s === 'ś') { f.s = 'c'; i.s = 'ch'; }
    else if (i.s === 'n' || i.s === 'm') f.s = NAS[f.s]; else if (i.s === 'h') { f.s = VC[f.s]; i.s = f.s + 'h'; } else if (v && f.s === 'ṭ') f.s = 'ḷ'; else if (v || so) f.s = VC[f.s];
  } else if (vocale(f) && v) {
    const una = (s, a) => { S(1, [{ s, a, fus: 1 }]); B.shift(); }, ac = f.a || i.a ? 1 : 0, b = br(f.s), c = br(i.s);
    if (b === 'a') { if (c === 'a') una('ā', ac); else if (c === 'i') una('e', ac); else if (c === 'u') una('o', ac); else if (c === 'r̥') f.s = 'a'; else if (i.s === 'e' || i.s === 'ai') una('ai', ac); else una('au', ac); }
    else if ((b === 'i' || b === 'u') && c === b) una(lungo(b), b === 'i' && f.s === 'i' && i.s === 'i' && f.a === 1 && !i.a ? 2 : ac);
    else if (b === 'i' || b === 'u' || b === 'r̥') { if (f.a && !i.a) i.a = 2; S(1, [{ s: { i: 'y', u: 'v', 'r̥': 'r' }[b], a: 0 }]); }
    else if ((f.s === 'e' || f.s === 'o') && i.s === 'a') return abhi(A, B, { ...f }, 1);
    else if (f.s === 'e') f.s = 'a'; else if (f.s === 'ai') f.s = 'ā'; else if (f.s === 'o') S(1, [{ s: 'a', a: f.a }, { s: 'v', a: 0 }]); else if (f.s === 'au') S(1, [{ s: 'ā', a: f.a }, { s: 'v', a: 0 }]);
  } else if (vocale(f) && i.s === 'ch' && f.s === br(f.s)) A.push({ s: 'c', a: 0 });
  return [...A.map(x => ({ ...x, w: 0 })), ...B.map(x => ({ ...x, w: 1 }))];
}
const sib = (f, i) => { if (i.s === 'c' || i.s === 'ch') f.s = 'ś'; else if (i.s === 't' || i.s === 'th') f.s = 's'; else if (i.s === 'ṭ') f.s = 'ṣ'; };
const abhi = (A, B, e, n) => { const a = B[0].a ? 1 : e.a ? 2 : 0; A.splice(A.length - n, n, { ...e, a }); B[0] = { s: 'ऽ', a: 0 }; return [...A.map(x => ({ ...x, w: 0 })), ...B.map(x => ({ ...x, w: 1 }))]; };
export function catena(W) { let o = []; W.forEach((w, k) => { const n = unisci(o, w), t = n.length; if (!k) return o = w.map(x => ({ ...x, w: 0 })); const c = n.map((x, j) => ({ ...x, w: x.w ? k : o[j]?.w ?? k - 1 })); o = c; }); return o; }
// il tono di ogni sillaba: g = grave (anudātta), u = alto (udātta), s = discendente (svarita), p = piano, dopo un discendente
export function toni(P) {
  const V = P.map((x, i) => vocale(x) ? i : -1).filter(i => i >= 0), T = []; let dopo = 0;
  V.forEach((i, k) => { const a = P[i].a, n = V[k + 1] !== undefined ? P[V[k + 1]].a : 0; let t; if (a === 1) { t = 'u'; dopo = 1; } else if (a === 2) { t = n ? 'k' : 's'; dopo = 2; } else if (n) { t = 'g'; dopo = 0; } else if (dopo === 1) { t = 's'; dopo = 2; } else if (dopo === 2) t = 'p'; else t = 'g'; T.push({ i, t }); });
  return T;
}
const DC = { k: 'क', kh: 'ख', g: 'ग', gh: 'घ', ṅ: 'ङ', c: 'च', ch: 'छ', j: 'ज', jh: 'झ', ñ: 'ञ', ṭ: 'ट', ṭh: 'ठ', ḍ: 'ड', ḍh: 'ढ', ṇ: 'ण', t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न', p: 'प', ph: 'फ', b: 'ब', bh: 'भ', m: 'म', y: 'य', r: 'र', l: 'ल', v: 'व', ś: 'श', ṣ: 'ष', s: 'स', h: 'ह', ḷ: 'ळ' };
const DV = { a: ['अ', ''], ā: ['आ', 'ा'], i: ['इ', 'ि'], ī: ['ई', 'ी'], u: ['उ', 'ु'], ū: ['ऊ', 'ू'], 'r̥': ['ऋ', 'ृ'], 'r̥̄': ['ॠ', 'ॄ'], 'l̥': ['ऌ', 'ॢ'], e: ['ए', 'े'], o: ['ओ', 'ो'], ai: ['ऐ', 'ै'], au: ['औ', 'ौ'] };
const SEG = { g: '॒', s: '॑' };
// in devanāgarī, una sillaba alla volta: [{t: testo, tono, w: parola, sp: spazio prima}]
// T: toni già decisi (serve quando si mostra solo un pezzo di una frase più lunga); segni = 0 toglie gli accenti
export function sillabe(P, T = new Map(toni(P).map(x => [x.i, x.t])), segni = 1) {
  const O = []; let pre = '', wp = null, sp = 0, inizio = 0;
  P.forEach((x, i) => {
    const prec = P[i - 1], nuova = i && prec.w !== x.w; if (nuova && (vocale(prec) || prec.s === 'ṁ' || prec.s === 'ḥ' || prec.s === 'm̐') && x.s !== 'ऽ' && !prec.fus) sp = 1; if (wp === null) { wp = x.w; inizio = i; }
    if (vocale(x)) { const t = T.get(i); let s = pre ? pre + DV[x.s][1] : DV[x.s][0], j = i; const q = P[i + 1]; if (q && ['ṁ', 'ḥ', 'm̐'].includes(q.s)) { s += { ṁ: 'ं', ḥ: 'ः', 'm̐': 'ँ' }[q.s]; j++; } if (!segni) ; else if (t === 'k') { const L = x.s === br(x.s) && !['e', 'o', 'ai', 'au'].includes(x.s); s = L ? s + '१॒॑' : s.replace(/(.)$/u, '$1') + '॒३॒॑'; } else s += SEG[t] || ''; O.push({ t: s, tono: t, w: wp, sp, da: inizio, a: j }); pre = ''; wp = null; sp = 0; }
    else if (x.s === 'ऽ') { if (O.length) { O[O.length - 1].t += 'ऽ'; O[O.length - 1].a = i; } else pre += 'ऽ'; wp = null; }
    else if (['ṁ', 'ḥ', 'm̐'].includes(x.s)) wp = null;
    else if (x.s === 'l̐') pre += 'ल्ँ';
    else { const n = P[i + 1]; pre += DC[x.s] || '?' + x.s; if (!n || !vocale(n)) { pre += '्'; if (!n || !P.slice(i + 1).some(vocale)) { if (n) return; O.push({ t: pre, coda: 1, w: wp, sp, da: inizio, a: i, tono: '' }); pre = ''; } } }
  });
  return O;
}
export const deva = P => sillabe(P).map(x => (x.sp ? ' ' : '') + x.t).join('');
// in lettere latine, con gli accenti
const AC = { 1: '\u0301', 2: '\u0300' };
export const latino = P => P.map((x, i) => { let s = x.s === 'ऽ' ? '’' : x.s; if (x.a && vocale(x)) s = (s.length > 1 && /^a[iu]/.test(s) ? s[0] + s[1] + AC[x.a] : s.normalize('NFD') + AC[x.a]).normalize('NFC'); return (i && P[i - 1].w !== x.w && !P[i - 1].fus ? ' ' : '') + s; }).join('');
