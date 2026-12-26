// Finali a carte scoperte: ricerca completa di chi vince se tutti giocano al meglio. Nessuna stima.
import { mosse, chiave, togli, peso, forte, tot, conta, mk, NR, leggi, batte, carte, RN } from './regole.js';
import { ragiona, istinto, ingordo, ugu } from './mente.js';
const IT = { s: 0, c: 1, t: 2, t1: 3, t2: 4, sc: 5, sp: 6, ae: 7, a1: 8, a2: 9, q1: 10, q2: 11, b: 12, r: 13 };
export class Cerca {
  constructor(pad, tetto = 400000) { this.pad = pad; this.m = new Map(); this.n = 0; this.tetto = tetto; this.mm = new Map(); }
  mosse(c, k, u) { const q = k + '|' + (u ? IT[u.t] * 1000 + u.k * 20 + u.n : ''); let L = this.mm.get(q); if (!L) { L = mosse(c, u).map(m => [m, togli(c, m), peso(m)]).sort((a, b) => forte(a[0]) - forte(b[0]) || b[2] - a[2] || a[0].k - b[0].k); this.mm.set(q, L); } return L; }
  // vero se vince la parte di chi deve muovere. st: { c, tu, ult: { m, g } | null, passi }
  vince(c, tu, ult, passi) {
    const k = [chiave(c[0]), chiave(c[1]), chiave(c[2])], q = `${k.join()},${tu},${passi},${ult ? ult.g * 100000 + IT[ult.m.t] * 1000 + ult.m.k * 20 + ult.m.n : ''}`, v = this.m.get(q); if (v !== undefined) return v; if (++this.n > this.tetto) throw new Error('tetto');
    let ok = false; const L = this.mosse(c[tu], k[tu], ult?.m), io = tu === this.pad, d = (tu + 1) % 3, pari = (d === this.pad) === io; const mio = L.some(x => !x[1].some(y => y));
    if (mio) ok = true; else { const passa = () => { const a = passi === 1 ? ult.g : d, r = passi === 1 ? this.vince(c, a, null, 0) : this.vince(c, d, ult, 1); return (a === this.pad) === io ? r : !r; };
      const amico = ult && (ult.g === this.pad) === io; if (amico && passa()) ok = true; if (!ok) for (const [m, r] of L) { const n = c.slice(); n[tu] = r; const e = this.vince(n, d, { m, g: tu }, 0); if (pari ? e : !e) { ok = true; break; } } if (!ok && ult && !amico && passa()) ok = true; }
    this.m.set(q, ok); return ok;
  }
  // tutte le mosse con l'esito: [[mossa | null, vince la parte di chi muove]]
  tutte(st) { const { c, tu, ult, passi } = st, io = tu === this.pad, d = (tu + 1) % 3, L = mosse(c[tu], ult?.m).map(m => { const r = togli(c[tu], m); if (!tot(r)) return [m, true]; const n = c.slice(); n[tu] = r; const e = this.vince(n, d, { m, g: tu }, 0); return [m, (d === this.pad) === io ? e : !e]; }); if (ult) { const a = passi === 1 ? ult.g : d, r = passi === 1 ? this.vince(c, a, null, 0) : this.vince(c, d, ult, 1); L.push([null, (a === this.pad) === io ? r : !r]); } return L; }
}
export const statoDi = s => ({ c: s.H.map(conta), tu: s.tu, ult: s.ult && { m: s.ult.m, g: s.ult.g }, passi: s.passi, pad: s.pad });
// quanto dura al massimo la difesa: chi perde sceglie la mossa che lascia a chi vince meno strade giuste
export function difendi(s, r) {
  const st = statoDi(s), Z = new Cerca(s.pad, 900000); let T; try { T = Z.tutte(st); } catch { return null; } const v = T.filter(x => x[1]), g = s.tu; if (v.length) { const L = v.map(x => x[0]); return { m: L.sort((a, b) => (a ? forte(a) * 9 - peso(a) + a.k * .1 : 3) - (b ? forte(b) * 9 - peso(b) + b.k * .1 : 3))[0], vince: true }; }
  let best = T[0][0], bv = 1e9; for (const [m] of T) { const n = { c: st.c.slice(), tu: (g + 1) % 3, ult: st.ult, passi: 0 }; if (m) { n.c[g] = togli(st.c[g], m); n.ult = { m, g }; } else { n.passi = s.passi + 1; if (n.passi === 2) { n.tu = s.ult.g; n.ult = null; n.passi = 0; } } let w; try { const U = Z.tutte(n), si = U.filter(x => x[1]).length; w = si / Math.max(1, U.length) + (m && forte(m) ? .05 : 0) + (U.length < 2 ? .5 : 0); if ((n.tu === s.pad) === (g === s.pad)) w = .6; } catch { w = .8; } if (w < bv) { bv = w; best = m; } } return { m: best, vince: false };
}
export const scriviM = L => L.map(c => c.toString(36).padStart(2, '0')).join(''), leggiM = t => t.match(/../g)?.map(x => parseInt(x, 36)) || [];
// --- mani da risolvere. d da 1 a 60: sale il numero di carte e scende il numero di strade giuste
// { H, pad, io, tu, ult, k } con chi gioca al posto 0
export const grado = d => ({ mie: Math.min(11, 4 + Math.floor(d / 7)), loro: Math.min(8, 3 + Math.floor(d / 11)), vie: d < 8 ? .5 : d < 20 ? .34 : d < 35 ? .2 : .12, trap: d < 6 ? 0 : d < 18 ? 1 : 2 });
export function crea(r, d, o = {}) {
  const G = grado(d), t0 = performance.now(); let ris = null, bv = -1;
  for (let giro = 0; giro < (o.giri || 4000); giro++) {
    if (performance.now() - t0 > (o.ms || 4000) && (ris || giro > 300)) break; if (performance.now() - t0 > (o.ms || 4000) * 3) break;
    const pad = r() < .5 ? 0 : r.int(1, 2), lo = r.int(0, 5), maz = []; for (let x = 0; x < 54; x++) if (x >= lo * 4 && (r() < .75 || x > 43)) maz.push(x); r.shuffle(maz);
    // mani con qualche combinazione vera dentro, non carte sparse
    const prendiC = n => { const H = []; let g = 0; while (H.length < n && g++ < 30) { const c = conta(maz), L = mosse(c).filter(m => peso(m) <= n - H.length && peso(m) > 1 && (!forte(m) || r() < .02)); const m = r() < .45 && L.length ? r.pick(L) : mk('s', r.pick(maz.map(x => x < 52 ? x >> 2 : x - 39))); for (const x of carte(maz, m)) { H.push(x); maz.splice(maz.indexOf(x), 1); } } return H.slice(0, n); };
    const n0 = G.mie, H = [0, 1, 2].map(g => prendiC(Math.max(2, g ? pad === g ? G.mie + r.int(0, 1) : G.loro + r.int(-1, 1) : n0 + r.int(-1, 1)))), c = H.map(conta); let tu = 0, ult = null;
    if (r() < .4) { const g = pad === 0 ? 2 : pad; const L = mosse(conta(maz)).filter(m => !forte(m) && peso(m) <= 5); if (!L.length) continue; const m = r.pick(L); ult = { m, g, L: carte(maz, m) }; if (g === 1) tu = 0; } const passi = ult && ult.g === 1 ? 1 : 0;
    const Z = new Cerca(pad, d < 15 ? 25000 : 70000); let T; try { const st = { c, tu, ult, passi }; if (!Z.vince(c, tu, ult, passi)) continue; T = Z.tutte(st); } catch { continue; }
    if (T.length < 4) continue; const si = T.filter(x => x[1]), q = si.length / T.length; if (q > G.vie || si.some(x => x[0] && peso(x[0]) === H[0].length)) continue;
    const v = { g: 0, mie: c[0], nas: c[1].map((x, i) => x + c[2][i]), note: new Array(NR).fill(0), q: H.map(h => h.length), pad, tu: 0, ult, passi, bombe: 0, gio: [1, 1, 1], log: [] }; const sb = m => !si.some(x => ugu(x[0], m)); let tr = 0; tr += sb(ingordo(v)); tr += sb(istinto({ c, q: v.q, tu: 0, ult, passi, pad, bombe: 0, gio: [1, 1, 1] }, 0)); if (tr < G.trap) { if (tr <= bv) continue; }
    bv = tr; ris = { H: H.map(h => scriviM(h.sort((a, b) => b - a))), pad, ult: ult ? [ult.g, scriviM(ult.L)] : null, d, vie: si.length, su: T.length }; if (tr >= G.trap) break;
  } return ris;
}
export function daProva(P) { const H = P.H.map(leggiM), s = { fase: 'gioco', H: H.map(h => h.slice().sort((a, b) => (b < 52 ? b >> 2 : b - 39) - (a < 52 ? a >> 2 : a - 39) || a - b)), sotto: [], primo: 0, tu: 0, asta: [], base: 1, pad: P.pad, ult: null, passi: 0, bombe: 0, gio: [1, 1, 1], log: [], fuori: [], vince: -1 }; if (P.ult) { const L = leggiM(P.ult[1]); s.ult = { m: leggi(L), g: P.ult[0], L }; s.passi = P.ult[0] === 1 ? 1 : 0; } return s; }
