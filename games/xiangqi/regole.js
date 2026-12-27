// Tutto ciò che il tavolo comune (banco.js) deve sapere degli scacchi cinesi: nomi, colori, persone, lezioni, problemi, testo delle regole.
import { Motore, SOL, CON, ELE, CAV, CAN, CAR, GEN } from './motore.js';
import { SOCI } from './persone.js';
import { LEZ } from './lezioni.js';
import { PROB } from './posizioni.js';
const ART = ['', 'il soldato', 'il consigliere', 'l’elefante', 'il cavallo', 'il cannone', 'il carro', 'il generale'];
const riga = (g, k, t) => `<div>${g.im(k, 42)}${g.im(-k, 42)}<p class="z0">${t}</p></div>`;
export const R = {
  id: 'xiangqi', Motore, SOCI, LEZ, PROB, ART, VUOTA: Motore.VUOTA, comuni: [SOL, SOL, CAV, CAN, CAR, ELE], salta: 0, sotto: 252, volte: 'terza', reale: 'generale',
  COL: { 1: '#ff8a72', '-1': '#8fd9c0' }, lati: { 1: 'il rosso', '-1': 'il nero' }, plur: { 1: 'i rossi', '-1': 'i neri' }, icP: [GEN, CAN, CAV, CAR, SOL], conta0: () => ({ [CAR]: 2, [CAN]: 2, [CAV]: 2, [ELE]: 2, [CON]: 2, [SOL]: 5 }), probT: 'Muove il rosso, in basso.',
  fini: { matto: 'Scacco matto', stallo: 'Nessuna mossa possibile: qui vale come il matto', scacchi: 'Scacchi senza fine: perde chi li dà', caccia: 'Caccia senza fine: perde chi insegue', ripetuta: 'La stessa posizione per la terza volta', pochi: 'Non resta nessun pezzo che possa vincere', calma: 'Sessanta mosse a testa senza prese' },
  regole: g => `${riga(g, GEN, '<b>Generale.</b> Un passo dritto, senza uscire dal palazzo. I due generali non possono stare uno di fronte all’altro sulla stessa colonna senza pezzi in mezzo.')}${riga(g, CON, '<b>Consigliere.</b> Un passo in diagonale, dentro il palazzo.')}${riga(g, ELE, '<b>Elefante.</b> Due passi in diagonale. Non passa il fiume. Un pezzo a metà strada lo ferma.')}${riga(g, CAV, '<b>Cavallo.</b> Un passo dritto e uno in diagonale. Un pezzo accanto, nella direzione in cui parte, lo ferma.')}${riga(g, CAR, '<b>Carro.</b> Dritto quanto vuole.')}${riga(g, CAN, '<b>Cannone.</b> Si muove come il carro, ma per prendere deve saltare esattamente un pezzo, suo o dell’altro.')}${riga(g, SOL, '<b>Soldato.</b> Un passo avanti. Passato il fiume, anche di lato. Mai indietro.')}
<p class="z0"><b>Come finisce.</b> Vince chi dà scacco matto. Perde anche chi non ha più mosse.</p>
<p class="z0"><b>Scacchi e cacce senza fine.</b> Chi dà sempre scacco, o insegue sempre lo stesso pezzo senza difesa, deve smettere, altrimenti perde. Generali e soldati possono inseguire; un soldato che non ha passato il fiume si può inseguire. Se uno dà scacco e l’altro insegue, deve cambiare chi dà scacco. Se nessuno è in colpa, o lo sono tutti e due, è pari.</p>
<p class="z0">Le federazioni contano le ripetizioni in modi diversi. Qui si guarda la terza volta che torna la stessa posizione, con le regole asiatiche. Sono nostre due semplificazioni: è pari dopo sessanta mosse a testa senza prese, e quando a nessuno resta un pezzo che possa vincere.</p>
<p class="dim z0">Fonti: Wikipedia in inglese, voce <a href="https://en.wikipedia.org/wiki/Xiangqi" target="_blank" rel="noopener">Xiangqi</a>; regole asiatiche della caccia come le applica il programma libero <a href="https://github.com/fairy-stockfish/Fairy-Stockfish" target="_blank" rel="noopener">Fairy-Stockfish</a>. Ideogrammi dal carattere LXGW WenKai TC (licenza OFL).</p>`,
};
