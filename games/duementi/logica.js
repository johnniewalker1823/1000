// Il duello: chi compila i moduli e chi indaga. Solo ragionamento, niente disegno: si prova a migliaia con node (tests in fondo a idee/due-menti.md).
export const CITTA = [['Rovara', '#6fb3d9'], ['Briga', '#e8a24a'], ['Albe', '#5fc29a']], ORE = ['mattina', 'pomeriggio', 'sera', 'notte'];
export const CANALI = [['Il Corriere di zona', 'giornale'], ['Il telegiornale', 'tele'], ['Il sito di cronaca', 'telefono'], ['Il settimanale', 'rivista']];
const NF = 'Adele Bianca Cecilia Delia Emma Flavia Gaia Ilaria Lea Mirta Noemi Olga Paola Rita Silvia Teresa Viola Wanda Zoe Anita'.split(' '), NM = 'Aldo Bruno Carlo Davide Ettore Fabio Guido Ivano Leone Mauro Nicola Oscar Pietro Renzo Sandro Tito Ugo Vito Zeno Achille'.split(' ');
const COG = 'Amadei Barsi Corvi Danti Esposito Fadda Gatti Lodi Manca Neri Orlandi Pace Quarti Riva Sala Testa Urso Vinci Zorzi Alberti Bosco Carli Dossi Ferri Galli Longo Marchi Nardi Olmo Porta Ricci Serra Toso Valli Zani Berti Conti Dorigo Fusi Grandi'.split(' ');
// mestieri: [nome, nome al femminile, ore di lavoro]
const LAV = [['impiegato', 'impiegata', [0, 1]], ['insegnante', 'insegnante', [0]], ['cuoco', 'cuoca', [1, 2]], ['infermiere', 'infermiera', [3]], ['barista', 'barista', [0, 1]], ['guardiano', 'guardiana', [3]], ['pensionato', 'pensionata', []], ['tassista', 'tassista', [2, 3]], ['attore', 'attrice', [2]], ['commesso', 'commessa', [1, 2]], ['fornaio', 'fornaia', [3]], ['medico', 'medico', [0, 1]], ['studente', 'studentessa', [0]], ['meccanico', 'meccanica', [0, 1]], ['bibliotecario', 'bibliotecaria', [1]]];
const COLPE = ['faceva sparire i risparmi degli anziani', 'vendeva medicine tagliate', 'ha ordinato l’incendio del mercato', 'ricattava chi gli doveva soldi', 'faceva lavorare chi non poteva rifiutarsi', 'ha coperto il crollo del cantiere', 'ha comprato due processi', 'scaricava veleni nel fiume', 'prestava denaro a strozzo', 'ha fatto minacciare tre testimoni', 'falsificava le prove di sicurezza', 'ha lasciato morire una squadra in galleria'];
export function persone(r, n = 30) {
  const F = r.shuffle([...NF]), M = r.shuffle([...NM]), C = r.shuffle([...COG]); return Array.from({ length: n }, (_, i) => {
    const f = i % 2 === 0, l = r.pick(LAV), casa = i % 3, lav = r() < .55 ? casa : (casa + r.int(1, 2)) % 3, eta = l[0] === 'pensionato' ? r.int(66, 79) : l[0] === 'studente' ? r.int(19, 25) : r.int(26, 62), can = r.shuffle([0, 1, 2, 3]).slice(0, r() < .3 ? 1 : r() < .75 ? 2 : 3).sort();
    return { i, n: (f ? F : M)[i >> 1], c: C[i], f, eta, l: l[f ? 1 : 0], casa, can, seme: r.int(1, 1e6), g: ORE.map((_, o) => l[2].includes(o) ? { c: lav, l: 0 } : { c: casa, l: 1 }) };
  });
}
export const visto = (p, v) => p.can.some(k => v.can.includes(k)), nat = (p, a) => p.g[a.o].l === 1 && p.g[a.o].c === a.c, cittaLibere = p => [...new Set(p.g.filter(x => x.l).map(x => x.c))];
export function bersaglio(r, id, trap) { const f = r() < .3, peso = trap ? trap.peso ?? r.int(2, 3) : r.pick([1, 1, 2, 2, 3]); return { id, n: `${r.pick(f ? NF : NM)} ${r.pick(COG)}`, f, eta: r.int(38, 71), seme: r.int(1, 1e6), citta: trap?.citta ?? r.int(0, 2), can: trap ? trap.can : r.shuffle([0, 1, 2, 3]).slice(0, peso === 3 ? 1 : peso === 2 ? (r() < .5 ? 1 : 2) : r.int(2, 3)).sort(), peso, colpa: r.pick(COLPE), falso: trap ? 1 : 0 }; }
// ---- quello che pensa chi indaga: per ognuno, due possibilità (agisce dove vive / manda fuori strada)
export const FURBO = [.07, .5];
export const credo = P => P.map(() => [.7 / P.length, .3 / P.length]);
const norma = B => { let t = 0; for (const b of B) t += b[0] + b[1]; if (!(t > 0)) { for (const b of B) { b[0] = .7 / B.length; b[1] = .3 / B.length; } return B; } for (const b of B) { b[0] /= t; b[1] /= t; } return B; };
export function aggiorna(B, P, a) { P.forEach((p, i) => { if (!visto(p, a.v)) { B[i] = [0, 0]; return; } const k = nat(p, a), alt = cittaLibere(p).includes(a.c) || p.g[a.o].l ? 1 : .45; for (const j of [0, 1]) B[i][j] *= k ? 1 - FURBO[j] : FURBO[j] * alt; }); return norma(B); }
export const pesa = (B, i, k) => { if (B[i]) { B[i][0] *= k; B[i][1] *= k; norma(B); } };
export const prob = B => B.map(b => b[0] + b[1]);
export const graduatoria = B => prob(B).map((p, i) => [p, i]).sort((a, b) => b[0] - a[0]);
export const dubbio = B => Math.exp(-prob(B).reduce((a, p) => a + (p > 0 ? p * Math.log(p) : 0), 0)); // quanti sospettati restano davvero
// ---- mosse possibili per chi compila: modo '' dal vivo · 'r' rinviato (l'ora non è la sua) · 'v' viaggio (la città non è la sua) · 'rv'
export function modo(p, v, o) { const qui = p.g[o].l && p.g[o].c === v.citta; if (qui) return ''; if (cittaLibere(p).includes(v.citta)) return 'r'; if (p.g[o].l) return 'v'; return 'rv'; }
export const atto = (v, o, m, g) => ({ v: { id: v.id, n: v.n, f: v.f, eta: v.eta, seme: v.seme, can: v.can, peso: v.peso, falso: v.falso }, c: v.citta, o, m, g });
export const LIV = {
  facile: { fiducia: .9, minimo: 5, trappola: .3, fretta: 1, segue: .5, quota: 20, astuzia: .25, fiuto: .25 },
  medio: { fiducia: .8, minimo: 4, trappola: .36, fretta: 1, segue: .8, quota: 21, astuzia: .65, fiuto: .55 },
  difficile: { fiducia: .7, minimo: 4, trappola: .42, fretta: 1, segue: 1, quota: 23, astuzia: 1, fiuto: .85 },
};
export const GIORNI = 14, RINVII = 4, VIAGGI = 3;
// ---- chi indaga, guidato dal gioco: decide che cosa fare ogni giorno
export function indaga(r, st, L) {
  const G = graduatoria(st.B), [p1, i1] = G[0], n = st.atti.filter(a => !a.v.falso).length;
  if (n >= L.minimo && p1 > L.fiducia) return { k: 'arresto', i: i1 };
  if (r() < L.trappola && !st.B.finto) return trappola(r, st);
  const cand = G.slice(0, 5).filter(x => x[0] > .02); if (r() < L.segue && cand.length) { const x = r() < .6 ? cand[0] : r.pick(cand); if (!st.carte.includes(x[1]) && r() < .4) return { k: 'carte', i: x[1] }; return { k: 'segue', i: x[1] }; }
  return { k: 'legge' };
}
// la notizia inventata va dove divide meglio i sospettati
export function trappola(r, st) { const p = prob(st.B); let m, best = -1; for (let can = 0; can < 4; can++) for (let c = 0; c < 3; c++) { let a = 0, b = 0; st.P.forEach((q, i) => { if (q.can.includes(can)) { a += p[i]; if (cittaLibere(q).includes(c)) b += p[i]; } }); const s = a * (1 - a) + b * (1 - b) * .6 + r() * .05; if (s > best) { best = s; m = { k: 'trappola', can: [can], citta: c }; } } return m; }
// ---- chi compila, guidato dal gioco
export function compila(r, st, L, io) {
  const p = st.P[io], manca = L.quota - st.fatto, resta = (st.gt || GIORNI) + 1 - st.g, furbo = r() < L.astuzia; let m = null, best = furbo ? -3.3 - Math.max(0, manca / resta - 1.6) * 3 : -99;
  for (const v of st.V) if (visto(p, v)) for (let o = 0; o < 4; o++) {
    const md = modo(p, v, o); if ((md.includes('r') && st.rin < 1) || (md.includes('v') && st.via < 1)) continue; let s;
    if (furbo) { const B = JSON.parse(JSON.stringify(st.B)); aggiorna(B, st.P, atto(v, o, md)); const P = prob(B), q = P[io], al = P.reduce((a, x, i) => i === io ? a : Math.max(a, x), 0); s = Math.min(v.peso, manca) * 5.15 - q * 16 - Math.max(0, q - .88) * 22 + Math.min(al, .7) * .55 - md.length * .1 - (v.can.length === 1 ? (v.eta_ ? .2 : 1) * 3.5 * L.fiuto : 0); }
    else s = v.peso - md.length * .8 + r() * 1.5; if (s > best) { best = s; m = atto(v, o, md); }
  } return m;
}
// ---- domande faccia a faccia (a chi gioca, quando compila). Ogni risposta sposta davvero il sospetto
export function domande(r, st, io) {
  const p = st.P[io], A = st.atti.filter(a => !a.v.falso), Q = []; if (!A.length) return Q; const sospetto = B => B[io][0] / (B[io][0] + B[io][1] || 1);
  const a = r.pick(A.filter(x => nat(p, x)).length && r() < .6 ? A.filter(x => nat(p, x)) : A), qui = p.g[a.o], c = CITTA[qui.c][0];
  Q.push({ k: 'dove', a, o: qui.l ? [{ t: 'vero', e: nat(p, a) ? 1.12 : .72 }, { t: 'altrove', e: nat(p, a) ? (r() < .55 ? 2.1 : .7) : 1.7 }, { t: 'boh', e: nat(p, a) ? 1.3 : 1.2 }] : [{ t: 'lavoro', e: .6 }, { t: 'altrove', e: 1.9 }, { t: 'boh', e: 1.5 }], c });
  const ign = st.V0.filter(v => !visto(p, v)), z = r() < .6 && ign.length ? r.pick(ign) : r.pick(A).v, so = visto(p, z); Q.push({ k: 'chi', v: z, so, o: so ? [{ t: 'letto', e: .92 }, { t: 'mai', e: 1.7 }, { t: 'fine', e: 1.5 }] : [{ t: 'mai', e: .8 }, { t: 'letto', e: 2 }, { t: 'fine', e: 2.6 }] });
  Q.push({ k: 'profilo', o: r.shuffle([{ t: 'abitudini', e: sospetto(st.B) > .5 ? 1.25 : .85 }, { t: 'inganno', e: sospetto(st.B) > .5 ? .85 : 1.25 }, { t: 'zitto', e: 1.05 }]) }); return Q;
}
export const inizio = (r, io) => { const P = persone(r), st = { P, B: credo(P), g: 1, atti: [], V: [], V0: [], fatto: 0, rin: RINVII, via: VIAGGI, carte: [], dentro: [], nid: 1 }; if (io) st.io = io(P); return st; };
// ogni giorno arrivano notizie nuove; quelle vecchie passano di moda
export function giornale(r, st, trap, conv) { st.V = st.V.filter(v => (v.eta_ = (v.eta_ || 0) + 1) < 4); for (const v of st.V) if (!v.falso && v.can.length < 3 && r() < .6) v.can = [...v.can, r.pick([0, 1, 2, 3].filter(k => !v.can.includes(k)))].sort(); const quante = Math.max(2, 6 - st.V.length); for (let k = 0; k < quante; k++) { const v = bersaglio(r, st.nid++); if (conv && k < 2) for (let q = 0; q < 9 && !visto(conv, v); q++) Object.assign(v, bersaglio(r, v.id)); st.V.push(v); st.V0.push(v); } if (trap) { const v = bersaglio(r, st.nid++, trap); st.V.push(v); } r.shuffle(st.V); if (st.V0.length > 40) st.V0.splice(0, 10); }
