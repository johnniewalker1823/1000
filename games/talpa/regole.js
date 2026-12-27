// Le regole di «Chi rema contro», senza disegno: si provano a migliaia con node (prova.mjs). Tutto lo stato è un oggetto JSON.
import { GENTE, ID } from './gente.js';
import { PROVE, KP, FIGURE, it, mesc, no } from './prove.js';
export const TAPPE = ['porto', 'douro', 'estrela', 'coimbra', 'onde', 'evora', 'miniera', 'faro'];
export const AUTO = ['Rossa', 'Bianca', 'Azzurra'], LATI = ['Sul lato sinistro', 'In fondo', 'Sul lato destro'];
const { min, max, exp, log } = Math, cl = (v, a, b) => max(a, min(b, v));
// caso ripetibile: il seme vive nello stato
export const dado = s => () => { s.rs = (s.rs + 0x6D2B79F5) | 0; let t = Math.imul(s.rs ^ (s.rs >>> 15), 1 | s.rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pesca = (r, L) => L[r() * L.length | 0];
const spartisci = (r, P, V) => { const Q = mesc(r, P), W = mesc(r, V), o = {}; Q.forEach((p, i) => { o[p] = W[i % W.length]; }); return o; };

// ——— quanto è facile che uno sbagli in buona fede, e quanto che una talpa rovini ———
export function innocente(id, a, w = a.oc.length) {
  if (id === 'tu') return .2; const g = GENTE[id], f = g.dif, ar = a.ar; let p = .09 + a.d * .06;
  if (ar === 'cuore') return f === 'egoismo' ? .6 : f === 'vanita' ? .42 : g.ab.includes('cuore') ? .06 : .2;
  if (g.ab.includes(ar)) p -= .05; if (g.no.includes(ar)) p += .08;
  if (f === 'sbadato') p += .14; if (f === 'chiacchiere') p += .09; if (f === 'vanita' && w >= 2) p += .14; if (f === 'ansia' && w >= 1) p += .13; if (f === 'furbo' && w >= 2) p += .22;
  if (f === 'acqua' && ar === 'acqua') p += .24; if (f === 'udito' && ar === 'parola') p += .2; if (f === 'numeri' && (ar === 'conti' || ar === 'memoria')) p += .15; if (f === 'vista' && (ar === 'buio' || ar === 'strada')) p += .15; if (f === 'schiena' && ar === 'forza') p += .2; if (f === 'orientamento' && ar === 'strada') p += .22; if (f === 'memoria' && ar === 'memoria') p += .22; if (f === 'mani' && ar === 'mani') p += .22;
  return cl(p, .09, .6);
}
export const volta = id => id !== 'tu' && GENTE[id].dif === 'ansia' ? .5 : .2;
const VO = [[.62, .34, .1], [.52, .24, .06], [.44, .18, .04]], OCC = [.62, .48, .36];
export const voglia = (lv, a) => a.ar === 'cuore' ? .55 : VO[lv][min(2, a.oc.length)] * (lv === 2 ? [.75, 1, 1.2][a.d] : 1);
// quanto un gesto visto pesa contro chi l'ha fatto (logaritmo): positivo = più da talpa. pieno = ha visto anche le circostanze
export function peso(s, id, a, pieno = 1) {
  const A = pieno ? a : { ...a, oc: [0], d: 1 }, pi = innocente(id, A), ps = voglia(s.lv, A), pj = a.co ? innocente(a.co, A) : 0, q0 = 1 - (1 - pi) * (1 - pj), q1 = 1 - (1 - ps) * (1 - pi) * (1 - pj); let l = a.e ? log(q1 / q0) : log((1 - q1) / (1 - q0));
  if (pieno) { const v = volta(id), z = a.e ? ps / (ps + (1 - ps) * pi) : 0, m = z * OCC[s.lv] + (1 - z) * v; l += a.oi ? log(m / v) : log((1 - m) / (1 - v)); } return l;
}
export function quote(L, vivi, tranne) { const V = vivi.filter(x => x !== tranne), m = max(...V.map(x => L[x] || 0)), e = V.map(x => exp((L[x] || 0) - m)), t = e.reduce((a, b) => a + b, 0); return Object.fromEntries(V.map((x, i) => [x, e[i] / t])); }

// ——— una partita ———
const PER = [2, 2, 2, 2, 1, 1, 1, 1];
export function nuova({ seme, lv = 0, modo = 'gruppo' }) {
  const s = { v: 1, rs: seme | 0, lv, modo, tappa: 0, pi: 0, cassa: 0, posta: 0, usciti: [], esenti: [], prove: [], note: [], detti: [], insieme: [], patti: [], autoTu: [], quiz: [], nomi: [], scusati: [], jolly: JOLLY[lv] }, r = dado(s);
  s.G = mesc(r, ID).slice(0, 9); s.vivi = ['tu', ...s.G]; s.T = modo === 'talpa' ? 'tu' : pesca(r, s.G); s.stile = pesca(r, ['ombra', 'scudo', 'colpo']);
  // le prove: mai due di seguito con la stessa abilità, le buste né subito né alla fine
  const n = PER.reduce((a, b) => a + b); let o, g = 0; do o = mesc(r, KP).slice(0, n); while (g++ < 400 && (o.some((k, i) => i && PROVE[k].ar === PROVE[o[i - 1]].ar) || o.indexOf('buste') < 2 || o.indexOf('buste') > n - 3 || o[0] === 'cieca')); s.ordine = o;
  s.L = {}; s.fid = {}; for (const i of s.G) { s.L[i] = {}; for (const j of s.vivi) if (j !== i) s.L[i][j] = (r() - .5) * 2.4; s.fid[i] = .35 + r() * .2; } s.O = Object.fromEntries(s.vivi.map(x => [x, 0]));
  const c = mesc(r, s.G); s.coppie = [[c[0], c[1]], [c[2], c[3]], [c[4], c[5]]]; tappa(s); return s;
}
export const vivo = (s, id) => s.vivi.includes(id);
export const altri = s => s.vivi.filter(x => x !== 'tu');
export const provaOra = s => s.prove.at(-1);
export const indice = s => PER.slice(0, s.tappa).reduce((a, b) => a + b, 0) + s.pi;
export const quanteProve = s => PER[s.tappa];
export function tappa(s) { const r = dado(s); s.pi = 0; s.esenti = []; s.parole = 0; s.auto = spartisci(r, s.vivi, AUTO); s.posti = posti(s, r); s.voci = []; s.chiesto = {}; (s.viaggi ??= []).push({ auto: s.auto, posti: s.posti }); }
// posti a tavola: chi gioca è sul lato vicino; gli altri in giro, da sinistra in senso orario
function posti(s, r) { const L = mesc(r, altri(s)), n = L.length, a = Math.round(n * .28) || (n > 2 ? 1 : 0), o = {}; L.forEach((p, i) => { o[p] = i < (a || 1) ? LATI[0] : i >= n - (a || (n > 1 ? 1 : 0)) ? LATI[2] : LATI[1]; }); return { ordine: L, lato: o }; }

// ——— una prova ———
export function apriProva(s, k = s.ordine[indice(s)]) {
  const r = dado(s), D = PROVE[k], P = mesc(r, s.vivi), n = P.length, p = { k, t: s.tappa, P, F: Object.fromEntries(P.map(x => [x, {}])), set: {}, M: [], presi: 0, persi: 0, seme: r() * 1e9 | 0 };
  if (D.sq && n >= 8 && P.includes('tu')) { const i = P.indexOf('tu'), A = [P[i], ...P.filter(x => x !== 'tu').slice(0, (n >> 1) + n % 2 - 1)]; p.sqTu = mesc(r, A); p.sq = P.filter(x => !A.includes(x)); }
  for (const [d, [, V]] of Object.entries(D.dim)) if (!['posto', 'ruolo', 'lato', 'corsia'].includes(d)) { const o = spartisci(r, P, V); P.forEach(x => { p.F[x][d] = o[x]; }); }
  if (k === 'voce') voceFila(s, p, r); else if (k === 'secchi') { p.fila = P; fasce(p, PROVE.secchi.dim.posto[1]); p.giri = giro(P, max(8, n)); }
  else if (k === 'cieca') { // coppie fisse; se si è in dispari qualcuno fa coppia due volte
    const Q = [...P], C = []; while (Q.length > 1) C.push([Q.pop(), Q.pop()]); if (Q.length) C.push([Q[0], pesca(r, C)[1]]); const B = PROVE.cieca.dim.corsia[1]; p.coppie = C; C.forEach(([g, b], i) => { p.F[g].ruolo = 'Guidava'; p.F[g].corsia = B[i]; p.F[b].ruolo = 'Camminava con la benda'; p.F[b].corsia ??= B[i]; }); p.giri = Array.from({ length: max(8, C.length * 2) }, (_, i) => C[i % C.length]).slice(0, C.length > 4 ? 10 : C.length === 4 ? 8 : 8); }
  else if (k === 'buio') { const Q = [...P], C = []; while (Q.length > 1) { const a = Q.pop(), b = Q.pop(); C.push([a, b]); p.F[a].lato = 'A sinistra'; p.F[b].lato = 'A destra'; } if (Q.length) { const c = pesca(r, C); C.push([Q[0], c[1]]); p.F[Q[0]].lato = 'A sinistra'; } p.coppie = C; const R = n >= 9 ? 1 : n >= 6 ? 2 : n >= 4 ? 3 : 4; p.giri = Array.from({ length: C.length * R + (n >= 9 ? 2 : 0) }, (_, i) => C[i % C.length]); }
  else if (k === 'buste') p.giri = P.map(x => [x]);
  else { const A = p.sqTu || P, R = max(1, Math.round(9 / A.length)); p.giri = []; for (let q = 0; q < R; q++) for (const x of A) p.giri.push([x]); if (p.sq) for (let q = 0; q < R; q++) for (const x of p.sq) p.giri.push([x]); }
  if (k !== 'voce' && k !== 'secchi' && k !== 'cieca' && k !== 'buio') for (const G of [p.sqTu || P, p.sq || []]) G.forEach((x, i) => { p.F[x].turno = i < G.length / 2 ? 'Fra i primi' : 'Fra gli ultimi'; });
  if (p.sq) P.forEach(x => { p.F[x].squadra = p.sq.includes(x) ? 'Nell’altra squadra' : 'Nella tua squadra'; });
  D.prepara?.(p, r); p.n = p.giri.length; const na = p.giri.reduce((a, g) => a + (k === 'voce' ? 1 : g.length), 0); p.eu = Math.round(D.val / na / 10) * 10; p.val = p.eu * na; s.posta += p.val; s.prove.push(p); return p;
}
const giro = (P, n) => Array.from({ length: Math.ceil(n / P.length) * P.length }, (_, i) => [P[i % P.length]]);
const fasce = (p, V) => p.fila.forEach((x, i) => { p.F[x].posto = V[min(2, i * 3 / p.fila.length | 0)]; });
function voceFila(s, p, r) { p.fila = p.P; fasce(p, PROVE.voce.dim.posto[1]); const n = p.P.length, R = n >= 8 ? 1 : n >= 5 ? 2 : 4; p.giri = []; p.set.msg = []; for (let q = 0; q < R; q++) { p.set.msg.push(mesc(r, FIGURE).slice(0, 4)); const F = q % 2 ? [...p.P].reverse() : p.P; for (let i = 0; i < n - 1; i++) p.giri.push([F[i], F[i + 1], q, i]); } }
// chi guarda chi fa il gesto: persone presenti, mai chi gioca (che vede dalle telecamere)
function sguardi(s, p, chi, r) { if (p.k === 'buste') return []; const Q = (p.sq ? p.sq.includes(chi[0]) ? p.sq : p.sqTu : p.P).filter(x => x !== 'tu' && !chi.includes(x)), t = r(), w = min(Q.length, p.k === 'buio' ? (t < .75 ? 0 : 1) : t < .3 ? 0 : t < .58 ? 1 : t < .82 ? 2 : 3); return mesc(r, Q).slice(0, w); }
// il prossimo momento, con i gesti ancora da decidere (e = null)
export function prossimo(s) {
  const p = provaOra(s), k = p.M.length; if (p.ora) return p.ora; if (k >= p.n) return null; const r = dado(s), D = PROVE[p.k], g = p.giri[k], m = { i: k, vis: p.sq && p.sq.includes(g[0]) ? 0 : 1, A: [] };
  const base = (c, o = {}) => ({ c, ar: D.ar, eu: p.eu, oc: [], e: null, oi: 0, ...o });
  if (p.k === 'voce') { const [a, b, q, i] = g, pri = i ? p.M.at(-1).A[0].x.dop : p.set.msg[q], oc = sguardi(s, p, [a, b], r); m.A.push(base(a, { d: 1, oc, co: b, x: { pri, ori: p.set.msg[q] } }), base(b, { d: 1, oc, co: a, x: { pri, ori: p.set.msg[q], sente: 1 } })); }
  else if (p.k === 'cieca') { const d = r() < .5 ? 0 : 2, giu = it(r, 0, 2), al = mesc(r, [0, 1, 2].filter(x => x !== giu)), bu = d ? al : al.slice(0, 1), oc = sguardi(s, p, g, r), x = { giu, bu, cor: p.F[g[0]].corsia }; m.A.push(base(g[0], { d, oc, x: { ...x, guida: 1 } }), base(g[1], { d: 0, oc, x: { ...x } })); }
  else { const oc = sguardi(s, p, g, r); for (const c of g) { const a = D.atto(s, p, c, r, k); m.A.push(base(c, { d: a.d, x: a.x, oc: p.k === 'buio' ? (r() < .3 ? [g.find(y => y !== c && y !== 'tu')].filter(Boolean) : []) : oc })); } }
  p.ora = m; return m;
}
// la talpa decide se rovinare; s.O è quello che capirebbe un osservatore perfetto: troppo esposta si ferma, troppo pulita rischia
const TETTO = [.24, .34, .46, .6, .7, .8, .86, .9], TERRA = [0, 0, .1, .2, .34, .5, .64, .74];
export const certezza = s => quote(s.O, s.vivi, 'tu')[s.T] || 0;
function sabota(s, a, vis, r) {
  let v = voglia(s.lv, a); const w = a.oc.length, c = certezza(s);
  if (s.stile === 'ombra') v *= w ? .8 : 1.15; if (s.stile === 'scudo') v *= a.co || a.d === 2 || GENTE[a.c].no.includes(a.ar) ? 1.2 : .8; if (s.stile === 'colpo') v *= a.eu >= 330 ? 1.25 : .82;
  if (vis) { const poi = { ...s.O, [a.c]: s.O[a.c] + peso(s, a.c, { ...a, e: 1, oi: 1 }) }; if (max(c, quote(poi, s.vivi, 'tu')[s.T] - .12) > TETTO[s.tappa]) v = .02; else if (c < TERRA[s.tappa]) v = min(.93, max(v * 1.6, w ? .3 : .85)); } const fatti = s.prove.reduce((q, p) => q + p.M.reduce((q, m) => q + m.A.filter(a => a.sb).length, 0), 0); const manca = s.prove.length * .38 - .8 - fatti; if (vis && manca > 0 && w < 2 && (manca > .9 || quote({ ...s.O, [a.c]: s.O[a.c] + peso(s, a.c, { ...a, e: 1, oi: 1 }) }, s.vivi, 'tu')[s.T] < TETTO[s.tappa] + .14)) v = max(v, w ? .35 : .75); // chi è pagato per rovinare qualcosa deve pur farlo
  return r() < min(.95, v);
}
// chi non è 'tu' decide; di 'tu' va già scritto e, x (vedi mioGesto)
export function decidi(s, m) {
  const p = provaOra(s), r = dado(s), D = PROVE[p.k];
  const esito = a => { const T = a.c === s.T; let e = r() < innocente(a.c, a) ? 1 : 0, sab = 0; if (p.man === a.c && !p.manFatta) { e = 1; p.manFatta = 1; a.man = 1; } if (T && sabota(s, a, m.vis, r)) { e = 1; sab = 1; } a.oi = r() < (sab ? OCC[s.lv] : volta(a.c)) ? 1 : 0; if (sab) a.sb = 1; a.e = e; return sab; };
  if (p.k === 'voce') { // sbaglia chi parla, oppure chi ascolta: sulle lavagne si vede solo che sono diverse
    const [a, b] = m.A; if (a.c !== 'tu') { esito(a); a.x.dop = [...a.x.pri]; } b.e = 0; if (b.c !== 'tu' && !(a.c !== 'tu' && a.e)) esito(b); a.ve = a.e; b.ve = b.e;
    if (a.c !== 'tu' && a.e || b.e) { const D2 = [...a.x.dop], G = D2.map((v, i) => v === a.x.ori[i] ? i : -1).filter(i => i >= 0), i = G.length ? pesca(r, G) : it(r, 0, 3); D2[i] = pesca(r, FIGURE.filter(f => !D2.includes(f) && f !== a.x.ori[i])); if (b.e) b.x.dop = D2; else a.x.dop = D2; }
    a.x.detto = a.x.dop; a.x.dop = b.x.dop = b.x.dop || a.x.dop; a.e = b.e = a.x.dop.join() !== a.x.pri.join() ? 1 : 0; return m;
  }
  if (p.k === 'cieca') { const [a, b] = m.A; if (a.c !== 'tu' && !a.pronta) { esito(a); a.x.dic = a.e ? pesca(r, a.x.bu) : a.x.giu; } b.x.dic = a.x.dic; if (b.c !== 'tu') { esito(b); b.x.va = b.e ? no(r, [0, 1, 2], b.x.dic) : b.x.dic; } a.x.va = b.x.va; const cade = b.x.va !== b.x.giu && b.x.bu.includes(b.x.va); a.cade = b.cade = cade ? 1 : 0; a.ee = cade || (b.x.va !== b.x.giu) ? 1 : 0; return m; }
  for (const a of m.A) if (a.c !== 'tu') { const sab = esito(a); a.e ? D.male(a, sab, r) : D.bene(a, r); } return m;
}
// il gesto di chi gioca: e 0/1 e che cosa si vede
// modalità talpa: prima della prova si può toccare il materiale di qualcuno. Il primo gesto di quella persona andrà male; chi è di guardia può accorgersene
export function occasione(s) { const p = provaOra(s), r = dado(s); if (p.occ) return p.occ; const Q = mesc(r, altri(s)); p.occ = { g: Q[0], rischio: pesca(r, [.15, .35, .6]) }; return p.occ; }
export function manometti(s, x) { if (provaOra(s).k === 'buste') return 0; const p = provaOra(s), r = dado(s), o = p.occ; p.man = x; p.visto = r() < o.rischio ? 1 : 0; if (p.visto) for (const i of altri(s)) s.L[i].tu += (i === o.g ? 1.5 : .25) * (.7 + s.lv * .3); return p.visto; }
export function mioGesto(s, m, e, x = {}) { const a = m.A.find(a => a.c === 'tu'), p = provaOra(s), r = dado(s), D = PROVE[p.k]; a.e = e ? 1 : 0; if (D.male) (e ? D.male(a, 0, r) : D.bene(a, r)); Object.assign(a.x, x); return a; }
export const tocca = m => m.A.some(a => a.c === 'tu' && a.e === null && !a.x.sente);
// scrive il momento: soldi, sospetti di chi ha visto
export function registra(s, m) {
  const p = provaOra(s), r = dado(s); delete p.ora; let g = 0, l = 0; const V = p.k === 'voce' || p.k === 'cieca' ? [[m.A[0].eu * (p.k === 'cieca' ? 2 : 1), p.k === 'cieca' ? m.A[0].ee : m.A[0].e]] : m.A.map(a => [a.eu, a.e]); for (const [eu, e] of V) e ? l += eu : g += eu; m.g = g; m.l = l; p.presi += g; p.persi += l; s.cassa += g; p.M.push(m);
  if (p.k === 'buste') for (const a of m.A) if (a.e) s.esenti.push(a.c);
  const pres = p.sq ? p.sq.includes(m.A[0].c) ? p.sq : p.sqTu : p.P;
  for (const a of m.A) {
    if (a.c !== 'tu' && m.vis) s.O[a.c] += peso(s, a.c, a.co === 'tu' ? { ...a, co: 0, e: a.ve } : a);
    for (const i of altri(s)) { if (i === a.c || p.k === 'buste') continue; if (a.oc.includes(i) || m.A.some(b => b.c === i)) s.L[i][a.c] += ACU[s.lv] * peso(s, a.c, a) + (r() - .5) * .5; else if (pres.includes(i) && p.k !== 'buio' && p.k !== 'stanza') s.L[i][a.c] += ACU[s.lv] * .6 * peso(s, a.c, a, 0); }
  } return m;
}
const ACU = [.2, .36, .72];
export function chiudiProva(s) { const p = provaOra(s); p.fatta = 1; if (++s.pi >= PER[s.tappa]) { s.pi = PER[s.tappa] - 1; return 'cena'; } return 'prova'; }

// ——— la sera ———
export const sospetto = (s, i) => { const Q = quote(s.L[i], s.vivi, i), o = Object.entries(Q).sort((a, b) => b[1] - a[1]); return o; };
const sincero = (s, i, r) => s.patti.includes(i) ? i !== s.T : i !== s.T && r() < .45 + s.fid[i] * .6 - (GENTE[i].dif === 'egoismo' || GENTE[i].dif === 'furbo' ? .25 : 0);
const BUG = [.8, .55, .35]; // quanto la bugia si vede in faccia
export const chiacchiere = s => { // chi parla con chi, prima di sedersi
  const r = dado(s), C = s.coppie.filter(c => c.every(x => vivo(s, x))), V = mesc(r, altri(s)), o = [...C]; while (o.length < 2 && V.length > 1) { const a = V.pop(), b = V.pop(); if (!o.some(c => c.includes(a) || c.includes(b))) o.push([a, b]); } s.voci = o.slice(0, 3).map(([a, b]) => ({ a, b })); for (const { a, b } of s.voci) { s.insieme.push({ t: s.tappa, a, b }); for (const j of s.vivi) if (j !== a && j !== b) { const m = (s.L[a][j] + s.L[b][j]) / 2; if (b !== s.T) s.L[a][j] += (m - s.L[a][j]) * .35; if (a !== s.T) s.L[b][j] += (m - s.L[b][j]) * .35; } } return s.voci; };
const faccia = (s, i, bugia, r) => bugia ? r() < BUG[s.lv] ? 'imbarazzo' : 'calmo' : r() < (GENTE[i].dif === 'ansia' ? .5 : .1) ? 'imbarazzo' : 'calmo';
function detto(s, i, o, r) { const d = { t: s.tappa, i, es: faccia(s, i, o.bugia, r), ...o }; s.detti.push(d); return d; }
export function chiediSospetto(s, i) { const r = dado(s), o = sospetto(s, i).filter(x => x[0] !== 'tu'), ver = o[0][0]; let x = ver, b = 0; if (!sincero(s, i, r) && o.length > 1) { b = 1; x = i === s.T ? piu(s, i) || o[0][0] : pesca(r, o.slice(1, 4))[0]; } s.fid[i] = min(1, s.fid[i] + .06); const tu = sospetto(s, i)[0][0] === 'tu' && !b; return detto(s, i, { k: 'sosp', x: tu ? 'tu' : x, bugia: b }, r); }
// chi è più sospettato in giro, per nascondersi dietro
export const piu = (s, tranne) => { const c = {}; for (const i of altri(s)) { if (i === tranne || i === s.T) continue; const x = sospetto(s, i).find(q => q[0] !== 'tu' && q[0] !== tranne)?.[0]; if (x) c[x] = (c[x] || 0) + 1; } return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0]; };
// che cosa hai visto: un momento guardato da i in questa puntata, di preferenza uno che chi gioca non ha visto
export function chiediVisto(s, i) {
  const r = dado(s), M = []; for (const [pi, p] of s.prove.entries()) if (p.t === s.tappa && p.k !== 'buste') for (const m of p.M) for (const a of m.A) if (a.c !== 'tu' && a.c !== i && (a.oc.includes(i))) M.push({ pi, mi: m.i, c: a.c, e: a.e, vis: m.vis }); const G = M.filter(q => q.e), Q = G.filter(q => !q.vis), z = Q[0] || G[0] || M[0];
  if (!z) return detto(s, i, { k: 'visto', x: null }, r); let b = 0, c = z.c; if (!sincero(s, i, r)) { const p = s.prove[z.pi], A = (p.sq && !z.vis ? p.sq : p.sqTu || p.P).filter(q => q !== i && q !== 'tu' && q !== z.c && vivo(s, q)); if (A.length && z.e && r() < .7) { b = 1; c = pesca(r, A); } } s.fid[i] = min(1, s.fid[i] + .04); return detto(s, i, { k: 'visto', x: c, pi: z.pi, mi: z.mi, e: z.e, vis: z.vis, bugia: b }, r);
}
// chiedere conto di un errore visto. La talpa si giustifica con cose che le immagini smentiscono più spesso di chi ha solo sbagliato
export const FALSA = [.62, .5, .4], FALSO = i => ['memoria', 'sbadato', 'vanita'].includes(GENTE[i].dif) ? .24 : .13;
export function chiediConto(s, i, pi, mi) {
  const r = dado(s), p = s.prove[pi], a = p.M[mi].A.find(x => x.c === i), D = PROVE[p.k], T = i === s.T && (p.k === 'buste' ? a.x.pre : a.sb || a.e), f = r() < (T ? certezza(s) > TETTO[s.tappa] ? .1 : FALSA[s.lv] : FALSO(i)) ? 1 : 0; let t = D.scusa?.(a, f, p), v = t ? !f : null; if (p.k === 'buste' && !f && !a.x.pre) { t = null; v = null; }
  if (!t && p.k !== 'buste') { const pr = (p.sq ? p.sq.includes(i) ? p.sq : p.sqTu : p.P).filter(x => x !== 'tu' && x !== i), W = f ? pr.filter(x => !a.oc.includes(x)) : a.oc; if (W.length) { t = `W:${pesca(r, W)}`; v = !f; } } if (!t) { t = pesca(r, ['N0', 'N1', 'N2', 'N3']); v = null; }
  if (v !== null) { const l = i === s.T ? FALSA[s.lv] : FALSO(i); s.O[i] += v ? log((1 - FALSA[s.lv]) / (1 - FALSO(i))) : log(FALSA[s.lv] / FALSO(i)); } s.fid[i] = max(0, s.fid[i] - .08); s.scusati.push([i, pi, mi]); return detto(s, i, { k: 'conto', pi, mi, x: t, vero: v, bugia: v === false ? 1 : 0 }, r);
}
export function chiediPatto(s, i) { const r = dado(s), ok = s.patti.filter(x => vivo(s, x)).length < 2 && (i === s.T || r() < .25 + s.fid[i]); if (ok) { s.patti.push(i); s.fid[i] = min(1, s.fid[i] + .3); } else s.fid[i] += .05; return detto(s, i, { k: 'patto', ok: ok ? 1 : 0 }, r); }
export function semina(s, i, x) { const r = dado(s); let ok = 0; if (x === i) s.fid[i] = max(0, s.fid[i] - .3); else { ok = r() < .3 + s.fid[i] * .8 ? 1 : 0; s.L[i][x] += (ok ? 1.15 : .25); if (s.patti.includes(x)) s.fid[x] = max(0, s.fid[x] - .2); if (s.modo === 'talpa' && !ok) s.L[i].tu += .2; } s.dato = [...(s.dato || []), [i, x]]; return detto(s, i, { k: 'seme', x, ok }, r); }
// chi ha un patto, la sera, dice da sé quello che pensa
export const dagliAlleati = s => s.patti.filter(x => vivo(s, x)).map(i => { const r = dado(s), o = sospetto(s, i).filter(x => x[0] !== 'tu'), x = i === s.T ? piu(s, i) || o[0][0] : o[0][0]; return detto(s, i, { k: 'alleato', x, bugia: i === s.T ? 1 : 0 }, r); });

// ——— il questionario ———
const ETA = id => GENTE[id].eta < 35 ? 'Meno di 35 anni' : GENTE[id].eta <= 50 ? 'Da 35 a 50 anni' : 'Più di 50 anni';
const COMUNI = { turno: a => [`Nella prova ${a}, quando è toccato alla talpa?`, ['Fra i primi', 'Fra gli ultimi']], squadra: a => [`Nella prova ${a}, in quale squadra era la talpa?`, ['Nella tua squadra', 'Nell’altra squadra']] };
// valore vero di una domanda per una persona
export function valore(s, q, id) { if (q.tipo === 'chi') return id; if (q.tipo === 'fatto') return s.prove[q.pi].F[id]?.[q.d]; if (q.tipo === 'auto') return s.viaggi[q.t].auto[id]; if (q.tipo === 'posto') return s.viaggi[q.t].posti.lato[id]; const g = GENTE[id]; return id === 'tu' ? undefined : q.d === 'eta' ? ETA(id) : q.d === 'zona' ? g.zo : q.d === 'occ' ? (g.a.occ ? 'Sì' : 'No') : q.d === 'lav' ? (g.la === 'al chiuso' ? 'Al chiuso' : 'All’aperto') : undefined; }
export function questionario(s) {
  const r = dado(s), fin = s.tappa === 7, N = fin ? 15 : 10, V = altri(s), C = [];
  const agg = (q, peso) => { const U = s.T === 'tu' ? s.vivi : V, op = q.V.filter(v => U.some(x => valore(s, q, x) === v)); if (op.length < 2 || U.some(x => valore(s, q, x) === undefined)) return; C.push({ ...q, op, peso }); };
  s.prove.forEach((p, pi) => { if (!fin && p.t !== s.tappa) return; const D = PROVE[p.k]; for (const d of Object.keys(p.F[V[0]])) { const [t, W] = D.dim[d] ? [`Nella prova ${D.arg}, ${D.dim[d][0]}`, D.dim[d][1]] : COMUNI[d](D.arg); agg({ tipo: 'fatto', pi, d, t, V: W }, D.dim[d] ? 3 : 2); } });
  for (let t = fin ? 0 : s.tappa; t <= s.tappa; t++) { const q = t === s.tappa ? '' : ` nella tappa ${t + 1}`; agg({ tipo: 'auto', t, t2: 1, V: AUTO }, 2.5); C.at(-1)?.tipo === 'auto' && (C.at(-1).t_ = `In quale auto viaggiava la talpa${q || ' oggi'}?`); const n = C.length; agg({ tipo: 'posto', t, V: LATI }, 2.5); if (C.length > n) C.at(-1).t_ = `A cena${q}, dov’era seduta la talpa rispetto a te?`; }
  agg({ tipo: 'pers', d: 'eta', t_: 'Quanti anni ha la talpa?', V: ['Meno di 35 anni', 'Da 35 a 50 anni', 'Più di 50 anni'] }, 1); agg({ tipo: 'pers', d: 'zona', t_: 'Da che parte d’Italia viene la talpa?', V: ['Nord', 'Centro', 'Sud', 'Isole'] }, 1); agg({ tipo: 'pers', d: 'occ', t_: 'La talpa porta gli occhiali?', V: ['Sì', 'No'] }, 1); agg({ tipo: 'pers', d: 'lav', t_: 'La talpa lavora all’aperto o al chiuso?', V: ['All’aperto', 'Al chiuso'] }, 1);
  // se la puntata è povera di fatti si torna alle prove di prima
  const vecchie = []; if (!fin) s.prove.forEach((p, pi) => { if (p.t < s.tappa) { const D = PROVE[p.k]; for (const d of Object.keys(p.F[V[0]] || {})) if (D.dim[d]) vecchie.push({ tipo: 'fatto', pi, d, t_: `Tappa ${p.t + 1}, prova ${D.arg}: ${D.dim[d][0]}`, V: D.dim[d][1] }); } });
  let Q = C.map(q => [r() * q.peso, q]).sort((a, b) => b[0] - a[0]).map(x => x[1]).slice(0, N - 1); for (const q of mesc(r, vecchie)) { if (Q.length >= N - 1) break; const n = C.length; agg(q, 1); if (C.length > n) Q.push(C.at(-1)); }
  Q = Q.map(q => ({ tipo: q.tipo, pi: q.pi, d: q.d, t: q.tipo === 'auto' || q.tipo === 'posto' ? q.t : undefined, dom: q.t_ || q.t, op: q.op })); Q = [...Q.filter(q => q.tipo === 'pers'), ...Q.filter(q => q.tipo !== 'pers')]; Q.push({ tipo: 'chi', dom: 'Chi è la talpa?', op: mesc(r, V) }); s.Q = Q; return Q;
}
// gli altri rispondono: pesano ogni risposta per quanto credono a ciascuno, con la memoria che hanno
export function rispondeAltro(s, i) {
  const r = dado(s), B = quote(s.L[i], s.vivi, i), mem = [.55, .68, .86][s.lv] - (GENTE[i].dif === 'memoria' ? .1 : 0) + (GENTE[i].ab.includes('memoria') ? .05 : 0), top = Object.entries(B).sort((a, b) => b[1] - a[1])[0]?.[0], furbo = GENTE[i].ab.includes('conti') || GENTE[i].ab.includes('memoria');
  return s.Q.map(q => { if (q.tipo === 'chi') return top; if (r() > mem) return pesca(r, q.op); const c = {}; for (const [x, b] of Object.entries(B)) { const v = valore(s, q, x); if (v !== undefined) c[v] = (c[v] || 0) + (furbo ? b : x === top ? 1 : 0); } return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] ?? pesca(r, q.op); });
}
// R: risposte di chi gioca (null se è la talpa), tempo in secondi. → { punti, esce, ordine }
export const JOLLY = [4, 3, 2];
export function valuta(s, R, tempo = 60, jolly = 0) {
  const r = dado(s), P = {}, giusta = s.Q.map(q => valoreTalpa(s, q)); for (const i of altri(s)) { const A = i === s.T ? giusta : rispondeAltro(s, i); P[i] = { n: A.filter((a, k) => a === giusta[k]).length, sec: Math.round(GENTE[i].ra * (.8 + r() * .5) * s.Q.length / 10), chi: A.at(-1) }; }
  if (s.T !== 'tu') P.tu = { n: min(s.Q.length, R.filter((a, k) => a === giusta[k]).length + jolly), sec: Math.round(tempo), chi: R.at(-1) };
  const C = s.vivi.filter(x => x !== s.T && P[x]), O = [...C].sort((a, b) => P[a].n - P[b].n || P[b].sec - P[a].sec), L = O.filter(x => !s.esenti.includes(x)), fin = s.tappa === 7; const q = { t: s.tappa, P, giusta, R, Q: s.Q, esenti: s.esenti, esce: fin ? null : (L[0] || O[0]), vince: fin ? O.at(-1) : null }; s.quiz.push(q); const N = altri(s).filter(i => i !== s.T); s.nomi.push(N.length ? N.filter(i => P[i].chi === 'tu').length / N.length : 0); return q;
}
const valoreTalpa = (s, q) => s.T === 'tu' && q.tipo === 'chi' ? 'tu' : valore(s, q, s.T);
export function elimina(s) { const q = s.quiz.at(-1), id = q.esce; if (!id) return; s.usciti.push({ id, t: s.tappa, n: q.P[id].n, chi: q.P[id].chi }); s.vivi = s.vivi.filter(x => x !== id); // chi esce diceva un nome: tutti ne tengono conto
  if (q.P[id].chi !== id && vivo(s, q.P[id].chi) && q.P[id].n < s.Q.length * .5) { const x = q.P[id].chi; if (x !== 'tu') s.O[x] -= .5; for (const i of altri(s)) if (i !== x) s.L[i][x] -= .3 * ACU[s.lv]; } }
export function avanti(s) { s.tappa++; tappa(s); }

// ——— modalità talpa: il contratto ———
export const SOGLIA = [.72, .7, .68];
export const scoperto = s => s.modo === 'talpa' && s.nomi.length > 1 && s.nomi.slice(-2).every(x => x > .5);
// ——— il seguito in breve, quando chi gioca è fuori ———
export function seguito(s) { const o = []; while (s.tappa < 7) { avanti(s); for (let i = 0; i < PER[s.tappa]; i++) { const p = apriProva(s); let m; while ((m = prossimo(s))) { decidi(s, m); registra(s, m); } o.push({ t: s.tappa, k: p.k, presi: p.presi, persi: p.persi }); chiudiProva(s); } chiacchiere(s); questionario(s); const q = valuta(s, [], 0); if (q.esce) { o.push({ t: s.tappa, esce: q.esce, n: q.P[q.esce].n, chi: q.P[q.esce].chi }); elimina(s); } else o.push({ t: s.tappa, vince: q.vince }); } return o; }
// quando chi gioca è bendato, prima parla la guida
export function guidaPrima(s, m) { const [a, b] = m.A; if (a.x.dic !== undefined) return; b.x.dic = 0; const w = b.c; b.c = 'tu'; decidi(s, m); b.c = w; delete b.x.va; delete a.x.va; delete a.cade; delete b.cade; delete a.ee; a.pronta = 1; b.x.dic = a.x.dic; }
