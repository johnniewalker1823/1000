import { TUTTI, MATERIE } from './dati.js'; import './quesiti1.js'; import './quesiti2.js'; import './quesiti3.js';
export const QUESITI = TUTTI, MAT = MATERIE, ERRORI = 4, COSTO = { aiuto: 15, errore: 10 };
export const seme = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
export const mescola = (a, r) => { const v = [...a]; for (let i = v.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } return v; };
export const vale = g => Math.max(10, 100 - COSTO.aiuto * g.ai - COSTO.errore * g.er), stelle = v => v >= 80 ? 3 : v >= 55 ? 2 : 1;
export const buchi = f => f.d.split('_').length - 1, giusto = v => v.startsWith('*');
const passo = (Q, i) => { const f = Q.p[i], r = seme(Q.id + i), io = f.k === 'n' ? [] : f.v.map((_, j) => j), w = { no: [], fatto: 0 };
  if (f.k === 's') w.ord = mescola(io, r); if (f.k === 't') w.ord = io;
  if (f.k === 'c') { w.ord = mescola(io, r); w.sx = 0; w.ok = []; } if (f.k === 'o') { w.ord = mescola(io, r); if (w.ord.every((x, j) => x === j)) w.ord.reverse(); w.ok = []; }
  if (f.k === 'p') { w.par = mescola([...f.v, ...f.x], r); w.posti = f.v.map(() => -1); } if (f.k === 'n') w.val = null; return w; };
export const inizio = Q => ({ id: Q.id, i: 0, ai: 0, er: 0, fine: 0, idea: '', w: passo(Q, 0) });
const sbaglia = g => { g.er++; if (g.er >= ERRORI) g.fine = 2; return false; }, bene = g => { g.w.fatto = 1; return true; };
// ogni mossa torna true (giusta), false (sbagliata) o null (non conta); g.fine: 1 risolto, 2 troppi errori
export function tocca(Q, g, j) { const f = Q.p[g.i], w = g.w; if (w.fatto || g.fine) return null;
  if (f.k === 's' || f.k === 't') { if (w.no.includes(j)) return null; if (f.k === 's' ? j === 0 : giusto(f.v[j])) return bene(g); w.no.push(j); return sbaglia(g); }
  // le coppie: a sinistra è accesa la prima ancora da collegare; due coppie con la stessa risposta valgono uguale
  if (f.k === 'c') { if (w.ok.includes(j) || w.no.includes(j)) return null; if (j === w.sx) { w.ok.push(j); w.no = []; w.sx++; if (w.sx >= f.v.length - 1) { w.ok = f.v.map((_, x) => x); return bene(g); } return true; } w.no.push(j); return sbaglia(g); }
  if (f.k === 'o') { if (w.ok.includes(j) || w.no.includes(j)) return null; if (j === w.ok.length) { w.ok.push(j); w.no = []; if (w.ok.length >= f.v.length - 1) { w.ok = f.v.map((_, x) => x); return bene(g); } return true; } w.no.push(j); return sbaglia(g); } return null; }
export function metti(Q, g, j) { const w = g.w; if (w.fatto || g.fine) return; const q = w.posti.indexOf(j); if (q >= 0) { w.posti[q] = -1; return; } const k = w.posti.indexOf(-1); if (k >= 0) w.posti[k] = j; }
export function conferma(Q, g) { const f = Q.p[g.i], w = g.w; if (w.fatto || g.fine) return null;
  if (f.k === 'p') { if (w.posti.includes(-1)) return null; w.posti = w.posti.map((j, k) => w.par[j] === f.v[k] ? j : -1); return w.posti.includes(-1) ? sbaglia(g) : bene(g); }
  if (f.k === 'n') { if (w.val === null) return null; if (Math.abs(w.val - f.v) <= f.tol) { w.esatto = w.val === f.v ? 1 : 0; return bene(g); } w.dice = w.val < f.v ? 'più' : 'meno'; w.no.push(w.val); return sbaglia(g); } return null; }
export function avanti(Q, g) { if (!g.w.fatto || g.fine) return; if (g.i === Q.p.length - 1) g.fine = 1; else { g.i++; g.w = passo(Q, g.i); } }
export function aiuto(Q, g) { if (g.ai < Q.a.length && !g.fine) { g.ai++; return true; } return false; }
