// Il motore di un sogno: tiene insieme regole, movimento, contatti e disegno. Non sa niente del browser.
import { Tela, tavolozza, seme, vela, LW, LH } from './tela.js';
import { nuova, muovi, corpo, tocca, disegna } from './nora.js';
import { SOGNI1 } from './sogni1.js';
import { SOGNI2 } from './sogni2.js';
import { SOGNI3 } from './sogni3.js';
import { oggetto } from './oggetti.js';
import { stona } from './stonature.js';
import { SOGNI4, MU } from './sogni4.js';
export const SOGNI = [...SOGNI1, ...SOGNI2, ...SOGNI3, ...SOGNI4]; MU.m = muovi;
const fondi = new Map(), { max, min, abs } = Math;
export class Sogno {
  constructor(k, lv, sem) { const S = this.S = SOGNI[k]; this.k = k; this.lv = lv; this.c = { lv, ev: [], r: seme(sem) }; this.s = { t: 0, et: S.usa || '' }; this.n = nuova(...S.via); this.tm = 0; S.inizia(this.s, this.c); if (S.mano) S.mano(this.n); this.n.sus = .85; this.q = 0; }
  // prima del primo comando: Nora si sveglia di soprassalto e poi aspetta
  riposa(dt) { this.n.t += dt; this.n.sus = max(0, this.n.sus - dt); }
  get morto() { return this.s.morto; } get fatto() { return this.s.fatto; } get ev() { return this.c.ev; }
  // i: x (-1, 0, 1), s salto tenuto, sp salto appena premuto, giu, u usa tenuto, up usa appena premuto
  passo(dt, i) {
    const { S, s, n, c } = this; if (s.fatto) return; if (s.morto) { this.tm += dt; s.tm = this.tm; return; } s.t += dt; if (++this.q % 6 === 0) n.ans = (n.ans || 0) + (this.paura() - (n.ans || 0)) * .4; const O = S.dona; if (O && !s.oggetto && abs(n.x - O.x) < 15 && abs(n.y - O.y) < 40) { s.oggetto = s.t; c.ev.push(['raccoglie', 1]); } const o = S.opz?.(s, n, i, c) || {};
    if (S.muovi) S.muovi(s, n, dt, i, c); else { const y0 = n.y, r = muovi(n, i, dt, S.piani(s, n, c), o); if (r.salta) c.ev.push(['salto', 1]); if (r.cade) c.ev.push(['atterra', 1]); for (const [x, y, w, h] of S.muri?.(s, c) || []) if (n.y > y + 2 && n.y - 40 < y + h && n.x > x - 7 && n.x < x + w + 7) { if (y0 <= y + 2) continue; n.x = n.x < x + w / 2 ? x - 7 : x + w + 7; n.vx = n.vp = 0; } }
    n.x = max(8, min((S.largo || LW) - 6, n.x)); S.passo(s, n, dt, i, c); if (s.fatto || s.morto) { if (s.morto) this.muore(s.morto); return; } const C = corpo(n); for (const [f, m] of S.forme(s, n, c)) if (tocca(C, f)) { this.muore(m); return; }
  }
  muore(m) { this.s.morto = m; this.n.faccia = 'paura'; this.c.ev.push(['morte', 1]); }
  // quanto è vicino il pericolo (0-1): lo usa il battito del cuore
  paura() { const { S, s, n, c } = this; if (s.morto) return 1; let p = s.barra ? max(0, 1 - s.barra.v * 1.6) : 0; for (const [f] of S.forme(s, n, c)) { const w = f[0] === 'r' ? f[3] / 2 : 0, h = f[0] === 'r' ? f[4] / 2 : 0, d = Math.hypot(max(0, Math.abs(f[1] + w - n.x) - w), max(0, Math.abs(f[2] + h - n.y + 28) - h)); p = max(p, 1 - (d - 12) / 110); } for (const [k, z] of [['D', 6], ['x', 34]]) if (['persiane', 'sartoria'].includes(S.id) && s[k] !== undefined) p = max(p, 1 - (n.x - s[k] - z) / 130); if (S.ansia) p = max(p, S.ansia(s, n)); if (S.id === 'cassettone') p = max(p, 1 - (s.B - n.y) / 90); if (S.id === 'cappotti' && s.f || S.id === 'neve' && s.f || S.id === 'tetti' && s.q < .8) p = max(p, .75); return max(0, min(1, p)); }
  robot() { return this.S.robot(this.s, this.n, this.c); }
  disegna(T) {
    const { S, s, n, c } = this; let F = fondi.get(S.id); if (!F) { if (fondi.size > 3) fondi.clear(); const P = tavolozza(S.pal), t = new Tela(S.largo || LW, LH); S.fondo(t, P); fondi.set(S.id, F = { P, t }); } const P = this.P = F.P, cx = S.largo ? Math.round(max(0, min(S.largo - LW, S.cam(s, n)))) : 0; this.cam = cx; T.ox = 0; T.copia(F.t, cx); T.ox = cx;
    stona(T, P, S.id, s); S.dietro(T, P, s, n, c); if (S.dona) { const O = S.dona, u = s.oggetto ? s.t - s.oggetto : 0; if (!s.oggetto) { T.oval(O.x, O.y, 7, 2, 0); oggetto(T, P, O.k, O.x, O.y - 8 - Math.abs(Math.sin(s.t * 2.4)) * 3); } else if (u < .8) oggetto(T, P, O.k, O.x + (n.x - O.x) * Math.min(1, u * 2), O.y - 10 - Math.sin(Math.min(1, u * 1.25) * Math.PI) * 34); } let m = null; if (this.tm < .35 || !s.morto) m = disegna(T, P, n); if (s.morto && this.tm) this.svanisce(T, P); S.davanti(T, P, s, n, c, m?.mano, m?.mano0); T.ox = 0; return P;
  }
  // chi perde non si fa male: si sfa in piume chiare che salgono, e ci si ritrova nel letto
  svanisce(T, P) { const { n } = this, t = this.tm, r = seme(9); if (t < .6) disegna(T, P, n, { solo: t < .15 ? 12 : vela(12, max(0, .9 - t * 1.6)) }); for (let i = 0; i < 26; i++) { const a = r() * 6.3, v = 8 + r() * 30, x = n.x + (r() - .5) * 16 + Math.cos(a) * v * t, y = n.y - r() * 50 - t * (14 + r() * 40), l = 1.6 + r() * 1.8, q = a + t * 3; if (t < .7 + r() * .7) T.caps(x, y, .6, x + Math.cos(q) * l * 1.6, y + Math.sin(q) * l, 1.1, i % 3 ? 12 : P.nora[2]); } }
}
