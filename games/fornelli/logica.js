// Regole di Fornelli, senza disegno: versioni di un piatto, cotture, dosi a occhio, attività, campagne. Si prova da node (prova.mjs).
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const ASSI = {
  corpo: { n: 'Corpo', su: 'Più denso e pieno', giu: 'Più sciolto e leggero in bocca' },
  sapore: { n: 'Sapore', su: 'Più sapido e intenso', giu: 'Più delicato' },
  grasso: { n: 'Grasso', su: 'Più grasso', giu: 'Meno grasso' },
  acido: { n: 'Acido', su: 'Più acido o amaro', giu: 'Più dolce e tondo' },
  croc: { n: 'Croccante', su: 'Più croccante', giu: 'Più morbido' },
  rischio: { n: 'Difficoltà', su: 'Più facile da sbagliare', giu: 'Più sicuro da fare' },
};
const vuoti = { corpo: 0, sapore: 0, grasso: 0, acido: 0, croc: 0, rischio: 0 };
export const numero = q => { const v = Math.round(q * 100) / 100, i = Math.floor(v), f = Math.round((v - i) * 100) / 100, F = { .25: '¼', .5: '½', .75: '¾', .33: '⅓', .67: '⅔' }[f]; return v < 10 && F ? (i ? i + ' e ' : '') + F : v >= 100 ? String(Math.round(v / 5) * 5) : v >= 20 ? String(Math.round(v)) : String(Math.round(v * 10) / 10).replace('.', ','); };
const PAROLE = { cucchiai: ['cucchiaio', 'cucchiai'], cucchiaini: ['cucchiaino', 'cucchiaini'], bicchieri: ['bicchiere', 'bicchieri'], tazze: ['tazza', 'tazze'] };
export const dose = (q, u) => q === null || u === 'qb' ? 'quanto basta' : u === 'g' || u === 'ml' ? `${numero(q)} ${u}` : u === 'pz' ? numero(q) : `${numero(q)} ${PAROLE[u]?.[q > 1 ? 1 : 0] || u}`;
// ——— versioni ———
export const base = p => Object.fromEntries((p.bivi || []).map(b => [b.id, b.s.find(x => x.base).id]));
export const pieno = (p, v = {}) => ({ ...base(p), ...v });
export const scelta = (p, v, b) => { const B = p.bivi.find(x => x.id === b); return B.s.find(x => x.id === v[b]) || B.s.find(x => x.base); };
export const scelte = (p, v) => (p.bivi || []).map(b => scelta(p, pieno(p, v), b.id));
export function assi(p, v) { const A = { ...vuoti, ...p.assi }; for (const s of scelte(p, v)) for (const k in s.eff || {}) A[k] += s.eff[k]; for (const k in A) A[k] = clamp(A[k], 0, 6); return A; }
export function vede(p, v, piu) { let S = { ...p.vede, pezzi: { ...p.vede.pezzi } }; for (const s of [...scelte(p, v), { vede: piu }]) if (s.vede) S = { ...S, ...s.vede, pezzi: { ...(s.vede.pezzi || S.pezzi) } }; return S; }
// ingredienti di una versione, per le porzioni chieste
export function ingredienti(p, v, porz = p.porz) {
  const k = porz / p.porz, L = p.ing.map(x => ({ ...x })), mette = (id, q, s) => { let x = L.find(y => y.id === id); if (q === null) { if (x) L.splice(L.indexOf(x), 1); return; } if (!x) { x = { id, ...(p.altri?.[id] || { n: id, u: 'g' }) }; L.push(x); } x.q = q; x.cambia = 1; if (s.stima) x.stima = 1; };
  for (const s of scelte(p, v)) for (const id in s.cambia || {}) mette(id, s.cambia[id], s);
  return L.map(x => ({ ...x, q: x.q === null || x.per ? x.q : x.q * k }));
}
export function passi(p, v) { const S = scelte(p, v), F = {}; (p.bivi || []).forEach((b, i) => { if (S[i].fai) (F[b.p] ??= []).push([S[i].fai, b.d, S[i].n]); }); return p.passi.map(x => ({ ...x, nuovi: F[x.id] || null })); }
export const effetti = (p, a, b) => { const A = assi(p, a), B = assi(p, b); return Object.keys(ASSI).map(k => [k, B[k] - A[k]]).filter(x => x[1]); };
// ——— cottura: due cose avanzano insieme, fuori (colore) e dentro (cottura); il fuoco sbagliato le separa ———
export const PRONTO = [.85, 1.24];
export const nuovaCottura = (c, guida) => ({ f: c.f === null || guida >= 3 ? c.f : -1, fu: 0, de: 0, at: 0, mosse: 0, min: 0, n: 0, sente: guida >= 3 });
export function scalda(c, x, quanto, r) {
  const mez = (c.min[0] + c.min[1]) / 2, passo = quanto * (.17 + r() * .06); x.n++; let d = 0, kd = 1, kf = 1;
  if (c.f !== null) { d = x.f - c.f; if (x.f === 0 && c.f > 0) kd = kf = .04; else if (d < 0) { kd = .6 ** -d; kf = .4 ** -d; } else if (d > 0) { kd = 1 + .3 * d; kf = c.f === 0 ? 1 + 1.7 * d : 1 + .8 * d; } }
  x.de += passo * kd; x.fu += passo * kf; x.min += quanto * .2 * mez;
  if (c.gira) { x.at += quanto * (c.gira === 2 ? .3 : .17) * (1 + Math.max(0, d) * .5) * (x.f === 0 && c.f ? 0 : 1); if (x.at > 1) x.fu += quanto * .1; }
  return x;
}
export function mescola(c, x) { x.n++; if (c.gira) x.at = 0; else { x.mosse++; x.fu = Math.max(0, x.fu - .12); } return x; }
const sta = v => v < PRONTO[0] ? Math.max(0, 1 - (PRONTO[0] - v) * 2.6) : v <= PRONTO[1] ? 1 : Math.max(0, 1 - (v - PRONTO[1]) * 2.4);
export function giudica(c, x) {
  const a = sta(x.fu), b = sta(x.de), male = x.at > 1 ? .3 : 0; let k = 'ok'; const crudo = v => v < PRONTO[0], troppo = v => v > PRONTO[1];
  if (c.f === null || c.f === 0) k = crudo(x.de) ? 'presto' : troppo(c.f === 0 ? x.fu : x.de) ? 'tardi' : 'ok'; else if (crudo(x.de) && !crudo(x.fu)) k = 'crudo'; else if (crudo(x.fu) && !crudo(x.de)) k = 'pallido'; else if (crudo(x.de)) k = 'presto'; else if (troppo(x.fu) || troppo(x.de)) k = 'tardi'; else if (x.at > 1) k = 'attacca'; else if (!c.gira && x.mosse > 1) k = 'mosso';
  return { v: clamp((c.f === null ? b : Math.min(a, b)) - male - (c.gira ? 0 : x.mosse * .12), 0, 1), k };
}
// la mossa giusta: serve al giocatore automatico e ai suggerimenti
export function mossaCottura(c, x) { if (c.f !== null && x.f !== c.f) return ['fuoco', c.f]; if (c.gira && x.at > .6) return ['mescola']; const m = Math.min(x.fu, x.de); return m < .8 ? ['ancora', 1] : m < .9 ? ['ancora', .35] : ['pronto']; }
export const senti = (c, x) => { const d = c.f === null ? x.de : Math.min(x.fu, x.de), t = Math.max(c.f === null ? 0 : x.fu, x.de); return t > PRONTO[1] ? 'su' : d < PRONTO[0] ? 'no' : 'ok'; };
// ——— dosi a occhio ———
// grammi per millilitro. Fonte: tabella dei pesi di King Arthur Baking (kingarthurbaking.com/learn/ingredient-weight-chart); acqua e vino contati come acqua
export const PESO = { farina: .5, fecola: .64, burro: .96, olio: .84, parmigiano: .42, pecorino: .42, zucchero: .84, latte: .96, acqua: .96, vino: .96, passata: .98, concentrato: .98, cipolla: .6, carota: .6, sedano: .6, sale: 1.22, cacao: .36, mandorle: .41, riso: .84 };
export const MISURE = { cucchiaio: 15, cucchiaino: 5, tazza: 240 };
export const ml = (fig, q) => PESO[fig] ? q / PESO[fig] : null;
export function aOcchio(fig, q) { const m = ml(fig, q); if (fig === 'pasta') return `un mazzetto largo circa ${numero(mazzo(q))} cm`; if (!m) return ''; const f = (n, a, b) => { const t = Math.max(.5, Math.round(n * 2) / 2); return `circa ${numero(t)} ${t > 1 ? b : a}`; }; return m >= 170 ? f(m / 240, 'tazza da 240 ml', 'tazze da 240 ml') : m >= 12 ? f(m / 15, 'cucchiaio', 'cucchiai') : f(m / 5, 'cucchiaino', 'cucchiaini'); }
// diametro in cm del mazzetto di spaghetti: conto geometrico (lunghi 25 cm, 1,4 g al cm³, vuoti fra i fili 15%)
export const mazzo = q => Math.round(2 * Math.sqrt(q / (1.4 * 25 * .85) / Math.PI) * 10) / 10;
export const VERSA = { tanto: .25, poco: .08, filo: .025, togli: -.05 };
export function versa(x, k, r) { x.g = Math.max(0, x.g + x.q * VERSA[k] * (.75 + r() * .5)); x.n++; return x; }
export const mossaVersa = x => { const m = 1 - x.g / x.q; return m > .3 ? ['versa', 'tanto'] : m > .09 ? ['versa', 'poco'] : m > .02 ? ['versa', 'filo'] : m < -.06 ? ['versa', 'togli'] : ['pesa']; };
export function votoDose(x) { const e = Math.abs(x.g / x.q - 1); return clamp(1 - Math.max(0, e - x.toll) / (x.toll * 1.4), 0, 1); }
// ——— attività ———
const mischia = (r, giusto, altri, n) => { const L = r.shuffle([giusto, ...r.shuffle(altri).slice(0, n - 1)]); return { opz: L, ok: L.indexOf(giusto) }; };
export const ATT = {
  // cambia una sola scelta: che cosa succede?
  prevedi(p, r, q = {}) {
    const C = []; for (const b of p.bivi) for (const s of b.s) if (!s.base && Object.keys(s.eff || {}).length) C.push([b, s]); const non = C.filter(([b, s]) => !(q.visti || []).includes(p.id + '/' + b.id + '/' + s.id)), [b, s] = r.pick(non.length ? non : C);
    const E = Object.entries(s.eff).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])), [k, d] = E[0], F = (k, d) => d > 0 ? ASSI[k].su : ASSI[k].giu, si = F(k, d), gia = E.map(x => x[0]);
    const no = [...gia.map(k => F(k, -s.eff[k])), ...r.shuffle(Object.keys(ASSI).filter(k => !gia.includes(k)).flatMap(k => [F(k, 1), F(k, -1)]))]; const L = [no[0]]; for (const t of no.slice(1)) if (L.length < 3 && !L.includes(t)) L.push(t);
    return { k: 'prevedi', p: p.id, b: b.id, s: s.id, ...mischia(r, si, L, 4) };
  },
  // dal piatto finito alla scelta
  cieca(p, r) { const B = r.pick(p.bivi), s = r.pick(B.s); return { k: 'cieca', p: p.id, b: B.id, s: s.id, opz: r.shuffle(B.s.map(x => x.id)) }; },
  // dal piatto sbagliato alla causa, e se si salva
  guasto(p, r) { const e = r.pick(p.errori), q = mischia(r, e.causa, p.errori.filter(x => x !== e).map(x => x.causa), 3); return { k: 'guasto', p: p.id, e: e.id, ...q, salva: null }; },
  autore(p, r) { const L = p.autori.filter(x => p.autori.length < 3 || Object.keys(x.v).length || r() < .3), a = r.pick(L.length ? L : p.autori), altri = p.autori.filter(x => x !== a).map(x => x.vuole); return { k: 'autore', p: p.id, a: a.id, ...mischia(r, a.vuole, altri, 3) }; },
  chiesta(p, r) { const c = r.pick(p.chieste); return { k: 'chiesta', p: p.id, t: c.t, ok: c.ok, v: base(p), prova: 0 }; },
  // quante persone, quanta roba
  porzioni(p, r) {
    const I = p.ing.filter(x => x.u === 'g' && x.q && !x.per), n = r.pick((p.resa ? [2, 3] : [2, 3, 5, 6, 8, 10]).filter(x => x !== p.porz)), x = r.pick(I), g = x.q * n / p.porz, arr = v => Math.round(v / 5) * 5, S = new Set([arr(g)]); for (const k of r.shuffle([.5, .7, 1.35, 1.6, 2])) if (S.size < 4) S.add(arr(g * k)); if (S.size < 4) S.add(arr(g * 3)); const L = [...S].sort((a, b) => a - b); return { k: 'porzioni', p: p.id, i: x.id, n, opz: L.map(v => v + ' g'), ok: L.indexOf(arr(g)) };
  },
  rapporto(p, r) {
    const R = r.pick(p.rapporti), I = id => p.ing.find(x => x.id === id) || { n: p.altri?.[id]?.n || id, u: p.altri?.[id]?.u || 'g', q: null }, A = I(R.a), B = I(R.b), qa = A.q || R.num[0], qb = R.num ? qa * R.num[1] / R.num[0] : B.q, pz = B.u === 'pz', k = r.pick(pz ? [.5, 1.5, 2] : [.5, .75, 1.25, 1.5, 2]);
    const a = A.u === 'pz' ? Math.max(1, Math.round(qa * k)) : Math.round(qa * k / 5) * 5, g = a * qb / qa, arr = v => pz ? Math.max(.5, Math.round(v * 2) / 2) : v < 40 ? Math.round(v) : Math.round(v / 5) * 5, S = new Set([arr(g)]); for (const m of r.shuffle([.5, .7, 1.4, 1.8, 2.4, 3])) if (S.size < 4) S.add(arr(g * m)); const L = [...S].sort((x, y) => x - y); return { k: 'rapporto', p: p.id, a: R.a, b: R.b, t: R.t, da: dose(a, A.u), na: A.n, nb: B.n, opz: L.map(v => dose(v, B.u)), ok: L.indexOf(arr(g)) };
  },
  occhio(p, r, q = {}) { const L = p.ing.filter(x => x.occhio && x.q); if (!L.length || p.dolce) return null; const x = q.i ? L.find(y => y.id === q.i) : r.pick(L); return { k: 'occhio', p: p.id, i: x.id, fig: x.fig, n: x.n, q: x.q, u: x.u, per: x.per, toll: x.occhio, x: { g: 0, q: x.q, n: 0, toll: x.occhio }, vede: q.vede || 0 }; },
  segnale(p, r, q = {}) { const L = p.passi.filter(x => x.c && (q.passo ? x.id === q.passo : x.chiave)), x = r.pick(L.length ? L : p.passi.filter(x => x.c)); return { k: 'cuoci', p: p.id, passo: x.id, solo: 1, guida: q.guida ?? 1, x: nuovaCottura(x.c, q.guida ?? 1) }; },
  minuti(p, r) { const x = r.pick(p.passi.filter(x => x.c && x.c.min[1] >= 2)); if (!x) return null; const m = x.c.min, tt = v => v >= 90 ? `${numero(v / 60)} ore` : v === 60 ? '1 ora' : `${v} ${v === 1 ? 'minuto' : 'minuti'}`, v0 = m[0], S = new Set([v0]); for (const k of r.shuffle([.25, .5, 2, 3, 4])) { const v = Math.max(1, Math.round(v0 * k)), w = v > 12 ? Math.round(v / 5) * 5 : v; if (S.size < 4) S.add(w); } const L = [...S].sort((a, b) => a - b); return { k: 'minuti', p: p.id, passo: x.id, opz: L.map(tt), ok: L.indexOf(v0) }; },
  dopo(p, r) { const i = r.int(0, p.passi.length - 2), g = p.passi[i + 1], altri = p.passi.filter((_, j) => Math.abs(j - i - 1) > 0 && j !== i).map(x => x.t); return { k: 'dopo', p: p.id, i, ...mischia(r, g.t, altri, 3) }; },
  componi(p) { return { k: 'componi', p: p.id, v: base(p) }; },
};
// cucinare un piatto: dosi e passi, con la guida che cala (3 piena … 0 niente)
export function cucina(p, r, guida, sa = {}) {
  const L = [], occ = p.ing.filter(x => x.occhio && x.q && !p.dolce); if (guida >= 3) L.push({ k: 'dosi', p: p.id });
  const O = guida >= 3 ? r.shuffle([...occ]).slice(0, 1) : guida >= 1 ? r.shuffle([...occ]).slice(0, 2) : occ.slice(0, 3); for (const x of O) L.push(ATT.occhio(p, r, { i: x.id, vede: guida >= 3 ? 1 : 0 }));
  p.passi.forEach((x, i) => { const g = Math.max(0, guida - ((sa[x.tec] || 0) >= 3 ? 1 : 0)); if (guida <= 1 && !x.chiave) return; if (guida <= 2 && i && L.length % 3 === 2) L.push({ ...ATT.dopo(p, r), ...(() => { const altri = p.passi.filter((_, j) => j !== i && j !== i - 1).map(y => y.t), q = mischia(r, x.t, altri, 3); return { i: i - 1, ...q }; })() }); if (x.c) L.push({ k: 'cuoci', p: p.id, passo: x.id, guida: g, x: nuovaCottura(x.c, g) }); else if (guida >= 2) L.push({ k: 'passo', p: p.id, passo: x.id }); });
  L.push({ k: 'servito', p: p.id }); return L;
}
// ——— campagne ———
export const PAUSA = [1, 1, 2, 3, 5, 8];
export const mescolaOrdine = R => { const L = R.map(x => x.piatti.map(p => p.id)), O = []; while (L.some(x => x.length)) for (const x of L) if (x.length) O.push(x.shift()); return O; };
export const nuovaCampagna = (nome, R, porta) => ({ nome, ric: R.map(x => x.id), ordine: mescolaOrdine(R), giorno: 0, noti: porta ? JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(porta.noti).map(([k, v]) => [k, { ...v, torna: 1 }])))) : {}, tec: porta ? { ...porta.tec } : {}, visti: porta ? [...porta.visti] : [] });
export const daRipassare = (c, tutti) => Object.keys(c.noti).filter(k => tutti[k] && (c.ordine.includes(k))).sort((a, b) => (c.noti[a].torna - c.giorno) * 2 + c.noti[a].forza - ((c.noti[b].torna - c.giorno) * 2 + c.noti[b].forza));
export const nuovoPiatto = (c, tutti) => c.ordine.find(k => tutti[k] && !c.noti[k]);
// la giornata: una ricetta nuova, poi quelle che la memoria sta per perdere
export function giornata(c, tutti, r) {
  const L = [], n = nuovoPiatto(c, tutti), vecchi = daRipassare(c, tutti), usati = [], fai = (k, p, q) => { const a = ATT[k]?.(p, r, { visti: c.visti, ...q }); if (a) { L.push(a); usati.push(k); } return a; };
  if (n) { const p = tutti[n]; L.push({ k: 'scheda', p: n }, ...cucina(p, r, 3, c.tec)); if (p.bivi.length) { const v = [...c.visti], a = fai('prevedi', p); if (a) v.push([p.id, a.b, a.s].join('/')); if (vecchi.length < 2) fai('prevedi', p, { visti: v }); } if (p.autori.length > 1) fai('autore', p); if (!vecchi.length) { if (p.errori.length > 1) fai('guasto', p); if (p.chieste.length) fai('chiesta', p); } }
  const quanti = n ? Math.min(3, vecchi.length) : Math.min(5, vecchi.length * 2);
  for (let i = 0; i < quanti; i++) {
    const p = tutti[vecchi[i % vecchi.length]], x = c.noti[p.id], f = x.forza, G = f < 2 ? ['segnale', 'guasto', 'prevedi', 'occhio', 'rapporto', 'dopo'] : f < 4 ? ['prevedi', 'chiesta', 'cieca', 'porzioni', 'autore', 'minuti', 'segnale', 'guasto'] : ['cucina', 'prevedi', 'chiesta', 'cieca', 'porzioni', 'rapporto', 'componi'];
    const va = k => ({ prevedi: p.bivi.some(b => b.s.length > 1), cieca: p.bivi.length, autore: p.autori.length > 1, chiesta: p.chieste.length, guasto: p.errori.length > 1, rapporto: p.rapporti.length, occhio: !p.dolce && p.ing.some(y => y.occhio && y.q), componi: p.bivi.length, dopo: p.passi.length > 3, cucina: 1, segnale: p.passi.some(y => y.c), porzioni: p.ing.some(y => y.u === 'g' && y.q), minuti: p.passi.some(y => y.c && y.c.min[1] >= 2) })[k];
    const V = G.filter(va), ora = V.filter(k => !usati.includes(k) && k !== x.ult), k = r.pick(ora.length ? ora : V); if (!k) continue; x.ult = k; usati.push(k); if (k === 'cucina') L.push(...cucina(p, r, 0, c.tec)); else fai(k, p, k === 'segnale' ? { guida: clamp(2 - f, 0, 2) } : {});
  }
  if (!n && vecchi.length && c.giorno % 2 && tutti[vecchi[0]].bivi.length) fai('componi', tutti[vecchi[0]]);
  return L;
}
// voti di una giornata → quanto si sa di ogni piatto e di ogni tecnica
export function impara(c, voti, tutti) {
  const P = {}; for (const [p, v, t] of voti) { (P[p] ??= []).push(v); if (t) { const x = c.tec[t] || 0; c.tec[t] = clamp(x + (v > .7 ? 1 : v < .4 ? -1 : 0), 0, 6); } }
  for (const k in P) { if (!tutti[k]) continue; const m = P[k].reduce((a, b) => a + b, 0) / P[k].length, x = c.noti[k] ??= { forza: 0, torna: 0, volte: 0 }; x.volte++; x.forza = clamp(x.forza + (m > .72 ? 1 : m < .45 ? -1 : 0), 0, 5); x.torna = c.giorno + PAUSA[x.forza]; }
  c.giorno++; return P;
}
// ——— controlli su un ricettario (li usa anche il lettore dei libri) ———
export const UNITA = ['g', 'ml', 'pz', 'cucchiai', 'cucchiaini', 'bicchieri', 'tazze', 'qb'];
export const CUOCI = ['soffritto', 'grasso', 'sugo', 'bolle', 'salta', 'crema', 'tosta', 'sfuma', 'rosola', 'carne', 'salsa', 'impasto', 'lievita', 'monta', 'forno', 'frigge', 'piastra', 'wok', 'frulla', 'micro'];
export function controlla(p, fonti, figure) {
  const M = [], no = t => M.push(`${p.id || '?'}: ${t}`), nome = id => p.ing.some(x => x.id === id) || p.altri?.[id];
  for (const k of ['id', 'nome', 'porz', 'f', 'ing', 'passi', 'vede', 'intro']) if (!p[k]) no(`manca ${k}`); if (M.length) return M;
  for (const k of ['bivi', 'autori', 'chieste', 'errori', 'rapporti']) if (!Array.isArray(p[k])) no(`${k} deve essere un elenco`); if (M.length) return M;
  const F = (f, d) => { if (!fonti[f]) no(`${d}: fonte «${f}» sconosciuta`); else if (fonti[f].length < 3 || !/^(https:|libro:)/.test(fonti[f][2])) no(`fonte «${f}» senza indirizzo`); }; F(p.f, 'base');
  for (const x of p.ing) { if (!UNITA.includes(x.u)) no(`${x.id}: unità «${x.u}»`); if (x.q === null ? x.u !== 'qb' : !(x.q > 0)) no(`${x.id}: quantità ${x.q}`); if (x.u === 'g' && x.q / p.porz > 700) no(`${x.id}: ${x.q} g per ${p.porz} sembra troppo`); if (figure && x.fig && !figure.includes(x.fig)) no(`${x.id}: figura «${x.fig}» sconosciuta`); }
  const B = p.dosi?.[p.f]; if (!B) no('mancano le dosi annotate della fonte base'); else { for (const x of p.ing) if (x.q !== null && !x.f && B[x.id] !== x.q) no(`${x.id}: ${x.q}, ma nella fonte è ${B[x.id]}`); if (B.porz !== p.porz) no('porzioni diverse dalla fonte'); }
  for (const x of p.ing) if (x.f && p.dosi?.[x.f]?.[x.id] !== x.q) no(`${x.id}: diverso dalla fonte ${x.f}`);
  for (const x of p.passi) {
    if (!x.id || !x.t) no('passo senza testo'); for (const i of x.usa || []) if (!nome(i)) no(`passo ${x.id}: usa «${i}» che non c’è`); if (!x.w && !x.c) no(`passo ${x.id}: manca il perché`);
    const c = x.c; if (c) { if (!CUOCI.includes(c.k)) no(`passo ${x.id}: cottura «${c.k}» sconosciuta`); if (!(c.f === null || [0, 1, 2, 3].includes(c.f))) no(`passo ${x.id}: fuoco ${c.f}`); if (![0, 1, 2].includes(c.gira)) no(`passo ${x.id}: gira`); if (!(c.min?.[0] > 0 && c.min[1] >= c.min[0])) no(`passo ${x.id}: minuti`); for (const k of ['ok', 'no', 'su']) if (!c[k]) no(`passo ${x.id}: manca il segnale «${k}»`); if (c.col?.length !== 3) no(`passo ${x.id}: tre colori`); if (c.gradi && (c.gradi.length !== 3 || c.gradi.some(g => g < 40 || g > 300))) no(`passo ${x.id}: gradi impossibili`); }
  }
  for (const g of [...JSON.stringify(p.passi).matchAll(/(\d{2,4})(?:-(\d{2,4}))? gradi/g)]) if (+(g[2] || g[1]) > 300) no(`${g[0]}: temperatura impossibile`);
  if (!p.passi.some(x => x.c)) no('nessuna cottura');
  for (const b of p.bivi) {
    if (b.s.filter(x => x.base).length !== 1) no(`bivio ${b.id}: serve una base sola`); if (b.s.length < 2 || b.s.length > 4) no(`bivio ${b.id}: da 2 a 4 scelte`); if (!p.passi.some(x => x.id === b.p)) no(`bivio ${b.id}: passo «${b.p}» che non c’è`);
    for (const s of b.s) {
      if (!s.t) no(`${b.id}/${s.id}: manca l’effetto`); if (!s.v) no(`${b.id}/${s.id}: manca come si sente`); if (!s.f) no(`${b.id}/${s.id}: manca la fonte`); else F(s.f, `${b.id}/${s.id}`); if (!s.base && !Object.keys(s.eff || {}).length) no(`${b.id}/${s.id}: nessun asse cambia`); if (!s.base && !s.fai) no(`${b.id}/${s.id}: manca che cosa fare`); for (const k in s.eff || {}) if (!ASSI[k]) no(`asse «${k}»`);
      for (const i in s.cambia || {}) { const q = s.cambia[i], D = p.dosi?.[s.f]; if (!nome(i)) no(`${b.id}/${s.id}: «${i}» non è fra gli ingredienti`); if (q === null || s.stima || i === s.per) continue; if (!D || !(i in D)) { no(`${b.id}/${s.id}: ${i} ${q} senza dose annotata`); continue; } const rif = s.per || D.rif, k = rif ? p.ing.find(x => x.id === rif).q / D[rif] : D.porz ? p.porz / D.porz : null; if (!k || Math.abs(D[i] * k / q - 1) > .03) no(`${b.id}/${s.id}: ${i} ${q}, dalla fonte viene ${k ? Math.round(D[i] * k * 10) / 10 : '?'}`); }
    }
  }
  for (const a of p.autori) { F(a.f, 'versione ' + a.id); if (!a.vuole) no(`versione ${a.id}: che cosa voleva?`); for (const b in a.v) if (!p.bivi.find(x => x.id === b)?.s.some(x => x.id === a.v[b])) no(`versione ${a.id}: ${b}/${a.v[b]} non c’è`); }
  for (const c of p.chieste) for (const [b, s] of c.ok) if (!p.bivi.find(x => x.id === b)?.s.some(x => x.id === s && !x.base)) no(`richiesta «${c.t}»: ${b}/${s} non c’è`);
  for (const e of p.errori) { if (!e.causa || !e.come || !e.v) no(`errore ${e.id}: incompleto`); F(e.f, 'errore ' + e.id); } if (p.salute && p.saluteF) F(p.saluteF, 'sicurezza');
  for (const x of p.rapporti) if (!nome(x.a) || !(nome(x.b) || x.num)) no(`rapporto ${x.a}/${x.b}`);
  return M;
}
