// Quarto gruppo di operazioni del motore, stesso patto di opere.js: { nome: (s, e, c, r, f) }.
export function altre3(M) {
  const { tok, carta, vm, car, eCre, va, vmDi, quanti, ultimo, giocatori, oggetti, sposta, sacrifica, evento, mescola, att, OP, G, segna, pesca, scartaCarta, creaPer, regG } = M;
  return {
    // un segnalino -1/-1 (o più) su una creatura propria, a scelta di chi la controlla
    avvizzisci(s, e, c, r, f) { f.m ||= { l: giocatori(s, e.chi, c) }; const n = quanti(s, e.n, c); while (f.m.l.length) { const g = f.m.l[0], el = s.campo.filter(j => car(s, j).ct === g && eCre(s, j)); if (el.length > 1 && r === undefined) return att(s, f, { t: 'carte', g, el, n: 1, min: 1, per: 'avvizzisci', src: c.src }); const id = (r || el)[0]; r = undefined; if (id) segna(s, id, '-1/-1', n); f.m.l.shift(); } },
    // esiliata: finché resta lì, il proprietario può lanciarla per {2}
    aria(s, e, c) { for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'campo') { const n = sposta(s, id, 'es'), o = s.o[n]; if (o && o.z === 'es') o.puoi = { g: o.pr, t: 99999, nont: 1, aria: 1 }; } tok(s); },
    dallamano(s, e, c, r, f) { const g = c.me, el = s.g[g].mano.filter(j => va(s, j, e.f, c)); if (!el.length) return; if (r === undefined) return att(s, f, { t: 'carte', g, el, n: Math.min(el.length, e.n), min: Math.min(el.length, e.min || 0), per: 'metti', src: c.src }); c.fatti = r.map(j => sposta(s, j, 'campo', { ct: g })); },
    copiaognuna(s, e, c) { const L = oggetti(s, e.di, c).filter(j => s.o[j]?.z === 'campo'); for (const j of L.slice(0, 30)) OP.creacopia(s, { op: 'creacopia', n: 1, di: { r: 'ult' } }, { ...c, fatti: [j] }); },
    // un Ruolo: aura creata già attaccata; per ogni giocatore resta solo il più recente su quella creatura
    ruolo(s, e, c) { for (const j of oggetti(s, e.di, c)) { if (s.o[j]?.z !== 'campo') continue; const [id] = creaPer(s, c.me, { ty: ['Enchantment'], st: ['Aura', 'Role'], tx: e.tx }, 1); if (!id || !s.o[id]) continue; s.o[id].att = j; tok(s); for (const v of [...s.campo]) if (v !== id && s.o[v].att === j && s.o[v].ct === c.me && car(s, v).st.includes('Role')) sposta(s, v, 'gy'); } },
    basegruppo(s, e, c, r, f) { const p = quanti(s, e.p, c), t = quanti(s, e.t, c); for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'campo') s.fx.push({ id, div: { p, t, ty: [] }, fino: 'turno' }); tok(s); },
    raddtutti(s, e, c) { for (const id of oggetti(s, e.di, c)) if (s.o[id]?.z === 'campo') for (const [k, n] of Object.entries({ ...s.o[id].seg })) if (n > 0) segna(s, id, k, n); },
    scartafino(s, e, c, r, f) { const g = giocatori(s, e.chi, c)[0], M = s.g[g].mano; c.ult = 0; if (!M.length) return; if (r === undefined) return att(s, f, { t: 'carte', g, el: [...M], n: Math.min(M.length, e.n), min: 0, per: 'scarta', src: c.src }); for (const id of r) scartaCarta(s, g, id); c.ult = r.length; },
    // «scarta due carte, oppure una sola se è di quel tipo»
    scartase(s, e, c, r, f) { const g = giocatori(s, e.chi, c)[0]; if (g === undefined) return; const M = s.g[g].mano, el = M.filter(j => va(s, j, e.f, { ...c, me: g })); if (r === undefined && el.length && M.length > 1) return att(s, f, { t: 'carte', g, el, n: 1, min: 0, per: 'scarta', src: c.src }); if (r?.length) { scartaCarta(s, g, r[0]); return; } s.coda.push({ k: 'eff', e: [{ op: 'scarta', n: e.n, chi: { p: 'n', g } }], i: 0, c }); },
    mulinello2(s, e) { const q = [0, 1].map(g => { const l = [...s.g[g].mano]; for (const id of l) scartaCarta(s, g, id); return l.length; }); for (const g of [s.tu, 1 - s.tu]) pesca(s, g, Math.max(0, q[g] + e.piu)); },
    perdidopo(s, e, c) { s.poi.push({ q: 'fine', t: s.n + 1, src: c.src, me: c.me, mio: 1, e: [{ op: 'perdipartita' }] }); },
    tempesta(s, e, c) { const q = s.pila.find(x => x.k === 'magia' && x.id === c.trig?.o); if (!q) return; for (let i = 1; i < Math.min(40, s.t.lanci || 1); i++) { const n = s.nid++; s.pila.push({ ...q, k: 'copia', q: n, me: c.me, t: q.t.map(l => [...l]) }); evento(s, 'copiata', { o: q.id, g: c.me }); if (q.tg.length && i < 9) s.coda.push({ k: 'riscegli', q: n }); } },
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
