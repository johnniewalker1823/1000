// Parole spiegate al tocco e passi della prima volta.
export const PAROLE = {
  cm: ['Chord melody', 'Si suona tutto con uno strumento solo: melodia, accordi e basso insieme. Spesso la melodia è la nota più acuta, perché così si sente meglio, ma può stare anche in mezzo o al basso.'],
  battuta: ['Battuta', 'Un piccolo gruppo di battiti che si ripete uguale: quasi sempre quattro, a volte tre. Il primo si chiama «uno» ed è il più forte.'],
  tonalita: ['Tonalità', 'La nota e la scala attorno a cui gira la canzone: «Sol maggiore», «La minore». Serve per proporre gli accordi giusti. Una tonalità maggiore e la sua relativa minore hanno le stesse note: si distinguono da dove la canzone riposa.'],
  posizione: ['Posizione', 'Dove si mettono le dita per suonare un accordo. La melodia è la nota rossa: di solito in cima, ma non per forza.'],
  barre: ['Barré', 'Un dito solo, di solito l’indice, preme più corde insieme.'],
  tab: ['Tablatura', 'Sei linee, una per corda: in alto il mi acuto. Il numero dice quale tasto premere, 0 è la corda a vuoto. I numeri rossi sono la melodia, i verdi le voci interne, i blu il basso. I gambi dicono quanto dura ogni nota. H è un legato in su, P un legato in giù, la barra una scivolata, l’onda un accordo strappato.'],
  spartito: ['Spartito', 'Le note rosse sono la melodia, quelle verdi l’accordo e le voci interne, quelle blu il basso. I gambi in su e in giù tengono distinte le voci. Con la chitarra le note si scrivono un’ottava sopra a come suonano: lo dice il piccolo 8 sotto la chiave.'],
  strada: ['Strada di tasti', 'Come un rullo di pianoforte: ogni riga è un tasto, più in alto è più acuto, più lungo è più tenuto. Rosso la melodia, verde la mano destra, blu la sinistra.'],
  figura: ['Figura', 'Un modo di muovere le note dell’accordo: tutte insieme, una alla volta, il basso da solo e poi il resto. Si applica a una battuta, a un tratto o a una parte, e poi ogni nota si può cambiare.'],
  voci: ['Voci', 'Le linee che suonano insieme. La melodia si canta. Il basso è la più grave e regge tutto. Le voci interne riempiono in mezzo: possono muoversi mentre la melodia tiene una nota lunga.'],
  legato: ['Legato e scivolata', 'Legato: la seconda nota si fa con la mano sinistra, senza pizzicare di nuovo. In su si martella il dito, in giù si strappa via. Scivolata: lo stesso dito corre sulla corda fino alla nota nuova.'],
  effetti: ['Effetti', 'Corda tirata: il dito spinge la corda di lato e la nota sale; in tablatura una freccia, ½ per mezzo tono e 1 per un tono. Vibrato: il dito oscilla sul tasto, segnato con un’onda. Armonico: si sfiora la corda sopra il tasto 5, 7 o 12 senza premere, e viene un suono acuto e leggero; in tablatura il numero sta fra due punte, sullo spartito la testa è a rombo, scritta dove si sfiora.'],
  accordatura: ['Accordatura', 'A quali note sono tirate le sei corde a vuoto, dalla più grave. Cambiarla sposta le note su altri tasti e regala corde a vuoto diverse. Si cambia in «Altro», nella pagina della canzone.'],
  fiducia: ['Quanto è sicuro', 'L’app confronta le note che sente con tutti gli accordi. Senza segno: è abbastanza sicura. «?»: ha un rivale vicino. «??»: ha tirato a indovinare. L’orecchio decide.'],
  ruolo: ['I colori degli accordi', 'Verde: si è a casa. Azzurro: ci si allontana. Arancio: tensione, vuole tornare a casa.'],
  prop: ['Proposte', 'In viola c’è quello che propone l’app o l’AI. Non cambia niente finché non la usi, e si può annullare.'],
};
export const GUIDA = [
  ['Qui le prime quattro battute sono già fatte. Tocca il triangolo e ascolta la traccia con sopra l’arrangiamento.', G => G.mo.suona],
  ['Tocca «Mia»: senti solo la parte da suonare, senza la traccia.', G => G.s.chi === 'mia'],
  ['Le battute 6 e 7 sono più ricche: basso che si muove, voci in mezzo, arpeggio. Trascina sui numeri da 6 a 7 e ascolta.', G => G.mo.suona && G.s.sel && G.s.sel[0] <= 20 && G.s.sel[1] >= 28, 1],
  ['Smontala: «Figure», poi «Nota per nota», poi tocca una nota. La freccia in alto annulla ogni cambio.', G => G.s.scheda === 'not' && !!G.nota?.v, 1],
  ['Più avanti è vuoto: scorri il foglio. Poi trascina il dito sui numeri in alto, da 8 a 9.', G => G.s.sel && G.s.sel[1] - G.s.sel[0] >= 4 && G.s.sel[1] > 28],
  ['Apri «Aiuti» e tocca «Accordi»: l’app ascolta quel tratto.', G => G.prop?.acc?.length && !G.prop.solo],
  ['Il viola è una proposta, «?» vuol dire che non è sicura. Tocca «Usa tutte».', G => !G.prop && G.d.acc.some(a => a.b >= 28 * 12)],
  ['Ora la nota che canta: in «Aiuti» tocca «Melodia», poi «Usa tutte».', G => !G.prop && G.d.mel.some(n => n.b >= 28 * 12)],
  ['Apri «Dita». Tocca sul foglio uno degli accordi nuovi, poi scegli una posizione: la nota rossa è la melodia.', G => G.d.acc.some(a => a.b >= 28 * 12 && (a.g || a.k))],
  ['Risenti tutto con calma: tocca la velocità, scegli 70% e torna ad ascoltare «Insieme».', G => G.s.vel < 1 && G.s.chi === 'insieme' && G.mo.suona],
  ['Questo è tutto il giro. Le posizioni che mancano le metti tu, o le chiedi in «Aiuti». In «Figure» le fai muovere. Poi carica una canzone tua.', () => false],
];
export const PASSI = [['asc', 'Ascolta', 'Batti quando cambia l’accordo'], ['acc', 'Accordi', 'Confrontali con la traccia'], ['mel', 'Melodia', 'La nota che canta'], ['ves', 'Dita', 'Una posizione per accordo, poi se vuoi una figura'], ['sop', 'Suona sopra', 'A tempo con il disco, che cala']];
