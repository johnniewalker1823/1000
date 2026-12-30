// Le regole, senza disegno. Ispirate all'asta delle note della tv:
// Name That Tune, «Bid-a-Note» (https://en.wikipedia.org/wiki/Name_That_Tune): si offre a turno sempre meno note, l'asta finisce quando uno sfida l'altro o quando si arriva a una nota; chi sbaglia dà il punto all'altro; vince chi arriva a tre.
// Sarabanda, «Asta musicale» (https://it.wikipedia.org/wiki/Sarabanda_(programma_televisivo)): prima dell'asta un indizio, si parte da dieci note al massimo, e chi apre non può passare. In finale sette motivi in trenta secondi.
// Nostre: i titoli si scelgono da un elenco, i premi, la prima prova, che in finale un errore chiuda il brano.
import { BRANI } from './brani.js';
import { INDIZI } from './indizi.js';
import { bravura, GENTE_TV } from '../../js/studio.js';
export const PRIMA = 6, MASSIMO = 10, PUNTI = 3, FINALE = 7, SECONDI = 30, PREMI = { prima: 500, asta: 1000, finale: 2000, tutte: 50000 };
export const LIVELLI = [{ piu: 4, vario: 3, sim: 0 }, { piu: 1.6, vario: 2.4, sim: 1 }, { piu: 0, vario: 1.5, sim: 1 }];
// quante note servono perché l'inizio non sia uguale a quello di un'altra melodia dell'elenco (altezze relative e durate)
const firma = b => b.n.map(([m, d], i, a) => { const p = a[i - 1]; return p ? `${m === null || p[0] === null ? 'r' : m - p[0]}/${(d / p[1]).toFixed(1)}` : '.'; });
const F = BRANI.map(firma), NOTO = { bambini: 0, natale: 1, inni: 1, popolari: 1, opera: 1, classica: 2 };
export const note = b => b.n.filter(x => x[0] !== null).length;
export const SERVE = BRANI.map((b, i) => { let n = 2; for (; n < note(b); n++) { const p = F[i].slice(0, n).join(); if (!F.some((q, j) => j !== i && q.slice(0, n).join() === p)) break; } return Math.min(9, n + NOTO[b.g]); });
export const indizio = b => INDIZI[b.t];
const gauss = r => r() + r() + r() - 1.5;
// un avversario davanti a una melodia: la conosce o no, e dopo quante note la riconosce davvero
export const orecchio = (id, serve, lv, r) => { const L = LIVELLI[lv], sa = r() < Math.min(.96, bravura(id, 'musica', lv) + .2); return { sa, da: Math.max(1, Math.round(serve + L.piu + gauss(r) * L.vario + (sa ? 0 : 5))) }; };
// nell'asta l'indizio aiuta; chi rischia offre meno note di quelle che gli servono, chi è prudente si ferma prima
export const soglia = (id, o, r) => Math.max(1, Math.min(MASSIMO, Math.round(o.da - 2 + (.45 - GENTE_TV[id].rischio) * 7 + (r() - .5))));
export const offre = (cur, th, r) => { const m = cur ? cur - 1 : MASSIMO; if (m < 1) return 0; if (m < th) return cur ? 0 : MASSIMO; return Math.max(th, m - Math.floor(r() * 3)); };
export const indovina = (o, n, r) => { const s = o.da - 2; return r() < Math.max(1 / 6, n >= s ? .95 : .95 * .6 ** (s - n)); };
// i titoli fra cui scegliere: dallo stesso gruppo quando il livello lo chiede
export const scelte = (i, quanti, lv, r) => { const P = BRANI.map((_, j) => j).filter(j => j !== i), s = r.shuffle(P.filter(j => BRANI[j].g === BRANI[i].g)), a = r.shuffle(P.filter(j => BRANI[j].g !== BRANI[i].g)), n = LIVELLI[lv].sim ? quanti - 1 : Math.floor(quanti / 2) - 1, q = s.slice(0, n); return r.shuffle([i, ...q, ...a.slice(0, quanti - 1 - q.length)]); };
// l'asta: l'indizio deve valere per tutti i titoli fra cui si sceglie, altrimenti da solo dà la risposta e le note non servono più.
// me e P: { k, t, a autore, e epoca, g genere }. Prima si trovano i titoli compatibili, poi si scrive l'indizio.
const chi = L => L.length === 1 ? L[0] : L.slice(0, -1).join(', ') + ' o ' + L.at(-1);
export function asta(me, P, n, nomi, r) {
  const visti = new Set([me.t.toLowerCase()]), A = r.shuffle(P.filter(x => { const t = x.t.toLowerCase(); return x.k !== me.k && !visti.has(t) && visti.add(t); })), suoi = me.a ? A.filter(x => x.a === me.a) : [], fuori = (q, ind) => ({ op: r.shuffle([me.k, ...q.slice(0, n - 1).map(x => x.k)]), ind });
  if (nomi && suoi.length >= n - 1) { const e = me.e ? suoi.filter(x => x.e === me.e) : []; return e.length >= n - 1 ? fuori(e, { g: me.g, e: me.e, a: me.a }) : fuori(suoi, { a: me.a }); }
  let C = A.filter(x => x.g === me.g && x.e === me.e), e = me.e; if (C.length < n - 1) { C = A.filter(x => x.g === me.g); e = ''; } let g = me.g; if (C.length < n - 1) { C = A; g = ''; }
  if (!nomi || !me.a) return fuori(C, { g, e });
  const per = {}; for (const x of C) if (x.a) (per[x.a] ||= []).push(x); const mie = per[me.a] || []; delete per[me.a]; const L = r.shuffle(Object.values(per)).sort((a, b) => Math.min(3, b.length) - Math.min(3, a.length)).slice(0, 12); r.shuffle(L); let q = mie.slice(0, 2), N = [me.a]; for (const z of L.sort((a, b) => Math.min(2, b.length) - Math.min(2, a.length))) { if (q.length >= n - 1) break; q = q.concat(z.slice(0, 2)); N.push(z[0].a); }
  return q.length < n - 1 ? fuori(C, { g, e }) : fuori(q, { g, e, a: chi(r.shuffle(N)) });
}
export const GRUPPI = { classica: 'Musica classica', opera: 'Dall’opera o dal balletto', natale: 'Un canto di Natale', bambini: 'Una canzone per bambini', popolari: 'Un canto popolare o un inno', inni: 'Un canto popolare o un inno' };
export const frase = i => { const c = [i.g, i.e].filter(Boolean).join(', '); return (c ? c + '. ' : '') + (i.a ? (/ o /.test(i.a) ? 'È di ' : c ? 'È di ' : 'Una canzone di ') + i.a + '.' : c ? '' : 'Può essere una qualunque.'); };
