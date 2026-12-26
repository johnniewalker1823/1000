// Cinque al valico: regole pure della missione, senza disegno. Lo stato è JSON; ogni azione cambia lo stato e restituisce l'elenco di ciò che è successo.
export const LW = 12, LH = 20, N = LW * LH, VISTA = 11;
const { abs, max, min, round, hypot, ceil, sign, floor } = Math;
export const X = i => i % LW, Y = i => floor(i / LW), I = (x, y) => x < 0 || y < 0 || x >= LW || y >= LH ? -1 : y * LW + x;
export const dist = (a, b) => hypot(X(a) - X(b), Y(a) - Y(b));
const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], D8 = [...D4, [1, 1], [1, -1], [-1, 1], [-1, -1]];
// caso ripetibile: il seme sta nello stato, ricaricare non cambia i tiri
export const caso = s => { s.rs = (s.rs + 0x6D2B79F5) | 0; let t = s.rs; t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const intero = (s, a, b) => a + floor(caso(s) * (b - a + 1)), pesca = (s, L) => L[floor(caso(s) * L.length)], mischia = (s, L) => { for (let i = L.length - 1; i > 0; i--) { const j = intero(s, 0, i); [L[i], L[j]] = [L[j], L[i]]; } return L; };

// ---------- che cosa c'è sul terreno. h: 1 copertura bassa, 2 alta (ferma anche la vista). v: colpi che regge. giu: che cosa resta
export const COSE = {
  muro: { n: 'Muro', h: 2, v: 3, giu: 'rovina' }, finestra: { n: 'Finestra', h: 1, v: 2 }, rovina: { n: 'Muro crollato', h: 1, v: 2 },
  abete: { n: 'Abete', h: 2, v: 3, giu: 'tronco' }, tronco: { n: 'Tronco', h: 1, v: 2 }, masso: { n: 'Roccia alta', h: 2, v: 5, giu: 'sasso' }, sasso: { n: 'Roccia bassa', h: 1, v: 4 },
  vagone: { n: 'Vagone', h: 2, v: 4, giu: 'lamiere' }, lamiere: { n: 'Lamiere', h: 1, v: 2 }, cassone: { n: 'Cassone di ferro', h: 2, v: 5, giu: 'lamiere' },
  casse: { n: 'Casse', h: 1, v: 2 }, sacchi: { n: 'Sacchi di sabbia', h: 1, v: 3 }, muretto: { n: 'Muretto', h: 1, v: 3 }, legna: { n: 'Catasta di legna', h: 2, v: 2, giu: 'tronco' },
  fusto: { n: 'Fusto di carburante', h: 1, v: 1, scoppia: 1 }, radio: { n: 'Ripetitore', h: 1, v: 99, fissa: 1 }, quadro: { n: 'Impianto da far saltare', h: 1, v: 99, fissa: 1 },
};
export const alt = (s, i) => i < 0 || !s.c[i] ? 0 : COSE[s.c[i]].h;

// ---------- armi: danno, correzione secondo la distanza
export const ARMI = {
  fucile: { n: 'Fucile', dn: [3, 4], di: d => d > 7 ? -(d - 7) * 5 : d <= 2 ? 5 : 0, t: 'Va bene dappertutto. Oltre 7 caselle perde precisione.' },
  corta: { n: 'Mitraglietta', dn: [2, 4], di: d => d <= 4 ? 15 : -(d - 4) * 7, t: 'Forte entro 4 caselle, poi sempre peggio.' },
  lunga: { n: 'Fucile di precisione', dn: [4, 6], di: d => d < 4 ? -25 : 5, fermo: -20, t: 'Non teme la distanza. Da vicino e dopo essersi mossi si spara male.' },
  pesante: { n: 'Mitragliatrice', dn: [3, 5], di: d => d > 7 ? -(d - 7) * 5 : 0, fermo: -12, t: 'Colpisce forte. Dopo essersi mossi si spara peggio.' },
  pompa: { n: 'Fucile a pompa', dn: [4, 6], di: d => d <= 3 ? 20 : -(d - 3) * 10, t: 'Micidiale entro 3 caselle, inutile da lontano.' },
};
export const RUOLI = {
  fuciliere: { n: 'Fuciliere', nf: 'Fuciliera', arma: 'fucile', hp: 6, mira: 74, passo: 5, sp: 'mirato', t: 'Fucile e sangue freddo. Tiro mirato: chi non si è mosso usa tutto il turno e guadagna 20 punti.' },
  esploratore: { n: 'Esploratore', nf: 'Esploratrice', arma: 'corta', hp: 5, mira: 72, passo: 7, sp: '', t: 'Corre più di tutti ed è difficile da prendere al volo: chi sta di guardia tira con 25 punti in meno.' },
  tiratore: { n: 'Tiratore', nf: 'Tiratrice', arma: 'lunga', hp: 5, mira: 80, passo: 5, sp: '', t: 'Da lontano è il migliore, da vicino il peggiore. Rende se resta in un buon posto.' },
  appoggio: { n: 'Appoggio', nf: 'Appoggio', arma: 'pesante', hp: 7, mira: 68, passo: 4, sp: 'sopprimi', t: 'Tiene giù la testa agli altri: chi è sotto il suo fuoco spara con 25 punti in meno e, se si muove, viene colpito al volo.' },
  geniere: { n: 'Geniere', nf: 'Geniera', arma: 'pompa', hp: 6, mira: 72, passo: 5, sp: '', t: 'Porta il doppio di quello che ha nello zaino e lancia più lontano.' },
};
export const TRATTI = {
  ferma: ['Mano ferma', '+10 a colpire se non si è mosso in questo turno.'], gambe: ['Gambe buone', 'Una casella in più a ogni movimento.'], bassa: ['Testa bassa', 'Dietro una copertura è più difficile da colpire di 8 punti.'],
  freddo: ['Sangue freddo', 'Le ferite non peggiorano la mira.'], vigile: ['Occhio vigile', 'Di guardia spara senza perdere precisione.'], dura: ['Fibra dura', 'Regge un colpo in più: un punto di vita in più.'],
  legame: ['Spirito di squadra', '+8 a colpire con un compagno entro 2 caselle.'], solo: ['Passo solitario', '+10 a colpire senza compagni entro 3 caselle.'],
};
export const GRADI = ['Recluta', 'Soldato', 'Caporale', 'Sergente'];
export const ZAINO = {
  granata: { n: 'Granata', t: 'Colpisce un quadrato di 3 caselle per 3 e non sbaglia mai: 3 danni. Butta giù le coperture basse, abbassa quelle alte.' },
  fumo: { n: 'Fumogeno', t: 'Una nuvola di 3 caselle per 3 fino al tuo prossimo turno. Chi ci spara dentro, fuori o attraverso perde 30 punti.' },
  kit: { n: 'Medicazioni', t: 'A chi è accanto, o a sé: 4 punti di vita. Rimette in piedi chi è a terra.' },
};
export const NEMICI = {
  guardia: { n: 'Sorvegliante', arma: 'fucile', hp: 5, mira: 66, passo: 5, att: 1, pau: .9, t: 'Prudente: cerca una copertura e spara da lì. Se nessuno è a tiro, resta di guardia.' },
  battitore: { n: 'Battitore', arma: 'corta', hp: 5, mira: 68, passo: 7, att: 1.25, pau: .5, fia: 1.6, t: 'Corre di lato per prenderti dove non hai copertura. Fermalo con chi sta di guardia.' },
  mitraglia: { n: 'Mitragliere', arma: 'pesante', hp: 8, mira: 62, passo: 4, att: 1, pau: .6, t: 'Lento e robusto. Quando la mira è scarsa tiene giù la testa a uno dei tuoi.' },
  cecchino: { n: 'Tiratore scelto', arma: 'lunga', hp: 4, mira: 78, passo: 4, att: 1, pau: 1.3, t: 'Prima prende la mira: vedi la linea rossa. Spara al turno dopo: togliti dalla sua vista o mettiti nel fumo.' },
  granatiere: { n: 'Granatiere', arma: 'fucile', hp: 5, mira: 60, passo: 5, att: 1, pau: .8, t: 'Prima mostra dove tirerà: l’area rossa. La granata arriva al turno dopo: spostati, o fermalo prima.' },
  capitano: { n: 'Caposquadra', arma: 'fucile', hp: 7, mira: 72, passo: 5, att: 1, pau: 1.1, t: 'Chi gli sta entro 4 caselle spara meglio di 10 punti. Senza di lui i suoi perdono coraggio.' },
};
export const MISSIONI = {
  sgombera: { n: 'Sgombero', t: 'Nessun avversario deve restare nella zona.' }, recupera: { n: 'Recupero', t: 'Raggiungi la cassa, raccoglila e riportala alla linea di partenza.' },
  sabota: { n: 'Sabotaggio', t: 'Accanto a ogni impianto, un turno intero per mettere la carica. Con le due cariche a posto, resisti un ultimo turno.' }, tieni: { n: 'Tenuta', t: 'Difendi il ripetitore fino alla fine del conto alla rovescia.' },
};

// ---------- mappa
const libera = (s, i) => i >= 0 && !s.c[i];
function metti(s, i, k) { if (i < 0) return; s.c[i] = k; s.v[i] = k ? COSE[k].v : 0; }
function casa(s, x, y, w, h) {
  for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) { const bordo = !a || !b || a === w - 1 || b === h - 1, i = I(x + a, y + b); metti(s, i, bordo ? 'muro' : 0); s.pav[i] = 1; }
  const L = []; for (let a = 1; a < w - 1; a++) L.push([I(x + a, y), 0], [I(x + a, y + h - 1), 1]); for (let b = 1; b < h - 1; b++) L.push([I(x, y + b), 2], [I(x + w - 1, y + b), 3]);
  const lati = mischia(s, [0, 1, 2, 3]); for (const l of lati.slice(0, 2)) { const q = L.filter(z => z[1] === l); if (q.length) metti(s, pesca(s, q)[0], 0); } for (const [i] of L) if (s.c[i] && caso(s) < .55) metti(s, i, 'finestra');
}
const vuoto = (s, x, y, w, h, m = 1) => { for (let a = -m; a < w + m; a++) for (let b = -m; b < h + m; b++) { const i = I(x + a, y + b); if (i >= 0 && s.c[i]) return false; } return true; };
export const TEMI = { borgo: 'Borgo', scalo: 'Scalo ferroviario', bosco: 'Bosco', valico: 'Valico' };
function terreno(s) {
  s.c = Array(N).fill(0); s.v = Array(N).fill(0); s.pav = Array(N).fill(0); const T = s.tema, bassi = { borgo: ['muretto', 'muretto', 'casse', 'tronco'], scalo: ['casse', 'casse', 'sacchi', 'fusto', 'lamiere'], bosco: ['tronco', 'sasso', 'sasso'], valico: ['sacchi', 'sacchi', 'casse', 'sasso', 'fusto'] }[T], alti = { borgo: ['abete', 'legna'], scalo: ['cassone', 'legna'], bosco: ['abete', 'abete', 'abete', 'masso'], valico: ['masso', 'cassone', 'abete'] }[T];
  if (T === 'borgo') for (let k = 0, n = 0; k < 60 && n < 4; k++) { const w = intero(s, 4, 5), h = 4, x = intero(s, 0, LW - w), y = intero(s, 2, LH - 9); if (vuoto(s, x, y, w, h)) { casa(s, x, y, w, h); n++; } }
  if (T === 'scalo') { s.rot = [intero(s, 1, 3), intero(s, 6, 9)]; for (const x of s.rot) for (let y = intero(s, 0, 2); y < LH - 4;) { const l = intero(s, 2, 4); if (caso(s) < .8) for (let b = 0; b < l && y + b < LH - 4; b++) metti(s, I(x, y + b), 'vagone'); y += l + intero(s, 1, 3); } }
  if (T === 'valico') { for (let k = 0, n = 0; k < 40 && n < 2; k++) { const w = intero(s, 4, 5), x = intero(s, 1, LW - w - 1), y = intero(s, 3, LH - 10); if (vuoto(s, x, y, w, 4)) { casa(s, x, y, w, 4); n++; } } for (let k = 0; k < 3; k++) { const x = intero(s, 0, LW - 3), y = intero(s, 3, LH - 5); if (vuoto(s, x, y, 3, 1, 0)) for (let a = 0; a < 3; a++) metti(s, I(x + a, y), 'sacchi'); } }
  // ogni quadrato di 3 per 3 ha qualcosa dietro cui stare, senza chiudere i passaggi
  for (let y = 0; y < LH; y += 3) for (let x = 0; x < LW; x += 3) { let n = 0; const L = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const i = I(x + a, y + b); if (i < 0) continue; if (s.c[i]) n++; else if (!s.pav[i]) L.push(i); } const vo = T === 'bosco' ? intero(s, 1, 2) : caso(s) < .75 ? 1 : 2; mischia(s, L); for (const i of L) { if (n >= vo) break; if (D8.filter(([a, b]) => s.c[I(X(i) + a, Y(i) + b)]).length > 2) continue; const p = Y(i) >= LH - 4 ? .25 : T === 'bosco' ? .6 : .35; metti(s, i, pesca(s, caso(s) < p ? alti : bassi)); n++; } }
}
function allaga(s, da) { const V = new Uint8Array(N), Q = [da]; V[da] = 1; while (Q.length) { const i = Q.pop(); for (const [a, b] of D4) { const j = I(X(i) + a, Y(i) + b); if (j >= 0 && !V[j] && !s.c[j]) { V[j] = 1; Q.push(j); } } } return V; }

// ---------- squadre avversarie, per settimana (1–8) e livello
const COMP = ['guardia', 'battitore', 'mitraglia', 'cecchino', 'granatiere', 'capitano'], COSTO = { guardia: 2, battitore: 2.4, mitraglia: 3.4, cecchino: 3, granatiere: 2.8, capitano: 3.4 }, DAL = { guardia: 1, battitore: 1, granatiere: 2, mitraglia: 3, cecchino: 3, capitano: 4 };
function arruola(s, budget) { const L = []; let b = budget; while (b >= 2) { const q = COMP.filter(k => DAL[k] <= s.sett && COSTO[k] <= b + .5 && L.filter(x => x === k).length < (k === 'guardia' ? 3 : k === 'battitore' ? 3 : k === 'capitano' ? 1 : 2)); if (!q.length) break; const k = pesca(s, q); L.push(k); b -= COSTO[k]; } return L; }
function nemico(s, k, i, gr, sveglio) { const T = NEMICI[k], u = { id: 'n' + s.nn++, l: 1, k, i, hp: T.hp, mx: T.hp, mira: T.mira + [-6, 0, 6][s.liv] + max(0, s.sett - 4), passo: T.passo, arma: T.arma, pa: 2, gr, sv: sveglio ? 1 : 0, seme: intero(s, 1, 1e8), f: caso(s) < .35 ? 1 : 0 }; s.U.push(u); return u; }

// squadra: [{ id, nome, ruolo, gr, tr, hp?, zaino, stanco }]
export function genera({ seme, tipo, tema, sett = 1, liv = 1, squadra, studi = [], extra = 0, vedette = 0, piu = 0, titolo = '' }) {
  for (let giro = 0; giro < 60; giro++) {
    const s = { rs0: seme % 1e6, rs: (seme + giro * 7919) | 0, tipo, tema, sett, liv, titolo, U: [], nn: 0, turno: 1, fumo: {}, esito: '', studi, mv: 0, visti: {}, scatto: 0, morti: 0, tiri: [0, 0], ond: 0 };
    terreno(s); const part = I(intero(s, 4, 7), LH - 2); for (let y = LH - 2; y < LH; y++) for (let x = 2; x < LW - 2; x++) if (caso(s) < .7) metti(s, I(x, y), 0); metti(s, part, 0);
    let V = allaga(s, part); if (V.reduce((a, b) => a + b, 0) < N * .55) continue; for (let i = 0; i < N; i++) if (!s.c[i] && !V[i]) metti(s, i, tema === 'bosco' ? 'abete' : 'casse');
    const libere = f => { const L = []; for (let i = 0; i < N; i++) if (V[i] && !s.c[i] && f(i)) L.push(i); return L; }, vicina = (i, n) => libere(j => dist(i, j) <= 3 && !s.U.some(u => u.i === j)).sort((a, b) => dist(a, i) - dist(b, i)).slice(0, n);
    // obiettivi
    if (tipo === 'recupera') { const L = libere(i => Y(i) >= 2 && Y(i) <= 5); if (!L.length) continue; s.ob = [{ i: pesca(s, L), chi: null }]; }
    if (tipo === 'sabota') { const A = libere(i => Y(i) >= 2 && Y(i) <= 8 && X(i) < 5 && !s.pav[i]), B = libere(i => Y(i) >= 2 && Y(i) <= 8 && X(i) > 6 && !s.pav[i]); if (!A.length || !B.length) continue; s.ob = [pesca(s, A), pesca(s, B)].map(i => ({ i, ok: 0 })); s.ob.forEach(o => metti(s, o.i, 'quadro')); }
    if (tipo === 'tieni') { const L = libere(i => Y(i) >= 11 && Y(i) <= 13 && X(i) > 3 && X(i) < 8 && !s.pav[i]); if (!L.length) continue; const i = pesca(s, L); metti(s, i, 'radio'); s.ob = [{ i, v: 10, mx: 10 }]; s.fine = 8; for (const [a, b] of [[-2, -1], [2, -1], [0, -2], [-1, 2], [2, 1], [-2, 1]]) { const j = I(X(i) + a, Y(i) + b); if (libera(s, j)) metti(s, j, 'sacchi'); } }
    const V2 = allaga(s, part); if (V2.reduce((a, b) => a + b, 0) < N * .5 || s.ob && !s.ob.every(o => tipo === 'recupera' ? V2[o.i] : D8.some(([a, b]) => V2[I(X(o.i) + a, Y(o.i) + b)]))) continue; V = V2;
    // la nostra squadra
    const posti = tipo === 'tieni' ? vicina(s.ob[0].i, 12) : libere(i => Y(i) >= LH - 3).sort((a, b) => dist(a, part) - dist(b, part)); { const L = []; for (const i of posti) if (L.length < squadra.length && L.every(j => dist(i, j) >= 1.9)) L.push(i); for (const i of posti) if (L.length < squadra.length && !L.includes(i)) L.push(i); if (L.length < squadra.length) continue; posti.length = 0; posti.push(...L); }
    squadra.forEach((p, k) => { const R = RUOLI[p.ruolo], mx = R.hp + (p.tr === 'dura' ? 1 : 0) + (studi.includes('piastre') ? 1 : 0), nz = (p.ruolo === 'geniere' ? 2 : 1) + (p.zaino === 'kit' && studi.includes('pronto') ? 1 : 0); s.U.push({ id: p.id, l: 0, nome: p.nome, k: p.ruolo, i: posti[k], hp: mx, mx, mira: R.mira + (p.gr || 0) * 3, passo: R.passo + (p.tr === 'gambe' ? 1 : 0) + (studi.includes('racchette') ? 1 : 0) - (studi.includes('piastre') ? 1 : 0), arma: R.arma, pa: 2, tr: p.tr, zaino: p.zaino || 'granata', nz, stanco: p.stanco ? 1 : 0, gr: p.gr || 0 }); });
    // gli altri
    s.bil = (tipo === 'tieni' ? 9 : 9.5) + sett * .7 + [-2.5, .8, 3][liv] + extra * 2 + piu; const E = arruola(s, s.bil), G = []; while (E.length) G.push(E.splice(0, E.length === 4 ? 2 : 3));
    let ok = true; G.forEach((g, k) => { const L = libere(i => Y(i) >= 1 && Y(i) <= (tipo === 'tieni' ? 3 : 10) && !s.U.some(u => u.l ? dist(u.i, i) < 4 : dist(u.i, i) < (tipo === 'tieni' ? 6 : 8.5)) && (!s.ob || k >= s.ob.length || tipo === 'tieni' || dist(s.ob[k].i, i) < 3.5)); if (!L.length) { ok = false; return; } const c = pesca(s, L), P = vicina(c, g.length); g.forEach((q, j) => { if (P[j] === undefined) ok = false; else nemico(s, q, P[j], k, tipo === 'tieni'); }); }); if (!ok) continue;
    s.rinf = tipo === 'tieni' ? 3 : [11, 9, 8][liv]; if (vedette && tipo !== 'tieni') s.U.filter(u => u.l && u.gr === 0).forEach(u => { s.visti[u.id] = u.i; }); guarda(s, []); return s;
  } return null;
}

// ---------- vista
const VE = new WeakMap();
function memo(s) { let m = VE.get(s); if (!m || m.v !== s.mv) VE.set(s, m = { v: s.mv, L: new Int8Array(N * N).fill(-1), S: new Array(N) }); return m; }
function linea(s, a, b) { const x0 = X(a), y0 = Y(a), dx = X(b) - x0, dy = Y(b) - y0, n = ceil(hypot(dx, dy) * 5); for (let k = 1; k < n; k++) { const i = I(round(x0 + dx * k / n), round(y0 + dy * k / n)); if (i !== a && i !== b && alt(s, i) === 2) return false; } return true; }
// chi sta dietro un angolo si sporge: vede e spara anche dalle caselle ai lati della copertura alta
function sporge(s, m, i) { let L = m.S[i]; if (L) return L; L = [i]; for (const [a, b] of D4) if (alt(s, I(X(i) + a, Y(i) + b)) === 2) for (const z of [-1, 1]) { const j = I(X(i) + b * z, Y(i) + a * z); if (j >= 0 && !s.c[j] && !L.includes(j)) L.push(j); } return m.S[i] = L; }
export function vede(s, a, b) { if (a === b) return true; if (dist(a, b) > VISTA) return false; const m = memo(s), k = a < b ? a * N + b : b * N + a; if (m.L[k] >= 0) return !!m.L[k]; let r = 0; for (const p of sporge(s, m, a)) { for (const q of sporge(s, m, b)) if (linea(s, p, q)) { r = 1; break; } if (r) break; } m.L[k] = r; return !!r; }
export const vivi = (s, l) => s.U.filter(u => u.l === l && !u.morto && !u.arreso && !u.terra && !u.salvo), chi = (s, i) => s.U.find(u => u.i === i && !u.morto && !u.arreso && !u.salvo), uno = (s, id) => s.U.find(u => u.id === id);
export const visto = (s, u) => u.l === 0 || vivi(s, 0).some(a => vede(s, a.i, u.i));
export const dietro = (s, da, a) => { const dx = X(da) - X(a), dy = Y(da) - Y(a); let v = 0, i = -1; if (dx && abs(dx) * 2 >= abs(dy)) { const j = I(X(a) + sign(dx), Y(a)), h = alt(s, j); if (j !== da && h > v) { v = h; i = j; } } if (dy && abs(dy) * 2 >= abs(dx)) { const j = I(X(a), Y(a) + sign(dy)), h = alt(s, j); if (j !== da && h > v) { v = h; i = j; } } return { v, i }; };
// quanto è coperta una casella verso i quattro lati
export const lati = (s, i) => D4.map(([a, b]) => alt(s, I(X(i) + a, Y(i) + b)));
export function fumoFra(s, a, b) { if (!Object.keys(s.fumo).length) return false; const n = max(1, ceil(dist(a, b) * 3)); for (let k = 0; k <= n; k++) if (s.fumo[I(round(X(a) + (X(b) - X(a)) * k / n), round(Y(a) + (Y(b) - Y(a)) * k / n))]) return true; return false; }

// ---------- percentuale e danno, con le voci che la compongono. o: { da casella di chi spara, a casella di chi è colpito, mosso, reaz, mirato }
export function tiro(s, u, t, o = {}) {
  const da = o.da ?? u.i, a = o.a ?? t.i, A = ARMI[u.arma], d = dist(da, a), V = [['Mira di ' + (u.l ? 'chi spara' : u.nome), u.mira]], piu = (n, v) => v && V.push([n, round(v)]), mosso = o.mosso ?? (u.mosso || da !== u.i);
  const ig = u.l === 0 && t.l === 1 && !t.sv; piu(d > 4 ? 'Distanza' : 'Da vicino', A.di(d)); if (A.fermo && mosso) piu('Arma pesante, dopo un movimento', A.fermo); const c = dietro(s, da, a), cop = ig ? 0 : c.v;
  if (cop) piu(cop > 1 ? 'Copertura alta' : 'Copertura bassa', cop > 1 ? -45 : -30); if (cop && t.tr === 'bassa') piu('Testa bassa', -8); if (cop && t.riparo && !o.a) piu('Sta tutto giù', -20); if (ig) piu('Non se lo aspetta', 15);
  if (fumoFra(s, da, a)) piu('Fumo', s.studi.includes('denso') ? -40 : -30); if (u.sopp) piu('Sotto il fuoco', -25); if (u.stanco) piu('Stanchezza', -8); if (u.hp <= u.mx / 2 && u.tr !== 'freddo') piu('Ferite', -8);
  if (o.mirato) piu('Tiro mirato', 20); if (o.pronto) piu('Mira già presa', 20); if (u.tr === 'ferma' && !mosso) piu('Mano ferma', 10);
  if (u.tr === 'legame' || u.tr === 'solo') { const vic = min(...s.U.filter(z => z.l === 0 && z !== u && !z.morto && !z.terra && !z.salvo).map(z => dist(z.i, da)), 99); if (u.tr === 'legame' && vic <= 2.3) piu('Spirito di squadra', 8); if (u.tr === 'solo' && vic > 3) piu('Passo solitario', 10); }
  if (u.l && u.k !== 'capitano' && s.U.some(z => z.k === 'capitano' && !z.morto && !z.arreso && z.sv && dist(z.i, da) <= 4)) piu('Caposquadra vicino', 10); if (u.tr !== 'vigile' && o.reaz) piu('Tiro al volo', -15); if (o.reaz && t.k === 'esploratore') piu('Bersaglio veloce', -25);
  const sco = !cop, b = sco ? 2 : 0; return { p: max(3, min(97, V.reduce((q, v) => q + v[1], 0))), V, mn: A.dn[0] + b, mxd: A.dn[1] + b, sco, cop: c.i, cv: cop, d };
}

// ---------- strada
export function strade(s, u, da = u.i, ob = null) { // costo fino a ogni casella; in diagonale 1,5. Non si passa sugli altri né si tagliano gli angoli
  const C = new Float32Array(N).fill(999), P = new Int16Array(N).fill(-1), occ = new Uint8Array(N); for (const z of s.U) if (z !== u && !z.morto && !z.arreso && !z.salvo && !(ob && z.l !== u.l)) occ[z.i] = 1; C[da] = 0; const Q = [[], [], []]; const F = Array.from({ length: 160 }, () => []); F[0].push(da);
  for (let c = 0; c < 160; c++) for (const i of F[c]) { if (C[i] * 2 !== c) continue; for (const [a, b] of D8) { const j = I(X(i) + a, Y(i) + b); if (j < 0 || s.c[j] || occ[j]) continue; if (a && b && (s.c[I(X(i) + a, Y(i))] || s.c[I(X(i), Y(i) + b)])) continue; const n = C[i] + (a && b ? 1.5 : 1); if (n < C[j]) { C[j] = n; P[j] = i; F[n * 2]?.push(j); } } } return { C, P };
}
export function via(S, a) { const L = [a]; while (S.P[a] >= 0) L.unshift(a = S.P[a]); return L; }
export const passi_ = (s, u) => max(1, u.passo - (s.ob?.[0].chi === u.id ? 1 : 0));

// ---------- conseguenze
const ev = (E, k, o) => { E.push({ k, ...o }); };
function guarda(s, E) { // chi si vede adesso; ricorda l'ultimo posto
  for (const u of s.U) if (u.l && !u.morto && !u.arreso) { if (visto(s, u)) { if (!u.v) ev(E, 'appare', { u: u.id, i: u.i, nuovo: !s.visti[u.id] }); u.v = 1; s.visti[u.id] = u.i; } else { if (u.v) ev(E, 'sparisce', { u: u.id }); u.v = 0; if (s.visti[u.id] !== undefined && s.visti[u.id] !== u.i && vivi(s, 0).some(a => vede(s, a.i, s.visti[u.id]))) delete s.visti[u.id]; } } else if (u.l) delete s.visti[u.id];
}
function rompi(s, i, n, E, chi_) { const k = s.c[i]; if (!k || COSE[k].fissa) return; s.v[i] -= n; if (s.v[i] > 0) { ev(E, 'scheggia', { i }); return; } const g = COSE[k].giu; metti(s, i, g || 0); s.mv++; ev(E, 'rompe', { i, era: k, ora: g || 0 }); if (COSE[k].scoppia) botto(s, i, E, chi_); }
function botto(s, i, E, chi_, dn = 3, tutto) {
  ev(E, 'botto', { i }); const L = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const j = I(X(i) + a, Y(i) + b); if (j >= 0) L.push(j); }
  for (const j of L) { const k = s.c[j]; if (k && !COSE[k].fissa && j !== i) { if (COSE[k].scoppia) rompi(s, j, 9, E, chi_); else { rompi(s, j, 9, E, chi_); if (tutto && s.c[j]) rompi(s, j, 9, E, chi_); } } else if (k && j === i && !COSE[k].fissa) rompi(s, j, 9, E, chi_); } for (const u of s.U) if (L.includes(u.i) && !u.morto && !u.arreso && !u.salvo) ferisci(s, u, dn, E, chi_); rumore_(s, i, 11, E);
}
function ferisci(s, u, n, E, chi_) {
  u.hp -= n; if (u.l && u.pronto && n >= 3) u.pronto = null; ev(E, 'danno', { u: u.id, n, hp: max(0, u.hp) }); if (u.hp > 0) return; const c = uno(s, chi_); if (c && c.l !== u.l) c.tolti = (c.tolti || 0) + 1;
  if (u.l === 0 && !u.terra && u.hp > -4) { u.terra = 3; u.hp = 0; u.guardia = u.riparo = 0; ev(E, 'cade', { u: u.id }); } else { u.morto = 1; u.terra = 0; ev(E, 'muore', { u: u.id }); if (u.l) { delete s.visti[u.id]; if (u.k === 'capitano') s.U.forEach(z => { if (z.l && z.gr === u.gr) z.scosso = 1; }); } else s.morti++; }
  if (s.ob?.[0].chi === u.id) { s.ob[0].chi = null; s.ob[0].i = u.i; ev(E, 'posa', { i: u.i }); }
}
function rumore_(s, i, r, E) { for (const u of s.U) if (u.l && !u.sv && !u.morto && dist(u.i, i) <= r) for (const z of s.U) if (z.l && z.gr === u.gr && !z.sv) { z.sv = 1; ev(E, 'allerta', { u: z.id, i: z.i, v: z.v }); } }
function sveglia(s, gr, E) { // sorpresi: ognuno corre al riparo più vicino, senza sparare
  const L = s.U.filter(u => u.l && u.gr === gr && !u.sv && !u.morto); if (!L.length) return; L.forEach(u => { u.sv = 1; }); ev(E, 'sorpresa', { u: L.map(u => u.id), i: L[0].i });
  if (s.scatto) for (const u of L) { const S = strade(s, u); let b = u.i, bv = -1e9; for (let i = 0; i < N; i++) if (S.C[i] <= u.passo - 1) { const v = -minaccia(s, u, i) - S.C[i] * .05; if (v > bv) { bv = v; b = i; } } if (b !== u.i) cammina(s, u, via(S, b), E, true); }
}
export function spara(s, u, t, E, o = {}) {
  const T = tiro(s, u, t, o), z = caso(s) * 100, ok = z < T.p, dn = intero(s, T.mn, T.mxd); s.tiri[0] += u.l ? 0 : 1; s.tiri[1] += !u.l && ok ? 1 : 0; ev(E, 'sparo', { u: u.id, t: t.id, da: u.i, a: t.i, ok, p: T.p, reaz: o.reaz ? 1 : 0, sco: T.sco, cop: !ok && z < T.p + (T.cv > 1 ? 45 : T.cv ? 30 : 0) ? T.cop : -1, v: visto(s, u) ? 1 : 0, sopp: o.sopp });
  if (ok) ferisci(s, t, dn, E, u.id); else if (z < T.p + (T.cv > 1 ? 45 : T.cv ? 30 : 0) && T.cop >= 0) rompi(s, T.cop, 1, E, u.id); rumore_(s, u.i, 7, E); if (t.l && !t.sv && !t.morto) sveglia(s, t.gr, E); guarda(s, E); return ok;
}
function cammina(s, u, L, E, gratis) {
  const da = L[0]; ev(E, 'parte', { u: u.id, L, v: u.v || !u.l ? 1 : 0 });
  for (let k = 1; k < L.length; k++) {
    u.i = L[k]; const V = visto(s, u); ev(E, 'passo', { u: u.id, da: L[k - 1], a: L[k], v: V ? 1 : 0, ult: k === L.length - 1 }); if (s.tipo === 'recupera' && s.ob[0].chi === u.id) s.ob[0].i = u.i; guarda(s, E);
    if (!u.l) { for (const n of s.U) if (n.l && !n.sv && !n.morto && dist(n.i, u.i) <= 9.5 && vede(s, n.i, u.i)) sveglia(s, n.gr, E); }
    if (!gratis) for (const g of s.U) if (g.l !== u.l && g.guardia && !g.morto && !g.terra && !g.arreso && (g.sv || !g.l) && vede(s, g.i, u.i) && !u.morto && !u.terra) { const T = tiro(s, g, u, { reaz: 1, mosso: 0 }); if (T.p < 22 && k < L.length - 1 || T.p < 10) continue; g.guardia = 0; spara(s, g, u, E, { reaz: 1, mosso: 0 }); }
    if (!gratis && u.sopp && k === 1) { const g = uno(s, u.sopp); if (g && !g.morto && !g.terra && vede(s, g.i, u.i)) spara(s, g, u, E, { reaz: 1, mosso: 0 }); }
    if (u.morto || u.terra) { u.fermo = 1; break; }
  } if (u.i !== da) u.mosso = 1; ev(E, 'arriva', { u: u.id, i: u.i }); fineCorsa(s, E);
}
function fineCorsa(s, E) {
  if (s.esito) return; const M = vivi(s, 0), R = s.U.filter(u => u.l && !u.morto && !u.arreso); let e = '';
  if (s.tipo === 'recupera' && s.ob[0].chi && Y(s.ob[0].i) >= LH - 2) e = 'vinta'; if (s.tipo === 'sgombera' && !R.length) e = 'vinta'; if (s.tipo === 'tieni' && s.ob[0].v <= 0) e = 'persa'; if (!M.length) e = 'persa';
  if (e) { s.esito = e; ev(E, 'fine', { e }); } else if (s.tipo === 'sgombera' && R.length === 1 && R[0].hp <= R[0].mx * .5 && M.length > 1 && R[0].sv && visto(s, R[0])) { R[0].arreso = 1; delete s.visti[R[0].id]; ev(E, 'resa', { u: R[0].id }); s.esito = 'vinta'; ev(E, 'fine', { e: 'vinta' }); }
}

// ---------- azioni di chi gioca. Restituiscono l'elenco degli avvenimenti, oppure null se non si può
const pronto = (s, u, n = 1) => !s.esito && u && !u.morto && !u.terra && !u.salvo && u.pa >= n;
export const AZ = {
  muovi(s, u, i) { const S = strade(s, u), p = passi_(s, u), c = S.C[i]; if (!pronto(s, u) || i === u.i || c > p * u.pa) return null; const E = []; u.pa -= c > p ? 2 : 1; s.scatto = 1; cammina(s, u, via(S, i), E); return E; },
  spara(s, u, t, mirato) { if (!pronto(s, u, mirato ? 2 : 1) || !t || t.morto || t.arreso || !vede(s, u.i, t.i)) return null; const E = []; u.pa = 0; s.scatto = 1; spara(s, u, t, E, { mirato, mosso: u.mosso }); fineCorsa(s, E); return E; },
  guardia(s, u) { if (!pronto(s, u)) return null; u.pa = 0; u.guardia = 1; return [{ k: 'guardia', u: u.id, v: 1 }]; },
  riparo(s, u) { if (!pronto(s, u)) return null; u.pa = 0; u.riparo = 1; return [{ k: 'riparo', u: u.id, v: 1 }]; },
  sopprimi(s, u, t) { if (!pronto(s, u) || u.k !== 'appoggio' || !t || t.morto || !t.sv || !vede(s, u.i, t.i)) return null; const E = [{ k: 'sopprime', u: u.id, t: t.id, v: 1 }]; u.pa = 0; t.sopp = u.id; t.guardia = 0; if (t.pronto) t.pronto = null; rumore_(s, u.i, 7, E); return E; },
  granata(s, u, i) { if (!pronto(s, u) || u.zaino !== 'granata' || !u.nz || dist(u.i, i) > gitt(u)) return null; const E = [{ k: 'lancio', u: u.id, da: u.i, a: i, v: 1 }]; u.pa = 0; u.nz--; s.scatto = 1; botto(s, i, E, u.id, 3, s.studi.includes('breccia')); guarda(s, E); fineCorsa(s, E); return E; },
  fumo(s, u, i) { if (!pronto(s, u) || u.zaino !== 'fumo' || !u.nz || dist(u.i, i) > gitt(u)) return null; const E = [{ k: 'lancio', u: u.id, da: u.i, a: i, v: 1, fumo: 1 }]; u.pa--; u.nz--; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const j = I(X(i) + a, Y(i) + b); if (j >= 0) s.fumo[j] = s.studi.includes('denso') ? 2 : 1; } ev(E, 'nuvola', { i }); return E; },
  kit(s, u, t) { if (!pronto(s, u) || u.zaino !== 'kit' || !u.nz || !t || t.l || t.morto || dist(u.i, t.i) > 1.6 || !t.terra && t.hp >= t.mx) return null; u.pa--; u.nz--; const su = t.terra; if (su) { t.terra = 0; t.stab = 0; t.pa = 0; t.hp = 2; t.caduto = 1; } else t.hp = min(t.mx, t.hp + 4); return [{ k: 'cura', u: u.id, t: t.id, hp: t.hp, su: su ? 1 : 0 }]; },
  ferma(s, u, t) { if (!pronto(s, u) || !t?.terra || t.stab || dist(u.i, t.i) > 1.6) return null; u.pa--; t.stab = 1; return [{ k: 'ferma', u: u.id, t: t.id }]; },
  prendi(s, u) { if (!pronto(s, u) || s.tipo !== 'recupera' || s.ob[0].chi || dist(u.i, s.ob[0].i) > 1.6) return null; const E = [{ k: 'prende', u: u.id, i: s.ob[0].i }]; u.pa--; s.ob[0].chi = u.id; s.ob[0].i = u.i; if (!s.preso) { s.preso = 1; s.rinf = min(s.rinf, s.turno + 1); } fineCorsa(s, E); return E; },
  piazza(s, u) { const o = s.tipo === 'sabota' && s.ob.find(o => !o.ok && dist(u.i, o.i) <= 1.6); if (!pronto(s, u, 2) || !o) return null; u.pa = 0; o.ok = 1; const E = [{ k: 'piazza', u: u.id, i: o.i }]; if (!s.preso) { s.preso = 1; s.rinf = min(s.rinf, s.turno + 2); } fineCorsa(s, E); return E; },
  ritirata(s) { if (s.esito) return null; s.esito = 'ritirata'; return [{ k: 'fine', e: 'ritirata' }]; },
};
export const gitt = u => u.k === 'geniere' ? 8 : 6;

// ---------- turno avversario
// danno medio che i nostri possono fare a chi sta in quella casella
export function minaccia(s, u, i, l = u.l) { let m = 0; for (const a of vivi(s, 1 - l)) { if (l === 0 && !a.v && !s.visti[a.id]) continue; const da = a.i; if (!vede(s, da, i)) continue; const T = tiro(s, a, u, { a: i, da, mosso: 0 }); m += T.p / 100 * (T.mn + T.mxd) / 2; } return m; }
function attacco(s, u, i, k = {}) { let b = { v: 0, t: null, p: 0 }; for (const t of vivi(s, 1 - u.l)) { if (u.l === 0 && !t.v) continue; if (!vede(s, i, t.i)) continue; const T = tiro(s, u, t, { da: i, mosso: i !== u.i || u.mosso }), dm = (T.mn + T.mxd) / 2; let v = T.p / 100 * (min(dm, t.hp) + (T.mn >= t.hp ? 3 : dm >= t.hp ? 2 : 0)) * (T.sco ? k.fia || 1.1 : 1); if (v > b.v) b = { v, t, p: T.p, T }; } return b; }
export { attacco };
function rischioVia(s, u, S, i) { let r = 0; const G = vivi(s, 1 - u.l).filter(g => g.guardia); if (!G.length || i === u.i) return 0; const L = via(S, i); for (const g of G) if (L.slice(1).some(j => vede(s, g.i, j))) r += 1.6; return r; }
export { rischioVia };
function agisce(s, u, E) {
  const T = NEMICI[u.k]; if (u.morto || u.arreso) return; u.pa = 2; u.mosso = 0; u.guardia = 0; u.riparo = 0; const B = vivi(s, 0); if (!B.length || s.esito) return;
  if (u.pronto) { const p = u.pronto; u.pronto = null; if (p.t !== undefined) { const t = uno(s, p.t); if (t && !t.morto && !t.terra && vede(s, u.i, t.i)) { spara(s, u, t, E, { pronto: 1 }); u.pa = 0; } else { ev(E, 'perso', { u: u.id, v: u.v }); u.pa = 1; } } else if (p.i !== undefined) { ev(E, 'lancio', { u: u.id, da: u.i, a: p.i, v: 1 }); botto(s, p.i, E, u.id); guarda(s, E); u.pa = 1; } if (!u.pa || s.esito) return; }
  const S = strade(s, u), pa = u.pa, ferito = u.hp <= u.mx * .4 && u.mx > 4 || u.scosso && u.hp <= u.mx * .6, pau = T.pau * (ferito ? 3 : 1), sbaglio = [1.6, .35, 0][s.liv], calca = i => s.U.filter(z => z.l && z !== u && !z.morto && dist(z.i, i) < 1.6).length;
  // vicino al ripetitore da difendere: lo rompe
  if (s.tipo === 'tieni') { const R = s.ob[0]; let b = -1, bc = u.passo + .1; for (let i = 0; i < N; i++) if (S.C[i] <= bc && dist(i, R.i) < 1.6) { bc = S.C[i]; b = i; } if (b >= 0 && (caso(s) < .75) && !u.sopp && !ferito) { if (b !== u.i) cammina(s, u, via(S, b), E); if (!u.morto) { R.v -= 2; ev(E, 'guasta', { u: u.id, i: R.i, v: R.v }); fineCorsa(s, E); } return; } }
  let best = null; const lim = u.passo; const prova = i => { const a = attacco(s, u, i, { fia: T.fia }), m = minaccia(s, u, i); let v = a.v * T.att * (ferito ? .5 : 1) - m * pau * .55 - rischioVia(s, u, S, i) - calca(i) * .5 + (caso(s) - .5) * sbaglio; const L = lati(s, i); if (max(...L) > 0) v += .25; if (i === u.i && T.arma === 'lunga') v += 1; if (!a.t) { const g = min(...B.map(z => dist(z.i, i))); v -= (ferito ? -.12 : .22) * g; } return { i, v, a }; };
  if (u.sopp) best = prova(u.i); else for (let i = 0; i < N; i++) if (S.C[i] <= lim) { const q = prova(i); if (!best || q.v > best.v) best = q; }
  // nessuno a tiro da nessuna parte: ci si avvicina, di corsa se serve, fermandosi al coperto
  if (!best.a.t && !u.sopp && !ferito && pa === 2) { let q = null; const D = B.map(z => strade(s, z, z.i, 1).C); for (let i = 0; i < N; i++) if (S.C[i] <= lim * (T.pau > 1 ? 1 : 1.5)) { const g = min(...D.map(C => C[i])), v = -g + max(...lati(s, i)) * .9 - minaccia(s, u, i) - rischioVia(s, u, S, i); if (!q || v > q.v) q = { i, v }; } if (q && q.i !== u.i) { cammina(s, u, via(S, q.i), E); if (u.morto || s.esito) return; if (S.C[q.i] <= lim) { u.guardia = 1; ev(E, 'guardia', { u: u.id, v: u.v }); } return; } u.guardia = 1; ev(E, 'guardia', { u: u.id, v: u.v }); return; }
  if (best.i !== u.i) { const era = S.C[best.i]; cammina(s, u, via(S, best.i), E); if (u.morto || s.esito) return; u.pa = pa - 1; if (u.pa < 1) return; }
  const a = attacco(s, u, u.i, { fia: T.fia });
  if (u.k === 'granatiere' && (u.ng ?? 2) > 0) { let b = null; for (const t of B) if (dist(u.i, t.i) <= 7 && t.v !== 0) { const n = B.filter(z => max(abs(X(z.i) - X(t.i)), abs(Y(z.i) - Y(t.i))) < 2).length, cp = a.t ? dietro(s, u.i, t.i).v : 1, v = n * 1.3 + cp * .7; if (!s.U.some(z => z.l && !z.morto && max(abs(X(z.i) - X(t.i)), abs(Y(z.i) - Y(t.i))) < 2) && v > 1.9 && (!b || v > b.v) && s.U.some(z => z.l && z.sv && !z.morto && vede(s, z.i, t.i))) b = { i: t.i, v }; } if (b && a.p < 65) { u.ng = (u.ng ?? 2) - 1; u.pronto = { i: b.i }; ev(E, 'prepara', { u: u.id, i: b.i, v: 1 }); return; } }
  if (u.k === 'cecchino' && a.t && a.p < 90) { u.pronto = { t: a.t.id }; ev(E, 'punta', { u: u.id, t: a.t.id, v: 1 }); return; }
  if (u.k === 'mitraglia' && a.t && a.p < 45 && !a.t.sopp) { a.t.sopp = u.id; a.t.guardia = 0; ev(E, 'sopprime', { u: u.id, t: a.t.id, v: 1 }); return; }
  if (a.t && a.p >= 20 && !(ferito && a.p < 40)) { spara(s, u, a.t, E); fineCorsa(s, E); return; }
  if (ferito) { u.riparo = 1; ev(E, 'riparo', { u: u.id, v: u.v }); } else { u.guardia = 1; ev(E, 'guardia', { u: u.id, v: u.v }); }
}
function rinforzi(s, E) {
  const tieni = s.tipo === 'tieni'; if (s.turno < s.rinf || s.ond >= (tieni ? 4 : 3)) return; s.ond++; s.rinf = s.turno + (tieni ? 2 : 3); const n = tieni ? 3 + (s.sett > 4 && s.ond % 2 ? 1 : 0) + (s.liv > 1 && s.ond === 2 ? 1 : 0) - (s.liv < 1 && s.ond > 2 ? 1 : 0) : s.liv > 1 && s.ond > 1 ? 3 : 2, L = []; const bor = []; for (let i = 0; i < N; i++) if (!s.c[i] && !chi(s, i) && (Y(i) === 0 || tieni && s.ond > 1 && Y(i) < 9 && (X(i) === 0 || X(i) === LW - 1)) && !vivi(s, 0).some(u => dist(u.i, i) < 6)) bor.push(i);
  if (!bor.length) return; const c = pesca(s, bor); bor.sort((a, b) => dist(a, c) - dist(b, c)); for (let k = 0; k < min(n, bor.length); k++) { const q = pesca(s, COMP.filter(z => DAL[z] <= s.sett && z !== 'capitano')), u = nemico(s, q, bor[k], 50 + s.ond, 1); L.push(u.id); } ev(E, 'rinforzi', { u: L, i: c }); guarda(s, E);
}
export function passa(s) { // fine del nostro turno: tocca a loro, poi ricomincia
  if (s.esito) return null; const E = [{ k: 'turno', l: 1 }]; s.scatto = 0;
  for (const u of s.U) if (u.l === 0) { u.sopp = 0; if (u.terra && !u.stab) { u.terra--; if (!u.terra) { u.morto = 1; s.morti++; ev(E, 'muore', { u: u.id, lento: 1 }); } } }
  const V = vivi(s, 0); for (const u of s.U.filter(u => u.l && u.sv && !u.morto && !u.arreso).sort((a, b) => (a.k === 'battitore') - (b.k === 'battitore') || min(...V.map(z => dist(z.i, a.i))) - min(...V.map(z => dist(z.i, b.i))))) { if (s.esito) break; agisce(s, u, E); }
  if (!s.esito) for (const g of new Set(s.U.filter(u => u.l && !u.sv && !u.morto).map(u => u.gr))) for (const u of s.U.filter(u => u.gr === g && u.l && !u.sv && !u.morto)) if (caso(s) < .45) { const S = strade(s, u), L = []; for (let i = 0; i < N; i++) if (S.C[i] > 0 && S.C[i] <= 2 && s.U.filter(z => z.gr === g && z !== u && z.l && !z.morto).every(z => dist(z.i, i) < 4)) L.push(i); if (L.length) { cammina(s, u, via(S, pesca(s, L)), E); for (const n of vivi(s, 0)) if (u.sv === 0 && dist(n.i, u.i) <= 9.5 && vede(s, n.i, u.i)) { sveglia(s, g, E); break; } if (u.sv) break; } }
  if (!s.esito) rinforzi(s, E); if (s.esito) return E;
  for (const u of s.U) if (u.l) { u.sopp = 0; u.scosso = u.scosso ? u.scosso : 0; } for (const k in s.fumo) if (--s.fumo[k] <= 0) delete s.fumo[k];
  s.turno++; if (s.tipo === 'sabota' && s.ob.every(o => o.ok)) { for (const o of s.ob) { ev(E, 'botto', { i: o.i, grande: 1 }); } s.esito = 'vinta'; ev(E, 'fine', { e: 'vinta' }); return E; } if (s.tipo === 'tieni' && s.turno > s.fine) { s.esito = 'vinta'; ev(E, 'fine', { e: 'vinta' }); return E; }
  for (const u of vivi(s, 0)) { u.pa = 2; u.mosso = 0; u.guardia = 0; u.riparo = 0; } s.scatto = 1; ev(E, 'turno', { l: 0, n: s.turno }); guarda(s, E); return E;
}
// da quali avversari che conosciamo si è visti stando in quella casella, e con quale probabilità di essere colpiti
export function esposto(s, u, i) { return s.U.filter(n => n.l && n.v && !n.morto && !n.arreso && vede(s, n.i, i)).map(n => ({ id: n.id, T: tiro(s, n, u, { a: i, mosso: 0 }), sv: n.sv })); }
// per chi disegna: riduce lo stato di vista di ogni persona
export const statoDi = u => ({ i: u.i, hp: u.hp, mx: u.mx, terra: u.terra || 0, stab: u.stab || 0, morto: u.morto || 0, arreso: u.arreso || 0, guardia: u.guardia || 0, riparo: u.riparo || 0, sopp: u.sopp || 0, pronto: u.pronto || null, sv: u.l ? u.sv : 1, v: u.l ? u.v || 0 : 1 });
