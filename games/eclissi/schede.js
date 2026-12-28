// Che cosa sa fare ogni figura, in parole nostre. arma: il nome del colpo; t: come si usa.
export const ARMA = { spada: 'spada', clava: 'randello', freccia: 'freccia', lancia: 'lancia che torna', sasso: 'masso', raggio: 'raggio dal corno', tromba: 'mulinello', scoppio: 'esplosione', palla: 'palla di fuoco', aculei: 'aculei', urlo: 'grido', sguardo: 'sguardo', fiamma: 'fiammata', fulmine: 'fulmine', copia: 'quella di chi ha davanti', onda: 'ondata', soffio: 'soffio' };
export const SCHEDE = {
  cavaliere: 'Colpisce solo da vicino, ma si riprende in fretta. Gira attorno, entra, colpisci ed esci.', arciera: 'Frecce a media velocità: serve avvicinarsi per non lasciare il tempo di scansarsi.', valchiria: 'Vola. Lancia più forte di una freccia, ma più lenta.', golem: 'Lento e durissimo. Il masso fa male e viaggia piano: tiralo da vicino.', unicorno: 'Il raggio attraversa l’arena in un attimo. Resta lontano e in linea.', genio: 'Vola lontano e resiste a lungo. Il mulinello è svelto.', fenice: 'Esplode sul posto: chi le sta addosso continua a bruciarsi, e intanto nessuno può farle niente.', mago: 'Colpo potente e sette incantesimi. Ogni incantesimo usato lo rende più debole nella sua casella di casa.',
  goblin: 'Colpisce solo da vicino e si riprende in fretta. Vale quanto un cavaliere.', manticora: 'Gli aculei escono a ventaglio: è più facile prendere, ma il danno è poco.', banshee: 'Il grido la avvolge: seguendo chi scappa, continua a togliere vita.', troll: 'Lento e durissimo, tira massi come il golem.', basilisco: 'Poca vita, uno sguardo velocissimo e forte. Mai da vicino.', mutaforma: 'Diventa la figura che ha davanti, con la stessa vita e la stessa arma. Dopo lo scontro torna sempre intero.', drago: 'La figura più forte: due fiammate bastano quasi per tutti. Ricarica lenta.', strega: 'Fulmini svelti e sette incantesimi. Ogni incantesimo usato la rende più debole nella sua casella di casa.',
  terra: 'Spirito chiamato per un solo scontro: lento, tira massi.', acqua: 'Spirito chiamato per un solo scontro: ondate lente, vita lunga.', aria: 'Spirito chiamato per un solo scontro: tira come un’arciera.', fuoco: 'Spirito chiamato per un solo scontro: colpo svelto e forte, poca vita.',
};
export const INCANTI = {
  teletrasporto: ['Teletrasporto', 'Sposta una tua figura in qualsiasi casella, anche addosso a un avversario.', ['Quale figura sposti?', 'Dove la porti?']],
  guarigione: ['Guarigione', 'Ridà tutta la vita a una tua figura.', ['Quale figura guarisci?']],
  inversione: ['Inversione', 'La luce torna indietro. Se è al massimo o al minimo, salta all’estremo opposto.', []],
  scambio: ['Scambio', 'Due figure qualsiasi si scambiano di posto.', ['Quale figura scambi?', 'Con quale altra?']],
  elementale: ['Spirito', 'Uno spirito a caso fra terra, acqua, aria e fuoco attacca un avversario, poi svanisce.', ['Contro quale figura lo mandi?']],
  resurrezione: ['Ritorno', 'Una figura perduta torna accanto a chi lancia l’incantesimo.', ['In quale casella torna?']],
  prigionia: ['Prigione', 'Un avversario non può più muoversi finché la luce non arriva al suo colore.', ['Quale figura imprigioni?']],
};
export const LUCI = ['nera', 'blu', 'viola', 'verde', 'azzurra', 'bianca'];
