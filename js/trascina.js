// Le carte si prendono e si portano dove servono, col dito: trascina(this, {...}) nel costruttore del gioco, prima di avvia().
// Il tocco continua a funzionare come prima: il trascinamento sceglie la carta e poi tocca al posto di chi gioca il punto in cui la si lascia.
//   prendi  azioni (data-a) di ciò che si solleva · quando(a, v) se adesso si può · scelto(v) se è già scelta · pulisci() toglie le altre scelte
//   mete    azioni su cui si può lasciare; oppure { selettore: v => [azione, valore] } · libero(v) → [azione, valore] se la si lascia sopra la mano
//   leggi   azioni che, tenendo premuto, si leggono anche con una carta scelta: alla fine la scelta torna com'era
const hy = Math.hypot; let stile = 0;
export function trascina(G, o) {
  const E = G.el, P = [].concat(o.prendi || []), sel = P.map(a => `[data-a="${a}"]`).join(), M = Array.isArray(o.mete) ? Object.fromEntries(o.mete.map(a => [`[data-a="${a}"]`, 0])) : o.mete || {}, scelto = o.scelto || (v => String(G.sel) === String(v)); let t = null, fine = -1e9, tm = 0;
  if (!stile++) document.head.insertAdjacentHTML('beforeend', '<style>.tr-gh{position:fixed!important;left:0;top:0;margin:0!important;z-index:60;pointer-events:none;transition:none!important;animation:none!important;box-shadow:0 16px 28px #000b!important;opacity:.95}.tr-mi{outline:4px solid #5fe0b0!important;outline-offset:2px}.tr-la{opacity:.35!important}</style>');
  if (sel) { E.classList.add('tr-' + P[0]); E.insertAdjacentHTML('afterend', `<style data-tr>${P.map(a => `.foglio.tr-${P[0]} [data-a="${a}"]`).join()}{touch-action:none}</style>`); const st = E.nextElementSibling, via = G.stop; G.stop = function () { clearTimeout(tm); st.remove(); return via?.call(this); }; }
  const trova = (x, y) => { for (const [dx, dy] of [[0, 0], [0, -26], [0, 22], [-20, 0], [20, 0]]) for (const e of document.elementsFromPoint(x + dx, y + dy)) { if (!E.contains(e) || t.c?.contains(e)) continue; for (const q in M) { const b = e.closest(q); if (!b || !E.contains(b)) continue; if (b.dataset.a === t.a && b.dataset.v === t.v) continue; if (M[q]) { const r = M[q](t.v, b); if (r) return [b, r]; } else if (!b.disabled) return [b, [b.dataset.a, b.dataset.v]]; } } return null; };
  const nodo = () => [...E.querySelectorAll(`[data-a="${t.a}"]`)].find(e => e.dataset.v === t.v && !e.classList.contains('tr-gh'));
  const leva = () => { t.c?.remove(); E.querySelectorAll('.tr-la,.tr-mi').forEach(e => e.classList.remove('tr-la', 'tr-mi')); };
  E.addEventListener('pointerdown', e => {
    clearTimeout(tm); if (G.over || e.isPrimary === false) return; const b = e.target.closest(sel || '[data-nulla]'), l = o.leggi?.length && e.target.closest(o.leggi.map(a => `[data-a="${a}"]`).join()); t = null;
    if (l && G.sel !== null && G.sel !== undefined) { const { a, v } = l.dataset, era = G.sel; tm = setTimeout(() => { if (G.over || G.sel !== era) return; G.sel = null; G.fai(a, v); G.sel = era; t = { let: 1, p: e.pointerId }; fine = Infinity; G.api.buzz(12); }, 380); }
    if (b && !b.disabled && (!o.quando || o.quando(b.dataset.a, b.dataset.v))) t = { a: b.dataset.a, v: b.dataset.v, p: e.pointerId, x: e.clientX, y: e.clientY, r: b.getBoundingClientRect() };
  });
  E.addEventListener('pointermove', e => {
    if (!t || t.let || e.pointerId !== t.p) return; const X = e.clientX, Y = e.clientY;
    if (!t.via) { if (hy(X - t.x, Y - t.y) < 10) return; clearTimeout(tm); if (G.over || o.quando && !o.quando(t.a, t.v)) { t = null; return; } try { E.setPointerCapture(t.p); } catch { } t.via = 1; if (!scelto(t.v)) { o.pulisci?.(t.v); G.fai(t.a, t.v); } if (G.over) { t = null; return; } G.api.buzz(8); }
    if (!t.c?.isConnected) { const n = nodo(); if (!n) return; const c = t.c = n.cloneNode(true), r = t.r; c.classList.add('tr-gh'); c.removeAttribute('data-k'); c.removeAttribute('id'); c.style.width = r.width + 'px'; c.style.height = r.height + 'px'; n.classList.add('tr-la'); n.after(c); }
    t.c.style.transform = `translate(${X - t.r.width / 2}px,${Y - t.r.height * .8}px) scale(1.06)`; const m = trova(X, Y); if (m?.[0] !== t.su) { t.su?.classList.remove('tr-mi'); (t.su = m?.[0])?.classList.add('tr-mi'); } t.m = m;
  });
  for (const n of ['pointerup', 'pointercancel']) E.addEventListener(n, e => {
    clearTimeout(tm); if (!t || e.pointerId !== t.p) return; const q = t; if (q.let) { t = null; fine = performance.now(); return; } if (!q.via) { t = null; return; } const m = n === 'pointerup' && trova(e.clientX, e.clientY); leva(); fine = performance.now(); t = null; if (G.over || n !== 'pointerup') return;
    const r = m ? m[1] : e.clientY < q.r.top - 12 ? o.libero?.(q.v) : null; if (r) G.fai(r[0], r[1] ?? ''); else G.disegna();
  });
  E.addEventListener('click', e => { if (performance.now() - fine < 350) { fine = -1e9; e.stopImmediatePropagation(); e.preventDefault(); } else if (fine === Infinity) fine = -1e9; }, true);
}
