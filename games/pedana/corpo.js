// Lo scheletro e le pose: niente disegno, così la stessa forma serve a mostrare un colpo e a decidere se tocca.
// Misure guardando a destra, y in su, origine fra i piedi. Mani in lunghezze di braccio dalla spalla, piedi in lunghezze di gamba da terra, w angolo dell'arma, wl quanto è lunga, r giro di tutto il corpo.
const { sin, cos, hypot, min, max, PI, acos, atan2 } = Math;
export const BASE = { x: 0, y: 0, l: .08, h: 0, a: [.55, -.25], b: [.35, -.35], p: [.24, 0], q: [-.24, 0], w: 1.2, wl: 1, r: 0, s: 1, k: -.5, al: 1 };
const lerp = (a, b, t) => a + (b - a) * t;
export const mix = (A, B, t) => { const o = {}; for (const k in BASE) { const a = A[k] ?? BASE[k], b = B[k] ?? BASE[k]; o[k] = a.length ? [lerp(a[0], b[0], t), lerp(a[1], b[1], t)] : lerp(a, b, t); } return o; };
const dolce = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), scatto = t => 1 - (1 - min(1, max(0, t))) ** 3;
function piega(x0, y0, x1, y1, A, B, verso) { let dx = x1 - x0, dy = y1 - y0, d = hypot(dx, dy) || .01; const m = A + B; if (d > m * .995) { const f = m * .995 / d; dx *= f; dy *= f; d = m * .995; x1 = x0 + dx; y1 = y0 + dy; } const c = max(-1, min(1, (A * A + d * d - B * B) / (2 * A * d))), an = atan2(dy, dx) + verso * acos(c); return [x0 + cos(an) * A, y0 + sin(an) * A, x1, y1]; }
export function scheletro(E, p) {
  const { L, T, A, R, W = 0, C = 0 } = E, k = E.s || 1, hx = p.x * L, hy = L * .94 + p.y * L, sx = hx + sin(p.l) * T, sy = hy + cos(p.l) * T, ang = p.l + p.h, D = R * .95, hd = [sx + sin(ang) * D, sy + cos(ang) * D], al = p.al;
  const lato = E.sp || 5, [eax, eay, max_, may] = piega(sx + lato * .5, sy - 4, sx + lato * .5 + p.a[0] * A * al, sy - 4 + p.a[1] * A * al, A * .5 * al, A * .5 * al, -1), [ebx, eby, mbx, mby] = piega(sx - lato * .5, sy - 4, sx - lato * .5 + p.b[0] * A, sy - 4 + p.b[1] * A, A * .5, A * .5, -1);
  const [kax, kay, pax, pay] = piega(hx + lato * .3, hy, p.p[0] * L, p.p[1] * L + 3, L * .52, L * .52, 1), [kbx, kby, pbx, pby] = piega(hx - lato * .3, hy, p.q[0] * L, p.q[1] * L + 3, L * .52, L * .52, 1);
  const J = { an: [hx, hy], sp: [sx, sy], te: hd, ga: [eax, eay], ma: [max_, may], gb: [ebx, eby], mb: [mbx, mby], ka: [kax, kay], pa: [pax, pay], kb: [kbx, kby], pb: [pbx, pby], la: [sx + lato * .5, sy - 4], lb: [sx - lato * .5, sy - 4] };
  if (W) J.ar = [J.ma[0] + cos(p.w) * W * p.wl, J.ma[1] + sin(p.w) * W * p.wl]; if (C) J.co = [hx + cos(PI + p.k) * C, hy + 3 - sin(PI + p.k) * C * -1];
  const cx = hx, cy = hy + T * .45, c = cos(p.r), s = sin(p.r), q = 1 / p.s; for (const n in J) { let [x, y] = J[n]; if (p.r) { const X = x - cx, Y = y - cy; x = cx + X * c + Y * s; y = cy - X * s + Y * c; } J[n] = [x * q * k, y * p.s * k]; }
  J.R = R * k; J.r = p.r; J.l = ang + p.r; J.w = p.w - p.r; J.k = k; return J;
}
// chiavi di ogni gesto: carica, colpo, fine. giro: giri interi durante il colpo
const G = {
  jab: [{ a: [.15, .1], b: [.4, .1], l: -.05, w: 1.8 }, { a: [1, .08], b: [-.1, .1], l: .2, x: .12, p: [.42, 0], w: .15 }],
  pugno: [{ a: [-.6, .15], b: [.75, .2], l: -.35, x: -.2, h: .2, p: [.3, 0], q: [-.4, 0], w: 2.4 }, { a: [1, .05], b: [-.6, -.1], l: .42, h: -.2, x: .32, p: [.62, 0], q: [-.55, 0], w: .1 }],
  montante: [{ a: [.2, -.85], b: [.5, .3], y: -.34, l: .3, p: [.36, 0], q: [-.32, 0], w: -.9 }, { a: [.28, 1], b: [-.4, -.3], y: .06, l: -.12, p: [.22, 0], q: [-.24, .06], w: 1.6 }, { a: [-.1, .95], b: [-.4, -.3], l: -.25, w: 2.4 }],
  basso: [{ a: [.1, -.2], b: [.3, 0], y: -.46, l: .3, p: [.2, .1], q: [-.36, 0], w: .4 }, { a: [.4, -.2], b: [-.5, .1], y: -.5, l: -.12, p: [.98, .04], q: [-.32, 0], w: -.1 }],
  calcio: [{ a: [.3, .2], b: [.3, 0], l: -.2, p: [.25, .5], q: [-.12, 0] }, { a: [-.2, .1], b: [.45, .2], l: -.42, h: .3, x: .05, p: [1.08, .82], q: [-.14, 0] }],
  alto: [{ a: [.4, .1], b: [.2, 0], y: -.2, l: .1, p: [.3, .15] }, { a: [-.5, -.1], b: [-.3, -.4], l: -.62, h: .3, p: [.5, 1.72], q: [-.06, 0] }],
  mazza: [{ a: [-.32, .92], b: [-.05, .95], l: -.36, x: -.16, h: .2, p: [.34, 0], q: [-.42, 0], w: 2.75 }, { a: [.86, -.12], b: [.6, -.2], l: .5, x: .26, h: -.2, p: [.6, 0], q: [-.5, 0], w: -.32 }, { a: [.6, -.6], b: [.35, -.6], l: .6, x: .26, p: [.6, 0], q: [-.5, 0], w: -.85 }],
  taglio: [{ a: [-.5, .5], b: [.55, .1], l: -.24, x: -.1, p: [.34, 0], q: [-.36, 0], w: 2.6 }, { a: [.98, .06], b: [-.6, 0], l: .3, x: .2, p: [.55, 0], q: [-.46, 0], w: -.05 }, { a: [.5, -.55], b: [-.55, 0], l: .3, x: .2, p: [.55, 0], q: [-.46, 0], w: -.9 }],
  affondo: [{ a: [-.4, .02], b: [.5, .3], l: -.2, x: -.16, p: [.3, 0], q: [-.4, 0], w: .05 }, { a: [1, .06], b: [-.7, .1], l: .44, h: -.24, x: .36, p: [.72, 0], q: [-.62, 0], w: 0 }],
  terra: [{ a: [-.1, 0], b: [.4, -.1], y: -.44, l: .3, p: [.34, 0], q: [-.36, 0], w: .5 }, { a: [.86, -.42], b: [-.4, 0], y: -.48, l: .42, p: [.42, 0], q: [-.44, 0], w: -.18 }],
  tondo: [{ a: [-.8, -.1], b: [.4, .2], y: -.3, l: 0, p: [.4, 0], q: [-.4, 0], w: 3.35 }, { a: [.85, -.3], b: [-.6, 0], y: -.34, l: .1, p: [.46, 0], q: [-.46, 0], w: -.1 }, { a: [-.8, -.3], b: [.6, 0], y: -.34, l: -.1, p: [.46, 0], q: [-.46, 0], w: -3.1 }],
  spaccata: [{ a: [.4, .3], b: [-.4, .3], y: -.1, l: 0, p: [.1, .3], q: [-.1, .3] }, { a: [.5, .5], b: [-.5, .5], y: -.62, l: 0, p: [1, .06], q: [-1, .06] }],
  testata: [{ a: [-.4, -.2], b: [-.3, -.2], l: -.42, h: -.2, x: -.12, p: [.3, 0], q: [-.36, 0] }, { a: [-.5, -.1], b: [-.6, -.1], l: .8, h: .2, x: .34, p: [.5, 0], q: [-.55, 0] }],
  spallata: [{ a: [-.1, .1], b: [-.2, 0], l: .1, x: -.1, p: [.3, 0], q: [-.4, 0] }, { a: [.1, -.35], b: [-.55, -.1], l: .75, h: -.35, x: .2, y: -.12, p: [.5, .12], q: [-.7, .1] }],
  palmi: [{ a: [.1, .1], b: [0, .1], l: -.24, x: -.1, w: 1.9 }, { a: [.98, .12], b: [.85, .05], l: .24, x: .14, p: [.45, 0], q: [-.4, 0], w: .5 }],
  pesante: [{ a: [-.1, 1], b: [-.25, .95], l: -.3, x: -.1, y: .05, h: .3 }, { a: [.75, -.55], b: [.6, -.6], y: -.28, l: .75, x: .14, p: [.44, 0], q: [-.44, 0] }],
  magia: [{ a: [-.1, .7], b: [.3, .2], l: -.2, w: 2 }, { a: [.9, .25], b: [-.4, 0], l: .22, x: .1, p: [.4, 0], w: .2 }],
  soffio: [{ a: [-.4, -.1], b: [-.4, -.1], l: -.3, h: -.2, k: .3 }, { a: [-.3, -.2], b: [-.4, -.2], l: .42, h: .25, x: .16, p: [.45, 0], q: [-.4, 0], k: -.6 }],
  coda: [{ l: .2, y: -.1, k: -1.2, a: [.3, 0] }, { l: -.35, y: -.24, k: 2.9, a: [-.4, .2], b: [.4, 0], p: [.4, 0], q: [-.3, 0] }, { l: -.1, y: -.2, k: 3.7 }],
  codasu: [{ l: .4, y: -.2, k: -.6 }, { l: .7, y: -.12, k: -1.9, a: [.6, -.5], b: [.3, -.6] }, { l: .4, k: -2.6 }],
  // in aria
  giro: [{ a: [.7, .1], b: [-.7, .1], p: [.2, .3], q: [-.2, .3], w: 0 }, { a: [.9, 0], b: [-.9, 0], p: [.3, .25], q: [-.3, .25], l: 0, w: 0 }],
  volante: [{ a: [.3, .3], b: [0, .1], l: -.1, p: [.2, .5], q: [-.1, .4] }, { a: [-.4, .3], b: [.3, .3], l: -.5, h: .3, p: [1.1, .62], q: [.1, .42] }],
  dietro: [{ a: [.4, .1], b: [.3, 0], l: .2, p: [.2, .45], q: [.1, .5] }, { a: [.6, -.2], b: [.5, .2], l: .8, h: -.4, p: [.1, .4], q: [-1.12, .9] }],
  capriola: [{ a: [.4, .4], b: [-.2, .4], l: .1, p: [.2, .4], q: [-.1, .5] }, { a: [-.5, .1], b: [.4, .1], l: -.5, p: [.25, 1.7], q: [.1, .5] }],
  pesta: [{ a: [.5, .7], b: [-.5, .7], y: .2, p: [.14, .62], q: [-.04, .62] }, { a: [.6, .9], b: [-.6, .9], y: .12, l: 0, p: [.07, -.1], q: [-.06, -.02] }],
  picca: [{ a: [.2, .6], b: [0, .5], y: .1, p: [.2, .5], q: [-.1, .6], w: -1.2 }, { a: [.15, -.5], b: [-.1, -.3], y: .1, l: .15, p: [.36, .5], q: [-.3, .55], w: -1.57 }],
  mazzaria: [{ a: [-.3, .9], b: [-.1, .9], l: -.3, p: [.1, .5], q: [-.3, .4], w: 2.7 }, { a: [.86, -.05], b: [.5, -.1], l: .42, p: [.3, .5], q: [-.4, .3], w: -.3 }, { a: [.4, -.7], b: [.2, -.6], l: .5, p: [.3, .5], q: [-.4, .3], w: -1.2 }],
  mazzadie: [{ a: [.7, .1], b: [.4, .1], l: .1, p: [.2, .4], q: [-.1, .5], w: .2 }, { a: [-.92, .15], b: [-.6, .1], l: -.36, p: [.4, .4], q: [-.2, .3], w: 3.05 }],
  mazzasu: [{ a: [.6, .2], b: [.4, .2], p: [.2, .4], q: [-.1, .5], w: .1 }, { a: [.1, 1], b: [-.1, .7], l: -.1, p: [.2, .2], q: [-.2, .3], w: 1.57 }, { a: [-.6, .6], b: [-.4, .3], p: [.2, .2], q: [-.2, .3], w: 2.9 }],
  sale: [{ y: -.3, a: [.3, -.5], b: [-.3, -.5], p: [.2, .1], q: [-.2, .1], w: -.8 }, { a: [.2, 1], b: [-.35, .4], l: 0, y: .05, p: [.12, -.05], q: [-.16, .12], w: 1.45, s: 1.08 }],
  razzi: [{ y: -.2, a: [-.3, -.8], b: [-.5, -.7] }, { a: [-.5, -.75], b: [-.7, -.6], l: .05, p: [.12, -.02], q: [-.14, .02], s: 1.05 }],
  battito: [{ a: [.2, .8], b: [-.2, .8], y: -.1, k: .2 }, { a: [.5, -.6], b: [-.5, -.6], p: [.1, .1], q: [-.2, .15], k: -1.1, s: 1.05 }],
  presa: [{ a: [.2, .3], b: [0, .3], l: -.1 }, { a: [.98, .2], b: [.9, .05], l: .36, x: .24, p: [.5, 0], q: [-.45, 0], w: 1.9 }],
  scaglia: [{ a: [-.6, .55], b: [.4, .3], l: -.3, w: 2.2 }, { a: [.95, .25], b: [-.4, -.1], l: .32, x: .15, p: [.45, 0], q: [-.4, 0], w: .3 }],
  risposta: [{ a: [.2, .5], b: [.5, .1], l: -.1, y: -.08, w: 1.9 }, { a: [.35, .42], b: [.55, .12], l: -.05, y: -.1, w: 1.75 }],
  urlo: [{ a: [.2, .3], b: [.1, .3], y: -.18, l: .25, h: .3 }, { a: [.85, .55], b: [-.85, .55], l: -.3, h: -.3, p: [.45, 0], q: [-.45, 0] }],
};
export const GESTI = G;
export function gesto(n, t, a, b, c, base, giri = 0) {
  const K = G[n], fin = K[2] || K[1], a1 = a * .62; let o;
  if (t < a1) o = mix(base, K[0], dolce(t / a1)); else if (t < a + 1) o = mix(K[0], K[1], ((t - a1) / (a + 1 - a1)) ** 2); else if (t < a + b) o = mix(K[1], fin, (t - a - 1) / max(1, b)); else o = mix(fin, base, dolce((t - a - b) / max(1, c)));
  if (giri) { const u = min(1, max(0, (t - a1) / (a + b + c * .35 - a1))); o.r += giri * 2 * PI * dolce(u); } return o;
}
const S = (t, v = 1) => sin(t * v);
export function posaStato(f) {
  const E = f.E, B = { ...BASE, ...E.posa }, t = f.t, vx = f.vx * f.dir;
  switch (f.st) {
    case 'terra': { const v = Math.abs(f.vx); if (v < .5) { const k = S(f.eta, E.lento ? .055 : .085); return mix(B, { ...B, y: (B.y || 0) - .035 - k * .03, a: [B.a[0], B.a[1] + k * .06], l: B.l + k * .025 }, 1); }
      const u = min(1, v / 5), F = f.strada / (E.L * (E.s || 1)) * 1.15, s = sin(F), c = cos(F), am = .42 + .34 * u; return mix(B, { l: (.12 + .34 * u) * (vx < 0 ? -.4 : 1), y: -.08 + Math.abs(c) * .1 * u, h: -.12 * u, p: [s * am, max(0, c) * .42 * u], q: [-s * am, max(0, -c) * .42 * u], a: E.W ? mix(B, { a: [B.a[0] - s * .2, B.a[1] + .05] }, 1).a : [-s * .8, -.35 + Math.abs(s) * .25], b: [s * .8, -.35 + Math.abs(s) * .25], w: B.w + s * .1, k: -.4 + s * .25 }, dolce(v / 1.2)); }
    case 'giu': return mix(B, { y: -.42, l: .34, p: [.34, 0], q: [-.32, 0], a: [.5, -.2], b: [.3, -.3] }, dolce(t / 5));
    case 'aria': case 'sfinito': { const su = max(-1, min(1, f.vy / 8)), o = su > 0 ? mix({ ...B, p: [.3, .3], q: [-.1, .16], a: [.55, .05], b: [-.45, .05], y: .05 }, { ...B, p: [.18, .5], q: [-.12, .02], a: [.4, .7], b: [-.4, -.5], l: .06, s: 1.05 }, su) : mix({ ...B, p: [.3, .3], q: [-.1, .16], a: [.55, .05], b: [-.45, .05], y: .05 }, { ...B, p: [.22, .2], q: [-.24, .06], a: [.7, .6], b: [-.7, .6], l: -.04 }, -su); if (f.capr > 0) o.r = (1 - f.capr / 22) * 2 * PI; if (f.st === 'sfinito') { o.h = .4; o.a = [.3, .9]; o.b = [-.3, .9]; } return o; }
    case 'atterra': return mix({ ...B, y: -.4, l: .3, s: .9, p: [.34, 0], q: [-.34, 0], a: [.5, -.4], b: [-.3, -.4] }, B, dolce(t / 12));
    case 'scudo': return mix(B, { y: -.2, l: .1, h: .1, a: [.5, .25], b: [.55, .1], p: [.32, 0], q: [-.32, 0] }, dolce(t / 4));
    case 'schiva': return f.E.aria || f.y0a ? mix(B, { r: 0, a: [.2, .1], b: [-.1, .1], p: [.2, .4], q: [-.1, .4], s: .96 }, 1) : t < 22 ? { ...mix(B, { y: -.45, l: .7, h: .4, p: [.16, .3], q: [-.1, .35], a: [.4, -.1], b: [.3, -.1] }, 1), r: dolce(t / 22) * 2 * PI * f.versoS } : B;
    case 'scarto': return mix(B, { x: -.2, l: -.35, h: -.1, a: [.1, .3], b: [-.4, 0], p: [.1, 0] }, dolce(t / 5) * (1 - dolce((t - 15) / 8)));
    case 'male': { const k = 1 - min(1, t / max(1, f.hs)); return f.forte ? { ...mix(B, { l: -.5, h: -.4, a: [.5, .7], b: [-.2, .9], p: [.6, .5], q: [.3, .2] }, 1), r: f.giraV || 0 } : mix(B, { l: -.45 * k, h: -.35 * k, a: [.5, .3], b: [-.2, .3], x: -.1 * k, p: [.3, 0], q: [-.25, f.pt ? 0 : .3] }, 1); }
    case 'steso': return { ...mix(B, { l: 0, a: [.3, .8], b: [-.3, .7], p: [.1, .1], q: [-.1, .1], y: -.12 }, 1), r: -1.5, s: 1 };
    case 'stordito': return mix(B, { l: .2 + S(t, .09) * .16, h: S(t, .13) * .3, a: [.2, -.8], b: [-.1, -.8], y: -.1, w: -.8 }, 1);
    case 'bordo': return { ...mix(B, { a: [.36, .92], b: [.22, .9], p: [.06, .1], q: [-.12, .02 + S(f.eta, .1) * .03], l: .05, y: .1, w: 1.8 }, 1) };
    case 'sale': { const u = dolce(t / 22); return mix(mix(B, { a: [.3, .9], b: [.2, .9], p: [.1, .2], q: [0, 0] }, 1), { ...B, y: -.4, l: .5, a: [.5, -.6] }, u); }
    case 'tiene': return mix(B, { a: [.85, .25], b: [.8, .1], l: -.05, p: [.3, 0], q: [-.32, 0] }, 1);
    case 'preso': return mix(B, { l: -.2, h: S(t, .3) * .15, a: [.2, .4], b: [-.1, .5], p: [.14, .12 + S(t, .3) * .06], q: [-.1, .2 - S(t, .3) * .06], y: .12 }, 1);
    case 'gelato': return { ...mix(B, { a: [.5, .4], b: [-.4, .3], p: [.2, .1], q: [-.2, .1] }, 1), r: f.pt ? 0 : (f.giraV || 0) };
    case 'attesa': return mix(B, { a: [.4, -.2], b: [-.3, -.3] }, 1);
    case 'vince': { const k = Math.abs(S(t, .11)); return mix(B, { a: [.25, .95], b: [-.35, .9 - k * .3], y: k * .16, p: [.2, k * .2], q: [-.2, k * .12], l: -.1, h: -.12, w: 1.55 }, dolce(t / 14)); }
    case 'perde': return mix(B, { y: -.5, l: .5, h: .5, a: [.4, -.7], b: [.2, -.7], p: [.3, 0], q: [-.4, 0], w: -.6 }, dolce(t / 20));
    default: return B;
  }
}
