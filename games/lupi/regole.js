// Lupi in paese: regole. Fonti: regolamento di Lupus in Tabula (dV Giochi), edizione Luna Piena per giorno, accuse, ballottaggio e fine; edizione classica per i personaggi e da quanti giocatori entrano.
// Tutto lo stato è JSON. Chi gioca è sempre al posto 0; gli altri seguono in senso orario.
export const caso = s => { let t = s.z = s.z + 0x6d2b79f5 | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const pesca = (s, L) => L[Math.floor(caso(s) * L.length)];
export const mischia = (s, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(caso(s) * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export const RUOLI = {
  lupo: { n: 'Lupo mannaro', p: 'Lupi', cosa: 'Ogni notte, con l’altro lupo, scegli chi sbranare. Di giorno passa per uno qualunque.' },
  paesano: { n: 'Paesano', p: 'Paese', cosa: 'Di notte dormi. Di giorno ragiona: chi accusa, chi difende, chi vota che cosa.' },
  veggente: { n: 'Veggente', p: 'Paese', cosa: 'Ogni notte indichi una persona e sai se è un lupo mannaro. Se lo dici, i lupi sanno chi sei.' },
  medium: { n: 'Medium', p: 'Paese', cosa: 'Dalla seconda notte sai se la persona condannata il giorno prima era un lupo mannaro.' },
  guardia: { n: 'Guardia', p: 'Paese', cosa: 'Dalla seconda notte proteggi una persona, mai te: se i lupi scelgono proprio quella, non muore nessuno.' },
  indemoniato: { n: 'Indemoniato', p: 'Lupi', cosa: 'Sei umano ma vinci se vincono i lupi. Non sai chi sono, e loro non sanno chi sei.' },
};
// quanti si è → chi c'è
export const mazzo = n => { const M = ['lupo', 'lupo', 'veggente']; if (n >= 9) M.push('medium'); if (n >= 10) M.push('indemoniato'); if (n >= 11) M.push('guardia'); while (M.length < n) M.push('paesano'); return M; };
// o: { nomi: [tu, …], psi: [null, {…}], ruolo?: per chi gioca, scoperte: la carta di chi muore si vede, z: seme }
export function nuova(o) {
  const n = o.nomi.length, s = { z: o.z | 0, n, gi: 0, fase: 'notte', vivi: Array(n).fill(1), nomi: o.nomi, psi: o.psi, scoperte: o.scoperte ? 1 : 0, L: [], lapide: 0, sa: {}, notti: [], fine: null, spi: {} };
  let M = mischia(s, mazzo(n)); if (o.ruolo && M.includes(o.ruolo)) { const i = M.indexOf(o.ruolo); [M[0], M[i]] = [M[i], M[0]]; } s.r = M; return s;
}
export const vivi = s => s.vivi.map((v, i) => v ? i : -1).filter(i => i >= 0), lupi = s => s.r.map((r, i) => r === 'lupo' ? i : -1).filter(i => i >= 0);
export const dopo = (s, i) => Array.from({ length: s.n }, (_, k) => (i + 1 + k) % s.n);
const vicino = (s, L) => dopo(s, s.lapide).find(i => L.includes(i));
// un fatto che hanno visto tutti
export const fatto = (s, t, a, b, x = {}) => { const f = { i: s.L.length, g: s.gi, t, a, b, ...x }; s.L.push(f); return f; };
export function controlla(s) { const l = lupi(s).filter(i => s.vivi[i]).length, u = vivi(s).length - l; if (!l) s.fine = 'paese'; else if (l >= u) s.fine = 'lupi'; return s.fine; }
export const vince = (s, i) => (RUOLI[s.r[i]].p === 'Lupi' ? 'lupi' : 'paese') === s.fine;
// v: { sbrana, guarda, protegge }: le scelte di chi di notte si sveglia. Rende { morto, salvo }
export function notte(s, v) {
  const di = r => { const i = s.r.indexOf(r); return i >= 0 && s.vivi[i] ? i : -1; }, N = { g: s.gi, sbrana: v.sbrana, guarda: -1, protegge: -1, morto: -1 }, ve = di('veggente'), me = di('medium'), gu = di('guardia');
  if (ve >= 0 && v.guarda >= 0) { N.guarda = v.guarda; (s.sa[ve] ||= []).push({ g: s.gi, t: 'vis', b: v.guarda, l: s.r[v.guarda] === 'lupo' ? 1 : 0 }); }
  if (me >= 0 && s.gi > 0 && s.ultimo >= 0) (s.sa[me] ||= []).push({ g: s.gi, t: 'med', b: s.ultimo, l: s.r[s.ultimo] === 'lupo' ? 1 : 0 });
  if (gu >= 0 && s.gi > 0 && v.protegge >= 0 && v.protegge !== gu) N.protegge = v.protegge;
  s.gi++; s.fase = 'giorno';
  if (N.sbrana >= 0 && N.sbrana !== N.protegge) { N.morto = N.sbrana; s.vivi[N.morto] = 0; s.lapide = N.morto; fatto(s, 'mor', N.morto, -1, s.scoperte ? { r: s.r[N.morto] } : {}); } else fatto(s, 'sal', -1, -1);
  if (gu >= 0 && N.protegge >= 0) (s.sa[gu] ||= []).push({ g: s.gi, t: 'gua', b: N.protegge, l: N.morto < 0 ? 1 : 0 });
  s.notti.push(N); s.voti = []; s.ind = null; s.bal = []; controlla(s); return N;
}
// l'accusa: a turno da chi sta dopo la lapide, vivi e fantasmi; i due con più voti sono indiziati
export const ordine = s => dopo(s, s.lapide);
export function accusa(s, a, b) { s.voti.push([a, b]); const f = fatto(s, 'nom', a, b, s.vivi[a] ? {} : { f: 1 }); if (s.voti.length === s.n) indiziati(s); return f; }
export function indiziati(s) { const C = Array(s.n).fill(0); for (const [, b] of s.voti) C[b]++; const O = dopo(s, s.lapide).filter(i => C[i] && s.vivi[i]).sort((a, b) => C[b] - C[a]); s.conta = C; s.ind = O.slice(0, 2); if (s.ind.length < 2) s.ind.push(dopo(s, s.lapide).find(i => s.vivi[i] && !s.ind.includes(i))); fatto(s, 'ind', s.ind[0], s.ind[1]); return s.ind; }
export const giurati = s => vivi(s).filter(i => !s.ind.includes(i));
// V: { chi: indiziato }. Voto segreto e insieme, poi si scopre
export function condanna(s, V) {
  const [a, b] = s.ind, n = [0, 0]; for (const k of giurati(s)) { const v = V[k]; n[v === a ? 0 : 1]++; fatto(s, 'bal', k, v, { c: v === a ? b : a }); }
  const c = n[0] === n[1] ? vicino(s, s.ind) : s.ind[n[0] > n[1] ? 0 : 1]; s.vivi[c] = 0; s.lapide = c; s.ultimo = c; s.esito = { c, n: [...n], V }; fatto(s, 'con', c, -1, s.scoperte ? { r: s.r[c] } : {}); s.fase = 'notte'; controlla(s); return c;
}
