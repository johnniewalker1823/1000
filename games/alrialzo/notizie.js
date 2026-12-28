// Le parole del mercato: titoli quotati, notizie e perché. Tutto inventato, tranne i pochi fatti segnati «vero», con la fonte in ELENCO.md.
// e = effetto sui titoli, in passi (1 piccolo, 2 medio, 3 forte). q = figura.
export const TITOLI = {
  auto: { n: 'Sestante', c: '#e2573f', che: 'Automobili. Soffre quando la benzina è cara.', p: 8400 },
  petro: { n: 'Arca Petroli', c: '#f0a22e', che: 'Petrolio. Guadagna quando è caro.', p: 5200 },
  frigo: { n: 'Albaneve', c: '#5fb7d6', che: 'Frigoriferi. Guadagna quando si fanno case.', p: 3100 },
  banca: { n: 'Banca Olmo', c: '#5aa469', che: 'Presta soldi. Soffre se non glieli rendono.', p: 12600 },
  moda: { n: 'Casa Vela', c: '#d873a8', che: 'Abiti venduti in America, in dollari.', p: 6700 },
  elet: { n: 'Cifra', c: '#8d86e0', che: 'Calcolatori per uffici. Vive di grandi ordini.', p: 9800 }
};
const f = (q, t, e, p, c) => ({ q, t, e, p, ...(c && { c }) }); // c = solo in questi capitoli (stagione)
export const FATTI = [
  // Sestante
  f('fila', 'La nuova utilitaria Sestante piace: ci sono tre mesi di attesa per averla.', { auto: 3 }, 'Ordini per mesi vuol dire incassi sicuri.'),
  f('nave', 'Un noleggio tedesco ordina ventimila automobili alla Sestante.', { auto: 2 }, 'Un ordine grande riempie la fabbrica.'),
  f('fabbrica', 'Sestante: con le macchine nuove, in fabbrica si monta un’auto in metà tempo.', { auto: 2 }, 'Spendere meno per ogni auto fa guadagnare di più.'),
  f('stretta', 'Sestante e sindacati firmano: finiti gli scioperi, si torna su tre turni.', { auto: 2 }, 'La fabbrica torna a produrre a pieno ritmo.'),
  f('sciopero', 'Cancelli chiusi alla Sestante: lo sciopero va avanti da una settimana.', { auto: -2 }, 'Fabbrica ferma, niente automobili da vendere.'),
  f('rotto', 'Freni difettosi: la Sestante richiama centomila automobili.', { auto: -3 }, 'Ripararle tutte costa molto, e la fiducia cala.'),
  f('piazzale', 'I piazzali della Sestante sono pieni di automobili che nessuno ritira.', { auto: -2 }, 'Auto ferme vuol dire soldi fermi, e sconti in arrivo.'),
  f('nave', 'Una casa giapponese apre in Italia: le sue auto costano un quinto in meno.', { auto: -2 }, 'Un concorrente più economico porta via clienti.'),
  // Arca
  f('pozzo', 'Arca Petroli trova un grande giacimento al largo della Sicilia.', { petro: 3 }, 'Avere più petrolio da vendere vale molto.'),
  f('stretta', 'Arca Petroli fornirà il gasolio a tutte le ferrovie per cinque anni.', { petro: 2 }, 'Un contratto lungo assicura gli incassi.'),
  f('gelo', 'Inverno gelido: Arca Petroli ha già venduto tutto il gasolio da riscaldamento.', { petro: 2 }, 'Con il freddo si vende più gasolio, e più caro.', [1]),
  f('pozzo', 'Il pozzo più ricco di Arca Petroli si esaurisce dieci anni prima del previsto.', { petro: -3 }, 'Meno petrolio da vendere, meno guadagni.'),
  f('fuoco', 'Incendio nella raffineria di Arca Petroli. Nessun ferito, impianto fermo.', { petro: -2 }, 'Senza raffineria si vende meno, e ripararla costa.'),
  f('nave', 'Una petroliera di Arca perde il carico in mare: ci sarà da pagare la pulizia.', { petro: -2 }, 'La pulizia e le multe si mangiano i guadagni.'),
  f('tribunale', 'Arca Petroli condannata a chiudere due depositi troppo vicini alle case.', { petro: -2 }, 'Meno depositi, meno gasolio da vendere.'),
  // Albaneve
  f('fila', 'File davanti ai negozi: la lavatrice silenziosa Albaneve è già esaurita.', { frigo: 3 }, 'Un prodotto che va a ruba porta incassi.'),
  f('casa', 'Partono i lavori per centomila case nuove, tutte da arredare.', { frigo: 2 }, 'In ogni casa nuova entrano un frigorifero e una lavatrice.'),
  f('stretta', 'Albaneve firma: suoi i frigoriferi di una grande catena di alberghi.', { frigo: 2 }, 'Un ordine grande riempie la fabbrica.'),
  f('sole', 'Un giugno mai così caldo: i frigoriferi Albaneve si vendono il doppio.', { frigo: 2 }, 'Più vendite, più guadagni.', [4]),
  f('rotto', 'Albaneve ritira la sua lavatrice più venduta: perde acqua.', { frigo: -3 }, 'Rimborsi da pagare e vendite ferme.'),
  f('sciopero', 'Alla Albaneve si sciopera a oltranza: linee ferme in due fabbriche.', { frigo: -2 }, 'Niente produzione, niente vendite.'),
  f('casa', 'Edilizia ferma: quest’anno si costruisce la metà delle case.', { frigo: -2 }, 'Meno case nuove, meno frigoriferi.'),
  f('fuoco', 'Brucia il magazzino della Albaneve con le scorte di Natale.', { frigo: -2 }, 'Quello che è bruciato non si vende più.', [0, 3, 5]),
  // Olmo
  f('fila', 'Coda agli sportelli: la Banca Olmo ha aperto centomila conti nuovi.', { banca: 2 }, 'Più risparmi raccolti, più soldi da prestare.'),
  f('stretta', 'La Banca Olmo compra a buon prezzo una cassa di risparmio in salute.', { banca: 2 }, 'Cresce spendendo poco.'),
  f('cassaforte', 'Un grande debitore ha restituito tutto alla Banca Olmo: soldi che si credevano persi.', { banca: 3 }, 'Una perdita già messa in conto torna a essere guadagno.'),
  f('tribunale', 'Fallisce un costruttore: doveva alla Banca Olmo duecento miliardi.', { banca: -3 }, 'I soldi prestati non torneranno.'),
  f('cassaforte', 'Prestiti dati con leggerezza: la Banca d’Italia manda gli ispettori alla Olmo.', { banca: -2 }, 'Si temono perdite nascoste.'),
  f('fila', 'Chi ha il conto alla Banca Olmo lo sposta altrove: rende troppo poco.', { banca: -2 }, 'Meno risparmi raccolti, meno soldi da prestare.'),
  // Vela
  f('passerella', 'I grandi magazzini di New York ordinano tutta la collezione di Casa Vela.', { moda: 3 }, 'Un ordine grande, pagato in dollari.'),
  f('passerella', 'La giacca larga di Casa Vela è sulle copertine di mezza Europa.', { moda: 2 }, 'La pubblicità gratuita fa vendere.'),
  f('profumo', 'Casa Vela lancia un profumo: esaurito in due giorni.', { moda: 2 }, 'Un profumo costa poco a farlo e si vende caro.'),
  f('stretta', 'Casa Vela apre venti negozi in Giappone, e li paga il socio giapponese.', { moda: 2 }, 'Più negozi senza spendere.'),
  f('rotto', 'Casa Vela: abiti scuciti, i negozi rimandano indietro la merce.', { moda: -2 }, 'Merce resa vuol dire incassi persi.'),
  f('passerella', 'La stilista che ha fatto grande Casa Vela lascia e apre una ditta sua.', { moda: -3 }, 'I clienti seguono chi disegna gli abiti.'),
  f('tribunale', 'L’America mette una tassa sugli abiti che arrivano dall’Italia.', { moda: -2 }, 'Costano di più, se ne vendono meno.'),
  f('fuoco', 'Allagata la sartoria di Casa Vela: persa la collezione di primavera.', { moda: -2 }, 'Quello che è rovinato non si vende.', [0, 1, 3, 5]),
  // Cifra
  f('calcolatore', 'Cifra fornirà i calcolatori a tutti gli uffici postali.', { elet: 3 }, 'Un ordine enorme, che dura anni.'),
  f('calcolatore', 'Il nuovo calcolatore Cifra sta su una scrivania e costa la metà.', { elet: 2 }, 'Lo possono comprare anche gli uffici piccoli.'),
  f('stretta', 'Un gigante americano venderà i calcolatori Cifra con il proprio marchio.', { elet: 2 }, 'Si apre un mercato molto più grande.'),
  f('rotto', 'Il calcolatore nuovo di Cifra si blocca: consegne rimandate di un anno.', { elet: -3 }, 'Un anno senza vendite, mentre gli altri corrono.'),
  f('nave', 'Arrivano dall’Asia calcolatori uguali a quelli di Cifra, a metà prezzo.', { elet: -2 }, 'Per non perdere clienti bisogna abbassare i prezzi.'),
  f('tribunale', 'Le Poste cancellano l’ordine di calcolatori fatto a Cifra.', { elet: -3 }, 'Perso il cliente più grande.'),
  // cause che toccano più titoli
  f('barile', 'Il petrolio costa sempre meno: i produttori non si mettono d’accordo.', { petro: -3, auto: 1 }, 'Chi vende petrolio incassa meno; con la benzina a buon prezzo si usano di più le automobili.'),
  f('barile', 'Tensione nel Golfo: le petroliere restano in porto e il petrolio rincara.', { petro: 3, auto: -2 }, 'Chi ha petrolio lo vende più caro; con la benzina cara si comprano meno automobili.'),
  f('dollaro', 'Il dollaro si rafforza: con cento dollari si comprano molte più lire.', { moda: 2, petro: 1 }, 'Chi vende in America incassa dollari che valgono di più. Anche il petrolio si paga in dollari.'),
  f('dollaro', 'Il dollaro perde valore da tre settimane.', { moda: -2, petro: -1 }, 'Chi vende in America incassa dollari che valgono meno. Anche il petrolio si paga in dollari.'),
  f('percento', 'Prestiti meno cari: comprare a rate conviene di nuovo.', { auto: 2, frigo: 2 }, 'Automobili ed elettrodomestici si comprano spesso a rate.'),
  f('percento', 'Prestiti più cari: le rate mensili crescono.', { auto: -2, frigo: -2 }, 'Automobili ed elettrodomestici si comprano spesso a rate.'),
  f('busta', 'Un decreto toglie un po’ di tasse dalle buste paga da questo mese.', { frigo: 2, auto: 1 }, 'Le famiglie hanno più soldi da spendere.'),
  f('tribunale', 'Nuova tassa sulla benzina: il pieno costa un decimo in più.', { auto: -2 }, 'Con la benzina cara si comprano meno automobili.'),
  f('metallo', 'L’acciaio rincara: le miniere sono ferme.', { auto: -2, frigo: -1 }, 'Auto e lavatrici sono fatte di acciaio: costano di più a farle.'),
  f('metallo', 'L’acciaio costa un quarto in meno di un anno fa.', { auto: 2, frigo: 1 }, 'Auto e lavatrici sono fatte di acciaio: costano meno a farle.')
];
// voci: il titolo si è già mosso, e di solito torna indietro
export const VOCI = [
  f('bisbiglio', 'Si dice che un americano voglia comprare la Sestante. Nessuno fa il nome.', { auto: 1 }), f('bisbiglio', 'Al bar della Borsa si racconta di un pozzo segreto di Arca Petroli.', { petro: 1 }), f('bisbiglio', 'Gira voce che Albaneve stia per fondersi con una ditta francese.', { frigo: 1 }), f('bisbiglio', 'Si dice che la Banca Olmo prepari un regalo ai suoi azionisti.', { banca: 1 }), f('bisbiglio', 'Un amico di un amico giura: una principessa vestirà Casa Vela.', { moda: 1 }), f('bisbiglio', 'Si mormora di un calcolatore Cifra che capisce la voce.', { elet: 1 }),
  f('bisbiglio', 'Si dice che la Sestante voglia chiudere una fabbrica. L’azienda smentisce.', { auto: -1 }), f('bisbiglio', 'Gira voce di un buco nei conti di Arca Petroli. Nessuna prova.', { petro: -1 }), f('bisbiglio', 'Al bar della Borsa si parla male della Albaneve. Nessuno sa perché.', { frigo: -1 }), f('bisbiglio', 'Si mormora di guai alla Banca Olmo. Gli sportelli sono tranquilli.', { banca: -1 }), f('bisbiglio', 'Si dice che a New York Casa Vela sia passata di moda. Lo dice un rivale.', { moda: -1 }), f('bisbiglio', 'Gira voce che a Cifra se ne vadano gli ingegneri. L’azienda smentisce.', { elet: -1 })
];
// indizi prima dei conti: [bene, male]
export const INDIZI = {
  auto: [['fila', 'Nei saloni Sestante i venditori fanno gli straordinari.'], ['piazzale', 'I venditori Sestante offrono l’autoradio in regalo, pur di vendere.']],
  petro: [['nave', 'Nei porti di Arca Petroli le navi aspettano il turno per caricare.'], ['barile', 'I depositi di Arca Petroli sono pieni: si vende poco.']],
  frigo: [['fila', 'I camion Albaneve partono carichi anche di domenica.'], ['piazzale', 'Nei negozi le lavatrici Albaneve prendono polvere: cartelli di sconto ovunque.']],
  banca: [['fila', 'La Banca Olmo assume cento impiegati: non sta dietro alle richieste.'], ['tribunale', 'Tre clienti importanti della Banca Olmo non pagano le rate da mesi.']],
  moda: [['passerella', 'Le sartorie di Casa Vela cucono anche di notte.'], ['piazzale', 'Casa Vela comincia i saldi con un mese di anticipo.']],
  elet: [['calcolatore', 'Cifra affitta un secondo magazzino: il primo non basta per le spedizioni.'], ['piazzale', 'Cifra manda a casa per un mese chi monta i calcolatori.']]
};
export const CONTI = { su: 'I conti sono migliori di quanto tutti si aspettavano.', giu: 'I conti sono peggiori di quanto tutti si aspettavano.' };
export const CLIENTI = {
  bassani: { n: 'Ettore Bassani', c: '#e9a13b', che: 'Fa rubinetti a Lumezzane, con ottanta operai. Prudente.', a: { eta: 61, p: '#e9b896', h: '#8d857c', t: 'riga', a: 'giacca', c: '#4b4a55', c2: '#ece3d2', cr: '#8f2f33', occ: 1, seme: 3 } },
  quadrio: { n: 'Ines Quadrio', c: '#ef7f9b', che: 'Ha una merceria in Porta Romana. Mette da parte i soldi per gli studi della nipote.', a: { f: 1, eta: 57, p: '#f0c8a8', h: '#7a4b34', t: 'caschetto', a: 'maglione', c: '#a63d57', c2: '#f3e0c0', seme: 5 } },
  merlo: { n: 'Guido Merlo', c: '#6fc3b0', che: 'Dentista. Vorrebbe guadagnare tutto entro venerdì.', a: { eta: 39, p: '#e6b48f', h: '#2b2320', t: 'ordinati', a: 'giacca', c: '#2f6a6a', c2: '#f4eee2', cr: '#e0b040', seme: 9 } },
  travaglia: { n: 'Olga Travaglia', c: '#b79af0', che: 'Ha ereditato tre palazzi e non si fida di nessuno. Quasi nessuno.', a: { f: 1, eta: 70, p: '#ecc6ac', h: '#cfcac4', t: 'raccolti', a: 'cappotto', c: '#5b4b86', c2: '#efe6d8', seme: 12 } }
};
export const FOLLI = { n: 'Renzo Folli', c: '#ff8a5c', a: { eta: 44, p: '#dda682', h: '#1f1a18', t: 'indietro', a: 'giacca', c: '#7d3b2e', c2: '#f1d9b8', cr: '#1f2a3a', seme: 21 } };
export const CAPO = { n: 'Adele Brambati', c: '#7db4ea', a: { f: 1, eta: 55, p: '#efc5a6', h: '#5d5148', t: 'caschetto', a: 'giacca', c: '#2c4a72', c2: '#f4efe4', cr: '#c9a13e', occ: 1, seme: 31 } };
