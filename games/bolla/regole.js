// La bolla: le regole, uguali per tutti. Niente disegno qui: si prova con node games/bolla/prova.mjs
// Ogni turno arriva gente che vuole comprare (arrivi) e gente della folla che vuole vendere (uscite). Il prezzo sale o scende di PASSO per ogni persona di differenza.
// Sotto il prezzo corre la soglia: è il prezzo a cui chi ha comprato a debito deve vendere per forza. Se il prezzo la tocca, la bolla scoppia.
const { max, min, round, floor, ceil, abs } = Math;
export const PASSO = .015, LOTTO = 3, INIZIO = 100, VERO = 10, COSTO = .04;
export const CAP = [
  { id: 'tulipani', deb: 0, giu: 0, d: .35, crollo: p => p * .1 },
  { id: 'mari', deb: 1, giu: 0, d: .55, sostegno: 1 },
  { id: 'ferrovie', deb: 1, giu: 0, d: .4, rate: [5, 9, 13, 17, 21] },
  { id: 'borsa', deb: 1, giu: 1, d: .85 },
  { id: 'rete', deb: 1, giu: 1, d: .35, blocco: 1 },
  { id: 'case', deb: 1, giu: 1, d: .4, tardi: 1 },
];
export const LIV = { facile: 1, medio: 1, difficile: 1 };
const q2 = x => round(x * 100) / 100;
export const ricco = (m, i) => m.sol[i] + m.az[i] * m.P;
export const debito = (m, i) => max(0, -m.sol[i]);
// la gente ancora fuori, in tre gradini: lo stesso che dicono le notizie
export const gradino = m => { const k = m.S / m.S0; return k > .58 ? 2 : k > .27 ? 1 : 0; };
export function nuova(r, cap, N, libera) {
  const C = CAP[cap], S0 = round(20 * Math.exp(r() * 2.25)), m = { cap, N, lib: libera ? 1 : 0, t: 0, P: 10, V: VERO, L: 6.5, S0, S: S0, dentro: 4, vel: round(1000 * .15 * Math.exp(r() * 1.5)) / 1000, sol: Array(N).fill(INIZIO), az: Array(N).fill(0), pag: Array(N).fill(0), uscito: Array(N).fill(0), st: [], fase: 'turno', primo: floor(r() * N), ev: [], deb: C.d * (.7 + .4 * r()), aiuto: C.sostegno ? 1 : 0, bl: C.blocco ? 6 + floor(r() * 9) : 0, promessi: Array(N).fill(0), spint: 0, extra: 0 };
  return m;
}
export const puoDeb = m => CAP[m.cap].deb || m.lib, puoGiu = m => CAP[m.cap].giu || m.lib;
// la prossima rata o il prossimo sblocco, se ci sono: si sanno in anticipo
export const scadenza = m => { const C = CAP[m.cap]; if (C.rate) return C.rate.find(x => x >= m.t) || 0; return m.bl >= m.t ? m.bl : 0; };
export const RATA = m => max(1, round(m.P * .06));
// ---------- comincia il turno: chi arriva, chi vuole uscire, che cosa si dice in giro
export function turno(m, r) {
  m.t++; m.fase = 'gioca'; m.ord = 0; m.ev = []; const C = CAP[m.cap], u = m.st[m.st.length - 1], su = u ? u.P2 / u.P - 1 : .08, k = m.S / m.S0;
  const umore = su < -.02 ? .55 : su < .03 ? .85 : su > .16 ? 1.12 : 1;
  let e = m.vel * (m.S0 - m.S + 7) * k * umore * (.8 + .4 * r()) + .8; e = min(m.S, 16, round(e)); let sp = 0;
  const caro = max(0, m.P / m.V - 2), paura = su < 0 ? .1 + min(.25, -su * 1.5) : su < .02 ? .05 : 0; let x = m.dentro * (.015 + .017 * caro + paura) * (.75 + .5 * r());
  // un giorno di spavento: capita, si legge nella notizia, e non dice niente su quanta gente c'è ancora fuori
  m.nov = null; if (m.t > 2 && m.t !== m.bl && r() < .11) { sp = 3 + floor(r() * 4); x += sp; m.nov = 'spavento'; }
  if (C.rate?.includes(m.t)) { x += m.dentro * .08; m.nov = 'rata'; for (let i = 0; i < m.N; i++) if (m.az[i] > 0) { const c = RATA(m) * m.az[i]; m.sol[i] = q2(m.sol[i] - c); m.ev.push({ k: 'rata', i, c }); } }
  if (m.bl === m.t) { x += 7 + floor(r() * 4); m.nov = 'sblocco'; }
  if (C.blocco) m.V = max(4, m.V * .97);
  if (!m.nov && m.t > 2 && r() < .16 && m.S0 < 170) { m.S += 14; m.S0 += 14; m.nov = 'altri'; }
  if (!m.nov && m.t > 2 && r() < .5) m.nov = 'fuori' + gradino(m);
  x = min(m.dentro, round(x)) + m.extra; m.extra = 0; m.e = e; m.x = x; m.comp = e; m.spint = 0; m.S -= e; m.dentro = max(0, m.dentro + e - x); m.P0 = m.P;
  m.chi = Array.from({ length: m.N }, (_, j) => (m.primo + m.t - 1 + j) % m.N); m.fatto = Array(m.N).fill(0); m.seg = Object.keys(segnali(m, 0));
  return m;
}
export const tocca = m => m.fase === 'gioca' && m.ord < m.N ? m.chi[m.ord] : -1;
// quanto si può comprare e vendere adesso
export function maxCompra(m, i, deb = 1) { const a = m.az[i], P = m.P; if (a < 0) return min(LOTTO * 2, -a); let n = 0; const w = ricco(m, i); while (n < LOTTO) { const s = m.sol[i] - (n + 1) * P; if (s >= 0 || deb && puoDeb(m) && -s <= w) n++; else break; } return n; }
export function maxVende(m, i) { const a = m.az[i] - m.promessi[i]; if (m.az[i] > 0) return min(a, m.comp); if (!puoGiu(m)) return 0; const w = ricco(m, i); let n = 0; while (n < min(LOTTO, m.comp) && (n + 1 - m.az[i]) * m.P <= w) n++; return n; }
// n > 0 compra, n < 0 vende, 0 aspetta. Il prezzo del turno è lo stesso per tutti: cambia alla fine
export function agisci(m, i, n) {
  if (tocca(m) !== i) return false; const P = m.P;
  if (n > 0) { n = min(n, maxCompra(m, i)); m.sol[i] = q2(m.sol[i] - n * P); m.az[i] += n; }
  if (n < 0) { n = -min(-n, maxVende(m, i)); m.comp += n; if (m.az[i] > 0 && CAP[m.cap].tardi) m.promessi[i] -= n; else { m.sol[i] = q2(m.sol[i] - n * P); m.az[i] += n; } }
  n = n || 0; m.spint += n; m.fatto[i] = n; m.ord++; return true;
}
export const spinta = (m, s = m.spint) => m.e - m.x + s;
export const seguente = (m, s = m.spint) => { const d = spinta(m, s); return max(1, round(m.P * (d >= 0 ? 1 + PASSO * d : 1 / (1 - PASSO * d)) * 10) / 10); };
// ---------- fine del turno: il prezzo si muove, la soglia sale, e se si toccano scoppia tutto
export function chiudi(m, r) {
  let P2 = seguente(m), aiuto = 0; const riga = { t: m.t, P: m.P, e: m.e, x: m.x, nov: m.nov, f: [...m.fatto], S: gradino(m), seg: m.seg, az: [...m.az] };
  if (m.aiuto && m.t > 3 && P2 < m.P * 1.01) { P2 = round(m.P * 1.07 * 10) / 10; m.aiuto = 0; aiuto = 1; riga.aiuto = 1; }
  riga.P2 = P2; riga.L = m.L; m.st.push(riga);
  if (P2 <= m.L) { const c = CAP[m.cap].crollo ? CAP[m.cap].crollo(m.P) : m.V * (.45 + .2 * r()); riga.crollo = max(1, round(c * 10) / 10); m.cima = max(...m.st.map(x => x.P)); m.sP = P2; m.P = riga.crollo; m.promessi.fill(0); m.fase = 'scoppio'; for (let i = 0; i < m.N; i++) { m.res = null; } m.fin = m.sol.map((_, i) => max(0, round(ricco(m, i)))); return m; }
  m.P = P2;
  for (let i = 0; i < m.N; i++) {
    if (m.promessi[i]) { const n = m.promessi[i]; m.promessi[i] = 0; m.az[i] -= n; m.sol[i] = q2(m.sol[i] + n * P2); m.ev.push({ k: 'pagata', i, n, p: P2 }); }
    if (m.sol[i] < 0) m.sol[i] = q2(m.sol[i] * (1 + COSTO)); if (m.az[i] < 0) m.sol[i] = q2(m.sol[i] + m.az[i] * P2 * COSTO);
    // la banca chiude chi è troppo esposto
    const w = ricco(m, i), n = m.az[i]; if (n > 0 && m.sol[i] < 0 && w < n * P2 * .25 || n < 0 && w < -n * P2 * .3) { m.sol[i] = q2(m.sol[i] + n * P2 * (n > 0 ? .92 : 1.08)); m.az[i] = 0; m.extra += n; m.ev.push({ k: 'banca', i, n }); riga.banca = [...(riga.banca || []), i]; }
  }
  m.fermi = (m.fermi || 0) + (P2 < riga.P * 1.03 ? 1 : 0); const D = min(1.6, m.deb + m.t * .01 + m.fermi * .06 + m.sol.reduce((a, s, i) => a + max(0, -s), 0) / 900); m.D = D; const q = P2 * (.74 + .17 * D); if (q > m.L) m.L = round((m.L + (q - m.L) * .45) * 10) / 10;
  m.fase = 'turno'; return m;
}
export const margine = m => 1 - m.L / m.P;
// ---------- chi siede al tavolo. Tutti vedono le stesse cose di chi gioca: arrivi, uscite, notizie, soglia, che cosa fanno gli altri
// si decide con dei numeri propri, sorteggiati una volta per partita
export const MODI = {
  conto: { t: 'aveva bisogno di una cifra: arrivata a quella, vende tutto', v: { cifra: [150, 230] } },
  gregge: { t: 'compra quando la porta è piena e comincia a vendere solo dopo che il prezzo è sceso', v: { soglia: [0, .03] } },
  debiti: { t: 'compra a debito finché la banca presta, e vende solo quando il debito fa paura', v: { molla: [.1, .16] } },
  specchio: { t: 'non decide da solo: vende appena vede vendere un altro al tavolo', v: { quanti: [2, 4] } },
  prudente: { t: 'vende un po’ alla volta quando il prezzo è troppo lontano dal valore vero', v: { volte: [1.9, 2.6] } },
  porta: { t: 'conta chi entra: quando ne arrivano meno di prima, esce', v: { cala: [.72, .9] } },
  furbo: { t: 'conta chi entra e chi al tavolo deve ancora uscire, e vende prima che la porta si stringa', v: {} },
};
const TAV = { facile: [['porta', 'furbo'], ['conto', 'gregge', 'debiti', 'specchio', 'prudente']], medio: [['furbo', 'porta'], ['prudente', 'conto', 'debiti', 'specchio', 'gregge']], difficile: [['furbo', 'furbo', 'porta'], []] };
export function sorteggia(r, lv, cap = 0, n = 3) { const L = [...TAV[lv][1]], o = lv === 'facile' ? [cap > 1 ? 'furbo' : TAV.facile[0][floor(r() * 2)]] : [...TAV[lv][0]]; while (o.length < n) o.push(L.splice(floor(r() * L.length), 1)[0]); for (let i = o.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o.map(k => { const v = {}; for (const a in MODI[k].v) { const [x, y] = MODI[k].v[a]; v[a] = x + (y - x) * r(); } return { k, v, no: 0 }; }); }
// i segnali che chiunque può vedere, con il loro peso. Servono al giocatore di prova e alla pagina che rivede la bolla
export function segnali(m, i) {
  const h = m.st, o = {}, pr = max(m.e, ...h.map(y => y.e)); if (h.length > 1 && m.e < pr * .9) o.porta = .8; if (margine(m) < .14) o.soglia = .3;
  const nn = [...h, { nov: m.nov }].filter(y => /^fuori/.test(y.nov || '')).pop(); if (nn && nn.nov !== 'fuori2') o.fuori = nn.nov === 'fuori0' ? .57 : .46;
  if (h.length > 3 && m.az.reduce((q, n) => q + max(0, n), 0) > m.e * 3.1) o.tavolo = .64; if (m.e - m.x < 5) o.pari = .61; return o;
}
export const pericolo = (m, i) => Object.values(segnali(m, i)).reduce((a, x) => a + x, 0);
export function decide(m, i, modo, r) {
  const h = m.st, u = h[h.length - 1], a = m.az[i] - m.promessi[i], v = modo.v, w = ricco(m, i), C = maxCompra(m, i, 0), CD = maxCompra(m, i, 1), X = -min(max(0, a), maxVende(m, i)), su = u ? u.P2 / u.P - 1 : .1; const esce = m.uscito[i];
  const vende = (n, perche) => { n = max(X, -ceil(n)); if (n < 0) { m.uscito[i] = 1; (m.per ??= {})[i] ??= { k: perche, t: m.t }; } return n; };
  if (m.az[i] < 0) return m.x > m.e || su > .12 ? maxCompra(m, i) : 0;
  switch (modo.k) {
    case 'conto': if (w >= v.cifra || esce) return vende(99, 'cifra'); return C;
    case 'gregge': if (su < -v.soglia || esce && su < .05) return vende(99, 'sceso'); return m.e >= m.x + 2 ? C : 0;
    case 'debiti': if (margine(m) < v.molla && h.length > 3 || esce) return vende(99, 'debito'); return CD;
    case 'specchio': { const altri = m.fatto.reduce((q, n, j) => q + (j !== i && n < 0 ? 1 : 0), 0) + (u ? u.f.filter((n, j) => j !== i && n < 0).length : 0); if (altri || esce) return vende(ceil(v.quanti), 'visto'); return C; }
    case 'prudente': if (m.P / m.V > v.volte + (esce ? -.4 : 0)) return vende(3, 'caro'); return m.P / m.V < 1.8 ? C : 0;
    case 'porta': { const pr = max(m.e, ...h.map(y => y.e)); if (h.length > 3 && m.e < pr * v.cala && m.S0 || esce) return vende(99, 'porta'); return C; }
    case 'furbo': { const n = immagina(m, i, r, 10); return n < 0 && a > 0 ? vende(-n, 'stretta') : (n < 0 && ((m.per ??= {})[i] ??= { k: 'ribasso', t: m.t }), n); }
  } return 0;
}

// ---------- chi prova a immaginare i turni che vengono: sorteggia tante città possibili, tiene quelle che spiegano gli arrivi già visti, e prova le mosse
const attesi = (S, S0, vel, u) => { const k = S / S0, su = u ? u.P2 / u.P - 1 : .08, um = su < -.02 ? .55 : su < .03 ? .85 : su > .16 ? 1.12 : 1; return min(S, 16, vel * (S0 - S + 7) * k * um + .8); };
export function citta(m, r, K = 24) {
  const P = [], oss = [...m.st, { e: m.e, nov: m.nov }]; for (let t = 0; t < 260; t++) {
    let S0 = 20 * Math.exp(r() * 2.25), vel = .15 * Math.exp(r() * 1.5), S = S0, l = 0, S1 = S0; for (let i = 0; i < oss.length; i++) { const o = oss[i]; const a = attesi(S, S1, vel, m.st[i - 1]); l -= (o.e - a) ** 2 / (2 * (.5 + (a * .13) ** 2)); S -= o.e; if (o.nov === 'altri') { S += 14; S1 += 14; } if (S < 0) { l = -1e9; break; } const f = S / S1, g = f > .58 ? 2 : f > .27 ? 1 : 0; if (/^fuori/.test(o.nov || '') && +o.nov[5] !== (S + o.e) / S1 * 0 + g) l -= 2.5; }
    P.push([l, S0 = S1, S, vel]); }
  const mx = max(...P.map(x => x[0])), W = P.map(x => Math.exp(x[0] - mx)), T = W.reduce((a, x) => a + x, 0), o = []; for (let k = 0; k < K; k++) { let q = r() * T, i = 0; while (i < W.length - 1 && (q -= W[i]) > 0) i++; o.push(P[i]); } return o;
}
const presto = (m, j, z) => { const pr = m.pr0, giu = m.st.length && m.st[m.st.length - 1].P2 < m.st[m.st.length - 1].P; if (m.az[j] < 0) return m.st.length && giu ? 0 : maxCompra(m, j); if (z[j] || (m.t > 3 && m.e < pr * z.k[j]) || margine(m) < z.g[j]) { z[j] = 1; return -min(max(0, m.az[j] - m.promessi[j]), maxVende(m, j)); } return maxCompra(m, j, 0); };
export function immagina(m, i, r, K = 24) {
  const D = citta(m, r, K), C = maxCompra(m, i, 0), CD = maxCompra(m, i, 1), V = maxVende(m, i), A = [...new Set([0, C, CD, -V, -ceil(V / 2)])].filter(x => x === x); let best = 0, bv = -1e9; const val = {};
  const semi = D.map(() => r() * 1e9 | 0); for (const a of A) { let tot = 0; D.forEach((d, k) => { let s = semi[k]; const q = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const n = { ...m, sol: [...m.sol], az: [...m.az], fatto: [...m.fatto], promessi: [...m.promessi], uscito: [...m.uscito], ev: [], st: [...m.st], S0: d[1], S: max(0, d[2]), vel: d[3] }; n.pr0 = max(m.e, ...m.st.map(y => y.e)); const z = { k: m.az.map(() => .55 + q() * .4), g: m.az.map(() => .06 + q() * .14) }; m.uscito.forEach((x, j) => { if (x && j !== i) z[j] = 1; }); z.k[i] = .8; z.g[i] = .13;
      agisci(n, i, a); let giri = 0; while (n.fase !== 'scoppio' && giri++ < 25) { let j; while ((j = tocca(n)) >= 0) agisci(n, j, presto(n, j, z)); chiudi(n, q); if (n.fase === 'scoppio') break; if (giri > 24) break; turno(n, q); n.pr0 = max(n.pr0, n.e); } tot += max(0, ricco(n, i)); }); val[a] = tot / D.length; if (tot > bv) { bv = tot; best = a; } }
  return best;
}
