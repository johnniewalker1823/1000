// Come decide chi è guidato dal telefono. Legge solo M.vista, M.conosce e la classifica pubblica: quello che ha davanti chi gioca nella stessa posizione.
// Ciò che esce dalla vista resta nella sua memoria com'era. Fa al massimo una marcia per passo, come tutti, e si accorge delle cose con ritardo.
import { ADUNATA, BORGO, PALUDE, ROCCA, TORRE } from './mondo.js';
import { caso } from './mappe.js';
//  rit passi prima di accorgersi · pausa quanto spesso perde un passo · raccoglie marce al massimo per radunare · storto quanto spesso sceglie a caso · mira 0-1 quanto usa la classifica
export const LIVELLI = [
  { rit: 6, pausa: .42, raccoglie: 7, storto: .2, mira: 0, prudenza: 1.6, spreca: .4, tiene: .55 },
  { rit: 4, pausa: .2, raccoglie: 12, storto: .07, mira: .5, prudenza: 1.25, spreca: .15, tiene: .8 },
  { rit: 1, pausa: .02, raccoglie: 24, storto: 0, mira: 1, prudenza: 1.08, spreca: 0, tiene: 1 },
];
export class Testa {
  constructor(M, id, car, L, seme = 1) { this.M = M; this.id = id; this.p = M.P[id]; this.sq = this.p.sq; this.car = car; this.L = typeof L === 'number' ? LIVELLI[L] : L; this.r = caso(seme * 31 + id * 977 + 5); this.piano = []; this.fa = ''; const n = M.n; this.rc = new Int8Array(n).fill(-1); this.rt = new Int32Array(n); this.rq = new Int32Array(n).fill(-999); this.rocche = new Map(); this.D = {}; this.sfasa = this.r.int(0, 7); for (let i = 0; i < n; i++) if (M.conosce[this.sq][i] && M.ter[i] === ROCCA && !M.amici(M.chi[i], id)) this.rocche.set(M.chi[i], i); } // riaprendo una partita ricorda le rocche già viste
  // quello che ricorda: le proprie caselle sempre, le altre quando se ne accorge
  osserva() {
    const M = this.M, V = M.vista[this.sq], ora = (M.t + this.sfasa) % this.L.rit === 0; for (let i = 0; i < M.n; i++) { if (!V[i]) continue; const c = M.chi[i]; if (c !== this.id && !ora) continue; this.rc[i] = c; this.rt[i] = M.tr[i]; this.rq[i] = M.t; if (c !== this.id && c >= 0 && !M.amici(c, this.id)) this.incontro = 1; if (M.ter[i] === ROCCA && !M.amici(c, this.id)) this.rocche.set(c, i); }
    for (const [c, i] of this.rocche) if (!M.P[c].vivo) this.rocche.delete(c); for (let i = 0; i < M.n; i++) if (this.rc[i] === this.id && M.chi[i] !== this.id) { this.rc[i] = M.vista[this.sq][i] ? M.chi[i] : -1; this.rt[i] = M.vista[this.sq][i] ? M.tr[i] : 1; }
    if (M.t % ADUNATA === 1 || !this.tot) this.tot = M.P.map(p => p.vivo ? M.conta(p.id) : null); // la classifica, che vedono tutti
  }
  mio(i) { return this.M.chi[i] === this.id; }
  chiuso(i) { const M = this.M; return M.conosce[this.sq][i] ? !M.passa(i) : M.sagoma(i); }
  nemico(i) { return this.rc[i] >= 0 && !this.M.amici(this.rc[i], this.id) && this.M.P[this.rc[i]].vivo; }
  amico(i) { return this.rc[i] >= 0 && this.rc[i] !== this.id && this.M.amici(this.rc[i], this.id); }
  // quanto costa entrare in una casella, in soldati, per quel che ricorda
  costo(i) { const M = this.M; if (this.mio(i)) return 1 - M.tr[i]; if (this.amico(i)) return 1; if (!M.conosce[this.sq][i]) return 1; let t = this.rc[i] < 0 ? M.ter[i] === BORGO || M.ter[i] === TORRE ? M.tr[i] : 0 : this.rt[i]; if (this.nemico(i)) { const d = M.t - this.rq[i]; t += Math.floor(d / ADUNATA) + (M.ter[i] === ROCCA || M.ter[i] === BORGO ? d >> 1 : 0); } return t + 1; }
  dist(da, dentro) { const M = this.M, D = new Int16Array(M.n).fill(-1), Q = [da]; D[da] = 0; for (let k = 0; k < Q.length; k++) for (const j of M.vic[Q[k]]) if (D[j] < 0 && !this.chiuso(j) && (!dentro || dentro(j))) { D[j] = D[Q[k]] + 1; Q.push(j); } return D; }
  // strada che costa meno soldati: ogni casella 1 passo più quello che c'è da battere
  via(da, a, peso = .5) {
    const M = this.M, C = new Float64Array(M.n).fill(1e9), P = new Int16Array(M.n).fill(-1), Q = [[0, da]]; C[da] = 0; while (Q.length) { let b = 0; for (let k = 1; k < Q.length; k++) if (Q[k][0] < Q[b][0]) b = k; const [c, i] = Q[b]; Q[b] = Q.at(-1); Q.pop(); if (c > C[i]) continue; if (i === a) break; for (const j of M.vic[i]) { if (this.chiuso(j) && j !== a || j !== a && this.rc[j] < 0 && M.conosce[this.sq][j] && (M.ter[j] === BORGO || M.ter[j] === TORRE)) continue; const q = this.mio(j) ? 0 : Math.max(0, this.costo(j)), k = c + 1 + q * peso + (M.ter[j] === PALUDE ? 1.5 : 0) + (this.amico(j) ? 3 : 0); if (k < C[j]) { C[j] = k; P[j] = i; Q.push([k, j]); } } } if (P[a] < 0) return null; const R = [a]; let k = P[a]; while (k !== da) { R.push(k); k = P[k]; } return R.reverse();
  }
  marce(da, R) { const L = []; let i = da; for (const j of R) { L.push({ da: i, a: j }); i = j; } return L; }
  // raccoglie verso un punto con poche marce: ogni volta il ramo che porta più soldati per passo
  raduna(meta, quante, no) {
    const M = this.M, D = new Int16Array(M.n).fill(-1), P = new Int16Array(M.n).fill(-1), Q = [meta]; D[meta] = 0; for (let k = 0; k < Q.length; k++) for (const j of M.vic[Q[k]]) if (D[j] < 0 && this.mio(j) && j !== no) { D[j] = D[Q[k]] + 1; P[j] = Q[k]; Q.push(j); }
    const S = new Set([meta]); let resta = quante, somma = this.mio(meta) ? M.tr[meta] - 1 : 0; while (resta > 0) { let b = null, v = 0; for (const i of Q) { if (S.has(i) || M.tr[i] < 2 || i === this.p.rocca && this.vicino && this.fa !== 'colpo' && M.tr[i] < this.riserva() * 1.6) continue; let k = i, s = 0, l = 0; while (!S.has(k)) { s += M.tr[k] - 1; l++; k = P[k]; } if (l <= resta && s / l > v) { v = s / l; b = i; } } if (b === null || v < 1) break; let k = b; while (!S.has(k)) { S.add(k); somma += M.tr[k] - 1; resta--; k = P[k]; } }
    S.delete(meta); return { somma, marce: [...S].sort((a, b) => D[b] - D[a]).map(i => ({ da: i, a: P[i] })) };
  }
  // ---------- le decisioni, dalla più urgente
  difendi() {
    const M = this.M, casa = this.p.rocca, D = this.dist(casa), raggio = 6 + this.car.guardia * 2; let peggio = null; for (let i = 0; i < M.n; i++) if (this.nemico(i) && M.t - this.rq[i] <= this.L.rit + 2 && D[i] > 0 && D[i] <= raggio) { const f = this.rt[i] - 1; if (f < 3) continue; const pericolo = f - M.tr[casa] - D[i] / 2; if (pericolo > -2 - f * .25 * this.L.tiene && (!peggio || pericolo > peggio.v)) peggio = { i, v: pericolo, d: D[i], f }; } if (!peggio) return false;
    // se si può battere fuori dalle mura si esce, altrimenti si torna a casa; e se i soldati vicini non bastano si va incontro con chi c'è
    const { i, d, f } = peggio; for (const j of M.vic[i]) if (this.mio(j) && M.tr[j] - 1 > f + 1 && (j !== casa || M.tr[j] - 1 > f * 1.2)) { this.fissa([{ da: j, a: i }], 'difesa'); return true; } if (this.fa === 'difesa' && this.piano.length) return true; const g = this.raduna(casa, Math.max(1, d - 1)); if (g.somma + d / 2 > f && g.marce.length) { this.fissa(g.marce, 'difesa'); return true; }
    const Di = this.dist(i); let c = -1; for (let j = 0; j < M.n; j++) if (this.mio(j) && Di[j] > 0 && Di[j] <= 6 && M.tr[j] - 1 > f * 1.15 + 1 && (j !== casa || M.tr[j] >> 1 > f + 2) && (c < 0 || Di[j] < Di[c])) c = j; if (c >= 0) { const S = this.via(c, i, .2); if (S) { this.fissa(this.marce(c, S.slice(0, 2)), 'difesa'); return true; } }
    let m = null; for (const j of M.vic[i]) if (this.mio(j)) { const q = this.raduna(j, Math.max(1, d - 1)); if (q.somma > f + 1 && (!m || q.marce.length < m.q.marce.length)) m = { q, j }; } if (m) { this.fissa([...m.q.marce, { da: m.j, a: i }], 'difesa'); return true; } if (g.marce.length) { this.fissa(g.marce, 'difesa'); return true; } return false;
  }
  // quanti soldati tenere in casa: di più se qualcuno è vicino, e in proporzione a quanti ne ha il più forte (lo dice la classifica)
  riserva() { const M = this.M; let q = 0; for (const p of M.P) if (p.vivo && !M.amici(p.id, this.id) && this.tot[p.id]) q = Math.max(q, this.tot[p.id].truppe); return Math.min(60, q * (this.vicino ? .3 : .14) * this.L.tiene * (.6 + this.car.guardia * .4)); }
  // il pericolo più grosso in vista attorno a casa: con quanti soldati arriverebbe, e fra quanti passi
  minaccia() { const M = this.M, D = this.dist(this.p.rocca); let r = { f: 0, d: 99 }; for (let i = 0; i < M.n; i++) if (this.nemico(i) && D[i] > 0 && D[i] <= 9 && M.t - this.rq[i] <= this.L.rit + 3) { const f = this.rt[i] - 1 - D[i] / 2; if (f > r.f) r = { f, d: D[i] }; } return r; }
  massa() { const M = this.M; let b = this.p.rocca; for (let i = 0; i < M.n; i++) if (this.mio(i) && M.tr[i] > M.tr[b]) b = i; return b; }
  // una rocca che si sa dov'è: si conta se i soldati bastano, strada compresa
  colpo() {
    const M = this.M; let meglio = null; for (const [c, R] of this.rocche) { const D = this.dist(R); let b = -1, v = -1e9; for (let i = 0; i < M.n; i++) if (this.mio(i) && M.tr[i] > 3 && D[i] > 0) { const q = M.tr[i] - D[i] * 1.5; if (q > v) { v = q; b = i; } } if (b < 0) continue; const S = this.via(b, R, .6); if (!S) continue; let serve = 0; for (const i of S) serve += Math.max(this.mio(i) ? -99 : 0, this.costo(i)); serve = Math.max(4, serve + S.length / 2) * this.L.prudenza; const ho = M.tr[b] - 1, d = { c, R, b, S, serve, ho, k: ho / serve - S.length * .01 }; if (!meglio || d.k > meglio.k) meglio = d; } if (!meglio) return false; const { b, S, serve, ho, R } = meglio; if (ho >= serve) { this.fissa(this.marce(b, S), 'colpo', R); return true; }
    const g = this.raduna(b, this.L.raccoglie); if (g.somma >= serve && g.marce.length) { this.fissa(g.marce, 'raduna'); return true; } return false;
  }
  borgo() {
    const M = this.M, voglia = this.car.borghi, resta = M.n - M.t * .2; if (voglia <= 0 || M.t < 60 || resta < 0 && voglia < 1) return false; let b = null; for (let i = 0; i < M.n; i++) { if (!M.conosce[this.sq][i] || this.mio(i) || this.amico(i)) continue; const T = M.ter[i]; if (T !== BORGO && T !== TORRE) continue; if (T === TORRE && !this.car.torri && (this.L.spreca > .3 || this.haTorre)) continue; const attorno = M.vic[i].find(j => this.mio(j)); if (attorno === undefined) continue; const serve = this.costo(i) + 1, g = this.raduna(i, this.L.raccoglie); if (g.somma < serve) continue; const v = (T === BORGO ? 30 * voglia + (this.nemico(i) ? 15 : 0) : 13 * (this.car.torri || 1)) - serve * .7 - g.marce.length; if (v > 0 && (!b || v > b.v)) b = { v, g, T }; } if (!b) return false; if (b.T === TORRE) this.haTorre = 1; this.fissa(b.g.marce, 'borgo'); return true;
  }
  // allargarsi: la casella che rende di più per ogni passo speso
  allarga() {
    const M = this.M, casa = this.p.rocca; let b = null; const morsi = this.car.morsi, Dc = this.dist(casa); for (let i = 0; i < M.n; i++) { if (!this.mio(i) || M.tr[i] < 2) continue; if (i === casa && M.t > 60 && M.tr[i] < this.riserva()) continue; const Q = [[i, null, 0]], F = new Set([i]), forza = M.tr[i] - 1; for (let k = 0; k < Q.length && Q[k][2] < 7; k++) { const [x, su, l] = Q[k]; for (const j of M.vic[x]) { if (F.has(j) || this.chiuso(j) || this.amico(j)) continue; F.add(j); if (this.mio(j)) { Q.push([j, Q[k], l + 1]); continue; } const T = M.ter[j], c = this.costo(j); if ((T === BORGO || T === TORRE) && M.conosce[this.sq][j] || T === PALUDE && M.conosce[this.sq][j] || forza < c) continue; const nem = this.nemico(j); let lib = 0; for (const z of M.vic[j]) if (!this.mio(z) && !this.chiuso(z)) lib++; const v = ((nem ? 1.7 * morsi : 1) + lib * .12 + Math.min(forza - c, 12) * .03 + (Dc[j] > 0 ? Dc[j] * .012 : 0)) / (l + 1) + (this.r() < this.L.storto ? this.r() : 0); if (!b || v > b.v) { const R = [j]; let q = Q[k]; while (q[1]) { R.push(q[0]); q = q[1]; } b = { v, da: i, R: R.reverse() }; } } } } if (!b) return false; this.fissa(this.marce(b.da, b.R), 'allarga'); return true;
  }
  // dove cercare una rocca: terra mai vista, lontana da casa, dietro il confine di chi si è già incontrato
  cerca(da) {
    const M = this.M, D = this.dist(da), casa = this.p.rocca, w = M.w, K = M.conosce[this.sq], N = []; let chi = -1; if (this.L.mira) { let m = 1e9; for (const p of M.P) if (p.vivo && !M.amici(p.id, this.id) && this.tot[p.id] && !this.rocche.has(p.id)) { const s = this.tot[p.id].truppe; if (s < m) { m = s; chi = p.id; } } } for (let i = 0; i < M.n; i++) if (this.nemico(i)) N.push(i); let b = -1, v = -1e9; const vicini = this.rocche.size ? [...this.rocche.values()] : []; for (let i = 0; i < M.n; i++) { if (K[i] || M.sagoma(i) || D[i] < 0) continue; const x = i % w, y = i / w | 0, dc = Math.abs(x - casa % w) + Math.abs(y - (casa / w | 0)); if (dc < 8) continue; let m = 9; for (const j of N) { const d = Math.max(Math.abs(x - j % w), Math.abs(y - (j / w | 0))) - (this.rc[j] === chi ? 1 : 0); if (d < m) m = d; } if (vicini.some(j => Math.abs(x - j % w) + Math.abs(y - (j / w | 0)) < 6)) continue; const s = -D[i] * .5 - (N.length ? m * 1.6 : 0) + Math.min(dc, 14) * .35 + this.r() * .6; if (s > v) { v = s; b = i; } } return b;
  }
  assalto() {
    const M = this.M, b = this.massa(), f = M.tr[b] - 1, mie = M.conta(this.id); if (f < 5) return false; const soglia = Math.max(8, mie.truppe * .32 * this.car.assalto); if (f < soglia) return false; if (b === this.p.rocca && this.vicino && M.tr[b] < this.riserva() * 2) return false; let meta = this.meta !== undefined && !M.conosce[this.sq][this.meta] ? this.meta : this.cerca(b); if (meta < 0) { let q = 1e9; const D = this.dist(b); for (let i = 0; i < M.n; i++) if (this.nemico(i) && D[i] > 0 && this.costo(i) < f) { const v = D[i] - this.rt[i] * .1 - (M.ter[i] === BORGO ? 6 : 0); if (v < q) { q = v; meta = i; } } } if (meta < 0) return false; this.meta = meta; const S = this.via(b, meta, .35); if (!S) { this.meta = undefined; return false; } this.fissa(this.marce(b, S.slice(0, 4)), 'assalto', meta); return true;
  }
  nemicoVicino(d) { const D = this.D.casa === this.M.t ? this.D.v : (this.D.casa = this.M.t, this.D.v = this.dist(this.p.rocca)); for (let i = 0; i < this.M.n; i++) if (this.nemico(i) && this.rt[i] > 2 && this.M.t - this.rq[i] < 10 && D[i] > 0 && D[i] <= d) return true; return false; }
  fissa(L, fa, meta) { this.piano = L; this.fa = fa; this.mira = meta; }
  // ---------- un passo: al massimo una marcia
  passo() {
    const M = this.M, p = this.p; if (!p.vivo) return; this.osserva(); if (this.r() < this.L.pausa) return; const ora = (M.t + this.sfasa) % this.L.rit === 0; this.vicino = this.nemicoVicino(5 + this.car.guardia); if (this.fa !== 'colpo' && ora && this.difendi()) return this.muovi();
    if (this.piano.length && this.fa !== 'allarga' && ora && this.rocche.size && this.fa !== 'colpo' && this.fa !== 'difesa' && this.colpo()) return this.muovi(); if (this.muovi()) return; this.decidi(); this.muovi();
  }
  decidi() {
    const M = this.M, casa = this.p.rocca, f = M.t % ADUNATA; if (M.t < 60 && M.tr[casa] < this.car.apre && !this.uscito && !this.nemicoVicino(6)) return; this.uscito = 1; if (this.rocche.size && this.colpo()) return; if (this.r() < this.L.spreca && this.allarga()) return; if (this.borgo()) return; if (this.assalto()) return; const quanto = Math.min(.8, this.car.radunata + (this.incontro ? .22 * this.L.tiene : 0)) * ADUNATA; if (M.t > ADUNATA && f < quanto) { const g = this.raduna(this.massa(), Math.min(this.L.raccoglie, Math.max(2, quanto - f))); if (g.marce.length && g.somma > M.tr[this.massa()] + 1) return this.fissa(g.marce, 'raduna'); } if (this.allarga()) return; const g = this.raduna(this.massa(), this.L.raccoglie); if (g.marce.length) this.fissa(g.marce, 'raduna');
  }
  muovi() {
    const M = this.M; while (this.piano.length) { const m = this.piano[0]; if (!this.mio(m.da) || M.tr[m.da] < 2 || this.chiuso(m.a)) { this.piano = []; return false; } if (!this.mio(m.a) && !this.amico(m.a) && this.fa !== 'difesa' && M.tr[m.da] - 1 < Math.min(this.costo(m.a), this.fa === 'colpo' ? 1e9 : 1e9)) { this.piano = []; return false; } const casa = this.p.rocca, T = M.tr[casa]; let meta = false;
      // mai lasciare la rocca scoperta con qualcuno in vista: si esce con metà, o si resta. Chi è alle prime armi lo dimentica
      if (m.da === casa && this.incontro && this.L.tiene > .5) { const g = this.minaccia(), arriva = this.fa === 'colpo' && this.piano.length < g.d, uccide = this.nemico(m.a) && this.rt[m.a] - 1 >= g.f; if (g.f > 0 && !arriva && !uccide) { if (T - (T >> 1) > g.f && T > 6) meta = true; else { this.piano = []; return false; } } else if (!arriva && !uccide && T > 14 && (this.fa === 'assalto' || this.fa === 'difesa')) meta = true; }
      this.piano.shift(); this.p.coda = [{ ...m, meta, g: 0 }]; return true; } return false;
  }
}
// giocatori finti per le misure
export const PROVE = {
  fermo: () => ({ passo() { } }),
  caso: (M, id, s) => { const r = caso(s + 9), p = M.P[id]; return { passo() { const L = []; for (let i = 0; i < M.n; i++) if (M.chi[i] === id && M.tr[i] > 1) for (const j of M.vic[i]) if (M.passa(j)) L.push({ da: i, a: j }); if (L.length) p.coda = [L[r.int(0, L.length - 1)]]; } }; },
  espande: (M, id, s) => { const T = new Testa(M, id, EQ, LIVELLI[2], s); T.passo = function () { this.osserva(); if (this.muovi()) return; if (this.allarga()) this.muovi(); }; return T; },
  addosso: (M, id, s) => { const T = new Testa(M, id, EQ, LIVELLI[1], s); T.passo = function () { this.osserva(); if (this.muovi()) return; const b = this.massa(); if (M.tr[b] < 5) return; const R = [...this.rocche.values()][0] ?? this.cerca(b); if (R < 0) return; const S = this.via(b, R, .3); if (S) { this.fissa(this.marce(b, S), 'colpo'); this.muovi(); } }; return T; },
  sfidante: (M, id, s) => new Testa(M, id, { ...EQ, torri: M.sfida.fine.torri ? 4 : 0, borghi: M.sfida.fine.borghi ? 3 : 1 }, { rit: 1, pausa: .03, raccoglie: 24, storto: 0, mira: 1, prudenza: 1.06, spreca: 0, tiene: 1 }, s),
  discreto: (M, id, s) => new Testa(M, id, EQ, { rit: 3, pausa: .2, raccoglie: 11, storto: .08, mira: .3, prudenza: 1.2, spreca: .15, tiene: .7 }, s),
  bravo: (M, id, s) => new Testa(M, id, EQ, { rit: 1, pausa: .03, raccoglie: 24, storto: 0, mira: 1, prudenza: 1.06, spreca: 0, tiene: 1 }, s),
};
const EQ = { id: 'x', apre: 12, radunata: .42, borghi: 1, assalto: 1, guardia: 1, morsi: 1 };
