// Musica via codice. Un brano = {title, bpm, beats, bar, sections, tracks:{nome:{inst,gain,notes:[[beat,durata,midi,vel]]}}}
import { rng } from './util.js';
import { audio } from './audio.js';
import { genera, casuale, daId } from './genera.js';

const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function midi(n) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  return PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12;
}
function parse(str) { // "E4:1 F4:.5 R:1"
  let b = 0; const out = [];
  for (const tok of str.replace(/\|/g, ' ').trim().split(/\s+/)) {
    const [n, d] = tok.split(':'); if (n !== 'R') out.push([b, +d, midi(n), 0.85]); b += +d;
  }
  return { notes: out, beats: b };
}
function chord(name) {
  const m = /^([A-G])(#|b)?(m)?$/.exec(name), r = (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
  return [r, (r + (m[3] ? 3 : 4)) % 12, (r + 7) % 12];
}

// Accompagnamento di una battuta. energy 0..3
function backing(T, at, bar, pcs, energy, style) {
  const root = 36 + (pcs[0] > 7 ? pcs[0] - 12 : pcs[0]), put = (k, b, d, m, v) => T[k].notes.push([at + b, d, m, v]);
  if (bar === 3) {
    if (energy) { put('kick', 0, .2, 0, .8); [1, 2].forEach(b => put('hat', b, .1, 0, .8)); if (energy > 1) put('snare', 2, .2, 0, .4); }
    put('bass', 0, 2.6, root, .7); [1, 2].forEach(b => pcs.forEach(p => put('chords', b, .5, 60 + p, .7))); return;
  }
  if (energy >= 1) (energy === 1 ? [0, 2] : style === 'spezzato' ? [0, 1.5, 2.5] : [0, 1, 2, 3]).forEach(b => put('kick', b, .2, 0, .9));
  if (energy >= 1) [1, 3].forEach(b => put('snare', b, .2, 0, .7));
  if (energy >= 2) for (let b = 0; b < 4; b += energy > 2 ? .25 : .5) put('hat', b, .1, 0, b % 1 === .5 ? .9 : .45);
  if (energy === 0) put('bass', 0, 3.6, root, .6);
  else if (style === 'spezzato') [[0, 1], [1.5, .5], [2.5, .5], [3, .5]].forEach(([b, d], i) => put('bass', b, d * .9, root + (i === 2 ? 12 : i === 3 ? 7 : 0), .8));
  else for (let b = .5; b < 4; b++) put('bass', b, .45, root + (b === 3.5 ? 12 : 0), .8);
  if (energy < 2) pcs.forEach(p => put('chords', 0, 3.7, 60 + p, .8));
  else (style === 'spezzato' ? [.5, 2, 3.5] : [.5, 1.5, 2.5, 3.5]).forEach(b => pcs.forEach(p => put('chords', b, .3, 60 + p, .75)));
}
const tracks = (leadInst = 'lead', chords = 'pad') => ({
  kick: { gain: .8, notes: [] }, snare: { gain: .6, notes: [] }, hat: { gain: .7, notes: [] },
  bass: { gain: .8, notes: [] }, chords: { inst: chords, gain: .8, notes: [] }, lead: { inst: leadInst, gain: 1, notes: [] },
});

function arrange({ title, by, bpm, bar = 4, mel, chords, passes, style, inst, comp = 'stab' }) {
  const P = parse(mel), ch = chords.split(' '), bars = P.beats / bar, T = tracks(inst, comp), sections = [];
  if (bars !== ch.length) throw new Error(title + ': battute ' + bars + ' / accordi ' + ch.length);
  passes.forEach(([oct, energy], i) => {
    const at = i * P.beats; sections.push({ beat: at, energy });
    for (const [b, d, m, v] of P.notes) T.lead.notes.push([at + b, d, m + oct * 12, v]);
    ch.forEach((c, j) => backing(T, at + j * bar, bar, chord(c), energy, style));
  });
  const beats = P.beats * passes.length; // colpo finale
  T.kick.notes.push([beats, .3, 0, 1]); T.bass.notes.push([beats, 2, 36 + chord(ch.at(-1))[0], .8]);
  return { title, by, bpm, bar, beats, sections, tracks: T };
}

const CLASSICS = {
  gioia: () => arrange({
    title: 'Inno alla gioia', by: 'L. van Beethoven', bpm: 126, style: 'dritto',
    mel: `E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | E4:1.5 D4:.5 D4:2 |
      E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | D4:1.5 C4:.5 C4:2 |
      D4:1 D4:1 E4:1 C4:1 | D4:1 E4:.5 F4:.5 E4:1 C4:1 | D4:1 E4:.5 F4:.5 E4:1 D4:1 | C4:1 D4:1 G3:2 |
      E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | D4:1.5 C4:.5 C4:2`,
    chords: 'C G C G C G C C G G G G C G C C', passes: [[0, 1], [1, 2]],
  }),
  korobeiniki: () => arrange({
    title: 'Korobeiniki', by: 'popolare russa', bpm: 138, style: 'dritto', inst: 'pluck',
    mel: `E5:1 B4:.5 C5:.5 D5:1 C5:.5 B4:.5 | A4:1 A4:.5 C5:.5 E5:1 D5:.5 C5:.5 | B4:1.5 C5:.5 D5:1 E5:1 | C5:1 A4:1 A4:2 |
      R:.5 D5:1 F5:.5 A5:1 G5:.5 F5:.5 | E5:1.5 C5:.5 E5:1 D5:.5 C5:.5 | B4:1 B4:.5 C5:.5 D5:1 E5:1 | C5:1 A4:1 A4:2`,
    chords: 'E Am E Am Dm C E Am', passes: [[0, 1], [0, 2], [-1, 1], [0, 3], [0, 3]],
  }),
  antro: () => arrange({
    title: 'Nell’antro del re della montagna', by: 'E. Grieg', bpm: 144, style: 'spezzato', inst: 'pluck',
    mel: `B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:1 | F4:.5 C#4:.5 F4:1 E4:.5 C4:.5 E4:1 |
      B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:.5 B4:.5 | A4:.5 F#4:.5 D4:.5 F#4:.5 A4:2 |
      F#4:.5 G#4:.5 A#4:.5 B4:.5 C#5:.5 A#4:.5 C#5:1 | D5:.5 A#4:.5 D5:1 C#5:.5 A#4:.5 C#5:1 |
      F#4:.5 G#4:.5 A#4:.5 B4:.5 C#5:.5 A#4:.5 C#5:1 | D5:.5 A#4:.5 D5:1 C#5:2`,
    chords: 'Bm C# Bm D F# F# F# F#', passes: [[0, 0], [0, 1], [1, 2], [1, 3], [1, 3]],
  }),
  cancan: () => arrange({
    title: 'Can-can', by: 'J. Offenbach', bpm: 140, style: 'dritto',
    mel: `C4:2 D4:.5 F4:.5 E4:.5 D4:.5 | G4:1 G4:1 G4:.5 A4:.5 E4:.5 F4:.5 | D4:1 D4:1 D4:.5 F4:.5 E4:.5 D4:.5 | C4:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 |
      C4:2 D4:.5 F4:.5 E4:.5 D4:.5 | G4:1 G4:1 G4:.5 A4:.5 E4:.5 F4:.5 | D4:1 D4:1 D4:.5 F4:.5 E4:.5 D4:.5 | C4:.5 G4:.5 D4:.5 E4:.5 C4:2`,
    chords: 'C C G C C C G C', passes: [[0, 1], [1, 2], [0, 2], [1, 3]],
  }),
  minuetto: () => arrange({
    title: 'Minuetto in sol', by: 'C. Petzold', bpm: 126, bar: 3, inst: 'piano', comp: 'stab',
    mel: `D5:1 G4:.5 A4:.5 B4:.5 C5:.5 | D5:1 G4:1 G4:1 | E5:1 C5:.5 D5:.5 E5:.5 F#5:.5 | G5:1 G4:1 G4:1 |
      C5:1 D5:.5 C5:.5 B4:.5 A4:.5 | B4:1 C5:.5 B4:.5 A4:.5 G4:.5 | F#4:1 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 |
      D5:1 G4:.5 A4:.5 B4:.5 C5:.5 | D5:1 G4:1 G4:1 | E5:1 C5:.5 D5:.5 E5:.5 F#5:.5 | G5:1 G4:1 G4:1 |
      C5:1 D5:.5 C5:.5 B4:.5 A4:.5 | B4:1 C5:.5 B4:.5 A4:.5 G4:.5 | A4:1 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3`,
    chords: 'G G C G C G D D G G C G C G D G', passes: [[0, 0], [0, 1], [0, 2]],
  }),
};

const NAMES = [['Notte', 'Polvere', 'Benzina', 'Vetro', 'Marea', 'Ruggine', 'Lampo', 'Neve'], ['elettrica', 'di sabbia', 'a Trieste', 'lenta', 'sul tetto', 'di rame', 'in corsa', 'doppia']];
const SCALES = { minore: [0, 2, 3, 5, 7, 8, 10], maggiore: [0, 2, 4, 5, 7, 9, 11], dorico: [0, 2, 3, 5, 7, 9, 10] };
const PROGS = { minore: [[0, 5, 2, 6], [0, 3, 5, 6], [0, 6, 5, 6], [0, 2, 3, 6]], maggiore: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 5]], dorico: [[0, 3, 0, 3], [0, 6, 3, 0], [0, 2, 3, 0]] };
const RHY = [[0, 1, 1.5, 2.5, 3], [0, .5, 1, 2, 3, 3.5], [0, 1.5, 3], [.5, 1, 2, 2.5, 3], [0, .75, 1.5, 2, 3], [0, 2], [0, .5, 1.5, 2, 2.5, 3.5]];

// Brano originale: stesso seme, stesso brano
export function compose({ seed, bpm, form }) { return genera(casuale(rng(seed), bpm), form); }
// Versione semplice, un accordo per battuta: per i giochi d'orecchio e i livelli già salvati
export function composeBase({ seed, bpm, form }) {
  const r = rng(seed), mode = r.pick(['minore', 'minore', 'dorico', 'maggiore']), sc = SCALES[mode], key = r.int(0, 11), style = r.pick(['dritto', 'spezzato']);
  const T = tracks(r.pick(['lead', 'pluck']), r.pick(['stab', 'pad']));
  const deg = d => key + sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7), base = key > 6 ? 48 : 60;
  const motif = prog => { // 4 battute: idea, risposta, idea, chiusura
    const ra = r.pick(RHY), rb = r.pick(RHY), ca = ra.map(() => r.int(-2, 3)), cb = rb.map(() => r.int(-2, 3)), out = [];
    let prev = r.int(2, 6);
    prog.forEach((root, i) => {
      const odd = i % 2, rh = i === 3 ? [0, 1, 2] : odd ? rb : ra, ct = odd ? cb : ca;
      rh.forEach((b, k) => {
        let d = prev + (ct[k] ?? 0);
        if (b % 2 === 0) { const opts = [0, 2, 4].flatMap(x => [root + x - 7, root + x, root + x + 7]); d = opts.reduce((a, x) => Math.abs(x - d) < Math.abs(a - d) ? x : a); }
        while (d > 9) d -= 7; while (d < 0) d += 7; prev = d;
        const dur = Math.min((rh[k + 1] ?? 4) - b, 2); out.push([i * 4 + b, dur * .92, base + deg(d), .8]);
      });
    });
    return out;
  };
  const prog = r.pick(PROGS[mode]); let prog2 = r.pick(PROGS[mode]);
  const parts = { A: [prog, motif(prog)], B: [prog2, motif(prog2)] }, sections = [];
  form ||= [['A', 4, 1, 0], ['A', 8, 2, 1], ['B', 8, 3, 1], ['A', 4, 0, 0], ['A', 8, 2, 1], ['B', 8, 3, 1]];
  let at = 0;
  for (const [name, bars, energy, sing] of form) {
    const [pg, mel] = parts[name]; sections.push({ beat: at, energy, name });
    for (let i = 0; i < bars; i++) {
      const root = pg[i % 4]; backing(T, at + i * 4, 4, [0, 2, 4].map(x => ((deg(root + x) % 12) + 12) % 12), energy, style);
    }
    if (sing) for (let i = 0; i < bars; i += 4) for (const [b, d, m, v] of mel) T.lead.notes.push([at + i * 4 + b, d, m, v]);
    at += bars * 4;
  }
  return { title: r.pick(NAMES[0]) + ' ' + r.pick(NAMES[1]), by: 'composta dall’app', bpm: bpm || r.int(108, 136), bar: 4, beats: at, sections, tracks: T, tonic: key, min: mode !== 'maggiore' };
}

// Brani registrati: vanno caricati prima di giocare
const REG = {}; let ultimo;
export async function loadSong(id, dice) {
  if (id?.startsWith('mio:') && !REG[id]) { const d = await (await import('./miei.js')).braniMio(id.slice(4), dice); if (ultimo) delete REG[ultimo]; ultimo = id; REG[id] = d; return; }
  if (!id?.startsWith('reg:') || REG[id]) return;
  const f = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); return r; }, n = id.slice(4), [d, a] = await Promise.all([f(`music/${n}.json`).then(r => r.json()), f(`music/${n}.ogg`).then(r => r.arrayBuffer())]);
  d.audio = await audio.ctx.decodeAudioData(a); if (ultimo) delete REG[ultimo]; ultimo = id; REG[id] = d; // uno alla volta: decodificati pesano molto
}

// nei giochi che si compongono la musica da soli: il brano scelto al suo posto, se ce n'è uno
export const traccia = (api, f) => api.opt.traccia && api.opt.traccia !== 'nuovo' ? getSong(api.opt.traccia) : compose(f);

// id del brano → brano. "nuovo" cambia ogni volta, "giorno" una volta al giorno
export function getSong(id) {
  if (CLASSICS[id]) return CLASSICS[id]();
  if (REG[id]) return REG[id];
  if (id.startsWith('gen:')) return genera(daId(id));
  if (id.startsWith('seme:')) return composeBase({ seed: +id.slice(5) });
  const d = new Date();
  return compose({ seed: id === 'giorno' ? d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate() : (Math.random() * 1e9) | 0 });
}

// Dalle note della melodia agli istanti da suonare: minGap in battiti, cioè la densità
export function chartOf(song, minGap) {
  const out = []; const grid = minGap >= 1 ? 1 : minGap >= .5 ? .5 : .25;
  for (const [b, d, m] of [...song.tracks.lead.notes].sort((x, y) => x[0] - y[0])) {
    if (Math.abs(b / grid - Math.round(b / grid)) > .01) continue;
    if (out.length && b - out.at(-1).b < minGap - .01) continue;
    out.push({ b, d, m });
  }
  out.forEach((n, i) => { n.gap = (out[i + 1]?.b ?? song.beats) - n.b; });
  return out;
}
