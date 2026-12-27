// La logica della classe, senza disegno: vicinanze, lezioni, decisioni, fatti, esame. Lo stato S è JSON.
import { CAST, PER, SCINTILLE, SERVE } from './cast.js';
export const { max, min, round, floor, abs } = Math, cl = (v, a = 0, b = 100) => max(a, min(b, v));
const MULT = 1779033703; // generatore ripetibile: il seme sta nello stato
export const caso = S => { S.seme = (S.seme + 0x6D2B79F5) | 0; let t = Math.imul(S.seme ^ S.seme >>> 15, 1 | S.seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mesci = (S, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = floor(caso(S) * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }, pesca = (S, L) => L[floor(caso(S) * L.length)];
export const ch = (a, b) => a < b ? a + '|' + b : b + '|' + a;
export const rel = (S, a, b) => S.rel[ch(a, b)] || 0, metti = (S, a, b, d) => { const k = ch(a, b); S.rel[k] = cl((S.rel[k] || 0) + d, -3, 3); };
// ---- disposizioni. aula: 5 file da 4 (0 = davanti alla cattedra), colonna 0 = finestra, coppie 0-1 e 2-3
export const QUANTI = { aula: 20, isole: 20, pullman: 20, stanze: 24 };
export function vicini(lay, i) {
  const O = []; if (lay === 'isole' || lay === 'stanze') { const t = floor(i / 4); for (let j = t * 4; j < t * 4 + 4; j++) if (j !== i) O.push([j, lay === 'isole' ? (j ^ 1) === i ? 1 : .7 : .85]); return O; }
  const r = floor(i / 4), c = i % 4; O.push([i ^ 1, 1]); if (c === 1) O.push([i + 1, .4]); if (c === 2) O.push([i - 1, .4]); if (r > 0) O.push([i - 4, .5]); if (r < 4) O.push([i + 4, .5]); return O;
}
const HA = (k, t) => k.tr.includes(t) && !(t === 'occhi' && k.occ), RUM = { voce: 1, moto: 1 }, rumoroso = k => HA(k, 'voce') || HA(k, 'moto');
export const scin = (a, b) => SCINTILLE.find(x => x.includes(a) && x.includes(b) && a !== b);
// ogni effetto: t tipo, a e b chi, w quanto conta, da e db [impara, sta bene, legami]
export function effetti(S, posti = S.posti, lay = 'aula') {
  const O = [], K = S.K, cop = new Set(), legato = {}, tocco = {}; const E = (t, a, b, w, da, db) => { O.push({ t, a, b, w, da, db }); if (t !== 'litigio' && t !== 'schiaccia' && t !== 'spegne' && t !== 'disturba') { legato[a] = 1; if (b) legato[b] = 1; } };
  posti.forEach((a, i) => { if (!a) return; for (const [j, w] of vicini(lay, i)) { const b = posti[j]; if (!b) continue; tocco[a] = 1; if (cop.has(ch(a, b))) continue; cop.add(ch(a, b)); coppia(a, b, w); } });
  function coppia(a, b, w) {
    const A = K[a], B = K[b], r = rel(S, a, b), due = f => { f(a, b, A, B); f(b, a, B, A); }, n = O.length;
    if (r <= -2) { if (w >= .5) E('litigio', a, b, w, [-1, -1.8, -.4], [-1, -1.8, -.4]); return; }
    if (scin(a, b) && w === 1) { E('scintilla', ...scin(a, b), w, [1.7, 1.7, 1.7], [1.7, 1.7, 1.7]); return; }
    let forte = 0; due((x, y, X, Y) => { if (HA(X, 'prepot') && w >= .5) { if (HA(Y, 'solo') || HA(Y, 'calmo') || HA(Y, 'gara')) { E('rispetto', x, y, w, [1.3, .7, .5], [0, -.2, 0]); forte = 1; } else if (HA(Y, 'timido') || HA(Y, 'ansia') || HA(Y, 'gentile')) { E('schiaccia', x, y, w, [0, 0, -.4], [-.5, -2.3, -1.2]); forte = 1; } } }); if (forte) return;
    if (r >= 2) { if ((rumoroso(A) || HA(A, 'buffo')) && !HA(B, 'calmo') || (rumoroso(B) || HA(B, 'buffo')) && !HA(A, 'calmo')) E('bigl', a, b, w, [-1.7, 1.2, 1.5], [-1.7, 1.2, 1.5]); else E('intesa', a, b, w, [.4, 1.3, 1.2], [.4, 1.3, 1.2]); }
    if (HA(A, 'gara') && HA(B, 'gara')) E('gara', a, b, w, [2, -1.4, .3], [2, -1.4, .3]);
    due((x, y, X, Y) => {
      if (HA(Y, 'timido') && rumoroso(X) && r < 2) return E('spegne', x, y, w, [0, 0, 0], [-.7, -1.5, -.8]);
      if (HA(X, 'gentile') && HA(Y, 'timido')) return E('fiorisce', x, y, w, [0, .4, .8], [.5, 1.6, 1.6]);
      if (HA(X, 'calmo') && (HA(Y, 'moto') || HA(Y, 'ansia'))) return E('calma', x, y, w, [0, -.3, .4], [1.6, 1.3, .5]);
      if (HA(X, 'buffo') && (HA(Y, 'ansia') || Y.ser < 42) && !rumoroso(Y)) return E('ride', x, y, w, [0, .8, .6], [-.2, 1.9, .9]);
    });
    if (w === 1 || lay === 'isole') {
      if (HA(A, 'buffo') && (rumoroso(B) || HA(B, 'sogna') || HA(B, 'buffo')) || HA(B, 'buffo') && (rumoroso(A) || HA(A, 'sogna'))) E('confus', HA(A, 'buffo') ? a : b, HA(A, 'buffo') ? b : a, w, [-1.5, 1, .5], [-1.5, 1, .5]);
      due((x, y, X, Y) => { if (HA(Y, 'copia') && X.st - Y.st > 9) E('copia', x, y, w, [0, -.7, 0], [-1.1, .3, 0]); else if (HA(X, 'spiega') && X.st - Y.st > 7 && !HA(Y, 'copia')) (S.ins[ch(x, y)] || 0) > 5 ? E('dipende', x, y, w, [0, -1, 0], [-.6, 0, .2]) : E('spiega', x, y, w, [.4, .7, 1], [2.3, .5, .9]); });
      if (PER[a].su === PER[b].giu && PER[b].su === PER[a].giu && abs(A.st - B.st) < 16 && r > -1) E('scambio', a, b, w, [1.7, .4, .8], [1.7, .4, .8]);
    }
    if (PER[a].ama === PER[b].ama && r < 2) E('scopre', a, b, w, [0, 1.1, 1.8], [0, 1.1, 1.8]);
    if (O.length === n) due((x, y, X, Y) => { if (rumoroso(X) && !rumoroso(Y) && w >= .5 && !HA(Y, 'solo') && !HA(Y, 'calmo')) E('disturba', x, y, w, [0, .2, 0], [-1.4, -.6, 0]); });
  }
  if (lay === 'aula') posti.forEach((a, i) => {
    if (!a) return; const A = K[a], r = floor(i / 4), c = i % 4, U = (t, d) => O.push({ t, a, w: 1, da: d });
    if (HA(A, 'occhi') && r >= 2) U('strizza', [-1.8, -.5, 0]); if (r === 0 && (HA(A, 'ansia') || HA(A, 'timido'))) U('blocca', [-.5, -1.4, 0]); else if (r === 0 && (HA(A, 'moto') || HA(A, 'sogna') || HA(A, 'voce'))) U('segue', [1.7, -.1, 0]);
    if (c === 0 && r > 0 && HA(A, 'sogna')) U('sogna', [-1.7, .7, 0]); if (c === 0 && r > 0 && HA(A, 'ansia')) U('respira', [.4, 1.3, 0]);
    if (r === 4 && HA(A, 'solo')) U('rifugio', [.8, 1, 0]); else if (r === 4 && (HA(A, 'voce') || HA(A, 'moto') || HA(A, 'copia'))) U('telefono', [-1.6, .2, 0]);
  });
  posti.forEach(a => { if (!a) return; const A = K[a]; if (!legato[a] && !HA(A, 'solo')) O.push({ t: 'solo', a, w: 1, da: [0, -1.1, -1.5] }); if (lay === 'aula' && A.mossi.filter(x => x > S.sett - 4).length >= 3) O.push({ t: 'spaesato', a, w: 1, da: [-.5, -1.2, 0] }); });
  return O;
}
export const chiave = e => e.t + ':' + e.a + (e.b ? ':' + e.b : ''), BENE = new Set('intesa spiega scambio fiorisce ride calma rispetto scopre scintilla respira segue rifugio gara'.split(' '));
// una lezione: quali momenti si vedono, in ordine. Prima ciò che non si è ancora visto due volte
export function lezione(S, posti = S.posti, lay = 'aula', n = 9) {
  const E = effetti(S, posti, lay).map(e => { const v = S.sh[chiave(e)] || 0; return { e, p: (v === 0 ? 2.2 : v === 1 ? 2.6 : 0) + e.w * 1.2 + max(...[...e.da, ...(e.db || [0])].map(abs)) * .35 + caso(S) * 1.6 }; }).sort((a, b) => b.p - a.p), O = [], c = {};
  for (const { e } of E) { if (O.length >= n) break; if ((c[e.a] || 0) > 1 || e.b && (c[e.b] || 0) > 1) continue; c[e.a] = (c[e.a] || 0) + 1; if (e.b) c[e.b] = (c[e.b] || 0) + 1; O.push(e); }
  // chi è in due momenti non li ha uno sopra l'altro
  const F = []; while (O.length) { const u = F.slice(-2).flatMap(e => [e.a, e.b]), i = O.findIndex(e => !u.includes(e.a) && !(e.b && u.includes(e.b))); F.push(O.splice(max(0, i), 1)[0]); }
  for (const e of F) S.sh[chiave(e)] = (S.sh[chiave(e)] || 0) + 1; return F.map(e => ({ ...e, x: 0 }));
}
export function cambia(S, id, st = 0, ser = 0, leg = 0) { const k = S.K[id]; if (!k) return; if (S.modo === 'mese') { st *= 1.8; ser *= 1.8; leg *= 1.8; } const q = (v, d) => cl(v + d * (d > 0 ? (108 - v) / 72 : (v + 8) / 66), 4, 99); k.st = q(k.st, st); k.ser = q(k.ser, ser); k.leg = q(k.leg, leg); }
// il peso intero arriva solo dopo che l'effetto si è visto due volte
export const peso = (S, e) => { const v = S.sh[chiave(e)] || 0; return v >= 2 ? 1 : v ? .35 : .15; };
// lo sguardo e la domanda, durante la lezione
export function intervieni(S, m, come) {
  const chi = [m.a, m.b].filter(Boolean), pa = chi.find(x => HA(S.K[x], 'ansia') || HA(S.K[x], 'timido')); m.x = come; if (come === 'lascia') return ['o.lascia', m.a];
  if (come === 'sguardo') { S.sguardi++; if (pa) { cambia(S, pa, -.5, -2.5); return ['o.sguardo.2', pa]; } if (BENE.has(m.t)) { chi.forEach(x => cambia(S, x, 0, -.8)); return ['o.sguardo.1', m.a]; } m.ferma = 1; chi.forEach(x => cambia(S, x, 1)); return ['o.sguardo.1', m.a]; }
  const z = ['spegne', 'copia', 'dipende', 'disturba', 'schiaccia'].includes(m.t) ? m.b : m.a, Z = S.K[z]; if (Z.ser + Z.fid * 9 + (HA(Z, 'ansia') || HA(Z, 'timido') ? -8 : 0) > 44) { cambia(S, z, 1.6, 1.8, .8); if (m.t !== 'schiaccia') m.ferma = 1; return ['o.domanda.1', z]; } cambia(S, z, .3, -2.2); return ['o.domanda.2', z];
}
// chi si è guardato: che cosa si impara di una persona
const SA = { spiega: [['a', 'spiega']], dipende: [['a', 'spiega']], copia: [['b', 'copia']], disturba: [['a', 'voce'], ['a', 'moto']], spegne: [['b', 'timido']], fiorisce: [['a', 'gentile'], ['b', 'timido']], ride: [['a', 'buffo']], confus: [['a', 'buffo']], gara: [['a', 'gara'], ['b', 'gara']], calma: [['a', 'calmo'], ['b', 'moto'], ['b', 'ansia']], schiaccia: [['a', 'prepot']], rispetto: [['a', 'prepot']], sogna: [['a', 'sogna']], respira: [['a', 'ansia']], strizza: [['a', 'occhi']], blocca: [['a', 'ansia'], ['a', 'timido']], segue: [['a', 'moto'], ['a', 'sogna'], ['a', 'voce']], telefono: [['a', 'copia'], ['a', 'voce'], ['a', 'moto']], rifugio: [['a', 'solo']], bigl: [['a', 'voce'], ['b', 'voce'], ['a', 'moto'], ['b', 'moto']] };
export function impara(S, m) { const N = [], k = chiave(m); S.visti[k] = (S.visti[k] || 0) + 1; for (const [q, t] of SA[m.t] || []) { const id = m[q], X = S.K[id]; if (!X || !X.tr.includes(t) || X.noti.includes(t)) continue; X.ind[t] = (X.ind[t] || 0) + 1; if (X.ind[t] >= 2) { X.noti.push(t); N.push([id, t]); } } if (m.t === 'scopre') for (const id of [m.a, m.b]) S.K[id].amaNoto = 1; return N; }
// fine della settimana: pesano le vicinanze
export function pesa(S, M = [], posti = S.posti, lay = 'aula', forza = 1) {
  const D = {}, ferm = new Set(M.filter(m => m.ferma).map(chiave)), som = (id, d, w) => { const x = D[id] ||= [0, 0, 0]; d.forEach((v, i) => { x[i] += v * w; }); };
  for (const e of effetti(S, posti, lay)) { if (ferm.has(chiave(e)) && !BENE.has(e.t)) continue; const w = e.w * peso(S, e) * forza; som(e.a, e.da, w); if (e.b) som(e.b, e.db, w); if (e.b && e.w >= .5) { const u = { scopre: .5, scintilla: .4, fiorisce: .3, spiega: .15, scambio: .25, ride: .3, calma: .15, intesa: .1, schiaccia: -.35, disturba: -.08, gara: .05 }[e.t]; if (u) metti(S, e.a, e.b, u * peso(S, e) * forza); } if (e.t === 'schiaccia' && peso(S, e) === 1) S.K[e.b].mal++; }
  for (const id of S.ids) { const k = S.K[id], d = D[id] || [0, 0, 0]; cambia(S, id, cl(d[0], -4, 4) * .72 + (lay === 'aula' ? [.12, -.05, -.2][S.liv] + (k.ser - 50) * .012 : 0), cl(d[1], -4, 4) + ([52, 49, 47][S.liv] - k.ser) * .045, cl(d[2], -4, 4) + ([44, 41, 39][S.liv] - k.leg) * .042); }
  if (lay === 'aula') posti.forEach((a, i) => { if (!a) return; const b = posti[i ^ 1], k = S.K[a]; if (b && a < b) S.ins[ch(a, b)] = (S.ins[ch(a, b)] || 0) + 1; if (i > 15) k.fondo++; if (!b) k.vuoto++; });
}
// cambiare i posti
export function scambia(S, i, j, posti = S.posti) { [posti[i], posti[j]] = [posti[j], posti[i]]; }
export function segnaMossi(S, prima) { S.posti.forEach((a, i) => { if (a && prima[i] !== a) { const k = S.K[a]; k.mossi = [...k.mossi, S.sett].slice(-5); k.tm++; } }); }
// ---- le due ore
export function parla(S, id, come) {
  const k = S.K[id], poco = S.sett - k.parl < 3; if (k.fid < 4) k.fid++; cambia(S, id, 0, poco ? .5 : 3.5, 0); k.parl = S.sett; if (k.fid >= 2) k.pau = 1; k.fa = 1; const O = [];
  if (come === 'come') { const l = k.ser >= 58 ? 'alta' : k.ser >= 40 ? 'media' : 'bassa'; O.push([`a.${l}.${1 + floor(caso(S) * 2)}`, id]); k.serNoto = 1; } else if (come === 'ama') { O.push([`z.${PER[id].ama}`, id]); k.amaNoto = 1; }
  else { const V = S.ids.filter(x => x !== id && S.posti.includes(x)), am = V.filter(x => rel(S, id, x) >= 1.5).sort((a, b) => rel(S, id, b) - rel(S, id, a))[0], no = V.find(x => rel(S, id, x) <= -2), vo = V.find(x => rel(S, id, x) < 1.5 && rel(S, id, x) > -1 && (scin(id, x) || PER[x].ama === PER[id].ama)); O.push(am ? ['a.amico', id, am] : ['a.nessuno', id]); if (am) (k.am ||= []).includes(am) || k.am.push(am); if (no) { O.push(['a.nonlui', id, no]); k.no = no; } else if (vo) { O.push(['a.vorrei', id, vo]); k.vo = vo; } }
  if (k.fid >= 3 && !k.seg) { k.seg = 1; cambia(S, id, 0, 6); O.push([`${id}.s`, id]); } return O;
}
const FAM = { p: { bella: [0, 4, 1], preoc: [4, 0, 0], casa: [0, 2.5, 0] }, s: { bella: [0, 6.5, 0], preoc: [5, -7, 0], casa: [0, 4, 0] }, a: { bella: [0, 5, 0], preoc: [2, 1.5, 0], casa: [0, 3, 2] }, t: { bella: [1, 7, 0], preoc: [0, -4, 0], casa: [1, 5, 1] } };
export function famiglia(S, id, come) { const k = S.K[id], f = PER[id].fam, d = FAM[f][come], v = k.casa > S.sett - 4 ? .3 : 1; cambia(S, id, ...d.map(x => x * v)); k.casa = S.sett; k.fa = 1; const O = [[`f.${f}.${come}`, id]]; k.cb = come === 'bella' ? 1 : d[1] < 0 ? -1 : k.cb; if (k.tr.includes('occhi') && !k.occ && (k.noti.includes('occhi') || k.ind.occhi)) { k.occ = 1; if (!k.noti.includes('occhi')) k.noti.push('occhi'); cambia(S, id, 5, 4); O.push(['g.occhiali', id]); } return O; }
export function interroga(S, id) { const k = S.K[id]; if (HA(k, 'ansia') && k.fid < 2) { cambia(S, id, 0, -4); return [['j.ansia', id]]; } if (HA(k, 'copia') && k.st < 55) { cambia(S, id, 2.5, -1.5); if (!k.noti.includes('copia')) k.noti.push('copia'); return [['j.copia', id]]; } if (k.st > 58) { cambia(S, id, 1.5, 2.5); return [['j.ok', id]]; } if (k.st > 42) { cambia(S, id, 3, .3); return [['j.mezzo', id]]; } cambia(S, id, 2.5, -2.5); return [['j.no', id]]; }
export function ripasso(S, id) { const k = S.K[id]; if (S.sett - k.rip < 4) { cambia(S, id, .8, -1.5); return [['j.ripasso.no', id]]; } k.rip = S.sett; cambia(S, id, 5, 1); k.fid = max(k.fid, 1); return [['j.ripasso', id]]; }
// ---- i fatti. s: chi (a, b); effetti per scelta: [chi, impara, bene, legami]; T = tutti
const EV = {
  litigio: { s: S => { const L = Object.entries(S.rel).filter(([k, v]) => v >= 2 && k.split('|').every(x => S.posti.includes(x))).map(x => x[0].split('|')); return L.length && pesca(S, L); }, fai: (S, a, b) => { S.rel[ch(a, b)] = -2.4; }, r: [S => (S, a, b) => { S.rel[ch(a, b)] = -.5; cambia(S, a, 0, 1.5); cambia(S, b, 0, 1.5); }, S => (S, a, b) => { S.rel[ch(a, b)] = -2; cambia(S, a, 0, -1.5); cambia(S, b, 0, -1.5); }, S => (S, a, b) => { cambia(S, a, 0, -3); cambia(S, b, 0, -3); }] },
  bullo: { s: S => { const p = S.ids.filter(x => HA(S.K[x], 'prepot') && S.posti.includes(x)), v = S.ids.filter(x => S.posti.includes(x) && !HA(S.K[x], 'prepot') && (HA(S.K[x], 'timido') || HA(S.K[x], 'ansia'))); if (!p.length || !v.length) return 0; const a = pesca(S, p), V = v.sort((x, y) => S.K[y].mal - S.K[x].mal); return [a, V[0]]; }, fai: (S, a, b) => { S.bul = { a, b, visto: 0 }; cambia(S, b, 0, -4); }, r: [S => (S, a, b) => { S.bul.visto = 1; S.K[b].fid = min(4, S.K[b].fid + 1); cambia(S, b, 0, 5); S.K[a].noti.includes('prepot') || S.K[a].noti.push('prepot'); }, S => (S, a, b) => { cambia(S, b, 0, -4, -1); }, S => (S, a, b) => { cambia(S, b, 0, -4, -3); }] },
  lunedi: { s: S => S.bul && !S.bul.ok && [S.bul.a, S.bul.b], fai: (S, a, b) => { cambia(S, b, -2, -3); }, r: [S => (S, a, b) => { S.bul.ok = 1; S.K[b].log.salvo = a; cambia(S, a, 1, 2, 2); cambia(S, b, 1, 7, 4); }, S => (S, a, b) => { S.bul.ok = 1; S.K[b].log.salvo = a; cambia(S, b, 1, 8, 1); cambia(S, a, 0, -1, -1); }, S => (S, a, b) => { S.bul.no = 1; S.K[b].log.bullo = a; cambia(S, b, -4, -9, -5); }] },
  cellulare: { s: S => [pesca(S, S.ids.filter(x => S.posti.includes(x) && (rumoroso(S.K[x]) || HA(S.K[x], 'copia') || HA(S.K[x], 'sogna'))))], r: [S => (S, a) => cambia(S, a, 3, -.5), S => (S, a) => { cambia(S, a, 0, 4); S.K[a].fid = min(4, S.K[a].fid + 1); }, S => (S, a) => cambia(S, a, .5, -3)] },
  libri: { s: S => { const L = S.ids.filter(x => S.posti.includes(x) && PER[x].fam === 't'); return L.length && [pesca(S, L)]; }, fai: (S, a) => cambia(S, a, -2), r: [S => (S, a) => { cambia(S, a, 5, 6); S.K[a].fid = min(4, S.K[a].fid + 1); }, S => (S, a) => { cambia(S, a, 4, 3); S.K[a].fa = 1; }, S => (S, a) => cambia(S, a, -3, -7, -1)] },
  temi: { s: S => { const c = S.posti.map((x, i) => [x, S.posti[i ^ 1]]).filter(([x, y]) => x && y && HA(S.K[x], 'copia')); return c.length ? pesca(S, c).slice().reverse() : 0; }, r: [S => (S, a, b) => { cambia(S, a, 2, -.5); cambia(S, b, 4, 1); }, S => (S, a, b) => { cambia(S, a, 0, -4); cambia(S, b, 1.5, -2); }, S => (S, a, b) => { metti(S, a, b, 1.2); cambia(S, a, 0, 1, 2); cambia(S, b, -.5, 1, 2); }] },
  supplente: { s: S => { const L = S.ids.filter(x => S.posti.includes(x) && rumoroso(S.K[x])); return L.length && [pesca(S, L)]; }, r: [S => (S, a) => { cambia(S, a, 0, 2, 1); S.ids.forEach(x => cambia(S, x, 0, .7, .7)); }, S => (S, a) => { cambia(S, a, 1, -3); S.ids.forEach(x => cambia(S, x, .4, -.9)); }, S => (S, a) => { S.ids.forEach(x => cambia(S, x, -.4, 1.2)); }] },
  febbre: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)), a = pesca(S, V), L = V.filter(x => x !== a && rel(S, a, x) > -1 && rel(S, a, x) < 1.5); const b = L.find(x => scin(a, x)) || pesca(S, L); return b && [a, b]; }, fai: (S, a) => cambia(S, a, -2.5), r: [S => (S, a, b) => { metti(S, a, b, 2); cambia(S, a, 2, 3, 3); cambia(S, b, 0, 2, 3); }, S => (S, a) => { cambia(S, a, 2, 4); S.K[a].fid = min(4, S.K[a].fid + 1); }, S => (S, a) => cambia(S, a, -1.5, -3, -1)] },
  festa: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)), b = V.slice().sort((x, y) => S.K[x].leg - S.K[y].leg)[0], a = pesca(S, V.filter(x => x !== b && S.K[x].leg > 40)); return a && [a, b]; }, r: [S => (S, a, b) => { metti(S, a, b, 1.6); cambia(S, b, 0, 5, 6); }, S => S2 => { S2.ids.forEach(x => cambia(S2, x, 0, 1.4, 1.2)); }, S => (S, a, b) => cambia(S, b, 0, -5, -4)] },
  cotta: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)), a = pesca(S, V), L = V.filter(x => PER[x].f !== PER[a].f && rel(S, a, x) > -1); return L.length && [a, pesca(S, L)]; }, r: [S => (S, a, b) => cambia(S, a, 0, 1.5), S => (S, a, b) => { cambia(S, a, 1, 3); metti(S, a, b, .7); }, S => (S, a) => cambia(S, a, 0, -6, -1)] },
  freddo: { s: S => ['', ''], r: [S => S => { S.ids.forEach(x => cambia(S, x, -.3, .8, 1.3)); }, S => S => { S.ids.forEach(x => cambia(S, x, 1, -1.2)); }, S => S => { S.ids.forEach(x => cambia(S, x, .3, .3)); }] },
  verifica: { s: S => ['', ''], r: [S => S => { S.ids.forEach(x => cambia(S, x, S.K[x].st < 50 ? 3 : .3, .3, 1.2)); }, S => S => { S.ids.forEach(x => cambia(S, x, S.K[x].st < 50 ? 2.6 : .5, S.K[x].st < 50 ? .8 : -1.4)); }, S => S => { S.ids.forEach(x => cambia(S, x, .3, S.K[x].st < 50 ? -1.5 : .6)); }] },
  presenta: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)), a = pesca(S, V.filter(x => HA(S.K[x], 'timido') || HA(S.K[x], 'ansia') || HA(S.K[x], 'solo'))), b = pesca(S, V.filter(x => HA(S.K[x], 'voce') || HA(S.K[x], 'buffo'))); return a && b && a !== b ? [a, b] : 0; }, r: [S => (S, a) => { cambia(S, a, 1, S.K[a].ser > 40 || S.K[a].fid > 1 ? 9 : 4, 6); }, S => (S, a, b) => { cambia(S, a, 0, -4); cambia(S, b, 0, 2); }, S => S => { S.ids.forEach(x => cambia(S, x, 0, .2)); }] },
  chat: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)).sort((x, y) => S.K[x].leg - S.K[y].leg); return [pesca(S, V.slice(0, 7))]; }, fai: (S, a) => cambia(S, a, 0, -4, -1), r: [S => (S, a) => { cambia(S, a, 0, 4, 2); S.ids.forEach(x => cambia(S, x, 0, 0, .6)); }, S => (S, a) => { cambia(S, a, 0, 6); S.K[a].fid = min(4, S.K[a].fid + 1); }, S => (S, a) => cambia(S, a, -1, -6, -6)] },
  consiglio: { s: S => [S.ids.filter(x => S.posti.includes(x)).sort((x, y) => S.K[x].st - S.K[y].st)[floor(caso(S) * 3)]], r: [S => (S, a) => { cambia(S, a, 2.5, 5); }, S => (S, a) => cambia(S, a, 6, -1), S => (S, a) => cambia(S, a, -1, -5)] },
  invalsi: { s: S => { const V = S.ids.filter(x => S.posti.includes(x)); return [V.find(x => HA(S.K[x], 'ansia')) || V.sort((x, y) => S.K[x].ser - S.K[y].ser)[0]]; }, r: [S => (S, a) => cambia(S, a, 1, 4), S => S => { S.ids.forEach(x => cambia(S, x, .3, .9, .6)); }, S => (S, a) => cambia(S, a, 0, -4)] },
  sole: { s: S => [pesca(S, S.ids.filter(x => S.posti.includes(x)))], r: [S => S => { S.ids.forEach(x => cambia(S, x, -.6, 1.3, 1.1)); }, S => S => { S.ids.forEach(x => cambia(S, x, .8, .1)); }, S => S => { S.ids.forEach(x => cambia(S, x, 1.5, -1.3)); }] },
  nuovo: { s: S => { const a = S.arr, V = S.ids.filter(x => S.posti.includes(x)), i = S.posti.indexOf(null), v = S.posti[i ^ 1]; return a && [a, v || pesca(S, V)]; }, fai: (S, a) => { S.posti[S.posti.indexOf(null)] = a; S.K[a].dentro = 1; S.arr = null; }, r: [S => (S, a, b) => { metti(S, a, b, 1.6); cambia(S, a, 0, 5, 6); cambia(S, b, 0, 1, 1); }, S => (S, a) => cambia(S, a, 0, HA(S.K[a], 'timido') || HA(S.K[a], 'ansia') ? -5 : 1, 1), S => (S, a) => cambia(S, a, 1, -1, -1)] },
};
export const EVENTI = Object.keys(EV);
export function nasce(S, t) { const q = EV[t].s(S); if (!q || q.some(x => x === undefined)) return null; EV[t].fai?.(S, ...q); return { t, a: q[0] || '', b: q[1] || '' }; }
export function decide(S, e, n) { EV[e.t].r[n - 1](S)(S, e.a, e.b); S.fatti.push([S.sett, e.t, n, e.a, e.b]); S.ev[e.t] = n; e.n = n; }
// ---- il calendario
export const MESE = s => s <= 3 ? 9 : s <= 7 ? 10 : s <= 10 ? 11 : s <= 13 ? 12 : s <= 16 ? 1 : s <= 19 ? 2 : s <= 22 ? 3 : s <= 25 ? 4 : s <= 29 ? 5 : 6, SCELTA = 14, NUOVO = 15, GITA = 23, FINE = 30;
function piano(S) {
  const C = { [NUOVO]: 'nuovo', 24: 'invalsi' }, libere = w => !C[w] && w !== SCELTA && w !== GITA && w > 1 && w < FINE, met = (t, da, a) => { const W = []; for (let w = da; w <= a; w++) if (libere(w)) W.push(w); if (W.length) C[pesca(S, W)] = t; };
  const nb = 5 + floor(caso(S) * 3); C[nb] = 'bullo'; C[nb + 4] = 'lunedi'; const via = new Set(mesci(S, ['cellulare', 'temi', 'supplente', 'cotta', 'verifica', 'consiglio', 'febbre', 'chat']).slice(0, [4, 3, 0][S.liv]));
  met('presenta', 26, 28); met('sole', 26, 29); met('freddo', 12, 18); met('libri', 3, 11); met('litigio', 3, 12); for (const t of ['festa', 'febbre', 'consiglio', 'verifica', 'temi', 'cellulare', 'supplente', 'cotta', 'chat']) if (!via.has(t)) met(t, 2, 28); if (S.liv === 2) met('litigio', 17, 28); return C;
}
// ---- una classe nuova
const DURI = { prepot: 3.4, moto: 1.6, voce: 1.1, copia: 1.5, ansia: 1.2, timido: 1, sogna: .8, buffo: .6, occhi: .5, solo: .2, gara: .3, gentile: -1.8, calmo: -2, spiega: -1.3 };
export function nuova({ liv = 1, modo = 'anno', seme = (Math.random() * 2 ** 31) | 0 } = {}) {
  const S = { liv, modo, seme, sett: modo === 'mese' ? 26 : 1, da: modo === 'mese' ? 26 : 1, a: modo === 'mese' ? 29 : FINE, K: {}, ids: [], posti: [], rel: {}, sh: {}, visti: {}, ins: {}, fatti: [], ev: {}, sguardi: 0, bul: null };
  const T = []; for (let i = 0; i < 40; i++) { const L = [...mesci(S, CAST.filter(x => x.f)).slice(0, 10), ...mesci(S, CAST.filter(x => !x.f)).slice(0, 10)].map(x => ({ x, tr: [x.tr[0], pesca(S, x.tr[1])] })), has = new Set(L.map(q => q.x.id)), sc = SCINTILLE.filter(q => q.every(z => has.has(z))).length, pre = L.filter(q => q.tr.includes('prepot')).length; if (sc < 3 || pre < 1 || pre > [1, 2, 4][liv] || pre < [1, 1, 2][liv]) { if (T.length || i < 39) { i -= caso(S) < .85 ? 1 : 0; continue; } } T.push([L.reduce((s, q) => s + q.tr.reduce((a, t) => a + DURI[t], 0), 0), L]); }
  T.sort((a, b) => a[0] - b[0]); const L = T[[floor(T.length * .06), floor(T.length * .5), floor(T.length * .95)][liv]][1];
  for (const { x, tr } of mesci(S, L)) { S.ids.push(x.id); S.K[x.id] = { tr, st: 34 + caso(S) * 22 + (tr.includes('spiega') || tr.includes('gara') ? 14 : 0) - (tr.includes('copia') ? 5 : 0) - liv * 2, ser: 46 + caso(S) * 16 - (tr.includes('ansia') ? 6 : 0) - liv * 2, leg: 34 + caso(S) * 18 - liv * 2, fid: 0, noti: [], ind: {}, mossi: [], tm: 0, parl: -9, casa: -9, rip: -9, mal: 0, fondo: 0, vuoto: 0, log: {}, dentro: 1 }; }
  const M = mesci(S, S.ids), am = {}; S.arr = modo === 'anno' ? M.find(x => !S.K[x].tr.includes('prepot')) : null; const V = M.filter(x => x !== S.arr);
  const lega = (a, b, v) => { S.rel[ch(a, b)] = v; if (v > 0) { am[a] = (am[a] || 0) + 1; am[b] = (am[b] || 0) + 1; } }; for (const a of V) { if (am[a]) continue; const c = V.filter(b => b !== a && !scin(a, b) && !S.rel[ch(a, b)] && (am[b] || 0) < 2).map(b => [caso(S) + (PER[a].f === PER[b].f ? .8 : 0) + (PER[a].ama === PER[b].ama ? .4 : 0) + (S.K[a].tr.some(t => S.K[b].tr.includes(t)) ? .3 : 0) - (am[b] || 0) * .3, b]).sort((p, q) => q[0] - p[0])[0]; if (c) lega(a, c[1], 2.2); }
  for (let i = 0; i < [1, 2, 3][liv]; i++) { const a = pesca(S, V), b = pesca(S, V.filter(x => x !== a && !rel(S, a, x) && !scin(a, x))); if (b) lega(a, b, -2.3); }
  // a settembre ognuno si siede dove vuole: gli amici insieme, chi fa rumore in fondo
  const fatti = new Set(), C = []; for (const a of V) { if (fatti.has(a)) continue; const b = V.find(x => x !== a && !fatti.has(x) && rel(S, a, x) >= 2); fatti.add(a); if (b) fatti.add(b); C.push([a, b]); } const so = C.filter(c => !c[1]).map(c => c[0]), P = C.filter(c => c[1]); while (so.length > 1) P.push([so.shift(), so.shift()]); if (so.length) P.push([so[0], null]); const ru = c => c.reduce((s, x) => s + (x && (rumoroso(S.K[x]) || S.K[x].tr.includes('buffo')) ? 1 : 0), 0) + caso(S) * .9; P.sort((a, b) => ru(a) - ru(b)); while (P.length < 10) P.push([null, null]); S.posti = P.flat().map(x => x || null);
  S.cal = modo === 'anno' ? piano(S) : Object.fromEntries(mesci(S, ['chat', 'cotta', 'presenta', 'litigio', 'temi', 'consiglio', 'sole']).slice(0, 4).map((t, i) => [26 + i, t]));
  if (modo === 'mese') for (const id of S.ids) { const k = S.K[id]; k.st = cl(k.st + 12 + caso(S) * 12); k.sc = caso(S) < .5 ? 'so' : 'ca'; k.fa = 1; k.fid = caso(S) < .3 ? 1 : 0; k.noti = caso(S) < .5 ? [k.tr[0]] : []; }
  if (modo === 'mese') for (const e of effetti(S)) S.sh[chiave(e)] = 1; // si arriva a maggio: le cose si erano già viste una volta
  S.inizio = Object.fromEntries(S.ids.map(x => [x, [S.K[x].st, S.K[x].ser, S.K[x].leg].map(round)])); return S;
}
// ---- la gita: stanze separate, tre per le ragazze e tre per i ragazzi
export function stanzeVuote(S) { const F = S.ids.filter(x => PER[x].f), M = S.ids.filter(x => !PER[x].f), P = Array(24).fill(null); F.forEach((x, i) => { P[i] = x; }); M.forEach((x, i) => { P[12 + i] = x; }); return P; }
// ---- l'esame, con le regole vere (D.Lgs. 62/2017, art. 8): media fra ammissione e media delle prove, arrotondata da 0,5 in su
const voto = v => cl(4.5 + v * .058, 5, 10);
export function scritti(S) { for (const id of S.ids) { const k = S.K[id], C = PER[id], m = x => (x === C.su ? 8 : x === C.giu ? -9 : 0), cal = (k.ser - 52) * .1; k.amm = max(6, floor(voto(k.st + (k.ser - 50) * .05) + .5)); k.pr = Object.fromEntries(['L', 'M', 'I'].map(x => [x, max(4, min(10, floor(voto(k.st + m(x) + cal + (caso(S) - .5) * 9) + .5)))])); k.d = { forte: C.su + (1 + floor(caso(S) * 4)), debole: C.giu + (1 + floor(caso(S) * 4)) }; } }
export function colloquio(S, id, come) {
  const k = S.K[id], b = voto(k.st + (k.ser - 50) * .1), r = {}; let v; if (come === 'ama') { const q = k.ser * .5 + k.st * .32 + k.leg * .1 + k.fid * 5 + (k.amaNoto ? 5 : 0) - (k.log.bullo ? 10 : 0); r.n = q >= 60 ? 3 : q >= 44 ? 2 : 1; v = b + [0, -1.2, .4, 1.6][r.n]; r.t = `x.ama.${r.n}${1 + floor(caso(S) * 2)}`; }
  else { const q = k.st + (come === 'forte' ? 12 : -8) + (k.ser - 50) * .15; r.ok = q >= (come === 'forte' ? 46 : 52); v = b + (come === 'forte' ? r.ok ? .7 : -1.3 : r.ok ? 1.9 : -1.6); r.n = r.ok ? 3 : 1; r.q = `q.${k.d[come]}`; r.t = r.q + (r.ok ? '.s' : '.n'); }
  k.come = come; k.pr.C = max(4, min(10, floor(v + .5))); const m = (k.pr.L + k.pr.M + k.pr.I + k.pr.C) / 4; r.voto = k.voto = max(6, floor((k.amm + m) / 2 + .5)); r.lode = k.lode = k.voto === 10 && k.amm === 10 && m >= 9.5; r.esito = k.esito = esito(S, id); r.ric = k.ric = ricordo(S, id, r.n); k.nx = r.n; cambia(S, id, 0, r.n === 3 ? 3 : r.n === 1 ? -3 : 0); return r;
}
export function eco(S, id) { const k = S.K[id], am = S.ids.filter(x => x !== id && rel(S, id, x) >= 2)[0]; if (k.log.bullo) return ['y.bullo', id]; if (k.log.salvo) return ['y.salvo', id, k.log.salvo]; if (k.occ) return ['y.occhiali', id]; if (k.seg) return ['y.segreto', id]; const sp = Object.keys(S.sh).find(q => q.startsWith('spiega:') && q.endsWith(':' + id) && S.sh[q] > 2); if (sp && k.st > 50) return ['y.spiega', id, sp.split(':')[1]]; if (am && k.leg > 42) return ['y.amico', id, am]; if (k.leg < 30) return ['y.solo', id]; return [k.ser >= 50 ? 'y.calmo' : 'y.teso', id]; }
export function esito(S, id) { const k = S.K[id], C = PER[id], n = SERVE[C.so], st = k.st + (n ? n === C.su ? 6 : n === C.giu ? -7 : 0 : 9); if (k.log.bullo && k.ser < 45) return 4; if ((k.sc || 'ca') === 'so') return st >= 58 && k.ser >= 52 ? 1 : k.leg >= 48 || k.ser >= 56 ? 3 : 4; return k.st >= 55 && k.ser >= 44 ? 2 : k.leg >= 48 || k.ser >= 56 ? 3 : 4; }
export function ricordo(S, id, n) { const k = S.K[id], L = [], sc = S.ids.find(x => scin(id, x) && (S.sh['scintilla:' + scin(id, x).join(':')] || 0) > 1), am = S.posti.includes(id) && Object.entries(S.ins).filter(([q, v]) => v > 4 && q.split('|').includes(id)).map(([q]) => q.split('|').find(x => x !== id)).find(x => rel(S, id, x) >= 1.4), sp = Object.keys(S.sh).find(q => q.startsWith('spiega:' + id + ':') && S.sh[q] > 2);
  if (k.log.bullo) return ['k.bullo', id]; if (k.log.salvo) L.push(['k.salvo', id]); if (k.occ) L.push(['k.occhiali', id]); if (k.seg) L.push(['k.segreto', id]); if (sc) L.push(['k.scintilla', id, sc]); if (k.nuovo) L.push(['k.nuovo', id]); if (L.length) return pesca(S, L);
  if (sp) L.push(['k.spiega', id, sp.split(':')[2]]); if (am) L.push(['k.banco', id, am]); if (k.gita) L.push(['k.gita', id]); if (k.cb > 0) L.push(['k.casa', id]); if (k.cb < 0) L.push(['k.casano', id]); if (k.sc === 'so' && (k.esito || esito(S, id)) === 1) L.push(['k.sogno', id]); if (k.sc === 'ca' && (k.esito || esito(S, id)) === 4) L.push(['k.sognono', id]); if (k.come === 'ama' && n === 3) L.push(['k.esame', id]); if (k.tm > 9) L.push(['k.mosso', id], ['k.mosso', id]); if (k.vuoto > 6) L.push(['k.solo', id]); if (k.fondo > 13) L.push(['k.fondo', id]); return L.length ? pesca(S, L) : ['k.niente', id]; }
export function risultato(S) {
  const I = S.ids, md = f => I.reduce((s, x) => s + f(S.K[x]), 0) / I.length, es = (md(k => k.voto || 6) - 6) * 25, ser = md(k => k.ser), leg = md(k => k.leg), str = md(k => [0, 100, 78, 58, 10][k.esito || 4]), sta = f => I.filter(x => f(S.K[x].leg)).length, tot = es * .24 + ser * .27 + leg * .24 + str * .25;
  const c = tot < 46 || str < 42 ? 'salita' : leg < 60 && sta(x => x < 46) >= 5 && sta(x => x >= 54) >= 7 ? 'divisa' : leg >= 64 && ser >= 58 && es >= 45 ? 'una' : es >= 58 && leg < 52 ? 'bravi' : es < 46 && leg + ser >= 108 ? 'gita' : 'strade'; return { es, ser, leg, str, tot, c, stelle: tot >= 70 ? 3 : tot >= 60 ? 2 : tot >= 50 ? 1 : 0 };
}
