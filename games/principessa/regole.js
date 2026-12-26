// Le regole, senza disegno: si provano a migliaia con node. s = stato della partita (JSON), r = caso.
import { CARTE, BASE, KD, forza } from './carte.js';
import { MAESTRI, CORTE, UDIENZE, RITORNI, RISCHI } from './corte.js';
export const STAGIONI = 40, OGNI = 3, UDIENZE_N = 12, MANO = 5, MANO_MAX = 7, MENTORE = 7, COPIE = 2, UMORE = 2, FID_MAX = 10;
export const NUM = { ripete: 3, calma: [14, 12, 12], serve: [[14, 23, 33, 34], [16, 25, 36, 31], [18, 28, 39, 34]], preme: [[2, 3, 4, 5], [3, 4, 5, 5], [3, 4, 6, 5]], giri: [4, 4, 5, 4], voci: [3, 4, 5], fid: [6, 5, 5], male: [1, 2, 2], recupera: [8, 6, 5] };
export const eta = s => 8 + Math.floor(Math.min(STAGIONI - 1, s.stag) / 4), grado = s => s.stag < 12 ? 1 : s.stag < 24 ? 2 : 3, fiatoMax = s => s.stag < 20 ? 3 : 4;
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
/* ---- la partita ---- */
export function nuova(r, lv) {
  const s = { lv, stag: 0, mazzo: BASE.map(x => [x, 0]), stima: {}, mentori: [], rel: Object.fromEntries(Object.keys(CORTE).map(k => [k, 0])), donati: [], fid: NUM.fid[lv], idee: {}, fatti: [], semi: [], prep: {}, viste: [], rischi: [], vinte: 0, larghe: 0, prove: { ok: 0, ko: 0 } };
  const z = n => r.shuffle(Object.keys(UDIENZE).filter(k => UDIENZE[k].z === n)); s.agenda = [...z(1).slice(0, 4), ...z(2).slice(0, 4), ...z(3).slice(0, 4)]; stagione(s, r); return s;
}
// quante udienze sono già passate, quale arriva, fra quante stagioni
export const quale = s => Math.floor(s.stag / OGNI), arriva = s => quale(s) < UDIENZE_N ? s.agenda[quale(s)] : 'c_consiglio', manca = s => quale(s) < UDIENZE_N ? OGNI - 1 - s.stag % OGNI : STAGIONI - 1 - s.stag;
export const potenza = s => { const P = Object.fromEntries(KD.map(k => [k, 0])); for (const c of s.mazzo) if (CARTE[c[0]].s) P[CARTE[c[0]].s] += forza(c); return P; };
export const quante = s => { const P = Object.fromEntries(KD.map(k => [k, 0])); for (const c of s.mazzo) if (CARTE[c[0]].s) P[CARTE[c[0]].s]++; return P; };
// chi è a palazzo in questa stagione: tre maestri con due lezioni l'uno, poi due persone e un rischio
export function stagione(s, r) {
  const via = s.mentori.map(m => MAESTRI[m].riv), pool = Object.keys(MAESTRI).filter(m => !via.includes(m)), prima = s.off?.m.map(x => x.k) || [], ord = r.shuffle(pool); ord.sort((a, b) => prima.includes(a) - prima.includes(b)); const scelti = r.shuffle([...ord.slice(0, 2), r.pick(ord.slice(2))]);
  const off = { m: scelti.map(k => ({ k, c: lezioni(s, r, k) })) }; const att = p => s.prep[p], C = r.shuffle(Object.keys(CORTE).filter(k => s.rel[k] > -2 && !att(CORTE[k].p) && !(k === 'anselmo' && s.fid >= FID_MAX) && !(k === 'leandro' && !s.mazzo.some(c => CARTE[c[0]].m === 'base')))); off.p = C.slice(0, 2);
  const z = grado(s), R = Object.keys(RISCHI).filter(k => RISCHI[k].z === z && !s.rischi.includes(k)); off.r = r.pick(R.length ? R : Object.keys(RISCHI).filter(k => RISCHI[k].z === z)); s.off = off; s.passo = 0;
}
export const gradoMaestro = (s, m) => (s.stima[m] || 0) >= 5 ? 3 : (s.stima[m] || 0) >= 2 ? 2 : 1;
function lezioni(s, r, m) { const g = gradoMaestro(s, m), T = Object.keys(CARTE).filter(k => CARTE[k].m === m && CARTE[k].r <= g && s.mazzo.filter(c => c[0] === k).length < COPIE), alto = r.shuffle(T.filter(k => CARTE[k].r === g)), resto = r.shuffle(T.filter(k => k !== alto[0])); return [alto[0] || resto[0], alto[0] ? resto[0] : resto[1]].filter(Boolean); }
export const ripassabili = (s, m) => s.mazzo.map((c, i) => i).filter(i => !s.mazzo[i][1] && MAESTRI[m].d.includes(CARTE[s.mazzo[i][0]].s));
function frequenta(s, m) { s.stima[m] = (s.stima[m] || 0) + 1; if (s.stima[m] === MENTORE && !s.mentori.includes(MAESTRI[m].riv)) { s.mentori.push(m); idea(s, MAESTRI[m].idea, 2); s.fatti.push([eta(s), 'mentore', m]); return true; } s.passo = 1; return false; }
export function impara(s, m, id) { s.mazzo.push([id, 0]); const x = frequenta(s, m); s.passo = 1; return x; }
export function ripassa(s, m, i) { s.mazzo[i][1] = 1; const x = frequenta(s, m); s.passo = 1; return x; }
const idea = (s, k, n = 1) => { if (k) s.idee[k] = (s.idee[k] || 0) + n; };
// un'esperienza si ha una volta sola: la seconda volta perfeziona quella carta
function dai(s, k) { const c = CARTE[k].m === 'vita' && s.mazzo.find(c => c[0] === k); if (c) c[1] = 1; else s.mazzo.push([k, 0]); }
export function effetti(s, e) { if (e.rel) for (const k in e.rel) s.rel[k] = lim(s.rel[k] + e.rel[k], -3, 3); if (e.fid) s.fid = lim(s.fid + e.fid, 0, FID_MAX); if (e.carta) dai(s, e.carta); if (e.prep) s.prep[e.prep] = 1; if (e.semi) s.semi.push([s.stag + e.semi[0], e.semi[1], eta(s)]); }
// un pomeriggio con qualcuno: vuole = carta toccata, per chi ne chiede una. Restituisce che cosa ha dato
export function parla(s, r, k, i) {
  const C = CORTE[k], o = { k }; if (C.p === 'togli') { o.tolta = s.mazzo.splice(i, 1)[0]; } else if (C.p === 'scambia') { const c = s.mazzo[i], d = CARTE[c[0]].s, n = r.pick(Object.keys(CARTE).filter(x => CARTE[x].r === (s.stag > 19 ? 2 : 1) && CARTE[x].s === d && MAESTRI[CARTE[x].m])); o.era = c[0]; o.ora = n; s.mazzo[i] = [n, 0]; } else if (C.p === 'fiducia') s.fid = lim(s.fid + 1, 0, FID_MAX); else s.prep[C.p] = 1;
  s.rel[k] = lim(s.rel[k] + 1, -3, 3); if (s.rel[k] >= 3 && !s.donati.includes(k)) { s.donati.push(k); dai(s, C.dono); o.dono = C.dono; } s.passo = 2; return o;
}
// rischio: si girano quattro carte del mazzo; contano quelle delle doti richieste
export function probabilita(s, id) { const R = RISCHI[id], V = s.mazzo.map(c => R.d.includes(CARTE[c[0]].s || '-') ? forza(c) : 0), q = R.q, n = V.length, T = Array.from({ length: 5 }, () => new Float64Array(q + 1)); T[0][0] = 1; for (const v of V) for (let k = 3; k >= 0; k--) for (let x = 0; x <= q; x++) if (T[k][x]) T[k + 1][Math.min(q, x + v)] += T[k][x]; return T[4][q] / (n * (n - 1) * (n - 2) * (n - 3) / 24); }
export function rischia(s, r, id) { const R = RISCHI[id], g = r.shuffle(s.mazzo.map((_, i) => i)).slice(0, 4).map(i => s.mazzo[i]), tot = g.reduce((a, c) => a + (R.d.includes(CARTE[c[0]].s || '-') ? forza(c) : 0), 0), ok = tot >= R.q; s.rischi.push(id); const e = ok ? R.ok : R.ko; effetti(s, e); s.prove[ok ? 'ok' : 'ko']++; s.passo = 2; return { id, g: g.map(c => [...c]), tot, ok, e }; }
// fine della stagione: 'udienza', 'corona' o niente; poi i ritorni della stagione nuova
export const tocca = s => s.stag === STAGIONI - 1 ? 'corona' : s.stag % OGNI === OGNI - 1 && quale(s) < UDIENZE_N ? 'udienza' : null;
export function avanza(s, r) { s.stag++; const T = s.semi.filter(x => x[0] <= s.stag); s.semi = s.semi.filter(x => x[0] > s.stag); for (const [, k] of T) effetti(s, RITORNI[k][1]); stagione(s, r); return T.map(x => [x[1], x[2]]); }
/* ---- l'udienza ---- */
const ha = (s, m) => s.mentori.includes(m);
export const calmaMax = s => NUM.calma[s.lv] + (ha(s, 'falcaro') ? 2 : 0);
export function apri(s, r, id, calma) {
  const U = UDIENZE[id], z = U.z - 1, C = s.corona, P = potenza(s), ord = KD.slice().sort((a, b) => P[a] - P[b]);
  const ps = U.p.map((p, i) => { let k = p.k, { ama, odia, dom } = p; if (id === 'c_corona' && !i) { if (s.rel.duca >= 2) k = 'barone'; dom = ord[0] + ord[1]; ama = ord[2]; odia = ord[4]; } let u = (s.rel[k] || 0) >= 2 ? 1 : (s.rel[k] || 0) <= -1 ? -1 : 0; if (MAESTRI[k] && (s.stima[k] || 0) >= 3) u = 1; if (id === 'c_piazza') u += s.fid >= 8 ? 1 : s.fid <= 2 ? -1 : 0; if (s.prep.umore) u++; if (ha(s, 'lavinia')) u++;
    return { k, ama, odia, dom, ind: p.ind, um: lim(u, -2, 1), pt: 0, serve: Math.round(NUM.serve[s.lv][z] * p.w), noto: ha(s, 'nerina') || !!s.prep.scopri, r: null, si: 0, off: r.int(0, 1) }; });
  const m = calmaMax(s) + (s.prep.calma ? 3 : 0); s.b = { id, z, giro: 0, giri: NUM.giri[z] + (s.prep.giro ? 1 : 0) + (ha(s, 'corrado') ? 1 : 0), calma: calma ?? m, max: Math.max(m, calma ?? 0), fiato: 0, pila: r.shuffle(s.mazzo.map((_, i) => i)), mano: [], sc: [], fuori: [], p: ps, ag: null }; const f = s.prep.fiato ? 2 : 0; s.prep = {}; inizia(s, r, f, ha(s, 'oddone') ? 2 : 0); return s.b;
}
function pesca(s, r, n) { const b = s.b; while (n-- > 0 && b.mano.length < MANO_MAX) { if (!b.pila.length) { if (!b.sc.length) return; b.pila = r.shuffle(b.sc); b.sc = []; } b.mano.push(b.pila.pop()); } }
export const peso = (s, p) => Math.max(1, NUM.preme[s.lv][s.b.z] + (p.ind === 'impaziente' ? s.b.giro - 2 : 0) - (p.ind === 'timido' ? 1 : 0) - (ha(s, 'aldara') ? 1 : 0));
function inizia(s, r, f = 0, più = 0) { const b = s.b; b.giro++; b.fiato = fiatoMax(s) + f; b.doti = []; b.pross = 0; b.n = 0; for (const p of b.p) if (!p.si) { p.r = { d: p.dom[(b.giro - 1 + p.off) % p.dom.length], n: 0, got: 0, zitto: 0, v: r.int(0, 2) }; p.r.n = peso(s, p); p.dette = 0; p.amata = 0; } else p.r = null; pesca(s, r, MANO + più - Math.min(MANO, b.mano.length)); }
// quanto vale la carta i della mano detta alla persona p; con le voci che lo spiegano
export function vale(s, i, j) {
  const b = s.b, c = s.mazzo[b.mano[i]], C = CARTE[c[0]], e = C.e, p = b.p[j], o = [], più = (n, t) => { if (n) o.push([n, t]); }; let v = forza(c); const base = v;
  if (base) { più(p.um, 'umore'); if (C.s) { if (C.s === p.ama) più(1, 'piace'); if (C.s === p.odia) più(-2, 'irrita'); più(-NUM.ripete * b.doti.filter(x => x === C.s).length, 'ripete'); } if (p.ind === 'testardo' && !p.dette) più(-2, 'testa dura'); if (ha(s, 'bosco') && !b.n) più(1, 'Bosco Arden'); più(b.pross, 'preparata');
    if (e.solo && !b.n) più(e.solo, 'prima'); if (e.ultima && b.giro >= b.giri) più(e.ultima, 'ultimo giro'); if (e.dopo && b.doti.includes(e.dopo[0])) più(e.dopo[1], 'seguito'); if (e.doti) più(e.doti * new Set(b.doti.filter(x => x && x !== C.s)).size, 'altre doti'); if (e.sereno && p.um > 0) più(e.sereno, 'buon umore'); if (e.teso && p.um < 0) più(e.teso, 'cattivo umore'); }
  for (const [n] of o) v += n; return { v: base ? Math.max(1, v) : 0, base, voci: o };
}
export const giocabile = (s, i) => s.b.ag == null && CARTE[s.mazzo[s.b.mano[i]][0]].c <= s.b.fiato;
export function gioca(s, r, i, j) {
  const b = s.b, k = b.mano[i], c = s.mazzo[k], C = CARTE[c[0]], e = C.e, out = { j, c: c[0], punti: [], calma: 0 }, chi = e.tutti ? b.p.map((_, q) => q).filter(q => !b.p[q].si) : [j], V = chi.map(q => vale(s, i, q).v);
  b.fiato -= C.c; b.mano.splice(i, 1); (e.una ? b.fuori : b.sc).push(k); b.pross = 0;
  chi.forEach((q, x) => { const p = b.p[q], v = V[x]; p.pt = Math.min(p.serve, p.pt + v); p.dette++; out.punti.push([q, v]); if (p.r && (C.s === p.r.d || e.jolly)) p.r.got += v; if (C.s && v) { if (C.s === p.ama && !p.amata) { p.amata = 1; p.um = lim(p.um + 1, -2, UMORE); (out.su ??= []).push(q); } if (C.s === p.odia || p.ind === 'timido' && 'vt'.includes(C.s)) { p.um = lim(p.um - 1, -2, UMORE); (out.giu ??= []).push(q); } if (C.s === p.ama || C.s === p.odia) p.mostra = { ...p.mostra, [C.s === p.ama ? 'ama' : 'odia']: 1 }; } });
  const p = b.p[j]; if (e.umore) { p.um = lim(p.um + e.umore, -2, UMORE); (out[e.umore > 0 ? 'su' : 'giu'] ??= []).push(j); } if (e.scopri) p.noto = true; if (e.zitto && p.r) p.r.zitto = 1; if (e.calma) calma(b, e.calma, out); if (e.fiato) b.fiato += e.fiato; if (e.tempo) b.giri += e.tempo; if (e.prossima) b.pross = e.prossima; if (C.s) b.doti.push(C.s); b.n++;
  for (const q of chi) { const x = b.p[q]; if (x.pt >= x.serve && !x.si) { x.si = 1; x.r = null; (out.si ??= []).push(q); } else if (x.r && !x.r.fatta && risposto(x)) { x.r.fatta = 1; (out.ris ??= []).push(q); if (x.ind === 'generoso') calma(b, 1, out); } } if (e.pesca) pesca(s, r, e.pesca); return out;
}
const calma = (b, n, o) => { const p = b.calma; b.calma = lim(b.calma + n, 0, b.max); if (o) o.calma += b.calma - p; };
export const risposto = p => !p.r || p.r.zitto || p.r.got >= p.r.n;
export const convinti = b => b.p.map((p, i) => p.si ? i : -1).filter(i => i >= 0), puoChiudere = b => convinti(b).length > 0;
// fine del giro: ogni persona, una alla volta, fa sentire la sua richiesta. agisce() ne risolve una e dice che cosa è successo; null = giro finito
export function finisci(s) { s.b.ag = 0; }
export function agisce(s) { const b = s.b; while (b.ag < b.p.length && b.p[b.ag].si) b.ag++; if (b.ag >= b.p.length) return null; const j = b.ag++, p = b.p[j], o = { j, perde: 0 }; if (!risposto(p)) { o.perde = p.r.n - p.r.got; calma(b, -o.perde); if (!p.r.got) { p.um = lim(p.um - 1, -2, UMORE); o.giu = 1; } if (p.ind === 'furbo' && p.pt) { o.toglie = Math.min(3, p.pt); p.pt -= o.toglie; } } if (p.ind === 'orgoglioso' && !p.dette && !o.giu) { p.um = lim(p.um - 1, -2, UMORE); o.giu = 1; } return o; }
// dopo le richieste: si continua, o l'udienza è finita (true)
export function giroNuovo(s, r) { const b = s.b, P = b.mano.filter(k => CARTE[s.mazzo[k][0]].e.teme); for (const k of P) calma(b, -CARTE[s.mazzo[k][0]].e.teme); if (b.calma <= 0 || b.giro >= b.giri || b.p.every(p => p.si)) return true; if (ha(s, 'tobia')) calma(b, 1); const tiene = b.mano.filter(k => CARTE[s.mazzo[k][0]].e.tieni); b.sc.push(...b.mano.filter(k => !tiene.includes(k))); b.mano = tiene; b.ag = null; inizia(s, r); return false; }
// esito: bene (uno convinto), largo (due o più), costo (convinto, ma ha perso la calma), male, crollo
export function chiudi(s) {
  const b = s.b, V = convinti(b), rotto = b.calma <= 0, tipo = V.length ? rotto ? 'costo' : V.length > 1 ? 'largo' : 'bene' : rotto ? 'crollo' : 'male', U = UDIENZE[b.id], o = { id: b.id, tipo, v: V, fid: 0, chi: b.p.map(p => p.k), da: s.fid };
  if (s.corona) { s.corona.voci += V.length; s.corona.calma = Math.min(calmaMax(s), Math.max(1, b.calma) + NUM.recupera[s.lv]); s.corona.i++; s.b = null; return o; }
  o.fid = { bene: 0, largo: 1, costo: -1, male: -NUM.male[s.lv], crollo: -NUM.male[s.lv] - 1 }[tipo]; effetti(s, { fid: o.fid }); if (rotto) { effetti(s, { carta: 'paura' }); o.paura = 1; } for (const i of V) { const p = U.p[i]; effetti(s, { ...p.eff }); if (p.eff.carta) o.carta = p.eff.carta; idea(s, p.idea); s.fatti.push([eta(s), 'udienza', b.id, i]); } if (!V.length) s.fatti.push([eta(s), 'persa', b.id]); if (V.length) s.vinte++; if (V.length > 1) s.larghe++; s.viste.push(b.id); s.b = null; return o;
}
export const SCENE = ['c_consiglio', 'c_piazza', 'c_corona'], VOCI_TOT = 8;
export function incorona(s) { s.corona = { i: 0, voci: 0, calma: calmaMax(s) + 3 }; }
// il finale e la sua ragione
export function finale(s, ultimo) {
  if (s.fid <= 0 && !s.corona) return 'escluso'; const C = s.corona, vinta = C.i >= 3 && ultimo.v.length && C.voci >= NUM.voci[s.lv]; if (!vinta) return C.i === 1 && !ultimo.v.length ? s.rel.leandro >= 2 ? 'leandro' : 'escluso' : C.i === 2 && !ultimo.v.length ? 'attesa' : !ultimo.v.length ? s.rel.leandro >= 2 ? 'leandro' : 'duca' : 'attesa';
  if (C.voci >= VOCI_TOT - 1) return 'amata'; if (s.rel.duca >= 2 && s.fatti.filter(f => f[1] === 'udienza' && UDIENZE[f[2]].p[f[3]].k === 'duca').length > 2) return 'debito'; if (s.fid <= 3) return 'stretta'; return Object.entries(s.idee).sort((a, b) => b[1] - a[1])[0]?.[0] || 'stretta';
}
export const VINTI = ['forza', 'legge', 'popolo', 'alleanze', 'conti', 'amata', 'debito', 'stretta'];
