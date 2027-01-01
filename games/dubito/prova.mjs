// node games/dubito/prova.mjs [partite]: quanto vince a Tokyo chi legge i caratteri, chi fa solo i conti, chi va a caso
import { DUBITA, sorteggia, dichiara, dubbio, ricorda, Lettore, PR, conviene } from './caratteri.js';
const N = +process.argv[2] || 3000, dado = s => { const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = f() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }; return f; };
function partita(chi, n, lv, seme) {
  const r = dado(seme), C = [null, ...sorteggia(r, n)], V = Array(n + 1).fill(5), L = new Lettore(n + 1, lv, chi === 'lettore'), ing = Array.from({ length: n + 1 }, () => ({})), O = Array.from({ length: n + 1 }, () => ({})), tira = () => { let x = r(); for (let i = 0; i < 21; i++) if ((x -= PR[i]) < 0) return i; return 20; }, dopo = i => { do i = (i + 1) % (n + 1); while (!V[i]); return i; };
  let t = r() * (n + 1) | 0, da = -1, visti = 0; while (V[0] && V.slice(1).some(Boolean)) {
    const v = tira(), k = dopo(t); let d = t ? dichiara(C[t][0], v, da, lv, r) : chi === 'caso' ? Math.min(20, Math.max(v > da ? v : da + 1, da + 1 + (r() * 3 | 0))) : chi === 'conti' || chi === 'lettore' ? L.dico(k, v, da, ing[k][0]) : v > da ? v : da + 1;
    const dub = k ? r() < dubbio(C[k][1], d, da, ing[k][t], lv, O[k][t]) : d === 20 || (chi === 'caso' ? r() < .4 : chi === 'onesto' ? conviene(d, da) : chi === 'crede' ? false : chi === 'dubita' ? true : L.dubito(t, d, da)); if (k) L.reagisce(k, d, da, ing[k][t], dub);
    (dub ? V.map((_, i) => i) : [k]).forEach(i => { if (i && i !== t) { ricorda(O[i][t] ||= {}, d, da, v); } });
    if (dub || !k) { if (t) { L.visto(t, v, d, da); visti++; } } if (!dub) { ing[k][t] = v < d; da = d; t = k; continue; }
    const p = v >= d ? k : t; V[p] = Math.max(0, V[p] - (d === 20 ? 2 : 1)); da = -1; t = V[p] ? p : dopo(p);
  } return [V[0] > 0, visti];
}
for (const n of [2, 3, 5]) for (const lv of [0, 1, 2]) console.log(n, 'avversari, livello', lv, ['lettore', 'conti', 'onesto', 'caso', 'crede', 'dubita'].map(c => { let w = 0, k = 0; const M = N; for (let i = 0; i < M; i++) { const [a, b] = partita(c, n, lv, i * 7919 + 13); w += a; k += b; } return `${c} ${(w / M * 100).toFixed(0)}% (${(k / M).toFixed(0)} viste)`; }).join(' · '));
// la stessa dichiarazione (5-5 dopo 6-2), fatta da chi ha sempre mentito con le coppie, da chi non l'ha mai fatto, e da chi non si conosce
for (const lv of [0, 1, 2]) console.log('livello', lv, 'quanto si dubita di un 5-5:', [['sconosciuto', null], ['ha mentito 5 volte con le coppie', 1], ['con le coppie ha sempre detto il vero', 0]].map(([t, x]) => { const m = {}; if (x !== null) for (let i = 0; i < 5; i++) ricorda(m, 17, 9, x ? 3 : 18); const K = Object.keys(DUBITA); return `${t} ${(K.reduce((a, k) => a + dubbio(k, 18, 10, 0, lv, m), 0) / K.length * 100).toFixed(0)}%`; }).join(' · '));
