// I giochi d'azione con la tastiera e il mouse del computer. I giochi non lo sanno: ogni tasto muove un dito finto sullo schermo, e il gioco lo riceve come un dito vero.
// Un gioco nuovo d'azione si aggiunge qui, in TASTI. Prova: node tests/tastiera.mjs
const { min, max, hypot } = Math;
// l: leva [x, y] in frazioni dello schermo, o una funzione che dà i pixel; r: quanto si sposta il dito. Si muove con le frecce e con WASD
// d: seconda leva, con le frecce (la prima allora è solo WASD)
// tr: trascinamento continuo, in pixel al secondo (chi si muove «come il dito»)
// sw: strisciate nella direzione della freccia, [x, y, lunghezza]
// k: tasti → un nome di tasto disegnato dal gioco (espressione), un punto [x, y], una funzione che dà i pixel, oppure { s: [x, y, dx, dy] } una strisciata ({ via: 1 } il dito resta giù)
// fps: 1 il mouse guarda (un clic lo prende, Esc lo lascia)
// t: la legenda, [tasti, che cosa fanno]. Una voce senza altro è un tasto che il gioco conosce già.
const A = '← ↑ → ↓', W = 'W A S D', O = '← →', V = '↑ ↓';
const corsa = (t = [], k = {}) => ({ l: [.3, .6], k: { ' ': /^Freno( a mano)?$|^Derapa|^Retro/, ...k }, t: [[A, 'sterza, in giù frena'], ...t] });
const pista = (t, k = {}) => ({ l: [.5, .55], k: { ' ': /^Freno|^Retro/, ...k }, t: [[A, 'dove andare'], ...t] });
const squadra = (a, b) => ({ l: [.2, .7], r: 44, k: { ' ': [.8, .7] }, t: [[A, 'corri'], ['Spazio', `breve ${a}, tenuto ${b}`]] });
const SP = (k, n = 0) => G => { const q = G.tasti()[n]; return q && [q[0], q[1]]; }, lato = nomi => ({ l: G => G.leva, r: 50, k: { ' ': SP('', 0), x: SP('', 1), c: SP('', 2) }, t: [[A, 'muoviti'], ['Spazio', nomi[0]], ['X', nomi[1]], ['C', nomi[2]]] });
const lotta = { l: [.2, .7], r: 46, k: { ' ': [.72, .72], x: { d: 1 }, c: { s: [.72, .72, 0, -60] }, v: { s: [.72, .72, 0, 60] }, b: { d: -1 } }, t: [[A, 'muoviti'], ['Spazio', 'pugno'], ['X', 'calcio'], ['C', 'alto'], ['V', 'basso'], ['B', 'presa']] };
const fps = (t = [], k = {}) => ({ l: [.16, .5], r: 62, fps: 1, k: { ' ': F('salto'), f: F('fuoco'), q: F('arma'), r: F('ricarica'), ...k }, t: [[W, 'cammina'], ['mouse', 'guarda e spara'], ...t] });
const F = n => G => { const b = G.tasti.find?.(b => b.k === n && !b.off); return b && [b.x, b.y]; };
const nave = (t = [], k = {}) => ({ tr: 430, k, t: [[A, 'vola'], ['Maiusc', 'piano'], ...t] });
const striscia = (t = []) => ({ sw: [.5, .6, 70], t });
const P = f => G => f(G);
export const TASTI = {
  // corse
  kart: corsa([['Spazio', 'derapa'], ['X', 'oggetto']], { x: P(G => [60, G.ui.find(b => b.x === 12 && b.h === 96)?.y + 48 || G.H - 60]) }), gravita: corsa([['Spazio', 'freno'], ['X', 'turbo']], { x: /^Turbo/ }), tramonto: corsa([['Spazio', 'freno'], ['X', 'nitro']], { x: /^Nitro|^Turbo/ }), rally: corsa([['Spazio', 'freno a mano'], ['X', 'freno']], { ' ': /^Freno a mano/, x: /^Freno$/ }), contromano: corsa([['X', 'più veloce']], { x: /^Più veloce|^Turbo/ }), corsarogue: corsa([['Spazio', 'freno'], ['X', 'nitro']], { x: /^Nitro|^Turbo/ }),
  micro: pista([['Spazio', 'freno']]), fuga: pista([['Spazio', 'freno']]), inmacchina: pista([['Spazio', 'freno'], ['X', 'cambio']], { x: /^Cambio/ }), battaglia: pista([['Spazio', 'retro'], ['X', 'oggetto']], { x: P(G => { const b = G.ui.find(b => !/Retro|Freno/.test(b.k) && b.h > 40); return b && [b.x + b.w / 2, b.y + b.h / 2]; }) }),
  undito: { k: { ' ': [.5, .6] }, t: [['Spazio', 'tieni premuto per girare']] },
  moto: { k: { ArrowUp: /^Gas/, ArrowDown: /^Freno/, ArrowLeft: /^Indietro/, ArrowRight: /^Avanti/ }, l: G => G.api.opt.comandi === 'leva' ? [G.W / 2, G.H * .6] : null, t: [['↑', 'gas'], ['↓', 'freno'], [O, 'sposta il peso']] },
  bici: { k: { ArrowUp: P(G => bici(G, 0)), ArrowDown: P(G => bici(G, 1)), ArrowLeft: P(G => bici(G, 2)), ArrowRight: P(G => bici(G, 3)) }, l: G => G.dove ? [G.W / 2, G.H * .6] : null, t: [['↑', 'pedala'], ['↓', 'frena'], [O, 'sposta il peso']] },
  pista: { k: { ' ': P(G => [G.W / 2, G.H * .75]) }, t: [[V, 'più o meno gas'], ['Spazio', 'stacca']] },
  tassista: { guida: 1, t: [[A, 'volante, gas, freno']] },
  // sport
  calcio: squadra('passa', 'tira'), hockey: squadra('passa', 'tira'), pigskin: squadra('lancia', 'spallata'), basket: squadra('passa', 'tira'),
  tennis: striscia([[A, 'colpisci in quella direzione']]), padel: striscia([[A, 'colpisci in quella direzione']]), pingpong: striscia([[A, 'colpisci in quella direzione']]),
  calcetto: { l: [.25, .6], k: { ' ': [.8, .6] }, t: [[A, 'corri'], ['Spazio', 'breve passa, tenuto tira']] },
  pugilato: { k: { a: [.25, .4], d: [.75, .4], z: [.25, .8], c: [.75, .8], ArrowLeft: { s: [.5, .6, -60, 0] }, ArrowRight: { s: [.5, .6, 60, 0] }, ArrowDown: { s: [.5, .6, 0, 60] }, ArrowUp: [.5, .6], ' ': [.5, .6] }, t: [['A D', 'al viso'], ['Z C', 'al corpo'], ['← → ↓', 'schiva'], ['Spazio', 'copriti']] },
  beachvolley: { l: [.2, .7], r: 40, k: { ' ': [.75, .6], j: { s: [.75, .6, -80, 0] }, l: { s: [.75, .6, 80, 0] }, i: { s: [.75, .6, 0, -90] } }, t: [[A, 'muoviti'], ['Spazio', 'tocca la palla'], ['J L', 'alza di lato'], ['I', 'schiaccia']] },
  volley: { l: [.2, .7], r: 40, k: { ' ': [.7, .7], ...Object.fromEntries([1, 2, 3, 4].map(i => [i, P(G => { const n = G.quR > .45 ? 4 : 3; return i <= n && G.fam() === 'scegli' ? [G.W * (i - .5) / n, G.H - 100] : null; })])) }, t: [[A, 'muoviti'], ['Spazio', 'tocca, salta e colpisci'], ['1 … 4', 'a chi alzare']] },
  atletica: { k: { ArrowLeft: [.25, .6], ArrowRight: [.75, .6], ' ': P(G => [G.W / 2, G.H - 195]) }, t: [[O, 'corri, uno alla volta'], ['Spazio', 'salta o lancia']] },
  skate: { l: [.18, .7], r: 46, soloWASD: 1, k: { ' ': { giu: [.75, .65] } , ArrowUp: { s: [.75, .5, 0, -60] }, ArrowDown: { s: [.75, .5, 0, 60] }, ArrowLeft: { s: [.75, .5, -60, 0] }, ArrowRight: { s: [.75, .5, 60, 0] } }, t: [['Spazio', 'tieni e lascia per saltare'], [A, 'in aria, acrobazie'], [W, 'peso']] },
  neve: { l: [.5, .65], r: 80, soloLati: 1, k: { ' ': { s: [.5, .65, 0, -70] }, ArrowDown: [.9, .9], s: [.9, .9] }, t: [[O, 'curva'], ['Spazio', 'salta'], ['↓', 'frena']] },
  scherma: { l: P(G => [G.W * .2, (G.py + G.H) / 2]), r: 50, soloWASD: 1, k: { ArrowRight: { s: P(G => [G.W * .6, G.py + (G.H - G.py) * .25, 90, 0]), via: 1 }, ArrowLeft: { s: P(G => [G.W * .8, G.py + (G.H - G.py) * .25, -80, 0]) } }, t: [['A D', 'avanti e indietro'], ['→', 'tendi e affonda'], ['←', 'para'], [V, 'linea alta o bassa']] },
  padeltattico: { l: [.2, .7], r: 40, t: [[A, 'corri'], ['mouse', 'dove mandare la palla']] },
  disco: { t: [['mouse', 'trascina per correre e per lanciare']] },
  // picchiaduro e omini
  ottostili: lotta, karate: lotta, scuolalotta: lotta, quartiere: { ...lotta, k: { ' ': [.72, .72], x: { d: 1 }, c: { s: [.72, .72, 0, -60] }, b: { d: -1 } }, t: [[A, 'muoviti'], ['Spazio', 'colpisci'], ['C', 'salta'], ['X', 'calcio'], ['B', 'afferra']] },
  pedana: { l: [.2, .6], r: 54, k: { ' ': M('salto'), x: M('colpo'), c: M('speciale'), v: M('scudo') }, pedana: 1, t: [[A, 'muoviti'], ['Spazio', 'salta'], ['X', 'colpisci'], ['C', 'speciale'], ['V', 'scudo']] },
  duelloomini: { l: [.2, .7], r: 46, t: [[A, 'muoviti e salta'], ['mouse', 'trascina a destra per guidare l’arma']] },
  cecchino: { k: { ' ': /^Spara/, x: /^Mirino|^Tutto/, c: /^Fiato/ }, t: [['mouse', 'trascina per puntare'], ['X', 'mirino'], ['C', 'fiato'], ['Spazio', 'spara']] },
  // sparatutto
  dite: fps([['Spazio', 'salta'], ['Q', 'arma']]), quota: fps([['Spazio', 'salta'], ['Q', 'arma'], ['R', 'ricarica']]), fermo: fps([['E', 'prendi'], ['G', 'lancia'], ['R', 'ricarica']], { e: F('prendi'), g: F('lancia') }), irruzione: fps([['E', 'porta o manette'], ['Spazio', 'mani su'], ['C', 'sfonda'], ['G', 'luce'], ['T', 'compagni'], ['R', 'ricarica']], { ' ': F('urla'), e: P(G => F('porta')(G) || F('lega')(G)), c: F('calcio'), g: F('flash'), t: P(G => F('entrate')(G) || F('ordine')(G)) }), vena: fps([['Spazio C', 'su e giù'], ['G', 'missile'], ['E', 'guida'], ['Q', 'arma']], { ' ': F('su'), c: F('giu'), g: F('missile'), e: F('guida') }), torre: fps([['Spazio', 'salta'], ['Q', 'bastone']]), frontiera: fps([['R', 'ricarica'], ['Spazio', 'salta, o mano alla fondina: lascia per estrarre']], { ' ': P(G => G.modo === 'duelli' ? [G.W / 2, G.H - 78] : F('salto')(G)) }),
  pedale: { k: { ' ': P(G => [G.W / 2, G.H - 40]) }, t: [['Spazio', 'tieni premuto per uscire dal riparo'], ['mouse', 'spara']] },
  arena: { l: [.18, .7], soloWASD: 1, r: 50, gira: [.72, .4, 300], t: [[W, 'muoviti'], [O, 'girati'], ['Spazio', 'fuoco']] },
  galleria: { gira: [.5, .5, 260], su: 1, t: [[A, 'mira'], ['mouse', 'trascina per mirare']] },
  // proiettili
  petali: nave([['Spazio', 'sigillo']], { ' ': /^Sigillo/ }), squadriglia: nave([['Spazio', 'giro della morte'], ['X', 'bomba']], { ' ': /^Giro/, x: /^Bomba/ }), lanterne: nave([['Z X', 'fuoco a sinistra e a destra'], ['C', 'incanto'], ['V', 'notte piena']], { z: P(G => [G.W * .12, G.H - 20]), x: P(G => [G.W * .88, G.H - 20]), c: P(G => [G.W * .38, G.H - 20]), v: P(G => [G.W * .62, G.H - 20]) }), comandanti: nave(), prigioniera: nave(), sparano: nave([['Spazio', 'bomba']], { ' ': [.9, .2] }), bossrush: nave(), schivare: nave(), polarita: { tr: 430, t: [[A, 'muoviti'], ['Spazio', 'cambia colore']] },
  stanze: { l: [.2, .7], d: [.72, .5], r: 50, k: { ' ': /^Capriola/, x: /^Arma/, e: /^(Apri|Prendi|Compra|Scendi|Entra|Parla)/ }, t: [[W, 'muoviti'], [A, 'mira'], ['Spazio', 'capriola'], ['X', 'arma']] },
  guardiani: { l: [.2, .6], r: 50, k: { ' ': /^Para|^Colpisci/, x: /^Scatto/ }, t: [[A, 'muoviti'], ['Spazio', 'para e colpisci'], ['X', 'scatto']] },
  griglia: { l: [.22, .65], d: [.78, .65], r: 50, k: { ' ': /^Bomba/ }, t: [[W, 'muoviti'], [A, 'spara'], ['Spazio', 'bomba']] },
  sopravvissuti: { l: [.5, .6], r: 50, t: [[A, 'muoviti']] },
  // azione
  reparto: { k: { ArrowLeft: B('sx'), ArrowRight: B('dx'), ArrowUp: B('salta'), ' ': B('salta'), ArrowDown: B('giu'), x: B('usa') }, t: [[O, 'cammina'], ['Spazio', 'salta'], ['↓', 'giù'], ['X', 'usa']] },
  assalto: lato(['salta', 'spara', 'granata o sali']), copertura: lato(['salta', 'colpisci', 'usa']), spirito: lato(['salta', 'colpisci', 'usa o esci']),
  corrida: { l: P(G => G.leva()), r: 50, k: { ' ': P(G => G.tasti()[1]), x: P(G => G.tasti()[0]) }, t: [[A, 'muoviti'], ['Spazio', 'cappa'], ['X', 'spada: tieni e lascia']] },
  raffica: { l: P(G => { const p = G.posti().leva; return [p.x, p.y]; }), r: P(G => G.posti().leva.r), k: { ' ': P(G => tr(G, G.mancina ? 0 : 1)), x: P(G => tr(G, G.mancina ? 1 : 0)) }, t: [[A, 'punta il muso'], ['Spazio', 'un tasto'], ['X', 'l’altro: motore e fuoco']] },
  colposecco: { l: [.25, .55], d: [.75, .6], r: 52, t: [[W, 'muoviti'], [A, 'mira, lascia per colpire']] },
  rondone: { tr: 430, k: { ' ': P(G => G.posti().mis), x: P(G => G.posti().las) }, t: [[A, 'vola'], ['Spazio', 'missili'], ['X', 'laser']] },
  stormo: { l: P(G => ui(G, /^sti$|^cloche/)), r: 50, k: { ' ': /^fuoco$|^Fuoco/, x: /^Missile/, c: /^spinta$|^Spinta/, q: /^Mira/ }, t: [[A, 'cloche'], ['Spazio', 'fuoco'], ['X', 'missile'], ['C', 'spinta'], ['Q', 'bersaglio']] },
  flotta: { l: P(G => ui(G, /^cloche/)), r: 44, k: { ' ': /^fuoco$/, x: /^missile$/, c: /^spinta$/, q: /^bersaglio$/, e: /^esche$/ }, t: [[A, 'cloche'], ['Spazio', 'fuoco'], ['X', 'missile'], ['C', 'spinta'], ['Q', 'bersaglio'], ['E', 'esche']] },
  bordate: { soloLegenda: 1, t: [[O, 'vira'], ['Spazio', 'bordata'], ['↑ ↓ ←', 'nel duello, para']] },
  valanga: { l: [.5, .6], r: 80, soloLati: 1, t: [[O, 'dove rotolare']] }, pinna: { l: [.4, .55], r: 58, piano: 48, t: [[A, 'nuota di scatto'], ['Maiusc', 'piano']] },
  giostra: { k: { ArrowLeft: P(G => [G.W * .25, G.H * .7]), ArrowRight: P(G => [G.W * .75, G.H * .7]) }, t: [[O, 'un colpo d’ala, tieni e plani']] },
  // arene e sala
  corazze: { l: [.2, .7], d: [.8, .7], r: 50, t: [[W, 'muoviti'], [A, 'mira e spara']] },
  lembi: { l: [.5, .55], resta: 1, t: [[A, 'guida']] }, vetrino: { l: [.5, .55], resta: 1, k: { ' ': P(G => [G.sx ? 54 : G.W - 54, G.H - 56]), x: P(G => [G.sx ? 54 : G.W - 54, G.H - 152]) }, t: [[A, 'guida'], ['Spazio', 'dividi'], ['X', 'espelli']] }, acquevive: { l: [.5, .55], resta: 1, k: { ' ': P(G => [G.sx ? 54 : G.W - 54, G.H - 56]), x: P(G => [G.sx ? 54 : G.W - 54, G.H - 154]) }, t: [[A, 'nuota'], ['Spazio', 'scatto: più tieni, più lontano'], ['X', 'abilità']] },
  millegru: { l: P(G => [G.sx ? G.W * .78 : G.W * .22, G.H - G.pan * .45]), r: 44, k: { ' ': P(G => G.tasti().gru), x: P(G => G.tasti().scopa), c: P(G => G.tasti().son) }, t: [[A, 'cammina'], ['Spazio', 'gru'], ['X', 'scopa'], ['C', 'sonaglio']] },
  faro: { l: P(G => [G.sx ? G.W * .8 : G.W * .2, G.H * .65]), r: 50, k: { ' ': faro(0), x: faro(1), e: /^(Leggi|Guarda|Apri|Esci|Risali|Scendi|Entra)/ }, t: [[A, 'cammina'], ['Spazio', 'salta, tieni per salire di più'], ['X', 'pugno'], ['E', 'entra, apri, leggi']] },
  servizio: { k: { ArrowLeft: cr(-1, 0), ArrowRight: cr(1, 0), ArrowUp: cr(0, -1), ArrowDown: cr(0, 1), ' ': P(G => G.posti(G.tipo, G.latoC).A), x: P(G => G.posti(G.tipo, G.latoC).B) }, t: [[A, 'muoviti'], ['Spazio', 'primo tasto'], ['X', 'secondo tasto']] },
  bombe: { l: [.35, .6], r: 44, t: [[A, 'cammina'], ['Spazio', 'bomba'], ['X', 'falla scoppiare']] },
  colline: { k: { a: /^sx$/, d: /^dx$/, e: /^salta$/ }, t: [['A D', 'cammina'], ['E', 'salta'], [V, 'angolo'], ['+ -', 'forza'], ['Spazio', 'spara'], ['Tab', 'armi']] },
  flipper: { k: { ArrowLeft: [.12, .7], ArrowRight: [.88, .7] }, t: [[O, 'palette, tieni per fermare'], ['Spazio', 'lancia o scuoti']] },
  incastri: { t: [[O, 'sposta'], ['↑', 'gira'], ['↓', 'scendi'], ['Spazio', 'cala'], ['C', 'riserva']] },
  svela: { sw: [.5, .55, 50], t: [[A, 'dove andare']] }, salvali: { t: [['1 … 8', 'mestiere'], ['Spazio', 'pausa'], ['F', 'svelto'], ['Z', 'indietro']] },
  sottovilla: { l: P(G => G.lv), r: P(G => G.lr), k: { ' ': /^azione$/, x: P(G => T4(G, 'mira')), c: P(G => T4(G, 'schiva')), m: P(G => T4(G, 'mappa')), i: P(G => T4(G, 'zaino')), q: P(G => T4(G, 'torcia')) }, piano: 24, t: [[A, 'cammina'], ['Maiusc', 'piano'], ['Spazio', 'agisci o spara'], ['X', 'mira'], ['C', 'schiva'], ['I', 'zaino'], ['M', 'mappa'], ['Q', 'torcia']] },
  conca: { t: [['J', 'spada'], ['K', 'oggetto'], ['Q', 'sorso'], ['M', 'mappa'], ['1 … 5', 'scegli']] },
  eclissi: { l: P(G => zona(G)?.L), r: 50, k: { ' ': P(G => { const z = zona(G); return z && (z.F || z.T || z.B || [z.L[0] < G.W / 2 ? G.W * .85 : G.W * .15, z.L[1]]); }) }, solo: G => G.fase === 'duello', t: [['mouse', 'scegli e muovi'], [A, 'nel duello, muoviti'], ['Spazio', 'nel duello, colpisci']] },
  // telefonino e ritmo
  battito: { k: { ' ': [.5, .6] }, t: [['Spazio', 'sali'] ] }, pulsa: { k: { ArrowLeft: [.25, .6], ArrowRight: [.75, .6], ' ': [.25, .6] }, t: [[O, 'gira']] }, caduta: { l: [.25, .7], r: 30, soloLati: 1, k: { ' ': [.8, .7] }, t: [[O, 'spostati'], ['Spazio', 'salta e spara']] }, alba: { l: [.5, .65], r: 46, t: [[A, 'muoviti']] },
  autostrada: { t: [['D F J K', 'le corsie']] }, mania: { t: [['mouse', 'le corsie']] }, tamburo: { t: [['F J', 'centro'], ['D K', 'bordo']] }, metronomo: { t: [['Spazio', 'batti']] }, corsa: { t: [['↑', 'salta'], ['↓', 'scivola']] }, scatto: { t: [[A, 'scatta a tempo']] }, dungeon: { t: [[A, 'muoviti a tempo']] }, seituboss: { t: [['D F J K', 'i quattro attacchi']] },
  duello: { sw: [.5, .6, 50], k: { ' ': [.5, .6] }, t: [[A, 'para in quella direzione'], ['Spazio', 'colpisci']] }, colpobattito: { sw: [.5, .6, 50], k: { ' ': [.5, .6] }, t: [[A, 'cammina e girati'], ['Spazio', 'spara']] }, giocoliere: { k: { ArrowLeft: [.25, .7], ArrowRight: [.75, .7] }, t: [[O, 'la mano']] }, duemani: { k: { f: [.25, .6], j: [.75, .6] }, t: [['F J', 'le due mani']] },
  ...Object.fromEntries(['diecisecondi', 'dividi', 'irregolare', 'resistenza', 'menodita'].map(k => [k, { k: { ' ': [.5, .6] }, t: [['Spazio', 'tocca']] }])),
  sigilli: { t: [[A, 'cammina'], ['mouse', 'tutto il resto']] }, vessilli: { t: [['mouse', 'ordini'], ['M', 'ferma il tempo a metà'], ['Z', 'annulla'], ['Q', 'ferma']] },
  buio: { k: { ArrowUp: [.5, .5], ArrowLeft: { s: [.6, .5, -90, 0] }, ArrowRight: { s: [.4, .5, 90, 0] }, ' ': [.5, .5] }, t: [['↑', 'tieni per camminare'], [O, 'girati'], ['Spazio', 'tendi la mano, due volte batti']] },
};
function bici(G, i) { const b = G.bot4?.find(b => b[0] === ['gas', 'freno', 'su', 'giu'][i]); return G.dove || !b ? null : [b[1] + b[3] / 2, b[2] + 20]; }
function M(n) { return G => { const m = G.misure?.(); if (n === 'colpo') return G.gesti ? [G.W * .75, G.H * .75] : m?.colpo?.slice?.(0, 2) || [G.W * .8, G.H * .7]; return m?.[n] && [m[n][0], m[n][1]]; }; }
function B(n) { return G => { const q = G.mis?.B?.[n]; return q && [q[0] + q[2] / 2, q[1] + q[3] / 2]; }; }
function tr(G, i) { const t = G.posti().tasti; return [i ? t.x2 : t.x1, t.y]; }
function T4(G, n) { const q = G.T?.[n]; return q && [q[0] + q[2] / 2, q[1] + q[3] / 2]; }
function ui(G, re) { const b = (G.ui || []).findLast(b => re.test(b.k ?? b.t ?? '')); return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; }
function zona(G) { return G.fase === 'duello' ? G.zone?.().find(Boolean) : null; }
function cr(x, y) { return G => { const P = G.posti(G.tipo, G.latoC), q = P.pad?.find(p => p[0] === x && p[1] === y); return q && [q[2], q[3]]; }; }
function faro(i) { return G => { const m = x => G.sx ? G.W - x : x; return i && !G.zona ? { s: [m(G.W * .75), G.H * .6, G.M?.h_?.d < 0 ? -70 : 70, 0] } : G.zona ? [m(G.W * (i ? .62 : .88)), G.H * .75] : [m(G.W * .8), G.H * .6]; }; }

const lar = g => g.W ?? g.api?.W, alt = g => g.H ?? g.api?.H;
const NUDE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, LETT = { a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };
export const legenda = id => [...(TASTI[id]?.t || []), ['Invio', 'avanti'], ['Esc', 'pausa']];
export function avvia(viva, corre) { // viva(): il gioco che sta andando, o null; corre(): il gioco aperto, anche in pausa
  const cv = document.querySelector('#cv'), stage = document.querySelector('#stage'), giu = new Map(), dita = new Map(), premuti = new Set(); let n = 9000, mosse = 0;
  for (const k of ['setPointerCapture', 'releasePointerCapture']) { const f = Element.prototype[k]; Element.prototype[k] = function (id) { try { f.call(this, id); } catch { /* un dito finto */ } }; }
  // le misure di un gioco partono dalla sua tela, che può stare sotto una striscia di scritte
  const casa = () => { const q = stage.getBoundingClientRect(); return { left: q.left + cv.offsetLeft, top: q.top + cv.offsetTop, width: q.width - cv.offsetLeft, height: q.height - cv.offsetTop }; };
  const ev = (d, t, x, y) => { const o = d.su || cv, R = casa(); d.x = x; d.y = y; o.dispatchEvent(new PointerEvent(t, { pointerId: d.id, pointerType: 'touch', isPrimary: false, clientX: R.left + x, clientY: R.top + y, button: t === 'pointermove' ? -1 : 0, buttons: t === 'pointerup' ? 0 : 1, bubbles: true, cancelable: true })); };
  const metti = (k, x, y) => { if (dita.has(k)) alza(k); const R = casa(), d = { id: n++, su: null }; const e = document.elementFromPoint(R.left + max(1, min(R.width - 2, x)), R.top + max(1, min(R.height - 2, y))); d.su = e && stage.contains(e) && !e.closest('#pause,#over') ? e : cv; dita.set(k, d); ev(d, 'pointerdown', x, y); return d; };
  const alza = k => { const d = dita.get(k); if (!d) return; dita.delete(k); clearTimeout(d.tt); ev(d, 'pointerup', d.x, d.y); if (d.su !== cv && d.su.isConnected && hypot(d.x - (d.x0 ?? d.x), d.y - (d.y0 ?? d.y)) < 6) d.su.closest('button')?.click(); };
  const libera = () => { for (const k of [...dita.keys()]) alza(k); premuti.clear(); giu.clear(); };
  const S = () => { const m = viva(); return m && (lar(m.game) || m.game.el) && TASTI[m.meta.id]; }, G = () => viva().game, punto = q => { if (typeof q === 'function') q = q(G()); if (!q) return null; if (q instanceof RegExp) return ui(G(), q); return q; };
  const dove = q => { const f = typeof q === 'function', p = punto(q); return p && (f || q instanceof RegExp ? p : [p[0] * lar(G()), p[1] * alt(G())]); };
  // una strisciata: giù, qualche passo, su. Il dito impiega circa un decimo di secondo, come uno vero
  const striscia = (k, [x, y, dx, dy], resta) => { metti(k, x, y); let i = 0; const g = () => { const d = dita.get(k); if (!d) return; i++; ev(d, 'pointermove', x + dx * i / 5, y + dy * i / 5); if (i < 5) setTimeout(g, 16); else if (!resta) alza(k); }; setTimeout(g, 16); };
  const azione = (k, a) => {
    const g = G(); if (typeof a === 'function' && !(a instanceof RegExp)) { const q = a(g); if (!q) return; if (q.s) return striscia('k' + k, q.s); return metti('k' + k, q[0], q[1]); }
    if (a.giu) return metti('k' + k, a.giu[0] * lar(g), a.giu[1] * alt(g)); if (a.d) { const v = (g.L?.[0]?.dir || g.dir || 1) * a.d; return striscia('k' + k, [lar(g) * .72, alt(g) * .72, v * 62, 0]); }
    if (a.s) { const q = typeof a.s === 'function' ? a.s(g) : [a.s[0] * lar(g), a.s[1] * alt(g), a.s[2], a.s[3]]; return striscia('k' + k, q, a.via); } const p = dove(a); if (p) metti('k' + k, p[0], p[1]);
  };
  const verso = L => { let x = 0, y = 0; for (const k of premuti) for (const M of L) if (M[k]) { x += M[k][0]; y += M[k][1]; } return [Math.sign(x), Math.sign(y)]; };
  // le leve dei giochi corrono dietro al dito: se il dito finto andasse oltre la loro corsa si porterebbero via il centro, e cambiando direzione resterebbe un po' di quella di prima
  const corsa_ = id => { for (const v of Object.values(G())) if (v && typeof v === 'object' && v.d && typeof v.d === 'object' && v.d.id === id && typeof v.r === 'number') return v.r; };
  // le leve: il dito nasce al centro e va dalla parte dei tasti premuti
  const leva = (nome, q, r, [x, y], s) => {
    if (!x && !y) { if (dita.has(nome)) alza(nome); return; } let d = dita.get(nome); if (typeof r === 'function') r = r(G()); r ||= 54; if (premuti.has('shift') && s.piano) r = s.piano; const l = hypot(x, y); let c = d?.c; if (!d) { c = dove(q); if (!c) return; d = metti(nome, c[0], c[1]); d.c = c; d.r = corsa_(d.id); } if (d.r) r = min(r, d.r);
    const X = c[0] + x / l * r, Y = c[1] + y / l * r; if (X !== d.x || Y !== d.y) ev(d, 'pointermove', X, Y);
  };
  const governa = () => {
    const s = S(); if (!s || s.solo && !s.solo(G())) return; const T = k => !s.k?.[k] || s.l && !(typeof s.l === 'function' ? s.l(G()) : s.l), L = s.d || s.soloWASD ? [LETT] : [NUDE, LETT]; if (s.guida) return tassista();
    if (s.l && (typeof s.l !== 'function' || s.l(G()))) { let v = verso(L); if (s.soloLati) v = [v[0], 0]; leva('leva', s.l, s.r, v, s); } if (s.d) leva('leva2', s.d, s.r, verso([NUDE]), s); void T;
  };
  // il tassista ha quattro modi di guidare, ognuno coi suoi posti
  const tassista = () => { const g = G(), c = g.co; if (g.s?.pagina !== 'viaggio' || !c) return; const [x, y] = verso([NUDE, LETT]); if (c.modo === 'leva' || c.modo === undefined) return leva('leva', P(() => [lar(g) * .3, alt(g) * .6]), 54, [x, y], {});
    const q = (k, on, p, dx = 0) => { if (on && !dita.has(k)) { const d = metti(k, p[0], p[1]); if (dx) ev(d, 'pointermove', p[0] + dx, p[1]); d.v = dx; } else if (on && dita.get(k).v !== dx) { ev(dita.get(k), 'pointermove', p[0] + dx, p[1]); dita.get(k).v = dx; } else if (!on && dita.has(k)) alza(k); }, m = b => [b.x + b.w / 2, b.y + b.h / 2];
    q('ster', x, [c.xv, c.cy], x * (c.modo === 'volante' ? 62 : 24)); q('gas', y < 0, m(c.pg)); q('fre', y > 0, m(c.pf)); };
  // trascinamenti che durano finché si tiene premuto
  let ult = 0; const passo = t => {
    const dt = min(.05, (t - ult) / 1000); ult = t; const m = viva(), s = m && S(); if (!m && dita.size) libera(); if (s?.fps && document.pointerLockElement && m.game.ui?.length) document.exitPointerLock();
    if (s?.tr || s?.gira) { const a = s.gira, v = verso(a && s.soloWASD ? [NUDE] : [NUDE, LETT]); if (v[0] || v[1]) { const g = m.game; let d = dita.get('tra'); if (!d) d = metti('tra', lar(g) * (a ? a[0] : .5), alt(g) * (a ? a[1] : .55)); const k = (a ? a[2] : s.tr) * (premuti.has('shift') ? .42 : 1) * dt / (v[0] && v[1] ? 1.414 : 1); ev(d, 'pointermove', d.x + v[0] * k, d.y + (a && !s.su ? 0 : v[1] * k)); } else if (dita.has('tra')) alza('tra'); }
    requestAnimationFrame(passo);
  }; requestAnimationFrame(passo);
  // il tasto principale di ciò che si vede: Invio lo preme
  const invio = () => { const over = document.querySelector('#over.on .big:not(.alt)'); if (over) { over.click(); return true; } const m = viva(), el = m?.game.el; if (!m) { const p = document.querySelector('#view:not([hidden]) #play'); if (p && !corre()) { p.click(); return true; } return false; }
    if (el) { const L = [...el.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent), y = L.filter(b => b.matches('.y,.p')), q = el.querySelector('[data-segue]') || (y.length === 1 ? y[0] : L.length === 1 ? L[0] : null); if (q) { q.click(); return true; } return false; }
    const u = m.game.ui || [], b = u.length === 1 ? u[0] : u.filter(b => /^(Avanti|Comincia|Gioca|Combatti|Parti|Prossim|Via|Ancora|Riprendi|Entr|Decolla|Salpa|Rotola|In sella|In guardia|Continua|Rivincita|Partenza|Al tavolo)/.test(b.k ?? b.t ?? '')).at(-1); if (b) { const d = metti('inv', b.x + b.w / 2, b.y + b.h / 2); setTimeout(() => dita.get('inv') === d && alza('inv'), 60); return true; }
    if (!lar(m.game)) return false; if (!TASTI[m.meta.id]?.k?.Enter) { metti('inv', lar(m.game) / 2, alt(m.game) / 2); setTimeout(() => alza('inv'), 60); return true; } return false; };
  // 1…9: la risposta con quel numero, dove c'è una fila sola di risposte
  const numero = i => { const el = viva()?.game.el; if (!el) return false; const C = {}; for (const b of el.querySelectorAll('button[data-a]:not(:disabled)')) if (b.offsetParent && b.dataset.v !== undefined) (C[b.dataset.a] ||= []).push(b); const F = Object.values(C).filter(L => L.length > 1 && L.length < 10); if (F.length !== 1 || !F[0][i]) return false; F[0][i].click(); return true; };
  // la tastierina disegnata: si scrive con le lettere vere (chi ha già i suoi tasti ha `kf`)
  const lettera = k => { const g = viva()?.game; if (!g || g.kf) return false; if (!g.el) { const L = (g.ui || []).filter(b => typeof b.k === 'string' && b.k.length === 1), b = L.length > 14 && L.find(b => b.k.toLowerCase() === k); if (b) b.fn({ x: b.x + b.w / 2, y: b.y + b.h / 2 }); return !!b; }
    const L = [...g.el.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent && b.textContent.trim().length === 1); if (L.length < 15) return false; const b = L.find(b => b.textContent.trim().toLowerCase() === k); b?.click(); return !!b; };
  const ferma = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key === 'Shift' ? 'shift' : e.key, m = viva(), s = S();
    if (k === 'Enter' && !e.repeat && !/^(BUTTON|A|SUMMARY)$/.test(document.activeElement?.tagName)) { if (!(m && typeof m.game.key === 'function' && ['bombe', 'conca', 'cinquesecondi', 'sigilli'].includes(m.meta.id)) && invio()) return ferma(e); }
    if (!m) return; if (/^[1-9]$/.test(k) && !e.repeat && !s?.k?.[k] && numero(+k - 1)) return ferma(e); if (!s && k.length === 1 && !e.repeat && lettera(k)) return ferma(e); if (!s) return; if (s.solo && !s.solo(G())) return;
    const nostra = NUDE[k] || LETT[k] || k === 'shift', az = s.k?.[k], usa = az && !((s.l && !s.soloWASD && (s.soloLati ? k.startsWith('Arrow') && k[5] !== 'D' : NUDE[k])) && typeof s.l === 'function' && s.l(G())); if (e.repeat) { if (usa || nostra && (s.l || s.d || s.tr || s.gira || s.sw || s.guida)) ferma(e); return; }
    if (nostra) premuti.add(k); if (usa) { azione(k, az); ferma(e); } else if (s.sw && NUDE[k]) { const [x, y, q] = s.sw, v = NUDE[k]; striscia('sw' + mosse++, [lar(G()) * x, alt(G()) * y, v[0] * q, v[1] * q]); ferma(e); } else if (nostra && (s.l || s.d || s.tr || s.gira || s.guida)) { governa(); if (!(s.fps && !s.l)) ferma(e); }
  }, true);
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key === 'Shift' ? 'shift' : e.key; premuti.delete(k); if (!viva()) return libera(); alza('k' + k); governa(); }, true);
  addEventListener('blur', libera);
  // in prima persona il mouse guarda e il clic spara
  cv.addEventListener('click', e => { const s = S(); if (s?.fps && !document.pointerLockElement && !G().ui?.length && !(G().modo === 'duelli' || G().fase === 'cavallo') && e.isTrusted) cv.requestPointerLock?.()?.catch?.(() => {}); });
  // la sincronia dei giochi a tempo: si batte anche con la barra
  addEventListener('keydown', e => { const t = document.querySelector('#view:not([hidden]) #tap'); if (t && e.key === ' ') { e.preventDefault(); if (!e.repeat) t.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } }, true);
  const preso = () => document.pointerLockElement === cv && S()?.fps;
  document.addEventListener('mousemove', e => { if (preso()) G().gira?.(e.movementX * .55, e.movementY * .55); });
  for (const t of ['pointerdown', 'pointermove', 'pointerup']) cv.addEventListener(t, e => { if (!e.isTrusted || !preso()) return; e.preventDefault(); e.stopImmediatePropagation(); if (t === 'pointerdown') { const p = F('fuoco')(G()); if (p) metti('mouse', p[0], p[1]); } if (t === 'pointerup') alza('mouse'); }, true);
  // la rotella: dove due dita ingrandiscono, due dita finte si allargano attorno al puntatore
  let z = null; addEventListener('wheel', e => { const m = viva(); if (!m || !ZOOM.has(m.meta.id) || e.ctrlKey) return; const t = e.target.closest?.('canvas,svg,[data-due]'); if (!t || !stage.contains(t)) return; e.preventDefault(); const R = casa(), x = e.clientX - R.left, y = e.clientY - R.top;
    if (!z) { z = { x, y, r: 70 }; metti('z1', x - 70, y); metti('z2', x + 70, y); } z.r = max(12, min(400, z.r * Math.exp(-e.deltaY / 500))); const a = dita.get('z1'), b = dita.get('z2'); if (a && b) { ev(a, 'pointermove', z.x - z.r, z.y); ev(b, 'pointermove', z.x + z.r, z.y); } clearTimeout(z.t); z.t = setTimeout(() => { z = null; alza('z1'); alza('z2'); }, 180); }, { passive: false });
  self.__tastiera = { dita, premuti };
}
export const ZOOM = new Set(['tassista', 'colline', 'contese', 'miralunga', 'mira', 'pianeta', 'salvali', 'sigilli', 'tribu', 'vessilli', 'avanzata', 'casanuova', 'biliardo', 'rioni', 'circolo', 'labirinto']);
