// Le regole del Gran maestro, senza disegno: si provano a migliaia con node (prova.mjs).
// Tutto lo stato è un oggetto JSON. Il caso decide chi si incontra e quando si muore; mai l'esito di ciò che si ordina: quello si vede prima.
import { NOMI, LET } from './testi.js';
export const TURNI = 32, ANNI = [1614, 1624, 1634, 1644, 1654, 1664, 1674, 1684, 1694, 1704, 1714, 1724, 1734, 1744, 1754, 1764, 1774, 1783, 1792, 1801, 1810, 1819, 1828, 1836, 1844, 1853, 1862, 1871, 1880, 1889, 1898, 1906, 1914];
export const epoca = s => Math.min(3, Math.floor(s.turno / 8));
export const CITTA = { londra: { n: 'Londra', x: 96, y: 114, p: ['banca', 'porto'], l: 'en' }, amsterdam: { n: 'Amsterdam', x: 150, y: 97, p: ['banca', 'tipografia'], l: 'nl' }, amburgo: { n: 'Amburgo', x: 204, y: 84, p: ['porto', 'tipografia'], l: 'de' }, stoccolma: { n: 'Stoccolma', x: 276, y: 32, p: ['corte', 'universita'], l: 'sv' }, varsavia: { n: 'Varsavia', x: 309, y: 107, p: ['corte', 'universita'], l: 'pl' }, parigi: { n: 'Parigi', x: 123, y: 152, p: ['corte', 'tipografia'], l: 'fr' }, ginevra: { n: 'Ginevra', x: 164, y: 187, p: ['banca', 'tipografia'], l: 'fr' }, praga: { n: 'Praga', x: 231, y: 130, p: ['universita', 'tipografia'], l: 'cs' }, vienna: { n: 'Vienna', x: 272, y: 163, p: ['corte', 'banca'], l: 'de' }, venezia: { n: 'Venezia', x: 217, y: 194, p: ['porto', 'tipografia'], l: 'it' }, napoli: { n: 'Napoli', x: 242, y: 246, p: ['universita', 'porto'], l: 'it' }, madrid: { n: 'Madrid', x: 77, y: 247, p: ['corte', 'universita'], l: 'es' }, lisbona: { n: 'Lisbona', x: 28, y: 272, p: ['porto', 'banca'], l: 'pt' } };
export const IDC = Object.keys(CITTA);
export const SEGRETI = ['nomi', 'cassa', 'cifra', 'case', 'libro', 'volto'];
// mestiere → dove rende
export const MEST = { banca: ['banca'], stampa: ['tipografia'], docente: ['universita'], corte: ['corte'], mercante: ['porto', 'banca'], medico: ['universita', 'corte'], notaio: ['banca', 'corte'], capitano: ['porto', 'corte'], teatro: ['corte', 'tipografia'] };
export const VIZI = ['gioco', 'lusso', 'vino', 'lingua'], INDOLI = ['prudente', 'ardito', 'severo', 'generoso'], REGOLE = ['cellule', 'doppia', 'comune', 'coperti', 'anzianita', 'perdono'];
export const DISEGNI = { sapere: { p: ['universita', 'tipografia'], tap: [2, 6, 11, 16], so: 1, idea: 'sapere' }, troni: { p: ['corte'], tap: [1, 2, 3, 3], so: 2, idea: 'potere' }, popoli: { p: ['tipografia', 'porto', 'universita'], tap: [1, 3, 5, 6], so: 2, idea: 'liberta' }, oro: { p: ['banca', 'porto'], tap: [3, 8, 14, 20], so: 1, idea: 'denaro' } };
export const SIMBOLI = ['airone', 'lanterna', 'chiave', 'melograno'], RITI = ['racconto', 'ceralacca', 'offerte'];
export const POSTI = [5, 4, 3];   // quanti ne porta ogni gradino, dal basso
const LIV = { facile: { inf: .8, rit: 2, oro: 7, d: 0, corr: 1.5 }, medio: { inf: 1, rit: 1, oro: 5, d: 0, corr: 2 }, difficile: { inf: 1.25, rit: 1, oro: 4, d: 1, corr: 2.6 } };
export const lv = s => LIV[s.liv] || LIV.facile;
// caso ripetibile: il seme vive nello stato
export function caso(s) { s.rs = (s.rs + 0x6D2B79F5) | 0; let t = Math.imul(s.rs ^ (s.rs >>> 15), 1 | s.rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
export const intero = (s, a, b) => a + Math.floor(caso(s) * (b - a + 1)), pesca = (s, L) => L[Math.floor(caso(s) * L.length)], mescola = (s, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = intero(s, 0, i); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export const chi = (s, id) => s.G.find(p => p.id === id), ha = (s, r) => s.regole.includes(r), dist = (a, b) => Math.hypot(CITTA[a].x - CITTA[b].x, CITTA[a].y - CITTA[b].y);
export const inCitta = (s, c) => s.G.filter(p => p.c === c && !p.preso);
const cl = (v, a = 0, b = 10) => Math.max(a, Math.min(b, v));

// ——— sapere e gradi ———
export const quanti = p => Object.values(p.sa).reduce((a, v) => a + (v === 1 ? 1 : .5), 0);
export const grado = p => { const n = quanti(p); return n >= 2.5 ? 3 : n > 0 ? 2 : 1; };
export const posto = (s, g) => POSTI[g - 1] - s.G.filter(p => grado(p) === g).length;
const amato = (s, p) => p.leg?.t === 'amore' ? chi(s, p.leg.id) : null;
// chi conosce chi: la stessa città, chi ha presentato chi, i gradi alti fra loro, chi tiene il registro
export function conosce(s, p) { const o = new Set(), g = grado(p); for (const q of s.G) { if (q === p) continue; if (q.id === p.da || q.da === p.id || p.leg?.id === q.id || p.sa.nomi === 1 || g === 3 && grado(q) > 1 || q.c === p.c && !ha(s, 'cellule')) o.add(q.id); } return o; }
// chi sa una cosa: in proprio, o perché chi ama gliel'ha detta
export function sanno(s, f) {
  const di = p => f.t === 'segreto' ? p.sa[f.k] === 1 : f.t === 'casa' ? p.c === f.k || p.sa.case === 1 || grado(p) === 3 : f.t === 'persona' ? p.id !== f.k && conosce(s, p).has(f.k) : f.t === 'opera' ? p.id === f.k || p.c === f.c || grado(p) === 3 : false;
  return s.G.filter(p => (f.t !== 'persona' || p.id !== f.k) && (di(p) || (a => a && a.id !== f.k && di(a))(amato(s, p)))).map(p => p.id);
}
// un segreto lavora per l'ordine se il suo sigillo è intero e qualcuno, oltre a chi guida, lo custodisce
export const attivo = (s, k) => !s.seg[k].r && !s.seg[k].perso;
export const custodi = (s, k) => s.G.filter(p => p.sa[k] && !p.preso);
export const tiene = (s, p, k) => attivo(s, k) && !!p.sa[k] && (p.sa[k] === 1 || s.G.some(q => q !== p && !q.preso && q.sa[k] && q.sa[k] !== 1 && q.sa[k] !== p.sa[k]));
export const rotti = s => SEGRETI.filter(k => s.seg[k].r).length;
export const MAXROTTI = 4;

// ——— nascita ———
export function persona(s, o = {}) {
  const c = o.c || pesca(s, IDC), f = o.f ?? caso(s) < .45, N = NOMI[CITTA[c].l], usati = s.usati, m = o.m || (caso(s) < .7 ? pesca(s, Object.keys(MEST).filter(k => MEST[k].some(q => CITTA[c].p.includes(q)))) : pesca(s, Object.keys(MEST)));
  let n, g = 0; do { n = pesca(s, N[f ? 0 : 1]); } while (usati.includes(n) && g++ < 30); if (usati.push(n) > 24) usati.shift(); g = 0; let cg; do { cg = pesca(s, N[2]); } while (s.G.some(q => q.cg === cg) && g++ < 20);
  return { id: ++s.nid, n, cg, f, c, o: c, m, eta: o.eta ?? intero(s, 20, 30), seme: intero(s, 1, 99999), amb: pesca(s, [0, 0, 1, 1, 1, 2, 2]), viz: caso(s) < .5 ? pesca(s, VIZI) : '', idea: pesca(s, ['sapere', 'potere', 'liberta', 'denaro']), fede: 6, sa: {}, att: 0, da: 0, leg: null, ind: [], spia: null, dal: s.turno, tort: {}, fine: intero(s, 64, 84), mio: '' };
}
export function nuova({ seme, liv = 'facile' }) {
  const s = { rs: seme | 0, liv, turno: 0, sig: 3, oro: LIV[liv]?.oro ?? 5, nid: 0, G: [], usati: [], seg: Object.fromEntries(SEGRETI.map(k => [k, { r: 0, perso: 0 }])), sosp: Object.fromEntries(IDC.map(c => [c, 0])), op: Object.fromEntries(IDC.map(c => [c, 0])), opere: [], sal: { f: 3, c: [], fino: 0 }, fughe: [], cron: [], regole: [], coda: [], corso: [], viste: [], morti: [], tappe: [], erede: 0, prep: 0, prove: [], scoperte: 0, ombra: 0, rivolte: {}, patto: 0, dis: '', sim: '', rito: '', cif: null, scheda: [] };
  const m = persona(s, { c: pesca(s, ['venezia', 'praga', 'amsterdam', 'ginevra']), eta: 41 }); s.M = { ...m, ind: pesca(s, INDOLI), fine: 41 + 34 + intero(s, 0, 6), nr: 1 }; s.sede = m.c; s.fond = m.n + ' ' + m.cg; s.sal.c = mescola(s, IDC.filter(c => c !== m.c)).slice(0, 2);
  return s;
}
// si comincia con tre persone: una certa, una ambiziosa, una con un vizio
export function fonda(s, dis, sim, rito) {
  Object.assign(s, { dis, sim, rito }); const p = DISEGNI[dis].p, vic = IDC.filter(c => c !== s.sede && CITTA[c].p.some(q => p.includes(q))).sort((a, b) => dist(a, s.sede) - dist(b, s.sede)), giusto = c => pesca(s, Object.keys(MEST).filter(k => MEST[k].some(q => CITTA[c].p.includes(q) && p.includes(q))));
  const A = persona(s, { c: vic[0], m: giusto(vic[0]), eta: 38 }), B = persona(s, { c: vic[1], m: giusto(vic[1]), eta: 27 }), C = persona(s, { c: s.sede, eta: 31 });
  Object.assign(A, { amb: 0, viz: '', fede: 8, fine: 72 }); Object.assign(B, { amb: 2, viz: '', fede: 6 }); Object.assign(C, { amb: 1, viz: pesca(s, ['gioco', 'lusso']), fede: 6 }); for (const q of [A, B, C]) { q.idea = DISEGNI[dis].idea; s.G.push(q); }
  A.sa.libro = 1; indizio(s, A, 'antico', 1); indizio(s, B, 'amb2', 1); indizio(s, C, 'viz_' + C.viz, 1); s.coda.push({ k: 'epoca', n: 0 }); return s;
}
export function indizio(s, p, k, c = 0, v = '') { if (p.ind.some(i => i.k === k && i.v === v && s.turno - i.t < 3)) return; p.ind.push({ k, c, t: s.turno, v }); if (p.ind.length > 9) p.ind.splice(p.ind.findIndex(i => !i.c) < 0 ? 0 : p.ind.findIndex(i => !i.c), 1); }
export function torto(s, p, m, q) { p.fede = cl(p.fede - q); p.tort[m] = (p.tort[m] || 0) + q; }
export const bene = (p, q) => { p.fede = cl(p.fede + q); const m = movente(p); if (m) p.tort[m] = Math.max(0, p.tort[m] - q); };
export const movente = p => Object.entries(p.tort).filter(x => x[1] > .2).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

// ——— l'opera: la forza e la difficoltà si vedono prima ———
export const adatta = (s, c) => CITTA[c].p.some(q => DISEGNI[s.dis].p.includes(q));
export const alposto = p => MEST[p.m].some(q => CITTA[p.c].p.includes(q));
export function forza(s, p) {
  const V = [['chi', 1 + grado(p)]], D = DISEGNI[s.dis].p, C = CITTA[p.c].p; if (MEST[p.m].some(q => C.includes(q) && D.includes(q))) V.push(['mestiere', 2]); if (tiene(s, p, 'libro')) V.push(['libro', 2]); if (tiene(s, p, 'volto')) V.push(['volto', 1]);
  const h = Math.min(ha(s, 'cellule') ? 1 : 2, inCitta(s, p.c).length - 1); if (h > 0) V.push(['aiuto', h]); if (MEST[s.M.m].some(q => C.includes(q) && D.includes(q))) V.push(['maestro', 1]); if (s.M.ind === 'ardito') V.push(['ardito', 1]); if (epoca(s) === 1 && C.includes('tipografia') && D.includes('tipografia')) V.push(['stampa', 1]); if (s.rivolte[p.c]) V.push(['rivolta', 2]); if (p.idea === DISEGNI[s.dis].idea) V.push(['idea', 1]);
  const N = [['tempi', 4 + epoca(s) + lv(s).d]]; const so = Math.floor(s.sosp[p.c] / 4); if (so) N.push(['sospetto', so]); if (s.seg.libro.r) N.push(['librorotto', 2]); if (s.sal.c.includes(p.c) && !s.patto && s.sal.f >= 5) N.push(['salice', 1]);
  const f = V.reduce((a, x) => a + x[1], 0), d = N.reduce((a, x) => a + x[1], 0); return { V, N, f, d, ok: f >= d, due: f >= d + 2 };
}
export const copie = s => s.opere.filter(o => o.c.length > 1).length;
export function misura(s) { return s.dis === 'sapere' ? copie(s) : s.dis === 'oro' ? IDC.reduce((a, c) => a + s.op[c], 0) : IDC.filter(c => s.op[c] >= 3).length; }
export const meta = s => DISEGNI[s.dis].tap[epoca(s)];
export function puoOpera(s, p) { if (!adatta(s, p.c)) return 'luogo'; if (s.fatte?.includes(p.c)) return 'fatta'; if (s.dis !== 'sapere' && s.op[p.c] >= 4) return 'piena'; return forza(s, p).ok ? '' : 'forza'; }
export const sospOpera = (s, p) => Math.max(0, DISEGNI[s.dis].so + (epoca(s) === 1 && CITTA[p.c].p.includes('tipografia') && s.dis !== 'oro' ? 1 : 0) + (s.M.ind === 'ardito' ? 1 : 0) - (p.m === 'teatro' ? 1 : 0));
export function dovecopia(s, c) { const o = s.opere.find(o => o.c.length < 2); return o ? IDC.filter(x => x !== o.c[0] && inCitta(s, x).length && adatta(s, x)).sort((a, b) => (a === c ? -1 : 0) - (b === c ? -1 : 0) || s.sosp[a] - s.sosp[b])[0] : null; }
export function opera(s, p) {
  if (puoOpera(s, p) || !spendi(s)) return null; const F = forza(s, p), q = F.due ? 2 : 1, c = p.c, prima = misura(s); s.sosp[c] = cl(s.sosp[c] + sospOpera(s, p)); (s.fatte ||= []).push(c); p.fatto = (p.fatto || 0) + 1; bene(p, .5); (s.prove ||= []).push({ t: 'opera', k: p.id, c, turno: s.turno }); let testo = '';
  if (s.dis === 'sapere') { const n = s.opere.length, o = { i: n, c: [c] }; s.opere.push(o); if (q === 2) { const d = IDC.filter(x => x !== c && inCitta(s, x).length && adatta(s, x)).sort((a, b) => s.sosp[a] - s.sosp[b])[0]; if (d) o.c.push(d); } testo = o.c.length > 1 ? 'doppia' : 'una'; }
  else s.op[c] = Math.min(4, s.op[c] + q);
  return { c, q, testo, prima, dopo: misura(s) };
}
// l'azione propria di ogni disegno
export function puoSpeciale(s) {
  if (s.dis === 'sapere') { const o = s.opere.filter(o => o.c.length < 2); return o.length && IDC.some(x => x !== o[0].c[0] && inCitta(s, x).length && adatta(s, x)) ? '' : o.length ? 'loggia' : 'nulla'; }
  if (s.dis === 'troni') return IDC.some(c => s.op[c] >= 2 && s.sosp[c] >= 3) ? '' : 'nulla'; if (s.dis === 'popoli') return epoca(s) < 1 ? 'presto' : IDC.some(c => s.op[c] === 2) ? '' : 'nulla'; return misura(s) < 4 ? 'nulla' : IDC.some(c => s.sosp[c] >= 3) ? '' : 'quiete';
}
export function speciale(s) {
  if (puoSpeciale(s) || !spendi(s)) return null; const T = [];
  if (s.dis === 'sapere') { for (const o of s.opere.filter(o => o.c.length < 2).slice(0, 2)) { const d = IDC.filter(x => x !== o.c[0] && inCitta(s, x).length && adatta(s, x)).sort((a, b) => s.sosp[a] - s.sosp[b])[0]; if (d) { T.push([o.c[0], d]); o.c.push(d); } } }
  else if (s.dis === 'troni') { for (const c of IDC) if (s.op[c] >= 2) { T.push([c]); s.sosp[c] = cl(s.sosp[c] - 4); } }
  else if (s.dis === 'popoli') { for (const c of IDC.filter(c => s.op[c] === 2).slice(0, 2)) { s.op[c] = 3; s.sosp[c] = cl(s.sosp[c] + 3); T.push([c]); } }
  else { const c = IDC.filter(c => s.op[c] > 0).sort((a, b) => s.op[a] - s.op[b])[0]; s.op[c]--; for (const x of IDC) s.sosp[x] = cl(s.sosp[x] - 3); T.push([c]); }
  return T;
}

// ——— le mosse ———
export function spendi(s, n = 1) { if (s.sig < n) return false; s.sig -= n; return true; }
// la strada delle lettere: si sa prima se verranno lette
export const soglia = s => [5, 4, 5, 4][epoca(s)];
export const letta = (s, c) => c !== s.sede && s.sosp[c] >= soglia(s) && !(attivo(s, 'cifra') && inCitta(s, c).some(p => tiene(s, p, 'cifra')));
const spedisci = (s, c) => { if (!letta(s, c)) return false; s.sosp[c] = cl(s.sosp[c] + 1); return true; };
export function puoAffidare(s, p, k, meta) { if (p.preso) return 'preso'; if (p.sa[k] === 1) return 'sa'; if (s.seg[k].r || s.seg[k].perso) return 'rotto'; const g = grado(p), h = grado({ sa: { ...p.sa, [k]: meta ? .5 : 1 } }); return h > g && posto(s, h) < 1 ? 'pieno' : ''; }
export function affida(s, p, k, meta = false) {
  if (puoAffidare(s, p, k, meta) || !spendi(s)) return null; const g = grado(p), lato = meta ? s.G.some(q => q.sa[k] === .4) ? .6 : .4 : 1; p.sa[k] = lato; p.att = 0; bene(p, meta ? 1 : 1.5); const off = [];
  for (const q of s.G) if (q !== p && q.amb === 2 && grado(q) <= grado(p) && q.dal < p.dal) { torto(s, q, 'orgoglio', 1); indizio(s, q, 'sorpasso', 1, p.n); off.push(q.id); }
  if (ha(s, 'anzianita') && s.turno - p.dal < 2) for (const q of s.G) if (q !== p && q.dal < p.dal) torto(s, q, 'orgoglio', 1); return { su: grado(p) > g, off, letta: spedisci(s, p.c) };
}
export const costoVia = (s, c) => (s.M.m === 'mercante' ? 0 : 1) + (inCitta(s, c).length || s.op[c] ? 0 : 1);
export function manda(s, p, c) { const k = costoVia(s, c); if (p.preso || p.c === c || s.oro < k || !spendi(s)) return null; s.oro -= k; const l = spedisci(s, p.c); p.da_ = p.c; p.c = c; if (p.leg?.t === 'amore' && chi(s, p.leg.id)?.c !== c) torto(s, p, 'amore', .5); return { k, letta: l }; }
export const costoCambia = s => (s.sim === 'chiave' ? 0 : 2) - (s.M.m === 'notaio' && s.sim !== 'chiave' ? 1 : 0);
export function cambia(s, k, tieni) { const o = costoCambia(s); if (s.oro < o || !spendi(s)) return null; s.oro -= o; const era = s.seg[k].r; s.seg[k] = { r: 0, perso: 0 }; const fuori = []; for (const p of s.G) if (p.sa[k] && !tieni.includes(p.id)) { delete p.sa[k]; torto(s, p, 'orgoglio', (p.amb ? 1.5 : .8) * (ha(s, 'doppia') ? .3 : 1)); indizio(s, p, 'escluso', 1, k); fuori.push(p.id); } return { era, fuori }; }
export const COSTOQUIETA = 2;
export function acquieta(s, c) { if (s.oro < COSTOQUIETA || !s.sosp[c] || !spendi(s)) return null; s.oro -= COSTOQUIETA; const p = s.sosp[c]; s.sosp[c] = cl(p - 4); return { p, d: s.sosp[c] }; }
export const nTrappola = s => 3 + (s.M.m === 'teatro' ? 1 : 0) + (epoca(s) > 1 ? 1 : 0);
export function trappola(s, L) { if (L.length < 2 || L.length > nTrappola(s) || s.trap || !spendi(s)) return false; s.trap = { L: [...L], turno: s.turno }; return true; }
// una sera insieme: chi ascolta bene capisce molto, ma chi mente mente anche a tavola
export function sera(s, p) {
  if (p.preso || p.sera === s.turno || !spendi(s)) return null; p.sera = s.turno; const m = p.spia ? 'spia' : p.fede >= 6.5 ? 'saldo' : p.fede >= 4.2 ? 'tiepido' : 'lontano', mv = movente(p); if (!p.spia) bene(p, s.sim === 'lanterna' ? 2 : 1); else p.spia.sera = (p.spia.sera || 0) + 1;
  if (m === 'spia') indizio(s, p, 'domande', 0); else if (m === 'saldo') indizio(s, p, 'saldo', 0); else indizio(s, p, 'cruccio_' + (mv || 'nulla'), 1); if (p.viz && !p.ind.some(i => i.k === 'viz_' + p.viz)) indizio(s, p, 'viz_' + p.viz, 1); if (!p.ind.some(i => /^amb/.test(i.k))) indizio(s, p, 'amb' + p.amb, 1); return { m, mv };
}
export function prepara(s, p) { if (p.preso || s.erede === p.id && s.prep || !spendi(s)) return false; s.erede = p.id; s.prep = 1; bene(p, 1); const off = []; for (const q of s.G) if (q !== p && q.amb === 2 && grado(q) === 3) { torto(s, q, 'orgoglio', 1); indizio(s, q, 'nonerede', 1, p.n); off.push(q.id); } return { off }; }
// chi se ne va porta con sé un segreto da vendere: chi cambia prima i segreti non perde nulla
export function via(s, p, come) {
  s.G = s.G.filter(q => q !== p); if (s.erede === p.id) s.erede = s.prep = 0; if (s.trap) s.trap.L = s.trap.L.filter(i => i !== p.id); const L = []; for (const q of s.G) { if (q.leg?.id === p.id) { if (come !== 'morte') { torto(s, q, 'amore', 3); indizio(s, q, 'lutto', 1, p.n); } else indizio(s, q, 'vedovo', 1, p.n); q.leg = null; } if (q.da === p.id && come !== 'morte' && !p.spia) { torto(s, q, come === 'buio' ? 'paura' : 'orgoglio', .7); L.push(q.id); } }
  s.passati = [...(s.passati || []), { n: p.n + ' ' + p.cg, come, a: ANNI[s.turno] }].slice(-60); return L;
}
export function congeda(s, p) { if (p.preso || !spendi(s)) return null; const era = !!p.spia, k = SEGRETI.find(k => p.sa[k] === 1 && attivo(s, k)); const vende = k && (era || p.fede < 5); if (vende) rompi(s, k, 'salice'); if (!era) for (const q of s.G) if (q !== p && conosce(s, q).has(p.id)) torto(s, q, 'paura', ha(s, 'perdono') ? 1 : .6); via(s, p, 'congedo'); if (era) s.scoperte++; return { era, k: vende ? k : '' }; }
export function rompi(s, k, da) { if (!s.seg[k].r) s.seg[k].r = s.turno + 1, s.seg[k].da = da; }

// ——— avvicinare qualcuno: tre persone, un modo, una prova ———
export const FATTI = ['nascita', 'maestro', 'arrivo', 'motivo'];
// ogni passaggio qualcuno bussa: la prima prova d'ingresso non consuma sigilli
export const puoCercare = s => s.G.length >= 12 || posto(s, 1) < 1 ? 'pieno' : s.bussa === s.turno + 1 && s.sig < 1 ? 'sigilli' : '';
export function candidati(s) {
  if (puoCercare(s)) return null; if (s.bussa !== s.turno + 1) s.bussa = s.turno + 1; else spendi(s); const n = attivo(s, 'nomi') && custodi(s, 'nomi').some(p => tiene(s, p, 'nomi')) ? 3 : 2, L = [], D = DISEGNI[s.dis].p; let g = 0;
  while (L.length < n && g++ < 40) { const vicine = IDC.filter(c => inCitta(s, c).length || c === s.sede), c = L.length ? pesca(s, IDC) : pesca(s, vicine), buoni = Object.keys(MEST).filter(k => MEST[k].some(q => CITTA[c].p.includes(q) && D.includes(q))); if (g < 25 && (L.some(x => x.p.c === c) || s.sosp[c] > 7)) continue; const p = persona(s, { c, m: L.length < 2 && buoni.length ? pesca(s, buoni) : undefined }), pr = [.12, .26, .22, .26][epoca(s)] * lv(s).inf * (s.turno < 2 ? 0 : 1), inf = caso(s) < pr; p.spia = inf ? { da: s.turno, per: caso(s) < .6 ? 'salice' : 'polizia', inf: 1, passi: 0 } : null; if (inf) { p.fede = 5; } const F = mescola(s, FATTI), bravo = inf && caso(s) < .3 ? 1 : 0; L.push({ p, bravo, falsi: inf ? F.slice(0, bravo ? 1 : 2) : [], aperta: inf && !bravo || caso(s) < .22, seme: intero(s, 1, 9999), sapu: n === 3 }); }
  s.rec = { L, i: -1, modo: '', pressa: [], fase: 'scelta' }; return s.rec;
}
export const MODI = { conoscente: { oro: 0, fede: .5 }, bisogno: { oro: 1, fede: 1.5 }, idea: { oro: 0, fede: 1 } };
export function puoModo(s, c, m) { return m === 'conoscente' ? s.G.some(q => q.c === c.p.c && !q.preso) : m === 'bisogno' ? s.oro >= 1 : true; }
// la prova dice tre cose diverse secondo il rito
export function reazione(c, leva) { const p = c.p; if (p.spia && !c.bravo) return 'pronta'; if (leva === 'denaro') return ['gioco', 'lusso'].includes(p.viz) || p.idea === 'denaro' ? 'cede' : 'ferma'; if (leva === 'minaccia') return p.amb === 0 ? 'trema' : 'ferma'; return p.amb === 2 ? 'cede' : p.viz === 'lingua' || p.viz === 'vino' ? 'parla' : 'ferma'; }
export function accogli(s, si) {
  const R = s.rec, c = R.L[R.i], p = c.p; s.rec = null; if (!si) return { si: 0, era: !!p.spia }; const M = MODI[R.modo]; s.oro -= M.oro; p.dal = s.turno; if (!p.spia) { p.fede = cl(5 + M.fede + (s.sim === 'melograno' ? 1 : 0) + (p.idea === DISEGNI[s.dis].idea ? 1 : 0)); if (R.modo === 'bisogno' && !p.viz && caso(s) < .4) p.viz = 'lusso'; }
  if (R.modo === 'conoscente') { const q = s.G.find(q => q.c === p.c && !q.preso); p.da = q?.id || 0; if (q && !q.leg && !p.spia && caso(s) < .15) { p.leg = { id: q.id, t: 'parente' }; q.leg = { id: p.id, t: 'parente' }; } } indizio(s, p, 'modo_' + R.modo, 1); if (c.sapu) indizio(s, p, 'amb' + p.amb, 1);
  if (s.rito === 'offerte') for (const l of R.pressa) { const r = reazione(c, l); if (r !== 'pronta') { if (l === 'denaro' && r === 'cede' && p.viz) indizio(s, p, 'viz_' + p.viz, 1); if (l === 'lusinga' && r === 'cede') indizio(s, p, 'amb2', 1); } } s.G.push(p); return { si: 1, p };
}

// ——— il tempo passa ———
const nota = (s, o) => { s.corso.push(o); if (o.t) s.cron.push({ a: ANNI[s.turno], ...o }); };
export function reddito(s) { let v = 1 + (s.M.m === 'banca' ? 1 : 0), n = 0; const V = [['base', v]]; if (attivo(s, 'cassa')) for (const p of s.G) if (n < 2 && tiene(s, p, 'cassa')) { const q = CITTA[p.c].p.includes('banca') ? 2 : 1; V.push([p.id, q]); v += q; n++; } if (s.dis === 'oro' && misura(s) >= 4) { const q = Math.min(3, Math.floor(misura(s) / 5) + 1); V.push(['capitale', q]); v += q; } if (s.seg.cassa.r) { V.push(['cassarotta', -1]); v--; } if (ha(s, 'comune')) { V.push(['comune', -1]); v--; } return { v, V }; }
export function passa(s) {
  s.corso = []; const ep = epoca(s), O = reddito(s); s.oro = cl(s.oro + O.v, 0, 30); nota(s, { k: 'conti', v: O.v }); s.fatte = [];
  // fedeltà: ogni passo indietro ha una ragione, e la ragione lascia un indizio
  for (const p of s.G) {
    if (p.preso) continue; p.att++; const g = grado(p), sop = (p.amb === 2 ? 2 : p.amb === 1 ? 3 : 99) + (ha(s, 'anzianita') ? 2 : 0) - (s.M.ind === 'severo' ? 1 : 0); if (g < 3 && p.att > sop) { torto(s, p, 'orgoglio', p.amb === 2 ? 1.6 : 1); indizio(s, p, 'attesa', p.fede < 4 ? 1 : 0); }
    if (alposto(p)) p.fede = cl(p.fede + .3); else if (p.amb) torto(s, p, 'orgoglio', .4);
    if (['gioco', 'lusso', 'vino'].includes(p.viz) && !ha(s, 'comune') && caso(s) < .38) { torto(s, p, 'denaro', 1.3); indizio(s, p, 'debiti_' + p.viz, 0); }
    if (s.sosp[p.c] >= 6 && p.m !== 'capitano') { torto(s, p, 'paura', 1); indizio(s, p, 'paura', 0); }
    if (s.dis === 'oro' && s.op[p.c] >= 3 && (p.viz || p.idea === 'denaro')) { torto(s, p, 'denaro', .6); indizio(s, p, 'conta', 0); } if (s.dis === 'troni' && g < 2 && p.idea === 'liberta') torto(s, p, 'idee', .5);
    if (!ha(s, 'coperti') && !movente(p)) p.fede = cl(p.fede + .25); if (s.M.ind === 'generoso') p.fede = cl(p.fede + .2); if (inCitta(s, p.c).some(q => q !== p && q.sa.volto === 1)) p.fede = cl(p.fede + .2);
  }
  // chi è arrivato al fondo cambia padrone
  for (const p of s.G) if (!p.spia && !p.preso && p.fede <= lv(s).corr && s.G.filter(q => q.spia).length < 3) { p.spia = { da: s.turno, per: caso(s) < .6 && !s.patto ? 'salice' : 'polizia', m: movente(p) || 'orgoglio', passi: 0 }; p.doppio = 0; indizio(s, p, 'calma', 0); }
  // legami
  for (const c of IDC) { const L = inCitta(s, c).filter(p => !p.leg); if (L.length > 1 && caso(s) < .16) { const [a, b] = L; a.leg = { id: b.id, t: 'amore' }; b.leg = { id: a.id, t: 'amore' }; indizio(s, a, 'amore', 1, b.n); indizio(s, b, 'amore', 1, a.n); nota(s, { k: 'amore', p: a.id, q: b.id, c }); } }
  // le fughe: ognuna dice che cosa si è saputo, e quindi chi poteva dirlo
  for (const p of s.G.filter(p => p.spia && !p.preso)) { const w = p.spia; if (s.turno - w.da < lv(s).rit - (w.inf && s.turno > w.da ? 1 : 0) || caso(s) < .12) continue; const am = amato(s, p), K = SEGRETI.filter(k => attivo(s, k) && (p.sa[k] === 1 || am?.sa[k] === 1)), Q = [...conosce(s, p)].map(i => chi(s, i)).filter(q => q && !q.spia && !q.noto && !(ha(s, 'coperti') && grado(q) > 1)), op = s.prove.filter(o => o.turno === s.turno && sanno(s, o).includes(p.id) && chi(s, o.k) && !chi(s, o.k).spia); let f;
    if (K.length && w.passi > 0) f = { t: 'segreto', k: pesca(s, K) }; else if (op.length && caso(s) < .5) f = pesca(s, op); else if (Q.length) f = { t: 'persona', k: pesca(s, Q).id }; else if (K.length) f = { t: 'segreto', k: pesca(s, K) }; else { const C = IDC.filter(c => inCitta(s, c).length && sanno(s, { t: 'casa', k: c }).includes(p.id)); f = { t: 'casa', k: C[0] || p.c }; }
    w.passi++; fuga(s, f, p); }
  if (s.patto) s.sal.f = Math.min(s.sal.f, 3); salice(s); avversario(s);
  // il tempo dei corpi
  for (const p of [...s.G]) { p.eta += ANNI[s.turno + 1] - ANNI[s.turno]; if (p.eta >= p.fine) { if (p.preso) s.presi = (s.presi || []).filter(i => i !== p.id); nota(s, { k: 'morte', n: p.n, cg: p.cg, eta: p.eta, seme: p.seme, f: p.f, c: p.c, t: 1, sa: SEGRETI.filter(k => p.sa[k]) }); via(s, p, 'morte'); } else if (p.eta >= p.fine - 10) indizio(s, p, 'malato', 1); }
  const dm = ANNI[s.turno + 1] - ANNI[s.turno]; s.M.eta += dm; if (s.trap) s.trap.pronta = 1;
  // decadenza delle corti senza nessuno di peso
  if (s.dis === 'troni') for (const c of IDC) if (s.op[c] && !inCitta(s, c).length) { s.op[c]--; nota(s, { k: 'corte', c }); }
  for (const c of IDC) { let d = 1; if (inCitta(s, c).some(p => tiene(s, p, 'case'))) d++; if (s.sim === 'airone' && !(s.prove || []).some(o => o.turno === s.turno && o.c === c)) d++; if (s.M.ind === 'prudente' && c === s.sede) d++; if (s.dis === 'popoli' && s.op[c] >= 3) d--; const min = ep === 3 && s.scheda.includes(c) ? 2 : 0; s.sosp[c] = cl(s.sosp[c] - d, Math.min(min, s.sosp[c])); if (s.sosp[c] >= 5 && ep === 3 && !s.scheda.includes(c)) s.scheda.push(c); }
  for (const p of s.G) if (p.doppio) { if (p.per === 'polizia') for (const c of IDC) s.sosp[c] = cl(s.sosp[c] - 1); else s.sal.f = Math.max(0, s.sal.f - 1); } s.prove = s.prove.filter(o => s.turno - o.turno < 2);
  s.turno++; apri(s);
}
// tre notizie piccole della stessa specie ne fanno una grande: il segreto si rompe anche se nessuno l'ha venduto
export const VOCI3 = 3;
export function fuga(s, f, p) { const L = sanno(s, f); if (!L.includes(p.id)) L.push(p.id); s.fughe.push({ ...f, a: ANNI[s.turno], turno: s.turno, chi: L, n: f.t === 'persona' || f.t === 'opera' ? chi(s, f.k).n + ' ' + chi(s, f.k).cg : '', da: p.spia.per }); if (s.fughe.length > 14) s.fughe.shift(); const i = s.fughe.at(-1); if (f.t === 'segreto') rompi(s, f.k, p.spia.per); if (f.t === 'persona') { const q = chi(s, f.k); q.noto = 1; s.sosp[q.c] = cl(s.sosp[q.c] + 2); } if (f.t === 'casa') s.sosp[f.k] = cl(s.sosp[f.k] + 3); if (f.t === 'opera') s.sosp[f.c] = cl(s.sosp[f.c] + 2); const g = { casa: 'case', persona: 'nomi', opera: 'libro' }[f.t]; if (g && !s.seg[g].r) { s.seg[g].n = (s.seg[g].n || 0) + 1; if (s.seg[g].n >= VOCI3) { rompi(s, g, p.spia.per); i.poi = g; } } nota(s, { k: 'fuga', f: { ...i }, t: 1 }); }
// l'ordine rivale fa le stesse cose, e reagisce a dove si è forti
function salice(s) {
  const S = s.sal; if (S.fino) return; if (S.f <= 0) { S.fino = s.turno + 1; S.c = []; nota(s, { k: 'salice', m: 'fine', t: 1 }); return; } if (s.patto) return; S.f = Math.min(10, S.f + .34); const mie = IDC.filter(c => s.op[c] || s.opere.some(o => o.c.includes(c))).sort((a, b) => s.op[b] - s.op[a]), deb = s.G.filter(p => !p.spia && !p.preso && p.fede <= 5 && p.amb && S.c.some(c => dist(c, p.c) < 70)).sort((a, b) => a.fede - b.fede)[0], m = S.uma = ((S.uma || 0) + 1) % 3;
  if (m === 1 && S.c.length < 6) { const c = IDC.filter(c => !S.c.includes(c)).sort((a, b) => (mie.includes(b) - mie.includes(a)) || Math.min(...S.c.map(x => dist(x, a))) - Math.min(...S.c.map(x => dist(x, b))))[0]; if (c) { const da = [...S.c].sort((a, b) => dist(a, c) - dist(b, c))[0]; S.c.push(c); nota(s, { k: 'salice', m: 'apre', c, da }); return; } }
  if (m === 2 && deb) { torto(s, deb, 'orgoglio', .8); indizio(s, deb, 'corteggiato', 0); nota(s, { k: 'salice', m: 'corteggia', c: deb.c, da: [...S.c].sort((a, b) => dist(a, deb.c) - dist(b, deb.c))[0], p: deb.id }); return; }
  const c = S.c.find(c => mie.includes(c) && !inCitta(s, c).some(p => tiene(s, p, 'libro'))); if (c && s.dis !== 'sapere' && s.op[c] && S.f >= 4) { s.op[c]--; nota(s, { k: 'salice', m: 'contende', c }); return; }
  const d = S.c.filter(c => inCitta(s, c).length).sort((a, b) => s.sosp[b] - s.sosp[a])[0]; if (d) { s.sosp[d] = cl(s.sosp[d] + 2); nota(s, { k: 'salice', m: 'denuncia', c: d }); }
}
const vicino = (s, c) => IDC.filter(x => x !== c).sort((a, b) => dist(a, c) - dist(b, c));
function avversario(s) {
  const ep = epoca(s), C = IDC.filter(c => inCitta(s, c).length).sort((a, b) => s.sosp[b] - s.sosp[a]); if (s.seg.nomi.r && C[0]) { const c = [...C].sort((a, b) => inCitta(s, b).length - inCitta(s, a).length)[0]; s.sosp[c] = cl(s.sosp[c] + 2); }
  if (C[0] && s.sosp[C[0]] >= 3) { s.sosp[C[0]] = cl(s.sosp[C[0]] + 1); nota(s, { k: 'indagine', c: C[0], ep }); } if (ep === 3) for (const c of IDC.filter(c => s.sosp[c] >= 6)) for (const x of vicino(s, c).slice(0, 1)) if (s.sosp[x] < s.sosp[c]) { s.sosp[x] = cl(s.sosp[x] + 1); nota(s, { k: 'telegrafo', c: x, da: c }); }
  if (ep === 2) { s.rivolte = {}; if (s.turno % 2 === 0 || caso(s) < .5) { const c = pesca(s, IDC); s.rivolte[c] = 1; s.sosp[c] = Math.max(0, s.sosp[c] - 4); nota(s, { k: 'rivolta', c }); } } else s.rivolte = {};
  const so = s.seg.case.r ? 6 : 7; for (const c of C) if (s.sosp[c] >= so) retata(s, c);
  if (s.seg.volto.r && s.sosp[s.sede] >= 6 && !s.M.preso) { s.M.preso = 1; nota(s, { k: 'maestropreso', c: s.sede, t: 1 }); }
}
function retata(s, c) {
  const L = inCitta(s, c), rip = L.some(p => tiene(s, p, 'case')); s.sosp[c] = cl(s.sosp[c] - 4); let persi = 0; if (s.dis === 'sapere') { for (const o of s.opere) if (o.c.includes(c) && !rip) { o.c = o.c.filter(x => x !== c); persi++; } s.opere = s.opere.filter(o => o.c.length); } else { const p = s.op[c]; s.op[c] = Math.max(0, p - (rip ? 1 : 2)); persi = p - s.op[c]; }
  if (rip) return nota(s, { k: 'retata', c, salvi: 1, persi, t: 1 }); const p = L.sort((a, b) => !!b.noto - !!a.noto || !!a.spia - !!b.spia || grado(a) - grado(b))[0]; if (p.spia) return nota(s, { k: 'retata', c, persi, vuota: 1, t: 1 }); p.preso = 1; (s.presi ||= []).push(p.id); nota(s, { k: 'retata', c, p: p.id, persi, t: 1 });
}
// ——— chi è in carcere ———
export const RISCATTO = s => s.M.m === 'capitano' ? 1 : 3;
export function carcere(s, p, scelta) {
  s.presi = (s.presi || []).filter(i => i !== p.id); const K = SEGRETI.filter(k => p.sa[k] === 1 && attivo(s, k));
  if (scelta === 'riscatto') { s.oro -= RISCATTO(s); p.preso = 0; p.noto = 0; bene(p, 2); indizio(s, p, 'riscattato', 1); return { e: 'libero' }; }
  if (scelta === 'salva') { s.oro -= 2; via(s, p, 'carcere'); return { e: 'perso', K }; }
  if (p.fede >= 6) { p.preso = 0; p.noto = 0; bene(p, 1); indizio(s, p, 'tacque', 1); return { e: 'tacque' }; }
  const L = [...conosce(s, p)].map(i => chi(s, i)).filter(q => q && !q.noto).slice(0, 2); for (const k of K) rompi(s, k, 'polizia'); for (const q of L) { q.noto = 1; s.sosp[q.c] = cl(s.sosp[q.c] + 2); } via(s, p, 'carcere'); return { e: 'parlo', K, L: L.map(q => q.n) };
}
// ——— la spia davanti a chi guida ———
export function confronto(s, p, come) {
  const w = p.spia, sapeva = SEGRETI.filter(k => p.sa[k] === 1 && attivo(s, k)); if (come === 'perdona') { if (w.m === 'denaro') s.oro = Math.max(0, s.oro - 2); s.scoperte++; if (w.inf) { w.finto = 1; return { e: 'finto' }; } p.spia = null; p.tort = {}; p.fede = ha(s, 'perdono') ? 8 : 6.5; p.att = 0; indizio(s, p, 'perdonato', 1); return { e: 'torna' }; }
  if (come === 'usa') { s.scoperte++; p.per = w.per; p.spia = null; p.doppio = 1; p.tort = {}; p.fede = 6; indizio(s, p, 'doppio', 1); return { e: 'doppio' }; }
  if (come === 'caccia') { s.scoperte++; const k = sapeva[0]; if (k) rompi(s, k, w.per); via(s, p, 'congedo'); return { e: 'fuori', k: k || '' }; }
  s.scoperte++; s.ombra++; for (const q of s.G) if (q !== p && conosce(s, q).has(p.id)) { torto(s, q, 'paura', 2); indizio(s, q, 'sparizione', 1, p.n); } via(s, p, 'buio'); return { e: 'buio' };
}
// ——— si apre un tempo nuovo: che cosa c'è da decidere ———
export const nSig = s => 3 + (epoca(s) === 3 ? 1 : 0) - (s.vuoto === s.turno ? 1 : 0);
export function apri(s) {
  s.coda = []; s.sig = nSig(s); s.cif = s.cif && s.turno - s.cif.t < 2 && !s.cif.fatta ? s.cif : null; if (s.turno % 8 === 0) { const e = s.turno / 8 - 1, D = DISEGNI[s.dis], ok = misura(s) >= D.tap[e]; s.tappe.push(ok ? 1 : 0); s.coda.push({ k: 'tappa', e, ok: ok ? 1 : 0, v: misura(s), m: D.tap[e] }); for (const p of s.G) if (ok) p.fede = cl(p.fede + .7); else if (p.amb) torto(s, p, 'orgoglio', 1); }
  if (perso(s)) { s.coda.push({ k: 'fine' }); return; }
  if (s.turno >= TURNI) { s.coda.push({ k: 'camino' }); return; } if (s.turno % 8 === 0) s.coda.push({ k: 'epoca', n: epoca(s) });
  if (s.M.preso || s.M.eta >= s.M.fine) s.coda.push({ k: 'morte', come: s.M.preso ? 'carcere' : 'letto' }, { k: 'regola' }); else if (s.M.eta + ANNI[s.turno + 1] - ANNI[s.turno] >= s.M.fine) s.coda.push({ k: 'salute' });
  if (s.trap?.pronta) { const V = s.trap.L.map(i => chi(s, i)).filter(p => p && (p.spia && !p.spia.zitto || amato(s, p)?.spia)); s.coda.push({ k: 'versione', L: s.trap.L.filter(i => chi(s, i)), u: V.map(p => p.id) }); if (!V.length) for (const i of s.trap.L) { const p = chi(s, i); if (p) indizio(s, p, 'provato', 1); } s.trap = null; }
  for (const i of s.presi || []) if (chi(s, i)) s.coda.push({ k: 'preso', p: i });
  const X = scontenti(s); if (X.length > 1 && s.turno - (s.scis || -9) > 5) { s.scis = s.turno; s.coda.push({ k: 'scisma', L: X.slice(0, 3).map(p => p.id) }); }
  if (epoca(s) >= 2 && !s.patto && !s.sal.fino && !s.offerta && (s.turno === 19 || s.turno === 26)) { s.coda.push({ k: 'patto' }); if (s.turno === 26) s.offerta = 1; } else { const l = lettera(s); if (l) s.coda.push(l); }
  if (!s.cif && s.turno > 0 && (s.turno % 3 === 1) && !s.patto && !s.sal.fino) s.cif = cifrata(s);
}
// una lettera intercettata al Salice dice una cosa vera su chi parla
export function cifrata(s) {
  const S = s.G.filter(p => p.spia && !p.preso), p = S.length ? pesca(s, S) : null, tipo = ['sostituzione', 'griglia', 'vigenere', 'vigenere'][epoca(s)]; let d; if (p) { const k = SEGRETI.filter(k => p.sa[k]), A = [{ t: 'citta', v: p.c }, { t: 'mest', v: p.m }, ...(k.length ? [{ t: 'seg', v: k[0] }] : [])]; const u = A.map(a => [a, s.G.filter(q => vale(q, a)).length]).sort((a, b) => (a[1] === 1) - (b[1] === 1) || a[1] - b[1]); d = u[0][0]; } else d = { t: 'nessuno', v: '' }; return { t: s.turno, tipo, d, seme: intero(s, 1, 99999), fatta: 0 };
}
export const vale = (p, d) => d.t === 'citta' ? p.c === d.v : d.t === 'mest' ? p.m === d.v : d.t === 'seg' ? !!p.sa[d.v] : false;
// ——— lettere ———
export function lettera(s) {
  const ep = epoca(s), P = LET.filter(l => (!l.ep || l.ep.includes(ep)) && (!l.dis || l.dis === s.dis) && !s.viste.includes(l.id) && (!l.se || l.se(s))), T = []; for (const l of P) { const L = l.chi ? s.G.filter(p => !p.preso && l.chi(p, s) && (!l.due || s.G.some(q => q !== p && !q.preso && l.due(q, p, s)))) : [null]; if (L.length) T.push([l, L]); } if (!T.length) { if (s.viste.length > 12) { s.viste = s.viste.slice(-12); return lettera(s); } return null; }
  const pri = T.filter(x => x[0].pri), U = pri.length && caso(s) < .7 ? pri : T, mai = U.filter(x => !(s.gia || []).includes(x[0].id)), [l, L] = pesca(s, mai.length ? mai : U), p = pesca(s, L), q = l.due ? pesca(s, s.G.filter(q => q !== p && !q.preso && l.due(q, p, s))) : null; s.viste.push(l.id); return { k: 'lettera', id: l.id, p: p?.id || 0, q: q?.id || 0, c: p?.c || pesca(s, IDC.filter(c => inCitta(s, c).length)) || s.sede };
}
export const puoScelta = (s, x) => (x.e || []).every(e => e[0] !== 'oro' || e[1] >= 0 || s.oro >= -e[1]);
export function applica(s, l, x) {
  const p = chi(s, l.p), q = chi(s, l.q); for (const [k, a, b] of x.e || []) { if (k === 'oro') s.oro = cl(s.oro + a, 0, 30); else if (k === 'fede' && p) a > 0 ? bene(p, a) : torto(s, p, b || 'orgoglio', -a); else if (k === 'fedeq' && q) a > 0 ? bene(q, a) : torto(s, q, b || 'orgoglio', -a); else if (k === 'tutti') for (const z of s.G) a > 0 ? bene(z, a) : torto(s, z, b || 'paura', -a); else if (k === 'sosp') s.sosp[l.c] = cl(s.sosp[l.c] + a); else if (k === 'sig') s.sig = Math.max(0, s.sig + a); else if (k === 'op') { if (s.dis === 'sapere') { if (a > 0) s.opere.push({ i: s.opere.length, c: [l.c] }); else { const o = s.opere.find(o => o.c.includes(l.c)); if (o) { o.c = o.c.filter(c => c !== l.c); s.opere = s.opere.filter(o => o.c.length); } } } else if (adatta(s, l.c)) s.op[l.c] = cl(s.op[l.c] + a, 0, 4); else s.oro = cl(s.oro + a, 0, 30); } else if (k === 'sal') s.sal.f = cl(s.sal.f + a); else if (k === 'viz' && p) p.viz = a; else if (k === 'ind' && p) indizio(s, p, a, b ?? 1, q?.n || ''); else if (k === 'indq' && q) indizio(s, q, a, b ?? 1, p?.n || ''); else if (k === 'manda' && p) p.c = a === 'q' && q ? q.c : pesca(s, IDC.filter(c => c !== p.c)); else if (k === 'rompi') rompi(s, a, 'polizia'); else if (k === 'via' && p) via(s, p, a || 'congedo'); else if (k === 'sera' && p) { if (p.spia) indizio(s, p, 'domande', 0); else indizio(s, p, p.fede >= 6 ? 'saldo' : 'cruccio_' + (movente(p) || 'nulla'), p.fede >= 6 ? 0 : 1); } else if (k === 'vita') s.M.fine += a; else if (k === 'cif') s.cif = cifrata(s); else if (k === 'legame' && p && q && !p.leg && !q.leg) { p.leg = { id: q.id, t: 'amore' }; q.leg = { id: p.id, t: 'amore' }; } }
}
// ——— successione ———
export const eredi = s => { const L = s.G.filter(p => !p.preso); return [...L].sort((a, b) => (b.id === s.erede) - (a.id === s.erede) || quanti(b) - quanti(a) || b.amb - a.amb).slice(0, 4); };
export function succede(s, p) {
  const pron = s.erede === p.id && s.prep && !s.M.preso, inf = !!p.spia, vecchio = s.M; s.morti.push({ n: vecchio.n + ' ' + vecchio.cg, nr: vecchio.nr, a: ANNI[s.turno] }); if (inf) { const leale = s.G.find(q => q !== p && !q.spia && !q.preso && grado(q) > 1 && q.fede >= 6); if (!leale) return { e: 'tradito' }; for (const k of SEGRETI) if (p.sa[k] === 1) rompi(s, k, p.spia.per); via(s, p, 'congedo'); s.scoperte++; s.oro = Math.floor(s.oro / 2); const r = succede(s, leale); return { ...r, scisso: p, leale }; }
  const persi = pron ? [] : SEGRETI.filter(k => attivo(s, k) && !p.sa[k] && !s.G.some(q => q !== p && q.sa[k])); for (const k of persi) s.seg[k].perso = 1; const off = s.G.filter(q => q !== p && q.amb === 2 && grado(q) >= grado(p)); for (const q of off) { torto(s, q, 'orgoglio', pron ? 1 : 2); indizio(s, q, 'nonerede', 1, p.n); } if (!pron) { for (const q of s.G) if (q !== p) torto(s, q, 'paura', .7); s.vuoto = s.turno; s.sig = Math.max(1, s.sig - 1); }
  s.G = s.G.filter(q => q !== p); for (const q of s.G) if (q.leg?.id === p.id) { q.leg = null; bene(q, 1); } s.sede = p.c; s.M = { ...p, ind: INDOLI[p.seme % 4], fine: Math.max(p.eta + 16, 66 + p.seme % 16), nr: vecchio.nr + 1, sa: {}, spia: null, preso: 0 }; s.erede = s.prep = 0; return { e: 'ok', pron, persi, off: off.map(q => q.n) };
}
export const offriRegole = s => { const L = REGOLE.filter(r => !s.regole.includes(r)); let h = s.M.seme; const o = []; while (o.length < 2 && L.length) o.push(L.splice(h % L.length, 1)[0]), h = h * 7 + 3; return o; };
export function regola(s, r, togli) { if (togli) s.regole = s.regole.filter(x => x !== togli); if (r && s.regole.length < 2) s.regole.push(r); }
export function patto(s, si) { if (!si) { s.sal.f = Math.min(10, s.sal.f + 1); return; } s.patto = s.turno; for (let i = 0; i < 2 && s.G.length < 12 && posto(s, 1) > 0; i++) { const p = persona(s, { c: s.sal.c[i] || pesca(s, IDC) }); p.fede = 5; indizio(s, p, 'dalsalice', 1); s.G.push(p); } for (const p of s.G) if (p.spia?.per === 'salice') { p.spia = null; p.fede = 5; } for (const p of s.G) if (p.fede < 5) torto(s, p, 'idee', 1); }
// chi conta e si sente messo da parte, prima o poi trova qualcuno con cui parlarne
export const scontenti = s => s.G.filter(p => !p.spia && !p.preso && p.amb && grado(p) > 1 && p.fede < 4.5 && ['orgoglio', 'idee', 'paura'].includes(movente(p)));
export const COSTOPACE = 3;
export function scisma(s, L, come) { const P = L.map(i => chi(s, i)).filter(Boolean); if (come === 'pace') { s.oro -= COSTOPACE; for (const p of P) { bene(p, 3); p.att = 0; } return { e: 'pace' }; } if (come === 'regole') { s.regole = s.regole.slice(1); s.sig = Math.max(1, s.sig - 1); for (const p of P) { bene(p, 2.5); p.att = 0; } return { e: 'regole' }; } s.sep = { a: ANNI[s.turno], n: P[0].n + ' ' + P[0].cg }; for (const p of P) { if (s.dis !== 'sapere') s.op[p.c] = Math.max(0, s.op[p.c] - 1); via(s, p, 'scisma'); } for (const p of s.G) bene(p, .5); return { e: 'via' }; }
// ——— finali ———
export function perso(s) { return rotti(s) >= MAXROTTI ? 'smascherato' : s.G.filter(p => !p.preso).length === 0 ? 'vuoto' : s.finito || ''; }
export function finale(s, camino) {
  const x = perso(s); if (x) return x; const v = misura(s) >= DISEGNI[s.dis].tap[3]; if (v) return s.dis; if (s.sep && s.G.length >= 4) return 'dueordini'; if (s.patto && s.G.length >= 5) return 'dueradici'; if (s.G.length <= 3) return 'brace'; return camino === 'apri' ? 'aperto' : 'restato';
}
