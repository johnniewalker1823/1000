// L'Arte breve di Raimondo Lullo: alfabeto, definizioni, camere e ruote. Tutto preso dall'Ars brevis (Pisa, gennaio 1308), testo latino nell'edizione di Strasburgo 1617; traduzione nostra.
export const LET = 'BCDEFGHIK';
export const COL = {
  A: { n: 'Principi assoluti', d: 'prima figura', q: 'il principio assoluto', c: '#ffc233' },
  T: { n: 'Principi relativi', d: 'seconda figura', q: 'il principio relativo', c: '#5fe0b0' },
  Q: { n: 'Domande', d: 'le regole', q: 'la domanda', c: '#7cc7ff' },
  S: { n: 'Soggetti', d: 'tutto ciò che esiste', q: 'il soggetto', c: '#ff9ec7' },
  V: { n: 'Virtù', d: 'gli abiti buoni', q: 'la virtù', c: '#f6ecd6' },
  Z: { n: 'Vizi', d: 'gli abiti cattivi', q: 'il vizio', c: '#ff8f6b' }
};
// parola | figura | definizione | aggettivo (solo A e T) | articolo
const D = {
  A: ['bontà|shaking-hands|ciò per cui il bene fa il bene; essere è bene, non essere è male|buon|la', 'grandezza|oak|ciò per cui bontà, durata e tutto il resto sono grandi|grande|la', 'durata|sands-of-time|ciò per cui bontà, grandezza e tutto il resto durano|durevol|la', 'potere|biceps|ciò per cui bontà e grandezza possono esistere e agire|potente|il', 'sapienza|barn-owl|ciò per cui chi sa comprende|conoscibile|la', 'volontà|hearts|ciò per cui bontà e grandezza si fanno desiderare|amabile|la', 'virtù|laurel-crown|l’origine che unisce bontà, grandezza e gli altri principi|virtuos|la', 'verità|candle-light|ciò che è vero della bontà, della grandezza e del resto|ver|la', 'gloria|sun|il piacere in cui bontà e grandezza trovano riposo|glorios|la'],
  T: ['differenza||ciò per cui le ragioni restano chiare e non si confondono|differente|la', 'concordanza||ciò per cui le cose vanno d’accordo, in uno e in molti|concorde|la', 'contrarietà||il resistersi a vicenda di cose che hanno fini diversi|contrari|la', 'principio||ciò che viene prima di tutto il resto|principio|il', 'mezzo||il luogo in cui il fine scorre nel principio e il principio torna al fine|mezzo|il', 'fine||ciò in cui il principio trova riposo|fine|il', 'maggioranza||l’immagine di ciò che è senza misura|maggiore|la', 'uguaglianza||il luogo in cui trova riposo il fine della concordanza|uguale|la', 'minoranza||ciò che sta vicino al nulla|minore|la'],
  Q: ['se è|uncertainty|si suppongono possibili il sì e il no, senza legarsi a ciò che si crede', 'che cos’è|magnifying-glass|si cerca la definizione della cosa', 'di che cosa è|stone-block|da che cosa viene, di che cosa è fatta, di chi è', 'perché è|discussion|la sua forma e il suo scopo', 'quanto è|coins|la quantità, continua o a pezzi', 'quale è|grapes|le sue qualità, proprie o prese da altro', 'quando è|alarm-clock|il suo stare nel tempo', 'dove è|footsteps|il suo stare in un luogo', 'come e con che cosa è|gears|il modo in cui è e lo strumento con cui agisce'],
  S: ['Dio||l’essere che fuori di sé non ha bisogno di niente', 'angelo|feather|lo spirito non unito a un corpo', 'cielo|moon|la prima sostanza che si muove', 'uomo|person|l’animale che fa essere uomini', 'immaginazione|dragon-head|la potenza a cui spetta immaginare', 'sensi|hand|la potenza a cui spetta sentire', 'vita delle piante|plant-seed|la potenza a cui spetta far crescere', 'elementi|burning-embers|la potenza di fuoco, aria, acqua e terra', 'strumenti|hammer-nails|ciò con cui si agisce: l’occhio per vedere, il martello per costruire'],
  V: ['giustizia|scales|l’abito con cui chi è giusto agisce giustamente', 'prudenza|spyglass|l’abito con cui chi è prudente usa la prudenza', 'fortezza|white-tower|l’abito con cui chi ha il cuore forte agisce con coraggio', 'temperanza|jeweled-chalice|l’abito con cui si agisce con misura', 'fede|church|l’abito con cui si crede vero ciò che non si sente e non si comprende', 'speranza|daisy|l’abito con cui si attende il perdono e si confida in un amico buono e potente', 'carità|sliced-bread|la virtù con cui chi ha dei beni propri li fa comuni', 'pazienza|tortoise|l’abito con cui si vince e non si è vinti', 'pietà|bleeding-heart|l’abito con cui ci si addolora dei mali del prossimo'],
  Z: ['avarizia|gold-stack|l’abito con cui un ricco è povero e mendica', 'gola|meat|l’abito con cui si finisce in prigione, e poi nella malattia e nella povertà', 'lussuria|cherry|l’abito con cui si usano male le proprie potenze, contro l’ordine del matrimonio', 'superbia|king|l’abito con cui ci si sforza di stare sopra a tutti', 'accidia|rat|l’abito con cui ci si addolora del bene altrui e si gode del male altrui', 'invidia|robber|l’abito con cui si desiderano ingiustamente i beni altrui', 'ira|power-lightning|l’abito con cui si lega la propria libertà di decidere', 'menzogna|domino-mask|l’abito con cui si parla contro la verità della cosa', 'incostanza|windmill|l’abito con cui si cambia in molti modi']
};
// VOCI[colonna][lettera] = { n nome, f figura, d definizione, a aggettivo, art articolo }
export const VOCI = Object.fromEntries(Object.entries(D).map(([c, L]) => [c, Object.fromEntries(L.map((x, i) => { const [n, f, d, a, art] = x.split('|'); return [LET[i], { c, l: LET[i], n, f, d, a, art }]; }))]));
export const voce = k => VOCI[k[0]][k[1]]; // 'AB' = bontà
export const idx = l => LET.indexOf(l), giro = n => LET[((n % 9) + 9) % 9];
/* ---------- l'alfabeto a mente: diciotto tappe da tre lettere ---------- */
export const TAPPE = [...'ATQSVZ'].flatMap(c => ['BCD', 'EFG', 'HIK'].map(g => [...g].map(l => c + l)));
export function domandaAlfa(st, r, i, evita) {
  const nuove = TAPPE[Math.min(st, TAPPE.length - 1)], vecchie = TAPPE.slice(0, st).flat(), fin = st >= TAPPE.length;
  for (let t = 0; t < 40; t++) { const k = r.pick(!fin && (i % 2 === 0 || !vecchie.length) ? nuove : vecchie.length ? vecchie : nuove); if (k === evita && t < 39) continue; const tipo = i % 4 === 3 ? 'nome' : i % 3 === 1 && st > 0 ? 'def' : 'let', q = { k, tipo }; if (tipo === 'nome') { const alt = r.shuffle([...LET].filter(l => l !== k[1])).slice(0, 3).map(l => k[0] + l); q.op = r.shuffle([k, ...alt]); } return q; }
}
/* ---------- le ruote: il cerchio grande è fermo; o1 e o2 = quale posto dell'alfabeto sta sotto la B ---------- */
export const sotto = (p, cerchio, l) => giro(idx(l) + (cerchio === 1 ? p.o1 : p.o2)); // sotto la lettera l del cerchio grande
export function provaRuota(l, r) {
  const due = l >= 4, p = { l, due, o1: 0, o2: 0, M: [] }, lun = l < 3 ? 3 : l < 8 ? 5 : 8, gira = () => r.int(1, lun);
  const met = (c, sopra, sot, chi) => p.M.push({ c, t: l >= 9 ? `Cerchio ${c === 1 ? 'di mezzo' : 'piccolo'}: <b>${sot}</b> sotto la <b>${sopra}</b> ${chi === 'del cerchio grande' ? 'del grande' : 'di quello di mezzo'}.` : `Gira il cerchio ${c === 1 ? 'di mezzo' : 'piccolo'} finché la sua <b>${sot}</b> sta sotto la <b>${sopra}</b> ${chi}.` });
  { const L = l < 2 ? 'B' : r.pick(LET), a = gira(); p.o1 = a; met(1, L, sotto(p, 1, L), 'del cerchio grande'); }
  if (due) { const b = gira(), L = l < 6 ? 'B' : r.pick(LET), rel = l >= 7 && r() < .6; p.o2 = (p.o1 + b) % 9; met(2, rel ? sotto(p, 1, L) : L, sotto(p, 2, L), rel ? 'del cerchio di mezzo' : 'del cerchio grande'); }
  const extra = l < 9 ? 0 : l < 14 ? 1 : l < 19 ? 2 : 3;
  for (let i = 0; i < extra; i++) { const c = r() < .5 ? 1 : 2, k = r.int(1, l < 12 ? 2 : 4), ind = l >= 11 && r() < .5; if (c === 1) p.o1 = (p.o1 + (ind ? 9 - k : k)) % 9; else p.o2 = (p.o2 + (ind ? 9 - k : k)) % 9; p.M.push({ c, t: `Cerchio ${c === 1 ? 'di mezzo' : 'piccolo'}: <b>${ind ? 'indietro' : 'avanti'} di ${k}</b>.` }); }
  const X = r.pick(LET), al = l >= 6 && r() < .35, c = due && (l < 6 || r() < .7) ? 2 : 1, par = l >= 10 && r() < .5, col = r() < .5 ? 'A' : 'T', nome = x => { const v = VOCI[col][x]; return par ? `${v.n === 'uguaglianza' ? 'l’' : v.art + ' '}<b>${v.n}</b>` : `la <b>${x}</b>`; };
  if (al) { const y = sotto(p, c, X); p.d = `Sopra ${nome(y)} del cerchio ${c === 1 ? 'di mezzo' : 'piccolo'}, quale lettera c’è nel cerchio grande?`; p.g = X; } else { p.d = `Sotto ${nome(X)} del cerchio grande, quale lettera c’è nel cerchio ${c === 1 ? 'di mezzo' : 'piccolo'}?`; p.g = sotto(p, c, X); }
  if (par) p.par = nome(al ? sotto(p, c, X) : X) + ` è la ${al ? sotto(p, c, X) : X}`; p.x = X; p.cq = c; return p;
}
/* ---------- la terza figura: svuotare una camera ---------- */
export const parole = cam => [...cam].flatMap(l => ['A' + l, 'T' + l]);
export function frase(s, p) { const S = voce(s), P = voce(p); let a = P.a; if (!/[ei]$|principio|mezzo/.test(a) || a === 'contrari') a = a === 'durevol' ? 'durevole' : a === 'buon' ? (S.art === 'il' ? 'buono' : 'buona') : a + (S.art === 'il' ? 'o' : 'a'); return `${S.n === 'uguaglianza' ? 'l’' : S.art + ' '}${S.n} è ${a}`; }
export const tutte = cam => { const W = parole(cam), T = []; for (const s of W) for (const p of W) if (s !== p) T.push(s + p); return T; };
export const CAMERE = [...LET].flatMap((a, i) => [...LET.slice(i + 1)].map(b => a + b));
