// Chi gioca da solo: serve alle prove e al giocatore automatico. Tre modi: a caso, ingordo (corre e spara), ragionato.
import { AZ, N, LW, LH, X, Y, I, dist, strade, via, vede, tiro, vivi, minaccia, attacco, rischioVia, lati, passi_, gitt, uno, visto } from './regole.js';
const { max, min, abs } = Math, D8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
export const esegui = (s, m) => AZ[m[0]](s, m[1] && uno(s, m[1]), m[0] === 'spara' || m[0] === 'sopprimi' || m[0] === 'kit' || m[0] === 'ferma' ? uno(s, m[2]) : m[2], m[3]);
const liberi = s => vivi(s, 0).filter(u => u.pa > 0), nem = s => s.U.filter(n => n.l && n.v && !n.morto && !n.arreso);
export function aCaso(s, r) {
  const L = liberi(s); if (!L.length) return null; const u = L[Math.floor(r() * L.length)], S = strade(s, u), M = []; for (let i = 0; i < N; i++) if (S.C[i] > 0 && S.C[i] <= passi_(s, u) * u.pa) M.push(i);
  const T = nem(s).filter(n => vede(s, u.i, n.i)), A = [['guardia', u.id]]; if (M.length) A.push(['muovi', u.id, M[Math.floor(r() * M.length)]], ['muovi', u.id, M[Math.floor(r() * M.length)]]); if (T.length) A.push(['spara', u.id, T[Math.floor(r() * T.length)].id], ['spara', u.id, T[0].id]);
  if (s.tipo === 'recupera' && !s.ob[0].chi && dist(u.i, s.ob[0].i) <= 1.6) return ['prendi', u.id]; if (s.tipo === 'sabota' && u.pa > 1 && s.ob.some(o => !o.ok && dist(u.i, o.i) <= 1.6)) return ['piazza', u.id]; return A[Math.floor(r() * A.length)];
}
const metaOb = (s, u) => s.tipo === 'recupera' ? s.ob[0].chi === u.id ? 'casa' : s.ob[0].chi ? null : s.ob[0].i : s.tipo === 'sabota' ? s.ob.filter(o => !o.ok).sort((a, b) => dist(a.i, u.i) - dist(b.i, u.i))[0]?.i ?? null : null;
export function ingordo(s) { // spara appena vede qualcuno col tiro migliore, altrimenti corre avanti
  const u = liberi(s)[0]; if (!u) return null; if (s.tipo === 'recupera' && !s.ob[0].chi && dist(u.i, s.ob[0].i) <= 1.6) return ['prendi', u.id]; if (s.tipo === 'sabota' && u.pa > 1 && s.ob.some(o => !o.ok && dist(u.i, o.i) <= 1.6)) return ['piazza', u.id];
  const T = nem(s).filter(n => vede(s, u.i, n.i)).map(n => [n, tiro(s, u, n)]).sort((a, b) => b[1].p - a[1].p)[0], porta = s.ob?.[0].chi === u.id; if (T && !porta && (T[1].p >= 30 || u.pa < 2)) return ['spara', u.id, T[0].id];
  const S = strade(s, u, u.i, 0), m = metaOb(s, u), ve = nem(s), q = porta ? 'casa' : m ?? (ve.length ? ve.sort((a, b) => dist(a.i, u.i) - dist(b.i, u.i))[0].i : s.tipo === 'tieni' ? null : I(X(u.i), 2)); if (q === null) return ['guardia', u.id]; const W = q === 'casa' ? casa(s, u, S) : ver(s, u, q); let b = null, bv = 1e9; for (let i = 0; i < N; i++) if (S.C[i] <= passi_(s, u) * u.pa) { const v = W[i] + S.C[i] * .001; if (v < bv) { bv = v; b = i; } } return b === null || b === u.i ? ['guardia', u.id] : ['muovi', u.id, b];
}
function casa(s, u, S) { let b = I(5, LH - 2), c = 1e9; for (let y = LH - 2; y < LH; y++) for (let x = 0; x < LW; x++) if (S.C[I(x, y)] < c) { c = S.C[I(x, y)]; b = I(x, y); } return ver(s, u, b); }
function ver(s, u, i) { if (!s.c[i]) return strade(s, u, i, 1).C; const A = D8.map(([a, b]) => I(X(i) + a, Y(i) + b)).filter(j => j >= 0 && !s.c[j]); const L = A.map(j => strade(s, u, j, 1).C); return L.length ? L[0].map((v, k) => min(...L.map(C => C[k]))) : new Float32Array(N).fill(50); }
export function ragiona(s) {
  const L = liberi(s); if (!L.length) return null; const Ne = nem(s), att = Ne.filter(n => n.sv), corsa = !!s.preso;
  // obiettivi a portata di mano, compagni da salvare
  for (const u of L) { if (s.tipo === 'recupera' && !s.ob[0].chi && dist(u.i, s.ob[0].i) <= 1.6 && att.length < 3) return ['prendi', u.id]; if (s.tipo === 'sabota' && u.pa > 1 && s.ob.some(o => !o.ok && dist(u.i, o.i) <= 1.6)) return ['piazza', u.id]; }
  for (const t of s.U) if (t.l === 0 && t.terra && !t.stab && !t.morto) { const V = L.filter(u => dist(u.i, t.i) <= 1.6).sort((a, b) => (b.zaino === 'kit' && b.nz ? 1 : 0) - (a.zaino === 'kit' && a.nz ? 1 : 0))[0]; if (V) return V.zaino === 'kit' && V.nz ? ['kit', V.id, t.id] : ['ferma', V.id, t.id]; if (t.terra <= 2) { let b = null; for (const u of L) { const S = strade(s, u); for (let i = 0; i < N; i++) if (dist(i, t.i) <= 1.6 && S.C[i] <= passi_(s, u) && u.pa === 2) { const m = minaccia(s, u, i) + rischioVia(s, u, S, i); if (!b || m < b.m) b = { m, u, i }; } } if (b && (b.m < 4 || t.terra === 1)) return ['muovi', b.u.id, b.i]; } }
  for (const u of L) if (u.zaino === 'kit' && u.nz) { const t = vivi(s, 0).filter(t => t.hp <= t.mx - 4 && dist(t.i, u.i) <= 1.6)[0]; if (t) return ['kit', u.id, t.id]; }
  // granate: due avversari, o uno coperto che si può finire
  for (const u of L) if (u.zaino === 'granata' && u.nz && att.length) { let b = null; for (let i = 0; i < N; i++) if (dist(u.i, i) <= gitt(u)) { const q = z => max(abs(X(z.i) - X(i)), abs(Y(z.i) - Y(i))) < 2, C = Ne.filter(q); if (!C.length || s.U.some(z => z.l === 0 && !z.morto && q(z))) continue; const v = C.reduce((a, z) => a + min(3, z.hp) + (z.hp <= 3 ? 2.5 : 0) + (z.pronto ? 1 : 0), 0); if (v > (b?.v || 0)) b = { v, i }; } if (b && b.v >= 5) return ['granata', u.id, b.i]; }
  let best = null; const fretta = s.turno > 5 ? .1 : 0;
  for (const u of L) {
    const S = strade(s, u), mossa = u.pa === 2, m = metaOb(s, u), porta = m === 'casa', W = porta ? casa(s, u, S) : m !== null ? ver(s, u, m) : null, guida = !porta && !Ne.length && m === null && s.tipo !== 'tieni' && !(s.tipo === 'recupera'), pross = guida ? avanti(s, u) : null;
    for (let i = 0; i < N; i++) { if (i !== u.i && (!mossa || S.C[i] > passi_(s, u))) continue; const a = attacco(s, u, i, { fia: 1.05 }), mi = minaccia(s, u, i), pr = s.U.some(n => n.l && n.pronto?.i !== undefined && !n.morto && max(abs(X(n.pronto.i) - X(i)), abs(Y(n.pronto.i) - Y(i))) < 2) ? 4 : 0;
      const mir = s.U.some(n => n.pronto?.t === u.id && !n.morto && vede(s, n.i, i)) ? 1.5 : 0;
      let v = a.v * 1.15 - mi * .75 - pr - mir - rischioVia(s, u, S, i) * .9 + max(...lati(s, i)) * .22; if (u.sopp && i !== u.i) v -= 1.5; if (porta) v -= W[i] * .7; else if (W) v -= W[i] * (corsa || !att.length ? .28 : .1); else if (pross) v -= pross[i] * .16; if (s.tipo === 'tieni') v -= max(0, dist(i, s.ob[0].i) - 4) * .8; const am = vivi(s, 0).filter(z => z !== u).map(z => dist(z.i, i)); v -= max(0, min(...am, 9) - 5) * .3; if (!att.length && Ne.length === 0) v -= max(0, LH - Y(i) - 6 - s.turno * 2.4) * .3;
      if (i !== u.i) v -= .15; const q = a.v + (i === u.i ? .4 : 0); const cl = v + q * .0; if (!u._b || cl > u._b.v) u._b = { v: cl, i, a, mi, q }; }
    const z = u._b; delete u._b; const w = { u, ...z }; if (!best || w.q > best.q) best = w;
  }
  const { u, i, a, mi } = best; if (i !== u.i) return ['muovi', u.id, i];
  if (u.zaino === 'fumo' && u.nz && u.pa === 2 && att.length > 1) { const G = vivi(s, 0).filter(z => max(abs(X(z.i) - X(u.i)), abs(Y(z.i) - Y(u.i))) < 2), M = G.reduce((q, z) => q + minaccia(s, z, z.i), 0); if (M > 4) return ['fumo', u.id, u.i]; }
  if (a.t) { if (u.k === 'appoggio' && a.p < 45 && a.t.sv && !a.t.sopp && a.t.hp > 2) { const t = att.filter(n => vede(s, u.i, n.i) && !n.sopp).sort((x, y) => (y.pronto ? 5 : 0) + NEP[y.k] - (x.pronto ? 5 : 0) - NEP[x.k])[0]; if (t) return ['sopprimi', u.id, t.id]; } if (u.k === 'fuciliere' && u.pa === 2 && a.p < 80 && a.p > 15) return ['spara', u.id, a.t.id, 1]; if (a.p >= 28 || att.length < 2 && a.p > 12) return ['spara', u.id, a.t.id]; }
  // niente di buono da colpire: si va avanti piano finché non si vede nessuno, poi di guardia o tutto giù
  return mi > 3 ? ['riparo', u.id] : ['guardia', u.id];
}
const NEP = { guardia: 1, battitore: 1.5, mitraglia: 2, cecchino: 2.5, granatiere: 1.5, capitano: 1.4 };
function avanti(s, u) { const Q = Object.entries(s.visti).filter(([id]) => !uno(s, id)?.v).map(x => x[1]).sort((a, b) => dist(a, u.i) - dist(b, u.i))[0]; if (Q !== undefined) return ver(s, u, Q); // cerca dove non si è ancora guardato
  s.gia ??= []; for (const z of vivi(s, 0)) if (!s.gia.includes(z.i)) s.gia.push(z.i); let b = null; for (let y = 1; y < LH - 4; y += 3) for (let x = 1; x < LW; x += 3) { const i = I(x, y); if (s.c[i] || s.gia.some(g => dist(g, i) < 5 && vede(s, g, i))) continue; const v = dist(i, u.i); if (!b || v < b.v) b = { v, i }; } if (!b) { s.gia = []; return ver(s, u, I(5, 6)); } return ver(s, u, b.i); }
