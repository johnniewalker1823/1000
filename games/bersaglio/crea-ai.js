// Schemi nuovi con l'AI, ricontrollati: prima le regole che si possono verificare da soli, poi una seconda lettura dell'AI che cerca legami nascosti.
import { legami, finali, piana, anagramma, cambio, chiave } from './regole.js';
const OG = (p, r = Object.keys(p)) => ({ type: 'object', additionalProperties: false, required: r, properties: p }), ST = { type: 'string' }, AR = x => ({ type: 'array', items: x });
export function valida(q, F) {
  const c = (q.coppie || []).map(x => [String(x.a || '').trim(), String(x.b || '').trim(), x.tipo, String(x.spiegazione || '').trim().slice(0, 130)]), z = String(q.resta || '').trim(), W = [...c.flatMap(x => x.slice(0, 2)), z];
  if (c.length < 5 || c.length > 9 || W.some(w => !/^[\p{L}’']{2,14}$/u.test(w)) || new Set(W.map(piana)).size !== W.length) return null;
  for (const [a, b, t, d] of c) { if (!'scalofp'.includes(t) || t.length !== 1) return null; if (t === 'a' && !anagramma(a, b) || t === 'l' && cambio(a, b) < 0 || t === 'p' && F && !F.has(piana(a) + piana(b)) || (t === 'o' || t === 'f') && d.length < 6) return null; }
  const s = { c: c.map(([a, b, t, d]) => [a, b, t, t === 'o' || t === 'f' ? d : '']), z }; return unico(s) ? s : null;
}
export const extra = s => [...s.c.filter(x => x[2]).map(([a, b, t, d]) => ({ a, b, t, ...(d ? { d } : {}) })), ...(s.x || []).map(([a, b, t, d]) => ({ a, b, t, ...(d ? { d } : {}) }))];
export function unico(s) { const W = [...s.c.flatMap(x => x.slice(0, 2)), s.z], u = finali(W, extra(s), 2); return u.R.length === 1 && W[u.R[0][0]] === s.z && !u.E[W.length - 1].length; }
export async function genera(ai, F, base) {
  const usate = base.flatMap(s => s.z).slice(-60).join(', ');
  const o = await ai.chiedi(`Scrivi 9 schemi del gioco enigmistico «Bersaglio», in italiano. Ogni schema ha 7 coppie di parole legate fra loro e una parola che resta sola, senza alcun legame con le altre.
Tipi di legame: s = sinonimi veri; c = contrari veri; a = anagramma esatto (stesse lettere); l = cambio di una sola lettera nella stessa posizione (stessa lunghezza); o = titolo famoso e reale di libro, film, opera o quadro fatto dalle due parole; f = coppia famosa o modo di dire comune; p = due parole che unite, nell’ordine a+b, ne formano un’altra che sta nel vocabolario.
Regole: parole singole e comuni, minuscole (maiuscola solo ai nomi propri), da 2 a 13 lettere, mai ripetute nello schema. Usa almeno 5 tipi diversi. Aggiungi false piste: parole di coppie diverse che si somigliano per una lettera, ma un solo modo di appaiarle tutte. La parola che resta non deve avere legami con nessuna. Per o e f scrivi una spiegazione breve e corretta (titolo, che cos’è, autore); per gli altri lasciala vuota. Non inventare titoli. Come parola che resta evita: ${usate}.`, [], OG({ schemi: AR(OG({ coppie: AR(OG({ a: ST, b: ST, tipo: { type: 'string', enum: ['s', 'c', 'a', 'l', 'o', 'f', 'p'] }, spiegazione: ST })), resta: ST })) }));
  const B = (o.schemi || []).map(q => valida(q, F)).filter(Boolean); if (!B.length) return [];
  // seconda lettura: solo le parole, mescolate; i legami che trova valgono come false piste, e lo schema deve reggere lo stesso
  const g = await ai.chiedi(`Per ogni gruppo di parole elenca TUTTI i legami che una persona potrebbe sostenere fra due parole del gruppo: sinonimi (s), contrari (c), coppia famosa o modo di dire (f), titolo di opera (o), parola composta (p). Uno per uno, anche quelli deboli. Spiegazione brevissima.\n${B.map((s, i) => `${i + 1}. ${[...s.c.flatMap(x => x.slice(0, 2)), s.z].sort((a, b) => piana(a).split('').reverse().join('').localeCompare(piana(b).split('').reverse().join(''))).join(', ')}`).join('\n')}`, [], OG({ gruppi: AR(OG({ numero: { type: 'integer' }, legami: AR(OG({ a: ST, b: ST, tipo: { type: 'string', enum: ['s', 'c', 'f', 'o', 'p'] }, spiegazione: ST })) })) }));
  return B.filter((s, i) => { const q = (g.gruppi || []).find(x => x.numero === i + 1); if (!q) return false; const W = new Set([...s.c.flatMap(x => x.slice(0, 2)), s.z].map(piana)), visti = new Set((q.legami || []).map(x => chiave(x.a, x.b)));
    // un sinonimo, un titolo o una coppia che la seconda lettura non riconosce non è incontestabile
    if (s.c.some(([a, b, t]) => 'scof'.includes(t) && !visti.has(chiave(a, b)))) return false;
    s.x = (q.legami || []).filter(x => W.has(piana(x.a)) && W.has(piana(x.b)) && !legami(x.a, x.b, extra(s)).length).map(x => [x.a, x.b, x.tipo, String(x.spiegazione || '').slice(0, 110)]); return unico(s); }).slice(0, 6);
}
