// Rioni: regole e avversari. Stato G tutto in JSON.
// caselle: 7 colonne per 13 righe, si gira in senso orario partendo in basso a sinistra
const Z = [[1, 2], [4, 6, 7], [9, 10, 11], [13, 15, 16], [19, 21, 22], [24, 25], [27, 29], [32, 35]], PZ = [[60, 80], [100, 100, 120], [140, 140, 160], [180, 180, 200], [220, 220, 240], [260, 280], [300, 320], [350, 400]], CC = [50, 50, 100, 100, 150, 150, 200, 200];
export const CASELLE = Array.from({ length: 36 }, (_, i) => ({ i, k: 'carta' }));
Object.assign(CASELLE[0], { k: 'via' }); Object.assign(CASELLE[12], { k: 'fermo' }); Object.assign(CASELLE[18], { k: 'piazza' }); Object.assign(CASELLE[30], { k: 'arresto' });
Z.forEach((L, z) => L.forEach((i, j) => Object.assign(CASELLE[i], { k: 'via_', z, j, p: PZ[z][j], c: CC[z] })));
[3, 17, 23, 31].forEach((i, j) => Object.assign(CASELLE[i], { k: 'tram', j, p: 200 })); [14, 26].forEach((i, j) => Object.assign(CASELLE[i], { k: 'serv', j, p: 150 })); [8, 34].forEach((i, j) => Object.assign(CASELLE[i], { k: 'tassa', n: j ? 150 : 100 }));
export const ZONE = Z, COL = ['#a9744f', '#7cc9e8', '#e77fb3', '#f0924c', '#e2574c', '#f3cc45', '#54b87a', '#6b7fe0'], TERRE = CASELLE.filter(c => c.p).map(c => c.i);
const M = [.1, .5, 1.4, 2.9, 4.2], tondo = v => Math.max(4, Math.round(v / 2) * 2);
export const PIANI = 4;
export const affitto = (G, i, dadi = 7) => { const c = CASELLE[i], o = G.own[i]; if (c.k === 'tram') return 25 * 2 ** (CASELLE.filter(x => x.k === 'tram' && G.own[x.i] === o).length - 1); if (c.k === 'serv') return dadi * (G.own[14] === G.own[26] ? 10 : 4); const p = G.case[i]; return tondo(c.p * M[p]) * (!p && intera(G, o, c.z) ? 2 : 1); };
export const tabella = i => M.map(m => tondo(CASELLE[i].p * m));
export const intera = (G, g, z) => Z[z].every(i => G.own[i] === g), mie = (G, g) => TERRE.filter(i => G.own[i] === g);
export const valori = (G, g) => mie(G, g).reduce((a, i) => a + CASELLE[i].p + G.case[i] * (CASELLE[i].c || 0), 0);
export const ricchezza = (G, g) => G.P[g].out ? 0 : G.P[g].s + valori(G, g) - G.P[g].b - G.deb.reduce((a, d) => a + (d.da === g ? d.n : d.a === g ? -d.n : 0), 0);
export const fido = (G, g) => Math.max(0, Math.floor(valori(G, g) * .45 / 50) * 50 - G.P[g].b);
export const puoiCostruire = (G, g, i) => { const c = CASELLE[i]; return c.k === 'via_' && G.own[i] === g && intera(G, g, c.z) && G.case[i] < PIANI && Z[c.z].every(j => G.case[j] >= G.case[i]) && G.P[g].s >= c.c; };
export const puoiVendere = (G, g, i) => { const c = CASELLE[i]; return G.own[i] === g && (c.k === 'via_' && G.case[i] ? Z[c.z].every(j => G.case[j] <= G.case[i]) : c.k !== 'via_' || Z[c.z].every(j => !G.case[j] )) && !G.deb.some(d => d.pe === i); };
export const libera = (G, i) => !(CASELLE[i].k === 'via_' && Z[CASELLE[i].z].some(j => G.case[j])) && !G.deb.some(d => d.pe === i);
export const ricavo = (G, i) => G.case[i] ? CASELLE[i].c / 2 : CASELLE[i].p / 2;
// quanto vale, per g, la situazione: denaro, terreni, rioni quasi completi, e la minaccia di quelli altrui
function bonus(G, g) { let v = 0; Z.forEach((L, z) => { const k = L.filter(i => G.own[i] === g).length, t = L.reduce((a, i) => a + CASELLE[i].p, 0); if (k === L.length) v += t * 1.15 + L.reduce((a, i) => a + G.case[i], 0) * CC[z] * .5; else if (k === L.length - 1) v += t * (k > 1 ? .28 : .16); }); const n = CASELLE.filter(c => c.k === 'tram' && G.own[c.i] === g).length; return v + [0, 0, 70, 210, 420][n] + (G.own[14] === g && G.own[26] === g ? 70 : 0); }
export function stima(G, g) { const s = G.P[g].s, b = G.P.map((p, i) => p.out ? 0 : bonus(G, i)), al = Math.max(0, ...b.filter((_, i) => i !== g)); return s - Math.max(0, 120 - s) * .4 + valori(G, g) - G.P[g].b * 1.1 + b[g] - al * .32 - G.deb.reduce((a, d) => a + (d.da === g ? d.n : d.a === g ? -d.n * .85 : 0), 0); }
const prova = (G, f) => { const H = { ...G, own: [...G.own], case: G.case, P: G.P.map(p => ({ ...p })) }; f(H); return H; };
export const guadagno = (G, g, f) => stima(prova(G, f), g) - stima(G, g);
export const passa = (H, x) => { for (const i of x.do) H.own[i] = x.a; for (const i of x.vo) H.own[i] = x.da; H.P[x.da].s -= x.s; H.P[x.a].s += x.s; };
// caratteri: riserva di contanti, quanto offre alle aste, voglia di scambi, tasso dei prestiti, voglia di costruire
export const TIPI = [
  { n: 'Ada', d: 'prudente, tiene sempre contanti da parte', ri: 330, as: .92, sc: .5, ta: .18, co: 150, ri_: 60, sem: 11, f: 1, eta: 60 },
  { n: 'Bruno', d: 'compra tutto e resta senza un soldo', ri: 60, as: 1.22, sc: .7, ta: .3, co: 40, ri_: 20, sem: 24, f: 0, eta: 45 },
  { n: 'Carla', d: 'vive di scambi, propone sempre qualcosa', ri: 160, as: 1, sc: 1, ta: .24, co: 110, ri_: 5, sem: 37, f: 1, eta: 38 },
  { n: 'Dino', d: 'presta volentieri, e rivuole tutto con gli interessi', ri: 240, as: .98, sc: .6, ta: .34, co: 120, ri_: 30, sem: 48, f: 0, eta: 66 },
  { n: 'Elsa', d: 'costruisce appena può', ri: 120, as: 1.08, sc: .8, ta: .28, co: 20, ri_: 25, sem: 52, f: 1, eta: 29 },
  { n: 'Fausto', d: 'aspetta, poi compra alle aste a poco', ri: 200, as: .8, sc: .75, ta: .22, co: 90, ri_: 15, sem: 63, f: 0, eta: 52 }];
export function nuova(r, tipi, livello, giri) { return { liv: livello, giri, P: [{ s: 1500, b: 0, pos: 0, pr: 0, u: 0, out: 0, t: -1 }, ...tipi.map(t => ({ s: 1500, b: 0, pos: 0, pr: 0, u: 0, out: 0, t }))], own: Array(36).fill(-1), case: Array(36).fill(0), deb: [], maz: [], t: 0, giro: 1, dadi: [1, 1], dp: 0, fase: 'tira', x: null, ch: 0 }; }
export const tipo = (G, g) => TIPI[G.P[g].t] || { ri: 150, as: 1, sc: 1, ta: .25, co: 90 };
export function massimo(G, g, i, r) { const t = tipo(G, g), v = guadagno(G, g, H => { H.own[i] = g; }), rum = 1 + (r() - .5) * [.7, .3, .1][G.liv]; return Math.max(0, Math.min(G.P[g].s - Math.min(t.ri * .35, G.P[g].s * .3), Math.max(CASELLE[i].p * .5, v) * t.as * rum * [.85, 1, 1][G.liv])); }
export const compra = (G, g, i, r) => { const p = CASELLE[i].p, t = tipo(G, g), v = guadagno(G, g, H => { H.own[i] = g; }); return G.P[g].s >= p && (v > p * 1.35 || G.P[g].s - p >= t.ri * (G.giro < 8 ? .45 : .8)) && (G.liv || r() > .18); };
export function costruzioni(G, g) { const t = tipo(G, g), L = TERRE.filter(i => puoiCostruire(G, g, i) && G.P[g].s - CASELLE[i].c >= t.co + t.ri * .25); return L.sort((a, b) => CASELLE[b].p * (M[G.case[b] + 1] - M[G.case[b]]) / CASELLE[b].c - CASELLE[a].p * (M[G.case[a] + 1] - M[G.case[a]]) / CASELLE[a].c)[0] ?? null; }
// lo scambio migliore che convenga a tutti e due: {da, a, do, vo, s} s = denaro che da versa ad a
export function idea(G, g, r) {
  let best = null; const A = mie(G, g).filter(i => libera(G, i)); for (let a = 0; a < G.P.length; a++) { if (a === g || G.P[a].out) continue; const B = mie(G, a).filter(i => libera(G, i) && CASELLE[i].k === 'via_' && Z[CASELLE[i].z].filter(j => G.own[j] === g).length === Z[CASELLE[i].z].length - 1); for (const v of B) for (const d of [null, ...A]) { if (d !== null && CASELLE[d].z === CASELLE[v].z && CASELLE[d].k === 'via_') continue; const x = { da: g, a, do: d === null ? [] : [d], vo: [v], s: 0 }, G1 = guadagno(G, g, H => passa(H, x)), G2 = guadagno(G, a, H => passa(H, x)); if (G1 + G2 < 40) continue; x.s = Math.round((G1 - G2) / 2 / 10) * 10; if (G1 - G2 > 0 && G1 - x.s < 20) continue; if (G.P[g].s - x.s < 30 || G.P[a].s + x.s < 30) continue; const u = Math.min(G1 - x.s, G2 + x.s); if (u > 15 && (!best || u > best.u)) best = { ...x, u }; } } return best;
}
export const interesse = (G, g, n, pe) => { const t = tipo(G, g); return n + Math.round(n * (t.ta + (pe !== null && CASELLE[pe].p >= n ? 0 : .15)) / 10) * 10; };
export const presta = (G, g, n, pe) => G.P[g].s - n >= tipo(G, g).ri * .8 && (pe !== null && CASELLE[pe].p >= n * .5);
