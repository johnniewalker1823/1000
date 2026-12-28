// Parole spiegate al tocco e presentazione delle prove.
export const NOMI = { basso: 'Il basso', tipo: 'Che accordo è', ruolo: 'Il posto della nota', quale: 'Quale è cambiato', riarmo: 'Lo scambio', voce: 'La voce che si muove', frase: 'La frase intera', tempo: 'A tempo' };
export const PRIMA = {
  basso: ['Sopra l’acqua c’è la melodia. Sotto, al buio, c’è quello che la regge.', 'Ascolta la nota più grave e ritrovala. «A confronto» fa sentire l’originale e poi il tuo.'],
  tipo: ['La nota in cima e il basso restano gli stessi. Cambia quello che c’è in mezzo.', 'Prova le scelte finché il tuo accordo suona uguale all’originale.'],
  ruolo: ['La nota in cima è sempre quella, ma per ogni accordo è una cosa diversa: può essere la fondamentale, la terza, la quinta, una nota di colore.', 'Ogni scelta le mette sotto un altro accordo. Trova quello dell’originale.'],
  quale: ['La frase la conosci: sta scritta sotto l’acqua, e «Com’era» la fa sentire.', 'Adesso però un accordo è cambiato. Tocca quale, poi rimettilo com’è adesso.'],
  riarmo: ['Stessa melodia, accordo scambiato. «Com’era» fa sentire la frase di partenza.', 'Rifai lo scambio nel punto segnato: ognuno ha un nome e un suono suo.'],
  voce: ['La nota in cima sta ferma, o quasi. Sotto, una voce si sposta passo dopo passo.', 'Quelle scritte sono già date. Ritrova le altre: di solito si muove di poco.'],
  frase: ['Tutta la frase è da rifare. Tocca un punto, trova il basso, poi il tipo di accordo.', 'Puoi ascoltare un accordo per volta con «Uno solo».'],
  tempo: ['Prima ascolti la frase. Poi la melodia parte da sola e gli accordi li metti tu, al momento giusto.', 'I tasti si possono provare prima di cominciare. Il primo accordo è scritto.'],
};
export const PAROLE = {
  basso: ['Basso', 'La nota più grave. Dice su che cosa poggia tutto il resto. Le ottave non contano: un do vale un do.'],
  accordo: ['Tipo di accordo', 'Maggiore: chiaro. Minore: più scuro. Con la settima (7): vuole muoversi. Maj7: dolce. m7: morbido. m7♭5, semidiminuito: scuro e incerto. dim7, diminuito: teso, quattro note a distanze uguali. sus4, sospeso: resta in aria. Con la sesta: aperto. 7♭9: il più teso.'],
  posto: ['Il posto della nota', 'Fondamentale: dà il nome all’accordo. Terza: dice se è chiaro o scuro. Quinta: riempie. Settima: aggiunge colore. Nona, undicesima, sesta: di solito non fanno parte dell’accordo, ci galleggiano sopra.'],
  scambio: ['Gli scambi', 'Relativa: quasi tutte le note in comune. Dominante: la settima che tira verso casa. Dominante secondaria: una settima che tira verso un altro accordo. Tritono: la settima a tre toni di distanza. Diminuito di passaggio: mezzo tono sotto il basso dell’accordo dopo. Terza sopra: l’accordo costruito una terza più su. Rivolto: le stesse note, un altro basso. Sospesa: la quarta al posto della terza. Ombra: il quarto grado diventa minore.'],
  voce: ['Voce interna', 'Una delle note in mezzo, fra il basso e la melodia. Quando si sposta di poco, l’accordo cambia colore senza che la melodia si muova.'],
  inv: ['Che cosa sta al basso', 'Di solito al basso c’è la fondamentale. Se c’è un’altra nota dell’accordo si chiama rivolto, e si scrive con la barra: Do/Mi è Do maggiore con il mi sotto.'],
  tempo: ['A tempo', 'Ogni accordo va toccato quando cambia. Conta la distanza dal battito: vicino vale tutto, un po’ prima o un po’ dopo vale meno.'],
  vale: ['Quanto vale', 'Si parte da 100. Gli ascolti in più, isolare una parte e gli aiuti costano. Una risposta giusta che vale più di 70 fa salire di livello; se vale meno si resta dove si è.'],
};
export const CORTI = { '': 'maggiore', m: 'minore', 7: 'settima', maj7: 'settima maggiore', m7: 'minore settima', m7b5: 'semidiminuito', dim7: 'diminuito', aug: 'aumentato', sus4: 'sospeso', 6: 'con la sesta', m6: 'minore, sesta', '7sus4': 'settima sospesa', '7b9': 'con nona bassa', mmaj7: 'minore, maj7', add9: 'con la nona', 9: 'nona' };
export const PIC = { '': 'maggiore', m: 'minore', 7: '7', maj7: 'maj7', m7: 'm7', m7b5: 'm7♭5', dim7: 'dim7', aug: 'aum.', sus4: 'sus4', 6: '6', m6: 'm6', '7sus4': '7sus4', '7b9': '7♭9', mmaj7: 'm maj7', add9: 'add9', 9: '9' };
