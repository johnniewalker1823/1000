// Chi parla, come parla, i gradi, le medaglie, la scelta, i due finali e la spiegazione delle parole. Persone e fatti inventati per questo gioco.
// f = donna, eta e nome danno il volto comune (viso)
export const GENTE = {
  kessel: { n: 'Kessel', p: 'Comandante Bruno Kessel', c: '#8fd8ff', f: 0, eta: 56, d: 'Guida gli stormi della Costanza. Parla poco e controlla tutto due volte.' },
  orsolani: { n: 'Orsolani', p: 'Contrammiraglia Ines Orsolani', c: '#e6d7a2', f: 1, eta: 63, d: 'Comanda la Nona flotta. Non promette mai una cosa che non può mantenere.' },
  dossan: { n: 'Dossan', p: 'Mira Dossan', c: '#7ff0b4', f: 1, eta: 31, br: .85, nave: 'stocco', d: 'Seconda ala. Precisa, asciutta, sempre al suo posto.' },
  valmori: { n: 'Valmori', p: 'Teo Valmori', c: '#ffcf5c', f: 0, eta: 23, br: .6, nave: 'stocco', d: 'Terza ala, il più giovane. Conta gli abbattimenti ad alta voce.' },
  reti: { n: 'Reti', p: 'Sava Reti', c: '#ff9d6b', f: 1, eta: 42, br: .78, nave: 'alabarda', d: 'Quarta ala, specialista di navi grandi. Viene da Brina.' },
  ilves: { n: 'Ilves', p: 'Capitano Aldo Ilves', c: '#b9b4e8', f: 0, eta: 58, d: 'Comanda l’incrociatore Fermezza da undici anni.' },
  rhea: { n: 'Rhea Sand', p: 'Rhea Sand, della Lega di Sael', c: '#f0b04a', f: 1, eta: 47, d: 'Capitana mercantile. Paga i debiti e pretende che gli altri facciano lo stesso.' },
  lume: { n: 'Lume', p: 'Nave radar Lume', c: '#bfe3ea', f: 1, eta: 36, d: 'La voce della nave radar.' },
  ardita: { n: 'Ardita', p: 'Incrociatore Ardita', c: '#bfe3ea', f: 0, eta: 44, d: 'Un incrociatore della Nona flotta.' },
  karsk: { n: 'Karsk', p: 'Karsk, asso del Dominio', c: '#ff6d86', f: 0, eta: 39, d: 'Il miglior pilota di Vorn. Rispetta chi vola bene.' },
  dold: { n: 'Dold', p: 'Reggente Dold', c: '#ff5a5a', f: 0, eta: 61, d: 'Governa il Dominio di Vorn al posto di un re che nessuno vede da anni.' },
  vorn: { n: 'Controllo di Vorn', p: 'Controllo di Vorn', c: '#ff7a7a', f: 0, eta: 50, d: 'Le voci del nemico, quando si riesce ad ascoltarle.' },
};
// quello che i gregari dicono da soli mentre si combatte
export const VOCI = {
  abbatte: { dossan: ['Uno in meno.', 'Giù. Il prossimo.', 'Colpito e finito.'], valmori: ['Preso! L’avete visto?', 'E questo lo conto!', 'Giù, giù, giù!'], reti: ['Questo è per Brina.', 'Abbattuto. Avanti.', 'Uno. Ne restano.'] },
  bravo: { dossan: ['Bel tiro, Uno.', 'Pulito. Bene così.'], valmori: ['Ma come hai fatto?', 'Bellissimo, Uno!'], reti: ['Così si fa.', 'Ottimo colpo, Uno.'] },
  aiuto: { dossan: ['Lo scafo cede. Resisto, ma fate presto.'], valmori: ['Mi stanno addosso! Qualcuno?'], reti: ['Sono messa male, ma sparo ancora.'] },
  via: { dossan: ['Mi eietto! Finitela voi!'], valmori: ['Esco, esco! Venite a prendermi!'], reti: ['La nave è andata. Io no. Mi eietto.'] },
  fuoco: { dossan: ['Uno, sono dalla tua parte.'], valmori: ['Ehi! Sono io!'], reti: ['Guarda a chi spari, Uno.'] },
  ordine: { dossan: ['Ricevuto.', 'Eseguo.'], valmori: ['Subito!', 'Ci penso io!'], reti: ['Va bene.', 'Fatto.'] },
  grande: { dossan: ['Contatto. È grande.'], valmori: ['Quanto è grossa, quella?'], reti: ['Finalmente un bersaglio degno.'] },
  scatola: { kessel: ['L’officina arriva. Resta vicino e vai piano.'] }, scatolaok: { kessel: ['Riparazioni finite. Torna in gioco.'] }, dietro: { kessel: ['Ti sparano da dietro: gira!', 'Muoviti, Uno, non volare dritto!'] }, finito: { kessel: ['Obiettivi raggiunti. Torna alla base quando vuoi.'] }, perso: { kessel: ['È andata male. Rientra, Uno.'] },
};
// da quanti punti di campagna parte ogni grado
export const GRADI = [['In prova', 0], ['Guardia', 1200], ['Ala semplice', 4000], ['Prima ala', 9000], ['Capo pattuglia', 16000], ['Capo squadriglia', 25000], ['Capo stormo', 36000], ['Guida della Nona', 48000]].map(([n, p]) => ({ n, p }));
// id, nome, perché, colore del nastro
export const MEDAGLIE = [
  ['prima', 'Prima uscita', 'Porta a termine la prima missione', '#6cc4ff', s => s.vinte.length > 0],
  ['asso', 'Asso', 'Abbatti 25 caccia', '#ffc233', s => s.tot.caccia >= 25], ['asso2', 'Doppio asso', 'Abbatti 80 caccia', '#ff9d3c', s => s.tot.caccia >= 80], ['asso3', 'Asso degli assi', 'Abbatti 180 caccia', '#ff5a3c', s => s.tot.caccia >= 180],
  ['bomb', 'Rete chiusa', 'Abbatti 15 bombardieri', '#c792ea', s => s.tot.bomb >= 15], ['gigante', 'Spezzacatene', 'Aiuta ad affondare 5 navi grandi', '#ff8fb8', s => s.tot.grandi >= 5],
  ['tiro', 'Mano ferma', 'Vinci una missione con metà dei colpi a segno e almeno 5 abbattimenti', '#5fe0b0', s => s.tot.mira],
  ['custode', 'Custode', 'Completa tutti gli obiettivi facoltativi di 5 missioni', '#e6d7a2', s => s.tot.pieni >= 5], ['nessuno', 'Nessuno indietro', 'Vinci 10 missioni senza perdere un gregario', '#7ff0b4', s => s.tot.interi >= 10],
  ['nebbia', 'Occhi nel buio', 'Vinci tutte le missioni nella nebulosa', '#a58bff', s => ['m8', 'm9', 'm10', 'm14'].every(k => s.vinte.includes(k))], ['ombra', 'Ombra', 'Vinci una missione segreta', '#9aa7b5', s => ['s1', 's2', 's3'].some(k => s.vinte.includes(k))],
  ['tosta', 'Senza sconti', 'Vinci 5 missioni al livello difficile', '#ff6d86', s => s.tot.dure >= 5], ['fine', 'Nona flotta', 'Porta a termine la campagna', '#fff0c0', s => !!s.finale],
];
export const SCELTA = {
  chi: 'orsolani', righe: [['orsolani', 'Quattromila persone nelle stive. E la Sovrana arriva su Arda fra sei ore.'], ['reti', 'Mia sorella era a Brina. Potrebbe essere lì dentro. Lo dico io, così non lo deve dire nessun altro.'], ['kessel', 'Ci sono due modi. Il reattore, sotto la chiglia: un colpo solo, e finisce. Sei navette porteranno via chi possono.'], ['rhea', 'Oppure entriamo dalla porta. Motori spenti, armi spente, e tre delle mie squadre a bordo. È più lungo. E più brutto.'], ['orsolani', 'Chi la conosce meglio di tutti, da vicino, sei tu. Dimmi la strada, Uno.']],
  a: ['Al cuore', 'Distruggi il reattore. Rapida e sicura per Arda, ma si salva solo chi arriva alle navette.'], b: ['Vivi', 'Spegni motori e armi, poi copri l’abbordaggio. Lunga e difficile, ma dentro ci sono quattromila persone.'],
};
export const FINALI = {
  cuore: [['kessel', 'Bersaglio distrutto. Ripeto: la Sovrana non c’è più.'], ['valmori', 'Le navette… quattrocento a bordo. Forse cinquecento.'], ['reti', 'Mia sorella non c’era. Né di qua, né nell’elenco delle stive. La cerco ancora.'], ['orsolani', 'Vorn chiede la pace. La firmerò domani, e domani leggerò tutti i nomi, dal primo all’ultimo. Ci metterò il tempo che ci vuole.'], ['dossan', 'Il Varco di Arda è aperto. Stamattina è passato il primo mercantile. Ha acceso tutte le luci, per salutare.'], ['kessel', 'C’è un turno di guardia al Varco, domani all’alba. Contenitori alla deriva. Non è un ordine. Ma il tuo nome è già in lista, Uno.']],
  vivi: [['rhea', 'La plancia è nostra. Il Reggente ha chiesto un avvocato. Gli abbiamo dato un tè.'], ['reti', 'Uno… è uscita con la terza navetta. Mia sorella. Mi ha sgridata perché sono magra.'], ['valmori', 'Tremilanovecentottantadue. Li hanno contati due volte. Io una terza.'], ['orsolani', 'Vorn chiede la pace. La firmerò sulla Sovrana, con le porte delle stive aperte, così la vedono bene.'], ['dossan', 'Il Varco di Arda è aperto. Stamattina sono tornate a Brina le prime famiglie.'], ['kessel', 'C’è un turno di guardia al Varco, domani all’alba. Contenitori alla deriva. Lo so, lo so. Ma il tuo nome è già in lista, Uno.']],
};
export const ULTIMA = { cuore: ['Al cuore', 'La Nona flotta ha fermato la Sovrana. Il prezzo è scritto in un elenco lungo quattromila righe.'], vivi: ['Vivi', 'La Nona flotta ha preso la Sovrana tutta intera, con tutti quelli che c’erano dentro.'] };
// parole del gioco, spiegate al tocco
export const PAROLE = [
  ['scudi', 'Scudi', 'Quattro pareti di energia: davanti, dietro, a sinistra e a destra. Si ricaricano da sole. Quando una cade, da quella parte i colpi arrivano allo scafo.'],
  ['scafo', 'Scafo', 'Il corpo della nave. Non si ripara mai durante la missione: quando arriva a zero è finita.'],
  ['energia', 'Energia', 'Dodici tacche da dividere fra armi, scudi e motori. Più armi: si spara più a lungo. Più scudi: si ricaricano prima. Più motori: si va più forte e la spinta torna prima.'],
  ['spinta', 'Spinta', 'Il postbruciatore: velocità quasi doppia, per pochi secondi. Poi si ricarica.'],
  ['esche', 'Esche', 'Contromisure contate: ingannano i missili in arrivo. Lanciale quando il missile è vicino, e gira.'],
  ['rombo', 'Rombo giallo', 'Il punto dove sarà il bersaglio quando arriva il colpo. Si mira lì, non alla nave.'],
  ['aggancio', 'Aggancio', 'Alcuni missili vogliono qualche secondo con il bersaglio davanti. Il quadrato si stringe: quando diventa rosso, il missile lo segue.'],
  ['sistemi', 'Sistemi', 'Le navi grandi hanno motori, sala armi, ponte e radar. Spenti i motori si fermano, spenta la sala armi sparano a metà, spento il ponte mirano male.'],
  ['punto', 'Punto', 'Toccando il riquadro del bersaglio si sceglie che cosa colpire di una nave grande: una torretta, un sistema o lo scafo.'],
  ['pari', 'Pari', 'Vola alla stessa velocità del bersaglio, senza toccare la manetta.'],
  ['raggio', 'Raggio pesante', 'L’arma delle navi grandi contro altre navi grandi. Si carica per qualche secondo, poi taglia tutto. Gli scudi non lo fermano.'],
  ['contraerea', 'Contraerea', 'Colpi che scoppiano vicino e fanno schegge. Stare fermi davanti a una torretta è il modo peggiore per scoprirlo.'],
  ['nebulosa', 'Nebulosa', 'Una nuvola di gas: si vede vicino, i radar arrivano poco lontano e ogni tanto una scarica li spegne per un attimo.'],
  ['officina', 'Officina', 'Una nave di supporto che ripara i sistemi e ricarica i missili. Non ripara lo scafo. Mentre lavora bisogna andare piano.'],
];
export const ORDINI = [['mira', 'Attacca il mio bersaglio'], ['copri', 'Copri me'], ['proteggi', 'Proteggi la scorta'], ['forma', 'Resta in formazione'], ['libero', 'Combatti come vuoi']];
// consigli del rapporto, secondo che cosa è andato storto
export const CONSIGLI = { missili: 'Lo scafo è calato soprattutto per i missili: lancia le esche quando il segnale diventa veloce, e gira di lato.', mira: 'Molti colpi a vuoto: mira al rombo giallo e spara a raffiche brevi, sotto gli 800 metri.', pochi: 'Hai sparato poco. Tocca Bersaglio per avere sempre qualcuno davanti.', dritto: 'Chi vola dritto viene colpito. Gira mentre ti sparano e usa Spinta per uscire dal fuoco.', scorta: 'I bombardieri vanno presi prima che lancino: dai motori più energia e lascia i caccia ai gregari.', tempo: 'Punta subito l’obiettivo principale: il resto può aspettare.' };
