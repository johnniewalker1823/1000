// Le lettere da ricomporre: quali righe si spostano, su quali fogli stanno, che cosa succede a seconda di dove finiscono.
// Niente disegno qui: la prova tests percorre tutte le disposizioni con node.
export const LETTERE = {
  p_elda: { tipo: 'ordine', fogli: [{ chi: 'elda', es: 'triste', data: '9.1.1985', r: 'x1 a b c x2' }] },
  p_bruno: { tipo: 'ordine', fogli: [{ chi: 'bruno', es: 'duro', data: '10.1.1985', r: 'x1 f l e x2' }] },
  p_renzo: { tipo: 'ordine', fogli: [{ chi: 'renzo', es: 'imbarazzo', data: '13.1.1985', r: 'x1 a c b x2' }] },
  p_parto: { tipo: 'scambio', fogli: [{ chi: 'lidia', es: 'triste', data: '15.1.1985', r: 'x1 l1 x2 l2' }, { chi: 'mirko', es: 'imbarazzo', data: '15.1.1985', r: 'x3 m1 x4 m2' }], gr: { l1: 1, m1: 1, l2: 2, m2: 2 } },
  p_scuola: { tipo: 'scambio', fogli: [{ chi: 'aurelio', es: 'pensa', data: '16.1.1985', r: 'x1 a1 x2 a2' }, { chi: 'dora', es: 'triste', data: '16.1.1985', r: 'x3 d1 x4 d2' }], gr: { a1: 1, d1: 1, a2: 2, d2: 2 } },
  p_ghiaccio: { tipo: 'scambio', fogli: [{ chi: 'carla', es: 'triste', data: '17.1.1985', r: 'x1 t x2' }, { chi: 'teo', es: 'sorride', data: '17.1.1985', r: 'x3 c x4' }, { chi: 'ettore39', es: 'calmo', data: '17.1.1985', r: 'x5 e x6' }], di: { t: 'teo', c: 'carla' } },
  p_scala: { tipo: 'ordine', fogli: [{ chi: 'bruno', es: 'piange', data: '17.1.1985', r: 'x1 s c p i x2' }] },
};
// n: scena letta dal motore; ogni riga della lettera è una frase con il suo nome (/a:). Se due frasi hanno lo stesso nome vale la prima ammessa dai segni.
export function disponi(n, f, vale) {
  const D = LETTERE[n.id], riga = {}, di = {}, gr = {}, slot = []; n.L.forEach((x, j) => { if (x.k === 't' && x.es && !(x.es in riga) && vale(x.c, f)) riga[x.es] = j; });
  const fogli = D.fogli.map(g => ({ ...g, righe: g.r.split(' ').filter(k => k in riga).map(k => { const fis = k[0] === 'x'; if (!fis) { slot.push(k); di[k] = D.di?.[k] || g.chi; gr[k] = D.gr?.[k] || 1; } return { id: k, j: riga[k], fis }; }) }));
  return { tipo: D.tipo, fogli, riga, di, gr, slot };
}
// po[posto] = riga; restituisce quale degli esiti (nell'ordine in cui sono scritti nella storia)
const E = {
  // braciere, sonno, finestra
  p_elda: P => P.a > P.b ? 1 : P.c > P.b ? 0 : 2,
  // firma, lista, l'avviso di Elda (solo se sta bene)
  p_bruno: P => P.f < P.l ? 0 : P.e != null && P.e < P.l ? 2 : 1,
  // grappa, salita, catene
  p_renzo: P => P.c < P.b ? 0 : P.a < P.c ? 1 : 2,
  p_parto: (P, po) => [[0, 1], [3, 2]][+(po[0] === 'm1')][+(po[1] === 'm2')],
  p_scuola: (P, po) => [[0, 1], [3, 2]][+(po[0] === 'd1')][+(po[1] === 'd2')],
  // il ghiaccio rotto: a Teo, a Nina, a Ettore
  p_ghiaccio: P => [1, 0, 2][P.c],
  // grido, pipa, scala, corsa
  p_scala: (P, po, f) => !f.elda || P.i < P.s || (P.c > P.s && P.c < P.i) ? 1 : !f.scala || P.i < P.p ? 0 : 2,
};
export const esito = (id, po, f) => { const P = {}; po.forEach((k, i) => { P[k] = i; }); return E[id](P, po, f); };
