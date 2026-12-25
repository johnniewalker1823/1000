// Storie, casi e testi che finiscono: quali sono già stati visti, e pacchetti nuovi creati con l'AI (restano sul telefono).
import { store } from './store.js';
import { ai } from './ai.js';
export const scorta = {
  viste: id => store.get('viste:' + id, []), segna(id, k) { const v = this.viste(id); if (!v.includes(k)) store.set('viste:' + id, [...v, k]); },
  pacchetti: id => store.get('pacchi:' + id, []), aggiungi(id, L) { const v = this.pacchetti(id), c = L.map((x, i) => ({ ...x, id: `ai${Date.now().toString(36)}${i}` })); store.set('pacchi:' + id, [...v, ...c]); return c.length; },
  // sceglie prima ciò che non si è ancora visto; base = quelli già nel gioco, ognuno con un id
  scegli(r, id, base) { const T = [...base, ...this.pacchetti(id)], v = this.viste(id), n = T.filter(x => !v.includes(x.id)), x = r.pick(n.length ? n : T); this.segna(id, x.id); return x; },
  trova(id, base, k) { return [...base, ...this.pacchetti(id)].find(x => x.id === k) || base[0]; },
  conto(id, n) { const p = this.pacchetti(id), v = this.viste(id), t = n + p.length, vi = Math.min(t, v.length); return { t, nuove: t - vi, ai: p.length }; },
};
// riquadro per la schermata del gioco. c = meta.scorta: { n, uno, tanti } oppure { sempre }
export function riquadro(g) {
  const c = g.scorta; if (!c) return ''; if (c.sempre) return `<p class="scorta">Sempre diverso: ${c.sempre}.</p>`; const q = scorta.conto(g.id, c.n), F = c.f !== 0;
  return `<div class="scorta"><p><b>${q.nuove ? `${c.tanti[0].toUpperCase() + c.tanti.slice(1)} mai ${c.mai || 'vist' + (F ? 'e' : 'i')}: ${q.nuove} su ${q.t}` : `${F ? 'Le' : 'Li'} hai ${c.mai || 'vist' + (F ? 'e' : 'i')} ${F ? 'tutte' : 'tutti'} e ${q.t}`.replace(/tutt([ei]) e (\d+)/, 'tutt$1, $2 su $2')}</b></p>${q.nuove && q.nuove < q.t * .2 ? `<p>Quelle nuove stanno finendo.</p>`.replace('Quelle nuove', F ? 'Quelle nuove' : 'Quelli nuovi') : ''}${q.nuove ? '' : `<p>Puoi rigiocare${F ? 'le' : 'li'}${c.ai ? ', oppure creare un pacchetto nuovo con l’AI' : ''}.</p>`}${c.ai ? ai.chiave ? `<button class="chip" id="scnuove">Crea ${c.ai} ${c.tanti} con l’AI</button>` : '<p>Per crearne altre con l’AI serve una chiave nelle Opzioni dell’app.</p>'.replace('altre', F ? 'altre' : 'altri') : ''}<p id="scmsg"></p></div>`;
}
export async function crea(g) { const m = (await import(`../games/${g.id}/game.js`)).default, L = await m.genera(ai); if (!L?.length) throw new Error('L’AI non ha dato niente di utilizzabile. Riprova.'); return scorta.aggiungi(g.id, L); }
