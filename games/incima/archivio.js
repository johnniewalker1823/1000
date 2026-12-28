// La raccolta delle canzoni da arrangiare: una memoria tutta sua, separata da «La tua musica» dei giochi ritmici. Tutto resta sul telefono.
let db; const apri = () => db ||= new Promise((ok, no) => { const q = indexedDB.open('mille-incima', 1); q.onupgradeneeded = () => ['file', 'dati', 'lavori'].forEach(n => q.result.createObjectStore(n)); q.onsuccess = () => ok(q.result); q.onerror = () => { db = null; no(q.error); }; });
const fai = async (n, modo, f) => { const d = await apri(); return new Promise((ok, no) => { const t = d.transaction(n, modo), q = f(t.objectStore(n)); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error || new Error('memoria')); }); };
export const leggi = (n, k) => fai(n, 'readonly', s => s.get(k)), scrivi = (n, k, v) => fai(n, 'readwrite', s => s.put(v, k)), tutti = n => fai(n, 'readonly', s => s.getAll());
export const togli = async k => { for (const n of ['file', 'dati', 'lavori']) await fai(n, 'readwrite', s => s.delete(k)); };
export const idDi = f => { let h = 5381; for (const c of f.name + f.size) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
// Il lavoro e il punto in cui si era: insieme, in una scrittura sola. 'strict' vuol dire che è finita quando è davvero sul disco.
export const segna = async (P, dove) => { const d = await apri(); return new Promise((ok, no) => { let t; try { t = d.transaction(['dati', 'lavori'], 'readwrite', { durability: P ? 'strict' : 'relaxed' }); if (P) t.objectStore('lavori').put(P, P.id); t.objectStore('dati').put(dove, '_dove'); } catch (e) { return no(e); } t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error || new Error('memoria')); }); };
export const pieno = e => /quota/i.test((e?.name || '') + (e?.message || ''));
