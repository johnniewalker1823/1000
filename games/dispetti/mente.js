// Affari e dispetti: come ragionano gli avversari. Stesse regole e stesse informazioni di chi gioca: niente dadi conosciuti prima, niente carte altrui viste.
// decidi(G, r, stile) → [azione, valore]
import * as R from './regole.js';
const { max, min, round, floor } = Math, { CARTE, SPIRITI, IDC } = R;
// i modi di giocare: ter voglia di terreni, cas di costruire, ris riserva, bor borsa, soc cerca la presidenza, dis dispetti, vei veicoli, gra piazzali, deb debiti
export const STILE = { ter: 1, cas: 1, ris: 1, bor: 1, soc: 0, dis: 1, vei: 1, gra: 1, deb: 1, sog: 1, tas: 1, pt: 1 };
// come gioca chi conosce bene il gioco (per le prove): poco in tasca, qualche titolo in più
export const BRAVO = { ...STILE, tas: .5, cas: .8, bor: 1.4 };
export const GENTE = [
  { n: 'Ottavio', d: 'Mattone e basta: compra tutto quello che trova e costruisce anche con le tasche vuote.', st: { ter: 1.4, cas: 1.5, ris: .4, bor: .3 } },
  { n: 'Norma', d: 'Tiene tanti soldi sul conto, non fa debiti e compra solo ciò che può permettersi.', st: { ris: 2, deb: 0, bor: .8, dis: .7 } },
  { n: 'Ivo', d: 'Legge le notizie e gioca in borsa: compra prima dei rialzi e vende in fretta.', st: { bor: 2, ter: .9, cas: .85 } },
  { n: 'Ginevra', d: 'Vive di dispetti: transenne, tombini e ruspe contro chi sta vincendo.', st: { dis: 2, ter: .95 } },
  { n: 'Saverio', d: 'Vuole subito un veicolo e corre: più dadi, più occasioni.', st: { vei: 2.5, ter: 1.1 } },
  { n: 'Perla', d: 'Punta ai piazzali: alberghi, mercati e distributori.', st: { gra: 1.8, cas: 1.15 } },
  { n: 'Corrado', d: 'Compra le azioni di una sola azienda finché ne diventa presidente.', st: { soc: 1, bor: 1.2, ris: .9 } },
  { n: 'Zaira', d: 'Va dietro agli spiriti buoni e alle carte che portano via i lotti agli altri.', st: { spi: 2, dis: 1.2, offre: 1.7 } },
];
export const stile = i => ({ ...STILE, ...(GENTE[i]?.st || {}) });
const giorni = G => G.fin ? max(0, G.fin - G.gior) : 26, altri = (G, g) => R.vivi(G).filter(i => i !== g);
const PT = G => 2.6 * R.ind(G); // quanto vale un punto in denaro
// quanto rende un lotto a chi lo possiede, per ogni turno di un avversario
function rendita(G, g) { const M = R.mappa(G), n = M.N.length; let t = 0; for (const v of M.vie) { let k = 0, s = 0; for (const i of v.L) if (G.own[i] === g) { k++; s += v.p * R.AFF[G.piani[i]]; } t += k * s; } for (const i of M.terre) if (M.N[i].k === 'grande' && G.own[i] === g) { const q = 500, l = G.piani[i]; t += { albergo: q * R.GR.albergo[l] + 90, mercato: q * R.GR.mercato[l] * 5, benzina: q * R.GR.benzina[l] * .9, officina: [0, 1, 1.25, 1.7][l] * n * 40 / 4.5 / max(1, G.P.length - 1) }[G.tipo[i]] || 200; } return t / n * R.ind(G) * 1.12; }
const con = (G, f, u) => { const a = G.own.slice(), b = G.piani.slice(), t = { ...G.tipo }; f(); const x = u(); G.own = a; G.piani = b; G.tipo = t; return x; };
export const guadagno = (G, g, f) => { const a = rendita(G, g), va = R.immobili(G, g); return con(G, f, () => (rendita(G, g) - a) * altri(G, g).length * giorni(G) * .95 + R.immobili(G, g) - va); };
// il lotto preso vale anche perché non lo prende un altro
const tolto = (G, g, i) => max(0, ...altri(G, g).map(o => con(G, () => { G.own[i] = o; }, () => rendita(G, o)) - rendita(G, o))) * giorni(G) * .5;
export const vale = (G, g, i, c, s) => { const n = R.mappa(G).N[i], gr = n.k === 'grande'; if (G.own[i] === g) return guadagno(G, g, () => { G.piani[i]++; }) * s.cas * (gr ? s.gra : 1) - c; return guadagno(G, g, () => { G.own[i] = g; if (gr) { G.tipo[i] = 'albergo'; G.piani[i] = 1; } else G.piani[i] = 0; }) * s.ter * (gr ? s.gra : 1) * 1.25 + tolto(G, g, i) - c; };
const rischio = (G, g) => { let m = 0; for (const i of R.mappa(G).terre) { const a = G.own[i] >= 0 && G.own[i] !== g ? R.affitto(G, i, g, 5) : 0; if (a > m) m = a; } return m; };
const liquidi = (G, g) => G.P[g].s + G.P[g].c + R.titoli(G, g) * .85, scorta = (G, g, s) => s.ris * (80 * R.ind(G) + .45 * rischio(G, g)) + (G.P[g].b && G.P[g].sc - G.gior < 6 ? G.P[g].b * .6 : 0);
const peso = (G, g, o, s) => { const n = altri(G, g).length, io = R.patrimonio(G, g), pr = max(...altri(G, g).map(i => R.patrimonio(G, i))); return s.dis * ((R.patrimonio(G, o) >= pr - 1 ? .55 : .2) + (R.patrimonio(G, o) > io ? .15 : 0)) * (n === 1 ? 1.35 : 1); };
const SPV = { abbondia: 260, calce: 320, radice: 240, miseria: -330, iella: -330, sfascio: -60 };
const spirito = (G, g, k, s) => SPV[k] * R.ind(G) * (SPIRITI[k].b ? s.spi || 1 : 1) * (giorni(G) < 5 ? .5 : 1) * (k === 'miseria' || k === 'abbondia' ? min(1.8, .5 + rischio(G, g) / 700) : 1);
const danno = (G, g) => (380 + G.P[g].vei * 190) * R.ind(G);
// valore di una strada: ciò che si incontra e dove si arriva
export function strada(G, g, via, tot, s) {
  const p = G.P[g], M = R.mappa(G); let v = 0, sp = p.sp?.k, s0 = p.s, vivo = true; const D = G.P;
  for (let q = 0; q < via.length && vivo; q++) {
    const j = via[q], t = G.tr[j], x = G.spi.find(z => z.pos === j), k = M.N[j].k; if (x) { v += spirito(G, g, x.k, s) - (sp ? spirito(G, g, sp, s) * .6 : 0); sp = x.k; } if (t === 'tombino') { return v - danno(G, g); } if (t === 'petardo') v -= danno(G, g) * .55; if (p.bo && p.bo - q <= 1) return v - danno(G, g);
    if (k === 'banca') v += (p.s < 250 && p.c > 300 ? 130 : 25) + (!p.b && s.deb && G.gior < 12 ? 60 : 0) + (p.b && G.gior > p.sc - 5 ? 40 : 0); if (k === 'emporio') v += p.pt >= 30 ? min(p.pt, 120) * .55 * R.ind(G) * (p.vei < 2 ? max(1, s.vei * .8) : 1) : 0;
    if (p.bo && D.some((o, i) => i !== g && !o.out && !o.osp && o.pos === j)) v += danno(G, g) * .6;
  }
  const i = via.at(-1) ?? p.pos, n = M.N[i], o = G.own[i], S0 = p.sp; let c;
  if (sp && sp !== p.sp?.k) p.sp = { k: sp, g: 5 };
  if (n.p) {
    if (o < 0) { c = R.pago(G, g, i, R.prezzo(G, i)); if (sp !== 'iella' && s0 >= c && liquidi(G, g) - c >= scorta(G, g, s) * .8) v += max(0, vale(G, g, i, c, s)); } else if (o === g) { if (G.piani[i] < R.massimo(G, i)) { c = R.pago(G, g, i, R.costoP(G, i)); if (sp === 'calce') v += guadagno(G, g, () => { G.piani[i]++; }); if (sp === 'sfascio' && G.piani[i]) v -= guadagno(G, g, () => { G.piani[i]++; }); if (sp !== 'iella' && s0 >= c && liquidi(G, g) - c >= scorta(G, g, s) * .8) v += max(0, vale(G, g, i, c, s)); } }
    else { const a = R.affitto(G, i, g, tot), L = liquidi(G, g); v -= a * (p.car.includes('salva') ? .5 : 1) * (1 + peso(G, g, o, s) * .5); if (a > L) v -= (a - L) * 1.5; if (G.tipo[i] === 'albergo' && a) v -= 160 * R.ind(G); if (sp === 'sfascio' && G.piani[i]) v += 130 * R.ind(G); }
  } else if (n.k === 'azienda') { const pr = R.presidente(G, n.a); if (pr !== g) v -= R.pedaggio(G) * (pr >= 0 ? 1.2 : 1); v += p.az[n.a] * G.az[n.a].p * .03; } else if (n.k === 'punti') v += 40 * PT(G) * s.pt; else if (n.k === 'luna') v += 45 * PT(G) * s.pt; else if (n.k === 'emporio') v += p.car.length < R.MANO ? 90 : 40; else if (n.k === 'edicola') v += 15;
  p.sp = S0; return v;
}
const DIST = [null, [0, 1, 1, 1, 1, 1, 1].map(x => x / 6)]; for (let n = 2; n < 4; n++) { DIST[n] = Array(6 * n + 1).fill(0); DIST[n - 1].forEach((p, a) => { for (let d = 1; d < 7; d++) DIST[n][a + d] += p / 6; }); }
const migliore = (G, g, n, s) => { let b = -1e9, d = null; for (const x of R.arrivi(G, g, n)) { const v = strada(G, g, x.via, n, s); if (v > b) { b = v; d = x.d; } } return [b, d]; };
export const attesa = (G, g, k, s) => G.P[g].len ? migliore(G, g, 1, s)[0] : DIST[k].reduce((a, p, n) => p ? a + p * migliore(G, g, n, s)[0] : a, 0);
// dove può passare e fermarsi una persona al prossimo lancio
export function passaggi(G, o) { const N = R.mappa(G).N.length, pas = Array(N).fill(0), arr = Array(N).fill(0), k = R.dadi(G.P[o]), D = G.P[o].len ? [0, 1] : DIST[G.P[o].vei ? min(k, 2) : 1]; D.forEach((q, n) => { if (!q) return; const L = R.strade(G, o, n); for (const via of L) { via.forEach(j => { pas[j] += q / L.length; }); arr[via.at(-1) ?? G.P[o].pos] += q / L.length; } }); return { pas, arr }; }
const quanto = (G, o, d) => d.reduce((a, q, i) => a + (q && G.own[i] >= 0 && G.own[i] !== o ? q * R.affitto(G, i, o, 5) : 0), 0);
// ---------- carte: per ogni carta il bersaglio migliore e quanto rende
export function carte(G, g, s, base) {
  const p = G.P[g], M = R.mappa(G), A = altri(G, g), I = R.ind(G), P = {}, pa = o => P[o] ??= passaggi(G, o), w = {}; for (const o of A) w[o] = peso(G, g, o, s); const L = [], met = (id, x, v) => L.push([id, x, v]), F = {};
  for (const id of new Set(p.car)) {
    const B = R.bersagli(G, g, id); if (!B.length) continue; let x = null, m = -1e9; const c = (y, v) => { if (v > m) { m = v; x = y; } };
    if (id === 'pilota') for (const n of B) c(n, migliore(G, g, n, s)[0] - base);
    else if (id === 'transenna') { for (const i of B) { let v = -pa(g).pas[i] * 60 * I; for (const o of A) { const f = G.own[i] >= 0 && G.own[i] !== o ? R.affitto(G, i, o, 4) * (G.own[i] === g ? 1 + w[o] : w[o]) : 0; v += (pa(o).pas[i] - pa(o).arr[i]) * f; } if (G.own[i] >= 0 && G.own[i] !== g) v -= pa(g).pas[i] * R.affitto(G, i, g, 4); c(i, v); } }
    else if (id === 'tombino' || id === 'petardo') { const k = id === 'tombino' ? 1 : .6; for (const i of B) { let v = -(pa(g).pas[i] * 1.3 + .08) * danno(G, g) * k; for (const o of A) v += (pa(o).pas[i] + .1) * danno(G, o) * w[o] * k * 1.5; c(i, v); } }
    else if (id === 'scopa') c(0, (p.bo ? danno(G, g) * .7 : 0) + Object.keys(G.tr).reduce((a, i) => a + (G.tr[i] === 'transenna' ? 20 : danno(G, g) * .8) * pa(g).pas[i], 0));
    else if (id === 'lumaca') for (const o of B) c(o, (1 + G.P[o].vei) * 130 * I * w[o] * 1.2);
    else if (id === 'sosta') for (const o of B) c(o, o === g ? strada(G, g, [], 0, s) - base : (() => { const i = G.P[o].pos, a = G.own[i] >= 0 ? R.affitto(G, i, o, 0) : 0; return (a - quanto(G, o, pa(o).arr)) * (G.own[i] === g ? 1 : w[o]) + 60 * w[o] * I; })());
    else if (id === 'dietro') for (const o of B) { G.P[o].gira = 1; const v = o === g ? attesa(G, g, min(R.dadi(p), 2), s) - base : (quanto(G, o, passaggi(G, o).arr) - (G.P[o].gira = 0, quanto(G, o, pa(o).arr))) * (w[o] + .4); G.P[o].gira = 0; c(o, v); }
    else if (id === 'offerta') { const i = p.pos, o = G.own[i], n = round(R.valore(G, i)); if (liquidi(G, g) - n >= scorta(G, g, s) * .7) c(i, (guadagno(G, g, () => { G.own[i] = g; }) - n - w[o] * guadagno(G, o, () => { G.own[i] = -1; }) - n * w[o]) * (s.offre || 1)); }
    else if (id === 'scambio') { const q = p.pos, o = G.own[q]; for (const i of B) { const f = () => { G.own[q] = g; G.own[i] = o; }; c(i, (guadagno(G, g, f) - w[o] * guadagno(G, o, f)) * (s.offre || 1)); } }
    else if (id === 'ruspa') for (const i of B) { const o = G.own[i], f = () => { G.piani[i]--; }, a = R.affitto(G, i, g, 4), b = con(G, f, () => R.affitto(G, i, g, 4)); c(i, -w[o] * guadagno(G, o, f) + (a - b) * (pa(g).arr[i] + giorni(G) / M.N.length * .6)); }
    else if (id === 'cantiere') for (const i of B) c(i, guadagno(G, g, () => { G.piani[i]++; }));
    else if (id === 'sigilli' || id === 'rincaro') for (const v of B) { let t = 0; for (const i of M.vie[v].L) { const o = G.own[i]; if (o < 0) continue; const f = R.affitto(G, i, null, 4), per = k => pa(k).arr[i] + 2.2 / M.N.length; for (const k of R.vivi(G)) if (k !== o) { const q = per(k) * f; if (id === 'rincaro') { if (o === g) t += q * (1 + w[k] * .5); } else t += o === g ? -q : k === g ? q * (1 + w[o]) : q * w[o] * .7; } } c(v, t); }
    else if (id === 'invito') for (const i of B) c(i, spirito(G, g, G.spi[i].k, s) - (p.sp ? spirito(G, g, p.sp.k, s) * p.sp.g / 5 : 0));
    else if (id === 'congedo') for (const o of B) c(o, (o === g ? -1 : w[o]) * spirito(G, o, G.P[o].sp.k, s) * G.P[o].sp.g / 5);
    else if (id === 'rialzo' || id === 'ribasso') for (const i of B) { const k = id === 'rialzo' ? .1 : -.1; c(i, k * G.az[i].p * (p.az[i] - A.reduce((a, o) => a + w[o] * G.P[o].az[i], 0))); }
    else if (id === 'fisco') for (const o of B) c(o, w[o] * .15 * (G.P[o].s + G.P[o].c)); else if (id === 'pareggio') for (const o of B) c(o, (G.P[o].s - p.s) / 2 * (1 + w[o])); else if (id === 'mano') for (const o of B) c(o, (110 + 40 * w[o]) * I);
    if (x !== null) met(id, x, m);
  } return L.sort((a, b) => b[2] - a[2]);
}
// tenere una carta ha un valore: si usa solo se rende di più. Con la mano piena o la fine vicina si usa più volentieri
const soglia = (G, g, id) => CARTE[id].c * PT(G) * .75 * (G.P[g].car.length >= R.MANO - 1 ? .55 : 1) * (G.fin ? min(1, .15 + giorni(G) / 9) : 1);
const PRIORITA = { pilota: 1.5, transenna: 1, tombino: 1.15, petardo: .8, scopa: .4, lumaca: .8, sosta: 1, dietro: .8, offerta: 1.35, scambio: 1.1, ruspa: 1.1, cantiere: 1.6, sigilli: .9, rincaro: 1.2, invito: 1.1, congedo: .8, rialzo: .5, ribasso: .5, fisco: 1, pareggio: .9, mano: 1.1, salva: 1.25 };
const errore = [1.6, 1.6, .8];
export function decidi(G, r, s = STILE, liv = G.liv) {
  const g = G.t, p = G.P[g], f = G.fase, e = errore[liv], sb = () => 1 + (r() - .5) * 2 * e, M = R.mappa(G);
  if (f === 'turno') {
    const b = borsa(G, g, s, liv, r); if (b) return b; const K = R.dadi(p), E = []; for (let k = 1; k <= K; k++) E[k] = attesa(G, g, k, s) + 45 * k * (r() < e ? 3 : 1); let k = 1; for (let i = 2; i <= K; i++) if (E[i] > E[k]) k = i; if (r() < e * .8) k = r.int(1, K);
    if (!G.usata && p.car.length && r() > [.65, .2, .04][liv]) { const C = carte(G, g, s, E[k]).map(([id, x, v]) => [id, x, v * sb() - soglia(G, g, id) * [.5, .9, 1][liv] * s.sog]).sort((a, b) => b[2] - a[2]); if (C[0]?.[2] > 0) return ['carta', [C[0][0], C[0][1]]]; } return ['tira', k];
  }
  if (f === 'dove') { let b = -1e9, d = null; for (const x of R.arrivi(G, g, G.n)) { const v = strada(G, g, x.via, G.n, s) + (r() - .5) * 900 * e; if (v > b) { b = v; d = x.d; } } return ['vai', d]; }
  if (f === 'banca') {
    const T = p.s + p.c, D = giorni(G); if (p.b && (T - p.b > 1700 * R.ind(G) || p.sc - G.gior < 5 && T - p.b > scorta(G, g, s) + 300)) return ['rendi']; if (!p.b && s.deb && D > 12 && liv && G.gior < 40 && R.fido(G, g) >= 500 && T < 1100 * s.deb * R.ind(G)) return ['presta', R.fido(G, g)];
    // in tasca quanto serve per comprare e costruire fino alla prossima banca, il resto sul conto
    const lib = M.terre.filter(i => G.own[i] < 0).length, me = R.mie(G, g).filter(i => G.piani[i] < R.massimo(G, i)).length, t = min(T, (260 + lib * 45 + me * 75) * R.ind(G) * (D < 4 ? .4 : 1) * [1.5, 1.2, 1][liv] * s.tas); if (abs(p.s - t) > 60) return ['conto', T - t]; return ['ok'];
  }
  if (f === 'emporio') {
    const v = p.vei + 1; if (v < 3 && giorni(G) > 8 && r() > [.6, .15, 0][liv] && p.pt >= R.costoVei(p, v) && s.vei * (p.vei ? .8 : 1.3) * sb() > .95) return ['veicolo', v]; const tieni = v < 3 && s.vei > 1.5 && giorni(G) > 10 ? R.costoVei(p, v) - 40 : 0;
    if (p.car.length < R.MANO && giorni(G) > 1 && r() > [.5, .1, 0][liv]) { const L = G.vet.filter(k => p.pt - CARTE[k].c >= tieni).map(k => [k, PRIORITA[k] * sb() * (['tombino', 'petardo', 'ruspa', 'transenna', 'lumaca', 'sigilli'].includes(k) ? (.5 + .5 * s.dis) : ['offerta', 'scambio', 'invito'].includes(k) ? s.offre || 1 : 1) / (p.car.includes(k) ? 1.5 : 1)]).sort((a, b) => b[1] - a[1]); if (L[0] && L[0][1] > .85) return ['prendi', L[0][0]]; } return ['ok'];
  }
  if (f === 'lotto') { if (r() < [.42, .1, 0][liv]) return ['no']; const i = p.pos, c = G.costo, v = vale(G, g, i, c, s) + (r() - .5) * 500 * e; if (R.altriLotti(G, g, i).length && liv) { const L = [i, ...R.altriLotti(G, g, i)], t = R.costoVia(G, g, i), w = guadagno(G, g, () => { for (const j of L) G.piani[j]++; }) * s.cas - t; if (t <= p.s && w > v && liquidi(G, g) - t >= scorta(G, g, s) * (w > t ? .6 : 1)) return ['via']; } return v > 0 && liquidi(G, g) - c >= scorta(G, g, s) * (v > c * 1.2 ? .6 : 1) ? ['si'] : ['no']; }
  if (f === 'grande') { const i = p.pos, v = altri(G, g).reduce((a, o) => a + G.P[o].vei, 0) / altri(G, g).length, L = [['albergo', 1.15], ['mercato', .6 + v * .35], ['benzina', v * .85], ['officina', giorni(G) > 12 ? .85 : .2]].map(([k, x]) => [k, x * sb() * (R.mie(G, g).some(j => G.tipo[j] === k) ? .9 : 1)]); return ['tipo', L.sort((a, b) => b[1] - a[1])[0][0]]; }
  if (f === 'affitto') return G.due > 130 * R.ind(G) * (giorni(G) < 5 ? .5 : 1.3) ? ['salva'] : ['paga']; if (f === 'gioco') return ['punti', round([22, 38, 52][liv] + r() * 34)]; return null;
}
const { abs } = Math;
// ogni notizia muove il prezzo del 5% al giorno: si compra finché il proprio acquisto non mangia il guadagno
function borsa(G, g, s, liv, r) {
  const p = G.P[g], D = giorni(G), cor = p.b && p.sc - G.gior < 3 ? p.b : 0; if (r() < [.93, .35, .05][liv]) return null; G.oggi = G.oggi?.[0] === G.gior && G.oggi[1] === g ? G.oggi : [G.gior, g, 0]; if (G.oggi[2] > 5) return null;
  const E = G.az.map((a, i) => { const n = a.nov ? (a.nov.su ? 1 : -1) * .05 * min(a.nov.g, D) : 0; return n + (liv ? .009 * min(D, 10) : 0) + (R.presidente(G, i) === g ? .05 : 0); });
  for (let i = 0; i < 4; i++) if (p.az[i] >= 10 && (E[i] < -.04 || D <= 0 && false || p.s + p.c < cor + scorta(G, g, s) * .25 && G.gior > 3)) { if (s.soc && p.az[i] >= 30 && E[i] > -.12) continue; G.oggi[2]++; return ['vendi', [i, min(p.az[i], E[i] < -.04 ? 30 : 10)]]; }
  if (s.soc && G.gior > 2) { const L = [0, 1, 2, 3].sort((a, b) => p.az[b] - p.az[a] || G.az[a].p - G.az[b].p), i = L[0]; if (p.az[i] < 40 && G.az[i].lib >= 10 && p.c - R.costoAz(G, i, 10) > scorta(G, g, s) * .5) { G.oggi[2]++; return ['compra', [i, 10]]; } }
  const i = [0, 1, 2, 3].sort((a, b) => E[b] - E[a])[0], giu = [0, 1, 2, 3].reduce((a, k) => a, 0), av = p.c - cor - scorta(G, g, s) * .6; const gia = p.az[i], limite = E[i] * s.bor / .0045; if (E[i] * s.bor > .05 && gia < min(60, limite * 1.2) && G.az[i].lib >= 10 && av > R.costoAz(G, i, 10)) { G.oggi[2]++; return ['compra', [i, 10]]; } return null;
}
