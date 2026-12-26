// Le regole dei rompicapi, senza disegno: una stanza è una griglia 13×9 con un fondo (t) e i pezzi che si spostano (o).
// Le stesse funzioni muovono il gioco vero e il risolutore delle prove.
export const W = 13, H = 9, N = W * H, DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // nord est sud ovest
export const at = (x, y) => y * W + x, xy = i => [i % W, i / W | 0];
export const vicino = (i, d) => { const x = i % W + DIR[d][0], y = (i / W | 0) + DIR[d][1]; return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
const bordo = i => { const x = i % W, y = i / W | 0; return !x || !y || x === W - 1 || y === H - 1; };
// FONDO  . pavimento  , sentiero o decoro  # muro  ~ acqua  o vuoto  = ghiaccio  i acqua gelata  g acqua riempita  C crepa  P piolo su  p piolo giù
//        R rovi  F braciere spento  f acceso  m stoppa unta  O piastra  L leva  q sbarra chiusa  Q sbarra aperta  I palo  G grata  T forziere  t forziere aperto
//        > < ^ v fonte di luce  / \ specchi  N M specchio che gira  K cristallo  w vasca (acqua se il livello è alto)  y pontile (si cammina se è alto)  V leva dell’acqua
//        n persona o cosa a cui parlare  k porta con la serratura  j grata che si apre dall’altra parte  h casa  e steccato  r greto  D ingresso di un’Opera
// PEZZI  B pietra  X cassa  Z ghiaccio  S statua  H macigno (lo smuove solo il mazzuolo, e scivola)
const PIENI = new Set('#CPRFfLqIGTt><^v/\\NMKVnkjheHD'), PEZZI = 'BXZSH';
export const acqua = (c, alta) => c === '~' || c === 'w' && alta;
export const pieno = (c, alta) => PIENI.has(c) || c === 'o' || acqua(c, alta) || c === 'y' && !alta;
export const liscio = c => c === '=' || c === 'i';
const passaRampino = (c, alta) => !PIENI.has(c);
export function leggi(R) { const t = [], o = []; R.forEach(r => { for (const c of r) { if (PEZZI.includes(c)) { t.push('.'); o.push(c); } else { t.push(c); o.push(' '); } } }); return { t, o, orig: t.slice() }; }
export const copia = s => ({ ...s, t: s.t.slice(), o: s.o.slice() });
export const libera = (s, i) => i >= 0 && s.o[i] === ' ' && !pieno(s.t[i], s.alta);
// dove si arriva facendo un passo: sul ghiaccio si va avanti finché qualcosa ferma
export function passoDa(s, i, d) { let n = vicino(i, d); if (!libera(s, n)) return -1; while (liscio(s.t[n])) { const z = vicino(n, d); if (!libera(s, z)) break; n = z; } return n; }
const NB = Array.from({ length: N * 4 }, (_, k) => vicino(k >> 2, k & 3)), PI_ = new Map(), pienoV = (c, a) => { const k = a ? c + '1' : c; let v = PI_.get(k); if (v === undefined) PI_.set(k, v = pieno(c, a) ? 0 : liscio(c) ? 2 : 1); return v; }, LB = new Uint8Array(N);
export function zona(s, i) {
  const { t, o, alta } = s; for (let k = 0; k < N; k++) LB[k] = o[k] === ' ' ? pienoV(t[k], alta) : 0; const V = new Int16Array(N).fill(-1), q = [i]; V[i] = i;
  for (let k = 0; k < q.length; k++) for (let d = 0; d < 4; d++) { let n = NB[q[k] * 4 + d]; if (n < 0 || !LB[n]) continue; while (LB[n] === 2) { const z = NB[n * 4 + d]; if (z < 0 || !LB[z]) break; n = z; } if (V[n] < 0) { V[n] = q[k]; q.push(n); } } return [q, V];
}
// un pezzo parte da i verso d. lungo: non si ferma (mazzuolo). Torna l’elenco delle caselle toccate, l’ultima dove si ferma, e se è caduto
// fine: casella che non si passa; vola: tirato dalla fune, supera i vuoti
function sposta(s, i, d, lungo, fine = -1, vola = false) {
  const k = s.o[i], via = [i]; let a = i, giu = 0; for (; ;) { const z = vicino(a, d); if (z < 0 || bordo(z) || z === fine || s.o[z] !== ' ') break; const c = s.t[z]; if (vola && c === 'o' && vicino(z, d) !== fine) { via.push(z); a = z; continue; } if (acqua(c, s.alta) || c === 'o' || c === 'y' && !s.alta) { if (k === 'S') break; via.push(z); a = z; giu = acqua(c, s.alta) ? 1 : 2; break; } if (pieno(c, s.alta)) break; via.push(z); a = z; if (!(lungo || k === 'Z' || liscio(c))) break; }
  if (via.length < 2) return null; s.o[i] = ' '; if (!giu) s.o[a] = k; else if (giu === 1) s.t[a] = 'g'; return { k, via, giu };
}
const scambia = (s, a, b, me) => { for (let i = 0; i < N; i++) if (s.t[i] === b && (s.o[i] !== ' ' || i === me)) return false; for (let i = 0; i < N; i++) s.t[i] = s.t[i] === a ? b : s.t[i] === b ? a : s.t[i]; return true; };
function brucia(s, i, ev) { const c = s.t[i]; if (c === 'R') { s.t[i] = '.'; ev.push(['arde', i, 'R']); return 1; } if (c === 'F') { s.t[i] = 'f'; ev.push(['accende', i]); return 1; } if (s.o[i] === 'X' || s.o[i] === 'Z') { ev.push([s.o[i] === 'X' ? 'arde' : 'scioglie', i, s.o[i]]); s.o[i] = ' '; return 1; } if (c === 'i') { if (s.o[i] !== ' ') { s.o[i] = ' '; s.t[i] = 'g'; } else s.t[i] = s.orig?.[i] === 'w' ? 'w' : '~'; ev.push(['scioglie', i]); return 1; } return 0; }
// percorso della luce. chi: [casella, direzione] di chi tiene lo scudo lucido
const RIF = { '/': [1, 0, 3, 2], '\\': [3, 2, 1, 0], M: [1, 0, 3, 2], N: [3, 2, 1, 0] };
export function luce(s, chi) {
  const seg = [], K = new Set(); let scudo = false; for (let i = 0; i < N; i++) { const d0 = '^>v<'.indexOf(s.t[i]); if (d0 < 0) continue; let a = i, d = d0, da = i, usato = 0; for (let n = 0; n < 90; n++) { const z = vicino(a, d); if (z < 0) break; const c = s.t[z]; if (s.o[z] !== ' ') { seg.push([da, z, d, 1]); da = -1; break; } if (RIF[c]) { seg.push([da, z, d]); da = z; d = RIF[c][d]; a = z; continue; } if (c === 'K') { K.add(z); seg.push([da, z, d]); da = -1; break; } if (PIENI.has(c)) { seg.push([da, z, d, 1]); da = -1; break; } a = z; if (chi && chi[0] === z && !usato) { usato = 1; scudo = true; seg.push([da, z, d]); da = z; if (chi[1] === (d + 2) % 4) { seg.push([z, i, chi[1], 1]); da = -1; break; } d = chi[1]; } } if (da >= 0 && a !== da) seg.push([da, a, d]); }
  return { seg, K, scudo };
}
export const OGGETTI = ['mazzuolo', 'rampino', 'fiamma', 'sale', 'corno', 'scudo'];
// Fa un gesto. p: casella di chi gioca, d: direzione, a: gesto. Cambia s e torna { ev, p } oppure null se non succede niente.
export function gesto(s, p, d, a) {
  const y = vicino(p, d), ev = []; if (y < 0) return null; const c = s.t[y], k = s.o[y]; let np = p;
  if (a === 'spingi') { if (!'BXZ'.includes(k) || k === ' ') return null; const m = sposta(s, y, d, false); if (!m) return null; ev.push(['muove', m]); }
  else if (a === 'mano') { if (c === 'L') { if (!scambia(s, 'q', 'Q', p)) return null; ev.push(['leva', y]); } else if (c === 'V') { if (s.orig?.[p] === 'w' || s.orig?.[p] === 'y') return null; s.alta = !s.alta; for (let i = 0; i < N; i++) if (s.orig?.[i] === 'w') { if (s.t[i] === 'i') s.t[i] = 'w'; if (s.o[i] !== ' ' && s.alta) { s.o[i] = ' '; s.t[i] = 'g'; } } ev.push(['livello', y]); } else if (c === 'T') { s.t[y] = 't'; ev.push(['apre', y]); } else return null; }
  else if (a === 'mazzuolo') { if (c === 'C') { s.t[y] = '.'; ev.push(['rompe', y]); } else if (c === 'P') { if (!scambia(s, 'P', 'p', p)) return null; ev.push(['pioli', y]); } else if (c === 'N' || c === 'M') { s.t[y] = c === 'N' ? 'M' : 'N'; ev.push(['gira', y]); } else if (k === 'Z') { s.o[y] = ' '; ev.push(['spezza', y]); } else if (k === 'B' || k === 'X' || k === 'H') { const m = sposta(s, y, d, true); if (!m) return null; ev.push(['muove', m, 1]); } else return null; }
  else if (a === 'rampino') { let i = p, n = 0; for (; ;) { const z = vicino(i, d); if (z < 0 || ++n > 7) return null; if (s.o[z] === 'X') { const m = n > 1 && sposta(s, z, (d + 2) % 4, true, p, true); if (!m) return null; ev.push(['tira', z, m]); break; } if (s.o[z] !== ' ') return null; if (s.t[z] === 'I') { if (n < 2 || pieno(s.t[i], s.alta)) return null; np = i; ev.push(['vola', z, i]); break; } if (s.t[z] === 'L') { if (!scambia(s, 'q', 'Q', p)) return null; ev.push(['aggancia', z], ['leva', z]); break; } if (!passaRampino(s.t[z], s.alta)) return null; i = z; } }
  else if (a === 'fiamma') { let n = brucia(s, y, ev); if (c === 'm' && !n) { const q = [y], V = new Set(q); for (let j = 0; j < q.length; j++) for (let e = 0; e < 4; e++) { const z = vicino(q[j], e); if (z < 0 || V.has(z)) continue; if (s.t[z] === 'm' && s.o[z] === ' ') { V.add(z); q.push(z); } else if (s.t[z] !== 'i') n += brucia(s, z, ev); } ev.unshift(['corre', q]); if (!n) return null; } if (!n) return null; }
  else if (a === 'sale') { const L = []; let i = y; while (L.length < 3 && i >= 0 && acqua(s.t[i], s.alta) && !bordo(i)) { L.push(i); i = vicino(i, d); } if (!L.length) return null; for (const j of L) s.t[j] = 'i'; ev.push(['gela', L]); }
  else if (a === 'corno') { const I = []; for (let i = 0; i < N; i++) if (s.o[i] === 'S') I.push(i); const v = i => { const [x, z] = xy(i); return x * DIR[d][0] + z * DIR[d][1]; }; I.sort((a, b) => v(b) - v(a)); const M = []; for (const i of I) { const m = sposta(s, i, d, false, p); if (m) M.push(m); } if (!M.length) return null; ev.push(['statue', M]); }
  else if (a === 'scudo') { const l = luce(s, [p, d]); if (!l.scudo) return null; if (!risolta(s, l.K)) return null; ev.push(['luce', l]); }
  else return null;
  if (s.t.includes('G') || s.porteG) if (risolta(s, a === 'scudo' ? luce(s, [p, d]).K : null)) { if (!s.vinta) ev.push(['aperta']); apri(s); }
  return { ev, p: np };
}
export function apri(s) { s.vinta = true; for (let i = 0; i < N; i++) if (s.t[i] === 'G') s.t[i] = '.'; else if (s.t[i] === 'q') s.t[i] = 'Q'; }
// le condizioni della grata: tutto quello che c’è nella stanza (piastre, bracieri, cristalli); con s.nem anche i nemici
export function risolta(s, K) {
  if (s.vinta) return true; if (s.nemici) return false; let n = 0, luci = K; for (let i = 0; i < N; i++) { const c = s.t[i]; if (c === 'O') { n++; if (s.o[i] === ' ') return false; } else if (c === 'F') return false; else if (c === 'f') n++; else if (c === 'K') { n++; luci ||= luce(s).K; if (!luci.has(i)) return false; } } return n > 0 || !!s.soloNemici;
}
const chiave = s => { let k = s.alta ? s.vinta ? '3' : '2' : s.vinta ? '1' : '0'; const { t, o } = s; for (let i = 0; i < N; i++) k += o[i] === ' ' ? t[i] : t[i] + o[i]; return k; };
const GESTI = ['spingi', 'mano', ...OGGETTI];
// Tutto quello che si può raggiungere in una stanza. ha: insieme degli oggetti. meta(s, zona) → vero per fermarsi
export function esplora(s0, p0, ha, { meta, max = 60000, serve = 0 } = {}) {
  const [z0, v0] = zona(s0, p0), S = [{ s: s0, p: p0, z: z0, V: v0, da: -1 }], visti = new Map([[chiave(s0), [v0]]]); const G = GESTI.filter(a => a === 'spingi' || a === 'mano' || ha.has(a)); let trovato = -1;
  if (meta?.(s0, z0)) return { S, trovato: 0 };
  for (let k = 0; k < S.length && S.length < max; k++) { const { s, z } = S[k]; for (const a of G) { if (a === 'corno' && !s.o.includes('S')) continue; if (a === 'scudo' && !(s.t.includes('K') && !s.vinta)) continue; for (const p of z) for (let d = 0; d < 4; d++) { if (!utile(s, p, d, a)) continue; const n = copia(s), r = gesto(n, p, d, a); if (!r) continue; const c = chiave(n), g = visti.get(c); if (g?.some(V => V[r.p] >= 0)) continue; const [q, V] = zona(n, r.p); if (g) g.push(V); else visti.set(c, [V]); S.push({ s: n, p: r.p, z: q, V, da: k, g: [p, d, a] }); if (meta?.(n, q)) return { S, trovato: S.length - 1 }; } } }
  return { S, trovato, pieno: S.length >= max };
}
function utile(s, p, d, a) { const y = vicino(p, d); if (y < 0) return false; const c = s.t[y], k = s.o[y]; switch (a) { case 'spingi': return k === 'B' || k === 'X' || k === 'Z'; case 'mano': return c === 'L' || c === 'V' || c === 'T'; case 'mazzuolo': return k !== ' ' || 'CPNM'.includes(c); case 'fiamma': return k === 'X' || k === 'Z' || 'RFim'.includes(c); case 'sale': return acqua(c, s.alta); case 'scudo': case 'corno': return true; case 'rampino': return !pieno(c, false) || c === 'o' || acqua(c, true) || c === 'y'; } return false; }
export function strada(S, k) { const L = []; while (S[k].da >= 0) { L.unshift(S[k].g); k = S[k].da; } return L; }
// passi da fare a piedi da a verso b, dentro la zona raggiungibile
export function cammino(s, a, b) { const [, V] = zona(s, a); if (V[b] < 0) return null; const L = [b]; while (L[0] !== a) L.unshift(V[L[0]]); return L; }
