// Chi gioca da solo nelle prove: a caso, solo potere, chi ragiona. Usa solo ciò che si può sapere giocando.
import * as R from './regole.js';
import * as U from './udienze.js';
import * as B from './bivi.js';
const { DOTI, ND, NC } = R;
const RARO = new WeakMap(); // le doti rare fra chi vive valgono di più
function rare(s, K) { const m = RARO.get(K); if (m) return m; const L = R.generazione(s).filter(R.viva), w = DOTI.map((d, l) => { const f = L.reduce((t, p) => t + (K[p.i][l][1] + 2 * K[p.i][l][2]) / 2, 0) / L.length; return R.clamp(1.7 - 2.2 * f, .8, 1.6); }); RARO.set(K, w); return w; }
export function valore(s, K, a, b) {
  const W = rare(s, K);
  const v = R.prole(K[a.i], K[b.i]), F = R.kin(s, a.i, b.i); let m = 0, q = 0; v.forEach((x, l) => { const u = DOTI[l].rec ? [0, .42, 1] : [0, .8, 1], e = x[1] * u[1] + x[2]; m += e * W[l]; q += (x[1] * u[1] ** 2 + x[2] - e * e) * W[l] ** 2; });
  const tutte = R.avra(v).reduce((t, x) => t * x, 1), manca = Math.max(0, R.TURNI - s.t); return (m + .85 * Math.sqrt(q)) * (1 - R.rischio(F) * .5) + tutte * (manca < 2 ? 40 : manca < 5 ? 16 : 7) - F * 2;
}
export function coppie(s, K, n = 6) {
  const L = R.liberi(s), O = []; for (const a of L) if (!a.f) for (const b of L) if (b.f && R.possibile(s, a, b) && !s.nega?.some(x => x.includes(a.i) && x.includes(b.i))) { const p = R.consenso(s, a, b).p; O.push({ a: a.i, b: b.i, p, v: valore(s, K, a, b), }); }
  return O.sort((x, y) => y.v * (.35 + y.p * .65) - x.v * (.35 + x.p * .65)).slice(0, n);
}
// la mossa di chi ragiona sull’albero
export function ragiona(s) {
  if (s.gesti < 1) return ['fine']; const K = R.sangue(s), C = s.C, caldo = [...C.keys()].filter(c => !C[c].cac && C[c].sos >= 6).sort((a, b) => C[b].sos - C[a].sos)[0];
  if (s.libera) { const p = R.generazione(s).filter(p => R.viva(p) && !p.es).sort((a, b) => R.luce(K[b.i]) - R.luce(K[a.i]))[0]; if (p) return ['esamina', p.i]; }
  const mat = s.prof.find(p => p.k === 'eletto' && R.matura(p)); const Q = coppie(s, K);
  if (mat && s.gesti > 1) { const q = Q.find(x => [x.a, x.b].some(i => s.P[i].c === mat.c)); if (q && q === Q[0]) { const a = s.P[q.a].c === mat.c ? q.a : q.b; return ['raccogli', mat.c, { a, b: a === q.a ? q.b : q.a }]; } }
  if (caldo !== undefined && C[caldo].sos >= (caldo === s.imp ? 6 : 7) && s.gesti >= 1 && !s.fav?.includes(caldo + '/' + s.t)) { (s.fav ??= []).push(caldo + '/' + s.t); return ['favore', caldo]; }
  if (s.t >= 2 && !s.prof.some(p => p.k === 'rifugio' && !p.fine) && s.gesti > 2) { const c = [5, 1, 4, 2, 6, 3, 0].find(c => c !== s.imp && !s.prof.some(p => p.c === c && !p.fine)); if (c !== undefined) return ['pianta', c, 'rifugio']; }
  const col = s.t < 3 && R.collocabili(s).filter(x => x.p !== Q[0]?.a && x.p !== Q[0]?.b).sort((a, b) => R.luce(K[a.p]) - R.luce(K[b.p]))[0]; if (col && s.gesti === R.GESTI && s.sor.filter(x => x.ru).length < 3) { const c = [...C.keys()].filter(c => R.postoLibero(s, c, 'balia') && !R.presenti(s, c).length).sort((a, b) => R.generazione(s).filter(p => p.c === b).reduce((t, p) => t + R.luce(K[p.i]), 0) - R.generazione(s).filter(p => p.c === a).reduce((t, p) => t + R.luce(K[p.i]), 0))[0]; if (c !== undefined) return ['colloca', col.p, c, col.pr && C[c].sos > 4 ? 'consigliera' : col.pr && s.t % 2 ? 'veritiera' : 'balia']; }
  if (s.gesti === R.GESTI - 1 && s.t < 12) { const L = R.generazione(s).filter(p => R.viva(p) && !p.es && p.c < 7 && !C[p.c].cac).sort((a, b) => R.luce(K[b.i]) - R.luce(K[a.i])); if (L[0] && R.nidiata(s, L[0].i).length > 1) return ['esamina', L[0].i]; }
  if (Q.length) { const q = Q[0], leva = [q.a, q.b].map(i => s.P[i]).some(p => !p.or && p.c < NC && C[p.c].seg > 0); return ['unione', q.a, q.b, leva && q.p < .3 && q.v > 3.6 && ![q.a, q.b].some(i => s.P[i].ak && s.P[i].am !== undefined)]; }
  return ['fine'];
}
export function potere(s) {
  if (s.gesti < 1) return ['fine']; const C = s.C, r = R.caso(s), x = R.collocabili(s)[0]; if (x) { const c = [...C.keys()].sort((a, b) => C[b].forza - C[a].forza).find(c => R.postoLibero(s, c, 'consigliera')); if (c !== undefined) return ['colloca', x.p, c, 'consigliera']; }
  const L = R.liberi(s), sp = L.find(p => p.or && L.some(q => R.possibile(s, p, q) && R.erede(s, q.c) === q)); if (sp && r() < .7) { const q = L.filter(q => R.possibile(s, sp, q) && R.erede(s, q.c) === q).sort((a, b) => C[b.c].forza - C[a.c].forza)[0]; return ['unione', sp.i, q.i, C[q.c].seg > 0]; }
  const c = [...C.keys()].filter(c => !C[c].cac).sort((a, b) => C[b].sos - C[a].sos)[0]; return c === undefined ? ['fine'] : ['favore', c];
}
export function acaso(s, r) { if (s.gesti < 1 || r() < .05) return ['fine']; const L = R.liberi(s), z = r(); if (z < .5) { for (let k = 0; k < 40; k++) { const a = r.pick(L), b = r.pick(L); if (a && b && R.possibile(s, a, b)) return ['unione', a.i, b.i, r() < .3]; } } if (z < .75) { const x = R.collocabili(s), c = r.int(0, 6), k = r.pick(R.RUOLI); if (x.length && R.postoLibero(s, c, k) && (k !== 'veritiera' || x[0].pr)) return ['colloca', x[0].p, c, k]; } if (z < .9) { const c = r.int(0, 6); if (!s.prof.some(p => p.c === c && !p.fine)) return ['pianta', c, r.pick(R.PROFEZIE)]; } return ['favore', [...s.C.keys()].find(c => !s.C[c].cac) ?? 0]; }
export function esegui(s, m) {
  const [k, a, b, c] = m; switch (k) { case 'unione': { let o = R.proponi(s, a, b, c); if (!o && c) o = R.proponi(s, a, b, false); return o || (s.gesti = Math.max(0, s.gesti - 1), null); } case 'colloca': return R.colloca(s, a, b, c) || (s.gesti--, null); case 'pianta': return R.pianta(s, a, b); case 'favore': return R.favore(s, a) || (s.gesti--, null); case 'esamina': return R.esamina(s, a) || (s.libera = 0, null); case 'raccogli': return R.raccogli(s, a, b); case 'pota': return R.pota(s, a); }
}
// una partita intera senza disegno. occhio: quanto spesso legge bene chi parla (se manca, guarda i segni e ragiona)
export function partita(seme, tipo, liv = 1, o = {}) {
  const s = R.nuova(seme, liv), r = R.caso({ sd: seme * 7 + 1 }), log = o.log; let giri = 0;
  while (!s.finita && giri++ < 20) {
    if (s.bando) { const V = R.vieBando(s).sort((a, b) => b.p - a.p); R.affronta(s, tipo === 'caso' ? r.pick(V).k : V[0].k); if (s.finita) break; }
    if (s.compiuta !== undefined || s.t > R.TURNI) break;
    for (let n = U.quante(s); n > 0; n--) { const u = U.apri(s); if (!u) break; const segna = u.fr.map((f, k) => { if (tipo === 'caso') return r() < .5; const S = U.segni(s, u, k, 'dice'); if (tipo === 'potere') return S.length > 1; return U.giudica(u, S, s.spie?.[u.p.i]); }); segna.forEach((v, k) => u.fr[k].m = v ? 1 : 0); U.chiudi(s, u, tipo === 'caso' ? r.int(0, u.ri - 1) : U.meglio(s, u, tipo)); }
    if (tipo === 'caso') R.insegna(s, r.int(0, 5)); else R.insegna(s, tipo === 'potere' ? 4 : [4, 2, 3, 4, 0][s.t % 5]);
    { const L = s.sor.filter(x => s.P[x.p].g === s.t && !x.pr && R.viva(s.P[x.p])).map(x => [R.esitoProva(s, x.p, false), x.p]).sort((a, b) => b[0] - a[0]); if (L.length && (tipo !== 'ragiona' || L[0][0] > .7)) prv(s, tipo, tipo === 'caso' ? r.pick(L)[1] : L[0][1], tipo === 'caso' ? r() < .5 : tipo === 'potere'); }
    const b = B.scegli(s); if (b) B.applica(s, b, tipo === 'caso' ? r.int(0, b.n - 1) : B.meglio(s, b, tipo)); if (s.finita) break;
    for (let k = 0; k < 14; k++) { const m = tipo === 'caso' ? acaso(s, r) : tipo === 'potere' ? potere(s) : ragiona(s); if (m[0] === 'fine') break; const e = esegui(s, m); log?.(s, m, e); }
    R.garantisci(s); const C = R.candidate(s); if (!C.length) { s.finita = 'stallo'; break; } const G = K => K; R.passa(s, tipo === 'ragiona' ? C.slice().sort((a, b) => pm(s, b) - pm(s, a))[0].p : r.pick(C).p); G(0);
  }
  return s;
}
// chi supera la prova parte subito per una corte: non costa un gesto
function prv(s, tipo, i, intera) { const o = R.prova(s, i, intera); if (!o.ok) return; const c = destino(s, i); if (c && tipo !== 'caso') R.colloca(s, i, c[0], c[1], true); }
export function destino(s, i) { const K = R.sangue(s), C = s.C, l = c => R.generazione(s).filter(p => p.c === c).reduce((t, p) => t + R.luce(K[p.i]), 0); const c = [...C.keys()].filter(c => !C[c].cac && !R.presenti(s, c).length).sort((a, b) => l(b) + C[b].sos * .3 - l(a) - C[a].sos * .3)[0]; return c === undefined ? null : [c, C[c].sos > 5 || C[c].col > 1 ? 'consigliera' : s.t % 3 ? 'balia' : 'veritiera']; }
const pm = (s, x) => [1.2, .8, .5, .4, 1, 1.4][s.P[x.p].m] - R.doti(s.P[x.p]).length * .5;
