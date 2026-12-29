// Ogni esercizio è una fila di passi, fatta tutta di dati:
// { t: 'di', x, z: secondi di silenzio dopo, att: 1 = si va avanti solo toccando }
// { t: 'dove', x, ok: 0-3, si: spiegazione }  si risponde con un quarto di schermo
// { t: 'quale', x, O, ok, si }                si sceglie
// { t: 'fatto', x, O }                        si sceglie senza giusto e sbagliato
// { t: 'silenzio', x, S: secondi, Q: quando chiedere «dove sei?» }
import { GENTE, inn, DOVE, componi, luogo, cosa, attributo, muovi, chiedibili, parte } from './luoghi.js';
import { CASI, CODE, QUADERNI, GENERALE, COLLOQUIO, MISTERI } from './testi.js';
const Su = s => s[0].toUpperCase() + s.slice(1), di = (x, z = 2.5, o = {}) => ({ t: 'di', x, z, ...o });
const quale = (r, x, O, si, o = {}) => { const M = r.shuffle([...O]); return { t: 'quale', x, O: M, ok: M.indexOf(O[0]), si, ...o }; };
const dove = (c, L, k) => ({ t: 'dove', x: `Da che parte ${/^(le|gli|i|tre|delle) /.test(cosa(L.id, c.id).il) ? 'sono' : 'è'} ${cosa(L.id, c.id).il}?`, ok: k, si: `${DOVE[k]}.` });
const chiede = q => { const [a, b] = [q.d, q.ok]; return [a, [b, ...q.O.filter(o => o !== b)], `${q.frase}.`]; };
// la descrizione del luogo; con quanti > 0 si dicono anche le qualità
export function racconta(L, conQ = 0, senza = 0) {
  const l = luogo(L.id), P = [di(`Sei ${inn(l)}. ${l.x}`, 4)]; if (senza) return P;
  for (const c of L.cose) { const k = cosa(L.id, c.id), pl = /^(delle|tre) /.test(k.un); P.push(di(`${DOVE[c.d]}, ${c.v > 1 ? 'nella stessa direzione ma più lontano' : 'a pochi passi'}, ${pl ? 'ci sono' : 'c’è'} ${k.un}.`, conQ ? 1.5 : 3.5)); for (let i = 0; i < conQ; i++) P.push(di(attributo(L.id, c, i).frase + '.', 3.5)); }
  return P;
}
export function raccogli(cerco, quanti = 3) { const P = [di('Fermati in piedi, a un passo dal posto dove ti siederai. Resta così per il tempo di un Padre nostro.', 22), di('Ora siediti, e trova una posizione che puoi tenere.', 8), di(`Quello che cerchi: ${cerco.toLowerCase()}. Dillo una volta, dentro di te.`, 8)]; [35, 50, 70].slice(0, quanti).forEach((S, i) => P.push({ t: 'silenzio', x: ['Resta con quello che cerchi. Se la mente va altrove, tocca, e torna.', 'Ancora. Torna ogni volta che serve, senza rimproverarti.', 'L’ultima volta, un po’ più a lungo.'][i], S, i })); return P; }
export function posto(r, lv) {
  const P = [], tutti = []; for (let g = 0; g < 3; g++) { const L = componi(r, Math.min(7, 3 + (lv >> 1) + (g > 1 && lv > 2 ? 1 : 0))), io = { x: 0, y: 0, g: 0 }; tutti.push(L); P.push(...racconta(L), di('Tieni tutto al suo posto.', 3)); let chiesto = '';
    for (let k = 0; k < 4; k++) { const m = lv < 2 ? k ? 1 : 0 : Math.min(3, 1 + (lv > 5 && k > 1 ? 1 : 0)); for (let j = 0; j < m; j++) P.push(di(muovi(r, L, io, lv), 2)); let C = chiedibili(L, io); if (!C.length) { P.push(di('Girati verso destra, di un quarto di giro.', 2)); io.g = (io.g + 1) % 4; C = chiedibili(L, io); } if (!C.length) { P.push(di('Torna al punto da cui sei partito, e guarda come all’inizio.', 3)); io.x = io.y = io.g = 0; C = chiedibili(L, io); } const D = C.filter(c => c[0].id !== chiesto && c[0].id !== io.ora), [c, d] = r.pick(D.length ? D : C); chiesto = c.id; P.push(dove(c, L, d)); }
    if (g < 2) P.push(di('Lascia andare questo posto. Ne arriva un altro.', 3)); }
  P.luogo = tutti.at(-1); return P;
}
export function sensi(r, lv) {
  const n = Math.min(6, 3 + (lv >> 1)), L = componi(r, n), P = [...racconta(L, 2), di('Aggiungi tu una cosa che qui non è stata detta: un odore. Quando l’hai, tocca.', 0, { att: 1 }), di('Fermati dove stai meglio. Resta un momento.', 14)]; const Q = L.cose.flatMap(c => [0, 1].map(k => attributo(L.id, c, k)));
  for (const q of r.shuffle(Q).slice(0, Math.min(8, n * 2))) P.push(quale(r, ...chiede(q))); P.push({ t: 'fatto', x: 'E l’odore che hai aggiunto tu: è ancora lì?', O: ['Sì, uguale', 'Sì, ma è cambiato', 'Non lo trovo più'] }); P.luogo = L; return P;
}
export function scena(r, lv) {
  const P = [], io = { x: 0, y: 0, g: 0 }, L = componi(r, Math.min(5, 3 + (lv >> 1))), F = r.shuffle([...GENTE]).slice(0, Math.min(5, 2 + (lv >> 1))), dv = {}; P.push(...racconta(L)); const C = L.cose, nome = c => cosa(L.id, c.id); let ult = '';
  for (const [un, il] of F) { const c = r.pick(C.filter(c => !Object.values(dv).includes(c)).length ? C.filter(c => !Object.values(dv).includes(c)) : C); dv[il] = c; P.push(di(`Arriva ${un}. Si ferma vicino ${nome(c).al}. Guarda il viso e le mani.`, 4)); }
  for (let k = 0; k < 7; k++) {
    for (let j = 0; j < Math.min(3, 1 + (lv > 3)); j++) { const [, il] = r.pick(F), c = r.pick(C.filter(c => c !== dv[il])); dv[il] = c; ult = il; P.push(di(`${Su(il)} ${r.pick(['si alza e va', 'attraversa e si ferma', 'cammina piano fino'])} ${nome(c).al}.`.replace('si ferma al', 'si ferma vicino al').replace('si ferma all', 'si ferma vicino all'), 2.5)); }
    if (lv > 1 && k % 2) P.push(di('Servi chi ha bisogno di qualcosa. Porta dell’acqua.', 5)); if (lv > 1 && r() < .5) P.push(di(muovi(r, L, io, Math.min(2, lv)), 2));
    const fermi = F.filter(f => f[1] !== ult), [, il] = r.pick(fermi.length ? fermi : F), c = dv[il], d = parte(io, c.x, c.y); if (d >= 0 && r() < .5) P.push({ t: 'dove', x: `Da che parte è ${il}?`, ok: d, si: `${DOVE[d]}, vicino ${nome(c).al}.` }); else P.push(quale(r, `Dov’è ${il}?`, [Su(nome(c).al), ...r.shuffle(C.filter(x => x !== c)).slice(0, 2).map(x => Su(nome(x).al))], `Vicino ${nome(c).al}.`));
  }
  P.push(di('Ora guardali tutti insieme. Che cosa si stanno dicendo?', 14), di('Prendi per te una cosa sola di quello che hai visto.', 8)); P.luogo = L; return P;
}
export const colloquio = (chi, conLuogo) => [di(conLuogo ? `Torna ${inn(luogo(conLuogo))}.` : 'Scegli un posto dove ti è facile parlare.', 0, { att: 1 }), ...COLLOQUIO.map((x, i) => di(i ? x : `Ora con te c’è ${/^(un|dio|cristo|maria)/i.test(chi) ? (/^U/.test(chi) ? chi.toLowerCase() : chi) : chi}. ${x}`, 0, { att: 1 }))];
export function ripeti(r, L) {
  const P = [di(`Torna ${inn(luogo(L.id))}. Prenditi il tempo che serve per rivederlo tutto. Poi tocca.`, 0, { att: 1 })], io = { x: 0, y: 0, g: 0 }; const Q = []; for (const c of L.cose) { Q.push(dove(c, L, c.d)); } const A = L.con ? L.cose.flatMap(c => [0, 1].map(k => quale(r, ...chiede(attributo(L.id, c, k))))) : [];
  P.push(...r.shuffle(Q).slice(0, A.length ? 3 : 5), ...r.shuffle(A).slice(0, 5)); P.push({ t: 'fatto', x: 'Dove ti fermi più volentieri?', O: L.cose.slice(0, 4).map(c => Su(cosa(L.id, c.id).al)) }, di('Va’ lì, e resta finché ne hai voglia. Non avere fretta di passare oltre.', 0, { att: 1 })); return P;
}
export const generale = () => GENERALE.map((x, i) => di(x, 0, { att: 1 }));
export function spiriti(r) { const P = []; for (const c of r.shuffle([...CASI]).slice(0, 4)) { const M = r.shuffle([...c.O]); P.push({ t: 'quale', x: c.t, d: 'È consolazione o desolazione?', O: ['Consolazione', 'Desolazione'], ok: c.s === 'c' ? 0 : 1, si: c.s === 'c' ? 'C’è più amore, più fiducia, più pace: è consolazione.' : 'C’è buio, inquietudine, sfiducia: è desolazione.', leggi: 1 }, { t: 'quale', x: c.t, d: 'Che cosa consiglierebbe Ignazio?', O: M, ok: M.indexOf(c.O[0]), si: `${c.r} (§ ${c.p})`, leggi: 1 }); } for (const c of r.shuffle([...CODE]).slice(0, 4)) P.push({ t: 'coda', n: c.n, L: c.L, ok: c.k, si: `${c.r} (§ ${c.p})` }); return P; }
export const quaderni = r => QUADERNI.map(q => { const M = r.shuffle([...q.O]); return { t: 'quale', x: '', G: q.G, d: q.q, O: M, ok: M.indexOf(q.O[0]), si: `${q.r} (§ ${q.p})`, leggi: 1 }; });
export function mistero(i) { const m = MISTERI[i], a = x => di(x, 0, { att: 1 }); return [a(`${m.st}`), a(m.ch), ...m.l.map(a), a(m.pe), a(m.pa), a(m.fa), a(m.tu), a('Adesso parla con chi vuoi, fra quelli che sono lì. Come un amico parla a un amico.'), a('Se vuoi, finisci con un Padre nostro. Poi torna piano nella stanza dove sei.')]; }
