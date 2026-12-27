// Tre strade da capo a fondo, un traguardo per volta: [fatto?, chi, luogo, mossa, voci da scegliere]. Servono alle prove e al gioco che si gioca da solo.
// «cena» fa tutto e tutte le gentilezze; «rate» il necessario più due gentilezze; «chiuso» solo il necessario. Da qualunque punto tutte arrivano in fondo.
import { Treepoche, CODA } from './racconto.js';
const copia = s => new Treepoche(s.G, structuredClone(s.s)), K = k => typeof k === 'string' ? s => s.h(k) : k, V = (b, n = 1) => s => s.volte(b) >= n;
const p = (k, chi, dove, mossa, ...voci) => [K(k), chi, dove + CODA[chi], mossa, voci], o = (...F) => s => F.some(f => K(f)(s)), atto = n => s => s.s.atto >= n, c = x => s => !!s.chiHa(x);
const B = 'bice', T = 'tommaso', N = 'nives';
const primo = [
  p('rad_m', B, 'torre', ['parla', 'radm']), p('rad_o', T, 'torre', ['parla', 'rado']), p('rad_f', N, 'torre', ['parla', 'radf']),
];
const legge = [p(o('legge', atto(3)), N, 'sala', ['parla', 'eufemia'], 'eufemia.legge'), p(o('senza_padrone', atto(3)), N, 'sala', ['parla', 'sforza'], 'sforza.torre'), p(o('modulo_sai', atto(3)), N, 'sala', ['parla', 'sforza'], 'sforza.modulo')];
const lettera = [p(o('mascherina_vista', 'nome'), T, 'cortile', ['parla', 'bimba'], 'bimba.lettere'), p(o('storia_chiesta', 'nome'), T, 'cortile', ['parla', 'bimba'], 'bimba.mascherina'), p(o('storia', 'nome'), T, 'fuoco', ['parla', 'eufemia'], 'chiama.storia'), p(o('storia_detta', 'nome'), T, 'cortile', ['parla', 'bimba'], 'bimba.storia'), p('nome', B, 'biblioteca', ['con', 'anselmo', 'mascherina'])];
const coniglio = [
  p(o(V('baldo.corda'), 'nonno'), B, 'mura', ['parla', 'baldo'], 'baldo.corda'), p(o('cassa_ok', 'nonno'), N, 'cripta', ['parla', 'leone'], 'leone.cassa'), p(o(V('cassa.smonta'), 'nonno'), N, 'cripta', ['con', 'cassa', 'cacciavite']),
  p(o(V('unisci.gancio'), 'nonno'), N, '', ['unisci', 'corda', 'calamita']), p(o(V('pozzo_f.pesca'), 'nonno'), N, 'cortile', ['con', 'pozzo', 'gancio']), p('nonno', T, 'cortile', ['con', 'bimba', 'coniglio'])];
const liuto = [p(o('liuto_sai', 'liuto'), T, 'cripta', ['guarda', 'liuto']), p(o(V('leone.custodia'), 'liuto'), N, 'cripta', ['parla', 'leone'], 'leone.custodia'), p('liuto', B, 'cortile', ['con', 'folco', 'custodia'], 'sacco.asciutto')];
const pace = [p(o('buca_sai', V('buche.guanti')), T, 'sala', ['guarda', 'vetrina']), p(V('buche.guanti'), B, 'mura', ['con', 'buche', 'guanti']), p('berretto_reso', B, 'mura', ['con', 'baldo', 'berretto'], 'scuse.vero'), p('pace', B, 'mura', ['parla', 'baldo'], 'scuse.vero')];
const torta = [
  p(o('pepe_ok', 'pepe'), T, 'cucina', ['parla', 'oriana'], 'oriana.pepe'), p(o(V('bustine.prendi'), 'pepe'), T, 'cucina', ['usa', 'bustine']), p('pepe', B, 'cucina', ['con', 'oretta', 'pepe']), p(o(V('portaombrelli.prendi'), 'gabbia'), N, 'sala', ['usa', 'portaombrelli']), p('gabbia', B, 'cortile', ['con', 'aiuola', 'gabbia']),
  p(o(c('semi'), c('cotogna'), 'albero'), B, 'cucina', ['parla', 'oretta'], 'oretta.altra'), p(o(c('semi'), 'albero'), B, '', ['unisci', 'spada', 'cotogna']), p('albero', B, 'cortile', ['con', 'aiuola', 'semi']), p(o(V('cotogno.cogli'), 'torta_data'), N, 'cortile', ['usa', 'albero']), p('torta_data', N, 'cucina', ['con', 'dalia', 'cotogne'])];
const candela = [p(o('candela_ok', 'gent_m'), B, 'biblioteca', ['parla', 'anselmo'], 'anselmo.candela'), p(o(V('candela.ok'), 'gent_m'), B, 'biblioteca', ['usa', 'candele']), p('gent_m', B, 'torre', ['con', 'radm', 'candela'])];
const rivista = [p(o(V('walter.rivista'), 'gent_o'), T, 'camera', ['parla', 'walter'], 'walter.rivista'), p('gent_o', T, 'torre', ['con', 'rado', 'rivista'])];
const fetta = [p('gent_f', N, 'torre', ['con', 'radf', 'torta'])];
const firma = [p(o(V('anselmo.modulo'), 'firmato'), B, 'biblioteca', ['con', 'anselmo', 'modulo']), p('firmato', B, 'torre', ['con', 'radm', 'atto'], 'firma1.giusta', 'firma2.giusta', 'firma3.giusta')];
const fuochi = [
  p(o('cantina_luce', 'varco'), B, 'cripta', ['con', 'buio', 'lume']), p(o(V('mazza.prendi'), 'varco'), B, 'cripta', ['usa', 'mazza']), p('varco', B, 'cucina', ['con', 'muro', 'mazza']), p('forno', T, 'cucina', ['parla', 'oriana'], 'oriana.forno2'),
  p(o(V('dalia.fiamma'), 'fiamma'), N, 'cucina', ['parla', 'dalia'], 'dalia.fiamma'), p(o('firma_leone', 'fiamma'), N, 'cripta', ['con', 'leone', 'permesso']), p(o('firma_sforza', 'fiamma'), N, 'sala', ['con', 'sforza', 'permesso']), p('fiamma', N, 'cucina', ['con', 'fornello', 'permesso'])];
const conti = [
  p('conto_aperto', B, 'camera', ['con', 'adelasia', 'attofirmato']), p(o(V('catalogo.prendi'), V('libro.cambio')), T, 'sala', ['usa', 'cataloghi']), p(V('libro.cambio'), T, 'biblioteca', ['con', 'libro', 'catalogo']), p(o(V('scatole.prendi'), 'pari'), T, 'cripta', ['usa', 'scatole']), p('pari', T, 'camera', ['con', 'walter', 'libro']),
  p('custodisce', T, 'cortile', ['con', 'bimba', 'libro']), p(V('ersilia.quaderni'), N, 'camera', ['parla', 'ersilia'], 'ersilia.quaderni'), p('conto_fatto', N, 'sala', ['con', 'sforza', 'quaderno'])];
const fine = [p(atto(5), N, 'sala', ['parla', 'sforza'], 'sforza.comincia'), p('obi1', N, 'sala', ['con', 'radf', 'conto']), p(V('adelasia.invito'), B, 'camera', ['parla', 'adelasia'], 'adelasia.invito'), p('obi2', N, 'sala', ['con', 'radf', 'invito']), p(V('carla.sollecito'), T, 'biblioteca', ['parla', 'carla'], 'carla.sollecito'), p('obi3', N, 'sala', ['con', 'radf', 'sollecito'])];
export const STRADE = {
  chiuso: [...primo, ...legge, ...lettera, ...coniglio, ...liuto, ...firma, ...fuochi, ...conti, ...fine],
  rate: [...primo, ...candela, ...rivista, ...lettera, ...legge, ...pace, ...firma, ...fuochi, ...coniglio, ...conti, ...fine],
  cena: [...primo, ...candela, ...rivista, ...legge, ...pace, ...torta, ...fetta, ...liuto, ...coniglio, ...lettera, ...firma, ...fuochi, ...conti, ...fine],
};
// nel terzo atto il camino non manda niente, e nel quinto Nives non può uscire: si pensa solo a quello
export const prossima = (s, f = 'cena') => ({ 3: fuochi, 5: fine }[s.s.atto] || STRADE[f]).find(x => !x[0](s));
export function voce(s, f = 'cena') {
  const L = s.voci(), M = s.s.menu, su = b => L.some(x => x.b === b) && b; if (M === 'finale') return f !== 'chiuso' && su('fin.rate') || 'fin.chiuso';
  if (M === 'passa') { const g = s.s.meta; return g && su('passa.' + g) || 'passa.no'; } for (const b of prossima(s, f)?.[4] || []) if (su(b)) return b; for (const b of ['scuse.vero']) if (su(b)) return b; return L.at(-1)?.b;
}
// la strada verso un luogo, uscita per uscita: si restituisce la prima uscita da prendere
function strada(s, a) { const Q = [[s.s.scena]], V = new Set(Q[0]); while (Q.length) { const w = Q.shift(), t = copia(s); t.s.scena = w.at(-1); for (const [id, v] of Object.entries(t.uscite())) if (!V.has(v)) { V.add(v); const z = [...w, v]; if (v === a) return Object.entries(s.uscite()).find(([, y]) => y === z[1])[0]; Q.push(z); } } return null; }
const FUOCO = s => s.s.atto >= 4 ? 'cucina' : s.s.atto === 3 ? null : 'sala';
const va = (s, dove) => { const w = strada(s, dove); return w ? ['vai', w] : null; };
export function guidata(s, f = 'cena') {
  if (s.s.menu) return ['voce', voce(s, f)]; delete s.s.meta; const g = prossima(s, f); if (!g) return null; const [, chi, luogo, m] = g;
  // le cose che servono e stanno nelle tasche di un altro passano dal camino
  const serve = m[0] === 'con' ? [m[2]] : m[0] === 'unisci' ? [m[1], m[2]] : [], C = { chiave: 1 }; const L = [...serve]; if (m[0] === 'con' && m[1] === 'walter') L.push('bollette'); if (/^torre_[of]/.test(luogo) && !s.h(luogo) && s.dove(chi) !== luogo) L.push('chiave');
  for (const x of L) { const da = s.chiHa(x); if (!da) { if (C[x]) continue; return null; } if (da !== chi) { if (s.eroe !== da) return ['cambia', da]; const q = FUOCO(s); if (!q) return null; if (s.s.scena !== q + CODA[da]) return va(s, q + CODA[da]); s.s.meta = chi; return ['con', 'eufemia', x]; } }
  if (s.eroe !== chi) return ['cambia', chi]; if (m[0] === 'unisci') return m; const dove = luogo.replace('fuoco', FUOCO(s) || 'sala'); if (dove !== s.s.scena) return va(s, dove); const y = s.punti().find(x => x.id === m[1]) || s.punti().find(x => x.p === m[1]); return y ? [m[0], y.id, ...m.slice(2)] : null;
}
