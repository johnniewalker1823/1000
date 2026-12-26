// Mani da rigiocare e finali. Tutto controllato dal risolutore.
import { distribuisci, nuova, dichiara, vista, gioca, raccogli, leg, chiMuove, liv, inizia, mescola, sm, rg, ordina } from './regole.js';
import { licita, istinto, carta } from './mente.js';
import { ogni, risolvi } from './solutore.js';
export const TIPI = { finale: ['Finali', 'Poche carte, tutte scoperte. Una sola strada giusta.'], attacco: ['Mantieni il contratto', 'Dichiari tu. Gli avversari qui vedono tutte le carte e non sbagliano: ma una strada c’è.'], difesa: ['Batti il contratto', 'Sei in difesa. Gli altri tre qui vedono tutte le carte e non sbagliano: la strada devi trovarla tu.'] };
export const asteggia = (n, H, o) => { const s = nuova(n, H, o); while (s.fase === 'asta') dichiara(s, licita(s.a, s.maz, s.z, s.H[s.tu]).c); return s; };
// gira i posti: chi era g diventa il posto 0
const gira = (H, g) => [0, 1, 2, 3].map(i => [...H[(i + g) % 4]]);
export const perfetto = s => { const R = ogni(s.H, s.con.at, s.tu, s.t, s.capo), m = Math.max(...R.map(x => x[1])), L = R.filter(x => x[1] === m).map(x => x[0]); return L.sort((a, b) => rg(a) - rg(b))[0]; };
const classi = R => { const v = R.map(x => x[1]), m = Math.max(...v); return [m, R.filter(x => x[1] === m).map(x => x[0]), Math.max(-1, ...v.filter(x => x < m))]; };
const vicine = (L, altre) => { const o = [...L].sort((a, b) => a - b); for (let i = 1; i < o.length; i++) { if (sm(o[i]) !== sm(o[0])) return false; for (let x = o[i - 1] + 1; x < o[i]; x++) if (altre.has(x)) return false; } return true; };
// un finale di n carte dove una sola carta (o le sue uguali) porta al massimo, e l'abitudine sbaglia
export function finale(r, n = 5, fino = 8000) {
  const t0 = Date.now(); let facile = null; while (Date.now() - t0 < fino) { const s = asteggia(1 + Math.floor(r() * 16), distribuisci(r)); if (!s.con) continue; while (s.H[0].length > n || s.t.length) { if (s.fase === 'presa') { raccogli(s); continue; } gioca(s, istinto(vista(s, chiMuove(s)), r)); }
    for (let k = 0; k < 8 && s.fase !== 'conti' && s.H[s.tu ?? 0].length > 2; k++) { if (s.fase === 'presa') { raccogli(s); continue; } const g = s.tu, L = leg(s), dic = !((g ^ s.con.d) & 1); if (L.length > 2) { const R = ogni(s.H, s.con.at, g, s.t, s.capo), [m, sol, w] = classi(R), altre = new Set(s.H.flatMap((l, i) => i === g ? [] : l).concat(s.t)); if (w >= 0 && sol.length < L.length && vicine(sol, altre)) { const ab = istinto(vista(s, chiMuove(s)), r), P = { k: 'finale', H: gira(s.H, g).map(ordina), at: s.con.at, t: [...s.t], capo: (s.capo - g + 4) % 4, d: (s.con.d - g + 4) % 4, sol, v: m, w, n: s.H[g].length }; if (!sol.includes(ab)) return P; facile ||= P; } } void dic; gioca(s, istinto(vista(s, chiMuove(s)), r)); } } return facile || finaleSemplice(r);
}
// se il tempo finisce: una scelta unica qualunque, anche facile
function finaleSemplice(r) { for (;;) { const d = mescola([...Array(52).keys()], r).slice(0, 16), H = [0, 1, 2, 3].map(i => ordina(d.slice(i * 4, i * 4 + 4))), at = Math.floor(r() * 5), [m, sol, w] = classi(ogni(H, at, 0)); if (w >= 0 && sol.length === 1) return { k: 'finale', H, at, t: [], capo: 0, d: 0, sol, v: m, w, n: 4 }; } }
// una mano intera. attacco: il contratto si può fare anche contro una difesa perfetta, ma con le sole abitudini cade. difesa: si può battere, e con le sole abitudini riesce
export function manoIntera(r, tipo, { fino = 20000, prova = null } = {}) {
  const t0 = Date.now(); let ripiego = null; while (Date.now() - t0 < fino) { const H0 = distribuisci(r), s0 = asteggia(1 + Math.floor(r() * 16), H0); if (!s0.con || liv(s0.con.b) < 2) continue; const g = tipo === 'attacco' ? s0.con.d : (s0.con.d + (r() < .5 ? 1 : 3)) % 4, H = gira(H0, g).map(ordina), maz = (s0.maz - g + 4) % 4, z = g & 1 ? (s0.z >> 1 | (s0.z & 1) << 1) : s0.z, con = { b: s0.con.b, x: s0.con.x, d: (s0.con.d - g + 4) % 4 }, serve = 6 + liv(con.b); const P = { k: tipo, H, maz, z, a: s0.a, con }, capo = (con.d + 1) % 4, v = risolvi(H, con.b % 5, capo), fa = con.d & 1 ? 13 - v : v; if (tipo === 'attacco' ? fa < serve || fa > serve + 1 : fa >= serve || fa < serve - 2) continue;
    const gio = chi => { const m = parti(P); while (m.fase !== 'conti') { if (m.fase === 'presa') { raccogli(m); continue; } const q = chiMuove(m), io = q === 0; gioca(m, io ? chi(vista(m, 0)) : perfetto(m)); } return m.pr[con.d & 1] >= serve; }; const ab = gio(v => istinto(v, r)); if (tipo === 'attacco' ? ab : !ab) { ripiego ||= P; continue; } if (prova && gio(v => carta(v, 2, r, prova).c) !== (tipo === 'attacco')) continue; return P; } return ripiego || { ...finale(r, 4, 500), ripiego: 1 };
}
export function parti(P) { const s = nuova(1, P.H, { maz: P.maz ?? 0, z: P.z ?? 0 }); s.a = [...(P.a || [])]; inizia(s, P.con || { b: P.at, d: P.d ?? 0 }); if (P.H[0].length < 13) s.vis = 1; if (P.capo !== undefined) { s.capo = P.capo; s.t = [...(P.t || [])]; s.tu = (s.capo + s.t.length) % 4; } return s; }
// scritto corto: a chi va ogni carta, dal due di fiori all'asso di picche
export const scrivi = H => { const o = Array(52).fill('.'); H.forEach((l, g) => l.forEach(c => { o[c] = g; })); return o.join(''); };
export const leggi = t => { const H = [[], [], [], []]; [...t].forEach((x, c) => { if (x !== '.') H[+x].push(c); }); return H.map(ordina); };
