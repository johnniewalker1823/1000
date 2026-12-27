// Una guida che gioca bene, solo con ciò che ha visto: serve alle prove e al gioco automatico. guida(notte) → la prossima mossa.
import { COSE, ORDINE, REGOLA, GIRO_R, OSPITI, PERSONE } from './logica.js';
const VEDI = { mei: ['parcheggio', 'camion'], dario: ['lavanderia', 'stendino'], agnese: ['strada', 'paletti'] };
export function guida(N, meta = 'libera') {
  const s = N.s; if (s.coda.length) return ['av']; const M = s.menu, X = N.mieDellaCasa[0], P = X && COSE[X].p;
  if (M) {
    if (M.k === 'codice') { const c = '1974'; for (let i = 0; i < 4; i++) if (M.c[i] !== +c[i]) return ['cod', i + '+']; return ['cod', 'apri']; }
    const V = N.voci().map(x => x.v), v = x => ['voce', x]; if (M.k === 'provaN') return v('cartolina'); if (M.k === 'regola') return v('0'); if (M.k === 'scelta') return v('a'); if (M.k === 'prova') return v(COSE[M.c].p === M.p && N.sa(COSE[M.c].prova) ? COSE[M.c].prova : 'niente'); if (M.k === 'lascia') return v('riprendi'); if (M.k === 'famiglia') return v(meta === 'cambio' && V.includes('nove') ? 'nove' : 'via');
    if (M.k === 'conto') return v(meta === 'ricordano' && V.includes('chiama') ? 'chiama' : 'paga'); if (M.k === 'chiavi') return v(meta === 'banco' ? 'si' : 'no'); if (M.k === 'aspetta') return v(N.att && V.includes(N.att) ? N.att : '10');
    if (M.k === 'parla') { if (M.p === 'amedeo') { if (meta === 'banco' && V.includes('am_chiavi')) return v('am_chiavi'); if (conto_(N, meta) && V.includes('am_conto')) return v('am_conto'); if (N.ultima && meta === 'libera' && s.t >= 390 && V.includes('am_nove')) return v('am_nove'); if (!s.letti.am_documento && V.includes('am_documento')) return v('am_documento'); return v('ciao'); }
      if (P === M.p && s.cose[X] === 'mano' && N.sa(COSE[X].prova) && V.includes('dai:' + X)) return v('dai:' + X); if (!N.sa('cartolina') && V.includes('mei_favore')) return v('mei_favore'); for (const k of [M.p + '_lei', M.p + '_prova']) if (V.includes(k)) return v(k); return v('ciao'); }
    return v(V[0]);
  }
  if (s.sel) { const A = N.azioni().map(x => x[0]), k = A.find(x => x === N.vuole || x === 'prendi_offerta' && meta !== 'niente'); return k ? ['az', k] : ['via']; }
  const vai = l => { if (s.l === l) return null; const r = N.strada(l)[0]; return N.chiuso(r) ? aspetta('10') : ['vai', r]; }, aspetta = m => { N.att = m; return ['asp']; }, usa = (l, c, az) => vai(l) || (N.vuole = az, ['c', c]), dorme = () => usa('stanza9', 'letto', 'dormi');
  const cerca = p => { const qui = N.dove(p); if (s.l === qui) return ['p', p]; const c = N.strada(qui); const l = N.dove(p, Math.min(419, s.t + (c?.length || 0) * 5)); return vai(l) || aspetta('10'); };
  // l'offerta di stanotte
  if (s.offerta && meta !== 'niente' && N.dove('amedeo') === 'reception' && s.l === 'reception') return ['c', 'banco'];
  if (meta === 'niente' || meta === 'solo' && N.rese() >= 1 && s.offerta && false) return dorme();
  if (meta === 'banco' && s.l === 'reception' && N.dove('amedeo') === 'reception' && (N.peso >= 5 || s.giro >= 9 || N.ultima)) return ['p', 'amedeo']; if (meta === 'banco') return dorme();
  // il passe-partout, e le porte chiuse
  const banco = N.dove('amedeo') === 'reception', serve = !N.sa('cartolina') || (meta === 'solo' || meta === 'ricordano') && !s.n.registro;
  if (!N.ultima && X && P) { const p = P; if (s.cose[X] === 'stanza') { const c = { scialle: 'sedia', ombrello: 'sedia', torcia: 'comodino', sveglia: 'comodino', radiolina: 'scrivania', penna: 'scrivania' }[X]; if (!(N.sa(COSE[X].prova) && s.t > 400)) return usa('stanza9', c, 'su_' + X); }
    if (X === 'torcia' && s.cose.torcia === 'mano' && !N.sa('cartolina') || meta !== 'libera' && s.n.passe && serve) { const q = soffitta(); if (q) return q; }
    if (!N.sa(COSE[X].prova)) { const w = VEDI[p]; if (w && !s.letti[`g.${w[0]}.${w[1]}`]) return usa(w[0], w[1]); if (s.t < 405) return cerca(p); } else if (s.t < 405 && s.cose[X] === 'mano' && (s.n['no_' + p] || 0) < 2) return cerca(p); if (s.l === 'stanza9') return usa('stanza9', 'letto', 'dormi'); return s.t > 395 ? aspetta('30') : dorme(); }
  function soffitta() { if (s.n.passe) { if (!N.sa('cartolina')) return N.luce() ? usa('soffitta', 'valigia', 'apri_valigia') : null; if (!N.sa('muro')) return usa('s8', 'muro'); return null; } if (s.t > 295) return null; if (s.l !== 'reception') return vai('reception'); return banco ? aspetta('10') : usa('reception', 'bacheca', 'passe'); }
  if (conto_(N, meta)) { if (s.l !== 'reception') return vai('reception'); if (s.t < 360) return aspetta('30'); return ['p', 'amedeo']; }
  if (meta === 'solo' || meta === 'ricordano') { if (N.libero() && N.sa('cartolina') && N.rese() >= (meta === 'solo' ? 0 : 3) && s.t < 295) { if (s.l === 'ufficio') { return s.n.aperta ? usa('ufficio', 'cassetta', 'registro') : usa('ufficio', 'cassetta', 'codice'); } if (s.l !== 'reception') return vai('reception'); if (banco) return aspetta('10'); if (!s.n.passe) return usa('reception', 'bacheca', 'passe'); return vai('ufficio'); } return dorme(); }
  if (meta === 'cambio') { if (N.libero() && s.giro >= 6 && s.ipo.padrone?.[0] === 'si') { if (s.l !== 'reception') return vai('reception'); return aspetta('30'); } return dorme(); }
  if (N.ultima) { if (!N.sa('cartolina')) { if (!N.luce()) { const q = cerca('mei'); if (q[0] === 'p') { N.presta = 1; } return s.n.prestito ? soffitta() : q; } const q = soffitta(); if (q) return q; return dorme(); } if (s.l !== 'reception') return vai('reception'); if (s.t < 390) return aspetta('30'); return ['p', 'amedeo']; }
  if (s.giro > 1 && !N.sa('cartolina') && N.ricorda('mei') && s.t < 295) { if (!s.n.prestito) return cerca('mei'); const q = soffitta(); if (q) return q; }
  return dorme();
}
function conto_(N, meta) { return (meta === 'solo' || meta === 'ricordano') && N.s.n.registro && N.libero(); }
