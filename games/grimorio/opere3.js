// Quarto gruppo di operazioni del motore, stesso patto di opere.js: { nome: (s, e, c, r, f) }.
export function altre3(M) {
  const { tok, carta, vm, car, eCre, va, vmDi, quanti, ultimo, giocatori, oggetti, sposta, sacrifica, evento, mescola, att } = M;
  return {
    nulla() { }, volta(s, e, c) { const o = s.o[c.src]; if (!o) return; const v = o.volte?.n === s.n ? o.volte : { n: s.n }; o.volte = { ...v, [e.kv]: (v[e.kv] || 0) + 1 }; },
    esperienza(s, e, c) { s.g[c.me].exp = (s.g[c.me].exp || 0) + quanti(s, e.n, c); tok(s); },
    // l'Anello tenta: un gradino in più (fino a quattro) e una creatura diventa la portatrice
    anello(s, e, c, r, f) {
      const g = c.me, el = s.campo.filter(j => car(s, j).ct === g && eCre(s, j)); if (r === undefined) { s.g[g].anello = Math.min(4, (s.g[g].anello || 0) + 1); if (el.length > 1) return att(s, f, { t: 'carte', g, el, n: 1, min: 1, per: 'portatrice', src: c.src }); }
      const id = (r || el)[0], n = s.g[g].anello; if (id) { s.fx = s.fx.filter(x => x.porta !== g); s.fx.push({ id, porta: g, fino: 'sempre', div: { ty: [], st: [], su: ['Legendary'] }, kw: { skulk: 1 }, tx: ['Whenever ~ attacks, draw a card, then discard a card.', 'Whenever ~ becomes blocked by a creature, sacrifice that creature at end of combat.', 'Whenever ~ deals combat damage to a player, each opponent loses 3 life.'].slice(0, n - 1) }); tok(s); } evento(s, 'anello', { g });
    },
    sacmax(s, e, c, r, f) { const g = giocatori(s, e.chi, c)[0], L = s.campo.filter(j => car(s, j).ct === g && va(s, j, e.f, { ...c, me: g })); if (!L.length) return; const v = Math.max(...L.map(j => vmDi(s, j))), el = L.filter(j => vmDi(s, j) === v); if (el.length > 1 && r === undefined) return att(s, f, { t: 'carte', g, el, n: 1, min: 1, per: 'sac', src: c.src }); sacrifica(s, (r || el)[0]); },
    proprietari(s, e, c) { for (const j of [...s.campo]) if (va(s, j, e.f, c) && s.o[j].ct !== s.o[j].pr) { s.o[j].ct = s.o[j].pr; s.o[j].mal = 1; } s.fx = s.fx.filter(x => x.ct === undefined || !s.o[x.id] || !va(s, x.id, e.f, c)); tok(s); },
    gyfondo(s, e, c) { for (const g of giocatori(s, e.chi, c)) for (const id of mescola(s, [...s.g[g].gy])) sposta(s, id, 'lib'); },
    cedi(s, e, c) { const g = giocatori(s, e.chi, c)[0]; if (g === undefined) return; for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'campo') { s.o[id].ct = g; s.o[id].mal = 1; } tok(s); },
    dafb(s, e, c) { for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'gy' && s.o[id].pr === c.me && carta(s.o[id]).c) s.o[id].puoi = { g: c.me, t: s.n, fb: 1, nont: 1 }; },
    puoisempre(s, e, c) { for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'es') s.o[id].puoi = { g: c.me, t: 99999, ...(e.nont ? { nont: 1 } : {}), ...(e.col ? { col: 1 } : {}) }; },
    cimaterra(s, e, c, r, f) { const id = s.g[c.me].lib.at(-1); if (!id) return; const t = carta(s.o[id]).ty.includes('Land'); if (r === undefined) return att(s, f, { t: 'carte', g: c.me, el: t ? [id] : [], vista: [id], n: t ? 1 : 0, min: 0, per: t ? 'metti' : 'guarda', src: c.src }); if (r.length) sposta(s, id, 'campo', { tap: e.tap }); else sposta(s, id, 'mano'); }
  };
}
