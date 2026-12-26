// Regole della frase a due sensi, senza disegno: lettere, diagramma, controlli.
export const nuda = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// la frase in pezzi: [{ w: 'dell', ap: true }, …]; l'apostrofo resta scritto e non si conta
export const pezzi = s => [...s.matchAll(/([\p{L}]+)(’?)/gu)].map(m => ({ w: m[1], n: nuda(m[1]), ap: !!m[2] }));
export const lettere = s => pezzi(s).map(p => p.n).join('');
export const diagramma = s => '(' + pezzi(s).map((p, i, L) => p.n.length + (p.ap ? '’' : i < L.length - 1 ? ' ' : '')).join('') + ')';
const VUOTE = new Set('il lo la i gli le l un una uno d di a da in con su per tra fra e o al allo alla ai agli alle all dal dalla dalle dai dell del della delle dei degli nel nella nello nell nelle sul sulla sulle che non si ne se più tutto tutti tutta fuor senza'.split(' '));
// radice alla buona: serve a scoprire quando la stessa parola sta nel quadro e nella soluzione
const rad = w => { w = nuda(w); return w.length > 6 ? w.slice(0, 5) : w.length > 4 ? w.slice(0, 4) : w.replace(/[aeiou]$/, ''); };
const parole = s => (s.match(/[\p{L}]+/gu) || []).filter(w => !VUOTE.has(nuda(w)) && w.length > 2);
export function esamina(f) {
  const M = [], S = pezzi(f.s), ch = f.w.filter(w => w.length === 3), R = new Set(S.filter(p => !VUOTE.has(p.n) && p.n.length > 2).map(p => rad(p.n)));
  if (S.length < 2) M.push('una parola sola'); if (!f.a || !f.b || !f.e) M.push('manca un testo'); if (!ch.length) M.push('nessuna parola con due sensi');
  for (const w of f.w) { if (!S.some(p => p.n === nuda(w[0]))) M.push(`«${w[0]}» non è nella frase`); if (w.length < 2 || w.length > 3 || w.some(x => !x)) M.push(`«${w[0]}»: sensi scritti male`); for (const x of w.slice(1)) for (const q of parole(x)) if (rad(q) === rad(w[0]) && nuda(w[0]).length > 2) M.push(`il senso di «${w[0]}» dice la parola stessa`); if (w.length === 3 && nuda(w[1]) === nuda(w[2])) M.push(`«${w[0]}»: sensi uguali`); }
  for (const q of parole(f.e)) if (R.has(rad(q))) M.push(`«${q}» ha la stessa radice della soluzione`);
  for (const [k, t] of [['senso comune', f.a], ['quadro', f.b]]) for (const q of parole(t)) if (R.has(rad(q))) M.push(`${k}: «${q}» svela la soluzione`);
  return M;
}
