// Bridge: le regole. Posti: 0 tu (Sud), 1 Ovest, 2 il compagno (Nord), 3 Est; si gira in senso orario, 0→1→2→3.
// Carta = seme * 13 + rango (0 = due … 12 = asso). Semi nell'ordine della licita: 0 fiori, 1 quadri, 2 cuori, 3 picche; 4 = senza atout.
// Licita = (livello - 1) * 5 + denominazione, da 0 (1♣) a 34 (7SA). -1 passo, -2 contro, -3 surcontro.
export const PASSO = -1, CONTRO = -2, SUR = -3;
export const sm = c => c / 13 | 0, rg = c => c % 13, liv = b => (b / 5 | 0) + 1, den = b => b % 5, lic = (l, d) => (l - 1) * 5 + d;
export const SEMI = ['fiori', 'quadri', 'cuori', 'picche'], SEGNI = ['♣', '♦', '♥', '♠', 'SA'], RANGHI = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], NOMIR = ['due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'fante', 'donna', 're', 'asso'];
export const nomeC = c => `${NOMIR[rg(c)]} di ${SEMI[sm(c)]}`, nomeD = d => d === 4 ? 'senza atout' : SEMI[d], nomeB = b => b === PASSO ? 'passo' : b === CONTRO ? 'contro' : b === SUR ? 'surcontro' : `${liv(b)} ${nomeD(den(b))}`, testoB = b => b === PASSO ? 'passo' : b === CONTRO ? 'contro' : b === SUR ? 'surcontro' : liv(b) + SEGNI[den(b)];
export const rng = s => { s = s >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const mescola = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[l[i], l[j]] = [l[j], l[i]]; } return l; };
export const mazzo = () => Array.from({ length: 52 }, (_, i) => i);
// in mano: picche, cuori, fiori, quadri: rossi e neri alternati, dalla più alta
const FILA = [1, 0, 2, 3]; export const ordina = l => l.sort((a, b) => FILA[sm(b)] - FILA[sm(a)] || rg(b) - rg(a));
export const distribuisci = r => { const d = mescola(mazzo(), r); return [0, 1, 2, 3].map(i => ordina(d.slice(i * 13, i * 13 + 13))); };
// ---- gli astucci: chi apre e chi è in zona, dalla tabella dei 16 (pagat.com, «Boards»). Nord = 2, Est = 3, Sud = 0, Ovest = 1. zona: bit 0 = Nord-Sud, bit 1 = Est-Ovest
const ZONE = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1, 3, 0, 1, 2]; export const primo = n => [2, 3, 0, 1][(n - 1) % 4], zona = n => ZONE[(n - 1) % 16], inZona = (z, g) => !!(z >> (g & 1) & 1);
// ---- l'asta: a = [licite dal primo], maz = chi apre
export function asta(a, maz) {
  let b = -1, chi = -1, x = 0, passi = 0; const primi = [{}, {}]; a.forEach((c, i) => { const g = (maz + i) % 4; if (c === PASSO) { passi++; return; } passi = 0; if (c === CONTRO) x = 1; else if (c === SUR) x = 2; else { b = c; chi = g; x = 0; primi[g & 1][den(c)] ??= g; } });
  const fine = b >= 0 ? passi >= 3 : a.length >= 4, tu = (maz + a.length) % 4; return { b, chi, x, passi, fine, tu, dic: b >= 0 ? primi[chi & 1][den(b)] : -1 };
}
export function lecita(a, maz, c) { const s = asta(a, maz); if (s.fine) return false; if (c === PASSO) return true; if (c === CONTRO) return s.b >= 0 && s.x === 0 && (s.chi ^ s.tu) & 1 ? true : false; if (c === SUR) return s.x === 1 && !((s.chi ^ s.tu) & 1); return c > s.b && c < 35; }
// ---- la presa: t = carte nell'ordine, at = atout (4 = senza). Ritorna l'indice di chi prende
export function vince(t, at) { let w = 0; for (let i = 1; i < t.length; i++) { const a = t[i], b = t[w]; if (sm(a) === sm(b) ? a > b : sm(a) === at) w = i; } return w; }
export const legali = (m, t) => { if (!t.length) return m; const l = m.filter(c => sm(c) === sm(t[0])); return l.length ? l : m; };
// ---- il punteggio del duplicato: b licita, x 0/1/2, z in zona, p prese fatte dal dichiarante. Positivo per chi dichiara. voci = come si arriva al totale
export function punti(b, x, z, p) {
  const l = liv(b), d = den(b), f = p - 6 - l, v = [], m = [1, 2, 4][x];
  if (f < 0) { const n = -f; let t = 0; for (let i = 1; i <= n; i++) t += x ? (z ? i === 1 ? 200 : 300 : i === 1 ? 100 : i < 4 ? 200 : 300) * x : z ? 100 : 50; return { t: -t, v: [[`${n} ${n > 1 ? 'prese' : 'presa'} in meno${x ? x > 1 ? ', surcontrate' : ', contrate' : ''}${z ? ', in zona' : ''}`, -t]] }; }
  const una = d < 2 ? 20 : 30, base = (l * una + (d === 4 ? 10 : 0)) * m; v.push([`${l} ${d === 4 ? 'senza' : 'a ' + SEMI[d]}${x ? x > 1 ? ', per quattro' : ', per due' : ''}`, base]);
  if (f) v.push([`${f} ${f > 1 ? 'prese' : 'presa'} in più`, f * (x ? 100 * x * (z ? 2 : 1) : una)]); v.push(base >= 100 ? [`manche${z ? ' in zona' : ''}`, z ? 500 : 300] : ['parziale', 50]); if (l === 6) v.push(['piccolo slam', z ? 750 : 500]); if (l === 7) v.push(['grande slam', z ? 1500 : 1000]); if (x) v.push([x > 1 ? 'surcontro mantenuto' : 'contro mantenuto', 50 * x]);
  return { t: v.reduce((a, y) => a + y[1], 0), v };
}
// tabella degli IMP: la differenza con l'altro tavolo diventa da 0 a 24
const IMP = [20, 50, 90, 130, 170, 220, 270, 320, 370, 430, 500, 600, 750, 900, 1100, 1300, 1500, 1750, 2000, 2250, 2500, 3000, 3500, 4000]; export const imp = d => { const a = Math.abs(d); let n = 0; while (n < 24 && a >= IMP[n]) n++; return d < 0 ? -n : n; };
// ---- la mano
export const PO = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4]; export const pt = m => m.reduce((a, c) => a + PO[rg(c)], 0), lung = m => { const l = [0, 0, 0, 0]; for (const c of m) l[sm(c)]++; return l; };
// Un incontro: s.n numero della mano, H0 carte di partenza, a licite, poi gioco
export function nuova(n, H, o = {}) { const maz = o.maz ?? primo(n); return { n, maz, z: o.z ?? zona(n), H0: H.map(h => [...h]), H: H.map(h => [...h]), a: [], fase: 'asta', tu: maz, con: null, t: [], sto: [], pr: [0, 0], capo: null }; }
export function dichiara(s, c) { if (!lecita(s.a, s.maz, c)) throw Error('licita non ammessa ' + c); s.a.push(c); const q = asta(s.a, s.maz); if (!q.fine) { s.tu = q.tu; return s; } if (q.b < 0) { s.fase = 'conti'; s.tu = null; return s; } return inizia(s, { b: q.b, x: q.x, d: q.dic }); }
export function inizia(s, con) { s.con = { b: con.b, x: con.x || 0, d: con.d, at: den(con.b) }; s.fase = 'gioco'; s.tu = s.capo = (con.d + 1) % 4; return s; }
export const morto = s => s.con ? (s.con.d + 2) % 4 : null, visto = s => !!s.con && (s.sto.length > 0 || s.t.length > 0 || !!s.vis);
export const leg = s => legali(s.H[s.tu], s.t);
export function gioca(s, c) { const g = s.tu; if (s.fase !== 'gioco' || !leg(s).includes(c)) throw Error('carta non ammessa'); s.H[g] = s.H[g].filter(x => x !== c); s.t.push(c); if (s.t.length === 4) { s.fase = 'presa'; s.tu = null; } else s.tu = (g + 1) % 4; return s; }
export const chiPrende = s => (s.capo + vince(s.t, s.con.at)) % 4;
export function raccogli(s) { const w = chiPrende(s); s.sto.push({ c: s.t, capo: s.capo, w }); s.pr[w & 1]++; s.t = []; s.capo = s.tu = w; s.fase = s.sto.length === s.H0[0].length ? 'conti' : 'gioco'; if (s.fase === 'conti') s.tu = null; return s; }
// risultato per Nord-Sud
export function esito(s) { if (!s.con) return { t: 0, v: [], prese: 0 }; const p = s.pr[s.con.d & 1], q = punti(s.con.b, s.con.x, inZona(s.z, s.con.d), p); return { t: s.con.d & 1 ? -q.t : q.t, v: q.v, prese: p, f: p - 6 - liv(s.con.b) }; }
// chi decide la carta per il posto g: il dichiarante muove anche il morto
export const chiMuove = s => s.fase === 'gioco' && s.tu === morto(s) ? s.con.d : s.tu;
// Quello che un giocatore può sapere: la sua mano, il morto dopo l'attacco, l'asta e le carte uscite. Nient'altro: le altre mani non ci sono proprio.
export function vista(s, g) { const m = morto(s), H = [null, null, null, null]; H[g] = [...s.H[g]]; if (m !== null && visto(s)) H[m] = [...s.H[m]]; return { g, n: s.n, maz: s.maz, z: s.z, a: [...s.a], fase: s.fase, tu: s.tu, con: s.con && { ...s.con }, t: [...s.t], capo: s.capo, sto: s.sto.map(x => ({ ...x, c: [...x.c] })), pr: [...s.pr], H, tot: s.H0[0].length }; }
// contratto scritto: 4♠, 4♠ contrate
export const testoCon = c => `${testoB(c.b)}${c.x ? c.x > 1 ? ' surcontrate' : ' contrate' : ''}`;
export const risultato = f => f === 0 ? 'fatte giuste' : f > 0 ? `${f} in più` : `${-f} in meno`;
