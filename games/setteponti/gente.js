// Sette ponti: le persone, i legami fra loro e la campagna. Nessun livello da comprare: cambia solo la strada scelta per la propria classe.
import { unita, CLASSI, chiave } from './regole.js';
import { PONTI, battaglia, aCaso } from './campi.js';
// A = aspetto per i ritratti (js/attori.js); d = particolari della figura sul campo
export const GENTE = {
  capitana: { n: 'Ottavia Renn', c: 'guardia', f: 1, eta: 44, st: { hp: 23 }, dal: 0, A: { f: 1, eta: 47, p: '#e2b18c', h: '#5a4634', t: 'raccolti', a: 'tunica', c: '#2f5d7a', c2: '#d9cfb8', cr: '#d8b050', oc: '#4b5d38' }, chi: 'Comanda la Guardia dei Ponti da undici anni. È entrata a quindici, per avere un tetto.' },
  tello: { n: 'Tello Marn', c: 'corazza', f: 0, eta: 58, st: {}, dal: 0, A: { f: 0, eta: 60, p: '#d9a37f', h: '#8d867c', t: 'stempiati', a: 'pelliccia', c: '#4a5a66', c2: '#7d8890', cr: '#6e6558', barba: 2, sp: 1.12 }, chi: 'Guardia da quarant’anni. Sua figlia abita sull’altra riva, e non si parlano da sei.' },
  isotta: { n: 'Isotta Bray', c: 'lanciere', f: 1, eta: 23, st: {}, dal: 0, A: { f: 1, eta: 23, p: '#f1cdb4', h: '#a4532c', t: 'treccia', a: 'tunica', c: '#4d7360', c2: '#e8dcc2', cr: '#8a6a3a', oc: '#4b7a5a' }, chi: 'Figlia di mugnai. Ha imparato la lancia allontanando i ladri di farina.' },
  dario: { n: 'Dario Quell', c: 'arco', f: 0, eta: 31, st: {}, dal: 0, A: { f: 0, eta: 31, p: '#c98f69', h: '#231a15', t: 'spettinati', a: 'tunica', c: '#6b5a34', c2: '#c9b98a', cr: '#4a3a22', barba: 1 }, chi: 'Cacciava di frodo nei boschi del conte. Fra la prigione e la Guardia ha scelto la Guardia.' },
  nives: { n: 'Nives Aldric', c: 'cerusico', f: 1, eta: 36, st: {}, dal: 0, A: { f: 1, eta: 38, p: '#ecc3a6', h: '#2a2024', t: 'raccolti', a: 'tunica', c: '#7a4a5a', c2: '#efe6d6', cr: '#b8a07a', cap: 'velo', cc: '#e6dccb' }, chi: 'Ha studiato medicina di nascosto. Cura prima e chiede il nome dopo.' },
  ruggero: { n: 'Ruggero Falk', c: 'cavallo', f: 0, eta: 29, st: {}, dal: 1, A: { f: 0, eta: 29, p: '#ecc3a6', h: '#a5814a', t: 'riga', a: 'divisa', c: '#3f4f86', c2: '#d9cfb8', oc: '#5a7f9c' }, chi: 'Il più giovane dei Falk. Suo fratello Guido porta la bandiera del maresciallo.' },
  pietra: { n: 'Pietra Sund', c: 'scure', f: 1, eta: 27, st: {}, dal: 2, A: { f: 1, eta: 29, p: '#b57a54', h: '#1c1512', t: 'corti', a: 'pelliccia', c: '#7a3f2c', c2: '#caa87a', cr: '#5e4a36', sp: 1.14 }, chi: 'Taglialegna. Ha portato in spalla sua madre per tre giorni, fino al ponte.' },
  milo: { n: 'Milo Verrat', c: 'araldo', f: 0, eta: 19, st: {}, dal: 2, A: { f: 0, eta: 19, p: '#f1cdb4', h: '#4d3120', t: 'riga', a: 'tunica', c: '#a8743a', c2: '#f0e2c4', cr: '#7a2f2f' }, chi: 'Cresciuto alla corte del maresciallo, che lo ha raccolto da bambino. Suona da quando ha memoria.' },
  casimiro: { n: 'Casimiro Toll', c: 'guardia', f: 0, eta: 40, st: { hp: 21, att: 11, dif: 3, rap: 6 }, dal: 9, A: { f: 0, eta: 42, p: '#d9a37f', h: '#3a2a20', t: 'corti', a: 'divisa', c: '#6a3a3a', c2: '#d9cfb8', baffi: 1 }, chi: 'Diciotto anni alla dogana. Conta le monete e le persone, e non gli tornano più i conti.' },
  edda: { n: 'Edda Lorn', c: 'cavallo', f: 1, eta: 33, st: { arma: 'spada', att: 9, hp: 20, rap: 8 }, dal: 9, A: { f: 1, eta: 33, p: '#9a6342', h: '#17120f', t: 'coda', a: 'divisa', c: '#4a2f3a', c2: '#d9cfb8' }, chi: 'Cavalca da corriere: ha portato gli ordini del maresciallo, finché li ha letti.' }
};
export const ALTRI = { corrado: { n: 'Corrado Vesten', A: { f: 0, eta: 63, p: '#e2b392', h: '#9a948a', t: 'ordinati', a: 'pelliccia', c: '#5a2a2e', c2: '#d9cfb8', cr: '#3a2f2a', barba: 1 } }, guido: { n: 'Guido Falk', A: { f: 0, eta: 36, p: '#ecc3a6', h: '#8a6a3a', t: 'ordinati', a: 'divisa', c: '#6a2328', c2: '#d9cfb8', oc: '#5a7f9c', barba: 1 } }, osvin: { n: 'Osvin', A: { f: 0, eta: 51, p: '#e2b392', h: '#5a3a26', t: 'stempiati', a: 'pelliccia', c: '#6a3a2a', c2: '#c9b98a', cr: '#8a6a4a', baffi: 1, sp: 1.15 } }, madre: { n: 'Badessa Irma', A: { f: 1, eta: 70, p: '#ecc3a6', h: '#cfc8c0', t: 'raccolti', a: 'tunica', c: '#3a3a44', c2: '#e6e0d4', cr: '#8a8a94', cap: 'velo', cc: '#2f2f3a' } } };
const PELLI = ['#f1cdb4', '#e2b392', '#d9a37f', '#c98f69', '#9a6342'], PEL = ['#2e1d13', '#4d3120', '#75502f', '#a98245', '#6b3a22', '#7f7c78'];
export const aspettoNemico = v => typeof v === 'string' ? (GENTE[v] || ALTRI[v])?.A : { f: v % 4 === 0 ? 1 : 0, eta: 20 + v % 30, p: PELLI[v % 5], h: PEL[v % 6], t: v % 4 === 0 ? ['coda', 'corti', 'treccia'][v % 3] : ['corti', 'spettinati', 'ordinati', 'rasati', 'riga'][(v >> 3) % 5], a: 'tunica', c: '#7a2f34', c2: '#c9bda6', cr: '#3a2a26', barba: v % 4 && v % 3 === 0 ? 1 : 0 };
// legami: a, b, titolo dei due colloqui (i testi sono in storia.js)
export const LEGAMI = [['capitana', 'tello'], ['capitana', 'nives'], ['isotta', 'dario'], ['isotta', 'tello'], ['dario', 'nives'], ['ruggero', 'capitana'], ['ruggero', 'pietra'], ['pietra', 'nives'], ['milo', 'isotta'], ['milo', 'ruggero'], ['casimiro', 'tello'], ['casimiro', 'pietra'], ['edda', 'ruggero'], ['edda', 'dario']];
export const SOGLIE = [3, 8]; // turni finiti fianco a fianco
export const pronto = id => { const g = GENTE[id], u = unita(g.c, { id, l: 0, n: g.n.split(' ')[0], volto: id, ...g.st }); u.max = u.hp; return u; };
export const corpo = (id, ab) => ({ ...pronto(id), ab: ab || null });
export const MARGINE = 3, STRADE_DAL = 3;
export const nuovaCampagna = (seme, liv) => ({ seme, liv, k: 0, giorni: MARGINE, vivi: Object.keys(GENTE).filter(i => !GENTE[i].dal), morti: [], ab: {}, acc: {}, leg: {}, letti: {}, sc: {}, conta: {}, giorniPersi: 0 });
export const legAttivi = c => { const L = {}; for (const [a, b] of LEGAMI) { const k = chiave(a, b), n = c.leg[k] || 0; if (n && c.vivi.includes(a) && c.vivi.includes(b)) L[k] = n; } return L; };
// quali colloqui si possono leggere al campo
export const colloqui = c => LEGAMI.map(([a, b]) => { const k = chiave(a, b), p = c.acc[k] || 0, n = c.leg[k] || 0; return { a, b, k, p, n, apre: n < 2 && p >= SOGLIE[n], manca: n < 2 ? Math.max(0, SOGLIE[n] - p) : 0 }; }).filter(q => c.vivi.includes(q.a) && c.vivi.includes(q.b));
export function monta(c, sq) {
  const o = { togli: 0, metti: [] }; // le scelte fatte cambiano chi si trova davanti
  if (c.k === 2 && c.sc.presi === 'tieni') o.togli++; if (c.k === 6 && c.sc.febbre === 'dire') o.togli += 2; if (c.k === 5 && c.sc.milo === 'via') o.togli++; if (c.k === 6 && c.sc.milo === 'resta') o.togli++;
  if (c.k === 3) o.metti.push(['fante', 6, 4, { par: ['capitana', 'tello', ...(c.sc.presi === 'libera' ? ['isotta', 'dario', 'nives', 'ruggero', 'pietra', 'milo'] : [])], persona: 'casimiro' }]); if (c.k === 5) o.metti.push(['lancia', 5, 0, { par: ['ruggero', 'capitana'], persona: 'edda' }]);
  const s = battaglia(c.k, sq.map(id => corpo(id, c.ab[id])), legAttivi(c), c.liv, c.seme + c.k * 77 + c.giorniPersi, o); for (const u of s.U) if (u.persona) { const g = pronto(u.persona), i = u.i, par = u.par; Object.assign(u, g, { id: u.persona, l: 1, i, par, volto: u.persona, fermo: 1 }); delete u.persona; } return s;
}
export function chiudiBattaglia(c, s) { // solo dopo una vittoria
  const M = s.U.filter(u => GENTE[u.id] && (u.l === 0 || u.par) && u.hp <= 0).map(u => u.id), nuovi = s.U.filter(u => u.nuovo && u.hp > 0).map(u => u.id); for (const id of M) if (c.vivi.includes(id)) { c.vivi.splice(c.vivi.indexOf(id), 1); c.morti.push({ id, k: c.k }); } c.vivi.push(...nuovi); for (const k in s.acc) c.acc[k] = (c.acc[k] || 0) + s.acc[k]; for (const k in s.conta) c.conta[k] = (c.conta[k] || 0) + s.conta[k];
  c.k++; for (const id in GENTE) if (GENTE[id].dal === c.k && !c.vivi.includes(id)) { c.vivi.push(id); nuovi.push(id); } return { M, nuovi };
}
export function battagliaACaso(seme, liv, r) { const T = Object.keys(GENTE).filter(i => i !== 'capitana'); const L = ['capitana']; while (L.length < 6) { const i = r.pick(T); if (!L.includes(i)) L.push(i); } const leg = {}; for (const [a, b] of LEGAMI) if (L.includes(a) && L.includes(b)) leg[chiave(a, b)] = 1; const ab = Object.fromEntries(L.map(i => [i, r.int(0, 1)])); return { L, leg, ab }; }
export { PONTI, aCaso, CLASSI };
