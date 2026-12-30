// Confronto fra la frase sentita e quella rifatta. Nessun suono va insegnato prima: contano le distanze dentro la frase, non il valore assoluto.
// R, F: [{ t, d }] in ordine di tempo; d: misura compatta (js/bocca.js). su: { tempo, timbro, nota, durata }
import { c, compatto } from '../beatbox/misure.js'; import { colpi, gradini, analizza, luceAttacco } from '../../js/bocca.js';
const { abs, max, min, log2, round, sign } = Math, med = L => { if (!L.length) return null; const S = [...L].sort((a, b) => a - b), n = S.length >> 1; return S.length % 2 ? S[n] : (S[n - 1] + S[n]) / 2; };
export const LIM = { largo: { tempo: .1, timbro: 1.35, nota: 1.2, durata: 1.2 }, giusto: { tempo: .08, timbro: 1.15, nota: .9, durata: .95 }, stretto: { tempo: .05, timbro: .85, nota: .55, durata: .65 } };
// appaia i colpi in ordine, con la minima spesa
function appaia(R, F, da, k, tol) {
  const n = R.length, m = F.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), W = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); for (let i = 1; i <= n; i++) { D[i][0] = i; W[i][0] = 1; } for (let j = 1; j <= m; j++) { D[0][j] = j * .8; W[0][j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { const u = abs(F[j - 1].t - (da + R[i - 1].t * k)) / tol, s = D[i - 1][j - 1] + min(2.4, u * u * .35), a = D[i - 1][j] + 1, b = D[i][j - 1] + .8; const q = min(s, a, b); D[i][j] = q; W[i][j] = q === s ? 0 : q === a ? 1 : 2; }
  const C = []; let i = n, j = m; while (i || j) { const w = i && j ? W[i][j] : i ? 1 : 2; if (w === 0) { C.push([i - 1, j - 1]); i--; j--; } else if (w === 1) i--; else j--; } return { C: C.reverse(), costo: D[n][m] };
}
export function giudica(R, F, { sev = 'giusto', su = { tempo: 1, timbro: 1 } } = {}) {
  const L = LIM[sev]; if (!F.length) return { vuoto: 1, H: R.map(() => ({ manca: 1, ok: 0 })), piu: [], quota: 0, ok: false };
  let best = null; const passo = med(R.slice(1).map((r, i) => r.t - R[i].t)) || .4; for (const k of [1, .92, 1.09, .84, 1.19]) for (let j = 0; j < min(3, F.length); j++) for (let i = 0; i < min(2, R.length); i++) { const da = F[j].t - R[i].t * k, a = appaia(R, F, da, k, max(.1, passo * .4)); a.costo += abs(k - 1) * 2 + i * .3; if (!best || a.costo < best.costo) best = { ...a, da, k }; }
  // si toglie ciò che dipende dal telefono o da chi parte un po' prima: resta la distanza fra i colpi
  for (let g = 0; g < 3; g++) { const C = best.C; if (C.length < 2) break; const P = []; for (let a = 0; a < C.length; a++) for (let b = a + 1; b < C.length; b++) { const dr = R[C[b][0]].t - R[C[a][0]].t; if (dr > .15) P.push((F[C[b][1]].t - F[C[a][1]].t) / dr); } const k = max(.75, min(1.33, med(P) || best.k)), da = med(C.map(([i, j]) => F[j].t - R[i].t * k)), a = appaia(R, F, da, k, max(.1, passo * .4)); best = { ...a, da, k }; }
  const { C, da, k } = best, H = R.map(() => ({ manca: 1, ok: 0 })), usati = new Set();
  // timbro: retta robusta fra scuro e chiaro
  const lu = d => log2(max(60, d.testa || d.chiaro)), X = C.map(([i, j]) => [lu(R[i].d), lu(F[j].d)]), P = []; for (let a = 0; a < X.length; a++) for (let b = a + 1; b < X.length; b++) if (abs(X[a][0] - X[b][0]) > .8) P.push((X[b][1] - X[a][1]) / (X[b][0] - X[a][0])); const pend = P.length ? med(P) : 1, b = max(.5, min(1.4, pend)), a0 = med(X.map(([x, y]) => y - b * x)) || 0;
  const N = C.filter(([i, j]) => c(R[i].d, 'nota') && c(F[j].d, 'nota') && R[i].intona), dn = med(N.map(([i, j]) => F[j].d.nota - R[i].d.nota)) || 0;
  for (const [i, j] of C) {
    const r = R[i], f = F[j], h = H[i] = { j, ok: 1, s: [] }; usati.add(j); h.dt = f.t - (da + r.t * k);
    if (abs(h.dt) > L.tempo) { h.tempo = sign(h.dt); if (su.tempo) { h.ok = 0; h.s.push(h.dt > 0 ? 'in ritardo' : 'in anticipo'); } }
    const q = lu(f.d) - (a0 + b * lu(r.d)); h.lu = q; if (abs(q) > L.timbro) { h.timbro = sign(q); if (su.timbro) { h.ok = 0; h.s.push(q > 0 ? 'più chiaro' : 'più scuro'); } }
    if (r.intona && su.nota) { if (!c(f.d, 'nota')) { h.ok = 0; h.s.push('senza una nota'); } else { let g = f.d.nota - r.d.nota - dn; if (abs(abs(g) - 12) < 1) g -= 12 * sign(g); h.nt = g; if (abs(g) > L.nota) { h.ok = 0; h.s.push(g > 0 ? 'più acuto' : 'più grave'); } } }
    const spazio = r.intona ? 1e9 : (R[i + 1] ? (R[i + 1].t - r.t) * k * 1000 : 1e9), e = log2(min(f.d.durata, spazio) / min(r.d.durata * (r.intona ? k : 1), spazio)); h.du = e; if (su.durata && (r.d.durata > 170 || f.d.durata > 260) && abs(e) > L.durata) { h.ok = 0; h.s.push(e > 0 ? 'più lungo' : 'più corto'); }
  }
  const piu = F.map((_, j) => j).filter(j => !usati.has(j)), quota = max(0, H.filter(h => h.ok).length - piu.length * .5) / R.length, piatto = su.timbro && P.length > 1 && pend < .28;
  return { H, piu, quota, k, da, vel: 1 / k, trasporto: dn, piatto, ok: !piatto && quota >= (sev === 'largo' ? .74 : sev === 'giusto' ? .78 : .82) && (!su.tempo || abs(k - 1) < .2) };
}
const ORD = ['primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono', 'decimo', 'undicesimo', 'dodicesimo'];
export const nomeColpo = (i, n) => i === n - 1 && n > 3 ? 'L’ultimo colpo' : 'Il ' + (ORD[i] || (i + 1) + '°') + ' colpo';
// le frasi da dire, le più importanti per prime
export function parole(g) {
  if (g.vuoto) return ['Non ho sentito niente.']; const n = g.H.length, S = []; if (g.piatto) S.push('Fra colpi scuri e colpi chiari c’è poca differenza: esagerala.'); if (g.vel > 1.09) S.push(`Hai corso: ${round((g.vel - 1) * 100)}% più svelto.`); else if (g.vel < .92) S.push(`Hai rallentato: ${round((1 - g.vel) * 100)}% più lento.`);
  const M = g.H.map((h, i) => [h, i]).filter(q => q[0].manca).map(q => q[1]); if (M.length) S.push(M.length === 1 ? nomeColpo(M[0], n) + ' manca.' : `Mancano ${M.length} colpi.`); if (g.piu.length) S.push(g.piu.length === 1 ? 'C’è un colpo in più.' : `Ci sono ${g.piu.length} colpi in più.`);
  g.H.map((h, i) => [h, i]).filter(q => q[0].s?.length).sort((a, b) => b[0].s.length - a[0].s.length || abs(b[0].dt) - abs(a[0].dt)).forEach(([h, i]) => S.push(`${nomeColpo(i, n)} era ${h.s.length > 1 ? h.s.slice(0, -1).join(', ') + ' e ' + h.s.at(-1) : h.s[0]}.`)); return S;
}
// dall'audio ai colpi misurati. note: la frase ha note tenute, quindi un cambio di nota senza staccare è un colpo nuovo
export function senti(x, sr, { fondo, stanza, note, t0 = 0 } = {}) {
  const O = [], uno = (a, b) => { const d = analizza(x, sr, a, b, { fondo, stanza }); return d && d.durata > 12 ? d : null; }; for (const t of colpi(x, sr, { fondo }).T) { let P = [[t.a, t.b]]; const d = uno(t.a, t.b); if (!d) continue; if (note && d.durata > 200) { const lu = d.note.length * d.passo, G = gradini(d.note, d.passo).filter((g, i, A) => g - (A[i - 1] || 0) > .11 && lu - g > .11); if (G.length) { const K = [t.a, ...G.map(g => t.a + d.da + g), t.b]; P = K.slice(1).map((k, i) => [K[i], k]); } } for (const [a, b] of P) { const e = P.length > 1 ? uno(a, b) : d; if (!e) continue; const q = compatto(e); q.testa = luceAttacco(x, sr, a) || e.chiaro; O.push({ t: t0 + a + (e.da || 0), a, b, d: q }); } } return O;
}
