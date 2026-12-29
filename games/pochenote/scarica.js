// Le canzoni famose: nel gioco c'è solo l'elenco di titoli, voci e anni (famose.js). Le melodie si scaricano una volta sul telefono, direttamente da chi le pubblica, e restano lì.
// Fonte: raccolta HookTheory di Sheet Sage, di Chris Donahue, John Thickstun e Percy Liang (https://github.com/chrisdonahue/sheetsage), licenza CC BY-NC-SA 3.0. Titoli, voci e anni: Wikidata (CC0).
const DA = 'https://raw.githubusercontent.com/chrisdonahue/sheetsage-data/06113c04b109a2f27517b0399ff47550099f2466/hooktheory/Hooktheory_';
export const FILE = ['Train', 'Valid', 'Test'].map(x => `${DA}${x}_MIDI.tar.gz`), PESO = 3263177, NOTE = 20;
// da un file MIDI alle prime note: [altezza rispetto alla prima, durata in secondi], null è una pausa
export function note(b) {
  const D = new DataView(b.buffer, b.byteOffset, b.byteLength), div = D.getUint16(12); let p = 14, us = 500000; const N = [];
  while (p + 8 <= b.length) {
    const fine = p + 8 + D.getUint32(p + 4); p += 8; let t = 0, st = 0, nome = ''; const su = new Map(), L = [], vl = () => { let v = 0, c; do { c = b[p++]; v = v * 128 + (c & 127); } while (c & 128); return v; };
    while (p < fine) {
      t += vl(); if (b[p] & 128) st = b[p++]; const k = st & 240;
      if (st === 255) { const ty = b[p++], n = vl(); if (ty === 3) nome = String.fromCharCode(...b.subarray(p, p + n)); if (ty === 81) us = b[p] << 16 | b[p + 1] << 8 | b[p + 2]; p += n; }
      else if (st === 240 || st === 247) p += vl(); else if (k === 192 || k === 208) p++;
      else { const m = b[p++], v = b[p++]; if (k === 144 && v) su.set(m, t); else if (k === 144 || k === 128) { if (su.has(m)) { L.push([su.get(m), m, t]); su.delete(m); } } }
    }
    p = fine; if (nome === 'MELODY') N.push(...L);
  }
  N.sort((a, b) => a[0] - b[0] || b[1] - a[1]); const s = us / 1e6 / div, V = N.filter((x, i) => !i || x[0] - N[i - 1][0] > .02 / s).slice(0, NOTE + 1), O = [], q = x => Math.round(x * 100) / 100;
  V.slice(0, NOTE).forEach(([a, m, z], i) => { const poi = V[i + 1]?.[0] ?? z, d = Math.min(z, poi) - a, r = (poi - a - d) * s; if (r > .06) O.push([m - V[0][1], q(d * s)], [null, q(Math.min(r, 1.6))]); else O.push([m - V[0][1], q((poi - a) * s)]); }); while (O.length && O.at(-1)[0] === null) O.pop(); return O;
}
// un archivio tar.gz: solo i file che servono
export async function apri(flusso, serve, ogni) {
  const L = flusso.pipeThrough(new DecompressionStream('gzip')).getReader(), P = []; let n = 0; for (; ;) { const { done, value } = await L.read(); if (done) break; P.push(value); n += value.length; }
  const T = new Uint8Array(n); let o = 0; for (const x of P) { T.set(x, o); o += x.length; } const txt = (a, l) => { let s = ''; for (let i = a; i < a + l && T[i]; i++) s += String.fromCharCode(T[i]); return s; };
  for (let p = 0; p + 512 <= n && T[p];) { const nome = txt(p, 100).split('/').pop(), l = parseInt(txt(p + 124, 12).trim(), 8) || 0, id = nome.replace(/\.mid$/, ''); if (nome.endsWith('.mid') && serve.has(id)) ogni(id, T.subarray(p + 512, p + 512 + l)); p += 512 + Math.ceil(l / 512) * 512; }
}
// sul telefono: un piccolo archivio suo, che resta anche senza rete
let db; const base = () => db ||= new Promise((si, no) => { const q = indexedDB.open('poche-note', 1); q.onupgradeneeded = () => q.result.createObjectStore('note'); q.onsuccess = () => si(q.result); q.onerror = () => { db = 0; no(q.error); }; });
const op = async (m, f) => { const d = await base(); return new Promise((si, no) => { const t = d.transaction('note', m), r = f(t.objectStore('note')); t.oncomplete = () => si(r.result); t.onerror = t.onabort = () => no(t.error); }); };
export const leggi = () => op('readonly', s => s.get('famose')), togli = () => op('readwrite', s => s.delete('famose'));
export async function scarica(ids, avanza = () => { }, stop) {
  const serve = new Set(ids), O = {}; let fatti = 0; for (const u of FILE) { const r = await fetch(u, { signal: stop }); if (!r.ok || !r.body) throw new Error('rete ' + r.status); const conta = new TransformStream({ transform(c, z) { fatti += c.length; avanza(Math.min(1, fatti / PESO)); z.enqueue(c); } }); await apri(r.body.pipeThrough(conta), serve, (id, b) => { try { const n = note(b); if (n.length > 8) O[id] = n; } catch { } }); }
  if (Object.keys(O).length < serve.size * .8) throw new Error('raccolta incompleta'); await op('readwrite', s => s.put(O, 'famose')); navigator.storage?.persist?.().catch(() => { }); return O;
}
