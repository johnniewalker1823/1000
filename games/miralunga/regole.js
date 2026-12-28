// Le regole senza disegno: leggere i grafici, tirare un colpo su un seguito vero, i tre rivali, il metodo, la stagione.
import { rng, clamp } from '../../js/util.js';
const { abs, max, min, floor, log, exp, sqrt, round } = Math;
export const STO = 160, FUT = 50, CAPITALE = 10000, GRAFICI = 12, MINIMO = 6, ROVINA = .6;
export const RISCHI = [.5, 1, 2, 5, 10, 20];
// quanto costa entrare e uscire, in parte del prezzo
export const COSTO = { azioni: .001, valute: .0002, materie: .0006, indici: .0004, tassi: .0002, cripto: .002 };
export const TIPI = { azioni: 'Azioni', valute: 'Valute', materie: 'Materie prime', indici: 'Borse e indici', tassi: 'Titoli di Stato e tassi', cripto: 'Criptovalute' };

// ---------- la raccolta: file compatti (li scrive prepara/impacca.py), tutto a scalini di logaritmo
export async function sgonfia(buf) { const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip')); return new Uint8Array(await new Response(s).arrayBuffer()); }
export function apri(u8, fonte) {
  const D = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), L = Array.from({ length: 8 }, (_, i) => D.getUint32(i * 4, true)); let p = 32; const H = JSON.parse(new TextDecoder().decode(u8.subarray(p, p += L[0]))), pos = [], out = []; for (let i = 0; i < 6; i++) { pos.push(p); p += L[1 + i]; } let e = p;
  const uno = i => { let v = u8[pos[i]++]; if (v === 255) { v = D.getUint32(e, true); e += 4; } return v & 1 ? -(v + 1) / 2 : v / 2; };
  // gli scarti lunghi stanno in fondo nell'ordine in cui sono stati scritti: una serie alla volta, un piano alla volta
  for (const [id, nome, sim, tipo, g0, n, kind, q, b, dec] of H) {
    const g = new Int32Array(n), c = new Float64Array(n), S = { id, nome, sim, tipo, kind, dec, n, g, c, fonte }; g[0] = g0; for (let i = 1; i < n; i++) g[i] = g[i - 1] + 1 + uno(0); const lc = new Int32Array(n); lc[0] = b; for (let i = 1; i < n; i++) lc[i] = lc[i - 1] + uno(1); for (let i = 0; i < n; i++) c[i] = exp(lc[i] * q);
    if (kind) { const lo = new Int32Array(n), o = S.o = new Float64Array(n), h = S.h = new Float64Array(n), l = S.l = new Float64Array(n); for (let i = 0; i < n; i++) { lo[i] = (i ? lc[i - 1] : lc[0]) + uno(2); o[i] = exp(lo[i] * q); } for (let i = 0; i < n; i++) h[i] = exp((max(lo[i], lc[i]) + uno(3)) * q); for (let i = 0; i < n; i++) l[i] = exp((min(lo[i], lc[i]) - uno(4)) * q); }
    if (kind === 2) { const v = S.v = new Float64Array(n); let x = 0; for (let i = 0; i < n; i++) { x += uno(5); v[i] = 2 ** (x / 4); } }
    out.push(completa(S));
  } return out;
}
// chi ha solo le chiusure: ogni passo va dritto da una chiusura all'altra
export function completa(S) { S.n = S.c.length; if (!S.o) { const n = S.n, o = S.o = new Float64Array(n), h = S.h = new Float64Array(n), l = S.l = new Float64Array(n); for (let i = 0; i < n; i++) { o[i] = i ? S.c[i - 1] : S.c[0]; h[i] = max(o[i], S.c[i]); l[i] = min(o[i], S.c[i]); } S.linea = true; } else S.linea = false; return S; }
export const pezzi = S => max(0, floor((S.n - STO) / FUT));
// i grafici arrivati da fuori non sono stati controllati prima: si saltano i pezzi fermi, con salti enormi o con buchi lunghi
export function controlla(S) { S.morti = new Set(); const passo = S.ora ? S.ora / 1440 : 1; for (let k = 0; k < pezzi(S); k++) { let f = 0, no = 0; for (let i = k * FUT + 1; i < k * FUT + STO + FUT; i++) { const r = abs(log(S.c[i] / S.c[i - 1])); if (r === 0) f++; if (r > .6 || S.g[i] - S.g[i - 1] > max(18, passo * 40)) no = 1; if (i >= k * FUT + STO && r === 0) no += 1 / 30; } if (no >= 1 || f > 55) S.morti.add(k); } return S; }
// un pezzo: 160 candele per studiare, poi 50 che si scoprono
export function pezzo(S, k) { const a = k * FUT, t = x => x && x.subarray(a, a + STO + FUT), P = { serie: S.id, k, nome: S.nome, sim: S.sim, tipo: S.tipo, linea: S.linea, dec: S.dec, fonte: S.fonte, ora: S.ora, g: t(S.g), o: t(S.o), h: t(S.h), l: t(S.l), c: t(S.c), v: t(S.v) }; P.atr = atr(P, STO - 1); return P; }

// ---------- strumenti
export function atr(P, i, n = 20) { let s = 0, k = 0; for (let j = max(1, i - n + 1); j <= i; j++) { s += max(P.h[j], P.c[j - 1]) - min(P.l[j], P.c[j - 1]); k++; } return s / max(1, k) || abs(P.c[i]) * .001 || 1e-6; }
export function media(c, n) { const o = new Float64Array(c.length); let s = 0; for (let i = 0; i < c.length; i++) { s += c[i]; if (i >= n) s -= c[i - n]; o[i] = i >= n - 1 ? s / n : NaN; } return o; }
export function forza(c, n = 14) { const o = new Float64Array(c.length).fill(NaN); let u = 0, d = 0; for (let i = 1; i < c.length; i++) { const x = c[i] - c[i - 1]; if (i <= n) { u += max(0, x) / n; d += max(0, -x) / n; } else { u = (u * (n - 1) + max(0, x)) / n; d = (d * (n - 1) + max(0, -x)) / n; } if (i >= n) o[i] = u + d ? 100 * u / (u + d) : 50; } return o; }
export function bande(c, n = 20, k = 2) { const m = media(c, n), a = new Float64Array(c.length).fill(NaN), b = new Float64Array(c.length).fill(NaN); for (let i = n - 1; i < c.length; i++) { let s = 0; for (let j = i - n + 1; j <= i; j++) s += (c[j] - m[i]) ** 2; s = sqrt(s / n); a[i] = m[i] + k * s; b[i] = m[i] - k * s; } return [a, b, m]; }
// massimi e minimi che si vedono a occhio: più alti (o più bassi) delle w candele ai due lati. [posto, prezzo, 1 massimo / -1 minimo]
export function punte(P, fine = STO, w = 4) { const R = []; for (let i = 1; i < fine; i++) { let a = 1, b = 1; for (let j = max(0, i - w); j <= min(fine - 1, i + w); j++) { if (j === i) continue; if (P.h[j] > P.h[i] || (P.h[j] === P.h[i] && j < i)) a = 0; if (P.l[j] < P.l[i] || (P.l[j] === P.l[i] && j < i)) b = 0; } if (i > fine - 3) continue; if (a) R.push([i, P.h[i], 1]); if (b) R.push([i, P.l[i], -1]); } return R; }

// ---------- le linee di chi gioca. t: linea, livello, canale, ritraccia, zona. Prezzi e posti veri del pezzo
export const NOMI = { linea: 'Linea di tendenza', livello: 'Livello', canale: 'Canale', ritraccia: 'Ritracciamento', zona: 'Zona' };
export const PARTI = [.382, .5, .618];
const retta = (L, i) => L.x1 === L.x2 ? L.y2 : L.y1 + (L.y2 - L.y1) * (i - L.x1) / (L.x2 - L.x1);
// dove passano le linee di un disegno alla candela i
export function altezze(L, i) { if (L.t === 'livello') return [L.y1]; if (L.t === 'zona') return [max(L.y1, L.y2), min(L.y1, L.y2)]; if (L.t === 'ritraccia') return PARTI.map(k => L.y2 + (L.y1 - L.y2) * k); const y = retta(L, i); return L.t === 'canale' ? [y, y + L.d] : [y]; }
// quante punte toccano il disegno: una linea vale qualcosa se il prezzo ci è già passato almeno due volte
export function tocchi(L, P, Q = punte(P), A = P.atr) { const R = []; if (L.t === 'ritraccia') { for (const [x, y] of [[L.x1, L.y1], [L.x2, L.y2]]) if (Q.some(q => abs(q[0] - x) <= 2 && abs(q[1] - y) < A * .5)) R.push([x, y]); return R; } let u = -9; for (const q of Q) { if ((L.t === 'linea' || L.t === 'canale') && q[0] < min(L.x1, L.x2) - 2) continue; const H = altezze(L, q[0]); if (L.t === 'zona' ? q[1] <= H[0] + A * .15 && q[1] >= H[1] - A * .15 : H.some(y => abs(y - q[1]) < A * .45)) { if (q[0] - u > 3) R.push([q[0], q[1]]); u = q[0]; } } return R; }
export const valida = (L, P, Q) => L.t === 'zona' && abs(L.y1 - L.y2) > P.atr * 3 ? false : L.t === 'ritraccia' && abs(L.y1 - L.y2) < P.atr * 3 ? false : tocchi(L, P, Q).length >= SERVONO[L.t];
// un livello o una zona si trovano dappertutto: ci vogliono tre tocchi veri
export const SERVONO = { linea: 2, livello: 3, canale: 3, ritraccia: 2, zona: 3 };

// ---------- il colpo. Dentro una candela il prezzo fa: apertura, estremo contrario, altro estremo, chiusura
export const strada = (o, h, l, c) => c >= o ? [o, l, h, c] : [o, h, l, c];
export function colpo(p, tipo) { return { d: p.d, modo: p.modo, e: p.e, s: p.s, s0: p.s, t: p.t, ru: abs(p.e - p.s), costo: (COSTO[tipo] ?? .001) * abs(p.e) / max(1e-12, abs(p.e - p.s)), stato: p.modo === 'livello' ? 'attesa' : 'dentro', fill: p.modo === 'livello' ? null : p.e, q: 1, r: 0, da: p.modo === 'livello' ? null : 0, mosse: 0, perche: '', i: 0 }; }
const esci = (C, x, q, perche) => { C.r += q * C.d * (x - C.fill) / C.ru; C.q -= q; if (C.q < 1e-9) { C.q = 0; C.stato = 'fuori'; C.perche = perche; C.a = C.i; C.x = x; } };
const entra = (C, x) => { C.stato = 'dentro'; C.fill = x; C.r -= C.costo; C.da = C.i; };
// il prezzo si muove da a a b; salto = fra una chiusura e l'apertura seguente, dove non c'è nessuno a comprare in mezzo
export function tratto(C, a, b, salto) {
  if (C.stato === 'attesa') { if ((a - C.e) * (b - C.e) <= 0) { entra(C, salto ? b : C.e); a = C.fill; if (salto && C.d * (b - C.s) <= 0) return esci(C, b, C.q, 'uscita'); } else return; } if (C.stato !== 'dentro') return;
  if (C.d * (b - C.s) <= 0) return esci(C, salto ? b : C.s, C.q, C.d * (C.s - C.fill) >= 0 ? 'pari' : 'uscita'); if (C.d * (b - C.t) >= 0) return esci(C, salto ? b : C.t, C.q, 'traguardo');
}
export function candela(C, P, i) { C.i = i - STO + 1; tratto(C, P.c[i - 1], P.o[i], true); const s = strada(P.o[i], P.h[i], P.l[i], P.c[i]); for (let k = 1; k < 4; k++) tratto(C, s[k - 1], s[k]); if (i === STO + FUT - 1) scade(C, P.c[i]); }
export function scade(C, x) { if (C.stato === 'dentro') esci(C, x, C.q, 'tempo'); if (C.stato === 'attesa') { C.stato = 'fuori'; C.perche = 'mai'; } }
export const orar = (C, x) => C.r + (C.stato === 'dentro' ? C.q * C.d * (x - C.fill) / C.ru : 0);
export function apriColpo(p, tipo) { const C = colpo(p, tipo); if (C.stato === 'dentro') C.r -= C.costo; return C; }
export function gioca(p, P, da = STO) { const C = apriColpo(p, P.tipo); for (let i = da; i < STO + FUT && C.stato !== 'fuori'; i++) candela(C, P, i); return C; }
// le tre mosse mentre il tempo corre. L'uscita si può solo avvicinare
export const MOSSE = 3;
export function avvicina(C, s, x) { if (C.stato !== 'dentro' || C.d * (s - C.s) <= 1e-9 || C.d * (x - s) <= 0) return false; C.s = s; C.mosse++; return true; }
export function meta(C, x) { if (C.stato !== 'dentro' || C.q < .9) return false; const q = C.q; esci(C, x, .5, ''); C.q = q - .5; C.mosse++; return true; }
export function chiudi(C, x) { if (C.stato === 'attesa') { C.stato = 'fuori'; C.perche = 'tolto'; C.a = C.i; return true; } if (C.stato !== 'dentro') return false; C.presto = orar(C, x) > -.8 && orar(C, x) < .8 && C.mosse < 9; esci(C, x, C.q, 'mano'); return true; }

// ---------- i rivali: una regola sola, scritta per tutti; uscita a due passi medi, traguardo a tre, sempre il 2% di quello che hanno
export const RIVALI = {
  tendenza: { nome: 'Adele', colore: '#5fb7e8', breve: 'segue la tendenza', regola: 'Se l’ultimo prezzo è sopra la media di 50 candele punta verso l’alto, se è sotto punta verso il basso.', d: P => P.c[STO - 1] >= media(P.c.subarray(0, STO), 50)[STO - 1] ? 1 : -1 },
  contro: { nome: 'Bruno', colore: '#f08a5b', breve: 'va controcorrente', regola: 'Guarda le ultime 10 candele: se il prezzo è salito punta verso il basso, se è sceso punta verso l’alto.', d: P => P.c[STO - 1] >= P.c[STO - 11] ? -1 : 1 },
  moneta: { nome: 'La moneta', colore: '#ffd257', breve: 'testa su, croce giù', regola: 'Una moneta lanciata: testa verso l’alto, croce verso il basso. Non guarda niente.', d: (P, r) => r() < .5 ? 1 : -1 },
};
export function pianoRivale(k, P, r) { const e = P.c[STO - 1], d = RIVALI[k].d(P, r); return { d, modo: 'subito', e, s: e - d * 2 * P.atr, t: e + d * 3 * P.atr, rischio: 2 }; }

// ---------- il metodo: cinque cose che dipendono solo da chi gioca, mai da come va a finire
export const VOCI = {
  appoggio: ['Appoggio', 30, 'L’uscita sta dietro a una tua linea che il prezzo ha già toccato: due volte per linee e ritracciamenti, tre per livelli, zone e canali.'],
  misura: ['Misura', 20, 'Rischiare al massimo il 2% di quello che hai. Oltre il 5% il colpo non vale come metodo.'],
  respiro: ['Respiro', 15, 'L’uscita è lontana almeno un passo medio: più vicino, basta un tremolio per farti uscire.'],
  proporzione: ['Premio', 15, 'Il traguardo vale almeno una volta e mezza quello che rischi, ma è raggiungibile in 50 candele.'],
  pazienza: ['Pazienza', 20, 'Lasciare lavorare il piano: non chiudere a mano prima che sia successo qualcosa.'],
};
export function appoggio(p, L, P, Q = punte(P)) { let m = null; for (const l of L || []) { if (!valida(l, P, Q)) continue; for (const y of altezze(l, STO - 1)) { const a = p.d * (p.e - y), b = p.d * (y - p.s); if (a >= -.35 * P.atr && b > 0 && (!m || a < m.a)) m = { a, l, y }; } } return m; }
export function metodo(p, L, P, C) {
  const A = P.atr, r = abs(p.e - p.s), g = abs(p.t - p.e), v = {}; v.appoggio = appoggio(p, L, P) ? 30 : 0; v.misura = p.rischio <= 2 ? 20 : p.rischio <= 5 ? 8 : 0; v.respiro = r >= A * .999 && r <= A * 7 ? 15 : r >= A * .6 ? 7 : 0; v.proporzione = g > A * 12 ? 0 : g >= r * 1.495 ? 15 : g >= r * .995 ? 7 : 0; v.pazienza = C?.presto || C?.perche === 'tolto' ? 0 : 20;
  let tot = v.appoggio + v.misura + v.respiro + v.proporzione + v.pazienza; if (p.rischio > 5) tot = round(tot * .4); return { v, tot };
}
// che tipo di colpo era, dalle linee e dal piano
export const TIPO = { rottura: 'Rottura', rimbalzo: 'Rimbalzo', tendenza: 'Sulla linea di tendenza', canale: 'Canale', ritraccia: 'Ritracciamento', zona: 'Zona', libero: 'Senza appoggio' };
export function riconosci(p, L, P) { const a = appoggio(p, L, P); if (!a) return 'libero'; const t = a.l.t; if (t === 'canale' || t === 'ritraccia') return t; let di = 0, n = 0; for (let i = STO - 16; i < STO - 1; i++) { const H = altezze(a.l, i), y = H.reduce((m, h) => abs(h - a.y) < abs(m - a.y) ? h : m); if (p.d * (P.c[i] - y) < 0) di++; n++; } if (di / n > .55) return 'rottura'; return t === 'linea' ? 'tendenza' : t === 'zona' ? 'zona' : 'rimbalzo'; }
// lo stesso piano nella direzione opposta: è quello che avrebbe fatto la moneta una volta su due
export const specchio = p => p.modo === 'livello' ? null : { ...p, d: -p.d, s: 2 * p.e - p.s, t: 2 * p.e - p.t };

// ---------- la stagione
export const LIV = { facile: { m: 80, chi: 1, t: 'davanti alla moneta' }, medio: { m: 90, chi: 2, t: 'davanti alla moneta e a un altro rivale' }, difficile: { m: 95, chi: 3, t: 'davanti a tutti e tre' } };
export const soglia = (liv, grado) => min(98, LIV[liv].m + min(4, floor(grado / 3)));
// il terzo obiettivo cambia ogni stagione. f(storia) → [fatto, quanto, su quanto]; storia = [{passa, p, r, tipo, m, cap}]
const conta = (S, f) => S.filter(x => !x.passa && f(x)).length;
export const OBIETTIVI = [
  { id: 'giu', t: 'Tre colpi verso il basso', n: 3, f: S => conta(S, x => x.p.d < 0) },
  { id: 'passa', t: 'Passa almeno tre grafici', n: 3, f: S => S.filter(x => x.passa).length },
  { id: 'livello', t: 'Tre volte entra a un livello scelto', n: 3, f: S => conta(S, x => x.p.modo === 'livello') },
  { id: 'due', t: 'Un colpo che rende due volte il rischio', n: 1, f: S => conta(S, x => x.r >= 1.95) },
  { id: 'vario', t: 'Tre tipi di colpo diversi, tutti con appoggio', n: 3, f: S => new Set(S.filter(x => !x.passa && x.tipo !== 'libero').map(x => x.tipo)).size },
  { id: 'saldo', t: 'Mai sotto il 95% del capitale di partenza', n: 12, f: S => S.findIndex(x => x.cap < CAPITALE * .95) < 0 ? S.length : 0 },
  { id: 'pieno', t: 'Cinque colpi con il metodo a 100', n: 5, f: S => conta(S, x => x.m >= 100) },
  { id: 'su', t: 'Finisci con più soldi di quando hai cominciato', n: 1, f: S => S.length === GRAFICI && S.at(-1).cap > CAPITALE ? 1 : 0 },
];
export const obiettivo = n => OBIETTIVI[n % OBIETTIVI.length];
export function esito(s, liv, grado) { const T = s.storia, colpi = T.filter(x => !x.passa), m = colpi.length ? colpi.reduce((a, x) => a + x.m, 0) / colpi.length : 0, dietro = Object.keys(RIVALI).filter(k => s.riv[k] < s.cap - .005), o = obiettivo(s.ob), so = soglia(liv, grado), rov = s.cap <= CAPITALE * ROVINA, A = colpi.length >= MINIMO && m >= so - .001 && !rov, B = colpi.length >= MINIMO && dietro.includes('moneta') && dietro.length >= LIV[liv].chi && !rov, C = o.f(T) >= o.n; return { m, colpi: colpi.length, dietro, A, B, C, rov, vinta: A && B, stelle: A && B ? C ? 3 : 2 : A || B ? 1 : 0, r: colpi.reduce((a, x) => a + x.r, 0), so, o, no: o.f(T) }; }
export const punti = s => max(0, round(s.storia.reduce((a, x) => a + (x.passa ? 0 : x.m + clamp(x.r, -1.5, 3) * 30), 0)));

// ---------- il diario: medie con l'incertezza, e dire quando è troppo presto
export function conto(R) { const n = R.length; if (!n) return { n, m: 0, e: 0, v: 0 }; const m = R.reduce((a, x) => a + x, 0) / n, sd = sqrt(R.reduce((a, x) => a + (x - m) ** 2, 0) / max(1, n - 1)); return { n, m, sd, e: n > 1 ? 2 * sd / sqrt(n) : 0, v: R.filter(x => x > 0).length, servono: m ? Math.ceil((2 * sd / m) ** 2) : 0 }; }
export const giudizio = q => q.n < 20 ? 'poche' : abs(q.m) <= q.e ? 'forse' : q.m > 0 ? 'si' : 'no';

// ---------- scelta dei grafici: prima il mercato, poi il titolo, poi il primo pezzo non visto (mai uno che viene prima di uno già visto)
const SUE = /^(mio|bin|bce)$/;
export function pesca(r, SS, viste, filtro, gia = []) {
  const T = {}; for (const S of SS) { if (filtro === 'miei' ? !SUE.test(S.fonte) : filtro && filtro !== 'tutti' && S.tipo !== filtro) continue; const n = pezzi(S); let k = -1; for (let i = n - 1; i >= 0; i--) if (viste.has(S.id + '.' + i)) { k = i; break; } while (S.morti?.has(k + 1)) k++; if (k + 1 < n && !gia.includes(S.nome)) ((T[S.tipo] ??= {})[S.nome] ??= []).push([S, k + 1]); }
  const K = Object.keys(T); if (!K.length) { const L = SS.filter(S => (filtro === 'miei' ? SUE.test(S.fonte) : !filtro || filtro === 'tutti' || S.tipo === filtro) && pezzi(S)); if (!L.length) return null; for (let t = 0; t < 60; t++) { const S = r.pick(L), k = r.int(0, pezzi(S) - 1); if (!S.morti?.has(k)) return [S, k]; } return null; }
  const w = { azioni: 4, materie: 3, valute: 2.5, indici: 2, tassi: 1.2, cripto: 1.3 }; let x = r() * K.reduce((a, k) => a + (w[k] || 1), 0), t = K[0]; for (const k of K) { x -= w[k] || 1; if (x <= 0) { t = k; break; } } return r.pick(T[t][r.pick(Object.keys(T[t]))]);
}
export const restano = (SS, viste, f) => { let a = 0, b = 0; for (const S of SS) { if (f && f(S) === false) continue; const n = pezzi(S); for (let i = 0; i < n; i++) { if (S.morti?.has(i)) continue; b++; if (!viste.has(S.id + '.' + i)) a++; } } return [a, b]; };
export { rng };
