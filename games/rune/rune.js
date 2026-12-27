// Le ventidue rune: forma, natura e riconoscimento del tratto. Tutto senza disegno, si prova con node games/rune/prova.mjs rune
// Ogni runa si disegna senza staccare il dito, in un verso o nell’altro e, se è chiusa, cominciando da dove si vuole.
const { PI, cos, sin, hypot, min, max, abs, atan2, round } = Math, arco = (cx, cy, rx, ry, a, b, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * PI / 180; return [cx + rx * cos(t), cy + ry * sin(t)]; });
const stella = Array.from({ length: 6 }, (_, i) => { const a = -PI / 2 + i * 4 * PI / 5; return [.5 + .5 * cos(a), .52 + .5 * sin(a)]; });
// g: genere (cosa, azione, forma, misura) · p: punti in un quadrato di lato 1 · c: chiusa
export const RUNE = {
  fuoco: { g: 'cosa', c: 1, p: [[.5, 0], [.98, .9], [.02, .9], [.5, 0]] },
  acqua: { g: 'cosa', p: [...arco(.25, .5, .25, .24, 180, 360, 14), ...arco(.75, .5, .25, .24, 180, 0, 14).slice(1)] },
  aria: { g: 'cosa', p: Array.from({ length: 60 }, (_, i) => { const a = i / 59 * 4.5 * PI, r = .04 + .46 * i / 59; return [.5 + r * cos(a), .5 + r * sin(a)]; }) },
  pietra: { g: 'cosa', p: [[0, .92], [.2, .06], [.5, .62], [.8, .06], [1, .92]] },
  luce: { g: 'cosa', c: 1, p: stella },
  radice: { g: 'cosa', p: [[.5, 1], [.5, .54], ...arco(.5, .27, .27, .27, 90, 450, 26)] },
  suono: { g: 'cosa', p: [[0, .66], [.125, .34], [.25, .66], [.375, .34], [.5, .66], [.625, .34], [.75, .66], [.875, .34], [1, .66]] },
  togli: { g: 'azione', p: [[.08, .05], [.5, .95], [.92, .05]] },
  spingi: { g: 'azione', p: [[.1, .05], [.92, .5], [.1, .95]] },
  attira: { g: 'azione', p: [[.9, .05], [.08, .5], [.9, .95]] },
  ferma: { g: 'azione', p: [[.14, 1], [.62, .42], ...arco(.5, .25, .22, .24, 40, -220, 20), [.86, 1]] },
  specchio: { g: 'azione', c: 1, p: Array.from({ length: 49 }, (_, i) => { const t = i / 48 * 2 * PI; return [.5 + .5 * sin(t), .5 + .46 * sin(t) * cos(t)]; }) },
  rompi: { g: 'azione', p: [[.08, .06], [.92, .06], [.08, .94], [.92, .94]] },
  raggio: { g: 'forma', p: [[.1, .95], [.9, .05]] },
  muro: { g: 'forma', p: [[.08, .92], [.08, .08], [.92, .08], [.92, .92]] },
  cerchio: { g: 'forma', c: 1, p: arco(.5, .5, .48, .48, -90, 270, 40) },
  pioggia: { g: 'forma', p: [[.74, 0], [.74, .68], ...arco(.47, .68, .27, .3, 0, 180, 16)] },
  passaggio: { g: 'forma', p: [...arco(.5, .26, .32, .25, -20, -270, 18), ...arco(.5, .75, .32, .24, -90, 160, 18)] },
  grande: { g: 'misura', p: [[0, .1], [.26, .92], [.5, .3], [.74, .92], [1, .1]] },
  lungo: { g: 'misura', p: Array.from({ length: 73 }, (_, i) => { const t = i / 72 * 6 * PI; return [.12 + .76 * i / 72 - .13 * sin(t), .5 + .24 * cos(t)]; }) },
  dopo: { g: 'misura', c: 1, p: [[.1, .04], [.9, .04], [.1, .96], [.9, .96], [.1, .04]] },
  due: { g: 'misura', p: [...arco(.36, .26, .44, .25, -140, 85, 16), ...arco(.36, .74, .48, .25, -85, 140, 16)] },
};
export const NOMI = Object.keys(RUNE), DI = g => NOMI.filter(n => RUNE[n].g === g);
const N = 48;
const lungh = P => { let s = 0; for (let i = 1; i < P.length; i++) s += hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
export function passi(P, n = N) { const L = lungh(P); if (!(L > 0)) return Array.from({ length: n }, () => [...P[0]]); const I = L / (n - 1), O = [[...P[0]]]; let D = 0, a = P[0]; for (let i = 1; i < P.length; i++) { const b = P[i]; let d = hypot(b[0] - a[0], b[1] - a[1]); while (D + d >= I && O.length < n) { const t = (I - D) / d; a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; O.push(a); d = hypot(b[0] - a[0], b[1] - a[1]); D = 0; if (d < 1e-12) break; } D += d; a = b; } while (O.length < n) O.push([...P.at(-1)]); return O; }
const riq = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of P) { a = min(a, x); b = min(b, y); c = max(c, x); d = max(d, y); } return { x: a, y: b, w: c - a, h: d - b }; };
// centro e grandezza: il lato più lungo vale 1
const norma = P => { const r = riq(P), s = max(r.w, r.h, 1e-9); return { P: P.map(([x, y]) => [(x - r.x - r.w / 2) / s, (y - r.y - r.h / 2) / s]), w: r.w / s, h: r.h / s }; };
const gira = (P, a) => { const c = cos(a), s = sin(a); return P.map(([x, y]) => [x * c - y * s, x * s + y * c]); };
const verso = P => P.map((_, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
const M = Object.fromEntries(NOMI.map(n => { const r = RUNE[n], q = norma(passi(r.p)), giri = []; const base = q.P; for (const inv of [0, 1]) { const B = inv ? [...base].reverse() : base; if (r.c) for (let k = 0; k < 16; k++) { const j = k * 3, C = B.slice(0, -1); giri.push([...C.slice(j), ...C.slice(0, j), C[j]]); } else giri.push(B); } return [n, { n, c: r.c, w: q.w, h: q.h, L: lungh(q.P), giri: giri.map(P => ({ P, V: verso(P) })) }]; }));
const piano = (A, VA, B, VB) => { let s = 0; for (let i = 0; i < N; i++) s += hypot(A[i][0] - B[i][0], A[i][1] - B[i][1]) + .09 * (1 - VA[i][0] * VB[i][0] - VA[i][1] * VB[i][1]); return s / N; };
// confronto elastico: un pezzo disegnato più lungo o più corto non rovina il resto
const F = new Float64Array(N * N); function elastico(A, VA, B, VB, k = 7) { F.fill(1e9); for (let i = 0; i < N; i++) for (let j = max(0, i - k); j <= min(N - 1, i + k); j++) { const d = hypot(A[i][0] - B[j][0], A[i][1] - B[j][1]) + .09 * (1 - VA[i][0] * VB[j][0] - VA[i][1] * VB[j][1]); const p = i || j ? min(i ? F[(i - 1) * N + j] + .006 : 1e9, j ? F[i * N + j - 1] + .006 : 1e9, i && j ? F[(i - 1) * N + j - 1] : 1e9) : 0; F[i * N + j] = p + d; } return F[N * N - 1] / N; }
const ANG = [0, -8, 8, -16, 16, -24, 24, -31, 31].map(a => a * PI / 180);
// toglie il tremolio e i punti fermi di chi disegna piano
export function pulisci(P) { P = P.filter(q => q && isFinite(q[0]) && isFinite(q[1])); if (P.length < 2) return P; const r = riq(P), e = max(r.w, r.h) * .018, O = [P[0]]; for (const q of P) if (hypot(q[0] - O.at(-1)[0], q[1] - O.at(-1)[1]) >= e) O.push(q); if (hypot(P.at(-1)[0] - O.at(-1)[0], P.at(-1)[1] - O.at(-1)[1]) > e * .3) O.push(P.at(-1)); let R = passi(O, 80); for (let g = 0; g < 2; g++) R = R.map((q, i) => i && i < 79 ? [(R[i - 1][0] + 2 * q[0] + R[i + 1][0]) / 4, (R[i - 1][1] + 2 * q[1] + R[i + 1][1]) / 4] : q); return R; }
const spigoli = P => { let k = 0; for (let i = 3; i < P.length - 3; i++) { const a = atan2(P[i][1] - P[i - 3][1], P[i][0] - P[i - 3][0]), b = atan2(P[i + 3][1] - P[i][1], P[i + 3][0] - P[i][0]), d = abs(atan2(sin(b - a), cos(b - a))); if (d > 1.25) { k++; i += 4; } } return k; };
export const SOGLIA = .175;
// punti → { n nome, d distanza, q precisione 0-1, alt altra runa possibile, perche, lista, G tratto e modello sovrapposti, male }
export function riconosci(punti, note = NOMI, lato = 0) {
  const r0 = punti.length ? riq(punti) : { w: 0, h: 0 }; if (punti.length < 3 || max(r0.w, r0.h) < lato * .16) return { n: null, perche: 'piccola', lista: [] };
  const A0 = norma(passi(pulisci(punti))), R = [];
  for (const n of NOMI) { const T = M[n]; let m = null; for (const a of ANG) { let Q = a ? norma(gira(A0.P, a)) : A0; const sx = min(1.45, max(.7, T.w / max(.02, Q.w))), sy = min(1.45, max(.7, T.h / max(.02, Q.h))), st = abs(Math.log(sx / sy)); Q = Q.P.map(([x, y]) => [x * sx, y * sy]); const V = verso(Q), pen = abs(a) * .055 + st * .05; for (const g of T.giri) { const d = piano(Q, V, g.P, g.V) + pen; if (!m || d < m.d) m = { n, d, a, Q, V, g, pen, st: sx / sy }; } } R.push(m); }
  R.sort((a, b) => a.d - b.d); const cima = R.slice(0, 7); for (const m of cima) { let b = 1e9; for (const g of M[m.n].giri) if (piano(m.Q, m.V, g.P, g.V) < m.d + .1) { const d = elastico(m.Q, m.V, g.P, g.V) + m.pen; if (d < b) { b = d; m.g = g; } } m.d = min(m.d, b); } cima.sort((a, b) => a.d - b.d);
  const m = cima[0], u = cima[1], T = M[m.n], male = m.Q.map((q, i) => { let d = 1; for (let j = max(0, i - 5); j <= min(N - 1, i + 5); j++) d = min(d, hypot(q[0] - m.g.P[j][0], q[1] - m.g.P[j][1])); return d; });
  // che cosa non andava, dal più evidente
  const gap = hypot(A0.P[0][0] - A0.P[N - 1][0], A0.P[0][1] - A0.P[N - 1][1]), l = lungh(m.Q) / T.L, sp = spigoli(passi(pulisci(punti), 48)), st = spigoli(m.g.P); let peg = 0, terzo = 0; for (let k = 0; k < 3; k++) { const s = male.slice(k * 16, k * 16 + 16).reduce((a, b) => a + b, 0); if (s > peg) { peg = s; terzo = k; } }
  const perche = T.c && gap > .26 ? 'aperta' : l < .74 ? 'manca' : l > 1.34 ? 'troppo' : abs(m.a) > .27 ? 'storta' : m.st > 1.6 ? 'stretta' : m.st < .62 ? 'larga' : st > 0 && sp < st - 1 && ['fuoco', 'rompi', 'dopo', 'muro', 'luce', 'suono'].includes(m.n) ? 'spigoli' : ['inizio', 'mezzo', 'fine'][terzo];
  const q = max(0, min(1, (SOGLIA - m.d) / (SOGLIA - .045))), out = { d: m.d, q, perche, male, G: { Q: m.Q, T: m.g.P }, lista: cima.map(x => [x.n, x.d]), simile: m.n };
  if (m.d > SOGLIA) return { ...out, n: null }; if (!note.includes(m.n)) { const v = cima.find(x => note.includes(x.n)); if (v && v.d < SOGLIA * .8 && v.d < m.d * 1.25) return { ...out, n: v.n, simile: v.n, d: v.d, q: max(0, (SOGLIA - v.d) / SOGLIA) }; return { ...out, n: null, perche: 'ignota' }; }
  return { ...out, n: m.n, alt: u && u.d < SOGLIA && u.d < m.d * 1.16 && note.includes(u.n) ? u.n : null };
}
export const forza = q => .8 + .35 * q;
