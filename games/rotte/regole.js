// Rotte: le regole, senza disegno. Stato tutto JSON. I prezzi vengono solo dalle scorte: chi compra le svuota, chi vende le riempie, notizie e stagioni le spostano.
import { strada, DOVE } from './mare.js';
import { piano } from './mente.js';
const { min, max, round, floor, exp, random } = Math;
export const PORTI = Object.keys(DOVE);
// base: prezzo solito nel Mediterraneo · n: quanta ne gira in un porto · gua: quanta se ne guasta al giorno
export const MERCI = { grano: { b: 14, n: 130, gua: .004 }, sale: { b: 8, n: 140 }, legname: { b: 10, n: 120 }, formaggio: { b: 20, n: 70, gua: .005 }, vino: { b: 22, n: 90, gua: .005 }, cera: { b: 34, n: 55 }, cotone: { b: 30, n: 80 }, vetro: { b: 42, n: 45, fra: 1 }, zucchero: { b: 52, n: 50 }, panni: { b: 60, n: 50 }, pepe: { b: 85, n: 40 }, argento: { b: 110, n: 28 }, seta: { b: 130, n: 22 } };
export const M = Object.keys(MERCI);
// o: quello che abbonda (quanto costa rispetto al solito) · c: quello che si cerca
export const PORTO = {
  venezia: { o: { panni: .62, vetro: .55, legname: .6 }, c: { grano: 1.4, sale: 1.6, cotone: 1.42, zucchero: 1.4, pepe: 1.42, seta: 1.32 }, banco: 1, cant: 1 },
  ragusa: { o: { argento: .68, cera: .62 }, c: { grano: 1.4, sale: 1.45, vino: 1.35, panni: 1.25, seta: 1.25 }, banco: 1 },
  messina: { o: { grano: .55, seta: .72 }, c: { legname: 1.45, cotone: 1.3, vetro: 1.35, panni: 1.35, pepe: 1.3 }, cant: 1 },
  modone: { o: { vino: .7 }, c: { grano: 1.4, legname: 1.45, sale: 1.45, panni: 1.25 }, voce: .4 },
  candia: { o: { vino: .55, formaggio: .58, grano: .7 }, c: { sale: 1.45, cotone: 1.3, vetro: 1.3, panni: 1.3, argento: 1.2 }, banco: 1, cant: 1 },
  costantinopoli: { o: { grano: .6, cera: .66, seta: .66 }, c: { vino: 1.45, formaggio: 1.45, zucchero: 1.35, panni: 1.4, pepe: 1.35 }, cant: 1 },
  famagosta: { o: { zucchero: .55, sale: .45 }, c: { legname: 1.45, formaggio: 1.4, vino: 1.4, panni: 1.35, argento: 1.25 } },
  beirut: { o: { cotone: .55, pepe: .68 }, c: { cera: 1.35, vetro: 1.45, panni: 1.4, argento: 1.32 } },
  alessandria: { o: { pepe: .56, zucchero: .68 }, c: { legname: 1.6, formaggio: 1.4, cera: 1.45, vetro: 1.45, argento: 1.38 } },
};
for (const p of PORTI) PORTO[p].k = { ...PORTO[p].o, ...PORTO[p].c };
export const NAVI = { barca: { nome: 'Barca', cap: 40, vel: 1, paga: .6, fuga: .5, costo: 300 }, cocca: { nome: 'Cocca', cap: 100, vel: 1.15, paga: 1.6, fuga: .3, costo: 1000 }, galea: { nome: 'Galea da mercato', cap: 75, vel: .78, paga: 4, fuga: .85, costo: 1900 } };
export const RUOLI = {
  debito: { porto: 'venezia', nave: 'barca', oro: 600, deb: 450, scad: 120 },
  societa: { porto: 'venezia', nave: 'cocca', oro: 1200, deb: 0, quota: 900 },
  sfida: { porto: 'ragusa', nave: 'barca', oro: 600, deb: 0 },
  provviste: { porto: 'venezia', nave: 'cocca', oro: 700, deb: 0, lista: { grano: 120, sale: 60, cotone: 40 } },
};
export const LIV = {
  facile: { n: 1.25, pir: .7, riv: .5, casa: .5, int: .03, meta: 1 }, medio: { n: 1, pir: 1, riv: .8, casa: .7, int: .04, meta: 1 }, difficile: { n: .85, pir: 1.35, riv: 1.05, casa: .97, int: .05, meta: 1.2 },
};
export const DUR = { breve: 300, lunga: 900 }, META = { breve: { debito: 7000, societa: 5000, provviste: 3000 }, lunga: { debito: 18000, societa: 12000, provviste: 9000 } };
// i tre rivali: che cosa cercano sempre, per un motivo che si vede
export const RIVALI = [
  { id: 'nani', nome: 'Alvise Nani', col: '#e0705a', casa: 'venezia', ama: ['pepe', 'zucchero', 'panni', 'vetro'], nave: 'cocca', dice: 'spezie e zucchero' },
  { id: 'spinola', nome: 'Bianca Spinola', col: '#6fb0e8', casa: 'costantinopoli', ama: ['grano', 'seta', 'legname', 'vino'], nave: 'galea', dice: 'grano e seta, e corre dove c’è una carestia', corre: 1 },
  { id: 'resti', nome: 'Marin Resti', col: '#c08be0', casa: 'ragusa', ama: ['argento', 'cera', 'panni', 'cotone', 'sale'], nave: 'barca', dice: 'argento, cera e sale', },
];
export const r = s => { s.seme = s.seme + 0x6D2B79F5 | 0; let t = Math.imul(s.seme ^ s.seme >>> 15, 1 | s.seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = (s, l) => l[floor(r(s) * l.length)], ri = (s, a, b) => a + floor(r(s) * (b - a + 1));
// ---- calendario: si parte il 1° marzo
const ME = [31, 30, 31, 30, 31, 31, 30, 31, 30, 31, 31, 28], NM = ['marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre', 'gennaio', 'febbraio'];
export function data(g) { let y = floor(g / 365), d = g % 365, m = 0; while (d >= ME[m]) d -= ME[m++]; return { d: d + 1, m, nome: NM[m], anno: 1420 + y + (m > 9 ? 1 : 0), t: `${d + 1} ${NM[m]}` }; }
export const inverno = g => { const m = data(g).m; return m >= 8 && m <= 11; };
// stagioni: raccolti (nostra scelta di gioco)
const STAG = { grano: m => m >= 3 && m <= 6 ? 1.4 : m <= 2 ? .75 : 1, vino: m => m >= 7 && m <= 9 ? 1.4 : m >= 4 && m <= 6 ? .75 : 1, cotone: m => m >= 7 && m <= 9 ? 1.5 : m >= 3 && m <= 5 ? .7 : 1 };
export const stagione = (p, g, giorno) => PORTO[p].o[g] && STAG[g] ? STAG[g](data(giorno).m) : 1;
// ---- prezzi
export const solito = (p, g) => MERCI[g].b * PORTO[p].k[g], enne = (s, g) => MERCI[g].n * LIV[s.liv].n;
// quanto un mercato torna da solo verso il normale, ogni giorno: chi batte sempre la stessa rotta lo trova ancora vuoto, o ancora pieno
export const RIP = .015;
const forma = q => max(.35, min(3, max(.02, q) ** -.6));
export const prezzo = (s, p, g, d = 0) => solito(p, g) * forma((s.m[p][g] + d) / enne(s, g));
export const giusto = (p, g, giorno) => solito(p, g) * forma(stagione(p, g, giorno));
const SOCIO = (s, p) => s.socio === p;
// chi non paga alla scadenza perde la fiducia dei mercanti: compra più caro e vende peggio finché non è passata
export const sfiducia = s => s.sfid > s.g || s.deb > 1 && s.scad > 0 && s.g > s.scad;
const su = (s, p) => (SOCIO(s, p) ? .97 : 1.04) * (sfiducia(s) ? 1.18 : 1), giu = (s, p) => (SOCIO(s, p) ? 1.03 : .96) * (sfiducia(s) ? .72 : 1);
export const chiede = (s, p, g, q) => { let t = 0; for (let i = 1; i <= q; i++) t += prezzo(s, p, g, -i); return round(t * su(s, p)); };
export const offre = (s, p, g, q) => { let t = 0; for (let i = 1; i <= q; i++) t += prezzo(s, p, g, i); return round(t * giu(s, p)); };
export const pieno = c => M.reduce((a, g) => a + (c[g] || 0), 0), cap = s => NAVI[s.nave].cap, libero = s => cap(s) - Math.ceil(pieno(s.c));
export const maxCompra = (s, p, g) => { let q = min(libero(s), floor(s.m[p][g]) - 1), t = 0, k = 0; const f = su(s, p); for (; k < q; k++) { t += prezzo(s, p, g, -k - 1) * f; if (t > s.oro) break; } return max(0, k); };
export const maxVende = (s, g) => floor((s.c[g] || 0) + .001);
export const valore = c => M.reduce((a, g) => a + (c[g] || 0) * MERCI[g].b * .8, 0);
export const patrimonio = s => { let v = s.oro - s.deb + valore(s.c) + (s.mag ? valore(s.mag.c) : 0) + (NAVI[s.nave].costo - NAVI[RUOLI[s.ruolo].nave].costo) * .5 + (s.due ? s.due.oro + valore(s.due.c) + 150 : 0); const q = RUOLI[s.ruolo].quota; if (q) v = v - q - max(0, v - 1200) * .5; return round(v); };
export const ricco = a => round(a.oro + valore(a.c));
// ---- notizie: causa, porto, che cosa cambia, quando comincia, quanto dura
const EV = {
  carestia: s => { const p = pick(s, PORTI.filter(x => PORTO[x].c.grano)); return { p, f: { grano: .16, ...(PORTO[p].c.formaggio ? { formaggio: .4 } : {}) }, d: ri(s, 60, 85) }; },
  guerra: s => { const p = pick(s, PORTI.filter(x => x !== 'venezia')), f = {}; for (const [g, v] of [['legname', .2], ['argento', .32], ['grano', .4], ['vino', .5]]) if (PORTO[p].c[g]) f[g] = v; if (!Object.keys(f).length) return null; return { p, f, d: ri(s, 50, 75), per: 1 }; },
  naufragio: s => { const p = pick(s, PORTI), g = pick(s, Object.keys(PORTO[p].c)), da = pick(s, PORTI.filter(x => PORTO[x].o[g] && x !== p)); return { p, g, da, f: { [g]: .24 }, d: ri(s, 40, 55) }; },
  fiera: s => { const p = pick(s, ['messina', 'ragusa', 'costantinopoli', 'candia', 'venezia']), f = {}; for (const g of ['panni', 'seta', 'pepe', 'vetro', 'zucchero']) if (PORTO[p].c[g]) f[g] = .3; return { p, f, d: 22, avv: ri(s, 28, 42) }; },
  raccolto: s => { const g = pick(s, ['grano', 'vino', 'cotone', 'zucchero', 'formaggio']), p = pick(s, PORTI.filter(x => PORTO[x].o[g])); return { p, g, f: { [g]: 2.7 }, d: ri(s, 45, 65) }; },
  carovana: s => { const p = pick(s, ['beirut', 'alessandria']); return { p, g: 'pepe', f: { pepe: 2.5 }, d: ri(s, 40, 55) }; },
  nozze: s => { const p = pick(s, ['costantinopoli', 'famagosta', 'ragusa']), f = {}; for (const g of ['argento', 'panni', 'zucchero', 'seta', 'vino']) if (PORTO[p].c[g]) f[g] = .32; return { p, f, d: 20, avv: ri(s, 26, 40) }; },
  corsari: s => ({ p: pick(s, PORTI.filter(x => x !== 'venezia')), f: {}, d: ri(s, 45, 70), per: 1 }),
  incendio: s => { const p = pick(s, PORTI.filter(x => PORTO[x].c.legname)), f = { legname: .18 }; if (PORTO[p].c.vetro) f.vetro = .4; if (PORTO[p].c.panni) f.panni = .5; return { p, f, d: ri(s, 40, 55) }; },
};
const RITMO = ['carestia', 'carestia', 'guerra', 'naufragio', 'naufragio', 'naufragio', 'fiera', 'fiera', 'raccolto', 'raccolto', 'carovana', 'nozze', 'corsari', 'incendio', 'incendio'];
function nasce(s) { for (let k = 0; k < 12; k++) { const t = pick(s, RITMO), e = EV[t](s); if (!e || s.ev.some(x => x.p === e.p && x.fi > s.g)) continue; const a = s.g + (e.avv || 0); s.ev.push({ id: ++s.nid, t, p: e.p, g: e.g, da: e.da, f: e.f, na: s.g, in: a, fi: a + e.d, per: e.per ? 1 : 0 }); return; } }
export const attivo = (e, g) => g >= e.in && g < e.fi;
// giorni perché una notizia arrivi da un porto all’altro: Modone sta sulla strada di tutti
export const viaVoce = (da, a) => da === a ? 0 : round(strada(da, a).g * (PORTO[a].voce ? .55 : .9) + 2);
export const sentite = (s, p, g = s.g) => s.ev.filter(e => e.na + viaVoce(e.p, p) <= g && e.fi > g - 25);
const annota = (s, e, da) => { if (s.note.some(n => n.id === e.id)) return 0; s.note.unshift({ ...e, su: s.g, da }); return 1; };
export const vedi = (s, p) => { s.tac[p] = { g: s.g, p: Object.fromEntries(Object.keys(PORTO[p].k).map(g => [g, round(prezzo(s, p, g))])) }; };
// ---- partita nuova
export function nuovo({ ruolo = 'debito', liv = 'medio', dur = 'breve', seme } = {}) {
  const R = RUOLI[ruolo], s = { v: 1, ruolo, liv, dur, seme: seme ?? floor(random() * 2e9), g: 0, fin: DUR[dur], porto: R.porto, nave: R.nave, oro: R.oro, deb: R.deb, scad: R.scad || 0, c: {}, m: {}, ev: [], nid: 0, tac: {}, note: [], riv: [], mag: null, socio: null, due: null, com: null, off: null, dato: {}, vis: {}, dia: [], tratte: [], perso: 0, guad: {}, danno: 0, giro: 0 };
  for (const p of PORTI) { s.m[p] = {}; for (const g in PORTO[p].k) s.m[p][g] = enne(s, g) * stagione(p, g, 0) * (.9 + r(s) * .2); }
  nasce(s); nasce(s); for (const e of s.ev) { if (e.in === e.na) { e.na = e.in = -ri(s, 6, 20); } for (const g in e.f) if (e.in < 0) s.m[e.p][g] = enne(s, g) * e.f[g]; }
  s.riv = RIVALI.map(R => ({ id: R.id, nave: R.nave, oro: round(900 * (.7 + LIV[liv].riv * .5)), c: {}, porto: R.casa, att: ri(s, 2, 5), v: null }));
  if (R.lista) s.lista = Object.fromEntries(Object.entries(R.lista).map(([g, q]) => [g, q * (dur === 'lunga' ? 2.5 : 1)])); s.meta = ruolo === 'sfida' ? 0 : round(META[dur][ruolo] * LIV[liv].meta / 50) * 50; s.prossima = ri(s, 8, 14); arrivo(s, true); return s;
}
// ---- un giorno che passa. Restituisce ciò che è successo e si deve raccontare
export function giorno(s, mare = 0) {
  s.g++; const L = LIV[s.liv];
  if (s.g >= s.prossima) { nasce(s); s.prossima = s.g + ri(s, 8, 15); } if (s.g % 30 === 0) s.ev = s.ev.filter(e => e.fi > s.g - 40);
  for (const p of PORTI) { const T = {}; for (const e of s.ev) if (e.p === p && attivo(e, s.g)) for (const g in e.f) T[g] = e.f[g]; for (const g in s.m[p]) { const n = enne(s, g), t = T[g], x = s.m[p][g], a = n * (t ?? stagione(p, g, s.g)); s.m[p][g] = x + (a - x) * (t && (t < 1 ? x > a && s.ev.some(e => e.p === p && e.f[g] && s.g - e.in < 12) : x < a) ? .16 : RIP); } }
  s.oro -= NAVI[s.nave].paga; if (s.oro < 0) { s.deb += -s.oro; s.oro = 0; if (!s.scad || s.scad < s.g) s.scad = s.g + 60; }
  if (s.deb > .5) s.deb *= 1 + L.int / 10 * (s.scad && s.g > s.scad ? 2 : 1);
  for (const [c, k] of [[s.c, 1], [s.mag?.c, .4], [s.due?.c, 1]]) if (c) for (const g of ['grano', 'formaggio', 'vino']) if (c[g]) { const q = c[g]; c[g] = q * (1 - MERCI[g].gua * k); if (c === s.c) s.guasto = (s.guasto || 0) + q - c[g]; }
  for (const a of s.riv) muovi(s, a); if (s.due) muovi(s, s.due, 1);
}
// rivali e seconda nave: comprano e vendono con le stesse regole, e sanno solo ciò che si sente nel porto in cui stanno
export function muovi(s, a, mia) {
  if (a.v) { a.v.f++; if (a.v.f < a.v.g) return; const e = s.ev.find(x => x.per && x.p === a.v.a && attivo(x, s.g)); if (e && r(s) < .05) for (const g in a.c) a.c[g] = floor(a.c[g] * .6); a.porto = a.v.a; a.v = null; a.att = mia ? 2 : ri(s, 3, 6); const u0 = a.oro; vende(s, a, a.porto); const gu = a.oro - u0 - (a.speso || 0); if (!mia && gu > 0) a.oro -= round(gu * (1 - LIV[s.liv].casa)); a.speso = 0; if (mia) { const resto = 300, k = max(0, round((a.oro - resto - (a.tenuto || 0)) * .8)); if (k > 20) { a.oro -= k; s.oro += k; a.reso = (a.reso || 0) + k; a.ultimo = { g: s.g, k, p: a.porto }; } } return; }
  if (--a.att > 0) return; const R = RIVALI.find(x => x.id === a.id), N = NAVI[a.nave], pi = piano(s, a.porto, { oro: a.oro, cap: N.cap * (mia ? 1 : .55 + LIV[s.liv].riv * .45), vel: N.vel, ama: R?.ama, corre: R?.corre, solo: a.linea, note: sentite(s, a.porto), paga: mia ? 1 : 2 });
  if (!pi) { if (mia) { a.v = { da: a.porto, a: a.linea.find(x => x !== a.porto), f: 0, g: round(strada(...a.linea).g * N.vel * 1.2) }; return; } a.att = 4; const d = pick(s, PORTI.filter(x => x !== a.porto)); a.v = { da: a.porto, a: d, f: 0, g: round(strada(a.porto, d).g * N.vel) }; return; }
  a.segno = []; for (const [g, q] of pi.lista) { const n = min(q, floor(s.m[a.porto][g]) - 1); if (n < 1) continue; const c = chiedeR(s, a.porto, g, n); if (c > a.oro) continue; a.oro -= c; a.speso = (a.speso || 0) + c; s.m[a.porto][g] -= n; a.c[g] = (a.c[g] || 0) + n; a.segno.push(g); }
  a.v = { da: a.porto, a: pi.dest, f: 0, g: round(strada(a.porto, pi.dest).g * N.vel * 1.15) }; a.ult = { p: a.porto, g: s.g, c: { ...a.c }, a: pi.dest };
}
const chiedeR = (s, p, g, q) => { let t = 0; for (let i = 1; i <= q; i++) t += prezzo(s, p, g, -i); return round(t * 1.04); };
function vende(s, a, p) { for (const g in a.c) { if (!PORTO[p].k[g]) continue; const q = floor(a.c[g]); let t = 0; for (let i = 1; i <= q; i++) t += prezzo(s, p, g, i); a.oro += round(t * .96); s.m[p][g] += q; delete a.c[g]; } for (const g in a.c) if (a.c[g] < 1) delete a.c[g]; }
// ---- che cosa succede arrivando
export function arrivo(s, primo) {
  const p = s.porto, nu = []; vedi(s, p); s.vis[p] = (s.vis[p] || 0) + 1; for (const e of sentite(s, p)) if (annota(s, e, p)) nu.push(e.id); if (s.socio) lettera(s); s.nuove = nu; s.letto = 0; s.aff = null; if (primo) return;
  if (s.deb > 1 && s.scad && s.g > s.scad && !(s.pig > s.g - 45)) { s.pig = s.g; s.sfid = s.g + 200; const v0 = s.deb; const c = min(s.oro, s.deb); s.oro -= c; s.deb -= c; const pre = []; for (const g of [...M].reverse()) { if (s.deb < 1) break; const q = floor(s.c[g] || 0); if (!q) continue; const u = MERCI[g].b * .4, n = min(q, Math.ceil(s.deb / u)); s.c[g] -= n; s.deb = max(0, s.deb - n * u); pre.push([g, n]); } s.aff = { t: 'pegno', oro: round(c), pre, resta: round(s.deb), era: round(v0) }; s.dia.push({ g: s.g, t: 'pegno', p }); }
  if (s.com && s.com.p === p && s.g <= s.com.en) s.comQui = 1; else s.comQui = 0; if (s.com && s.g > s.com.en) { const m = round(s.com.paga * .2); s.oro -= min(s.oro, m); s.dia.push({ g: s.g, t: 'mancata', p: s.com.p, m }); s.fallita = { ...s.com, m }; s.com = null; }
  // una commissione ogni tanto: qualcuno qui vuole una merce entro una data
  s.off = null; if (!s.com && r(s) < .5) { const l = Object.keys(PORTO[p].c), g = pick(s, l), da = PORTI.filter(x => PORTO[x].o[g]).sort((a, b) => strada(a, p).g - strada(b, p).g)[0]; if (da) { const q = min(30, max(6, round(enne(s, g) * .35))), k = round(q * solito(p, g) * 1.1 / 10) * 10; s.off = { p, g, q, paga: k, en: s.g + round(strada(p, da).g * 2.6) + 14, da, chi: ri(s, 1, 1e9) }; } }
}
const lettera = s => { vedi(s, s.socio); for (const e of sentite(s, s.socio)) annota(s, e, s.socio); };
// ---- mosse di chi gioca
export function compra(s, g, q) { const p = s.porto; q = floor(min(q, maxCompra(s, p, g))); if (q < 1) return 0; const c = chiede(s, p, g, q); s.oro -= min(c, s.oro); s.m[p][g] -= q; const a = s.c[g] || 0; (s.pag ??= {})[g] = ((s.pag[g] || 0) * a + c) / (a + q); s.c[g] = a + q; vedi(s, p); return c; }
export function vendi(s, g, q) { const p = s.porto; q = min(q, maxVende(s, g)); if (q < 1) return 0; const c = offre(s, p, g, q), costo = (s.pag?.[g] || 0) * q; s.oro += c; s.m[p][g] += q; s.c[g] -= q; if (s.c[g] < .5) delete s.c[g]; s.guad[g] = (s.guad[g] || 0) + c - costo; const u = c - costo; if (u > (s.colpo?.u || 0)) s.colpo = { u: round(u), g, q, p, gi: s.g }; vedi(s, p); return c; }
export const consegna = s => { const L = s.lista; let n = 0; if (!L || s.porto !== 'venezia') return 0; for (const g in L) { const q = min(L[g] - (s.dato[g] || 0), maxVende(s, g)); if (q > 0) { s.dato[g] = (s.dato[g] || 0) + q; s.c[g] -= q; if (s.c[g] < .5) delete s.c[g]; n += round(q * solito('venezia', g)); } } s.oro += n; return n; };
export const manca = s => { const L = s.lista; return L ? Object.keys(L).reduce((a, g) => a + L[g] - (s.dato[g] || 0), 0) : 0; };
export function onora(s) { const c = s.com; if (!c || c.p !== s.porto || maxVende(s, c.g) < c.q) return 0; s.c[c.g] -= c.q; if (s.c[c.g] < .5) delete s.c[c.g]; s.oro += c.paga; s.dia.push({ g: s.g, t: 'commissione', p: c.p, m: c.paga, me: c.g }); s.com = null; s.comQui = 0; return c.paga; }
export const paga = (s, q) => { q = min(q, s.oro, Math.ceil(s.deb)); s.oro -= q; s.deb -= q; if (s.deb < 1) { s.deb = 0; s.scad = 0; s.dia.push({ g: s.g, t: 'debito0', p: s.porto }); } return q; };
export const fido = s => max(0, round((400 + max(0, patrimonio(s)) * .5 - s.deb) / 50) * 50);
export const presta = (s, q) => { q = min(q, fido(s)); if (q < 1) return 0; s.oro += q; s.deb += q; if (!s.scad || s.scad < s.g) s.scad = s.g + 120; return q; };
export const costoNave = (s, k) => round(NAVI[k].costo - NAVI[s.nave].costo * .5);
export const cambiaNave = (s, k) => { const c = costoNave(s, k); if (c > s.oro || k === s.nave || pieno(s.c) > NAVI[k].cap) return 0; s.oro -= c; s.nave = k; s.danno = 0; s.dia.push({ g: s.g, t: 'nave', p: s.porto, me: k }); return 1; };
export const COSTI = { socio: 250, mag: 200, due: 700 }, SPAZIO = 120;
export const prendiSocio = s => { if (s.socio || s.oro < COSTI.socio) return 0; s.oro -= COSTI.socio; s.socio = s.porto; lettera(s); s.dia.push({ g: s.g, t: 'socio', p: s.porto }); return 1; };
export const affitta = s => { if (s.mag || s.oro < COSTI.mag) return 0; s.oro -= COSTI.mag; s.mag = { p: s.porto, c: {} }; s.dia.push({ g: s.g, t: 'mag', p: s.porto }); return 1; };
export const posa = (s, g, q) => { q = min(q, maxVende(s, g), SPAZIO - Math.ceil(pieno(s.mag.c))); if (q < 1) return 0; s.c[g] -= q; if (s.c[g] < .5) delete s.c[g]; s.mag.c[g] = (s.mag.c[g] || 0) + q; return q; };
export const riprendi = (s, g, q) => { q = min(q, floor((s.mag.c[g] || 0) + .001), libero(s)); if (q < 1) return 0; s.mag.c[g] -= q; if (s.mag.c[g] < .5) delete s.mag.c[g]; s.c[g] = (s.c[g] || 0) + q; return q; };
export const seconda = (s, linea) => { if (s.due) { s.due.linea = linea; return 1; } if (s.oro < COSTI.due) return 0; s.oro -= COSTI.due; s.due = { id: 'due', nave: 'barca', oro: 400, c: {}, porto: s.porto, att: 1, v: null, linea }; if (!linea.includes(s.porto)) { s.due.v = { da: s.porto, a: linea[0], f: 0, g: strada(s.porto, linea[0]).g }; } s.dia.push({ g: s.g, t: 'due', p: s.porto, me: linea }); return 1; };
export const ripara = s => { const c = s.danno * 60; if (!s.danno || s.oro < c) return 0; s.oro -= c; s.danno = 0; return 1; };
// ---- partire: giorni, pericoli, spese, tutto detto prima
export function rischio(s, a, { costa = 0, scorta = 0 } = {}) {
  const st = strada(s.porto, a), N = NAVI[s.nave], g = max(3, round(st.g * N.vel * (costa ? 1.4 : 1) * (1 + s.danno * .15))), per = s.note.filter(e => e.per && (e.p === a || e.p === s.porto) && attivo(e, s.g)).length, reale = s.ev.filter(e => e.per && (e.p === a || e.p === s.porto) && attivo(e, s.g)).length, inv = inverno(s.g + g / 2);
  const f = n => (costa ? .3 : 1) * (.006 + n * .022) * LIV[s.liv].pir * (scorta ? .12 : 1), q = (n, k) => 1 - (1 - n) ** k; const te = (inv ? .022 : [2, 3, 4, 5].includes(data(s.g + g / 2).m) ? .002 : .006) * (costa ? .45 : 1);
  const v = valore(s.c) / .8, pir = min(.75, q(f(per), st.g)), pirV = min(.75, q(f(reale), st.g)), tem = min(.7, q(te, g)); return { g, pir, pirV, tem, cScorta: round(25 + st.g * 5), cAss: round(v * (.02 + pir * .42 + tem * .28)), v: round(v), per: per > 0, inv };
}
export function salpa(s, a, o = {}) {
  const R = rischio(s, a, o); if (o.scorta) s.oro -= R.cScorta; if (o.ass) s.oro -= R.cAss; if (s.oro < 0) { s.deb -= s.oro; s.oro = 0; }
  const ev = []; if (r(s) < R.pirV) ev.push({ f: ri(s, 1, R.g - 1), t: 'pirati' }); if (r(s) < R.tem) ev.push({ f: ri(s, 1, R.g - 1), t: 'tempesta' }); if (R.g > 4 && r(s) < .5) { const t = pick(s, ['nave', 'nave', 'nave', 'svendita', 'relitto', 'bonaccia']); if (t !== 'bonaccia' || !R.inv) ev.push({ f: ri(s, 2, R.g - 1), t }); }
  ev.sort((x, y) => x.f - y.f); s.tratte.push([s.porto, a]); s.v_ = null; s.via = { da: s.porto, a, f: 0, g: R.g, ev, ass: o.ass ? 1 : 0, scorta: o.scorta ? 1 : 0, costa: o.costa ? 1 : 0 }; s.nuove = []; s.off = null; s.giro++; return R;
}
// un giorno di mare: '' | 'incontro' | 'arrivo'
export function naviga(s) { const v = s.via; giorno(s, 1); v.f++; const e = v.ev[0]; if (e && v.f >= e.f && v.f < v.g) { v.ev.shift(); s.inc = incontro(s, e.t); return 'incontro'; } if (v.f >= v.g) { s.porto = v.a; s.via = null; arrivo(s); return 'arrivo'; } return ''; }
function incontro(s, t) {
  const v = s.via, N = NAVI[s.nave], ca = pieno(s.c) / N.cap;
  if (t === 'pirati') return { t, fuga: max(.1, min(.95, N.fuga + (v.scorta ? .4 : 0) + (1 - ca) * .25)), costo: round(30 + valore(s.c) * .16) };
  if (t === 'tempesta') return { t, tiene: max(.25, (s.nave === 'cocca' ? .65 : .52) - s.danno * .12), giorni: ri(s, 5, 8) };
  if (t === 'nave') { const p = pick(s, PORTI.filter(x => x !== v.a && x !== v.da)), nu = []; const d = max(2, round(strada(p, v.a).g * .5)); s.tac[p] = !s.tac[p] || s.tac[p].g < s.g - d ? { g: s.g - d, p: Object.fromEntries(Object.keys(PORTO[p].k).map(g => [g, round(prezzo(s, p, g))])) } : s.tac[p]; for (const e of sentite(s, p)) if (annota(s, e, p)) nu.push(e.id); return { t, p, d, nu }; }
  if (t === 'svendita') { const l = Object.keys(PORTO[v.a].c), g = pick(s, l), pr = round(MERCI[g].b * .62 * 10) / 10, q = min(ri(s, 10, 22), libero(s), floor(s.oro / pr)); return q < 3 ? { t: 'bonaccia', giorni: 3 } : { t, g, q, pr }; }
  if (t === 'relitto') { const g = pick(s, ['vino', 'cera', 'cotone', 'legname', 'panni']), q = min(ri(s, 5, 12), libero(s)); return q < 2 ? { t: 'bonaccia', giorni: 3 } : { t, g, q, giorni: 2 }; }
  return { t: 'bonaccia', giorni: ri(s, 3, 5) };
}
const togli = (s, k) => { const p = []; let v = 0; for (const g of M) { const q = Math.ceil((s.c[g] || 0) * k * (MERCI[g].fra && s.inc?.t === 'tempesta' ? 1.5 : 1)); const n = min(q, floor(s.c[g] || 0)); if (n > 0) { s.c[g] -= n; if (s.c[g] < .5) delete s.c[g]; p.push([g, n]); v += n * MERCI[g].b; } } s.perso += round(v); let rim = 0; if (s.via?.ass) { rim = round(v * .85); s.oro += rim; } return { p, v: round(v), rim }; };
export function risolvi(s, k) { // restituisce com’è andata
  const i = s.inc, v = s.via; let o = { t: i.t, k };
  if (i.t === 'pirati') { if (k === 'paga' && s.oro >= i.costo) { s.oro -= i.costo; o.m = i.costo; } else if (r(s) < i.fuga) o.ok = 1; else { o = { ...o, ...togli(s, .6) }; const c = round(s.oro * .25); s.oro -= c; o.oro = c; s.danno = min(3, s.danno + 1); s.dia.push({ g: s.g, t: 'corsari', p: v.a, m: o.v, rim: o.rim }); } if (k !== 'paga' && o.ok) s.dia.push({ g: s.g, t: 'fuga', p: v.a }); }
  if (i.t === 'tempesta') { if (k === 'riparo') { v.g += i.giorni; o.giorni = i.giorni; } else if (k === 'getta') { o = { ...o, ...togli(s, .22) }; } else if (r(s) < i.tiene) o.ok = 1; else { o = { ...o, ...togli(s, .45) }; s.danno = min(3, s.danno + 1); s.dia.push({ g: s.g, t: 'tempesta', p: v.a, m: o.v, rim: o.rim }); } }
  if (i.t === 'svendita' && k === 'si') { const c = round(i.q * i.pr); s.oro -= min(s.oro, c); const a = s.c[i.g] || 0; (s.pag ??= {})[i.g] = ((s.pag[i.g] || 0) * a + c) / (a + i.q); s.c[i.g] = a + i.q; o.m = c; }
  if (i.t === 'relitto' && k === 'si') { v.g += i.giorni; const a = s.c[i.g] || 0; (s.pag ??= {})[i.g] = (s.pag[i.g] || 0) * a / (a + i.q); s.c[i.g] = a + i.q; }
  if (i.t === 'bonaccia') v.g += i.giorni; s.inc = null; return o;
}
export const aspetta = (s, n = 5) => { for (let i = 0; i < n; i++) giorno(s); s.nuove = []; const p = s.porto; vedi(s, p); for (const e of sentite(s, p)) if (annota(s, e, p)) s.nuove.push(e.id); if (s.socio) lettera(s); if (s.off && s.off.en < s.g + 15) s.off = null; };
export const finita = s => s.g >= s.fin;
// ---- conti finali
export function esito(s) {
  const v = patrimonio(s), cl = [{ id: 'io', v }, ...s.riv.map(a => ({ id: a.id, v: ricco(a) }))].sort((a, b) => b.v - a.v), pos = cl.findIndex(x => x.id === 'io') + 1, m = s.meta; let st;
  if (s.ruolo === 'sfida') st = pos === 1 ? (v > cl[1].v * 1.3 ? 3 : 2) : pos === 2 ? 1 : 0; else if (s.ruolo === 'provviste') st = manca(s) ? 0 : v >= m ? 3 : v >= m * .6 ? 2 : 1; else st = s.deb > 1 && s.ruolo === 'debito' ? 0 : v >= m * 1.4 ? 3 : v >= m ? 2 : v >= m * .6 ? 1 : 0;
  return { v, cl, pos, st, vinto: st >= 2 };
}
