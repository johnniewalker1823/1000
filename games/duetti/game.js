import { Base, C, NOTE, clamp, judge, text } from '../../js/base.js';
import { Tasti, quanti, zone, nero } from '../../js/tasti.js';
import { getSong, composeBase, midi, chartOf } from '../../js/music.js';
const leggi = s => { let b = 0; const o = []; for (const k of s.replace(/\|/g, ' ').trim().split(/\s+/)) { const [n, d] = k.split(':'); if (n !== 'R') n.split('+').forEach(x => o.push([b, +d, midi(x)])); b += +d; } return [o, b]; };
const MARTINO = 'C4:1 D4:1 E4:1 C4:1 | C4:1 D4:1 E4:1 C4:1 | E4:1 F4:1 G4:2 | E4:1 F4:1 G4:2 | G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | C4:1 G3:1 C4:2 | C4:1 G3:1 C4:2';
const MINUETTO = 'G3+B3+D4:2 A3:1 | B3:3 | C4:3 | B3:3 | A3:3 | G3:3 | D4:1 B3:1 G3:1 | D4:1 D3:.5 C4:.5 B3:.5 A3:.5 | B3:2 A3:1 | G3:1 B3:1 G3:1 | C4:3 | B3:1 C4:.5 B3:.5 A3:.5 G3:.5 | A3:2 F#3:1 | G3:2 B3:1 | C4:1 D4:1 D3:1 | G3:3';
export default class extends Base {
  constructor(api) {
    super(api); const o = api.opt, id = o.brano || 'martino', S = id === 'nuovo' ? composeBase({ seed: this.r.int(1, 1e9), bpm: 100, form: [['A', 8, 1, 1], ['B', 8, 1, 1], ['A', 8, 1, 1]] }) : id === 'martino' ? { title: 'Fra Martino', by: 'canone a due voci', bpm: 112, bar: 4, tracks: {} } : getSong(id), bar = S.bar || 4; let dx = [], sx = [], beats;
    if (id === 'martino') { const [v, n] = leggi(MARTINO); for (let k = 0; k < 2; k++) v.forEach(([b, d, m]) => { dx.push([b + k * n, d, m]); sx.push([b + k * n + 8, d, m - 12]); }); beats = n * 2 + 8; }
    else {
      dx = chartOf(S, this.by(1, .5, .25)).map(n => [n.b, n.d, n.m]); beats = S.beats; if (id === 'minuetto') { const [v, n] = leggi(MINUETTO); beats = n * 2; dx = dx.filter(x => x[0] < beats); for (let k = 0; k < 2; k++) v.forEach(([b, d, m]) => sx.push([b + k * n, d, m])); }
      else for (let b = 0; b < beats; b += bar) { const p = [...new Set(S.tracks.chords.notes.filter(n => n[0] >= b && n[0] < b + bar).map(n => n[2] % 12))].slice(0, 3); if (p.length < 3) continue; const r = 48 + p[0], [a, c] = [48 + p[1], 48 + p[2]]; if (!this.lv) sx.push([b, bar * .95, r]); else if (this.lv === 1) sx.push([b, 1.9, r], [b + (bar > 3 ? 2 : 1), 1.8, a], [b + (bar > 3 ? 2 : 1), 1.8, c]); else [r, a, c, a].slice(0, bar).forEach((m, i) => sx.push([b + i, .95, m])); }
    }
    const vel = +(o.velocita || 80) / 100, k = S.tracks, solo = o.mani || 'due'; this.startSong({ title: S.title, by: S.by, bpm: Math.round(S.bpm * vel), bar, beats, sections: [], tracks: { dx: { inst: 'piano', gain: 1, notes: dx.map(x => [...x, .8]) }, sx: { inst: 'piano', gain: .9, notes: sx.map(x => [...x, .7]) }, ...(k.kick ? { kick: { gain: .4, notes: k.kick.notes.filter(n => n[0] < beats) }, hat: { gain: .3, notes: k.hat.notes.filter(n => n[0] < beats && n[0] % .5 === 0) } } : { click: { inst: 'click', gain: .16, notes: Array.from({ length: beats }, (_, i) => [i, .05, i % bar ? 78 : 84, .5]) } }) } }, { delay: 3.2 });
    const Z = zone(this.W, this.H); this.mani = [[dx, 'dx', 'MELODIA', C.mint], [sx, 'sx', 'ARMONIA', C.yel]].map(([L, id, n, col], i) => { const note = L.map(([b, d, m]) => ({ t: b * this.spb, d: d * this.spb, m, st: 0 })).sort((a, b) => a.t - b.t || a.m - b.m), ms = note.map(x => x.m); let lo = Math.min(...ms), hi = Math.max(...ms); while (hi - lo < 11) hi++; const io = solo === 'due' || solo === id; if (io) this.pl.level(id, 0); return { id, n, col, note, io, i: 0, K: new Tasti(this, { lo, hi, N: quanti(Z[i][2]), note }) }; });
    this.total = this.mani.reduce((s, h) => s + (h.io ? h.note.length : 0), 0); this.win = this.by(.18, .15, .12); this.nomi = this.by(2, 1, 1); this.presi = { dx: 0, sx: 0 };
  }
  colpo(h, m, p) {
    this.play('piano', m, 0, .5, .001); const t = this.pl.pos(p.t), v = h.note.filter(n => !n.st && Math.abs(n.t - t) <= this.win); let n = v.find(n => n.m === m) || v.find(n => h.K.vicino(p, n.m)); if (!h.io) return this.play('piano', m, 0, .4, .5);
    if (!n) { this.play('piano', m, 0, .4, .7); if (v.length) { this.combo = 0; const [x, y, w] = h.K.rect(m); this.fx.say('NOTA SBAGLIATA', clamp(x + w / 2, 80, this.W - 80), y - 24, C.dim, 20); } return; }
    n.st = 1; this.presi[h.id]++; this.play('piano', n.m, 0, clamp(n.d * .8, .25, 1.6), .9); const [x, y, w] = h.K.rect(n.m); this.good(judge(Math.min(.139, Math.abs(t - n.t) * .14 / this.win)), x + w / 2, y + 6, h.col);
  }
  lift(p) { this.mani.forEach(h => h.K.held.delete(p.id)); } cancel() { this.mani.forEach(h => h.K.held.clear()); }
  frame(now) {
    this.begin(now); const { g, W, H } = this, t = this.pl.pos(now), Z = zone(W, H), see = this.by(2.3, 1.9, 1.6);
    this.mani.forEach((h, i) => {
      const [x, y, w, hh] = Z[i], kh = clamp(hh * .44, 84, 170), ky = y + hh - kh, px = (ky - y) / see; h.K.segui(t); const nx = h.note.find(n => !n.st), pi = h.note.filter(n => !h.io && t >= n.t && t < n.t + Math.min(.4, n.d)).map(n => n.m);
      h.K.draw(x, ky, w, kh, { nomi: this.nomi, on: (m, p) => this.colpo(h, m, p), fill: m => pi.includes(m) ? h.col : h.io && this.lv < 2 && nx && h.note.some(n => !n.st && n.m === m && Math.abs(n.t - nx.t) < .01) && nx.t - t < .9 ? h.col : null });
      g.save(); g.beginPath(); g.rect(x, y, w, ky - y); g.clip(); g.fillStyle = C.deep; g.fillRect(x, y, w, ky - y); const B = this.song.bar * this.spb; for (let b = Math.ceil(t / B); b * B < t + see; b++) { g.fillStyle = C.up; g.fillRect(x, ky - (b * B - t) * px, w, 2); } if (t < 1) text(g, h.io ? h.n : `${h.n}: la suona il telefono`, x + w / 2, y + 18, 17, C.dim, 'center', 700);
      while (h.i < h.note.length && (h.note[h.i].st || !h.io) && h.note[h.i].t < t - 1) h.i++; for (let j = h.i; j < h.note.length && h.note[j].t < t + see; j++) { const n = h.note[j]; if (h.io && !n.st && n.t < t - this.win) { n.st = 3; this.bad(); } if (n.st === 1) continue; const [[kx, , kw], dopo] = h.K.dove(n), y1 = ky - (n.t - t) * px, L = clamp(n.d * px * .85, 16, 90); g.globalAlpha = (dopo ? .4 : 1) * (h.io ? 1 : .35); g.fillStyle = n.st === 3 ? '#47605e' : nero(n.m) ? C.sky : h.col; g.beginPath(); g.roundRect(kx + 2, y1 - L, kw - 4, L, 5); g.fill(); g.globalAlpha = 1; }
      g.restore(); g.fillStyle = h.col; g.fillRect(x, ky - 3, w, 3); if (h.io) h.K.avviso(t);
    });
    this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); if (this.combo > 4) text(g, this.combo, W / 2, 34, 34, C.dim); if (t < 0) { this.say(this.song.title, H * .34, 32); this.say(this.song.by, H * .34 + 28, 16, C.dim, 400); } this.fx.draw(g, now);
    if (t > this.pl.length + 1.2) this.byAcc(this.mani.filter(h => h.io).map(h => [h.id === 'dx' ? 'Mano destra' : 'Mano sinistra', `${this.presi[h.id]} su ${h.note.length}`]));
  }
  demo(now) { const t = this.pl.pos(now); for (const h of this.mani) if (h.io && h.K.a) for (const n of h.note) if (!n.st && t >= n.t && t < n.t + .1) h.K.tocca(n.m, now); }
}
