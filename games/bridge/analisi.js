// «Che cosa si poteva fare»: la mano finita si rigioca a carte scoperte, una carta alla volta.
import { sm, rg, liv, den, punti, inZona, testoB, lic, testoCon, risultato, nomeC, vista, inizia, nuova, gioca, raccogli, morto } from './regole.js';
import { risolvi, ogni } from './solutore.js';
import { carta, attacchi } from './mente.js';
// per ogni carta giocata: quanto si poteva fare in quel momento e quanto è costata. prese = quelle della linea che dichiara
export function percorso(s) {
  const at = s.con.at, d = s.con.d, H = s.H0.map(l => [...l]), P = []; let gia = 0, k = 0, massimo = null; const ns = !(d & 1);
  for (const x of s.sto) { const t = []; for (let i = 0; i < x.c.length; i++) { const g = (x.capo + i) % 4, c = x.c[i], R = ogni(H, at, g, t, x.capo, { g0: massimo === null ? -1 : ns ? massimo - gia : H[g].length + (t.length ? 0 : 0) - (massimo - gia) }), mio = R.find(y => y[0] === c)[1], top = Math.max(...R.map(y => y[1])), n = H[g].length; const dich = !((g ^ d) & 1), v = q => gia + (dich ? q : n - q); if (massimo === null) massimo = v(top); P.push({ k, j: s.sto.indexOf(x), g, c, perse: top - mio, ora: v(mio), prima: v(top), meglio: R.filter(y => y[1] === top).map(y => y[0]) }); massimo = v(mio); H[g] = H[g].filter(y => y !== c); t.push(c); k++; } if (!((x.w ^ d) & 1)) gia++; }
  return { P, inizio: P[0].prima, fatte: gia };
}
// prese per ogni linea e denominazione, con il dichiarante migliore della linea
export function tabella(H) { const T = [[], []]; for (let at = 0; at < 5; at++) { let g = -1; const v = [0, 1, 2, 3].map(l => { const q = risolvi(H, at, l, [], l, g); g = q; return q; }); T[0][at] = [v[1], v[3]]; T[1][at] = [13 - v[2], 13 - v[0]]; } return T; } // [attacca Ovest = gioca Sud, attacca Est = gioca Nord], [gioca Est se attacca Nord… ] in ordine Sud, Nord · Ovest, Est
// il contratto più ricco che una linea può mantenere a carte scoperte
export function miglior(T, z) { return [0, 1].map(l => { let b = null; for (let at = 0; at < 5; at++) { const p = Math.max(...T[l][at]); for (let v = 1; v <= p - 6; v++) { const q = punti(lic(v, at), 0, inZona(z, l), p).t; if (!b || q > b.t) b = { b: lic(v, at), t: q, p }; } } return b; }); }
const rifai = (s, k) => { const m = nuova(s.n, s.H0, { maz: s.maz, z: s.z }); m.a = [...s.a]; inizia(m, s.con); for (const x of s.sto) for (const c of x.c) { if (!k--) return m; gioca(m, c); if (m.fase === 'presa') raccogli(m); } return m; };
export { rifai };
const uno = n => n === 1 ? 'una presa' : `${n} prese`;
// il racconto: io = posti che muove chi gioca, nomi = come si chiamano gli altri
export function racconta(s, W, io, nomi, r, ms = 700, fin = 0) {
  const d = s.con.d, serve = 6 + liv(s.con.b), mia = !(d & 1), out = [], N = g => g ? nomi[g] : 'tu'; const su = W.inizio, fat = W.fatte;
  if (!fin) out.push({ t: `A carte viste ${testoCon(s.con)} ${su >= serve ? su > serve ? `si fanno con ${uno(su - serve)} in più` : 'si fanno giuste' : `vanno sotto di ${serve - su}`}. Al tavolo: ${risultato(fat - serve)}.` });
  const E = W.P.filter(p => io.includes(p.g) && p.perse > 0).map(p => ({ ...p, grave: fin ? 0 : (mia ? p.prima >= serve && p.ora < serve : p.prima < serve && p.ora >= serve) ? 1 : 0 })).sort((a, b) => b.grave - a.grave || b.perse - a.perse).slice(0, 3).sort((a, b) => a.k - b.k);
  for (const e of E) { const m = rifai(s, e.k), v = vista(m, m.tu === morto(m) ? d : m.tu); let ok = null; try { const q = carta(v, 2, r, { ms, n: 24, cura: 1 }), a = q.V.find(x => x.q.includes(e.c)), b = q.V.find(x => e.meglio.some(c => x.q.includes(c))); if (a && b) ok = b.u > a.u + .03 ? 1 : 0; else ok = e.meglio.includes(q.c) ? 1 : 0; } catch { /* resta il giudizio a carte viste */ }
    out.push({ k: e.k, c: e.c, m: e.meglio[0], grave: e.grave, t: `Presa ${e.j + 1}: con [c${e.c}]${e.g === morto(s) ? ' dal morto' : ''} ${uno(e.perse)} in meno${e.grave ? mia ? ', e il contratto cade' : ', e il contratto riesce' : ''}. Meglio [c${e.meglio[0]}]. ${ok === null ? '' : ok ? 'Si poteva pensare anche senza vedere le altre carte.' : 'Ma senza vedere le altre carte la tua scelta era ragionevole.'}` }); }
  if (!E.length) out.push({ t: io.length ? 'Nessuna tua carta ha perso prese: a carte scoperte non si poteva giocare meglio.' : 'Le carte le hanno mosse gli altri.' });
  const al = W.P.filter(p => !io.includes(p.g) && p.perse > 0).sort((a, b) => b.perse - a.perse)[0]; if (al) out.push({ k: al.k, t: `L’errore più caro degli altri: ${N(al.g)}, presa ${al.j + 1}, [c${al.c}] al posto di [c${al.meglio[0]}] (${uno(al.perse)}).` }); return out;
}
export function raccontaLicita(s, T) { const B = miglior(T, s.z), o = []; for (const l of [0, 1]) { const b = B[l]; o.push(b ? `${l ? 'Loro' : 'Voi'}: ${testoB(b.b)}, ${b.p} prese, ${b.t} punti` : `${l ? 'Loro' : 'Voi'}: nessun contratto`); } return { B, t: o }; }
void sm; void rg; void den; void nomeC; void attacchi;
