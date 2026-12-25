// Calcoli puri per le prove a mente: niente pagina, così si provano anche fuori dal telefono.
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// valore che cresce col livello: da a (livello 1) a b (livello K)
export const cresce = (l, a, b, K = 60) => Math.round(a + (b - a) * clamp((l - 1) / (K - 1), 0, 1));
// quattro o più scelte diverse: la giusta più le prime sbagliate con firma differente
export function scelte(r, giusta, prove, firma, n = 4) { const F = new Set([firma(giusta)]), L = [giusta]; for (const x of prove) { if (L.length >= n) break; const f = firma(x); if (F.has(f)) continue; F.add(f); L.push(x); } const o = r.shuffle([...L]); return { o, ok: o.indexOf(giusta) }; }
