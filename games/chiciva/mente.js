// Tre modi di amministrare la valle, per le prove e per la dimostrazione: a caso, ingordo, ragionato. Usano solo affiggi() e costruisci(), come chi gioca.
import { affiggi, costruisci, giudizio, con, tipo, nido, forzaF, forzaDi, fatta, vivi, entrate, impegnato, caso, LUOGHI, OPERE, LIV } from './regole.js';
const { max, min, floor, round } = Math;
export const mente = (come, seme = 1) => ({ come, t: 1, rs: seme });
const r = b => { b.rs = b.rs * 48271 % 2147483647; return b.rs / 2147483647; };
export function agisci(s, b, dt) {
  if ((b.t -= dt) > 0 || s.esito !== null) return; b.t = 3.5; const N = [...s.L.keys()].slice(0, 9);
  if (b.come === 'caso') { b.t = 4 + r(b) * 8; if (r(b) < .25) { const k = Object.keys(OPERE)[floor(r(b) * 4)]; costruisci(s, k); return; } const i = floor(r(b) * 10); if (r(b) < .12) return void affiggi(s, i, 0); affiggi(s, i, min(s.cassa + s.L[i].premio, s.L[i].premio + 10 * (1 + floor(r(b) * 16)))); return; }
  // ingordo: premi dappertutto dove si guadagna di più, sempre più alti, senza guardare chi c'è e come sta; poi tutto sul passo
  if (b.come === 'ingordo') { b.t = 6; for (const k of ['fucina', 'locanda']) if (s.t > 200 && s.op[k] === undefined && s.cassa > OPERE[k].c) { costruisci(s, k); return; } const L = N.filter(i => tipo(s.L[i]) !== 'guardia').sort((a, c) => LUOGHI[s.L[c].k].rende - LUOGHI[s.L[a].k].rende); for (const i of [8, ...L]) if (i !== 8 || s.t > 240) if (tipo(s.L[i]) !== 'guardia' && !impegnato(s, i) && s.cassa >= 40) { affiggi(s, i, s.L[i].premio + (i === 8 ? floor(s.cassa) : 40)); if (r(b) < .5) return; } return; }
  // ragionato: un posto alla volta, il premio più basso che fa muovere abbastanza gente; tiene da parte per il passo; costruisce quello che serve
  const aperti = N.filter(i => s.L[i].premio > 0), lib = vivi(s).filter(e => ['libero', 'riposa', 'cura', 'compra', 'attesa'].includes(e.st)), resta = LIV[s.liv].neve - s.t, liberi = N.filter(i => s.L[i].st === 'libero').length;
  for (const i of aperti) if (!impegnato(s, i)) { const R = basta(s, i, lib); if (R && R > s.L[i].premio && R - s.L[i].premio <= s.cassa) affiggi(s, i, R); else if (!R) { b.no = { ...(b.no || {}), [i]: s.t + 40 }; affiggi(s, i, 0); } }
  const op = [['erbe', () => liberi >= 1], ['locanda', () => liberi >= 1], ['fucina', () => liberi >= 2], ['guardia', () => s.t > 260 && s.cassa > 350]]; for (const [k, ok] of op) if (s.op[k] === undefined && ok() && s.cassa >= OPERE[k].c + 25) { costruisci(s, k); return; }
  if (aperti.length >= 2 || s.op.erbe === undefined && liberi >= 1 && s.cassa < 200) return;
  const C = N.filter(i => tipo(s.L[i]) !== 'guardia' && !s.L[i].premio && !((b.no?.[i] || 0) > s.t)).map(i => ({ i, R: basta(s, i, lib) })).filter(c => c.R && c.R <= s.cassa).map(c => { const l = s.L[c.i], v = l.k === 'rocca' ? (resta < 420 || liberi >= 4 ? 5000 : -1) : tipo(l) === 'vedere' ? (liberi < 2 && LUOGHI[l.k].liv > 2 ? 0 : 70) : LUOGHI[l.k].rende * max(40, resta - 120) + 60; return { ...c, p: v / c.R }; }).filter(c => c.p > .8).sort((a, c) => c.p - a.p);
  if (C[0]) affiggi(s, C[0].i, C[0].R);
}
// il premio più basso con cui un gruppo sano parte davvero: si prova con gli stessi giudizi che danno loro
export function basta(s, i, lib) {
  const l = s.L[i], sani = lib.filter(e => e.hp > e.v * .7 && e.fat < .6); if (!sani.length) return 0; const T = tipo(l);
  for (let R = 20; R <= 900; R += R < 100 ? 10 : R < 250 ? 25 : 50) { if (T !== 'liberare') { if (sani.some(e => giudizio(s, e, i, R, []).esito === 'si')) return R; continue; } let G = [...sani]; for (let k = 0; k < 8 && G.length; k++) { const no = G.map(e => ({ e, g: giudizio(s, e, i, R, G.filter(o => o !== e)) })).filter(x => x.g.esito !== 'si'); if (!no.length) break; const via = no.reduce((a, x) => x.g.u < a.g.u ? x : a).e; G = G.filter(e => e !== via); } if (G.length && forzaF(nido(s, i)) / max(1, forzaDi(G, LUOGHI[l.k].tag)) < .68) return R; } return 0;
}
