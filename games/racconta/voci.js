// registrazioni della voce, tenute solo sul telefono
const db = () => new Promise((si, no) => { const r = indexedDB.open('mille-storie', 1); r.onupgradeneeded = () => r.result.createObjectStore('v', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => si(r.result); r.onerror = () => no(r.error); });
const fa = async (m, f) => { const d = await db(); return new Promise((si, no) => { const q = f(d.transaction('v', m).objectStore('v')); q.onsuccess = () => { si(q.result); d.close(); }; q.onerror = () => { no(q.error); d.close(); }; }); };
export const magazzino = { metti: v => fa('readwrite', s => s.add(v)), tutti: () => fa('readonly', s => s.getAll()), togli: id => fa('readwrite', s => s.delete(id)) };
