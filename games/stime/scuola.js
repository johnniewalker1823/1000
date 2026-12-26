// La scuola delle stime: dieci lezioni brevi. Ogni lezione: passi { t, d } con una figura che cambia, poi cinque esercizi creati al momento.
// E = come si crea un esercizio: nome di un tipo di occhio.js, oppure ['scelta', tipo di errore], 'sicuro', 'accordo'
import { num, con, tondo } from './conti.js';
const { pow, log10, abs, sqrt } = Math;
export const LEZIONI = [
  { id: 'grandezza', n: 'Quanti zeri?', f: 'magnifying-glass', c: '#6cc4ff', s: 'Prima il numero di zeri, poi il resto.', P: [
    { t: 'In una stima conta soprattutto quanti zeri ha il numero. Fra 3 mila e 4 mila cambia poco. Fra 3 mila e 30 mila cambia tutto.', d: { T: 'riga', V: [3000], s: 4000 } },
    { t: 'La linea che userai è fatta così: ogni passo vale dieci volte quello prima. Il numero giusto e il tuo si confrontano qui sopra.', d: { T: 'riga', V: [3000], s: 30000 } }], E: ['ordine', 'ordine', 'zeri', 'ordine', 'zeri'] },
  { id: 'zeri', n: 'Moltiplicare a occhio', f: 'two-coins', c: '#ffc233', s: 'Le cifre si moltiplicano, gli zeri si sommano.', P: [
    { t: 'Per 300 × 4.000 si separano le cifre dagli zeri: 3 e 4 da una parte, due zeri e tre zeri dall’altra.', d: { T: 'zeri', C: [3, 4], D: [2, 3] }, p: .1 },
    { t: '3 × 4 = 12. Due zeri più tre zeri fanno cinque zeri. Viene 1.200.000: un milione e duecentomila.', d: { T: 'zeri', C: [3, 4], D: [2, 3] } }], E: ['zeri', 'zeri', 'divisi', 'zeri', 'divisi'] },
  { id: 'arrotonda', n: 'Arrotonda e vai', f: 'sprint', c: '#5fe0b0', s: 'Una cifra sola basta quasi sempre.', P: [
    { t: '3.870 × 51 è scomodo. 4 mila × 50 si fa a mente: 200 mila.', d: { T: 'riga', V: [200000], s: 197370 } },
    { t: 'Il conto preciso dà 197.370. Arrotondando un numero in su e l’altro in giù, l’errore quasi sparisce.', d: { T: 'compensa', E: [log10(4000 / 3870), log10(50 / 51)] } }], E: ['brutti', 'brutti', 'brutti', 'brutti', 'brutti'] },
  { id: 'spezza', n: 'Spezza la domanda', f: 'crowbar', c: '#ff8fb8', s: 'Da un numero ignoto a due o tre quasi noti.', P: [
    { t: 'Quanta acqua c’è in una piscina olimpionica? Così, a naso, non si sa. Ma una piscina è lunga, larga e profonda.', d: { T: 'zeri', C: [5, 2.5, 2], D: [1, 1, 0] }, p: .1 },
    { t: '50 metri × 25 metri × 2 metri = 2.500 metri cubi. Tre pezzi facili al posto di uno difficile.', d: { T: 'riga', V: [2500], s: 2500 } },
    { t: 'Una strada buona arriva all’unità giusta: metri per metri per metri fanno metri cubi, e la domanda chiedeva proprio quelli.', d: { T: 'unita', u: 'm³', w: 'litri', k: 1000 } }], E: ['scelta', 'scelta', 'scelta', 'scelta', 'scelta'] },
  { id: 'noti', n: 'Pezzi che conosci', f: 'key', c: '#ffd24a', s: 'Un pezzo ignoto non aiuta: sposta il problema.', P: [
    { t: 'Spezzare serve solo se i pezzi sono più facili della domanda. «Quante persone entrano in un’ora» si può immaginare. «Quanto incassa in un anno» no.', d: { T: 'noti', L: [['three-friends', '#5fe0b0', 1, 'in un’ora'], ['coins', '#ff7a5f', 0, 'in un anno']] } },
    { t: 'Prima di partire chiediti di ogni pezzo: l’ho mai visto, contato, letto? Se la risposta è no per tutti, cambia strada.', d: { T: 'noti', L: [['stairs', '#5fe0b0', 1, 'un gradino'], ['fishing', '#ff7a5f', 0, 'i pesci'], ['cheese-wedge', '#5fe0b0', 1, 'una pizza']] } }], E: ['scelta:buio', 'scelta:buio', 'scelta:buio', 'scelta:buio', 'scelta:buio'] },
  { id: 'doppi', n: 'Né doppi né inutili', f: 'scales', c: '#b79cf0', s: 'Ogni cosa si conta una volta sola.', P: [
    { t: 'In un campionato a 20 squadre ognuna gioca 38 partite. 20 × 38 fa 760, ma le partite sono 380: ogni partita è stata contata due volte, una per squadra.', d: { T: 'compensa', E: [log10(2)] } },
    { t: 'Un pezzo inutile è altrettanto dannoso: moltiplicare per qualcosa che non c’entra sposta il risultato e non lo si nota.', d: { T: 'compensa', E: [.02, .7] } }], E: ['scelta:doppio', 'scelta:inutile', 'scelta:doppio', 'scelta:inutile', 'scelta:doppio'] },
  { id: 'mezzo', n: 'La via di mezzo', f: 'path-distance', c: '#5fe0b0', s: 'Fra troppo poco e troppo, in proporzione.', P: [
    { t: 'Non sai un numero? Cerca un «di sicuro troppo poco» e un «di sicuro troppo». Per esempio 10 e 1.000.', d: { T: 'mezzo', a: 10, b: 1000, v: 100, w: 10, somma: 505 }, p: .1 },
    { t: 'La metà della somma è 505: dieci volte vicino al troppo, lontanissimo dal poco. La via di mezzo giusta è 100: dieci volte il primo, un decimo del secondo.', d: { T: 'mezzo', a: 10, b: 1000, v: 100, w: 10, somma: 505 } },
    { t: 'Si chiama media geometrica. In pratica: moltiplica il troppo poco finché arrivi a metà strada verso il troppo.', d: { T: 'mezzo', a: 200, b: 5000, v: 1000, w: 5, somma: 2600 } }], E: ['mezzo', 'mezzo', 'mezzo', 'mezzo', 'mezzo'] },
  { id: 'margine', n: 'Il margine onesto', f: 'bow-arrow', c: '#ff7a5f', s: 'Dire quanto si dubita, e avere ragione.', P: [
    { t: 'Accanto a ogni stima di’ quanto puoi sbagliare. «Più o meno» vuol dire: il vero sta fra la metà e il doppio.', d: { T: 'riga', V: [1000], s: 1500 } },
    { t: 'Un margine è onesto se il vero ci cade dentro circa otto volte su dieci. Sempre dentro: è troppo largo. Spesso fuori: è troppo stretto.', d: { T: 'compensa', E: [.1, -.15, .05] } }], E: ['sicuro', 'sicuro', 'sicuro', 'sicuro', 'sicuro'] },
  { id: 'unita', n: 'Le unità', f: 'weight-scale', c: '#6cc4ff', s: 'Il posto dove si perdono più zeri.', P: [
    { t: 'In un metro quadrato ci stanno 100 × 100 centimetri quadrati: 10 mila, non 100. Con i metri cubi va moltiplicato tre volte.', d: { T: 'unita', u: 'm²', w: 'cm²', k: 1e4 } },
    { t: 'Un metro cubo tiene mille litri. Un chilometro quadrato è un milione di metri quadrati.', d: { T: 'unita', u: 'm³', w: 'litri', k: 1000 } }], E: ['unita', 'unita', 'unita', 'unita', 'unita'] },
  { id: 'due', n: 'Errori e controprove', f: 'shaking-hands', c: '#ffc233', s: 'Gli errori si compensano. Due strade si controllano.', P: [
    { t: 'Un pezzo due volte troppo grande e uno due volte troppo piccolo: il prodotto è giusto. Con più pezzi, gli errori in parte si mangiano fra loro.', d: { T: 'compensa', E: [log10(2), -log10(2)] } },
    { t: 'Ma se ogni pezzo sbaglia dallo stesso lato, si paga tutto. Per accorgersene serve una seconda strada, fatta di pezzi diversi.', d: { T: 'compensa', E: [log10(2), log10(2)] } },
    { t: 'Se le due strade si toccano, la via di mezzo di solito è meglio di entrambe. Se sono lontane, c’è un pezzo da rivedere.', d: { T: 'mezzo', a: 2000, b: 8000, v: 4000, w: 2, somma: 5000 } }], E: ['compensa', 'accordo', 'compensa', 'accordo', 'compensa'] },
];
// due strade con i loro margini: si toccano o no?
export function accordo(r, l) {
  const s = r.pick([2, 3, 4, 5, 6]) * pow(10, r.int(2, 7)), m1 = r.pick([1.5, 2, 3]), m2 = r.pick([1.5, 2, 3]), si = r() < .5, somma = log10(m1) + log10(m2), dist = si ? somma * (.25 + r() * .5) : somma * (1.5 + r()), t = tondo(s * pow(10, dist * r.pick([1, -1]))), tocca = abs(log10(t / s)) <= somma, medio = tondo(sqrt(s * t));
  const O = [`Si toccano: tengo circa ${num(medio)}`, 'Sono lontane: rivedo i pezzi'], pr = m => `${num(s / m)}`;
  return { k: 'occhio', T: 'accordo', t: `La prima strada dà ${num(s)}, fra ${num(s / m1)} e ${num(s * m1)}. La seconda dà ${num(t)}, fra ${num(t / m2)} e ${num(t * m2)}. Che cosa fai?`, f: '', d: { T: 'due', s, m: m1, t, m2 }, o: O, ok: tocca ? 0 : 1, V: [medio, 0], p: tocca ? `I due margini hanno un tratto in comune. La via di mezzo fra ${num(s)} e ${num(t)} è circa ${num(medio)}.` : `Non c’è nemmeno un numero che vada bene a tutte e due. Una delle strade ha un pezzo sbagliato, o un margine troppo sicuro.` };
}
