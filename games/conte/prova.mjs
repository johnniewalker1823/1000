// [LINGUA=en|de|ru|zh] node games/conte/prova.mjs [partite a caso]
import { gioco as G, Conte, N, digiuno, festa } from './logica.js'; import { guidata, PIANI, pezzi as p } from './soluzione.js'; import testoIt from './testi/reazioni.js'; import { leggi, leggiReazioni } from '../../js/avventura.js'; let testoR = testoIt;
let ko = 0; const no = (...x) => { ko++; if (ko < 60) console.log('  NO', ...x); };
// 0. in un'altra lingua: stessi brani, stesse varianti, stessa regia, stesse espressioni; poi tutta la logica si rifà con quei testi
const LG = process.env.LINGUA, IT = !LG || LG === 'it'; if (!IT) {
  globalThis.matchMedia ??= () => ({ matches: false, addEventListener() { } }); globalThis.localStorage ??= { getItem: () => null, setItem() { }, removeItem() { } }; globalThis.addEventListener ??= () => { }; globalThis.document ??= new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : globalThis.document, apply: () => globalThis.document, set: () => true });
  const { Traduci } = await import('../../js/avvlingue.js'), m = await import(`./lingue/${LG}.js`), T = new Traduci(LG, m, G), M = G.nomi; for (const x of T.guai) no(LG, x); const f = x => /^[A-Z]/.test(x) && x.split(' ').length < 3;
  for (const v of [M.LUOGHI, M.CORTI, M.PERSONE, M.OGGETTI, M.APPUNTI, M.UI, M.ATTI]) for (const x of Object.values(v)) T.di(x); for (const x of Object.values(M.VOCI)) T.di(x[0]); for (const C of Object.values(M.COSE)) for (const x of Object.values(C)) { T.di(x[0]); if (x[2]) T.di(x[2]); }
  for (const x of T.senza) no(LG, 'nome senza traduzione', x); for (const [a, b] of T.gen) if (a === b && /\p{L}{3}/u.test(a) && !f(a)) no(LG, 'rimasto in italiano', a);
  console.log(`${LG}: ${T.brani.size} brani, ${T.gen.size} frasi diverse, ${T.nomi.size} nomi, regia ed espressioni ${T.guai.length ? 'da rivedere' : 'uguali all’italiano'}`);
  const R = leggiReazioni(testoR = m.reazioni); for (const [p, O] of Object.entries(G.reazioni)) for (const [o, L] of Object.entries(O)) (R[p] ||= {})[o] ||= L.map(x => [x[0], T.gen.get(x[1]), x[2]]); G.testi = m.testi; G.reazioni = R; G.B = leggi(G.testi, G.alias);
  for (const k of ['florian', 'nessuno']) { const di = `notte.10.${k}`, S = T.brani.get(di), B = G.B.get(di); for (const [a, b] of S) if (T.di(a, di + '.l') !== b) no(LG, 'senza Ludmila la frase cambia', a); G.B.set(di + '.l', { id: di + '.l', parti: B.parti.map(p => ({ ...p, l: p.l.filter(x => x[1] !== 'ludmila') })) }); } // come in logica.js
}
const { nomi } = G, B = G.B, dette = new Set(), nate = new Set();
// 1. quante battute, e quanto sono lunghe
let batt = 0, rac = 0, mute = 0; for (const [k, b] of B) for (const p of b.parti) { if (p.voce) batt++; for (const x of p.l) if (x[0] === 'l') { x[1] === '_' ? rac++ : batt++; if (x[1] !== '_' && !nomi.PERSONE[x[1]]) no('chi parla?', k, x[1]); if (IT && x[2].length > (x[1] === '_' ? 285 : 190)) no('troppo lunga', k, x[2].length); } }
for (const r of testoR.split('\n')) if (/^[a-z].*:/.test(r)) mute += r.split(' / ').length;
console.log(`battute dette ${batt}, raccontate ${rac}, risposte agli oggetti ${mute}, in tutto ${batt + rac + mute}, brani ${B.size}`);
// 2. niente combinazioni senza risposta
for (const p of Object.keys(nomi.PERSONE)) if (p !== 'milo') for (const o of Object.keys(nomi.OGGETTI)) if (!G.reazioni[p]?.[o]) no('senza risposta', o, p);
for (const [sc, C] of Object.entries(nomi.COSE)) for (const [k, c] of Object.entries(C)) { if (!B.has(`g.${sc}.${k}`)) no('non si guarda', sc, k); for (const t of ['u.', 'c.']) if (!B.has(t + c[1])) no('tipo', t + c[1]); }
for (const o of Object.keys(nomi.OGGETTI)) if (!B.has('i.' + o)) no('oggetto senza sguardo', o);
for (const a of G.aiuti) if (B.get('h.' + a.id)?.parti[0].l.length !== 4) no('aiuto', a.id);
for (const M of Object.values(G.menu)) for (const o of M.voci) { const b = [o.b].flat()[0]; if (!B.get(b)?.parti[0].voce) no('voce di menu senza frase', b); }
// 3. gli enigmi hanno un indizio che si può leggere prima
const nn = s => N(s), fuoco = [['certificato', s => s.volte('visita.orologio') ? s.h('batte') || s.h('no_polso') : true], ['velo', s => s.volte('velo.specchio') ? s.h('specchio_guaio') : true], ['posa', s => s.h('florian_posa') ? s.h('florian_mantello') : true], ['pranzo', s => s.h('pranzo') ? s.h('goloso') : true], ['pergamena', s => s.volte('breza2.pergamena1') ? s.h('stessa_mano') : true], ['gas', s => s.h('gas_sai') ? s.h('lampada_sai') : true], ['fattura', s => s.ha('fattura') ? s.h('cassa_vuota') || s.h('ventilatore_sai') : true], ['prove', s => s.h('rubate') ? s.h('prove_sai') : true], ['klara', s => s.volte('klara.chiedi') ? s.h('telegramma_sai') : true], ['patto', s => s.h('patto') ? s.h('patto_sai') : true]];
function guarda(s, dove) { for (const [k, f] of fuoco) if (!f(s)) no('enigma senza indizio', k, dove); }
const vuota = s => { let k = 0; for (; ;) { const x = s.passo(); if (!x) return; if (x[0] === 'l') dette.add(x[2]); if (++k > 400) throw new Error('coda senza fine'); } };
// 4. i sette finali, ognuno con chi lo cerca; la partita salvata e ripresa a ogni mossa dà lo stesso
for (const f of Object.keys(PIANI)) {
  let s = new Conte(G), n = 0; vuota(s); while (!s.s.finito && n++ < 900) { const m = guidata(s, f); if (!m) { no(f, 'non sa che fare', s.s.scena, nn(s)); break; } if (!(m[0] === 'voce' ? s.scegli(m[1]) : s.fai(...m))) { no(f, 'rifiutata', m.join(' '), s.s.scena); break; } vuota(s); guarda(s, f); const t = s.tent, sc = s.scopo; s = new Conte(G, JSON.parse(JSON.stringify(s.s))); s.tent = t; s.scopo = sc; }
  for (const k of Object.keys(s.s.v)) nate.add(k); s.s.finito === f ? console.log(`finale ${f}: sì, ${n} mosse`) : no('finale', f, 'arrivato', s.s.finito);
}
// altre strade per le stesse questioni: il tesoro a Krone, la verità stampata con la carta in mano, la firma rimandata, la mano di Ludmila
const { g, e, h, dal, fino, oggi } = p, nega = p.no; const conPuntata = g(e(nega('inv_giornale'), s => s.ha('puntata')), 'piazza', ['con', 'sax', 'puntata']);
const ALTRE = {
  tesoro: { fine: 'giustizia', bere: ['krone', 'rosalia'], L: [conPuntata, g(s => !s.ha('v_tesoro'), 'cripta', ['guarda', 'tombe']), ...p.denaro.slice(0, 3), g(e(h('traccia_sai'), s => s.ha('v_tesoro'), nega('ferr_tesoro')), 'locanda', ['con', 'krone', 'v_tesoro']), g(e(dal(3), nega('traccia_sai')), 'cantiere', ['parla', 'rehm'], 'rehm.traccia'), ...p.giustizia, g(e(dal(7), h('telegramma_sai'), s => !s.ha('telegramma')), 'stazione', ['parla', 'klara'], 'klara.chiedi', 'klara.bugia', 'klara.vero', 'klara.dodici_bugia'), g(e(dal(7), h('gas_sai'), h('inv_giornale'), nega('stampato')), 'giornale', ['con', 'sax', 'fattura']), p.palco('gas', 'giust.vero')], brani: ['notte.10.krone', 'krone.tesoro', 'sax.stampa', 'palco.gas'] },
  mano: { fine: 'alba', bere: ['ludmila', 'macellaio'], L: [g(e(dal(3), s => !s.volte('pergamena.trova')), 'studio', ['usa', 'archivio']), g(nega('inv_farmacia'), 'piazza', ['usa', 'avviso']), g(s => s.ha('pergamena') && !s.h('stessa_mano'), 'farmacia', ['con', 'breza', 'pergamena']), g(e(h('stessa_mano'), nega('mano')), 'cucina', ['parla', s => s.h('sedia') ? 'ludmila_2' : 'ludmila'], 'ludmila.mano'), g(e(h('mano'), nega('ferr_legge')), 'farmacia', ['con', 'breza', 'pergamena'])], brani: ['breza2.pergamena0', 'breza2.pergamena1'] },
  aperta: { fine: 'alba', bere: ['macellaio'], L: [...p.succ.slice(0, 3), g(oggi(8), 'sala', ['parla', 'weiss'], 'weiss.firma0', 'weiss.via')], brani: ['notte.8.pranzo', 'weiss.firma0'] },
};
for (const [k, A] of Object.entries(ALTRE)) { PIANI[k] = A; const s = new Conte(G); let n = 0; vuota(s); while (!s.s.finito && n++ < 900) { const m = guidata(s, k); if (!m) { no('strada', k, 'ferma', s.s.scena, nn(s)); break; } m[0] === 'voce' ? s.scegli(m[1]) : s.fai(...m); vuota(s); guarda(s, k); } if (s.s.finito !== A.fine) no('strada', k, 'finita in', s.s.finito); for (const b of A.brani) if (!s.s.v[b]) no('strada', k, 'manca', b); for (const x of Object.keys(s.s.v)) nate.add(x); delete PIANI[k]; }
// 5. chi tocca a caso arriva sempre in fondo, e da ogni punto si può sempre fare qualcosa
let seme = 7; const caso = n => (seme = (seme * 48271) % 2147483647) % n, conta = {}, Q = +(process.argv[2] || 400); let mosse = 0; const finoA = Date.now() + 85000; let fatte = 0;
for (let i = 0; i < Q && Date.now() < finoA; i++) {
  const s = new Conte(G), pigro = i % 5, mirato = i % 3 ? Object.keys(PIANI)[i % 7] : null; vuota(s); let n = 0;
  try {
    while (!s.s.finito && n++ < 4000) {
      if (s.s.menu) { const L = s.voci(); if (!L.length) { no('menu vuoto', s.s.menu, s.s.scena, nn(s)); break; } s.scegli(L[caso(L.length)].b); }
      else {
        const q = s.punti(), inv = s.s.inv, r = caso(100); if (!q.length) { no('niente da toccare', s.s.scena); break; }
        if (mirato ? r < 45 : r < 45 && caso(4)) { const m = mirato ? guidata(s, mirato) : null; if (!mirato) { const p = q[caso(q.length)]; s.fai(p.a ? 'vai' : p.p ? 'parla' : 'usa', p.id); vuota(s); continue; } if (m && m[0] !== 'voce') { s.fai(...m); vuota(s); continue; } }
        const x = q[caso(q.length)], o = inv[caso(inv.length)];
        if (n > 1500 || r < 46 + (i % 4 ? 1 + pigro : 0)) { const w = s.s.scena === 'studio' ? ['usa', 'letto'] : ['mappa', 'studio']; s.fai(...w); }
        else if (r < 60 && o) s.fai('con', x.id, o); else if (r < 65 && inv.length > 1) s.fai('unisci', o, inv[caso(inv.length)]); else if (r < 68 && o) s.fai('inv', null, o); else if (r < 72) { const V = s.voci_(); if (V.length) s.diceria(['corre', 'smentisce', 'copre'][caso(3)], V[0], V.at(-1)); }
        else if (r < 80) { const L = s.raggiungibili(); s.fai('mappa', L[caso(L.length)]); } else if (x.a) s.fai('vai', x.id); else s.fai(['guarda', x.p ? 'parla' : 'usa', x.p ? 'parla' : 'usa'][caso(3)], x.id);
      } vuota(s); guarda(s, 'a caso ' + i); s.aiuti(); s.appunti();
    }
  } catch (e) { no('errore', i, s.s.scena, nn(s), e.message); }
  if (!s.s.finito) no('mai finita', i, s.s.scena, nn(s), s.s.menu); conta[s.s.finito] = (conta[s.s.finito] || 0) + 1; mosse += n; fatte++; for (const k of Object.keys(s.s.v)) nate.add(k.replace(/^~/, ''));
}
// 6. chi vuole sentire tutto: ogni persona, ogni voce mai scelta, ogni cosa, ogni oggetto a tutti. E chi beve sempre da Ludmila.
const visto = new Set(), C2 = {}; let prove2 = 0;
for (let i = 0; i < 240 && Date.now() < finoA; i++) {
  if (i % 12 === 0) visto.clear(); const s = new Conte(G), golosa = i % 6 === 5, mira = Object.keys(PIANI)[i % 7]; vuota(s); let n = 0; const qui = {};
  const nuovo = L => { const M = L.filter(k => !visto.has(k)); const k = M.length ? M[caso(M.length)] : null; if (k) visto.add(k); return k; };
  try { while (!s.s.finito && n++ < 3000) {
    if (s.s.menu) { const L = s.voci(); const B0 = L.filter(v => !visto.has(v.b)), g = L.filter(v => !v.gia), v = golosa && L.find(x => x.b === 'ludmila.cena') || B0[caso(B0.length || 1)] || g[caso(g.length || 1)] || L[caso(L.length)]; visto.add(v.b); s.scegli(v.b); }
    else {
      const q = s.punti(), sc = s.s.scena, u = N(s) + sc; qui[u] = (qui[u] || 0) + 1; if (golosa && digiuno(s) && !s.h('lud_morta') && !festa(s)) { if (sc !== 'cucina') s.fai('mappa', 'cucina') || s.fai('vai', sc === 'studio' ? 'a_sala' : 'a_cucina'); else s.fai('parla', s.chi()[0]); }
      else { const k = qui[u] < 25 ? nuovo(q.filter(x => !x.a).flatMap(x => [x.p ? 'parla ' + x.id : 'usa ' + x.id, 'guarda ' + x.id, ...s.s.inv.map(o => 'con ' + x.id + ' ' + o)].map(y => sc + ' ' + y))) : null, r = caso(10);
        if (k) { const [, a, b, c] = k.split(' '); s.fai(a, b, c); } else if (r < 5) { const m = guidata(s, mira); if (m) s.fai(...m); } else if (r < 8) { const P = q.filter(x => x.p); if (P.length) s.fai('parla', P[caso(P.length)].id); } else { const V = q.filter(x => x.a); s.fai('vai', V[caso(V.length)].id); } }
    } vuota(s); guarda(s, 'curiosa ' + i);
  } } catch (e) { no('errore', i, s.s.scena, nn(s), e.message); }
  if (!s.s.finito) no('mai finita (curiosa)', i, s.s.scena, nn(s), s.s.menu); C2[s.s.finito] = (C2[s.s.finito] || 0) + 1; prove2++; for (const k of Object.keys(s.s.v)) nate.add(k.replace(/^~/, ''));
}
console.log(`curiose: ${prove2} partite,`, JSON.stringify(C2));
console.log(`a caso: ${fatte} partite, ${Math.round(mosse / fatte)} mosse in media,`, JSON.stringify(conta));
const mai = [...B.keys()].filter(k => !nate.has(k) && !k.startsWith('h.')); console.log(`brani mai incontrati ${mai.length}: ${mai.join(' ')}`);
console.log(ko ? `${ko} cose da correggere` : 'tutto a posto'); process.exit(ko ? 1 : 0);
