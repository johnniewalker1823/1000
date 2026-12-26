// Il filo della storia: stato, dove sono le persone, che cosa succede quando una tappa finisce. File puro: si prova con node.
import { TAPPE, DOVE, PAROLE } from './storia.js';
import { PARTENZA, note, radice } from './gente.js';
import { MAPPE, passaggio } from './mappe.js';
export const COLPI = ['taglio', 'smorzata', 'rete', 'seconda', 'pallonetto'];
export const nuovo = () => ({ t: 0, seg: {}, sa: {}, note: {}, cl: [...PARTENZA], prove: {}, vinte: {}, perse: {}, mappa: 'piazzale', x: 6.6, y: 21.6, ora: 'giorno', viste: ['piazzale'], min: 0, vinti: 0, persi: 0, gara: null });
export const tappa = S => TAPPE[S.t] || null, finita = S => S.t >= TAPPE.length;
export const cap = S => (tappa(S) || TAPPE.at(-1)).cap, socio = S => S.seg.conIrene ? 'irene' : 'tobia';
export const extra = S => { const v = tappa(S)?.viaggio; return v ? [{ x: 1.6, y: 20.9, w: 4.6, h: 1.1, a: v, px: v === 'lago' ? 23.6 : 1.8, py: 14.8, et: 'Pulmino: ' + MAPPE[v].nome, bus: 1 }] : []; };
export const portaPer = (S, a) => passaggio(S.mappa, a, S.mappa === 'piazzale' ? extra(S) : [...extraDa(S)]);
const extraDa = () => [];
// verso dove guardare: la porta da prendere oppure il punto finale in questa mappa
export function meta(S) { const T = tappa(S); if (!T) return null; if (T.in !== S.mappa) { let p = portaPer(S, T.in); if (!p && T.viaggio) p = passaggio(S.mappa, 'piazzale'); return p ? { x: p.x + p.w / 2, y: p.y + p.h / 2, porta: p } : null; } if (T.p) return { x: T.p[0], y: T.p[1], punto: 1 }; const g = gente(S, S.mappa).find(q => q.id === T.chi); return g ? { x: g.x, y: g.y, chi: g.id } : null; }
export function gente(S, mappa) {
  const T = tappa(S), c = cap(S), notte = S.ora === 'notte', O = [], q = T?.qui || {}, Q = {}; for (const k in q) Q[k === '@socio' ? socio(S) : k] = q[k]; if (T?.viaggio) for (const [k, p] of [['dalia', T.viaggio === 'lago' ? [21.4, 15.2] : [5.6, 13.4]], [socio(S), T.viaggio === 'lago' ? [19.4, 15] : [6.6, 14.4]]]) if (!Q[k]) Q['>' + k] = p;
  for (const k in DOVE) { let d = null; for (const r of DOVE[k]) if (r[0] <= c) d = r; let m, x, y; if (Q['>' + k]) { m = T.viaggio; [x, y] = Q['>' + k]; } else if (Q[k]) { m = T.in; [x, y] = Q[k]; } else { if (!d || notte && !(k === 'tobia') || notte && k !== T?.chi) { if (!(notte && k === T?.chi && d)) continue; } [, m, x, y] = d; if ((m === 'lago' || m === 'riviera') && T?.viaggio !== m) continue; } if (m === mappa && x < 38) O.push({ id: k, x, y, q: Q[k] ? 1 : 0 }); }
  for (const k of ['sarti', 'ghezzi']) if (Q[k] && T.in === mappa) O.push({ id: k, x: Q[k][0], y: Q[k][1], q: 1 }); const P = T?.p && T.in === mappa ? [{ x: T.p[0], y: T.p[1], q: 1 }] : []; return O.filter(a => a.q || a.id === T?.chi || ![...O, ...P].some(b => b !== a && (b.q || b.id === T?.chi) && Math.hypot(a.x - b.x, a.y - b.y) < 1.1));
}
export const parole = (S, id) => { let t = null; for (const [da, x] of PAROLE[id] || []) if (TAPPE.findIndex(q => q.id === da) <= S.t) t = x; return t; };
export function sale(S, id) { const c = S.cl, a = c.indexOf('ale'), b = c.indexOf(radice(id)); if (b >= 0 && b < a) { c.splice(a, 1); c.splice(b, 0, 'ale'); } }
export function annota(S, id, k) { const r = radice(id), L = S.note[r] ||= []; if (L.includes(k) || !note(id).some(n => n[0] === k)) return false; L.push(k); return true; }
// dopo una partita: le abitudini viste almeno due volte finiscono nel taccuino
export function osserva(S, avv, oss) { const N = []; for (const id of avv) for (const [k] of note(id)) if ((oss[k] || 0) >= 2 && annota(S, id, k)) N.push([id, k]); return N; }
// chiude la tappa: v = vinta (se c’era una partita)
export function avanza(S, v = true) {
  const T = tappa(S); if (!T) return; const f = T.fa || {}; if (f.sa) S.sa[f.sa] = 1; if (f.seg) S.seg[f.seg] = 1; if (f.nota) annota(S, ...f.nota); if (f.entra && !S.cl.includes(f.entra)) S.cl.push(f.entra); if (T.segV && v) S.seg[T.segV] = 1; if (T.gara?.scala && v) sale(S, T.gara.avv[0]); S.t++; const n = tappa(S); if (n?.id === 'trenta') { const i = S.cl.indexOf('samira'); if (i > 10) { S.cl.splice(i, 1); S.cl.splice(10, 0, 'samira'); } } if (n?.id === 'dalia' || n?.id === 'rispo') { S.ora = 'giorno'; } S.ora = n?.ora || (n && T.ora && !n.ora && n.cap === T.cap && T.ora !== 'giorno' && n.viaggio ? 'giorno' : S.ora); S.gara = null; return n;
}
export const opzioni = (S, T) => { const g = T.gara, id = g.avv; return { avv: id, alleato: g.socio ? socio(S) + (S.t > 50 ? '2' : '') : undefined, fondo: g.fondo || 'terra', luogo: g.luogo || 'accademia', gente: g.gente || 0, ora: S.ora === 'notte' ? 'giorno' : S.ora, sa: S.sa, giochi: g.giochi }; };
