// Sette ponti: le regole della battaglia. Nessun disegno, nessun dado: ogni scontro ha un solo esito e si può sapere prima.
// Campo di 8×10 caselle. Lati: 0 = la Guardia dei Ponti, 1 = gli avversari, 2 = i carri della gente in fuga.
import { rng } from '../../js/util.js';
export const LW = 8, LH = 10, N = 80, X = i => i % 8, Y = i => i / 8 | 0, I = (x, y) => y * 8 + x;
const { max, min, abs } = Math;
export const dist = (a, b) => abs(X(a) - X(b)) + abs(Y(a) - Y(b));
export const VIC = Array.from({ length: N }, (_, i) => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([a, b]) => [X(i) + a, Y(i) + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 10).map(([x, y]) => I(x, y)));
// c = passi per entrare, k = passi per chi va a cavallo, d = riparo (toglie danno), v = vita che ridà a inizio turno
export const TERRA = {
  '.': { n: 'Prato', c: 1, k: 1, d: 0, t: 'Si cammina bene, ma non ripara.' }, '=': { n: 'Strada', c: 1, k: 1, d: 0, t: 'Si cammina bene, ma non ripara.' }, p: { n: 'Ponte', c: 1, k: 1, d: 0, t: 'Stretto: chi ci sta sopra lo chiude.' },
  f: { n: 'Bosco', c: 2, k: 3, d: 2, t: 'Ripara bene. A cavallo ci si entra a fatica.' }, c: { n: 'Colle', c: 2, k: 2, d: 1, t: 'Ripara un poco. Da qui gli archi tirano una casella più lontano.' }, g: { n: 'Guado', c: 2, k: 2, d: -2, t: 'Con l’acqua alla vita si subisce di più.' },
  h: { n: 'Casa', c: 1, k: 1, d: 2, t: 'Muri spessi: ripara bene.' }, t: { n: 'Torre', c: 1, k: 1, d: 3, v: 4, t: 'Il riparo migliore. Chi ci sta riprende 4 di vita a ogni turno.' }, D: { n: 'Portone', c: 1, k: 1, d: 1, t: 'Il portone da difendere.' },
  '~': { n: 'Acqua', c: 99, k: 99, d: 0, t: 'Troppo profonda: non si passa.' }, q: { n: 'Arcata caduta', c: 99, k: 99, d: 0, t: 'Il ponte qui è crollato: non si passa.' }, r: { n: 'Roccia', c: 99, k: 99, d: 0, t: 'Non si passa.' }, m: { n: 'Muro', c: 99, k: 99, d: 0, t: 'Non si passa. Le frecce lo scavalcano.' }
};
// il triangolo: ogni arma ne batte una
export const BATTE = { spada: 'ascia', ascia: 'lancia', lancia: 'spada' }, TRI = 3, ARMI = { spada: 'Spada', lancia: 'Lancia', ascia: 'Ascia', arco: 'Arco', mano: 'Bastone', nulla: 'Nessuna arma' };
export const tri = (a, b) => BATTE[a] === b ? TRI : BATTE[b] === a ? -TRI : 0;
// classi: vita, colpo, difesa, rapidità, passi. pi = lettera delle due strade
export const CLASSI = {
  guardia: { n: 'Guardia', arma: 'spada', hp: 22, att: 10, dif: 4, rap: 7, pas: 4, t: 'Sta bene ovunque, ma non regge da sola.' },
  lanciere: { n: 'Lancia', arma: 'lancia', hp: 21, att: 10, dif: 4, rap: 5, pas: 4, t: 'Ferma i cavalli: contro di loro colpisce 4 in più.' },
  scure: { n: 'Scure', arma: 'ascia', hp: 23, att: 12, dif: 2, rap: 4, pas: 4, t: 'Colpisce fortissimo e si ripara poco.' },
  corazza: { n: 'Corazza', arma: 'ascia', hp: 26, att: 10, dif: 7, rap: 2, pas: 3, t: 'Quasi niente la ferisce. È lenta: spesso chi la affronta colpisce due volte.' },
  cavallo: { n: 'Cavallo', arma: 'lancia', hp: 21, att: 10, dif: 3, rap: 6, pas: 6, cav: 1, t: 'Arriva dove serve. Teme le lance e i boschi.' },
  arco: { n: 'Arco', arma: 'arco', hp: 17, att: 10, dif: 2, rap: 6, pas: 4, t: 'Tira a due caselle e nessuno risponde, se non ha un arco. Da vicino non può difendersi.' },
  cerusico: { n: 'Cura', arma: 'mano', hp: 17, att: 6, dif: 2, rap: 5, pas: 4, t: 'Ridà 8 di vita a chi le sta accanto.' },
  araldo: { n: 'Tromba', arma: 'spada', hp: 17, att: 7, dif: 2, rap: 8, pas: 5, t: 'La tromba fa agire di nuovo, nello stesso turno, chi ha già agito e sta accanto.' },
  torcia: { n: 'Torcia', arma: 'mano', hp: 15, att: 5, dif: 2, rap: 5, pas: 3, t: 'Porta il fuoco al ponte. Se arriva sotto le arcate e nessuno interviene entro un turno, il ponte brucia.' },
  carro: { n: 'Carro', arma: 'nulla', hp: 26, att: 0, dif: 3, rap: 0, pas: 2, t: 'Gente in fuga. Alla fine del turno va avanti di due caselle, se la strada è libera e se non l’hai fermato.' }
};
// le due strade di ogni classe: si sceglie una volta sola e ognuna cambia il modo di combattere
export const STRADE = {
  guardia: [['prima', 'Risposta', 'Quando qualcuno attacca, colpisce per prima questa spada.'], ['guida', 'Guida', 'Chi sta accanto colpisce 1 in più e subisce 1 in meno.']],
  lanciere: [['lunga', 'Picca lunga', 'Colpisce anche a due caselle, e da lì spesso nessuno risponde.'], ['trafigge', 'Affondo', 'Quando attacca, ferisce anche chi sta subito dietro al bersaglio.']],
  scure: [['abbatte', 'Abbattere', 'Boschi, colli e torri non riparano dai suoi colpi.'], ['furia', 'Spalle al muro', 'Con metà vita o meno colpisce 3 in più.']],
  corazza: [['muro', 'Muraglia', 'Chi le passa accanto si deve fermare lì.'], ['spinge', 'Spinta', 'Chi è colpito arretra di una casella. Se dietro è chiuso, subisce 3 in più.']],
  cavallo: [['riparte', 'Toccata e fuga', 'Dopo il colpo può usare i passi avanzati.'], ['carica', 'Carica', 'Colpisce 1 in più per ogni casella corsa prima, fino a 3.']],
  arco: [['lungo', 'Arco lungo', 'Tira anche a tre caselle.'], ['mirato', 'Mira ferma', 'Se non si è mosso, colpisce 3 in più.']],
  cerusico: [['lontano', 'Mani veloci', 'Cura anche a due caselle.'], ['campo', 'Campo di cura', 'Cura 5 a tutti quelli che ha accanto, insieme.']],
  araldo: [['eco', 'Squillo lontano', 'La tromba si sente anche a due caselle.'], ['animo', 'Squillo d’attacco', 'Chi riparte grazie alla tromba colpisce 2 in più.']]
};
export const strada = (k, ab) => STRADE[k]?.find(q => q[0] === ab);
export function unita(k, o = {}) { const c = CLASSI[k]; return { k, l: 1, arma: c.arma, hp: c.hp, max: c.hp, att: c.att, dif: c.dif, rap: c.rap, pas: c.pas, cav: c.cav || 0, ab: null, fatto: 0, corsa: 0, ...o }; }
export const uno = (s, id) => s.U.find(u => u.id === id), su = (s, i) => s.U.find(u => u.i === i && u.hp > 0 && !u.via), vivi = (s, l) => s.U.filter(u => u.hp > 0 && !u.via && (l === undefined || u.l === l)), ter = (s, i) => TERRA[s.m[i]];
export const nemici = (a, b) => (a.l === 1) !== (b.l === 1);
export const costo = (s, u, i) => { const t = ter(s, i); return u.cav ? t.k : t.c; };
// fin dove arriva: C[i] passi spesi (99 = no), da[i] casella prima, n[i] caselle percorse
export function strade(s, u, passi = u.resto ?? u.pas, lib) {
  const C = new Array(N).fill(99), da = {}, n = { [u.i]: 0 }, occ = {}, ferma = {}; for (const q of vivi(s)) if (q !== u) { occ[q.i] = q; if (q.ab === 'muro' && nemici(q, u)) for (const v of VIC[q.i]) ferma[v] = 1; }
  C[u.i] = 0; const Q = [u.i]; while (Q.length) { let b = 0; for (let k = 1; k < Q.length; k++) if (C[Q[k]] < C[Q[b]]) b = k; const i = Q.splice(b, 1)[0]; if (ferma[i] && i !== u.i) continue; for (const v of VIC[i]) { const c = C[i] + costo(s, u, v), q = occ[v]; if (c > passi || c >= C[v] || (q && !lib && nemici(q, u))) continue; C[v] = c; da[v] = i; n[v] = n[i] + 1; if (!Q.includes(v)) Q.push(v); } }
  const L = []; for (let i = 0; i < N; i++) if (C[i] < 99 && (!occ[i] || i === u.i)) L.push(i); return { C, da, n, L };
}
export const via = (S, i) => { const L = [i]; while (S.da[i] !== undefined) L.unshift(i = S.da[i]); return L; };
export function gittata(s, u, i = u.i) { if (u.arma === 'nulla') return [9, 0]; if (u.arma === 'arco') return [2, 2 + (s.m[i] === 'c' ? 1 : 0) + (u.ab === 'lungo' ? 1 : 0)]; return [1, u.ab === 'lunga' ? 2 : 1]; }
export const arriva = (s, u, i, j) => { const [a, b] = gittata(s, u, i), d = dist(i, j); return d >= a && d <= b; };
// legami: s.leg['a|b'] = 1 o 2, vale quando i due stanno accanto
export const chiave = (a, b) => a < b ? a + '|' + b : b + '|' + a;
export function vicini(s, u, i = u.i) { let g = 0, p = 0; for (const v of VIC[i]) { const q = su(s, v); if (!q || q === u || q.l !== u.l) continue; p += s.leg?.[chiave(u.id, q.id)] || 0; if (q.ab === 'guida') g = 1; } return min(2, p) + g; }
// quanto toglie un colpo di a (fermo in ia) a d (fermo in id), voce per voce
export function voci(s, a, ia, d, id, corsa = a.corsa) {
  const V = [['Colpo', a.att]], T = tri(a.arma, d.arma), r = ter(s, id).d, w = vicini(s, a, ia), z = vicini(s, d, id);
  if (T) V.push([T > 0 ? `${ARMI[a.arma]} contro ${ARMI[d.arma].toLowerCase()}` : `${ARMI[a.arma]} contro ${ARMI[d.arma].toLowerCase()}`, T]); if (d.cav && a.k === 'lanciere') V.push(['Contro il cavallo', 4]); if (w) V.push(['Chi ha accanto', w]);
  if (a.ab === 'furia' && a.hp * 2 <= a.max) V.push(['Spalle al muro', 3]); if (a.ab === 'carica' && corsa) V.push(['Carica', min(3, corsa)]); if (a.ab === 'mirato' && ia === a.i && !a.corsa) V.push(['Mira ferma', 3]); if (a.animo) V.push(['Squillo', 2]);
  V.push(['Difesa', -d.dif]); if (r && !(a.ab === 'abbatte' && r > 0)) V.push([ter(s, id).n, -r]); if (z) V.push(['Chi ha accanto', -z]); return V;
}
export const danno = (s, a, ia, d, id, corsa) => max(1, voci(s, a, ia, d, id, corsa).reduce((t, v) => t + v[1], 0));
const dietro = (a, b) => { const x = X(b) + Math.sign(X(b) - X(a)), y = Y(b) + Math.sign(Y(b) - Y(a)); return (X(a) === X(b) || Y(a) === Y(b)) && x >= 0 && y >= 0 && x < 8 && y < 10 ? I(x, y) : -1; };
// l'intero scontro, senza toccare niente: colpi in ordine e vita alla fine
export function scontro(s, a, d, ia = a.i, corsa = a.corsa) {
  const da = danno(s, a, ia, d, d.i, corsa), ri = arriva(s, d, d.i, ia), dd = ri ? danno(s, d, d.i, a, ia, 0) : 0; let ha = a.hp, hd = d.hp; const L = []; const z = a.ab === 'spinge' ? dietro(ia, d.i) : -2, chiuso = z > -2 && (z < 0 || costo(s, d, z) > 9 || su(s, z)); const pa = da + (chiuso ? 3 : 0);
  const col = (q, extra) => { if (ha <= 0 || hd <= 0) return; if (q) { hd = max(0, hd - pa); L.push([1, pa, hd]); } else if (ri) { ha = max(0, ha - dd); L.push([0, dd, ha]); } };
  if (d.ab === 'prima' && ri) { col(0); col(1); } else { col(1); col(0); } if (a.rap >= d.rap + 4) col(1); else if (ri && d.rap >= a.rap + 4) col(0);
  const x = a.ab === 'trafigge' && dist(ia, d.i) === 1 ? dietro(ia, d.i) : -1, q = x >= 0 && su(s, x); const altro = q && nemici(q, a) && L.some(c => c[0]) ? { id: q.id, n: min(q.hp, danno(s, a, ia, q, x, corsa)) } : null;
  return { L, ha, hd, da: pa, dd, ri, doppio: L.filter(c => c[0]).length > 1, doppioLui: L.filter(c => !c[0]).length > 1, spinto: z >= 0 && !chiuso && hd > 0 && ha > 0 && L.some(c => c[0]) ? z : -1, altro };
}
// ---------- che cosa può fare, da una casella
export const bersagli = (s, u, i = u.i) => vivi(s).filter(q => nemici(q, u) && arriva(s, u, i, q.i));
export const curabili = (s, u, i = u.i) => u.k !== 'cerusico' ? [] : vivi(s).filter(q => q !== u && q.l !== 1 && u.l !== 1 && q.hp < q.max && dist(i, q.i) <= (u.ab === 'lontano' ? 2 : 1));
export const richiamabili = (s, u, i = u.i) => u.k !== 'araldo' ? [] : vivi(s, u.l).filter(q => q !== u && q.fatto && q.k !== 'araldo' && dist(i, q.i) <= (u.ab === 'eco' ? 2 : 1));
export const parlabili = (s, u, i = u.i) => vivi(s, 1).filter(q => q.par?.includes(u.id) && dist(i, q.i) === 1);
export const CURA = 8, CAMPO = 5;
// ---------- le azioni: cambiano lo stato e restituiscono gli avvenimenti da mostrare
function cade(s, u, E, chi) { u.hp = 0; E.push({ k: 'cade', u: u.id }); if (chi && chi.l === 0 && u.l === 1) s.conta[chi.id] = (s.conta[chi.id] || 0) + 1; }
export function muovi(s, u, i, S = strade(s, u)) { if (i === u.i) return []; const L = via(S, i), E = [{ k: 'va', u: u.id, L }]; if (u.resto !== undefined) u.resto = 0; u.corsa = S.n[i]; u.i = i; return E; }
export function chiudi(s, u) { u.fatto = 1; u.animo = 0; delete u.resto; }
export function attacca(s, u, d) {
  const speso = u.speso || 0, R = scontro(s, u, d), E = [{ k: 'duello', a: u.id, d: d.id, L: R.L, ia: u.i, id: d.i, ha: u.hp, hd: d.hp }]; u.hp = R.ha; d.hp = R.hd; d.sveglio = 1; u.sveglio = 1;
  if (R.altro) { const q = uno(s, R.altro.id); q.hp -= R.altro.n; q.sveglio = 1; E.push({ k: 'ferita', u: q.id, n: R.altro.n, hp: q.hp }); if (q.hp <= 0) cade(s, q, E, u); } if (R.spinto >= 0) { E.push({ k: 'spinto', u: d.id, a: d.i, i: R.spinto }); d.i = R.spinto; }
  if (d.hp <= 0) cade(s, d, E, u); if (u.hp <= 0) cade(s, u, E, d); chiudi(s, u); u.speso = 0; if (u.hp > 0 && u.ab === 'riparte' && u.pas - speso > 0) { u.fatto = 0; u.resto = u.pas - speso; } esito(s, E); return E;
}
export function cura(s, u, d) { const L = u.ab === 'campo' ? curabili(s, u) : [d], n = u.ab === 'campo' ? CAMPO : CURA, E = []; for (const q of L) { const v = min(n, q.max - q.hp); q.hp += v; E.push({ k: 'cura', u: u.id, t: q.id, n: v, hp: q.hp }); } chiudi(s, u); return E; }
export function suona(s, u, d) { d.fatto = 0; d.corsa = 0; delete d.resto; d.speso = 0; if (u.ab === 'animo') d.animo = 1; chiudi(s, u); return [{ k: 'suona', u: u.id, t: d.id }]; }
export function parla(s, u, d) { d.l = 0; d.par = null; d.fermo = 0; d.nuovo = 1; d.fatto = 1; chiudi(s, u); const E = [{ k: 'parla', u: u.id, t: d.id }]; esito(s, E); return E; }
export function aspetta(s, u) { chiudi(s, u); const E = [{ k: 'aspetta', u: u.id }]; esito(s, E); return E; }
export function esito(s, E) {
  if (s.esito) return; const o = s.ob, c = uno(s, 'capitana'); let e = null; if (!c || c.hp <= 0) e = ['persa', 'La capitana è caduta.']; else if (!vivi(s, 1).length && !s.rinf.length && o.k !== 'scorta' && o.k !== 'arriva') e = ['vinta', 'Il campo è libero.'];
  else if (o.k === 'capo' && !vivi(s, 1).some(u => u.capo)) e = ['vinta', 'Senza chi comanda, gli altri si ritirano.']; else if (o.k === 'arriva' && c.i === o.i && c.fatto) e = ['vinta', 'La capitana è arrivata.'];
  else if (o.k === 'scorta') { const R = s.U.filter(u => u.k === 'carro'), sa = R.filter(u => u.via).length, vi = R.filter(u => u.hp > 0 && !u.via).length; if (sa + vi < o.min) e = ['persa', 'Troppi carri sono andati perduti.']; else if (!vi) e = ['vinta', `${sa} carri su ${R.length} hanno passato il ponte.`]; }
  if (e) { s.esito = e[0]; s.perche = e[1]; E.push({ k: 'esito', e: e[0], t: e[1] }); }
}
const inizio = (s, l, E) => { for (const u of vivi(s, l)) { u.fatto = 0; u.corsa = 0; u.speso = 0; u.animo = 0; delete u.resto; const v = ter(s, u.i).v; if (v && u.hp < u.max && u.k !== 'carro') { const n = min(v, u.max - u.hp); u.hp += n; E.push({ k: 'cura', u: null, t: u.id, n, hp: u.hp }); } } };
// fine del turno di chi gioca: camminano i carri, arrivano i rinforzi, tocca agli avversari
export function passa(s) {
  const E = []; for (const a of vivi(s, 0)) for (const b of vivi(s, 0)) if (a.id < b.id && dist(a.i, b.i) === 1) { const k = chiave(a.id, b.id); s.acc[k] = (s.acc[k] || 0) + 1; } for (const u of vivi(s, 0)) chiudi(s, u);
  if (s.ob.k === 'scorta' && !s.ob.alt) { const P = s.ob.via, R = s.U.filter(u => u.k === 'carro' && u.hp > 0 && !u.via).sort((a, b) => P.indexOf(b.i) - P.indexOf(a.i)); for (const u of R) { const L = [u.i]; for (let q = 0; q < u.pas; q++) { const n = P[P.indexOf(L.at(-1)) + 1]; if (n === undefined || su(s, n)) break; L.push(n); } if (L.length > 1) { u.i = L.at(-1); E.push({ k: 'va', u: u.id, L, carro: 1 }); } if (u.i === P.at(-1)) { u.via = 1; E.push({ k: 'salvo', u: u.id }); } } esito(s, E); if (s.esito) return E; }
  s.lato = 1; E.push({ k: 'turno', l: 1, n: s.turno }); inizio(s, 1, E); if (s.acceso) { const u = uno(s, s.acceso); if (u?.hp > 0 && s.ob.fuoco?.includes(u.i)) { s.esito = 'persa'; s.perche = 'Il ponte è in fiamme.'; E.push({ k: 'brucia', i: u.i }, { k: 'esito', e: 'persa', t: s.perche }); return E; } s.acceso = null; } return E;
}
export function fineLoro(s) {
  const E = []; if (s.esito) return E; const o = s.ob, f = o.fuoco && vivi(s, 1).find(u => u.k === 'torcia' && o.fuoco.includes(u.i)); if (f && !s.acceso) { s.acceso = f.id; E.push({ k: 'accende', u: f.id, i: f.i }); }
  if (o.k === 'tieni') { const q = su(s, o.i); if (q && q.l === 1) { s.esito = 'persa'; s.perche = 'Hanno preso il portone.'; } else if (s.turno >= o.t) { s.esito = 'vinta'; s.perche = 'Avete tenuto. Si ritirano.'; } } if ((o.k === 'arriva' || o.k === 'scorta') && s.turno >= o.t && !s.esito) { s.esito = 'persa'; s.perche = 'Troppo tardi.'; } if (s.esito) { E.push({ k: 'esito', e: s.esito, t: s.perche }); return E; }
  s.turno++; const R = s.rinf.filter(r => r.t <= s.turno); s.rinf = s.rinf.filter(r => r.t > s.turno); for (const r of R) { let i = r.i; if (su(s, i)) i = VIC[i].find(v => !su(s, v) && costo(s, r.u, v) < 9) ?? -1; if (i < 0) { s.rinf.push({ ...r, t: s.turno + 1 }); continue; } const u = { ...r.u, i, sveglio: 1 }; s.U.push(u); E.push({ k: 'arriva', u: u.id }); }
  s.lato = 0; E.push({ k: 'turno', l: 0, n: s.turno }); inizio(s, 0, E); return E;
}
// caselle che un avversario può colpire nel suo prossimo turno
export function portata(s, u) { const S = u.fermo === 2 ? { L: [u.i], C: [], da: {}, n: {} } : strade(s, u, u.pas), T = new Set(); for (const i of S.L) { const [a, b] = gittata(s, u, i); for (let dy = -b; dy <= b; dy++) for (let dx = -b + abs(dy); dx <= b - abs(dy); dx++) { const d = abs(dx) + abs(dy), x = X(i) + dx, y = Y(i) + dy; if (d >= a && x >= 0 && y >= 0 && x < 8 && y < 10) T.add(I(x, y)); } } return { S, T }; }
export const nuova = o => ({ turno: 1, lato: 0, esito: null, U: [], rinf: [], leg: {}, acc: {}, conta: {}, acceso: null, ...o });
export const OB = {
  tutti: ['Libera il campo', () => 'Fai cadere tutti gli avversari.'], scorta: ['Fai passare i carri', o => `Almeno ${o.min} carri devono arrivare in cima alla strada entro il turno ${o.t}. Puoi farli fermare.`], arriva: ['Raggiungi il segno', o => `La capitana deve fermarsi sulla bandiera entro il turno ${o.t}.`],
  tieni: ['Difendi il portone', o => `Nessun avversario deve fermarsi sul portone fino alla fine del turno ${o.t}.`], capo: ['Ferma chi comanda', o => `Fai cadere chi porta la bandiera rossa${o.fuoco ? ' prima che le torce brucino il ponte' : ''}.`]
};
// ---------- battaglia a caso: fiume, due passaggi, boschi e colli, sempre percorribile
export function mappaACaso(r) {
  for (let q = 0; q < 200; q++) {
    const m = Array(N).fill('.'), y = r.int(3, 5), h = r.int(1, 2), b = r.int(1, 6), g = [...Array(8).keys()].filter(x => abs(x - b) > 2); const f = r.pick(g); for (let k = 0; k < h; k++) for (let x = 0; x < 8; x++) m[I(x, y + k)] = '~'; for (let k = 0; k < h; k++) { m[I(b, y + k)] = 'p'; m[I(f, y + k)] = 'g'; }
    for (let yy = 0; yy < 10; yy++) if (m[I(b, yy)] === '.') m[I(b, yy)] = '='; const pone = (c, n) => { while (n > 0) { const i = r.int(0, 79); if (m[i] === '.') { m[i] = c; n--; } } }; pone('f', r.int(8, 12)); pone('c', r.int(3, 5)); pone('h', r.int(1, 2)); pone('r', r.int(0, 3)); if (r() < .6) pone('t', 1);
    const S = strade({ m, U: [] }, { i: I(b, 9), l: 0 }, 60); if (S.L.length === m.filter(c => TERRA[c].c < 9).length) return { m: m.join(''), b, y, h };
  }
}
export const NEMICI = { fante: ['guardia', 'Fante', { hp: 18, att: 9, dif: 3, rap: 5 }], picchiere: ['lanciere', 'Picchiere', { hp: 19, att: 9, dif: 3, rap: 4 }], ascia: ['scure', 'Accettatore', { hp: 20, att: 11, dif: 2, rap: 3 }], arciere: ['arco', 'Arciere', { hp: 15, att: 9, dif: 1, rap: 5 }], lancia: ['cavallo', 'Cavaliere', { hp: 19, att: 9, dif: 3, rap: 6 }], ferro: ['corazza', 'Corazzato', { hp: 22, att: 10, dif: 6, rap: 1 }], torcia: ['torcia', 'Incendiario', {}] };
export const nemico = (q, id, o = {}) => { const [k, n, st] = NEMICI[q]; const u = unita(k, { id, l: 1, q, n, ...st, ...o }); u.max = u.hp; return u; };
export { rng };
