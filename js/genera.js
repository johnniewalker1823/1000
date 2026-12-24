// Compositore: genere + atmosfera + quattro semi (armonia, melodia, basso, batteria) → sempre lo stesso brano.
import { rng } from './util.js';
const MODI = { maggiore: [0, 2, 4, 5, 7, 9, 11], misolidio: [0, 2, 4, 5, 7, 9, 10], lidio: [0, 2, 4, 6, 7, 9, 11], minore: [0, 2, 3, 5, 7, 8, 10], dorico: [0, 2, 3, 5, 7, 9, 10], frigio: [0, 1, 3, 5, 7, 8, 10] };
// giri di accordi in gradi (0 = tonica)
export const MOOD = {
  solare: ['Solare', { maggiore: [[0, 4, 5, 3], [0, 3, 4, 3], [0, 5, 3, 4], [3, 4, 2, 5], [0, 2, 3, 4], [1, 4, 0, 5]], misolidio: [[0, 6, 3, 0], [0, 3, 6, 3]] }],
  malinconico: ['Malinconico', { minore: [[0, 5, 2, 6], [0, 3, 5, 4], [0, 6, 5, 6], [5, 6, 0, 2], [0, 2, 6, 3], [3, 0, 5, 6]] }],
  sognante: ['Sognante', { lidio: [[0, 1, 0, 1], [0, 1, 5, 4], [0, 4, 1, 1]], dorico: [[0, 3, 0, 3], [0, 2, 3, 6], [0, 6, 3, 3]] }],
  oscuro: ['Oscuro', { frigio: [[0, 1, 0, 6], [0, 0, 1, 6], [0, 5, 1, 0]], minore: [[0, 0, 5, 4], [0, 5, 0, 6], [0, 3, 0, 4]] }],
};
// Sedicesimi: x forte, o debole. Basso: 1 fondamentale, 5 quinta, 8 ottava, 3 terza, 7 settima, a avvicinamento. Accordi: X lungo, x corto.
export const GENERI = {
  house: { n: 'House', bpm: [118, 128], sett: 1, i: { snare: 'clap', bass: 'bass', chords: 'organ', lead: 'lead', arp: 'pluck' }, kick: ['x...x...x...x...', 'x...x...x...x..o'], snare: ['....x.......x...', '....x.......x..o'], hat: ['..x...x...x...x.', 'o.x.o.x.o.x.o.x.', 'ooxoooxoooxoooxo'], perc: ['...x..x....x..x.', 'x..x..x...x.x...'], bass: ['..1...1...1...1.', '1..1..8.1..1..5.', '..11..1...11..87'], chords: ['...x..x...x..x..', 'x..x..x...x..x..', '..x...x...x...x.'], ritmi: 'ab' },
  techno: { n: 'Techno', bpm: [128, 138], sett: 0, i: { snare: 'clap', bass: 'acid', chords: 'stab', lead: 'synth', arp: 'acid' }, kick: ['x...x...x...x...'], snare: ['....x.......x...', '............x...'], hat: ['..x...x...x...x.', 'xoxoxoxoxoxoxoxo'], perc: ['x..x..x..x..x...', '..x..x....x..x.x'], bass: ['1111811115118111', '1.11.1181.11.151', '.111.111.111.118'], chords: ['...x.......x....', 'x..x..x.........', '..........x..x..'], ritmi: 'bd' },
  synthwave: { n: 'Synthwave', bpm: [96, 114], sett: 0, i: { snare: 'snare', bass: 'bass', chords: 'pad', lead: 'lead', arp: 'pluck' }, kick: ['x...x...x...x...', 'x.......x.x.....'], snare: ['....x.......x...'], hat: ['x.x.x.x.x.x.x.x.', 'xoxoxoxoxoxoxoxo'], perc: ['..............xx', '..........x..x..'], bass: ['1.1.1.1.1.1.1.1.', '1.181.181.181.18', '1111111111118888'], chords: ['X...............', 'X.......X.......'], ritmi: 'ae' },
  funk: { n: 'Funk', bpm: [98, 114], sett: 1, i: { snare: 'snare', bass: 'slap', chords: 'clav', lead: 'brass', arp: 'clav' }, kick: ['x..x..x...x..x..', 'x.....x..xx.....', 'x..o..x...x.....'], snare: ['....x..o.o..x..o', '....x.......x...'], hat: ['x.x.x.x.x.x.x.xo', 'xxoxxxoxxxoxxxox'], perc: ['..x..x....x..x..', '......x.......x.'], bass: ['1..1..8.7.1..5a.', '1.....81..1.7.5.', '1..8..1..5.57.8.'], chords: ['..x..x.x..x..x.x', '...x.xx....x.xx.', 'x..x....x..x..x.'], ritmi: 'cd' },
  reggae: { n: 'Reggae', bpm: [74, 88], sett: 0, i: { snare: 'rim', bass: 'sub', chords: 'organ', lead: 'melodica', arp: 'clav' }, kick: ['........x.......', 'x.......x.......', 'x...x...x...x...'], snare: ['........x.......', '........x.....o.'], hat: ['x.x.x.x.x.x.x.x.', 'x.xox.x.x.xox.x.'], perc: ['...x..x.....x...', '..........x..x..'], bass: ['1..1..5.....3.5.', '..1.1.5...1.....', '1.....5.8..5..3.'], chords: ['....x.......x...', '....x.x.....x.x.'], ritmi: 'ac' },
  bossa: { n: 'Bossa nova', bpm: [116, 136], sett: 1, i: { snare: 'rim', bass: 'basso', chords: 'epiano', lead: 'flauto', arp: 'marimba' }, kick: ['x.....x.x.....x.'], snare: ['x..x..x...x..x..', '..x..x..x..x..x.'], hat: ['xoxoxoxoxoxoxoxo', 'x.x.x.x.x.x.x.x.'], perc: ['....x.......x.x.'], bass: ['1.....5.5.....1.', '1.....5.8.....5.'], chords: ['x..x...x..x..x..', '..x..x..x...x...', 'x...x.....x..x..'], ritmi: 'ce' },
  dnb: { n: 'Drum and bass', bpm: [165, 175], sett: 1, i: { snare: 'snare', bass: 'reese', chords: 'pad', lead: 'epiano', arp: 'pluck' }, kick: ['x.........x.....', 'x.....x...x.....', 'x..x......x..x..'], snare: ['....x.......x...', '....x..o.o..x..o', '....x..o....x.o.'], hat: ['x.x.x.x.x.x.x.x.', 'xoxxxoxoxoxxxoxo'], perc: ['..x..x....x..x..'], bass: ['1.........5.....', '1.....1...8.7...', '1...........a...'], chords: ['X...............'], ritmi: 'ae' },
  hiphop: { n: 'Hip hop', bpm: [82, 96], sett: 1, i: { snare: 'snare', bass: 'sub', chords: 'epiano', lead: 'flauto', arp: 'epiano' }, kick: ['x......x..x.....', 'x..x......x..x..', 'x.....x..xx.....'], snare: ['....x.......x...', '....x.......x..o'], hat: ['x.x.x.x.x.x.x.x.', 'x.xxx.x.x.xxx.xx', 'xoxoxoxoxoxxxoxo'], perc: ['..............x.', '.......x........'], bass: ['1......1..5.....', '1..1......8..7..', '1.........1.3.5.'], chords: ['X.......x.......', 'x..x....x.......', 'X...............'], ritmi: 'ac' },
  chiptune: { n: 'Videogioco', bpm: [134, 158], sett: 0, i: { snare: 'noise', bass: 'tri', chords: 'chip2', lead: 'chip', arp: 'chip2' }, kick: ['x...x...x...x...', 'x..x..x.x..x..x.'], snare: ['....x.......x...', '....x.......x.xx'], hat: ['..x...x...x...x.', 'x.x.x.x.x.x.x.x.'], perc: ['..............x.'], bass: ['1.8.1.8.1.8.1.8.', '1.1.8.1.5.1.8.5.', '1...5...8...5...'], chords: ['..x...x...x...x.', 'x.x...x.x.x...x.'], ritmi: 'bd' },
  rock: { n: 'Rock', bpm: [118, 150], sett: 0, i: { snare: 'snare', bass: 'basso', chords: 'chitarra', lead: 'assolo', arp: 'chitarra' }, kick: ['x.....x.x.......', 'x...x.x...x.....', 'x.x.....x.x.....'], snare: ['....x.......x...'], hat: ['x.x.x.x.x.x.x.x.', 'x...x...x...x...'], perc: ['................'], bass: ['1.1.1.1.1.1.1.1.', '1...1.1.5...7.8.', '1.1...1.1.1...a.'], chords: ['X.....X.X.......', 'x.x.X...x.x.X...', 'X.......X...X...'], ritmi: 'ab' },
  epico: { n: 'Epico', bpm: [96, 132], sett: 0, i: { snare: 'tamburo', bass: 'archi', chords: 'archi', lead: 'corno', arp: 'marimba' }, kick: ['x.......x..x..x.', 'x..x..x.x..x..x.'], snare: ['....x.......x.xx', '......x.......x.'], hat: ['................', '..x...x...x...x.'], perc: ['x.xx..x.x.xx..x.'], bass: ['X...............', '1..1..1.1..1..1.'], chords: ['X...............', 'X.......X.......'], ritmi: 'ea' },
  ambient: { n: 'Rilassante', bpm: [68, 88], sett: 1, i: { snare: 'rim', bass: 'sub', chords: 'pad', lead: 'campane', arp: 'marimba' }, kick: ['x...............', 'x.........x.....'], snare: ['............o...', '........o.......'], hat: ['....o.......o...', '..o...o...o...o.'], perc: ['......o......o..'], bass: ['1...............', '1.......5.......'], chords: ['X...............'], ritmi: 'e' },
};
// ritmi melodici di una battuta, in battiti: a cantabile, b incalzante, c sincopato, d a sedicesimi, e disteso
const RITMI = {
  a: [[0, 1, 1.5, 2, 3], [0, 1.5, 2, 3], [0, .5, 1, 2, 3], [0, 1, 2, 2.5, 3, 3.5], [.5, 1, 1.5, 2.5, 3]],
  b: [[0, .5, 1.5, 2, 2.5, 3.5], [0, .5, 1, 1.5, 2, 3], [0, 1, 1.5, 2, 2.5, 3, 3.5], [.5, 1, 2, 2.5, 3, 3.5]],
  c: [[0, 1.5, 2.5, 3], [.5, 1.5, 2, 3.5], [0, .75, 1.5, 2.5, 3.5], [0, .5, 1.5, 2.5, 3], [1, 1.5, 2.5, 3.5]],
  d: [[0, .25, .5, 1, 1.5, 2, 2.5, 3], [0, .5, .75, 1.5, 2, 2.25, 2.5, 3.5], [0, .75, 1.5, 2, 2.75, 3.5], [0, .5, 1, 1.25, 1.5, 2.5, 3]],
  e: [[0, 2], [0, 1.5, 3], [0, 3], [0, 2, 3], [1, 2]],
};
const NOMI = [['Notte', 'Polvere', 'Benzina', 'Vetro', 'Marea', 'Ruggine', 'Lampo', 'Neve', 'Gatto', 'Astronave', 'Limone', 'Semaforo', 'Luna', 'Tram', 'Cactus', 'Fantasma'], ['elettrica', 'di sabbia', 'a Trieste', 'lenta', 'sul tetto', 'di rame', 'in corsa', 'doppia', 'al buio', 'di carta', 'senza freni', 'in vacanza', 'a pedali', 'di domenica', 'fuori orario', 'al contrario']];
const FORMA = [['A', 4, 1, 0], ['A', 8, 2, 1], ['B', 8, 3, 1], ['C', 4, 0, 1], ['A', 8, 2, 1], ['B', 8, 3, 1]];

const VOL = { house: .7, synthwave: .62, funk: .85, reggae: .62, bossa: .68, dnb: .85, hiphop: .58, chiptune: .75, epico: 1.5, ambient: .7 }; // volumi pareggiati a misura
export const nuovoSeme = () => Math.floor(Math.random() * 46655) + 1;
export const idDi = p => ['gen', p.g, p.m, p.t, ...p.s].join(':');
export const daId = id => { const [, g, m, t, ...s] = id.split(':'); return { g, m, t: +t, s: s.map(Number) }; };
export function casuale(r = Math.random, bpm) {
  const k = Object.keys(GENERI), fit = bpm ? k.filter(x => bpm >= GENERI[x].bpm[0] - 12 && bpm <= GENERI[x].bpm[1] + 12) : k.filter(x => x !== 'ambient'), pick = a => a[Math.floor(r() * a.length)], g = pick(fit.length ? fit : ['chiptune', 'rock']), [lo, hi] = GENERI[g].bpm;
  return { g, m: pick(Object.keys(MOOD)), t: bpm || Math.round(lo + r() * (hi - lo)), s: [0, 0, 0, 0].map(() => Math.floor(r() * 46655) + 1) };
}

export function genera({ g, m, t, s }, form = FORMA) {
  const G = GENERI[g] || GENERI.house, [ra, rm, rb, rd] = s.map(x => rng(x * 7919 + 13)), modi = (MOOD[m] || MOOD.solare)[1], modo = ra.pick(Object.keys(modi)), sc = MODI[modo], key = ra.int(0, 11);
  const deg = d => key + sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  const gain = { kick: .8, snare: .6, hat: .55, open: .4, perc: .4, crash: .5, bass: .75, chords: .75, arp: .5, lead: .95 }, T = {};
  for (const k in gain) T[k] = { inst: G.i[k] || k, gain: gain[k], notes: [] }; T.perc.inst = g === 'bossa' || g === 'epico' ? 'legno' : 'conga';
  // armonia: A e B hanno giri diversi, C riprende A più lenta
  const pa = ra.pick(modi[modo]), pb = ra.pick(modi[modo].filter(p => p !== pa).concat(modi[modo].length < 2 ? [pa] : [])) || pa, prog = { A: pa, B: pb, C: pa };
  let prev = [60, 64, 67]; const voci = {}; // rivolti vicini all'accordo precedente
  const accordo = root => voci[root] ||= (() => { const pcs = [0, 2, 4, ...(G.sett ? [6] : [])].map(x => ((deg(root + x) % 12) + 12) % 12), c = prev.reduce((a, b) => a + b) / prev.length, v = pcs.map(p => { let n = 48 + p; while (n < c - 6) n += 12; return Math.min(n, 76); }).sort((a, b) => a - b); return prev = v; })();
  // melodia: frase di 8 battute, idea-risposta-idea-variazione, poi chiusura sulla tonica
  const base = key > 6 ? 60 : 72, cel = RITMI, fr = (pr, hi) => {
    const pool = [...G.ritmi].flatMap(c => cel[c]), R = [rm.pick(pool), rm.pick(pool)], mosse = R.map(x => x.map(() => rm.pick([-2, -1, -1, 0, 1, 1, 2, 3]))), schema = [0, 1, 0, 2, 0, 1, 3, 4], out = []; let p = hi ? 4 : rm.int(0, 4); const salva = {};
    schema.forEach((q, i) => {
      const root = pr[i % 4], c = q === 1 ? 1 : 0, rit = q === 4 ? [0, 1] : q === 2 ? R[0].slice(0, 3) : R[c]; if (q === 0 && salva.p !== undefined) p = salva.p; else if (q === 0) salva.p = p;
      rit.forEach((b, k) => { let d = p + (mosse[c][k] || 0) * (q === 3 ? -1 : 1); if (b % 1 === 0) { const o = [-7, 0, 7].flatMap(y => [0, 2, 4].map(x => root + x + y)); d = o.reduce((a, x) => Math.abs(x - d) < Math.abs(a - d) || (Math.abs(x - d) === Math.abs(a - d) && rm() < .5) ? x : a); } while (d > (hi ? 11 : 8)) d -= 7; while (d < (hi ? 1 : -3)) d += 7; if (q === 4 && k === rit.length - 1) d = [0, 7].reduce((a, x) => Math.abs(x - d) < Math.abs(a - d) ? x : a); p = d; const fine = rit[k + 1] ?? (q === 4 ? 3.5 : 4); out.push([i * 4 + b, Math.min(fine - b, q === 4 || q === 2 ? 2.5 : 1.8) * .92, base - (base + deg(d) > 88 ? 12 : 0) + deg(d), b % 1 ? .72 : .85]); });
    }); return out;
  };
  const mel = { A: fr(pa, 0), B: fr(pb, 1) }; mel.C = mel.A.filter(n => n[0] % 1 === 0);
  const B = { A: rb.pick(G.bass), B: rb.pick(G.bass), C: '1...............' }, H = { A: ra.pick(G.chords), B: ra.pick(G.chords), C: 'X...............' }, D = { k: rd.pick(G.kick), k2: rd.pick(G.kick), s: rd.pick(G.snare), h: rd.pick(G.hat), h2: G.hat.at(-1), p: rd.pick(G.perc), arp: rb.pick([[0, 1, 2, 1], [0, 2, 1, 2], [2, 1, 0, 1], [0, 1, 2, 3]]), fill: rd.pick(['..........xxxx.x', '........x.xxx.xx', '............xxxx', '........x..x..x.']) };
  const put = (k, b, d, n, v) => T[k].notes.push([b, d, n, v]), pat = (k, p, at, v = 1) => [...p].forEach((c, i) => c !== '.' && put(k, at + i / 4, .2, 0, (c === 'x' ? .9 : .4) * v)), sections = []; let at = 0;
  for (const [nome, bars, en, canta] of form) {
    const P = prog[nome] || pa; sections.push({ beat: at, energy: en, name: nome }); if (en === 3) put('crash', at, 1, 0, .8);
    for (let i = 0; i < bars; i++) {
      const o = at + i * 4, root = P[i % 4], ac = accordo(root), ult = i === bars - 1 && bars > 3, k = en === 0 ? 'C' : nome; let f = deg(root) % 12; f = 36 + (f > 7 ? f - 12 : f);
      if (en) { pat('kick', en === 1 ? D.k : nome === 'B' ? D.k2 : D.k, o); if (en > 1) pat('snare', ult ? D.s.slice(0, 8) + D.fill.slice(8) : D.s, o); pat('hat', en === 1 ? '..x...x...x...x.' : en > 2 ? D.h2 : D.h, o, en === 1 ? .6 : 1); if (en > 2) { pat('perc', D.p, o); if (g !== 'ambient') put('open', o + 3.5, .3, 0, .6); } }
      const bs = B[k] || B.A, su = (deg(root + 2) - deg(root) + 12) % 12, st = (deg(root + 6) - deg(root) + 12) % 12, nx = deg(P[(i + 1) % 4]) % 12, IV = { 1: 0, X: 0, 5: (deg(root + 4) - deg(root) + 12) % 12, 8: 12, 3: su, 7: st };
      [...bs].forEach((c, q) => { if (c === '.') return; let z = q + 1; while (z < 16 && bs[z] === '.') z++; put('bass', o + q / 4, Math.min(z - q, bs.length > 0 && en === 0 ? 15 : c === 'X' ? 15 : 4) / 4 * .9, c === 'a' ? 36 + ((nx + 11) % 12 > 7 ? (nx + 11) % 12 - 12 : (nx + 11) % 12) : f + IV[c], .85); });
      const cp = H[k] || H.A; [...cp].forEach((c, q) => { if (c === '.') return; let z = q + 1; while (z < 16 && cp[z] === '.') z++; ac.forEach(n => put('chords', o + q / 4, c === 'X' ? (z - q) / 4 * .95 : .22, n, .75)); });
      if (en === 3 || (en === 0 && nome === 'C')) for (let q = 0; q < 16; q += g === 'ambient' || g === 'reggae' ? 4 : 2) put('arp', o + q / 4, .2, ac[D.arp[(q / 2) % 4] % ac.length] + 12, .55);
      if (canta) for (const [b, d, n, v] of (mel[k] || mel.A)) if (b >= (i % 8) * 4 && b < (i % 8) * 4 + 4) put('lead', at + Math.floor(i / 8) * 32 + b, d, n, v);
    }
    at += bars * 4;
  }
  const r = rng(s[0] * 31 + s[1]);
  return { title: r.pick(NOMI[0]) + ' ' + r.pick(NOMI[1]), by: `${G.n.toLowerCase()}, composta dall’app`, bpm: t, bar: 4, beats: at, gain: VOL[g] || 1, sections, tracks: T, tonic: key, min: ['minore', 'dorico', 'frigio'].includes(modo) };
}
