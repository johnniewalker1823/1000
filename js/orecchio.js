// Musica sempre nuova da ricordare a orecchio: frasi con melodia, controcanto, basso, arpeggio e accordi. Chi le rifà: js/rifai.js.
import { audio } from './audio.js';
const { max, min, abs, floor } = Math;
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
// ---- suono: un solo brano alla volta
let ora = null; export const taci = () => { if (!ora) return; const o = ora; ora = null; try { o.bus.gain.setTargetAtTime(0, audio.ctx.currentTime, .03); setTimeout(() => o.bus.disconnect(), 250); } catch { } };
export function suona(p, id = '') { taci(); if (!audio.ctx) return null; const spb = 60 / p.bpm, bus = audio.bus(1), t0 = audio.ctx.currentTime + .12, V = { mel: .85, basso: .75, contro: .5, arp: .3, acc: .85 }; p.B.forEach((b, i) => { for (const k of p.lin) for (const [t, d, m] of b.L[k] || []) audio.play(p.st[k], m, t0 + (i * 4 + t) * spb, d * spb * .95, V[k], bus); }); return ora = { id, bus, t0, spb, n: p.B.length, dur: p.B.length * 4 * spb }; }
export function stato() { if (!ora) return null; const t = audio.ctx.currentTime - audio.latency - ora.t0; if (t > ora.dur + .15) { ora = null; return null; } return { id: ora.id, b: max(0, min(ora.n - 1, floor(t / ora.spb / 4))), f: max(0, min(1, t / ora.dur)) }; }
