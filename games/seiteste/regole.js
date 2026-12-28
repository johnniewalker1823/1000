// Le regole, senza disegno. Regolamento vero letto su Wikipedia in inglese, «What? Where? When?», e in russo, «Что? Где? Когда?» (principi e diritti della squadra):
// sei a un tavolo con tredici settori, si gioca a chi arriva prima a 6; se la freccia cade su un settore già giocato si prende il seguente in senso orario; un minuto per discutere, una risposta sola;
// chi risponde subito, prima del minuto, e indovina mette da parte un minuto; aiuto della sala una volta sola, per 20 secondi, e solo se si è sotto; con il pubblico a 5 si può prendere un minuto in prestito
// (se serve a vincere, si restituisce rispondendo subito a una delle domande dopo); blitz: tre domande da 20 secondi, vanno prese tutte; superblitz: lo stesso, ma con una persona sola;
// a 5 punti si può chiedere il round decisivo: si azzera tutto, resta una persona, e quella domanda vale 6 a 0 o 0 a 6; dal tredicesimo settore esce una domanda arrivata durante la serata.
import { DOMANDE, BLITZ, pezzi } from './domande.js';
import { SQUADRA, ORDINE } from './squadra.js';
export const VER = 1, META = 6;
export const LIVELLI = [
  { n: 'Facile', t: 100, tb: 30, ob: 3, gradi: [.72, .28, 0], sa: .5, caso: .14, multa: 5 },
  { n: 'Medio', t: 80, tb: 25, ob: 2, gradi: [.25, .65, .1], sa: .46, caso: .11, multa: 8 },
  { n: 'Difficile', t: 60, tb: 20, ob: 1, gradi: [0, .8, .2], sa: .42, caso: .09, multa: 10 },
];
const buona = d => d && d.p?.length === 4;
// una partita: tredici buste, una blitz, una superblitz, la tredicesima arriva stasera
export function nuova(lv, r) { const T = Array(13).fill('n'); T[12] = 't'; const i = r.int(0, 11); let j = r.int(0, 10); if (j >= i) j++; T[i] = 'b'; T[j] = 's'; return { v: VER, lv, io: 0, loro: 0, buste: T, usate: [], turno: 0, riserva: 0, sala: 0, prestito: 0, debito: 0, viste: [], visteB: [], mat: [], dal: r.int(0, 12) }; }
// la freccia si ferma dove capita; se quella busta è già stata aperta si prende la prossima in senso orario
export function gira(s, r) { const cade = r.int(0, 12); let k = cade; while (s.usate.includes(k)) k = (k + 1) % 13; return { cade, k }; }
export function pesca(s, r, o = {}) {
  const g = o.gradi || LIVELLI[s.lv].gradi; let x = r(), G = 1; while (G < 3 && (x -= g[G - 1]) >= 0) G++; if (!g[G - 1]) G = 2;
  const gia = new Set(o.gia || []), P = DOMANDE.map((d, i) => i).filter(i => buona(DOMANDE[i]) && !s.viste.includes(i)), ok = P.filter(i => g[DOMANDE[i].g - 1] > 0), ult = s.mat.slice(-3);
  const f = [i => !gia.has(i) && DOMANDE[i].g === G && !ult.includes(DOMANDE[i].m), i => !gia.has(i) && DOMANDE[i].g === G, i => !gia.has(i), i => DOMANDE[i].g === G, () => true];
  for (const c of f) { const L = ok.filter(c); if (L.length) { const i = r.pick(L); s.viste.push(i); s.mat.push(DOMANDE[i].m); return i; } } return r.pick(P.length ? P : DOMANDE.map((_, i) => i));
}
export function tris(s, r, gia = []) { const P = r.shuffle(BLITZ.map((_, i) => i)).filter(i => !s.visteB.includes(i)), o = [...P.filter(i => !gia.includes(i)), ...P.filter(i => gia.includes(i))].slice(0, 3); s.visteB.push(...o); return o; }
// chi propone che cosa. La risposta giusta ce l'ha sempre qualcuno: più spesso chi conosce la materia, ma non sempre. La pista più invitante è la prima fra le sbagliate.
export function proposte(k, lv, r) {
  const d = DOMANDE[k], L = LIVELLI[lv], C = {}; let chi = ORDINE.filter(id => r() < (SQUADRA[id].forte.includes(d.m) ? L.sa : L.caso * SQUADRA[id].fiuto));
  if (!chi.length) chi = [r.pick(ORDINE.filter(id => !SQUADRA[id].forte.includes(d.m)))]; while (chi.length > 2) chi.splice(r.int(0, chi.length - 1), 1); for (const id of chi) C[id] = 0;
  const W = [1, 2, 3], resto = r.shuffle(ORDINE.filter(id => !(id in C))); // chi si innamora della prima idea prende la più invitante, chi ama le storie complicate la più lontana
  const dai = (id, p) => { C[id] = p; const i = W.indexOf(p); if (i >= 0) W.splice(i, 1); };
  for (const id of [...resto]) if (SQUADRA[id].vuole && W.includes(SQUADRA[id].vuole)) { dai(id, SQUADRA[id].vuole); resto.splice(resto.indexOf(id), 1); }
  while (W.length && resto.length) dai(resto.shift(), W[0]); for (const id of resto) C[id] = r() < .6 ? 1 : r.int(2, 3);
  return ORDINE.map(id => { const giusto = C[id] === 0, F = SQUADRA[id]; let u = F.sicuro + (giusto ? .12 : -.05) + (F.forte.includes(d.m) ? .12 : 0) + (r() - .5) * .5; return { id, p: C[id], u: u > .66 ? 2 : u > .33 ? 1 : 0 }; });
}
export const indizi = k => pezzi(DOMANDE[k].q).filter(x => x.n !== undefined);
// «non regge»: vero se quell'indizio smentisce davvero quella pista
export const smentisce = (k, p, i) => p > 0 && DOMANDE[k].p[p].n.includes(i);
// chi ha perso la sua pista ne sceglie un'altra fra quelle rimaste
export function ripensa(k, id, via, r) { const L = [0, 1, 2, 3].filter(p => !via.includes(p)); if (L.length < 2) return L[0]; return r() < SQUADRA[id].ascolta ? 0 : r.pick(L.filter(p => p)); }
// la parola che pesa, detta da Norma: un indizio che smentisce la pista più seguita fra quelle ancora in piedi
export function parola(k, P, via) { const c = [0, 0, 0, 0]; for (const x of P) if (x.p >= 0) c[x.p]++; const L = [1, 2, 3].filter(p => !via.includes(p)).sort((a, b) => c[b] - c[a]); return L.length ? DOMANDE[k].p[L[0]].n[0] : -1; }
// voti della sala: la giusta è spesso la prima, non sempre
export function sala(k, via, r) { const V = [0, 1, 2, 3].map(p => via.includes(p) ? 0 : p === 0 ? 24 + r() * 34 : (p === 1 ? 14 : 6) + r() * 24), t = V.reduce((a, b) => a + b, 0), o = V.map(v => Math.round(v / t * 100)); o[0] += 100 - o.reduce((a, b) => a + b, 0); return o; }
export const punto = (s, ok) => { if (ok) s.io++; else s.loro++; return s.io >= META || s.loro >= META; };
export const lettura = t => Math.min(17, 3 + t.length / 15);
