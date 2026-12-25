// Storie, casi e testi che finiscono: quali sono già stati visti, e pacchetti nuovi creati con l'AI (restano sul telefono).
import { store } from './store.js';
import { ai } from './ai.js';
export const scorta = {
  viste: id => store.get('viste:' + id, []), segna(id, k) { const v = this.viste(id); if (!v.includes(k)) store.set('viste:' + id, [...v, k]); },
  pacchetti: id => store.get('pacchi:' + id, []), aggiungi(id, L) { const v = this.pacchetti(id), k = 'ai' + Date.now().toString(36), c = L.map((x, i) => Array.isArray(x) || typeof x !== 'object' ? { id: k + i, v: x } : { ...x, id: k + i }); store.set('pacchi:' + id, [...v, ...c]); this.banche[id]?.push(...L); return c.length; },
  // elenchi dentro il gioco: banca() aggiunge in fondo quelli creati con l'AI, e il numero di posto è il nome con cui si ricordano quelli visti
  banche: {}, banca(id, L) { L.base = L.length; L.push(...this.pacchetti(id).map(x => { if ('v' in x && Object.keys(x).length === 2) return x.v; const { id: _, ...y } = x; return y; })); return this.banche[id] = L; },
  prima(id, P) { const v = this.viste(id), n = P.filter(i => !v.includes(i)); return n.length ? n : P; },
  ordine(r, id, L, fondo) { const v = this.viste(id), P = r.shuffle(L.map((_, i) => i)), o = [...P.filter(i => !v.includes(i)), ...P.filter(i => v.includes(i))]; return fondo ? o.reverse() : o; },
  // sceglie prima ciò che non si è ancora visto; base = quelli già nel gioco, ognuno con un id
  scegli(r, id, base) { const T = [...base, ...this.pacchetti(id)], v = this.viste(id), n = T.filter(x => !v.includes(x.id)), x = r.pick(n.length ? n : T); this.segna(id, x.id); return x; },
  trova(id, base, k) { return [...base, ...this.pacchetti(id)].find(x => x.id === k) || base[0]; },
  conto(id, n) { const p = this.pacchetti(id), v = this.viste(id), t = n + p.length, vi = Math.min(t, v.length); return { t, nuove: t - vi, ai: p.length }; },
};
// riquadro per la schermata del gioco. c = meta.scorta: { n, uno, tanti } oppure { sempre }
export function riquadro(g) {
  const c = g.scorta; if (!c) return ''; const B = c.ai ? ai.chiave ? `<button class="chip" id="scnuove">Crea ${c.ai} ${c.tanti} con l’AI</button>` : `<p>Per crearne ${c.f !== 0 ? 'altre' : 'altri'} con l’AI serve una chiave nelle Opzioni dell’app.</p>` : ''; if (c.livelli) { const f = Object.values(store.get(`g:${g.id}:${c.livelli}`) || {}).filter(Boolean).length; return `<p class="scorta"><b>${f >= c.n ? `Livelli finiti tutti, ${c.n} su ${c.n}` : `Livelli ancora da finire: ${c.n - f} su ${c.n}`}</b></p>`; } if (c.unica) return `<p class="scorta">${c.unica}</p>`; if (c.sempre) return c.ai ? `<div class="scorta"><p>Sempre diverso: ${c.sempre}.</p>${scorta.pacchetti(g.id).length ? `<p>Creati con l’AI: ${scorta.pacchetti(g.id).length}.</p>` : ''}${B}<p id="scmsg"></p></div>` : `<p class="scorta">Sempre diverso: ${c.sempre}.</p>`; const q = scorta.conto(c.id || g.id, c.n), F = c.f !== 0;
  return `<div class="scorta"><p><b>${q.nuove ? `${c.tanti[0].toUpperCase() + c.tanti.slice(1)} mai ${c.mai || 'vist' + (F ? 'e' : 'i')}: ${q.nuove} su ${q.t}` : `${F ? 'Le' : 'Li'} hai ${c.mai || 'vist' + (F ? 'e' : 'i')} ${F ? 'tutte' : 'tutti'} e ${q.t}`.replace(/tutt([ei]) e (\d+)/, 'tutt$1, $2 su $2')}</b></p>${q.nuove && q.nuove < q.t * .2 ? `<p>Quelle nuove stanno finendo.</p>`.replace('Quelle nuove', F ? 'Quelle nuove' : 'Quelli nuovi') : ''}${q.nuove ? '' : `<p>Puoi rigiocare${F ? 'le' : 'li'}${c.ai ? ', oppure creare un pacchetto nuovo con l’AI' : ''}.</p>`}${B}<p id="scmsg"></p></div>`;
}
export async function crea(g) { const m = (await import(`../games/${g.id}/game.js`)).default, L = m.genera ? await m.genera(ai) : await (await import('./pacchi.js')).genera(g.id, scorta.banche[g.id]); if (!L?.length) throw new Error('L’AI non ha dato niente di utilizzabile. Riprova.'); return scorta.aggiungi(g.id, L); }
