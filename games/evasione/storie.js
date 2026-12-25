// Scene: [luogo, testo, attori, scelte]. Scelta: [testo, copione, esito, condizione?]. Esito: '>scena' prosegue, '+testo' finale buono, '-testo' finale sbagliato.
// attori: nome x posa verso tipo. Copione: una mossa per riga.
export const STORIE = [
  { n: 'Il carcere', d: 'Condannato per un furto mai commesso. Le prove sono fuori, tu sei dentro.', i: 'cella', s: {
    cella: ['cella', 'Cella 14, dopo mezzanotte. La guardia passa ogni venti minuti.', 'me 150 seduto 1 det', [
      ['Limare le sbarre', 'me va 285 1\nme posa lima\nsuona lima\nmsg Un’ora. Due ore. Quattro ore.\natt 1.4\nluce .9 1\ng qui 380 -1\nme posa sorpreso\natt .8', '-All’alba mancavano ancora undici sbarre. Serviva un mese, non una notte.'],
      ['Entrare nel condotto', 'me va 70 .8\nme posa spinge\nmsg La griglia è tenuta da due viti sole.\natt .8\ngriglia apre 1 .5\nsuona ferro\nme striscia 40 1\nme via', '>condotto'],
      ['Fingere un malore', 'me va 200 .5\nme posa terra\nmsg «Aiuto! Il petto!»\ng qui 420 -1\ng corre 330 1\nporta apre 1 .5\ng va 235 .7\ng posa chino\nmsg La guardia chiama l’infermeria.\natt .9', '>infermeria'],
      ['Provare la porta', 'me va 300 1\nme posa spinge\nmsg Forse non l’hanno chiusa.\natt .6\nsuona allarme\nluce .6 .2\nme posa sorpreso\ng qui 420 -1\ng corre 345 .6\natt .6', '-Era chiusa. E collegata all’allarme.'],
    ]],
    condotto: ['condotto', 'Il condotto si divide in tre. Si sente qualcosa da ogni parte.', 'me 60 striscia 1 det', [
      ['Verso la luce', 'me striscia 250 1.4\nmsg Voci. Una partita a carte.\nsuona ferro\nme cade 330 .5\natt .3\nscena guardiola\nme qui 200 1\nme posa terra\ng qui 120 1\nh qui 285 -1\ng posa sorpreso\nh posa sorpreso\nsuona tonfo\natt 1.2', '-La griglia ha ceduto. Sotto c’era la sala delle guardie, al completo.'],
      ['Verso l’aria fredda', 'me striscia 370 1.8\nmsg Aria di notte: di là si esce.\natt .6', '>tetto'],
      ['Verso il rumore d’acqua', 'me striscia 370 1.8\nmsg Vapore e sapone: la lavanderia.\natt .6', '>lavanderia'],
      ['Verso il caldo', 'me striscia 300 1.6\nmsg Sempre più caldo.\natt .5\nluce 1.3 .8\nme posa terra\nsuona vapore\natt 1', '-La caldaia. I pompieri ti hanno tirato fuori insieme al tubo.'],
    ]],
    infermeria: ['infermeria', 'Il medico scrive e ti dà le spalle.', 'me 120 sdraiato 1 det\nm 300 siede 1 med', [
      ['Prendere il camice', 'me posa fermo\nme va 200 1\nme posa prende\nme veste med\nsuona stoffa\nmsg Ti va quasi bene.\natt .6\nme va 390 1.6\nme via', '>corridoio'],
      ['Uscire dalla finestra', 'me posa fermo\nme corre 45 .7\nme sale 60 .5\nmsg Un piano, forse due.\natt .4\nscena fuori\nme qui 200 1 40\nme cade 0 .7\nsuona tonfo\nme posa terra\natt 1', '-Erano tre piani. Ti hanno riportato in infermeria, stavolta per davvero.'],
      ['Chiudere il medico in bagno', 'me posa fermo\nme va 270 .9\nme posa spinge\nm va 360 .5\nm via\nsuona ferro\nmsg Fatto. Silenzio.\natt .6\nmsg Dal bagno: «Sicurezza? Sì, terzo piano.»\nsuona allarme\nme posa sorpreso\natt 1.1', '-Aveva il telefono in tasca.'],
      ['Infilarsi nel carrello della biancheria', 'me posa fermo\nme va 230 .8\nme via\nsuona stoffa\nmsg L’inserviente spinge. «Pesano, oggi, queste lenzuola.»\nh qui 60 1\nh va 390 2\natt .2', '>lavanderia'],
    ]],
    lavanderia: ['lavanderia', 'Il furgone delle lenzuola parte tra cinque minuti. Sul filo c’è una divisa stirata.', 'me 60 fermo 1 det', [
      ['Nascondersi in un sacco', 'me va 250 1.2\nme via\nsuona stoffa\nmsg Due uomini caricano i sacchi sul furgone.\natt 1.3', '>furgone'],
      ['Mettersi la divisa', 'me va 160 .8\nme posa prende\nme veste gua\nsuona stoffa\nmsg C’è anche il berretto.\natt .7\nme va 400 1.6', '>cortile!divisa'],
      ['La porta di servizio', 'me corre 330 1.1\nme posa spinge\nsuona allarme\nluce .6 .2\nmsg «Uscita solo in caso d’incendio», dice il cartello.\ng qui 30 1\ng corre 270 1\nme posa mani\natt .8', '-Il cartello era sincero: apre tutte le sirene.'],
    ]],
    corridoio: ['corridoio', 'Due guardie alla fine del corridoio. Una alza la testa.', 'me 50 fermo 1 med\ng 270 fermo -1 gua\nh 310 fermo -1 gua', [
      ['Salutare e passare', 'me va 230 1.8\nme posa saluta\nmsg «Buonasera, dottore.»\ng posa saluta\natt .8\nme va 410 1.6\nmsg L’ultima porta si apre dall’interno.\natt .8', '+Uscito dall’ingresso principale, con gli auguri di buon riposo.'],
      ['Correre', 'me corre 200 .8\nmsg I medici corrono, a volte.\ng posa ferma\natt .3\nh corre 230 .4\nme posa mani\natt .8', '-Correvi verso l’uscita, senza nessun malato in vista. Se ne sono accorti.'],
      ['Prendere l’ascensore', 'me va 140 .8\nme via\nmsg Quarto piano.\natt .8\nscena ufficio\nme qui 60 1\nd qui 270 -1\nd posa fermo\nmsg «Dottore, giusto lei. Mi fa male la schiena.»\nme posa sorpreso\natt 1.6', '-L’ufficio del direttore. Hai resistito tre minuti di visita.'],
    ]],
    tetto: ['tetto', 'Sul tetto. Il muro di cinta è a pochi metri. Tira vento.', 'me 60 fermo 1 det', [
      ['Saltare sul muro', 'me corre 190 .8\nme posa salta\nme vola 290 40 .5\nmsg Quasi.\nme cade -150 .6\nsuona tonfo\natt .9', '-Mancavano due metri. La siepe del direttore ha attutito il colpo, il direttore no.'],
      ['La grondaia', 'me va 200 1\nme posa appeso\nme scende -50 .8\nsuona ferro\nmsg Un cigolio.\natt .4\nme cade -150 .4\nsuona tonfo\natt .8', '-La grondaia era del 1931.'],
      ['La corda della bandiera', 'me va 120 .8\nme posa prende\nmsg Venti metri, nuova di zecca.\natt .6\nme va 200 .7\nme posa appeso\nme scende -150 1.6', '>muro!corda'],
    ]],
    cortile: ['cortileP', 'Il cortile. Un faro gira dalla torretta, i cani sono vicino al muro.', 'me 40 fermo 1 det\nc 250 cane -1 cane', [
      ['Correre dietro al fascio di luce', 'faro va 1 .1\nmsg Adesso.\nme corre 390 1.7\natt .3', '>muro'],
      ['Strisciare lungo il muro', 'me striscia 190 1.6\nc va 215 .6\nsuona cane\nme posa mani\nluce 1.2 .3\natt 1', '-Il cane non ha bisogno del faro.'],
      ['Andare al cancello a passo tranquillo', 'me va 250 1.6\nc posa siede\nmsg «Finito il turno?» «Finito.»\natt .9\nme va 410 1.3\natt .5', '+Uscito dal cancello in divisa. Il cane ti ha pure scodinzolato.', 'divisa'],
      ['Aspettare che il faro si spenga', 'me posa seduto\nmsg Prima o poi si romperà.\natt 1\nluce 1.25 1.5\ng qui 400 -1\ng va 90 1.2\nme posa mani\natt .5', '-Si è spento, sì. Quando è sorto il sole.'],
    ]],
    muro: ['muro', 'L’ultimo muro. Accanto, il camion dei rifiuti aspetta l’autista.', 'me 60 fermo 1 det', [
      ['Lanciare la corda oltre il muro', 'me va 210 1\nme posa prende\natt .5\nme posa appeso\nme sale 120 1.6\nmsg Un ultimo sforzo.\natt .4\nme vola 330 0 .8\natt .4', '+Oltre il muro con la corda della bandiera. All’alba l’alzabandiera è saltato.', 'corda'],
      ['Scavare sotto', 'me va 220 1\nme posa chino\nsuona scava\nmsg Terra morbida.\natt 1\nsuona ferro\nmsg Cemento.\natt .8\ng qui 20 1\ng corre 170 .9\nme posa mani\natt .5', '-Le fondamenta scendono quattro metri. Tu eri a quaranta centimetri.'],
      ['Salire sul camion', 'me va 110 .6\nme sale 70 .7\nme posa appeso\natt .3\nme via\nsuona motore\ncamion va 1 2\nmsg L’autista accende la radio e parte.\natt .5', '+Uscito con i rifiuti. L’odore è passato in una settimana.'],
      ['Chiedere un passaggio all’autista', 'h qui 400 -1 0 ser\nh va 150 1.2\nme posa saluta\nmsg «Mi porta in paese?»\natt .9\nh posa saluta\nmsg «Certo. Prima però firmiamo in portineria.»\ng qui 20 1\natt .8\nme posa mani\natt .7', '-Fa quel giro da ventidue anni. Conosce tutti i detenuti per nome.'],
    ]],
    furgone: ['furgone', 'Il furgone si ferma al cancello. Una guardia apre il portellone.', 'g 330 fermo -1 gua\nme 130 rannicchia 1 det', [
      ['Restare immobile', 'g va 260 .7\ng posa punta\nmsg La torcia passa sul tuo sacco. Si ferma. Riparte.\natt 1.8\ng va 400 1\nsuona motore\natt .8', '+Uscito dentro un sacco di lenzuola sporche. Mai respirato così piano.'],
      ['Saltare fuori e correre', 'me posa fermo\nme corre 240 .5\ng posa ferma\natt .3\nme posa mani\nmsg Tra il portellone e la strada c’era la guardia.\natt 1.1', '-Un metro di vantaggio, meno la guardia che ci stava in mezzo.'],
      ['Spostarsi nel sacco più in fondo', 'me striscia 70 1\nsuona stoffa\nmsg Un sacco che cammina si nota.\ng va 220 .5\ng posa punta\nme posa mani\natt 1', '-La guardia non aveva mai visto delle lenzuola cambiare posto.'],
    ]],
  } },
  { n: 'La nave', d: 'Un articolo sui rifiuti in mare, e ti sei svegliato nella stiva di chi li scarica.', i: 'stiva', s: {
    stiva: ['stiva', 'Le mani legate alla sedia. Sopra, passi e un motore.', 'me 200 legato 1 gio', [
      ['Tagliare la corda sulla lamiera', 'me scivola 90 1.6\nsuona lima\nmsg Un po’ alla volta.\natt 1.2\nme posa fermo\nsuona stoffa\natt .5', '>libero'],
      ['Gridare aiuto', 'msg «Aiuto!»\natt .6\ng qui 370 -1 120 pir\ng scende 0 .8\ng va 250 .6\nmsg È sceso qualcuno. Con il nastro adesivo.\natt 1.2', '-A quaranta miglia dalla costa ti sente solo l’equipaggio.'],
      ['Rovesciare la sedia', 'me posa sdraiato\nsuona tonfo\nmsg Nei film la sedia si rompe.\natt 1.8', '-Era di acciaio. Ti hanno trovato la mattina, nella stessa posizione.'],
    ]],
    libero: ['stiva', 'Libero. Il boccaporto è in cima alla scala, chiuso da fuori.', 'me 90 fermo 1 gio', [
      ['Bussare al boccaporto', 'me va 340 1.1\nme posa appeso\nme sale 110 1\nsuona ferro\nmsg Si apre subito.\ng qui 340 -1 150 pir\natt .4\nme cade 0 .5\nsuona tonfo\natt .8', '-C’era seduto sopra l’uomo di guardia.'],
      ['Nascondersi dietro le casse', 'me va 130 .5\nme posa rannicchia\nmsg Dopo un’ora qualcuno porta da mangiare.\ng qui 340 -1 120 pir\ng scende 0 .9\ng va 210 .8\ng posa sorpreso\nmsg Guarda la sedia vuota. Tu sei già sulla scala.\nme corre 340 .9\nme posa appeso\nme sale 130 .8\nme via', '>corridoioN'],
      ['Aprire la valvola dell’acqua', 'me va 60 .4\nme posa spinge\nsuona acqua\nacqua va .5 1.4\nmsg Dovranno aprire, per forza.\nme posa nuota\natt 1.2\nacqua va .8 1', '-Dovevano aprire, sì. Ma prima dovevano accorgersene.'],
      ['Il condotto di ventilazione', 'me va 50 .4\nme striscia 20 .6\nme via\nmsg Vibra tutto: si va verso i motori.\natt .8', '>macchine'],
    ]],
    corridoioN: ['corridoioN', 'Tre porte: sala radio, cabina del capitano, ponte.', 'me 40 fermo 1 gio', [
      ['La sala radio', 'me va 115 .8\nme posa spinge\nmsg Vuota. Il caffè è ancora caldo.\natt .7\nme via', '>radio'],
      ['La cabina del capitano', 'me va 215 1.1\nme posa spinge\nmsg Russa. La pistola è sul comodino.\natt .9\nme via\nsuona tonfo\nmsg Lo sgabello, invece, era in mezzo.\natt .6\nk qui 240 -1 0 cap\nk posa ferma\natt .8', '-Il capitano ha il sonno leggero e lo sgabello rumoroso.'],
      ['Salire sul ponte', 'me va 350 1.6\nme posa appeso\nme sale 120 .9\nme via', '>ponte'],
    ]],
    macchine: ['macchine', 'La sala macchine. Due uomini di spalle, il rumore copre tutto.', 'me 40 fermo 1 gio\ng 240 fermo 1 pir\nh 300 fermo 1 pir', [
      ['Spegnere il motore e salire', 'me striscia 120 1.1\nme posa spinge\nsuona ferro\nluce .5 .4\nmsg Silenzio. Tutto l’equipaggio corre giù.\ng posa sorpreso\nh posa sorpreso\natt .8\nme corre 40 .6\nme posa appeso\nme sale 130 .8\nme via', '>ponte!ferma'],
      ['Nascondersi fino al porto', 'me va 90 .5\nme posa rannicchia\nmsg Primo giorno.\natt .8\nmsg Secondo giorno. Qui dentro ci sono 48 gradi.\nluce 1.2 .6\natt .8\nme posa terra\ng va 120 .8\natt .4', '-Al porto mancavano nove giorni.'],
      ['Affrontarli con la chiave inglese', 'me posa armato\nme va 190 1\ng gira\nh gira\nmsg Loro ne hanno due, e più grosse.\natt 1\nme posa mani\natt .5', '-Due contro uno, nella loro officina.'],
    ]],
    radio: ['radio', 'La radio funziona. Hai tempo per una chiamata sola.', 'me 100 fermo 1 gio', [
      ['Canale 16, guardia costiera', 'me va 180 .6\nme posa telefona\nmsg «Nave Althea, ostaggio a bordo. 41 gradi e 12 nord, 11 e 40 est.»\nsuona radio\natt 2\nmsg «Ricevuto. Quaranta minuti.»\natt 1', '>attesa'],
      ['Il direttore del giornale', 'me va 180 .6\nme posa telefona\nsuona radio\nmsg «Resta in linea, ti passo il caporedattore.»\natt 1.6\ng qui 390 -1 0 pir\ng va 270 .8\nme posa mani\natt .6', '-La musica d’attesa è durata più di te.'],
      ['Spaccare la radio', 'me va 180 .6\nme posa armato\nsuona tonfo\nluce 1.2 .1\nmsg Ora non possono più chiamare nessuno.\natt 1\nmsg Nemmeno tu.\ng qui 390 -1 0 pir\ng va 270 .8\natt .4', '-Era l’unico modo per farsi trovare.'],
    ]],
    attesa: ['radio', 'Quaranta minuti da resistere. Qualcuno scende le scale.', 'me 180 fermo 1 gio', [
      ['Bloccare la porta con l’armadio', 'me va 300 .8\nme posa spinge\narmadio va 1 1\nsuona ferro\nmsg Colpi alla porta. Poi una sirena.\natt 1.4\nsuona sirena\nmsg La motovedetta affianca la nave.\natt 1.2', '+Liberato dalla guardia costiera. L’articolo è uscito in prima pagina.'],
      ['Tornare nella stiva e rilegarsi', 'me va 390 1\nscena stiva\nme qui 200 1\nme posa legato\ng qui 340 -1 0 pir\ng va 260 .6\nmsg Un’occhiata: tutto a posto. Risale.\natt 1\ng va 340 .6\natt .3\nsuona sirena\natt 1.2', '+Trovato legato e tranquillo. Nessuno a bordo ha mai capito chi avesse chiamato.'],
      ['Affrontare chi arriva', 'me posa armato\ng qui 390 -1 0 pir\nh qui 420 -1 0 pir\nk qui 450 -1 0 cap\ng va 270 .7\nh va 310 .7\nk va 350 .7\nme posa mani\nmsg Erano in tre.\natt 1', '-Mancavano trentotto minuti.'],
    ]],
    ponte: ['ponte', 'Notte, mare calmo. Lontano, le luci della costa.', 'me 60 fermo 1 gio', [
      ['Tuffarsi e nuotare', 'me corre 330 1.1\nme posa salta\nme vola 390 -90 .7\nsuona acqua\nmsg Le luci sembravano vicine.\natt 1.4', '-Dodici miglia. Ti ha ripescato la nave stessa.'],
      ['Calare la scialuppa', 'me va 270 1\nme posa spinge\nsuona ferro\nscialuppa va 1 1.8\nmsg L’argano urla, ma sono tutti giù ai motori.\natt .6\nme via\natt .6', '+Via con la scialuppa, mentre tutti cercavano il guasto.', 'ferma'],
      ['Calare la scialuppa ', 'me va 270 1\nme posa spinge\nsuona ferro\nscialuppa va .4 1\nmsg L’argano urla come una sirena.\ng qui 20 1 0 pir\ng corre 200 .8\nh qui 0 1 0 pir\nh corre 160 .9\nme posa mani\natt .7', '-Con l’equipaggio in coperta l’argano è un campanello.', '!ferma'],
      ['Il gommone a rimorchio', 'me va 30 .4\nme posa appeso\nme scende -70 1.2\nme via\nsuona stoffa\nmsg Tagli la cima. La nave si allontana senza di te.\natt 1.6', '+Ti ha raccolto un peschereccio, all’alba, con il taccuino asciutto.'],
      ['Sparare un razzo di segnalazione', 'me posa mani\nsuona razzo\nluce 1.6 .3\nmsg Bellissimo. Lo hanno visto tutti.\natt .9\ng qui 20 1 0 pir\ng corre 10 .3\nk qui 390 -1 0 cap\nk va 130 1\natt .6', '-I più vicini a vederlo erano i rapitori.'],
    ]],
  } },
  { n: 'Il castello', d: 'Anno 1312. Porti un messaggio che il conte non vuole far arrivare.', i: 'torre', s: {
    torre: ['torre', 'La cella in cima alla torre. All’alba il conte deciderà di te.', 'me 160 seduto 1 mes', [
      ['Annodare le lenzuola', 'me va 60 .7\nme posa appeso\nmsg Tre lenzuola, nodi stretti.\natt .7\nscena torreF\nme qui 200 1 150\nme posa appeso\nme scende 90 1.4\nmsg Finite le lenzuola.\natt .7\nme cade 0 .6\nsuona tonfo\natt .7', '-Mancavano dieci metri. La torre ne ha trenta.'],
      ['Chiedere un confessore', 'msg «Un prete, almeno.»\natt .7\nporta apre 1 .5\nf qui 380 -1 0 fra\nf va 220 1\nmsg Il frate ascolta la storia. Poi si sfila il saio.\natt 1.2\nme veste fra\nf veste mes\nsuona stoffa\nme va 390 1.2', '>scala!saio'],
      ['Spostare la pietra smossa', 'me va 90 .6\nme posa spinge\nsuona pietra\ngriglia apre 1 .8\nmsg Dietro c’è un passaggio stretto.\natt .7\nme striscia 40 .8\nme via', '>passaggio'],
      ['Offrire l’anello al carceriere', 'me va 280 .8\nme posa porge\ng qui 370 -1 0 arm\natt .6\nmsg «Bell’anello.»\natt .8\ng va 420 .7\nmsg Il chiavistello resta dov’era.\natt 1', '-Ha preso l’anello e ha augurato la buonanotte.'],
    ]],
    scala: ['scalaC', 'Col cappuccio calato, giù per la scala. Le guardie si scostano.', 'me 40 fermo 1 fra\ng 230 fermo -1 arm', [
      ['Verso il cortile', 'me va 200 1\ng posa saluta\nmsg «Benedica, padre.»\nme posa saluta\natt .8\nme va 400 1.2', '>corte'],
      ['Verso la cappella', 'me va 390 1.6\nscena cappella\nme qui 200 -1\nme posa fermo\nmsg Trenta persone si alzano in piedi e aspettano la messa.\natt 1.4\nme posa sorpreso\nmsg «In nomine… patris…»\natt 1.2\ng qui 380 -1 0 arm\ng va 260 .7', '-Il tuo latino finiva alla terza parola.'],
      ['Verso le cucine', 'me va 390 1.6\natt .2', '>cucina'],
    ]],
    passaggio: ['passaggio', 'Buio, umido. Il passaggio si biforca.', 'me 50 chino 1 mes', [
      ['Seguire i topi', 'me va 380 1.8\nmsg I topi sanno sempre dov’è la cucina.\natt .6', '>cucina'],
      ['Seguire la corrente d’aria', 'me va 250 1.2\nmsg L’aria viene da un pozzo che scende dritto. E ha un certo odore.\natt 1.2\nme cade -150 .6\nsuona acqua\natt 1', '+Uscito dallo scarico delle latrine. Libero, e per qualche giorno molto solo.'],
      ['Accendere una torcia', 'me posa punta\nluce 1.5 .4\nsuona fuoco\nmsg Adesso si vede bene.\natt .8\ng qui 390 -1 0 arm\ng va 260 .8\nmsg Anche da fuori, dalle feritoie.\nme posa mani\natt 1', '-Una luce dentro un muro si nota.'],
    ]],
    cucina: ['cucina', 'La cucina è già in piedi. Fuori si caricano barili e sacchi.', 'me 40 fermo 1 auto\ns 230 fermo 1 ser', [
      ['Prendere un sacco e uscire coi servi', 'me va 120 .8\nme posa porta\nme veste ser\nsuona stoffa\nmsg Con la farina addosso sono tutti uguali.\nme va 400 1.8', '>corte!servo'],
      ['Entrare in un barile vuoto', 'me va 310 1\nme via\nsuona pietra\nmsg Lo caricano sul carro del vinaio.\natt 1.2\nmsg Scossoni, voci, il ponte di legno sotto le ruote.\natt 1.2', '+Uscito dentro un barile. Il vinaio non ha voluto niente, solo il racconto.'],
      ['Prendere un coltello', 'me va 180 1\nme posa armato\ns gira\ns posa sorpreso\nmsg «Al ladro!»\nsuona allarme\ng qui 390 -1 0 arm\ng corre 250 .8\nme posa mani\natt .7', '-La cuoca conta i coltelli ogni sera e ogni mattina.'],
    ]],
    corte: ['corte', 'Il cortile. La porta è aperta, ma la guardia controlla chi esce.', 'me 40 fermo 1 auto\ng 330 fermo -1 arm', [
      ['Uscire a testa bassa', 'me va 290 1.8\nmsg La guardia guarda il cappuccio, poi il cielo. «Va’, padre, che piove.»\natt 1.4\nme va 410 1\natt .3', '+Uscito dalla porta col saio addosso. Il frate è uscito il giorno dopo, offeso ma sano.', 'saio'],
      ['Uscire con il sacco in spalla', 'me posa porta\nme va 290 1.8\nmsg «Muoviti, che il mulino aspetta.»\natt 1\nme va 410 1\natt .3', '+Uscito con un sacco di farina. Buona, tra l’altro.', 'servo'],
      ['Prendere un cavallo dalla stalla', 'me corre 140 .7\nme via\nsuona cavallo\nr qui 150 1 0 cavallo\nmsg «Fermate quel cavallo!»\nr corre 400 1.5\ng posa sorpreso\natt .2', '>levatoio'],
      ['Salire sulle mura', 'me corre 200 .9\nme posa appeso\nme sale 120 1\nme posa fermo\nmsg Bella vista. Anche per gli arcieri.\natt .9\nsuona freccia\nme posa mani\natt .8', '-Sei arcieri, un solo bersaglio, nessun riparo.'],
    ]],
    levatoio: ['levatoio', 'Il ponte levatoio comincia a salire.', 'r 40 fermo 1 cavallo', [
      ['Saltare al galoppo', 'r corre 180 .7\nponteL va .5 .7\nr vola 260 50 .3\nr vola 370 0 .4\nsuona cavallo\nmsg Il cavallo aveva già deciso.\natt 1.1', '+Oltre il fossato con un salto. Il messaggio è arrivato tre giorni dopo.'],
      ['Fermarsi e trattare', 'r va 90 .5\nponteL va 1 1.2\nmsg «Parliamone.»\natt .6\ng qui 10 1 0 arm\ng va 45 .6\natt .8', '-Il ponte ha smesso di parlare per primo.'],
      ['Tagliare la corda del ponte', 'r va 130 .5\nme qui 150 1 0 mes\nme posa armato\nsuona ferro\nponteL va 1 .6\nmsg Era la corda che lo teneva giù.\natt 1.3', '-Due corde. Una lo alza, l’altra lo frena. Hai tagliato il freno.'],
    ]],
  } },
];
