// Salvataggi. Prefisso proprio perché i siti github.io dello stesso utente condividono la memoria.
const P = 'mille:';
const read = k => { try { return JSON.parse(localStorage.getItem(P + k)); } catch { return null; } };
export const store = {
  get(k, def = null) { return read(k) ?? def; },
  set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { /* memoria piena o bloccata */ } },
  best(id, key) { return read('best')?.[id]?.[key] ?? null; },
  record(id, key, res) {
    const all = read('best') || {}, g = all[id] ||= {}, old = g[key];
    const isBest = !old || res.score > old.score;
    if (isBest) { g[key] = { score: res.score, stars: Math.max(res.stars, old?.stars || 0), at: Date.now() }; }
    else if (res.stars > old.stars) old.stars = res.stars;
    this.set('best', all); return isBest;
  },
  stars(id) { return Math.max(0, ...Object.values(read('best')?.[id] || {}).map(x => x.stars)); },
  export() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (k.startsWith(P) && k !== P + 'ai') data[k.slice(P.length)] = read(k.slice(P.length));
    }
    return JSON.stringify({ app: 'mille', v: 1, data });
  },
  import(txt) {
    const o = JSON.parse(txt); if (o?.app !== 'mille' || typeof o.data !== 'object') throw new Error('formato');
    for (const [k, v] of Object.entries(o.data)) if (k !== 'ai') this.set(k, v);
  },
};
