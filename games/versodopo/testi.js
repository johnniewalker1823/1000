// I testi: si chiedono a lrclib.net una canzone alla volta e restano in una memoria del telefono. Nell'app non ce n'è nessuno.
const CASA = 'testi-1', BASE = 'https://lrclib.net/api/';
export const chiave = c => (c.a + '|' + c.t).toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}|]+/gu, ' ').trim();
const url = c => './testi/' + encodeURIComponent(chiave(c)), nudo = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\([^)]*\)|\[[^\]]*\]| - .*$/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// testo con i tempi → [{ s: secondi, x: riga }]; senza tempi s è null
export function righe(d) {
  const L = d.syncedLyrics ? d.syncedLyrics.split('\n').flatMap(r => { const T = [...r.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)], x = r.replace(/\[[^\]]*\]/g, '').trim(); return T.map(m => ({ s: +m[1] * 60 + +m[2], x })); }).sort((a, b) => a.s - b.s) : (d.plainLyrics || '').split('\n').map(x => ({ s: null, x: x.trim() }));
  return L.map(r => ({ ...r, x: /^[♪♫\s]*$|^\(?(strumentale|instrumental)\)?$/i.test(r.x) ? '' : r.x.replace(/^[♪♫\s]+|[♪♫\s]+$/g, '') }));
}
export async function pronte() { try { const c = await caches.open(CASA); return new Set((await c.keys()).map(r => decodeURIComponent(r.url.split('/testi/')[1]))); } catch { return new Set(); } }
// il servizio frena chi chiede troppo in fretta: si aspetta quanto dice e si riprova
const dormi = s => new Promise(r => setTimeout(r, s * 1000)); let ultima = 0;
async function chiedi(q) { for (let k = 0; ; k++) { const w = ultima + 350 - Date.now(); if (w > 0) await dormi(w / 1000); ultima = Date.now(); const r = await fetch(BASE + q, { signal: AbortSignal.timeout?.(12000) }); if (r.status === 404) return null; if (r.ok) return r.json(); if (k > 2 || r.status !== 429 && r.status < 500) throw new Error('servizio ' + r.status); await dormi(Math.min(10, +r.headers.get('retry-after') || 1.5 * 2 ** k)); } }
// dur: durata in secondi del file di chi gioca, se c'è: si preferisce la versione della stessa lunghezza
export async function testo(c, dur) {
  const m = await caches.open(CASA).catch(() => null), h = await m?.match(url(c)); if (h) { const d = await h.json(); if (!dur || !d.dur || Math.abs(d.dur - dur) < 3 || d.ok) return d; }
  let d = null; const Q = `artist_name=${encodeURIComponent(c.a)}&track_name=${encodeURIComponent(c.t)}`, buono = x => x && !x.instrumental && (x.syncedLyrics || x.plainLyrics);
  if (!dur && c.a) d = await chiedi('get?' + Q); if (!buono(d) || !d.syncedLyrics) { const L = (await chiedi('search?' + (c.a ? Q : 'q=' + encodeURIComponent(c.t))).catch(e => { if (buono(d)) return []; throw e; }) || []).filter(buono).filter(x => !c.a || nudo(x.trackName).includes(nudo(c.t)) || nudo(c.t).includes(nudo(x.trackName))); const p = x => (x.syncedLyrics ? 0 : 50) + (dur ? Math.min(60, Math.abs(x.duration - dur) * 4) : 0) + (/live|remix|karaoke|cover/i.test(x.trackName + x.albumName) ? 20 : 0); L.sort((a, b) => p(a) - p(b)); if (L[0]) d = buono(d) && d.syncedLyrics ? d : L[0]; }
  if (!buono(d)) return null; const R = righe(d); if (R.filter(r => r.x).length < 6) return null; const o = { t: c.t, a: c.a || d.artistName, dur: d.duration, tempi: !!d.syncedLyrics, R, ok: dur ? 1 : 0 }; await m?.put(url(c), new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } })).catch(() => { }); return o;
}
export async function cerca(q) { const L = await chiedi('search?q=' + encodeURIComponent(q)) || [], V = new Set(); return L.filter(x => x.syncedLyrics || x.plainLyrics).map(x => ({ t: x.trackName, a: x.artistName })).filter(x => { const k = nudo(x.t) + nudo(x.a); return !V.has(k) && V.add(k); }).slice(0, 12); }
// ---- parole
export const parola = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]/gu, '');
// riga → pezzi: { w parola } o { s segni }. Gli apostrofi italiani dividono (l'amore = l' + amore), quelli inglesi no (don't)
export function spezza(x) { return [...x.matchAll(/([\p{L}\p{N}]+(?:['’](?:t|s|m|re|ve|ll|d|em|bout|cause|n|in)(?![\p{L}])|['’](?=[\s,.;!?]|$))?)|([^\p{L}\p{N}]+)/giu)].map(m => m[1] ? { w: m[1] } : { s: m[2] }); }
export function vicine(a, b) { if (a === b) return true; const n = Math.max(a.length, b.length); if (n < 5 || Math.abs(a.length - b.length) > 1) return false; const lim = n > 8 ? 2 : 1; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length] <= lim; }
// punti della canzone dove ha senso fermarsi: due righe prima, e una riga nuova rispetto a quelle
export function punti(R) { const P = [], n = {}; for (const r of R) if (r.x) { const k = parola(r.x); n[k] = (n[k] || 0) + 1; } for (let i = 1; i < R.length; i++) { const x = R[i].x, k = parola(x), w = spezza(x).filter(p => p.w).length; if (!x || !R[i - 1].x || w < 3 || w > 14) continue; const pr = [parola(R[i - 1].x), parola(R[i - 2]?.x || '')]; if (pr.includes(k)) continue; P.push({ i, rit: n[k] > 1 ? 1 : 0, prima: R.slice(0, i).some(r => parola(r.x) === k) ? 1 : 0 }); } return P; }
