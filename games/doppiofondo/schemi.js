// Gli schemi dell'enigmistica classica: come si passa da una parola all'altra, lettera per lettera. Niente disegno: si prova con node.
// lega(tipo, parole) → null se lo schema non regge, altrimenti [{ da: [indici delle parole di partenza], a: indice d'arrivo, M: [[parola, lettera], …] per ogni lettera d'arrivo }]
const V = 'aeiou', voc = c => V.includes(c), rov = w => [...w].reverse().join('');
export const piana = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’' ]/g, '');
const seg = (p, a, b) => Array.from({ length: b - a }, (_, i) => [[p, a + i]]);
const uno = (da, a, M) => M && [{ da, a, M }];
// una lettera cambiata: posto unico in cui a e b differiscono, o -1
const divers = (a, b) => { if (a.length !== b.length) return []; return [...a].map((c, i) => c === b[i] ? -1 : i).filter(i => i >= 0); };
const togli = (a, i, n = 1) => a.slice(0, i) + a.slice(i + n);
// b = a senza n lettere di fila: posti possibili
const posti = (a, b, n) => a.length - b.length === n ? [...a].map((_, i) => i).filter(i => i + n <= a.length && togli(a, i, n) === b) : [];
const senza = (a, i, n) => [...seg(0, 0, i), ...seg(0, i + n, a.length)];
const conNuova = (b, i, n) => Array.from({ length: b.length }, (_, k) => k < i ? [[0, k]] : k < i + n ? [] : [[0, k - n]]);
const scarto = (ok, n = 1) => ([a, b]) => { const p = posti(a, b, n).filter(i => ok(i, a, b)); return p.length ? uno([0], 1, senza(a, p[0], n)) : null; };
const zeppa = (ok, n = 1) => ([a, b]) => { const p = posti(b, a, n).filter(i => ok(i, b, a)); return p.length ? uno([0], 1, conNuova(b, p[0], n)) : null; };
const cambio = ok => ([a, b]) => { const d = divers(a, b); return d.length === 1 && ok(d[0], a, b) ? uno([0], 1, [...a].map((_, i) => i === d[0] ? [] : [[0, i]])) : null; };
const mezzo = (i, a) => i > 0 && i < a.length - 1;
const falso = S => ([a, b]) => { const r = a.replace(/[aeiou]$/, ''); if (!b.startsWith(r) || !S.includes(b.slice(r.length))) return null; return uno([0], 1, [...b].map((_, i) => i < r.length ? [[0, i]] : [])); };
const scambio = ok => ([a, b]) => { const d = divers(a, b); if (d.length !== 2 || a[d[0]] !== b[d[1]] || a[d[1]] !== b[d[0]] || !ok(d[0], d[1], a)) return null; return uno([0], 1, [...a].map((_, i) => [[0, i === d[0] ? d[1] : i === d[1] ? d[0] : i]])); };
// tre parole, le prime due perdono un pezzo uguale: f(a, b, z) dà il risultato
const bis = (tA, tB, inv) => ([a, b, c]) => { for (let z = 1; z < Math.min(a.length, b.length); z++) { if (a.length + b.length - 2 * z !== c.length) continue; const pa = tA === 'coda' ? a.slice(-z) : a.slice(0, z), pb = tB === 'coda' ? b.slice(-z) : b.slice(0, z); if ((inv ? rov(pa) : pa) !== pb) continue; if (inv && pa === pb) continue; const ra = tA === 'coda' ? a.slice(0, -z) : a.slice(z), rb = tB === 'coda' ? b.slice(0, -z) : b.slice(z); if (ra + rb !== c) continue; return uno([0, 1], 2, [...(tA === 'coda' ? seg(0, 0, a.length - z) : seg(0, z, a.length)), ...(tB === 'coda' ? seg(1, 0, b.length - z) : seg(1, z, b.length))]); } return null; };
const sezioni = (a, b, c) => { // intarsio: lettere di b dentro a, nell'ordine, col minor numero di pezzi
  const m = new Map(), f = (i, j, u) => { if (i === a.length && j === b.length) return u === 0 ? { n: 0, s: '' } : null; const k = i + '.' + j + '.' + u; if (m.has(k)) return m.get(k); let r = null; const k2 = i + j; if (a[i] === c[k2]) { const q = f(i + 1, j, 0); if (q) r = { n: q.n + (u !== 0), s: 'a' + q.s }; } if (i > 0 && b[j] === c[k2]) { const q = f(i, j + 1, 1); if (q && (!r || q.n + (u !== 1) < r.n)) r = { n: q.n + (u !== 1), s: 'b' + q.s }; } m.set(k, r); return r; };
  return a.length + b.length === c.length ? f(0, 0, -1) : null;
};
const daSezioni = s => { let i = 0, j = 0; return [...s].map(x => x === 'a' ? [[0, i++]] : [[1, j++]]); };
const anag = (a, b) => { if (a === b || a.length !== b.length || [...a].sort().join('') !== [...b].sort().join('')) return null; const lib = [...a]; const M = Array(b.length); [...b].forEach((c, i) => { if (a[i] === c) { M[i] = [[0, i]]; lib[i] = ''; } }); [...b].forEach((c, i) => { if (!M[i]) { const k = lib.indexOf(c); lib[k] = ''; M[i] = [[0, k]]; } }); return M; };
const sposta = (a, b, n = 1) => { if (a.length !== b.length || a === b) return null; for (let i = 0; i + n <= a.length; i++) { const r = togli(a, i, n), p = a.slice(i, i + n); for (let j = 0; j <= r.length; j++) if (Math.abs(i - j) > (n === 1 ? 1 : 0) && r.slice(0, j) + p + r.slice(j) === b) { const I = [...a].map((_, k) => k), q = I.splice(i, n); I.splice(j, 0, ...q); return I.map(k => [[0, k]]); } } return null; };
const sill = p => /^[^aeiou]{1,3}[aeiou]$|^[aeiou]$/.test(p);
export const REGOLE = {
  sciarada: P => { const t = P.at(-1), S = P.slice(0, -1); return S.join('') === t ? uno(S.map((_, i) => i), S.length, S.flatMap((w, i) => seg(i, 0, w.length))) : null; },
  incatenata: ([a, b, c]) => { for (let z = 1; z < Math.min(a.length, b.length); z++) if (a.slice(-z) === b.slice(0, z) && a + b.slice(z) === c) return uno([0, 1], 2, [...c].map((_, i) => [...(i < a.length ? [[0, i]] : []), ...(i >= a.length - z ? [[1, i - a.length + z]] : [])])); return null; },
  alterna: ([a, b, c]) => { for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) if (a.slice(0, i) + b.slice(0, j) + a.slice(i) + b.slice(j) === c) return uno([0, 1], 2, [...seg(0, 0, i), ...seg(1, 0, j), ...seg(0, i, a.length), ...seg(1, j, b.length)]); return null; },
  incastro: ([a, b, c]) => { for (let i = 1; i < a.length; i++) if (a.slice(0, i) + b + a.slice(i) === c) return uno([0, 1], 2, [...seg(0, 0, i), ...seg(1, 0, b.length), ...seg(0, i, a.length)]); return null; },
  intarsio: ([a, b, c]) => { const r = sezioni(a, b, c); return r && r.n >= 5 && r.n < 9 && r.s.at(-1) === 'a' ? uno([0, 1], 2, daSezioni(r.s)) : null; },
  zeppa: zeppa(mezzo), agginiz: zeppa(i => i === 0), aggfin: zeppa((i, b) => i === b.length - 1),
  aggestr: ([a, b]) => b.length === a.length + 2 && b.slice(1, -1) === a ? uno([0], 1, [[], ...seg(0, 0, a.length), []]) : null,
  scarto: scarto(mezzo), scariniz: scarto(i => i === 0), scarfin: scarto((i, a) => i === a.length - 1),
  scarestr: ([a, b]) => a.length === b.length + 2 && a.slice(1, -1) === b ? uno([0], 1, seg(0, 1, a.length - 1)) : null,
  scarsill: P => (scarto((i, a) => sill(a.slice(i, i + 2)), 2)(P) || scarto((i, a) => sill(a.slice(i, i + 3)), 3)(P)),
  cambvoc: cambio((i, a, b) => mezzo(i, a) && voc(a[i]) && voc(b[i])), cambcons: cambio((i, a, b) => mezzo(i, a) && !voc(a[i]) && !voc(b[i])), cambiniz: cambio(i => i === 0), cambfin: cambio((i, a, b) => i === a.length - 1 && !'oa ao'.includes(a[i] + b[i])),
  cambgen: cambio((i, a, b) => i === a.length - 1 && ['oa', 'ao'].includes(a[i] + b[i])),
  cambsill: ([a, b]) => { if (a.length !== b.length || divers(a, b).length !== 2) return null; for (let i = 0; i + 1 < a.length; i++) if (a.slice(0, i) === b.slice(0, i) && a.slice(i + 2) === b.slice(i + 2) && sill(a.slice(i, i + 2)) && sill(b.slice(i, i + 2)) && (i === 0 || voc(a[i - 1]))) return uno([0], 1, [...a].map((_, k) => k === i || k === i + 1 ? [] : [[0, k]])); return null; },
  spostamento: ([a, b]) => uno([0], 1, sposta(a, b)),
  scambcons: scambio((i, j, a) => !voc(a[i]) && !voc(a[j])), scambvoc: scambio((i, j, a) => voc(a[i]) && voc(a[j]) && !(i === 0 && j === a.length - 1)), scambestr: scambio((i, j, a) => i === 0 && j === a.length - 1),
  anagramma: ([a, b]) => uno([0], 1, anag(a, b)),
  bifronte: ([a, b]) => a !== b && rov(a) === b ? uno([0], 1, [...a].map((_, i) => [[0, a.length - 1 - i]])) : null,
  bifcapo: ([a, b]) => rov(a.slice(1)) === b ? uno([0], 1, [...b].map((_, i) => [[0, a.length - 1 - i]])) : null,
  bifcoda: ([a, b]) => rov(a.slice(0, -1)) === b ? uno([0], 1, [...b].map((_, i) => [[0, a.length - 2 - i]])) : null,
  palindromo: ([a]) => a.length > 2 && rov(a) === a ? uno([0], 0, [...a].map((_, i) => [[0, a.length - 1 - i]])) : null,
  antipodo: ([a, b]) => a !== b && a[0] + rov(a.slice(1)) === b ? uno([0], 1, [...a].map((_, i) => [[0, i ? a.length - i : 0]])) : null,
  antipinv: ([a, b]) => a !== b && rov(a.slice(0, -1)) + a.at(-1) === b ? uno([0], 1, [...a].map((_, i) => [[0, i < a.length - 1 ? a.length - 2 - i : i]])) : null,
  biscarto: P => bis('capo', 'capo')(P) || bis('coda', 'coda')(P),
  lucchetto: bis('coda', 'capo'), luccrif: bis('coda', 'capo', 1), cerniera: bis('capo', 'coda'),
  estrazione: ([a, b, c]) => { for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) if (a.length > i + j && b.length > i + j && a.slice(0, i) === b.slice(0, i) && a.slice(-j) === b.slice(-j) && a.slice(i, -j) + b.slice(i, -j) === c) return uno([0, 1], 2, [...seg(0, i, a.length - j), ...seg(1, i, b.length - j)]); return null; },
  falsacc: falso(['one', 'ona']), falsdim: falso(['ino', 'ina', 'cino', 'cina', 'hino', 'hina']), falsvez: falso(['etto', 'etta', 'ello', 'ella']),
  bisenso: ([a, b]) => a === b ? uno([0], 1, seg(0, 0, a.length)) : null, accento: ([a, b]) => a === b ? uno([0], 1, seg(0, 0, a.length)) : null,
  indovinello: ([a]) => a ? uno([0], 0, seg(0, 0, a.length)) : null,
};
export const lega = (t, P) => REGOLE[t]?.(P.map(piana)) || null;
// 4 / 3 = 7
export const diagramma = (t, P) => { const n = P.map(w => piana(w).length); if (['indovinello', 'bisenso', 'accento', 'palindromo'].includes(t)) return `${n[0]}`; return ALTRE3.has(t) ? `${n.slice(0, -1).join(' / ')} = ${n.at(-1)}` : n[0] === n[1] ? `${n[0]}` : n.join(' / '); };
export const ALTRE3 = new Set(['sciarada', 'incatenata', 'alterna', 'incastro', 'intarsio', 'biscarto', 'lucchetto', 'luccrif', 'cerniera', 'estrazione']);
