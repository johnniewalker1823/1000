// Musica sempre nuova da ricordare a orecchio: frasi con melodia, controcanto, basso, arpeggio e accordi, variazioni quasi uguali, e domande.
import { audio } from './audio.js';
const { max, min, abs, floor } = Math, cp = x => JSON.parse(JSON.stringify(x));
export const LINEE = { mel: 'La melodia', basso: 'Il basso', contro: 'La seconda voce', arp: 'L’arpeggio', acc: 'Gli accordi' }, ORDINE = ['mel', 'basso', 'contro', 'arp'];
const MAGG = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
// giri per difficoltà dell'armonia: gradi (0 = tonica); con la settima, prestati e modulazioni ai livelli alti
const GIRI = [[[0, 4, 0, 0], [0, 3, 4, 0], [0, 4, 4, 0]], [[0, 3, 4, 0], [0, 5, 3, 4], [0, 3, 0, 4], [0, 4, 5, 3]], [[0, 5, 1, 4], [0, 2, 3, 4], [5, 3, 0, 4], [0, 1, 4, 0], [3, 4, 2, 5]], [[1, 4, 0, 5], [0, 5, 1, 4], [2, 5, 1, 4], [0, 3, 1, 4], [5, 1, 4, 0]]];
const RIT = [[[1, 1, 1, 1], [1, 1, 2], [2, 1, 1], [2, 2]], [[1, 1, 1, 1], [1, .5, .5, 2], [1.5, .5, 1, 1], [.5, .5, 1, 2], [1, 1, .5, .5, 1], [2, 1, 1]], [[.5, .5, .5, .5, 1, 1], [1.5, .5, .5, .5, 1], [.5, 1, .5, 1, 1], [.75, .25, 1, .5, .5, 1], [.5, .5, 1, .5, .5, 1], [1, .5, .5, .5, .5, 1]]];
const nota = (p, g) => p.t + 12 * floor(g / 7) + p.sc[(g % 7 + 7) % 7];
function accordo(p, c) { const L = [0, 2, 4, ...(c.s ? [6] : [])].map(k => nota(p, c.g + k) + (c.m || 0)); if (c.v) L[1] = L[0] + 4; return L; }
const STR = { mel: ['piano', 'pluck', 'lead'], basso: ['bass'], contro: ['pluck', 'piano', 'lead'], arp: ['pluck', 'piano'], acc: ['pad'] };
export function genera(r, { mel = 0, arm = 0, lin = 1, bat = 2 }) {
  const minore = r() < (mel ? .45 : .2), p = { t: r.int(57, 64), sc: minore ? MIN : MAGG, minore, bpm: [96, 104, 112][mel] + r.int(-6, 8), st: {}, B: [] }; for (const k in STR) p.st[k] = r.pick(STR[k]); if (p.st.contro === p.st.mel) p.st.contro = STR.contro.find(x => x !== p.st.mel); if (p.st.arp === p.st.mel) p.st.arp = STR.arp.find(x => x !== p.st.mel) || 'piano';
  const giro = r.pick(GIRI[arm]), giro2 = r.pick(GIRI[arm]), R = RIT[mel], rit = [r.pick(R), r.pick(R), r.pick(R)], forma = [0, 1, 0, 2]; let g = r.pick([0, 2, 4]), mot = [];
  for (let i = 0; i < bat; i++) {
    const ult = i === bat - 1, c = { g: ult && r() < .8 ? 0 : (floor(i / 4) % 2 ? giro2 : giro)[i % 4], s: arm > 2 || arm === 2 && r() < .35 ? 1 : 0, m: arm === 3 && floor(i / 4) % 2 ? 2 : 0 }; if (c.g === 4 && minore && arm) c.v = 1; const b = { c, L: {} }, ds = rit[forma[i % 4]], tr = c.m; let t = 0;
    // le battute che ritornano riprendono il disegno della prima, spostato sull'accordo nuovo
    const rip = i % 4 === 2 && mot.length && r() < .65; const N = [], giu = rip ? max(...mot) + c.g > 11 ? -7 : min(...mot) + c.g < -4 ? 7 : 0 : 0; ds.forEach((d, j) => { if (rip) g = c.g + mot[j] + giu; else { const forte = t % 2 === 0, salto = [2, 4, 7][mel]; if (forte) { const T = [-7, -5, -3, 0, 2, 4, 7, 9, 11].map(k => c.g + k).filter(k => k >= -3 && k <= 11 && abs(k - g) <= salto && (abs(k - g) > 0 || r() < .3)); g = T.length ? r.pick(T) : g; } else g = max(-3, min(11, g + r.pick(mel > 1 ? [-3, -2, -1, 1, 2, 3] : mel ? [-2, -1, -1, 1, 1, 2] : [-1, 1]))); } let m = nota(p, g) + tr; if (mel > 1 && t % 1 === .5 && r() < .18) m += r.pick([-1, 1]); N.push([t, d, m]); t += d; }); if (!rip && i % 4 === 0) { mot = N.map((_, j) => 0); let q = 0; N.forEach((n, j) => { for (let k = -4; k < 13; k++) if (nota(p, k) + tr === n[2]) q = k; mot[j] = q - c.g; }); }
    if (ult) { const fin = N.at(-1); fin[2] = nota(p, [0, 7].sort((x, y) => abs(nota(p, x) - fin[2]) - abs(nota(p, y) - fin[2]))[0]) + tr; if (c.g) fin[2] = accordo(p, c)[0] + 12 * (fin[2] - accordo(p, c)[0] > 6 ? 1 : 0); } b.L.mel = N;
    const A = accordo(p, c), rad = A[0] - 24 < 33 ? A[0] - 12 : A[0] - 24; if (lin > 1) b.L.basso = r.pick([[[0, 2, rad], [2, 2, rad + 7]], [[0, 1, rad], [1, 1, A[1] - A[0] + rad], [2, 2, rad + 7]], [[0, 1.5, rad], [1.5, .5, rad], [2, 2, rad + (r() < .5 ? 7 : 12)]]]);
    if (lin > 2) { b.L.contro = []; for (const q of [0, 2]) { const su = N.filter(n => n[0] <= q).at(-1)[2], L = A.flatMap(x => [x - 12, x]).filter(x => x < su - 2 && x > su - 14); b.L.contro.push([q, 2, L.length ? r.pick(L) : A[0] - 12]); } }
    if (lin > 3) b.L.arp = Array.from({ length: 8 }, (_, k) => [k / 2, .5, A[[0, 1, 2, 1, A.length - 1, 2, 1, 2][k]] + 12]); if (arm) b.L.acc = A.map(m => [0, 4, m > 62 ? m - 12 : m]); p.B.push(b);
  } p.lin = [...ORDINE.slice(0, lin), ...(arm ? ['acc'] : [])]; p.arm = arm; p.mel = mel; return p;
}
export const pezzo = (p, a, n = 1, linee) => ({ ...p, B: p.B.slice(a, a + n), lin: linee || p.lin });
const firma = p => JSON.stringify(p.B.map(b => p.lin.map(k => b.L[k])));
// una variazione quasi uguale: dove = battuta, linea = quale parte. Più è difficile, più la nota è vicina
export function muta(r, p0, i, k = 'mel', liv = 0) {
  for (let q = 0; q < 40; q++) {
    const p = cp(p0), b = p.B[i], N = b.L[k]; if (!N) return p;
    if (k === 'acc') { const G = [0, 1, 2, 3, 4, 5].filter(g => abs(g - b.c.g) !== 0 && (liv < 2 ? abs(g - b.c.g) !== 2 : true)); b.c = { ...b.c, g: r.pick(G), v: 0 }; const A = accordo(p, b.c); b.L.acc = A.map(m => [0, 4, m > 62 ? m - 12 : m]); } else if (k === 'arp') { const d = r.pick([-5, -3, 3, 5]); b.L.arp = N.map(n => [n[0], n[1], n[2] + d]); } else if (k === 'mel' && liv > 0 && r() < .3 && N.length > 2) { const j = r.int(0, N.length - 2); if (N[j][1] === N[j + 1][1]) continue;[N[j][1], N[j + 1][1]] = [N[j + 1][1], N[j][1]]; N[j + 1][0] = N[j][0] + N[j][1]; }
    else { const j = r.int(0, N.length - 1), m = N[j][2], X = []; for (let g = -24; g < 24; g++) { const z = nota(p, g) + (b.c.m || 0), d = abs(z - m); if (d >= [3, 2, 1][liv] && d <= [7, 5, 3][liv]) X.push(z); } N[j][2] = r.pick(X); }
    if (firma(p) !== firma(p0)) return p;
  } return cp(p0);
}
// ---- suono: un solo brano alla volta
let ora = null; export const taci = () => { if (!ora) return; const o = ora; ora = null; try { o.bus.gain.setTargetAtTime(0, audio.ctx.currentTime, .03); setTimeout(() => o.bus.disconnect(), 250); } catch { } };
export function suona(p, id = '') { taci(); if (!audio.ctx) return null; const spb = 60 / p.bpm, bus = audio.bus(1), t0 = audio.ctx.currentTime + .12, V = { mel: .85, basso: .75, contro: .5, arp: .3, acc: .85 }; p.B.forEach((b, i) => { for (const k of p.lin) for (const [t, d, m] of b.L[k] || []) audio.play(p.st[k], m, t0 + (i * 4 + t) * spb, d * spb * .95, V[k], bus); }); return ora = { id, bus, t0, spb, n: p.B.length, dur: p.B.length * 4 * spb }; }
export function stato() { if (!ora) return null; const t = audio.ctx.currentTime - audio.latency - ora.t0; if (t > ora.dur + .15) { ora = null; return null; } return { id: ora.id, b: max(0, min(ora.n - 1, floor(t / ora.spb / 4))), f: max(0, min(1, t / ora.dur)) }; }
// ---- domande: { k: 'scegli' | 'battuta' | 'linea' | 'ordine' | 'fine', t, ... }
export function domande(r, p, liv, n = 4) {
  const N = p.B.length, melod = p.lin.filter(k => k !== 'acc' && k !== 'arp'), Q = [], tre = (g, f) => { const L = [g], S = new Set([firma(g)]); for (let q = 0; q < 60 && L.length < 3; q++) { const x = f(); if (!S.has(firma(x))) { S.add(firma(x)); L.push(x); } } const O = r.shuffle([...L]); return { o: O, g: O.indexOf(g) }; };
  const T = {
    melodia: () => { const k = min(N, liv ? 2 : 1), a = r.int(0, N - k), g = pezzo(p, a, k, ['mel']); return { k: 'scegli', t: N > k ? `Quale di queste era nella melodia${a === 0 ? ', all’inizio' : a + k === N ? ', alla fine' : ''}?` : 'Qual era la melodia?', ...tre(g, () => muta(r, g, r.int(0, k - 1), 'mel', liv)) }; },
    battuta: () => { const i = r.int(0, N - 1), k = r.pick(melod); return { k: 'battuta', t: 'La riascolti con una battuta cambiata. Quale?', p: muta(r, p, i, k, liv), g: i, n: N }; },
    linea: () => { const k = r.pick(p.lin); let q = p; for (let i = 0; i < N; i++) if (r() < .5 || i === N - 1 && q === p) q = muta(r, q, i, k, liv); return { k: 'linea', t: 'Adesso una parte sola è diversa. Quale?', p: q, o: p.lin, g: p.lin.indexOf(k) }; },
    voce: () => { const k = r.pick(melod.filter(x => x !== 'mel')), m = min(N, 2), a = r.int(0, N - m), g = pezzo(p, a, m, [k]); return { k: 'scegli', t: `${LINEE[k]}, da ${k === 'contro' ? 'sola' : 'solo'}. Qual era?`, ...tre(g, () => muta(r, g, r.int(0, m - 1), k, liv)) }; },
    accordi: () => { const m = min(N, 4), g = pezzo(p, 0, m, ['acc']); return { k: 'scegli', t: `${N > m ? 'I primi quattro accordi' : 'Gli accordi'}, senza melodia. Quali erano?`, ...tre(g, () => { let x = muta(r, g, r.int(0, m - 1), 'acc', liv); if (liv < 2) x = muta(r, x, r.int(0, m - 1), 'acc', liv); return x; }) }; },
    ordine: () => { const m = min(N, liv + 3), a = r.int(0, N - m), P = Array.from({ length: m }, (_, i) => pezzo(p, a + i, 1, ['mel'])), S = new Set(P.map(firma)); if (S.size < m) return null; const O = r.shuffle(P.map((_, i) => i)); return { k: 'ordine', t: `Rimetti in ordine le battute${N > m ? ` dalla ${a + 1} alla ${a + m}` : ''}`, o: O.map(i => P[i]), g: P.map((_, i) => O.indexOf(i)) }; },
  };
  const B = r.shuffle(['battuta', ...(N > 2 ? ['ordine'] : []), ...(p.lin.length > 1 ? ['linea'] : []), ...(melod.length > 1 ? ['voce'] : []), ...(p.lin.includes('acc') && N > 1 ? ['accordi'] : [])]); const F = ['melodia', ...B, 'melodia', 'battuta', 'melodia']; for (const f of F) { if (Q.length >= n) break; const q = T[f](); if (q && (q.k !== 'scegli' || q.o.length === 3)) Q.push(q); } return Q;
}
