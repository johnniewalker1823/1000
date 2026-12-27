// Esempi da ascoltare fatti da noi, senza voci registrate: il suono in mezzo a due a. Niente pagina: si prova con node.
import { vocale, FORM, TIMBRI } from './suoni.js';
const { PI, sin, cos, min, max, floor, random, exp, abs } = Math;
// fruscio fra due altezze
function soffio(sr, dur, lo, hi, forza, voce = 0, f0 = 112) { const n = floor(dur * sr), y = new Float32Array(n), F = [lo, hi].map((f, i) => { const w = 2 * PI * min(f, sr * .46) / sr, a = sin(w) / 1.42, c = cos(w), k = 1 + a, s = i ? 1 : -1, b = (1 - s * c) / 2 / k; return { b0: b, b1: i ? 2 * b : -2 * b, b2: b, a1: -2 * c / k, a2: (1 - a) / k, x1: 0, x2: 0, y1: 0, y2: 0 }; }); let q = 0; for (let i = 0; i < n; i++) { let v = random() * 2 - 1; for (const f of F) { const z = f.b0 * v + f.b1 * f.x1 + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2; f.x2 = f.x1; f.x1 = v; f.y2 = f.y1; f.y1 = z; v = z; } q = i / sr * f0 % 1; const e = min(1, i / (.012 * sr), (n - i) / (.015 * sr)); y[i] = e * (v * forza * (voce ? .55 + .45 * cos(2 * PI * q) : 1) + (voce ? voce * (sin(2 * PI * q) + .5 * sin(4 * PI * q) + .25 * sin(6 * PI * q)) : 0)); } return y; }
const muto = (sr, d, voce = 0) => voce ? soffio(sr, d, 200, 400, 0, voce) : new Float32Array(floor(d * sr)), T = TIMBRI[0];
const v = (sr, F, dur, amp = .8) => { const y = vocale(F, sr, { ...T, dur: dur + .06 }); return y.map(x => x * amp / .8); };
// pezzi incollati sovrapponendo un poco i bordi
function unisci(sr, L) { const o = floor(.022 * sr), n = L.reduce((s, x) => s + x.length, 0) - o * (L.length - 1), y = new Float32Array(max(1, n)); let p = 0; L.forEach(x => { for (let i = 0; i < x.length; i++) y[p + i] += x[i]; p += x.length - o; }); let m = 0; for (const x of y) m = max(m, abs(x)); return y.map(x => x * .8 / (m || 1)); }
const CONS = {
  s: (r, d) => [soffio(r, .11 * d, 5200, 9000, .28)], ṡ: r => [soffio(r, .085, 4200, 7600, .16, .2)], š: (r, d) => [soffio(r, .15, 2100, 5200, .42)], ž: r => [soffio(r, .09, 2100, 5200, .2, .2)],
  z: r => [muto(r, .1), soffio(r, .075, 6000, 9400, .22)], ż: r => [muto(r, .08, .16), soffio(r, .075, 5200, 7900, .15, .2)], č: (r, d) => [muto(r, .075 * d), soffio(r, .08, 2100, 5200, .46)], ǧ: (r, d) => [muto(r, .065 * d, .16), soffio(r, .055, 2100, 5200, .24, .18)],
};
export const HA = s => s in FORM || s in CONS || s.length === 2 && s[0] === s[1] && 'sčǧ'.includes(s[0]);
export function esempio(s, sr) { if (FORM[s]) return v(sr, FORM[s], .55); const g = s.length === 2, c = CONS[g ? s[0] : s]; return c ? unisci(sr, [v(sr, FORM.a, g ? .12 : .17), ...c(sr, g ? 2.3 : 1), v(sr, FORM.a, .2)]) : null; }
