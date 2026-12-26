// Lo scontro: cinque secondi, tutti insieme, senza caso. Stessi ordini, stesso risultato.
import { vede, riparo, libero, stanza } from './mappa.js';
const { PI, hypot, atan2, abs, min, max, cos, sin } = Math;
export const DT = .1, TURNO = 5, TAU = PI * 2, G = PI / 180;
// v = caselle al secondo · gira = gradi al secondo · base(d) = secondi per prendere qualcuno alla distanza d, da fermi senza mirare · corsa = quanto peggiora muovendosi (0 = non può)
export const TIPI = {
  fucile: { n: 'Fucile', v: 1.7, gira: 330, corsa: 1.8, base: d => .72 + .025 * d, breve: 'Buono a ogni distanza, male in movimento.', dice: 'Se la cava a ogni distanza. In movimento ci mette quasi il doppio: meglio arrivare prima e aspettare.' },
  mitra: { n: 'Mitraglietta', v: 2.15, gira: 420, corsa: 1.25, base: d => d < 3 ? .42 : .42 + (d - 3) * .3, breve: 'Rapidissima entro 3 caselle.', dice: 'Veloce, e spara bene anche camminando. Entro 3 caselle è la più rapida, da lontano è lenta.' },
  tiratore: { n: 'Tiro lungo', v: 1.35, gira: 200, corsa: 0, base: d => d < 2.5 ? 1.5 : .74, breve: 'Da lontano, solo da ferma.', dice: 'Da ferma, in mira, è la più rapida a ogni distanza. Non spara in movimento e da vicino è goffa.' },
  scudo: { n: 'Scudo', v: 1.4, gira: 190, corsa: 1.35, base: d => .85 + .07 * d, breve: 'Da davanti ci vuole il triplo.', dice: 'Da davanti ci vuole il triplo per prenderla. Di lato e alle spalle no.' },
  ospite: { n: 'Persona da portare fuori', v: 1.6, gira: 300, corsa: 0, base: () => 99, breve: 'Non ha armi. Va protetta.', dice: 'Non ha armi. Se viene presa, la prova è persa.' }
};
export const MIRA = .55, RIPARO = 2.5, SCUDO = 3, LARGO = 65 * G, STRETTO = 28 * G, VICINO = 1.3, ASSESTO = .3;
export const diff = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; else if (d < -PI) d += TAU; return d; };
// ordini: { corre, p: [{ x, y, att, sg: undefined | { a: 1 } (torna a guardare avanti) | { x, y, mira }, giu: undefined | true | false }, …] }; p[0] è dove si trova
export const fermo = u => ({ corre: false, p: [{ x: u.x, y: u.y, att: 0 }] });
// quanto ci mette A a prendere B, e perché
export function tempo(m, a, b, spiega) {
  const T = TIPI[a.t], d = hypot(b.x - a.x, b.y - a.y), base = T.base(d); let k = 1; const F = spiega ? [] : null, muove = a.fer < ASSESTO;
  if (muove) { if (!T.corsa) return spiega ? { t: 99, F: [['in movimento non può sparare', 0]], d, base } : 99; k *= T.corsa; F?.push(['in movimento', T.corsa]); } else if (a.mira) { k *= MIRA; F?.push(['ferma e in mira', MIRA]); } else F?.push(['ferma, senza mirare', 1]);
  if (b.giu && riparo(m, b.x, b.y, a.x, a.y)) { k *= RIPARO; F?.push(['l’altra è giù, dietro un riparo', RIPARO]); }
  if (b.t === 'scudo' && abs(diff(atan2(a.y - b.y, a.x - b.x), b.a)) < 62 * G) { k *= SCUDO; F?.push(['l’altra ha lo scudo davanti', SCUDO]); }
  return spiega ? { t: base * k, F, d, base } : base * k;
}
const parte = (u, o) => { const c = o || fermo(u), v = { id: u.id, q: u.q, t: u.t, x: u.x, y: u.y, a: u.a, giu: !!u.giu, su: !u.fuori, mira: false, sg: null, i: 0, w: 0, o: c, fer: u.fer ?? 1, ber: null, pr: 0, tf: 99 }; punto(v); return v; };
function punto(v) { const p = v.o.p[v.i]; if (p.giu !== undefined) v.giu = p.giu; if (p.sg !== undefined) v.sg = p.sg.a ? null : p.sg; v.w = p.att || 0; }
// S: persone { id, q (squadra), t, x, y, a, giu, fuori }; O: ordini per id. Restituisce lo stato finale, i colpi e, se serve, i fotogrammi
export function azione(m, S, O, { T = TURNO, film = false } = {}) {
  const U = S.map(u => parte(u, O[u.id])), A = U.filter(u => u.q === 0), B = U.filter(u => u.q === 1), colpi = [], Q = [], nt = Math.round(T / DT); let al5 = null;
  U.forEach((u, i) => { const b = S[i].ber; if (b >= 0 && u.su) { const e = U.find(q => q.id === b); if (e && e.su) { u.ber = e; u.pr = S[i].pr || 0; } } });
  const scatto = () => Q.push(U.map(u => [u.x, u.y, u.a, u.giu ? 1 : 0, u.su ? 1 : 0, u.ber ? u.ber.id : -1, u.pr, u.mira ? 1 : 0, u.vel || 0])); if (film) scatto();
  for (let n = 0; n < nt; n++) {
    const t = n * DT; if (n === 50) al5 = U.map(u => [u.x, u.y, u.su]);
    // chi vede chi
    for (const u of U) u.ved = null; for (const a of A) if (a.su) for (const b of B) if (b.su) { const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy); if (!vede(m, a.x, a.y, b.x, b.y)) continue; const an = atan2(dy, dx); nota(a, b, d, an); nota(b, a, d, an + PI); }
    for (const u of U) { if (!u.su) continue; const T = TIPI[u.t]; u.mira = !!(u.sg && u.sg.mira);
      // bersaglio: quello che si prende prima; non si cambia finché si vede
      let b = u.ber && u.ved && u.ved.includes(u.ber) ? u.ber : null; if (!b && u.ved && u.t !== 'ospite') { let k = 1e9; for (const e of u.ved) { const z = tempo(m, u, e) + abs(diff(atan2(e.y - u.y, e.x - u.x), u.a)) / (T.gira * G); if (z < k) { k = z; b = e; } } } if (b !== u.ber) { u.ber = b; u.pr = 0; }
      let v = null; if (b) v = atan2(b.y - u.y, b.x - u.x); else if (u.sg) { const dx = u.sg.x - u.x, dy = u.sg.y - u.y; if (hypot(dx, dy) > .4) v = atan2(dy, dx); }
      const p = u.o.p[u.i + 1], ferma = b && !u.o.corre && u.t !== 'ospite'; let vel = 0; if (u.w > 0) u.w -= DT; else if (p && !ferma) { vel = T.v * (u.giu ? .55 : 1) * (u.mira ? .6 : 1); if (v === null) v = atan2(p.y - u.y, p.x - u.x); }
      if (v !== null) { const g = T.gira * (u.giu ? .6 : 1) * G * DT, d = diff(v, u.a); u.a += abs(d) <= g ? d : d > 0 ? g : -g; }
      u.vel = vel; u.allin = b && abs(diff(v, u.a)) < 9 * G; }
    // chi prende chi, in ordine di tempo esatto dentro il decimo di secondo
    let H = null; for (const u of U) if (u.su && u.ber && u.allin) { const q = tempo(m, u, u.ber), z = DT / q; if (u.pr + z >= 1) (H ||= []).push([(1 - u.pr) / z, u, u.ber]); u.pr += z; }
    if (H) { H.sort((a, b) => a[0] - b[0]); for (const [f, u, b] of H) { if (!u.su && u.tf < t + f * DT - 1e-6) continue; const gia = !b.su; if (gia) continue; b.su = false; b.tf = t + f * DT; colpi.push({ t: b.tf, da: u.id, a: b.id, x: u.x, y: u.y, bx: b.x, by: b.y, per: tempo(m, u, b, true), con: contro(m, b, u) }); } }
    // passi
    for (const u of U) { if (!u.su) continue; if (!u.vel) { u.fer += DT; continue; } u.fer = 0; let r = u.vel * DT; while (r > 0 && u.i < u.o.p.length - 1) { const p = u.o.p[u.i + 1], dx = p.x - u.x, dy = p.y - u.y, d = hypot(dx, dy); if (d <= r + 1e-6) { u.x = p.x; u.y = p.y; r -= d; u.i++; punto(u); if (u.w > 0) break; } else { u.x += dx / d * r; u.y += dy / d * r; r = 0; } } }
    // chi cammina scansa gli altri
    for (let i = 0; i < U.length; i++) for (let j = i + 1; j < U.length; j++) { const a = U[i], b = U[j]; if (!a.su || !b.su) continue; const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy); if (d > .7) continue; const s = (.7 - d) * .6, c = d > .01 ? dx / d : 1, e = d > .01 ? dy / d : 0, px = c * .7 - e * .7, py = e * .7 + c * .7; const f = !a.vel && !b.vel; if (a.vel || (f && !a.ber)) sposta(m, a, -px * s, -py * s); if (b.vel || (f && !b.ber)) sposta(m, b, px * s, py * s); }
    if (film) scatto();
  }
  return { U, colpi, Q, al5 };
}
function nota(a, b, d, an) { if (a.ber === b || d < VICINO || abs(diff(an, a.a)) < (a.sg && a.sg.mira ? STRETTO : LARGO)) (a.ved ||= []).push(b); }
function contro(m, b, u) { if (b.t === 'ospite') return { no: 'Non ha armi.' }; if (b.ber && b.ber !== u) return { no: 'Stava mirando a un’altra persona.' }; if (!b.ber) return { no: 'Non aveva visto chi sparava: guardava altrove.' }; const s = tempo(m, b, u, true); return { ...s, pr: min(.99, b.pr) }; }
function sposta(m, u, x, y) { if (libero(m, u.x + x, u.y + y)) { u.x += x; u.y += y; } }

// ---- prova: chi vince ----
// P = { m, S, giro, max }. Restituisce null, 0, 1 o 2 (pari)
export function applica(P, R) { for (const u of R.U) { const s = P.S.find(q => q.id === u.id); s.x = u.x; s.y = u.y; s.a = u.a; s.giu = u.giu; s.fer = min(1, u.fer); s.ber = u.su && u.ber && u.ber.su ? u.ber.id : -1; s.pr = s.ber >= 0 ? u.pr : 0; if (!u.su) s.fuori = true; } P.giro++; }
const arriva = (m, x, y) => m.uscite.some(e => hypot(e[0] - x, e[1] - y) < .75);
export function esito(P) {
  const { m, S } = P, vivi = [0, 1].map(q => S.filter(u => u.q === q && !u.fuori && u.t !== 'ospite').length), l = m.lato;
  if (m.mis === 'scorta') { const o = S.find(u => u.t === 'ospite'); if (o.fuori) return 1 - l; if (arriva(m, o.x, o.y)) return l; if (!vivi[1 - l]) return l; return P.giro >= P.max ? 1 - l : null; }
  if (m.mis === 'difendi') { if (!vivi[1 - l]) return l; if (!vivi[l]) return 1 - l; const d = [0, 1].map(q => S.filter(u => u.q === q && !u.fuori && stanza(m, u.x, u.y) === m.sala).length); if (d[1 - l] && !d[l]) return 1 - l; return P.giro >= P.max ? l : null; }
  if (!vivi[0] && !vivi[1]) return 2; if (!vivi[0]) return 1; if (!vivi[1]) return 0; return P.giro >= P.max ? vivi[0] > vivi[1] ? 0 : vivi[1] > vivi[0] ? 1 : 2 : null;
}
// squadre: 3-5 persone; nelle prove uguali sono identiche
export function prova(m, r, n) {
  const base = r.shuffle(['mitra', 'tiratore', 'scudo', 'fucile']), comp = k => ['fucile', ...base, 'mitra'].slice(0, k), S = [], NOMI = [['Riva', 'Monti', 'Sala', 'Costa', 'Valle', 'Nardi'], ['Brera', 'Corvi', 'Donati', 'Ferri', 'Grassi', 'Orsini']];
  for (const q of [0, 1]) { const L = m.part[q], osp = m.mis === 'scorta' && q === m.lato, T = comp(osp ? L.length - 1 : L.length); if (osp) T.push('ospite'); L.forEach(([x, y], i) => S.push({ id: q * 10 + i, q, t: T[i], n: T[i] === 'ospite' ? 'Aurora Lenzi' : NOMI[q][i], x, y, a: q ? PI / 2 : -PI / 2, giu: false, fuori: false })); }
  return { m, S, giro: 0, max: m.mis === 'elimina' ? 8 : m.mis === 'difendi' ? 6 : 7 };
}
export { arriva };
