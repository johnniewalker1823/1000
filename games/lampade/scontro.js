// Gli scontri di «Novanta lampade»: solo le regole, senza disegno, così si provano a migliaia con node.
// Chi sta di fronte ha coraggio, non vita: a zero se ne va. La voce lo toglie senza ferire; un colpo lo toglie in fretta, ma fa sangue e fa arrabbiare gli altri.
export const NOSTRI = { ilda: { fi: 6, colpo: 2, voce: 2 }, teo: { fi: 4, colpo: 2, voce: 1 }, vasco: { fi: 7, colpo: 4, voce: 1 }, nives: { fi: 3, colpo: 1, voce: 3 } };
// giro: che cosa fa ogni turno, a ripetizione. Numero = colpo con quella forza, g = grido che ridà coraggio agli altri, l = alza la lanterna: al turno dopo tutti colpiscono più forte
export const SCONTRI = {
  Spozzo: { noi: ['ilda', 'teo'], loro: [['ruben', 5, [2, 'g', 2]], ['pastore', 4, [1, 2, 'l']], ['fornaia', 3, ['l', 1, 1]]], turni: 6 },
  Schiusa: { noi: ['ilda', 'vasco', 'teo'], loro: [['ruben', 6, [2, 'g', 3]], ['pastore', 4, [2, 2, 'l']], ['fornaia', 4, ['l', 2, 1]], ['ragazzo', 3, [1, 2, 2]]], turni: 6 },
  Sporta: { noi: ['ilda', 'teo', 'nives'], loro: [['vasco', 12, [3, 'g', 3]], ['rina', 7, ['l', 3, 2]], ['elmo', 7, [2, 3, 'g']]], turni: 6 },
  Spiazza: { noi: ['ilda', 'vasco', 'teo'], loro: [['ruben', 7, [3, 'g', 3]], ['pastore', 5, [2, 2, 'l']], ['fornaia', 4, ['l', 2, 2]], ['ragazzo', 4, [2, 1, 2]]], turni: 6 }
};
export const vivi = L => L.filter(x => x.v > 0);
export function apri(id) {
  const S = SCONTRI[id], b = { id, turno: 1, turni: S.turni, ira: 0, luce: 0, sangue: 0, fase: 'noi', A: S.noi.map(k => ({ k, v: NOSTRI[k].fi, max: NOSTRI[k].fi, fatto: 0, para: 0 })), N: S.loro.map(([k, c]) => ({ k, v: c, max: c, ferito: 0, buio: 0, riac: 0 })) }; piani(b); return b;
}
// ognuno mostra prima quello che farà
export function piani(b) { const G = SCONTRI[b.id].loro, q = b.A.map((a, i) => a.v > 0 ? i : -1).filter(i => i >= 0); b.N.forEach((n, i) => { const m = G[i][2][(b.turno - 1) % G[i][2].length]; n.p = typeof m === 'number' ? { t: 'colpo', n: m, su: q[(b.turno + i) % q.length] } : { t: m === 'g' ? 'grido' : 'lume' }; }); }
export const forza = (b, n) => n.p.n + Math.min(2, b.ira) + (b.luce ? 1 : 0);
export const puo = (b, i, az, j) => { const a = b.A[i], n = b.N[j]; if (b.fase !== 'noi' || !a || a.v <= 0 || a.fatto) return false; if (az === 'para') return true; return !!n && n.v > 0 && (az !== 'buio' || (!n.buio && !n.riac)) && (az !== 'voce' || !n.ferito); };
export const effetto = (b, i, az, j) => { const s = NOSTRI[b.A[i].k], n = b.N[j]; return az === 'colpo' ? s.colpo : az === 'voce' ? s.voce + (n?.buio ? 1 : 0) : 0; };
export function agisci(b, i, az, j) {
  if (!puo(b, i, az, j)) return null; const a = b.A[i], n = b.N[j], e = effetto(b, i, az, j); a.fatto = 1;
  if (az === 'para') a.para = 1; else if (az === 'buio') n.buio = 1; else { n.v = Math.max(0, n.v - e); if (az === 'colpo') { if (!n.ferito) b.ira++; n.ferito = 1; b.sangue++; } }
  if (!vivi(b.N).length) { b.fase = 'fine'; b.esito = b.sangue ? 1 : 0; } else if (vivi(b.A).every(x => x.fatto)) { b.fase = 'loro'; b.i = 0; }
  return { e };
}
// una mossa alla volta di chi sta di fronte; null quando hanno finito e il turno è cambiato
export function risposta(b) {
  if (b.fase !== 'loro') return null; while (b.i < b.N.length && b.N[b.i].v <= 0) b.i++;
  if (b.i >= b.N.length) {
    b.luce = b.luce2 || 0; b.luce2 = 0; for (const n of b.N) { n.riac = n.buio; n.buio = 0; } for (const a of b.A) { a.fatto = 0; a.para = 0; }
    b.turno++; if (b.turno > b.turni) { b.fase = 'fine'; b.esito = 2; } else { b.fase = 'noi'; piani(b); } return null;
  }
  const i = b.i++, n = b.N[i], p = n.p; if (n.buio) return { i, t: 'buio' };
  if (p.t === 'grido') { const C = b.N.map((x, j) => j !== i && x.v > 0 && x.v < x.max ? j : -1).filter(j => j >= 0); C.forEach(j => b.N[j].v++); return { i, t: 'grido', C }; }
  if (p.t === 'lume') { b.luce2 = 1; return { i, t: 'lume' }; }
  let s = b.A.findIndex(a => a.para && a.v > 0), f = forza(b, n); if (s >= 0) f = Math.max(0, f - 1); else { s = p.su; if (!(b.A[s]?.v > 0)) s = b.A.findIndex(a => a.v > 0); }
  b.A[s].v = Math.max(0, b.A[s].v - f); if (!vivi(b.A).length) { b.fase = 'fine'; b.esito = 2; } return { i, t: 'colpo', su: s, f };
}
