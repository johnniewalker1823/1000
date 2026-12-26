// Frasi nuove con l'AI: il gioco controlla lettere, parole ripetute e disegni. Che siano belle, no: per questo restano segnate.
import { FRASI, ABBINA, slug } from './dati.js'; import { esamina, lettere } from './regole.js'; import { D, NOMI } from './pezzi.js'; import { luoghi } from './figura.js'; import { scorta } from '../../js/scorta.js';
const st = { type: 'string' }, o = p => ({ type: 'object', additionalProperties: false, required: Object.keys(p), properties: p }), L = i => ({ type: 'array', items: i }), Q = o({ luogo: st, cose: L(st) });
const SCHEMA = o({ frasi: L(o({ esposto: st, soluzione: st, senso_comune: st, senso_nascosto: st, parole: L(o({ parola: st, senso_comune: st, senso_nascosto: st })), quadro_comune: Q, quadro_nascosto: Q })) });
const FACCE = ['calmo', 'ride', 'sorride', 'triste', 'piange', 'rabbia', 'stupore', 'paura', 'pensa', 'chiusi', 'duro', 'imb'].map(x => '@' + x), ok = w => D[w] || NOMI[w] || FACCE.includes(w), ap = s => String(s).trim().replace(/'/g, '’');
export function pulisci(R, gia) {
  const V = new Set(gia.map(f => lettere(f.s))), out = [];
  for (const x of R || []) { const q = z => [luoghi.includes(z?.luogo) ? z.luogo : 'stanza', ...(z?.cose || []).filter(ok).slice(0, 3)], A = q(x.quadro_comune), B = q(x.quadro_nascosto), s = ap(x.soluzione).toLowerCase().replace(/[.!?]+$/, ''); if (A.length < 2 || B.length < 2) continue;
    const f = { l: 4, e: ap(x.esposto).toUpperCase(), s, a: ap(x.senso_comune), b: ap(x.senso_nascosto), w: (x.parole || []).map(p => { const a = ap(p.senso_comune), b = ap(p.senso_nascosto); return a.toLowerCase() === b.toLowerCase() ? [ap(p.parola).toLowerCase(), a] : [ap(p.parola).toLowerCase(), a, b]; }), fa: A.join(' '), fb: B.join(' '), n: slug(s) };
    if (V.has(lettere(s)) || s.length > 40 || f.e.length > 44 || esamina(f).length) continue; V.add(lettere(s)); out.push(f); }
  return out;
}
export async function genera(ai) {
  const gia = [...FRASI, ...ABBINA, ...scorta.pacchetti('duequadri')], es = ['medico-legale', 'per-forza', 'secondi-fini', 'guida-telefonica', 'taglia-forte', 'perdere-la-testa'].map(i => FRASI.find(f => f.id === i)).filter(Boolean).map(f => `${f.e} → ${f.s} (di solito: ${f.a} Qui: ${f.b})`).join('\n');
  const r = await ai.chiedi(`Componi 12 crittografie mnemoniche italiane originali (frasi bisenso). L'esposto è breve; la soluzione è una frase o un modo di dire di uso comune che, letta in un secondo senso, descrive esattamente l'esposto.\nRegole: almeno una parola importante cambia davvero significato; i due sensi sono lontani; la grammatica regge in entrambe le letture; se l'esposto è un verbo all'infinito lo è anche la soluzione; l'esposto e i due sensi non contengono parole della soluzione né parole con la stessa radice; niente volgarità, niente giochi celebri già pubblicati. Scarta quelle forzate: meglio poche. Usa frasi semplici, senza maschile o femminile riferito a chi gioca.\nEsempi:\n${es}\nIn «parole» metti solo parole che stanno nella soluzione, scritte uguali, con il senso comune e quello nascosto (uguali se non cambia).\nOgni quadro ha un luogo fra: ${luoghi.join(', ')}; e una o due cose fra: ${[...FACCE, ...Object.keys(NOMI), ...Object.keys(D)].join(', ')}. Nessun altro nome.\nSoluzioni già usate, da non ripetere: ${gia.map(f => f.s).join('; ')}.`, [], SCHEMA);
  return pulisci(r.frasi, gia);
}
