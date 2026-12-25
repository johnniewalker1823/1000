import { Frasi } from '../../js/frasi.js';
import { C } from '../../js/base.js';
import { composeBase, getSong, chartOf } from '../../js/music.js';
import Segui from './segui.js';
// frasi di due o quattro battute: melodia a destra, armonia a sinistra, sempre più fitte
class Ricrea extends Frasi {
  constructor(api) { super(api); const b = api.opt.fonte; this.S = b === 'classici' ? this.r.shuffle(['gioia', 'korobeiniki', 'antro', 'cancan', 'minuetto']).map(getSong) : null; this.parte(); }
  nuova(k) {
    const r = this.r, fit = Math.min(3, this.lv + Math.floor(k / 3)); for (let t = 0; ; t++) {
      const S = this.S ? this.S[(k + t) % this.S.length] : composeBase({ seed: r.int(1, 1e9), bpm: 92, form: [['A', 8, 1, 1]] }), bar = S.bar || 4, nb = k < 2 && !this.lv ? 1 : k < 5 ? 2 : this.lv ? 4 : 2, beats = nb * bar, da = r.int(0, Math.floor(S.beats / bar) - nb) * bar; const mel = chartOf(S, [1, 1, .5, .25][fit]).filter(n => n.b >= da && n.b < da + beats).map(n => [n.b - da, Math.min(n.d, beats - n.b + da), n.m]), arm = []; const min = Math.min(...mel.map(n => n[2])), max = Math.max(...mel.map(n => n[2])); let ok = mel.length >= nb * 2 && mel.length <= nb * [3, 4, 6, 8][fit] && max - min <= 16 && new Set(mel.map(n => n[2])).size > 1;
      for (let b = 0; b < beats; b += bar) { const p = [...new Set(S.tracks.chords.notes.filter(n => n[0] >= da + b && n[0] < da + b + bar).map(n => n[2] % 12))].slice(0, 3); if (p.length < 3) { ok = false; break; } const o = m => { while (m > 59) m -= 12; while (m < 43) m += 12; return m; }, R = o(48 + p[0]), A = o(48 + p[1]), Q = o(48 + p[2]), V = [A, Q].map(m => m < R ? m + 12 : m).sort((x, y) => x - y); const m2 = Math.floor(bar / 2) || 1; if (fit === 0) arm.push([b, bar * .95, R]); else if (fit === 1) arm.push([b, m2, R], [b + m2, bar - m2, V[1]]); else if (fit === 2) arm.push([b, m2, R], [b + m2, bar - m2, V[0]], [b + m2, bar - m2, V[1]]); else for (let i = 0; i < bar; i++) arm.push([b + i, .95, [R, V[0], V[1], V[0]][i]]); }
      const a = arm.map(n => n[2]); if (Math.max(...a) - Math.min(...a) > 19) ok = false; if (!ok && t < 200) continue; const up = Math.max(0, Math.ceil((60 - min) / 12)) * 12; return { bpm: this.by(72, 84, 96), bar, beats, parti: [{ n: 'MANO DESTRA', b: 'DESTRA', col: C.mint, note: mel.map(([b, d, m]) => [b, d, m + up]) }, { n: 'MANO SINISTRA', b: 'SINISTRA', col: C.yel, note: arm }] };
    }
  }
}
export default class { constructor(api) { return new (api.opt.modo === 'segui' ? Segui : Ricrea)(api); } }
