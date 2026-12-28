// Parole spiegate al tocco e passi della prima volta.
export const PAROLE = {
  cm: ['Chord melody', 'Si suona tutto con uno strumento solo: la melodia sta nella nota più acuta, gli accordi e il basso stanno sotto.'],
  battuta: ['Battuta', 'Un piccolo gruppo di battiti che si ripete uguale: quasi sempre quattro, a volte tre. Il primo si chiama «uno» ed è il più forte.'],
  tonalita: ['Tonalità', 'La nota e la scala attorno a cui gira la canzone: «Sol maggiore», «La minore». Serve per proporre gli accordi giusti. Una tonalità maggiore e la sua relativa minore hanno le stesse note: si distinguono da dove la canzone riposa.'],
  posizione: ['Posizione', 'Dove si mettono le dita per suonare un accordo. La melodia è la nota rossa, in cima.'],
  barre: ['Barré', 'Un dito solo, di solito l’indice, preme più corde insieme.'],
  tab: ['Tablatura', 'Sei linee, una per corda: in alto il mi acuto. Il numero dice quale tasto premere, 0 è la corda a vuoto. I numeri rossi sono la melodia; sotto, i gambi dicono quanto dura.'],
  spartito: ['Spartito', 'Le note rosse sono la melodia, quelle verdi l’accordo. Con la chitarra le note si scrivono un’ottava sopra a come suonano: lo dice il piccolo 8 sotto la chiave.'],
  strada: ['Strada di tasti', 'Come un rullo di pianoforte: ogni riga è un tasto, più in alto è più acuto, più lungo è più tenuto. Rosso la melodia, verde la mano destra, blu la sinistra.'],
  fiducia: ['Quanto è sicuro', 'L’app confronta le note che sente con tutti gli accordi. Senza segno: è abbastanza sicura. «?»: ha un rivale vicino. «??»: ha tirato a indovinare. L’orecchio decide.'],
  ruolo: ['I colori degli accordi', 'Verde: si è a casa. Azzurro: ci si allontana. Arancio: tensione, vuole tornare a casa.'],
  prop: ['Proposte', 'In viola c’è quello che propone l’app o l’AI. Non cambia niente finché non la usi, e si può annullare.'],
};
export const GUIDA = [
  ['Qui le prime quattro battute sono già fatte. Tocca il triangolo e ascolta la traccia con sopra l’arrangiamento.', G => G.mo.suona],
  ['Tocca «Mia»: senti solo la parte da suonare, senza la traccia.', G => G.s.chi === 'mia'],
  ['Più avanti è vuoto: scorri il foglio. Poi trascina il dito sui numeri in alto, da 8 a 9.', G => G.s.sel && G.s.sel[1] - G.s.sel[0] >= 4 && G.s.sel[1] > 28],
  ['Apri «Aiuti» e tocca «Accordi»: l’app ascolta quel tratto.', G => G.prop?.acc?.length && !G.prop.solo],
  ['Il viola è una proposta, «?» vuol dire che non è sicura. Tocca «Usa tutte».', G => !G.prop && G.d.acc.some(a => a.b >= 28 * 12)],
  ['Ora la nota che canta: in «Aiuti» tocca «Melodia», poi «Usa tutte».', G => !G.prop && G.d.mel.some(n => n.b >= 28 * 12)],
  ['Apri «Dita». Tocca sul foglio uno degli accordi nuovi, poi scegli una posizione: la nota rossa è la melodia.', G => G.d.acc.some(a => a.b >= 28 * 12 && (a.g || a.k))],
  ['Risenti tutto con calma: tocca la velocità, scegli 70% e torna ad ascoltare «Insieme».', G => G.s.vel < 1 && G.s.chi === 'insieme' && G.mo.suona],
  ['Questo è tutto il giro. Le posizioni che mancano le metti tu, o le chiedi in «Aiuti». Poi carica una canzone tua.', () => false],
];
export const PASSI = [['asc', 'Ascolta', 'Batti quando cambia l’accordo'], ['acc', 'Accordi', 'Confrontali con la traccia'], ['mel', 'Melodia', 'La nota che canta'], ['ves', 'Dita', 'Una posizione per accordo'], ['sop', 'Suona sopra', 'A tempo con il disco, che cala']];
