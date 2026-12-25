// Vicinanza di significato fra parole. Vettori ridotti da ConceptNet Numberbatch 19.08 (CC BY-SA 4.0): 64 numeri interi per parola.
const DIM = 64, C = {};
export async function vicine(l) {
  if (C[l]) return C[l]; let t, b; const u = e => new URL(`./parole/vicine-${l}.${e}`, import.meta.url);
  if (u('txt').protocol === 'file:') { const fs = await import('node:fs'); t = fs.readFileSync(u('txt'), 'utf8'); b = new Int8Array(fs.readFileSync(u('bin'))); } else { t = await (await fetch(u('txt'))).text(); b = new Int8Array(await (await fetch(u('bin'))).arrayBuffer()); }
  const w = [], tav = []; t.split('\n').forEach((r, i) => { const [x, f] = r.split('|'); w.push(x); if (f) tav.push(i); }); const V = new Float32Array(b.length); for (let i = 0; i < w.length; i++) { let s = 0; for (let k = 0; k < DIM; k++) s += b[i * DIM + k] ** 2; s = Math.sqrt(s) || 1; for (let k = 0; k < DIM; k++) V[i * DIM + k] = b[i * DIM + k] / s; }
  const di = new Map(w.map((x, i) => [x.toLowerCase(), i])); return C[l] = { l, w, tav, di, sim(a, b) { let s = 0; for (let k = 0; k < DIM; k++) s += V[a * DIM + k] * V[b * DIM + k]; return s; } };
}
// due parole con la stessa radice (non valgono come indizio)
export function parenti(a, b, zh) { a = a.toLowerCase(); b = b.toLowerCase(); if (zh) return [...a].some(c => b.includes(c)); if (a === b || a.length > 3 && b.includes(a) || b.length > 3 && a.includes(b)) return true; const n = Math.max(4, Math.min(a.length, b.length) - 2); return a.slice(0, n) === b.slice(0, n); }
