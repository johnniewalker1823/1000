// Vite simulate: node prova.mjs [quante]. Ogni riga è un modo di fare; si vince se i soldi bastano fino a 90 anni E i ricordi sono abbastanza.
import * as R from './regole.js'; import { rng } from '../../js/util.js'; import { PROPOSTE, VITA } from './eventi.js';
const N = +process.argv[2] || 400;
const VERE = ['fondo', 'bottega', 'isolare'];
// scelte di vita: quanti ricordi si vogliono; si prende ciò che costa poco per ricordo
const vita = (soglia, o = {}) => (s, a, O) => {
  if (a.q === 'p') return VERE.includes(a.id) ? 'si' : 'no'; const v = O.filter(x => !x.off);
  if (a.id === 'stato') return 'no'; if (a.id === 'borsa') return 'no'; if (a.id === 'assic') return 'si'; if (a.id === 'corso') return v.find(x => x.k === 'si') ? 'si' : 'no'; if (a.id === 'casa') return v.find(x => x.k === 'si') && R.rata(s) < R.costa(s, .52) ? 'si' : 'no';
  if (a.id.startsWith('tenore')) return soglia === 2 && a.id === 'tenore2' && s.ric < R.LIV[s.liv].ric * .45 && R.fino(s) > 82 ? 'tanto' : 'giusto'; const costo = x => a.id === 'figlio' && x.k === 'si' ? 12 : a.id === 'vicino' && x.k === 'si' ? 9 : a.id === 'amico' && x.k === 'si' ? 1.5 : (x.c || 0);
  const dovuti = R.LIV[s.liv].ric * Math.min(1, (s.t + 40) / 440), sg = soglia === 2 ? s.ric < dovuti ? 5 : 1 : soglia; let b = v.find(x => x.k === 'no') || v[0]; for (const x of v) if ((x.r || 0) * sg - costo(x) > (b.r || 0) * sg - costo(b)) b = x; return b.k; };
// guarda quanti ricordi mancano, quanti ne possono ancora arrivare e quanto avanza
const bravo = (s, a, O) => { const L = R.LIV[s.liv], manca = L.ric - s.ric, resta = Object.values(VITA).filter(e => e.eta > 25 + s.t / 12).reduce((q, e) => q + Math.max(0, ...e.o.map(x => x.r || 0)), 0) + (s.figlio !== null && !s.fatti.studi ? 3 : 0); if (a.id === 'tenore2') return manca > resta * .75 ? 'tanto' : 'giusto'; const u = manca <= 0 ? .3 : Math.max(1.2, 6 * manca / Math.max(1, resta) - .6); return vita(R.fino(s) > 95 + s.t / 12 ? Math.max(u, 3) : u)(s, a, O); };
const fonte = pref => (s, F) => { const v = F.filter(x => !x.off); return (v.find(x => x.k === pref && x.tutto) || v.find(x => x.tutto && x.k && x.k < 3) || v.find(x => x.k === 3) || v[0]).k; };
const statico = (p, m = 'resta') => ({ piano: s => s.ap > 2 ? p : null, merc: () => m });
// riserva di n mesi nel barattolo, il resto in Borsa; dopo «calma» anni si sposta piano verso lo Stato
const paziente = (n, calma = 99) => ({ merc: () => 'resta', piano: s => { if (s.ap < 3 || s.t % 24) return null; const T = R.mesi(s, R.tutto(s)), a = Math.min(10, Math.ceil(n / T * 10)), e = 25 + s.t / 12, st = e > calma ? Math.min(6, Math.round((e - calma) * .7)) : 0; return [a, Math.min(st, 10 - a), Math.max(0, 10 - a - st)]; } });
const B = {
  'fermo (sempre no, tutto nel barattolo)': { v: (s, a, O) => (a.q === 'm' ? 'resta' : (O.find(x => x.k === 'no' || x.k === 'giusto') || O[0]).k), merc: () => 'resta' },
  'a caso': { caso: 1 },
  'discreto: una scelta su quattro a caso, divide 2-3-5': { v: (s, a, O) => R.dado(s, s.t) < .25 ? (L => L[Math.floor(R.dado(s, s.t + 999) * L.length)].k)(O.filter(x => !x.off)) : vita(2)(s, a, O), ...statico([2, 3, 5]) },
  'sempre il primo tasto': { v: (s, a, O) => O.find(x => !x.off).k, merc: s => R.scelte(s)[0].k },
  'prende ciò che costa di più': { v: (s, a, O) => O.filter(x => !x.off).sort((x, y) => (y.c || 0) - (x.c || 0))[0].k, ...statico([2, 3, 5]) },
  'accetta ogni proposta, poi bene': { v: (s, a, O) => a.q === 'p' ? O.find(x => !x.off).k : vita(2)(s, a, O), ...paziente(6) },
  'rifiuta ogni proposta, poi bene': { v: (s, a, O) => a.q === 'p' ? 'no' : vita(2)(s, a, O), ...paziente(6) },
  'vita buona, soldi nel barattolo': { v: vita(2), merc: () => 'resta' },
  'vita buona, tutto allo Stato': { v: vita(2), ...statico([2, 8, 0]) },
  'insegue ciò che è salito': { v: vita(2), merc: (s) => s.att.id === 'euforia' ? 'tutto' : 'vendi', piano: s => { if (s.ap < 3 || s.t % 12) return null; const b = R.da(s, 12), t = R.da(s, 12, R.ST); return b > t && b > 0 ? [1, 0, 9] : t > 0 ? [1, 9, 0] : [9, 1, 0]; } },
  'vende quando crolla': { v: vita(2), merc: s => { if (s.att.id === 'panico') { s.fuori = s.t; return 'vendi'; } return 'resta'; }, piano: s => s.ap > 2 && (!s.fuori || s.t - s.fuori > 36 && R.picco(s) > -.05) ? (s.fuori = 0, [2, 3, 5]) : null },
  'tutto in Borsa, niente riserva': { v: vita(2), ...statico([0, 0, 10]) },
  'divide 2-3-5 e tiene': { v: vita(2), ...statico([2, 3, 5]) },
  'paziente: riserva di 6 mesi e Borsa': { v: vita(2), ...paziente(6) },
  'paziente: riserva di 3 mesi e Borsa': { v: vita(2), ...paziente(3) },
  'paziente, più calmo dopo i 57': { v: vita(2), ...paziente(6, 57) },
  'paziente avaro (pochi ricordi)': { v: vita(.3), ...paziente(6) },
  'paziente che non rinuncia a niente': { v: (s, a, O) => { const w = vita(9)(s, a, O); return a.id.startsWith('tenore') ? 'tanto' : w; }, ...paziente(6) },
  'bravo: riserva, conta i ricordi': { v: (s, a, O) => a.id === 'tenore2' && R.fino(s) > 80 ? 'tanto' : bravo(s, a, O), ...paziente(3, 61) },
  ...Object.fromEntries([['casa', 'si'], ['casa', 'no'], ['assic', 'no'], ['figlio', 'si'], ['figlio', 'no'], ['corso', 'no'], ['vicino', 'si'], ['vicino', 'no'], ['fondo', 'no'], ['bottega', 'no'], ['isolare', 'no'], ['tenore', 'poco'], ['tenore', 'tanto']].map(([id, k]) => [`   come sopra, ma ${id}: sempre ${k}`, { v: (s, a, O) => a.id === id && O.find(x => x.k === k && !x.off) ? k : bravo(s, a, O), ...paziente(3, 61) }])) };
if (process.argv[1].endsWith('prova.mjs')) for (const liv of ['facile', 'medio', 'difficile']) { console.log('\n' + liv + '\n' + 'vince  soldi  ricordi  mediana-età  peggiore-10%  ricordi-medi  stelle  truffe');
  for (const [n, b] of Object.entries(B)) { let w = 0, a = 0, q = 0, st = 0, tr = 0, rc = 0; const E = [];
    for (let k = 0; k < N; k++) { const r = rng(k * 7919 + 13), s = R.nuova(r, liv, k % 4); gioca(s, b, r); const e = R.esito(s); if (e.stelle === 3) w++; if (e.soldi) a++; if (e.ricordi) q++; st += e.stelle; rc += s.ric; tr += s.pers.tr; E.push(e.fino); }
    E.sort((x, y) => x - y); const pc = x => (x / N * 100).toFixed(0).padStart(4) + '%'; console.log(pc(w), ' ', pc(a), ' ', pc(q), '  ', E[N >> 1].toFixed(0).padStart(6), '     ', E[N / 10 | 0].toFixed(0).padStart(5), '      ', (rc / N).toFixed(1).padStart(5), '      ', (st / N).toFixed(1), '  ', (tr / N).toFixed(1).padStart(5), ' ', n); } }
export function gioca(s, b, r) { let g = 0; while (!s.fine && g++ < 9e3) { if (s.manca) { const F = R.fonti(s); R.prendiDa(s, b.caso ? r.pick(F.filter(x => !x.off)).k : fonte(1)(s, F)); continue; }
  if (s.att) { const O = R.scelte(s); let k = b.caso ? r.pick(O.filter(x => !x.off)).k : s.att.q === 'g' ? 'paga' : s.att.q === 'm' ? b.merc(s) : b.v(s, s.att, O); if (O.find(x => x.k === k)?.off) k = (O.find(x => x.k === 'no') || O.find(x => !x.off)).k; R.scegli(s, k); continue; }
  if (b.caso ? s.t % 36 === 0 && s.ap > 2 : b.piano) { let p; if (b.caso) { const x = r.int(0, 10), y = r.int(0, 10 - x); p = [x, y, 10 - x - y]; } else p = b.piano(s); if (p && p.join() !== s.piano.join()) R.piano(s, p); }
  R.un_mese(s); } if (g > 8999) throw Error('non finisce ' + JSON.stringify(s.att)); }
// A parità di vita: 25 monete al mese (rivalutate con i prezzi) per quarant'anni, senza imprevisti, da ogni semestre di partenza. Quanti mesi di vita valgono alla fine?
if (process.argv[1].endsWith('prova.mjs')) {
  const Q = R.PARTENZE, PZ = R.PZ, K = 1 - R.SPOSTA, F = {
    'tutto nel barattolo': () => [1, 0, 0], 'tutto allo Stato': () => [0, 1, 0], 'tutto in Borsa e pazienza': () => [0, 0, 1], 'divide 2-3-5 e tiene': () => [.2, .3, .5], 'a caso, ogni anno': (i, t, p, r) => { if (t % 12) return p; const a = r(), b = r() * (1 - a); return [a, b, 1 - a - b]; },
    'insegue ciò che è salito nell’ultimo anno': (i, t, p) => { if (t % 12) return p; const b = R.BT[i] / R.BT[i - 12], s = R.ST[i] / R.ST[i - 12]; return b > s && b > 1 ? [0, 0, 1] : s > 1 ? [0, 1, 0] : [1, 0, 0]; },
    'vende dopo −20%, rientra dopo +50% in tre anni': (i, t, p) => { let k = 0; for (let j = i - 36; j <= i; j++) k = Math.max(k, R.BT[j]); return R.BT[i] / k < .8 ? [0, 1, 0] : p[2] || !t || R.BT[i] / R.BT[i - 36] > 1.5 ? [0, 0, 1] : p; },
    'vende dopo −20%, rientra al nuovo massimo': (i, t, p) => { let k = 0; for (let j = i - 36; j <= i; j++) k = Math.max(k, R.BT[j]); return R.BT[i] / k < .8 ? [0, 1, 0] : p[2] || !t || R.BT[i] >= k ? [0, 0, 1] : p; } }, U = {};
  for (const [n, f] of Object.entries(F)) U[n] = Q.map(i0 => { const r = rng(i0); let V = [0, 0, 0], p = [0, 0, 1]; for (let t = 0; t <= R.MESI; t++) { const i = i0 + t; if (t) { V[1] *= R.ST[i] / R.ST[i - 1]; V[2] *= R.BT[i] / R.BT[i - 1]; } const q = f(i, t, p, r); if (q.join() !== p.join()) { const T = V[0] + V[1] + V[2], W = q.map(x => x * T), c = (Math.max(0, V[1] - W[1]) + Math.max(0, V[2] - W[2])) * (1 - K); V = W.map(x => T ? x * (1 - c / T) : 0); p = q; } for (let k = 0; k < 3; k++) V[k] += p[k] * .25 * PZ[i] / PZ[i0]; } return (V[0] + V[1] + V[2]) / (PZ[i0 + R.MESI] / PZ[i0]); });
  const bs = U['tutto in Borsa e pazienza'], sort = L => [...L].sort((a, b) => a - b); console.log(`\nA parità di vita, ${Q.length} partenze dal 1926 al 1986 (120 mesi versati)\nmediana  peggiore  migliore  batte la Borsa tenuta`); for (const [n, L] of Object.entries(U)) { const o = sort(L); console.log(o[o.length >> 1].toFixed(0).padStart(6), o[0].toFixed(0).padStart(9), o.at(-1).toFixed(0).padStart(9), (L.filter((x, i) => x > bs[i] + .01).length / L.length * 100).toFixed(0).padStart(9) + '%', '     ', n); }
}
