// Le regole del rebus, senza disegno: divisioni, diagramma, controlli. Una chiave è [lettere prima, parola, lettere dopo, relazione?]
export const nudo = s => String(s).normalize('NFD').toLowerCase().replace(/[^a-z]/g, '');
export const parole = f => f.split(/[\s’']+/).filter(Boolean).map(nudo);
export const pezzi = r => r.k.flatMap((k, i) => [[k[0], 'g'], [k[1], k[3] ? 'v' : 'c'], [k[2], 'g']].filter(x => x[0]).map(([t, g]) => ({ t: nudo(t), g, i })));
export const prima = r => r.k.map(k => k.slice(0, 3).filter(Boolean).join(' ')).join(', ');
export const stringa = r => pezzi(r).map(p => p.t).join('');
// dentro una chiave i numeri sono staccati, fra una chiave e l'altra c'è la virgola
export const diagramma = r => `${r.k.map(k => k.slice(0, 3).filter(Boolean).map(x => nudo(x).length).join(' ')).join(', ')} = ${parole(r.f).map(w => w.length).join(' ')}`;
// posizioni dove finisce una parola (senza l'ultima)
const tagli = L => { let n = 0; return L.slice(0, -1).map(w => n += w.length); };
export function esamina(r) {
  const e = [], P = parole(r.f), T = pezzi(r), a = stringa(r), b = P.join(''); if (!r.k.length) return ['vuoto']; if (a !== b) e.push(`le lettere non tornano: ${a} / ${b}`);
  let g = 0, n = 0, tot = 0; for (const p of T) { if (p.g === 'g') { g += p.t.length; tot += p.t.length; if (g > 3) e.push('più di tre lettere vicine'); } else { g = 0; n++; if (P.includes(p.t)) e.push(`«${p.t}» resta uguale nella frase`); } }
  if (tot > b.length * .56) e.push('troppe lettere esposte'); if (!n) e.push('nessuna cosa da nominare');
  const A = new Set(tagli(T.map(p => p.t))), B = tagli(P), spostati = B.filter(x => !A.has(x)).length; if (B.length && spostati < Math.ceil(B.length / 2)) e.push('i tagli non si spostano'); if (!B.length) e.push('la frase è una parola sola');
  return e;
}
