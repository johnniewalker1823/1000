// Il conto, senza schermo: si prova con node a migliaia. Non conta avere scelto come nella storia: conta che cosa si è visto, chiesto, pesato.
export const TEMPI = { giusto: { segni: 5, chiede: 2 }, calma: { segni: 6, chiede: 3 }, poco: { segni: 4, chiede: 1 } };
export const PESI = { visto: 40, chiesto: 20, peso: 15, scelta: 25 };
const alti = (v, n) => v.filter(x => x > 0).sort((a, b) => b - a).slice(0, n).reduce((a, b) => a + b, 0), cl = (x, a, b) => Math.max(a, Math.min(b, x));
// frase = [documento, riga]; i documenti degli approfondimenti stanno dopo quelli del caso: 100 + indice della domanda
export const doc = (c, i) => i >= 100 ? c.A[i - 100][2] : c.D[i];
export const frase = (c, k) => { const [d, j] = k.split('.').map(Number); return doc(c, d).f[j]; };
export function valuta(c, s, tempo) {
  const T = TEMPI[tempo] || TEMPI.giusto, viste = [...c.D.flatMap(d => d.f), ...s.chiesti.flatMap(q => c.A[q][2].f)], segni = s.segni.map(k => frase(c, k)), due = segni.filter(f => f[1] === 2).length;
  // a metà strada si prende meno della metà: mezze letture non bastano
  const visto = cl(segni.reduce((a, f) => a + f[1], 0) / alti(viste.map(f => f[1]), T.segni), 0, 1) ** 1.4, chiesto = (s.chiesti.reduce((a, q) => a + c.A[q][1], 0) / alti(c.A.map(a => a[1]), T.chiede)) ** 1.4;
  const lon = Math.min(...c.P[1].map(p => Math.abs(p - s.quanto))), peso = lon === 0 ? 1 : lon === 1 ? .4 : 0, base = [0, .3, .7, 1][c.O[s.scelta][1]], scelta = base * (due >= 2 ? 1 : .5);
  const p = { visto: Math.round(visto * PESI.visto), chiesto: Math.round(chiesto * PESI.chiesto), peso: Math.round(peso * PESI.peso), scelta: Math.round(scelta * PESI.scelta) }, tot = p.visto + p.chiesto + p.peso + p.scelta;
  return { ...p, tot, due, senza: base > 0 && due < 2, lon, stelle: tot >= 80 ? 3 : tot >= 64 ? 2 : tot >= 46 ? 1 : 0 };
}
