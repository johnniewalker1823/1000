// node games/scoglio/prova.mjs — tutte le spiegazioni di ogni confronto, in tutte le situazioni a cui la storia può arrivare
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() { } }); globalThis.localStorage ??= { getItem: () => null, setItem() { }, removeItem() { } }; globalThis.addEventListener ??= () => { }; globalThis.document ??= new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : globalThis.document, apply: () => globalThis.document, set: () => true });
const { leggi, vale } = await import('../../js/romanzo.js'), S = (await import('./storia.js')).default, N = leggi(S), { PROVE, inVista, contro, tutte, assurdo, candele } = await import('./regole.js'), righe = n => N[n].L; let male = 0; const no = t => { male++; console.log('  MALE', t); };
for (const [n, P] of Object.entries(PROVE)) { const r = righe(n).filter(x => /^rosso/.test(x.chi || '')).length; if (r !== P.fogli.length) no(`${n}: ${r} fogli nella storia, ${P.fogli.length} nelle regole`); }
// strade vere: si gioca la storia, e a ogni confronto si prende ogni esito che una spiegazione valida (o la sconfitta) può dare
const visti = new Set(), sit = {}, fin = {}, Q = [['arrivo', {}]];
while (Q.length) {
  const [n, f0] = Q.pop(), k = n + JSON.stringify(Object.entries(f0).sort()); if (visti.has(k)) continue; visti.add(k); const f = { ...f0 }, L = N[n].L;
  for (let i = 0; i < L.length; i++) {
    const x = L[i]; if (!vale(x.c, f)) continue; if (x.k === 's') f[x.f] = x.v; if (x.k === 'v') { Q.push([x.a, f]); break; } if (x.k === 'f') { fin[x.id] = (fin[x.id] || 0) + 1; break; }
    if (x.k === '?') {
      const C = []; for (let j = i; L[j]?.k === '?'; j++) if (vale(L[j].c, f)) C.push(L[j]); const segna = y => { const g = { ...f }; for (const s of (y.f || '').split(',').map(s => s.trim()).filter(Boolean)) g[s] = (g[s] || 0) + 1; Q.push([y.a, g]); };
      if (!PROVE[n]) { C.forEach(segna); break; }
      const P = PROVE[n], fo = inVista(n, righe, f, vale), T = tutte(n), ok = T.filter(p => !assurdo(n, p) && !contro(fo, p).length), es = new Set(ok.map(p => P.va(p))); if (!ok.length) no(`${n}: nessuna spiegazione regge con ${JSON.stringify(f)}`); es.add(P.perde);
      for (const a of es) { const y = C.find(q => q.a === a); if (!y) no(`${n}: esito ${a} senza strada con ${JSON.stringify(f)}`); else segna(y); }
      const kk = `${n} · fogli ${fo.length} · candele ${candele(n, f)}`, prob = ok.length / T.filter(p => !assurdo(n, p)).length, vere = ok.map(p => Object.values(p).join('+')); (sit[kk] ??= new Map()).set(vere.slice().sort().join(' | '), [prob, vere.length]); break;
    }
  }
}
for (const [k, M] of Object.entries(sit)) for (const [v, [p, q]] of M) { const c = +k.at(-1); console.log(`${k}: ${q} reggono (${(p * 100).toFixed(1)}%), a caso con ${c} candele ${((1 - (1 - p) ** c) * 100).toFixed(0)}%${q < 7 ? ' → ' + v : ''}`); }
// ogni foglio serve: senza di lui reggerebbe qualcosa in più (e2b/0 racconta soltanto: la cassa è tornata su)
for (const n of ['regole', 'e1b', 'e2b', 'e3b']) { const f = { cucina: 1, patto: 1 }, fo = inVista(n, righe, f, vale), T = tutte(n).filter(p => !assurdo(n, p)), b = T.filter(p => !contro(fo, p).length).length; fo.forEach((x, i) => { const s = fo.filter((_, j) => j !== i), q = T.filter(p => !contro(s, p).length).length; if (q === b) console.log(`  ${n}: il foglio ${i + 1} non toglie niente da solo`); }); }
// giocare a caso dall'inizio alla fine: quante volte si arriva alla verità
const caso = (rnd, bravo) => { let n = 'arrivo', f = {}, c = 0; for (let g = 0; g < 200; g++) { const L = N[n].L; let va; for (let i = 0; i < L.length && !va; i++) { const x = L[i]; if (!vale(x.c, f)) continue; if (x.k === 's') f[x.f] = x.v; if (x.k === 'v') va = x.a; if (x.k === 'f') return x.id; if (x.k === '?') { const C = []; for (let j = i; L[j]?.k === '?'; j++) if (vale(L[j].c, f)) C.push(L[j]); let y; if (!PROVE[n]) y = C[Math.floor(rnd() * C.length)]; else { const P = PROVE[n], fo = inVista(n, righe, f, vale), T = tutte(n).filter(p => !assurdo(n, p)); if (!P.prima) c = candele(n, f); let a = P.perde; if (bravo) { const ok = T.filter(p => !contro(fo, p).length), p = ok[Math.floor(rnd() * ok.length)]; a = P.va(p); } else while (c > 0) { const p = T[Math.floor(rnd() * T.length)]; if (!contro(fo, p).length) { a = P.va(p); break; } c--; } y = C.find(q => q.a === a); } for (const s of (y.f || '').split(',').map(s => s.trim()).filter(Boolean)) f[s] = (f[s] || 0) + 1; va = y.a; } } n = va; } return '?'; };
for (const [nome, b] of [['a caso', 0], ['chi ragiona sui fogli, ma sceglie a caso fra le spiegazioni che reggono', 1]]) { const O = {}; for (let i = 0; i < 4000; i++) { const x = caso(Math.random, b); O[x] = (O[x] || 0) + 1; } console.log(nome, Object.entries(O).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / 40).toFixed(1)}%`).join(' · ')); }
console.log('finali raggiunti:', Object.keys(fin).join(' '), male ? `— ${male} DIFETTI` : '— regole a posto'); process.exit(male ? 1 : 0);
