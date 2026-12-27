// Regole del contrappunto a due voci, senza disegno né suono: si provano con node.
// Il tempo si conta in crome: una battuta = 8. Una voce scritta = battute { r: ritmo, n: note (midi o null), l: legata alla battuta dopo }.
// La stessa funzione passo() serve a chi controlla e a chi risolve: guarda solo ciò che c'è già, una nota alla volta.
const { abs, min, max, floor } = Math;
export const BAT = 8;
// ---- modi e tonalità: note della scala, note alterate che si possono usare, sensibile da alzare in cadenza
const B = [0, 2, 4, 5, 7, 9, 11];
export const MODI = {
  re: { nome: 'Dorico', fin: 2, d: B, x: [1, 10], sens: 1, segni: 0 }, mi: { nome: 'Frigio', fin: 4, d: B, x: [10], sens: 2, segni: 0 }, fa: { nome: 'Lidio', fin: 5, d: B, x: [10], sens: 4, segni: 0 }, sol: { nome: 'Misolidio', fin: 7, d: B, x: [6, 10], sens: 6, segni: 0 }, la: { nome: 'Eolio', fin: 9, d: B, x: [6, 8, 10], sens: 8, segni: 0 }, do: { nome: 'Ionio', fin: 0, d: B, x: [10], sens: 11, segni: 0 },
  DO: { nome: 'Do maggiore', fin: 0, d: B, x: [], sens: 11, segni: 0, nuovo: 1 }, SOL: { nome: 'Sol maggiore', fin: 7, d: [0, 2, 4, 6, 7, 9, 11], x: [], sens: 6, segni: 1, nuovo: 1 }, FA: { nome: 'Fa maggiore', fin: 5, d: [0, 2, 4, 5, 7, 9, 10], x: [], sens: 4, segni: -1, nuovo: 1 }, RE: { nome: 'Re maggiore', fin: 2, d: [1, 2, 4, 6, 7, 9, 11], x: [], sens: 1, segni: 2, nuovo: 1 },
  lam: { nome: 'La minore', fin: 9, d: B, x: [6, 8], sens: 8, segni: 0, nuovo: 1 }, rem: { nome: 'Re minore', fin: 2, d: [0, 2, 4, 5, 7, 9, 10], x: [1, 11], sens: 1, segni: -1, nuovo: 1 }, mim: { nome: 'Mi minore', fin: 4, d: [0, 2, 4, 6, 7, 9, 11], x: [1, 3], sens: 3, segni: 1, nuovo: 1 }, solm: { nome: 'Sol minore', fin: 7, d: [0, 2, 3, 5, 7, 9, 10], x: [4, 6], sens: 6, segni: -2, nuovo: 1 }
};
const NOMI = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], BASE = [0, 2, 4, 5, 7, 9, 11], GR = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [6, -1], [6, 0]];
export const lett = (m, modo) => { const p = (m % 12 + 12) % 12; return p === 3 && modo === 'solm' ? [2, -1] : GR[p]; };
export const grado = (m, modo) => { const [l, a] = lett(m, modo); return l + 7 * floor((m - a) / 12); };
export const nome = (m, modo) => { const [l, a] = lett(m, modo); return NOMI[l] + (a > 0 ? '♯' : a < 0 ? '♭' : ''); };
export const usabili = modo => new Set([...MODI[modo].d, ...MODI[modo].x]);
// nota della scala spostata di k gradi, senza alterazioni strane
export const sposta = (m, k, modo) => { const M = MODI[modo], S = [...M.d].sort((a, b) => a - b); const x = grado(m, modo) + k, o = floor(x / 7), l = (x % 7 + 7) % 7; const pc = S.find(q => lett(q, modo)[0] === l); return pc + 12 * o; };
// ---- intervalli. s = semitoni, g = gradi. Restituisce numero (1, 2, 3…), se è consonante, se è perfetta
export function interv(a, b, modo) { let lo = a, hi = b; if (grado(hi, modo) < grado(lo, modo) || grado(hi, modo) === grado(lo, modo) && hi < lo) [lo, hi] = [hi, lo]; const s = hi - lo, g = grado(hi, modo) - grado(lo, modo), k = g % 7, q = s - 12 * floor(g / 7); const perf = k === 0 && q === 0 || k === 4 && q === 7, imp = k === 2 && (q === 3 || q === 4) || k === 5 && (q === 8 || q === 9); return { n: g + 1, k: k + 1, s, q, perf, cons: perf || imp, imp }; }
const NUM = ['Unisono', 'Seconda', 'Terza', 'Quarta', 'Quinta', 'Sesta', 'Settima', 'Ottava', 'Nona', 'Decima', 'Undicesima', 'Dodicesima', 'Tredicesima', 'Quattordicesima', 'Quindicesima', 'Sedicesima', 'Diciassettesima'];
export const nomeInt = (v) => { const n = NUM[v.n - 1] || `Intervallo di ${v.n}`, g = v.k, M = { 2: [1, 2], 3: [3, 4], 6: [8, 9], 7: [10, 11] }[g]; if (M) return n + (v.q === M[0] ? ' minore' : v.q === M[1] ? ' maggiore' : v.q > M[1] ? ' aumentata' : ' diminuita'); const p = { 1: 0, 4: 5, 5: 7 }[g]; return n + (v.q === p ? g === 1 ? '' : ' giusta' : v.q > p ? ' aumentata' : ' diminuita'); };
// ---- ritmi di una battuta (durate in crome; negativo = pausa)
export const RITMI = { s: [8], mm: [4, 4], '-m': [-4, 4], qqqq: [2, 2, 2, 2], '-qqq': [-2, 2, 2, 2], mqq: [4, 2, 2], qqm: [2, 2, 4], pq: [6, 2], qccm: [2, 1, 1, 4], mqcc: [4, 2, 1, 1], qccqq: [2, 1, 1, 2, 2], qqqcc: [2, 2, 2, 1, 1] };
export const battuta = (r, n) => ({ r, n: n || RITMI[r].filter(d => d > 0).map(() => null), l: 0 });
export const vuota = (sp, n, r5) => Array.from({ length: n }, (_, i) => { const u = i === n - 1; if (sp === 1 || u) return battuta('s'); if (sp === 2) return battuta(i ? 'mm' : '-m'); if (sp === 3) return battuta('qqqq'); if (sp === 4) return { ...battuta(i ? 'mm' : '-m'), l: i < n - 2 ? 1 : 0 }; const q = r5?.[i] || [i ? 'mm' : '-m', 0]; return { ...battuta(q[0]), l: q[1] }; });
// tutti i posti della voce: [battuta, indice nella battuta, inizio, durata]
export const posti = V => V.flatMap((b, i) => { let t = i * BAT, j = 0; const o = []; for (const d of RITMI[b.r]) { if (d > 0) o.push([i, j++, t, d]); t += abs(d); } return o; });
// il posto è la coda di una legatura (non si scrive: ripete la nota di prima)?
export const coda = (V, i, j) => j === 0 && i > 0 && !!V[i - 1].l && RITMI[V[i].r][0] > 0;
export const pulisci = V => { V.forEach((b, i) => { if (coda(V, i, 0)) b.n[0] = V[i - 1].n.at(-1); if (i === V.length - 1) b.l = 0; }); return V; };
// eventi suonati: le note legate sono una sola
export function eventi(V) { const E = []; let buchi = 0; for (const [i, j, t, d] of posti(V)) { const p = V[i].n[j]; if (p === null || p === undefined) { buchi++; E.push(null); continue; } const u = E.at(-1); if (coda(V, i, j) && u) { u.d += d; u.pos.push([i, j]); continue; } E.push({ t, d, p, pos: [[i, j]] }); } return { E: E.filter(Boolean), buchi, rotti: E.includes(null) }; }
// da eventi [nota, durata, legata] (come stanno nelle fonti) a battute
export function inBattute(ev) { const V = []; let t = 0, cur = [], n = [], l = 0; const chiudi = () => { const k = cur.join(), r = Object.keys(RITMI).find(q => RITMI[q].join() === k); if (!r) throw new Error('ritmo ' + k); V.push({ r, n, l }); cur = []; n = []; l = 0; }; for (const [p, d, lg] of ev) { cur.push(p ? d : -d); if (p) n.push(p); l = lg ? 1 : 0; t += d; if (t % BAT === 0) chiudi(); } return V; }

// ---- peso: E = errore vero, C = consiglio di gusto. I testi stanno in testi.js
export const PESI = {
  parallele: ['E', 14], nascoste: ['E', 9], contrarie: ['E', 8], battere: ['E', 12], saltodiss: ['E', 12], risolve: ['E', 12], prepara: ['E', 10], salto: ['E', 9], cromatico: ['E', 8], inizio: ['E', 8], fine: ['E', 10], cadenza: ['E', 9], sensibile: ['E', 9], unisono: ['E', 7], ripetuta: ['E', 7], crome: ['E', 8], fuori: ['E', 8],
  incrocio: ['C', 6], vicine: ['C', 4], ottavaquinta: ['C', 3], lontane: ['C', 4], tipososp: ['C', 3], volta2: ['C', 3], uguali: ['C', 4], insieme: ['C', 4], tritono: ['C', 5], settima: ['C', 4], stessosenso: ['C', 4], compenso: ['C', 3], sestagiu: ['C', 5], climax: ['C', 4], ambito: ['C', 4], slegata: ['C', 2], giostra: ['C', 3], ferma: ['C', 3], contrario: ['C', 4], ritmo: ['C', 3], povera: ['C', 8], alterata: ['C', 3], perfette: ['C', 3]
};
export const grave = id => PESI[id][0] === 'E';
const segno = x => x > 0 ? 1 : x < 0 ? -1 : 0;
// X = { cf: note, modo, sopra: la voce scritta sta sopra, sp: specie, n: battute }
export const contesto = (cf, modo, sopra, sp) => ({ cf, modo, sopra, sp, n: cf.length, u: usabili(modo), I: new Map() });
const iv = (X, p, k) => { const h = p * 64 + X.cf[k]; let v = X.I.get(h); if (!v) X.I.set(h, v = interv(X.cf[k], p, X.modo)); return v; };
const gr = (X, p) => grado(p, X.modo), passetto = (X, a, b) => abs(gr(X, a) - gr(X, b)) === 1 && abs(a - b) < 3;
// controlla tutto ciò che si può decidere arrivati all'evento i. Aggiunge a out: [regola, eventi, battute]
export function passo(X, E, i, out) {
  const e = E[i], sp = X.sp, k = floor(e.t / BAT), v = iv(X, e.p, k), p = E[i - 1], pp = E[i - 2], modo = X.modo, ult = k === X.n - 1, forte = e.t % BAT === 0, fineE = e.t + e.d, legata = floor((fineE - 1) / BAT) > k;
  const di = (id, ev, bb) => out.push([id, ev, bb]);
  if (!X.u.has(e.p % 12)) di('fuori', [i], [k]);
  // --- verticale
  if (!i) { if (forte) { if (!(v.perf && (X.sopra || v.k === 1))) di('inizio', [0], [0]); } else if (!v.cons) di('inizio', [0], [0]); }
  else if (forte && !v.cons) di('battere', [i], [k]);
  if (ult && v.k !== 1) di('fine', [i], [k]);
  if (v.s === 0 && i && !ult && forte) di('unisono', [i], [k]); else if (v.s === 0 && i && !ult && sp === 1) di('unisono', [i], [k]);
  if (X.sopra ? e.p < X.cf[k] : e.p > X.cf[k]) di('incrocio', [i], [k]); else if (v.n > 12 || v.n > 10 && forte) di('lontane', [i], [k]);
  // --- la nota legata che passa la stanghetta
  let sosp = 0; if (legata) { const w = iv(X, e.p, k + 1); if (!v.cons) di('prepara', [i], [k]); if (!w.cons) sosp = 1; if (w.s === 0 && k + 1 < X.n - 1) di('unisono', [i], [k + 1]); if (k + 1 === X.n - 1) di('cadenza', [i], [k, k + 1]); }
  e.sosp = sosp; e.diss = !v.cons && !forte;
  // --- la dissonanza di prima: come ne esce?
  if (p && p.sosp) { const kk = floor((p.t + p.d - 1) / BAT), giu = passetto(X, p.p, e.p) && e.p < p.p && e.t < (kk + 1) * BAT; if (!giu) { if (sp === 5 && e.t % BAT === 2 && iv(X, e.p, kk).cons && kk === k) e.attesa = p.p; else di('risolve', [i - 1, i], [kk]); } else tipo(X, p, e, kk, i, di); }
  if (p && p.attesa) { const ok = e.t % BAT === 4 && passetto(X, p.attesa, e.p) && e.p < p.attesa; if (!ok) di('risolve', [i - 2, i - 1, i], [k]); else tipo(X, E[i - 2], e, k, i, di); }
  if (p && p.diss) {
    const a = pp && passetto(X, pp.p, p.p), b = passetto(X, p.p, e.p), d1 = pp ? segno(p.p - pp.p) : 0, d2 = segno(e.p - p.p), bk = floor(p.t / BAT);
    if (a && b && d1 === d2) { /* di passaggio */ if (p.d > 4) di('saltodiss', [i - 2, i - 1, i], [bk]); }
    else if (a && b && e.p === pp.p) { if (sp === 2) di('volta2', [i - 2, i - 1, i], [bk]); }
    else if (a && b) di('saltodiss', [i - 2, i - 1, i], [bk]);
    else if (sp !== 1 && sp !== 2 && a && !b && abs(gr(X, p.p) - gr(X, e.p)) === 2 && d1 === d2 && (p.d < 4)) p.camb = d1; // cambiata: si aspetta la nota dopo
    else if (sp >= 3 && a && !b && d2 === -d1 && abs(gr(X, p.p) - gr(X, e.p)) === 2 && passetto(X, pp.p, e.p)) p.dopv = pp.p; // doppia volta
    else if (sp >= 3 && b && pp && E[i - 3] && E[i - 3].p === e.p && passetto(X, e.p, pp.p) && segno(pp.p - e.p) === -segno(p.p - e.p)) { /* doppia volta con la prima ausiliare consonante */ }
    else if (p.dopvD !== undefined && b && e.p === p.dopvD) { /* fine della doppia volta */ }
    else di('saltodiss', [i - 2, i - 1, i].filter(x => x >= 0), [bk]);
  }
  if (pp && pp.camb) { const c = iv(X, p.p, floor(p.t / BAT)); if (!(c.cons && passetto(X, p.p, e.p) && segno(e.p - p.p) === -pp.camb)) di('saltodiss', [i - 2, i - 1, i], [floor(pp.t / BAT)]); else E[i].dopoC = 1; }
  if (pp && pp.dopv !== undefined && e.p !== pp.dopv) di('saltodiss', [i - 2, i - 1, i], [floor(pp.t / BAT)]);
  if (p && p.dopv !== undefined) e.dopvD = p.dopv;
  // --- due voci che si muovono insieme (solo quando attraversano la stanghetta tutte e due)
  if (p && forte && k) {
    const a = iv(X, p.p, k - 1), dc = X.cf[k] - X.cf[k - 1], dv = e.p - p.p, stesso = segno(dc) * segno(dv) > 0;
    if (dc && dv) {
      if (a.perf && v.perf && a.k === v.k) di(stesso ? 'parallele' : 'contrarie', [i - 1, i], [k - 1, k]);
      else if (v.perf && stesso) di('nascoste', [i - 1, i], [k - 1, k]);
      else if (stesso && abs(dc) > 4 && abs(dv) > 4) di('insieme', [i - 1, i], [k - 1, k]); else if (stesso && sp === 1 && abs(dc) > 2 && abs(dv) > 2 && abs(dc) + abs(dv) > 8) di('insieme', [i - 1, i], [k - 1, k]);
    }
    // stessa quinta o ottava su due battere di fila
    if (sp === 2 || sp === 3) { let j = i - 1; while (j > 0 && E[j].t > (k - 1) * BAT) j--; const q = E[j]; if (q.t <= (k - 1) * BAT) { const z = iv(X, q.p, k - 1); if (z.perf && v.perf && z.k === v.k && dc) di('vicine', [j, i], [k - 1, k]); } if (sp === 3) for (let y = i - 2; y >= i - 2 && y >= 0; y--) { const z = iv(X, E[y].p, k - 1); if (E[y].t >= (k - 1) * BAT + 4 && z.perf && v.perf && z.k === v.k && dc && E[y].p !== e.p) di('ottavaquinta', [y, i], [k - 1, k]); } }
  }
  if (sp === 4 && p && k && !forte && !ult && k < X.n - 1) { const q = E[i - 1], kp = k - 1, a = q && floor(q.t / BAT) === kp && iv(X, q.p, kp); if (a && a.perf && v.perf && a.k === v.k && q.p !== e.p) di('vicine', [i - 1, i], [kp, k]); }
  // --- la melodia
  if (p) {
    const s = e.p - p.p, g = gr(X, e.p) - gr(X, p.p), as = abs(s), ag = abs(g), buono = ag === 0 ? as === 0 : ag === 1 ? as < 3 : ag === 2 ? as === 3 || as === 4 : ag === 3 ? as === 5 : ag === 4 ? as === 7 : ag === 5 ? s === 8 : ag === 7 ? as === 12 : false;
    if (ag === 0 && as) di('cromatico', [i - 1, i], [floor(p.t / BAT), k]); else if (ag === 5 && s === -8) di('sestagiu', [i - 1, i], [floor(p.t / BAT), k]); else if (!buono) di('salto', [i - 1, i], [floor(p.t / BAT), k]);
    if (!s) { if (sp === 1) { if (pp && pp.p === e.p && E[i - 3]?.p === e.p) di('ripetuta', [i - 3, i - 2, i - 1, i], [k - 3, k]); else di('ferma', [i - 1, i], [k - 1, k]); } else di((sp === 5 || sp === 4) && (p.d >= 4 || e.t % BAT === 4 && e.d >= 4 && p.t % BAT === 2) ? 'ferma' : 'ripetuta', [i - 1, i], [floor(p.t / BAT), k]); }
    if (pp) {
      const s0 = p.p - pp.p, g0 = gr(X, p.p) - gr(X, pp.p), salta = abs(g) > 1, saltava = abs(g0) > 1, vv = segno(s) === segno(s0) && s && s0;
      if (salta && saltava && vv) { const tot = abs(s + s0), tg = abs(g + g0) % 7; if (tot > 12 || [1, 3, 6].includes(tg) || E[i - 3] && abs(gr(X, pp.p) - gr(X, E[i - 3].p)) > 1 && segno(pp.p - E[i - 3].p) === segno(s)) di('stessosenso', [i - 2, i - 1, i], [floor(pp.t / BAT), k]); }
      if (abs(g0) >= 4 && s && segno(s) === segno(s0) && abs(g0) !== 7 || abs(g0) === 5 && s0 > 0 && !(s < 0)) di('compenso', [i - 2, i - 1, i], [floor(pp.t / BAT), k]);
      // tritono o settima fra i due estremi di un movimento che va in un verso solo
      if (s && s0 && !vv) { let j = i - 2; while (j > 0 && segno(E[j].p - E[j - 1].p) === segno(s0)) j--; estremi(X, E, j, i - 1, i, di); }
      // giostra: le stesse due note che si rincorrono, o la stessa figura due volte
      if (sp <= 2 && E[i - 3] && e.p === pp.p && p.p === E[i - 3].p && s && !(ult)) di('giostra', [i - 3, i - 2, i - 1, i], [floor(E[i - 3].t / BAT), k]);
      if (sp >= 3 && forte && i > 7) { if (E[i - 4].t === e.t - 8 && E[i - 8].t === e.t - 16 && [0, 1, 2, 3].every(q => E[i - 4 + q].p === E[i - 8 + q].p)) di('giostra', [i - 8, i - 7, i - 6, i - 5, i - 4, i - 3, i - 2, i - 1], [k - 2, k - 1]); }
    }
  }
  if (X.x === undefined) X.x = new Set(X.modo === 're' || X.modo === 'sol' || X.modo === 'la' || X.modo === 'lam' || X.modo === 'rem' || X.modo === 'mim' || X.modo === 'solm' ? [MODI[modo].sens] : []); if (X.x.has(e.p % 12) && k < X.n - 3) di('alterata', [i], [k]);
  // --- quarta e quinta specie: legature e crome
  if (sp === 4 && !legata && k < X.n - 2 && !forte) di('slegata', [i], [k]);
  if (e.d === 1) { const o = e.t % BAT; if (o === 2 || o === 6) { /* al posto giusto */ } else if (o !== 3 && o !== 7) di('crome', [i], [k]); }
  if (p && p.d === 1 && !passetto(X, p.p, e.p)) di('crome', [i - 1, i], [k]);
}
// che sospensione è: sopra 7–6, 4–3 (9–8 da usare poco); sotto 2–3 (4–5 da usare poco)
function tipo(X, p, e, kk, i, di) { const a = iv(X, p.p, kk), b = iv(X, e.p, kk); e.tipoS = `${a.k === 2 && X.sopra ? 9 : a.k}–${a.k === 2 && X.sopra ? 8 : b.k}`; if (!b.cons) di('risolve', [i - 1, i], [kk]); else if (b.perf) di('tipososp', [i - 1, i], [kk]); }
function estremi(X, E, a, b, i, di) { if (b - a < 1) return; const g = abs(gr(X, E[b].p) - gr(X, E[a].p)), s = abs(E[b].p - E[a].p), kk = [floor(E[a].t / BAT), floor(E[b].t / BAT)]; if (b - a < 2) return; if (s === 6) { // la quinta diminuita che poi rientra è buona
  const rientra = g === 4 && passetto(X, E[b].p, E[i].p); if (!rientra) di('tritono', Array.from({ length: b - a + 1 }, (_, q) => a + q), kk); } else if (g === 6 && E.slice(a + 1, b + 1).some((e, q) => abs(gr(X, e.p) - gr(X, E[a + q].p)) > 1)) di('settima', Array.from({ length: b - a + 1 }, (_, q) => a + q), kk); }

// ciò che si giudica solo alla fine
export function chiusa(X, E, out) {
  const di = (id, ev, bb) => out.push([id, ev, bb]), n = X.n, u = E.length - 1, z = E[u], q = E[u - 1], M = MODI[X.modo]; if (!q) return;
  const penu = X.cf[n - 2], cf2 = X.cf[n - 1]; if (z.p % 12 !== M.fin) di('fine', [u], [n - 1]);
  if (cf2 % 12 === M.fin && z.p % 12 === M.fin) { const ds = penu - cf2; const serve = ds > 0 ? M.sens : (M.fin === 4 ? 5 : M.d.find(x => lett(x, X.modo)[0] === (lett(M.fin, X.modo)[0] + 1) % 7)); const nat = lett(q.p, X.modo)[0] === lett(serve, X.modo)[0]; if (!passetto(X, q.p, z.p) || !nat && abs(gr(X, q.p) - gr(X, z.p)) !== 1) di('cadenza', [u - 1, u], [n - 2, n - 1]); else if (nat && q.p % 12 !== serve) di('sensibile', [u - 1, u], [n - 2, n - 1]); else if (!nat || segno(q.p - z.p) === segno(ds)) di('cadenza', [u - 1, u], [n - 2, n - 1]); }
  if (n < 6) return;
  const P = E.map(e => e.p), hi = max(...P), lo = min(...P), alti = P.slice(1, -1).filter(x => x === hi).length;
  if (alti > (X.sp < 3 ? 1 : 2)) di('climax', E.map((e, i) => e.p === hi ? i : -1).filter(i => i >= 0), [0, n - 1]);
  if (hi - lo > 19 || X.sp === 1 && hi - lo > 16) di('ambito', [P.indexOf(hi), P.indexOf(lo)], [0, n - 1]);
  // battere uno per uno
  const V = []; for (let k = 0, j = 0; k < n; k++) { while (j + 1 < E.length && E[j + 1].t <= k * BAT) j++; V.push(E[j].t <= k * BAT && E[j].t + E[j].d > k * BAT ? [iv(X, E[j].p, k), j] : null); }
  if (X.sp < 4) { let c = 1; for (let k = 1; k < n; k++) { const a = V[k - 1], b = V[k]; if (a && b && a[0].k === b[0].k && b[0].imp && X.cf[k] !== X.cf[k - 1]) { if (++c === (X.sp === 1 ? 4 : 5)) di('uguali', V.slice(k - c + 1, k + 1).map(x => x[1]), [k - c + 1, k]); } else c = 1; } }
  const perf = V.slice(1, -1).filter(x => x && x[0].perf).length; if (X.sp < 4 && n > 7 && perf > (n - 2) * .5) di('perfette', V.map((x, k) => k && k < n - 1 && x && x[0].perf ? x[1] : -1).filter(x => x >= 0), [0, n - 1]);
  // moto contrario
  if (X.sp < 4) { let c = 0, s = 0; for (let k = 1; k < n; k++) { if (!V[k] || !V[k - 1]) continue; const e = E[V[k][1]], p = E[V[k][1] - 1]; if (!p) continue; const x = segno(X.cf[k] - X.cf[k - 1]) * segno(e.p - p.p); if (x > 0) s++; else c++; } if (s > c * 1.5) di('contrario', [], [0, n - 1]); }
  if (X.sp === 5) ritmi(X, E, di);
}
function ritmi(X, E, di) { const R = Array.from({ length: X.n }, () => []); for (const e of E) { const k = floor(e.t / BAT); R[k].push(e.t % BAT + ':' + min(e.d, BAT - e.t % BAT)); if (e.t + e.d > (k + 1) * BAT) R[k + 1]?.push('0:' + (e.t + e.d - (k + 1) * BAT)); } const S = R.map(r => r.join()); if (X.n > 5 && new Set(S.slice(1, -1)).size < 3) di('povera', [], [0, X.n - 1]); for (let k = 2; k < X.n - 1; k++) if (S[k] === S[k - 1] && S[k] === S[k - 2] && (k < 3 || S[k] !== S[k - 3])) di('ritmo', E.map((e, i) => floor(e.t / BAT) >= k - 2 && floor(e.t / BAT) <= k ? i : -1).filter(i => i >= 0), [k - 2, k]); }

// analisi intera di una voce scritta. problemi: [{ id, grave, peso, ev (indici), bat [da, a], t0, t1 }]
export function analizza(cf, V, modo, sopra, sp) {
  const { E, buchi, rotti } = eventi(V), X = contesto(cf, modo, sopra, sp), o = [];
  if (!rotti) { for (let i = 0; i < E.length; i++) passo(X, E, i, o); chiusa(X, E, o); }
  else { // voce con dei buchi: si giudicano i pezzi interi, senza le regole d'insieme
    let j = 0; while (j < E.length) { let q = j; while (q + 1 < E.length && E[q + 1].t === E[q].t + E[q].d) q++; const F = E.slice(j, q + 1), oo = []; for (let i = 0; i < F.length; i++) passo(X, F, i, oo); for (const [id, ev, bb] of oo) if (id !== 'inizio' || j === 0 && E[0].t < 5) o.push([id, ev.map(x => x + j), bb]); j = q + 1; } }
  const visti = new Set(), P = []; for (const [id, ev, bb] of o) { const h = id + ev.join(); if (visti.has(h)) continue; visti.add(h); P.push({ id, grave: grave(id), peso: PESI[id][1], ev, bat: [min(...bb), max(...bb)], pos: ev.flatMap(i => E[i]?.pos || []) }); }
  P.sort((a, b) => b.grave - a.grave || a.bat[0] - b.bat[0]);
  return { P, E, buchi, errori: P.filter(p => p.grave).length, consigli: P.filter(p => !p.grave).length, voto: voto(X, E, P, buchi) };
}
// voto musicale 0–100: gli errori pesano molto, i consigli poco, e conta anche quanto la linea canta
export function voto(X, E, P, buchi = 0) { let v = 100 - buchi * 6; for (const p of P) v -= p.peso * (p.grave ? 1 : .75); if (!buchi) v -= canto(X, E); return max(0, min(100, Math.round(v))); }
// quanto poco canta (0 = benissimo): gradi congiunti, moto contrario, punto più alto a due terzi, varietà
export function canto(X, E) {
  const n = E.length; if (n < 4) return 0; let c = 0, salti = 0, mc = 0, mm = 0, dis = 0, leg = 0; for (let i = 1; i < n; i++) { const g = abs(gr(X, E[i].p) - gr(X, E[i - 1].p)); if (g > 1) salti += g > 3 ? 1.6 : 1; if (E[i].t % BAT === 0) { const k = E[i].t / BAT, x = segno(X.cf[k] - X.cf[k - 1]) * segno(E[i].p - E[i - 1].p); mm++; if (x < 0) mc++; else if (!x) mc += .5; } if (E[i].t % BAT + E[i].d > BAT) leg++; if (E[i].sosp) dis++; }
  const ideale = [0, .3, .3, .2, .22, .2][X.sp], fr = salti / (n - 1); c += abs(fr - ideale) * (fr > ideale ? 22 : 10); if (mm) c += max(0, .6 - mc / mm) * 12;
  const P = E.map(e => e.p), hi = max(...P), at = P.indexOf(hi) / (n - 1); c += max(0, abs(at - .6) - .25) * 8; c += max(0, 5 - new Set(P).size) * 1.5; const amb = hi - min(...P); c += max(0, 7 - amb) * .8 + max(0, amb - 14) * .8;
  if (X.sp === 4) c += max(0, .5 - dis / max(1, X.n - 2)) * 10; if (X.sp === 5) c += max(0, 2 - dis) * 1.5; return c;
}
