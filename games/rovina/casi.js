// Storie da risalire. Ogni nodo: #id|strato|che cosa accadde|documento che lo prova|documento che lo smentisce
// e sotto, le sue cause possibili: >id causa|perché una cosa porta all'altra
const G = { regno: ['Il regno di Ardea', 'Una corona, quarant’anni', 40, [40, 38, 33, 26, 18, 10], `
#brucia|0|Il castello brucia, e nessuno porta acqua.
>guardie|Nel cortile, quella notte, non c’era più nessuna guardia per dare l’allarme.
>rivolta|Le torce erano quelle della folla, passata a riprendersi il castello.
>nemico|I soldati di Karsa, andandosene, hanno lasciato i fuochi accesi.
#diviso|0|Tre province, tre corone, e tre dogane sulla stessa strada.
>fratello|Con due re, le province hanno capito che si poteva averne anche tre.
>rivolta|Presa la piazza, ogni provincia ha mandato via il suo governatore.
>nemico|Karsa ha diviso il regno in pezzi abbastanza piccoli da non fare paura.
#vuota|0|Nella capitale crescono le ortiche. Il re abita ancora lì, da solo.
>peste|Chi non si è ammalato è partito, e non ha lasciato l’indirizzo.
>nemico|Dopo l’occupazione, chi poteva ha attraversato il fiume.
>rivolta|Dopo i giorni della piazza nessuna bottega ha più riaperto.
#guardie|1|Le guardie del castello se ne vanno, una notte, tutte insieme.|Registro del castello, anno 38: «Restituite 212 alabarde. Nessuno a riceverle».|Registro del castello, anno 40: «Turni di guardia completi, come sempre».
>paga|Hanno aspettato tredici mesi. Poi hanno smesso di aspettare.
>esilio|Le aveva addestrate il fratello del re, una per una. Sono andate da lui.
>fame|Avevano la famiglia fuori dalle mura, e dentro le mura non c’era più pane.
#rivolta|1|La folla prende la piazza e non torna a casa.|Diario di un fornaio, anno 38: «Ho dormito in piazza anche stanotte. Siamo diecimila».|Diario di un fornaio, anno 39: «In piazza le solite quattro bancarelle. Che noia, grazie a Dio».
>fame|Tre giorni davanti ai forni chiusi, e il quarto davanti al castello.
>paga|In testa c’erano i soldati senza stipendio, che almeno sapevano marciare.
>pozzi|Portavano in mano una bottiglia d’acqua gialla, e chiedevano al re di berla.
#nemico|1|L’esercito di Karsa entra in città senza combattere.|Conto di un’osteria, anno 38: «Birra per 600, pagata in monete di Karsa».|Lettera di un generale di Karsa, anno 39: «Il fiume, nostro malgrado, non l’abbiamo mai passato».
>tradita|Avevano ancora in tasca il trattato che il re aveva stracciato.
>paga|Alla frontiera, i soldati hanno chiesto a Karsa quanto pagava.
>esilio|Il fratello del re conosceva la porta piccola, quella dietro le cucine.
#peste|1|La febbre svuota un quartiere dopo l’altro.|Libro del becchino, anno 38. È quello più grosso di tutti.|Libro del becchino, anno 39: «Anno magro».
>pozzi|Chi beveva dal fiume si ammalava. Bevevano tutti dal fiume.
>fame|Un corpo che non mangia non si difende.
>tradita|Karsa aveva chiuso la strada, e le medicine arrivavano da lì.
#fratello|1|Il fratello del re si fa incoronare in un’altra città.|Una moneta dell’anno 38. Il profilo ha il naso di famiglia, ma non è quello del re.|Lettera del fratello del re, anno 39: «Vivo qui, coltivo pere, e di corone non voglio sentir parlare».
>esilio|Mandato via da casa, se n’è fatta un’altra. Con il trono.
>tradita|Karsa cercava qualcuno che i trattati li rispettasse.
>fame|Nella sua città c’era ancora il grano, e questo fa di un uomo un re.
#paga|2|Per tredici mesi i soldati non ricevono la paga.|Lettera di un soldato alla madre, anno 33: «Ti mando questa invece dei soldi, che qui non si vedono».|Libro paga dell’esercito, anno 34: tutte le firme al loro posto.
>palazzo|I soldi della paga avevano preso la forma di quaranta colonne.
>nozze|La dote doveva pagare l’esercito. La dote non è arrivata.
>diga|Tutto l’oro dell’anno è andato a rifare i villaggi sott’acqua.
#fame|2|Il pane finisce, prima nei villaggi e poi in città.|Avviso sulla porta di un forno, anno 33: «Chiuso. Non chiedete».|Lettera di un mercante, anno 34: «Pane a volontà, e a buon prezzo. Qui non si vende niente».
>diga|L’acqua si è presa i campi bassi, che erano quelli buoni.
>miniera|Sui campi lungo il fiume non cresceva più niente, solo ruggine.
>palazzo|I contadini portavano pietre invece di seminare.
#tradita|2|Il re rompe il trattato con Karsa.|Un foglio del trattato, anno 33, strappato in due e ricucito con cura da qualcuno.|Dagli archivi di Karsa, anno 35: «Con Ardea, rinnovata l’amicizia. Buono il vino».
>lettera|Nella lettera c’era scritto che Karsa stava per attaccare. Era falso.
>nozze|Dopo le nozze annullate, nessuno dei due voleva scrivere per primo.
>palazzo|Il tributo di quell’anno era già diventato un tetto dorato.
#pozzi|2|L’acqua della città diventa gialla, e sa di ferro.|Lamentela di una lavandaia, anno 33: «Le lenzuola escono più sporche di come sono entrate».|Appunti di un viaggiatore, anno 35: «L’acqua di Ardea è la migliore che abbia bevuto».
>miniera|La miniera scaricava nel fiume, e il fiume entrava nei pozzi.
>diga|Crollata la diga, il fiume ha preso un’altra strada. Quella delle fogne.
>palazzo|Il cantiere aveva spaccato l’acquedotto. Lo sapevano tutti gli operai.
#esilio|2|Il re manda in esilio suo fratello.|Dal guardaroba reale, anno 33: «Un baule del principe, spedito dietro di lui. Senza biglietto».|Invito a cena, anno 35: «Io e mio fratello vi aspettiamo, come ogni domenica».
>lettera|La lettera diceva che il fratello voleva il trono. Lui voleva solo un cavallo.
>nozze|La sposa, dicono, aveva sorriso al fratello sbagliato.
>palazzo|Il fratello aveva detto a voce alta quanto costavano le colonne.
#palazzo|3|Il re fa costruire un palazzo con quaranta colonne.|Fattura, anno 26: «Marmo bianco, 40 pezzi. Il quarantunesimo in omaggio».|Lettera di un ospite, anno 28: «Il re riceve ancora nella vecchia sala. Piove dentro, ma con dignità».
>architetto|Il cugino architetto aveva sempre sognato le colonne. Tante.
>regina|Doveva essere la tomba della regina. Poi non riusciva a smettere.
>consigliere|Il consigliere diceva che un re senza palazzo non lo rispetta nessuno.
#diga|3|La diga grande crolla in una notte d’autunno.|Un segno sul muro della chiesa di Valbassa: «Anno 26, l’acqua arrivò qui». È sopra la porta.|Registro delle acque, anno 28: «Diga: nessuna perdita. Pescate quattro anguille».
>boschi|Senza alberi, la montagna è scesa tutta insieme dentro il lago.
>architetto|L’aveva riparata il cugino del re, con entusiasmo.
>guerra|In guerra ne avevano tolto le pietre migliori, per le mura.
#miniera|3|Si apre la miniera di ferro sopra il fiume.|Canzone di osteria, anno 26: «Giù nel buio per il re, con la lampada e con te».|Relazione di un geologo, anno 28: «Sopra il fiume ferro ce n’è, e che ci resti».
>guerra|Dopo la guerra servivano spade nuove, e subito.
>consigliere|Il consigliere aveva una quota della miniera. Piccola, diceva.
>boschi|Finita la legna, qualcosa bisognava pur vendere.
#lettera|3|Il re riceve una lettera falsa, e ci crede.|Una lettera dell’anno 26, con il sigillo perfetto. Troppo: il nostro, dal 20, ha una crepa.|Dal diario del re, anno 27: «Quest’anno solo lettere noiose, e tutte vere. Ho controllato».
>consigliere|L’ha portata il consigliere, già aperta, con l’aria preoccupata.
>guerra|Dopo la guerra il re vedeva nemici anche nella zuppa.
>regina|Solo la regina riconosceva a colpo d’occhio una mano falsa.
#nozze|3|Le nozze con la principessa di Karsa saltano la mattina stessa.|Dal libro del cuoco, anno 26: «Torta per 900 persone. L’abbiamo mangiata noi, in cucina, fino a giugno».|Dal libro del cerimoniale, anno 27: «Quest’anno nessun matrimonio era in programma, e nessuno è mancato».
>regina|Il re aveva ancora al dito il primo anello. Quella mattina non è venuto via.
>guerra|Il padre della sposa aveva perso un braccio, in quella guerra.
>consigliere|Il consigliere aveva letto al re il contratto. A modo suo.
#architetto|4|Il re nomina architetto di corte suo cugino.|Un disegno dell’anno 18. La scala, guardando bene, non arriva da nessuna parte.|Lettera del cugino del re, anno 20: «Mi annoio. A corte non mi hanno dato nemmeno un titolo».
>consiglio|Il vecchio consiglio l’avrebbe fermato ridendo. Non c’era più.
>scuola|Costruttori non ne uscivano più da nessuna scuola. Restava il cugino.
>prestito|I banchieri di Karsa volevano un nome di famiglia, sui cantieri.
#regina|4|La regina muore, d’inverno.|Dal libro della sarta, anno 18: «Tinti di nero tutti gli abiti del re».|Lettera della regina, anno 21: «Quest’anno compio quarant’anni, e non voglio feste».
>medico|A corte non c’era più un medico. C’era un manuale.
>prestito|Era partita con la neve, per chiedere a Karsa di rimandare la scadenza.
>consiglio|Governava lei, di notte, al posto dei nove consiglieri.
#consigliere|4|Un consigliere nuovo si siede accanto al re, e non si alza più.|Dai conti di palazzo, anno 18: «Una seconda sedia per la sala del trono. Più alta della prima».|Dal diario del re, anno 19: «Decido da solo. È faticoso, e mi piace».
>consiglio|Nove sedie vuote sono un invito.
>prestito|Era l’uomo dei banchieri. Veniva a controllare il prestito.
>medico|Si era presentato come guaritore. Il re, quel mese, dormiva male.
#guerra|4|Una guerra breve, vinta, e costata più di una persa.|Una medaglia dell’anno 18. Sul retro c’è scritto «Vittoria», e qualcuno ha graffiato via la parola.|Lettera di un vecchio soldato, anno 20: «In vita mia mai una battaglia. Le ginocchia me le sono rovinate ballando».
>prestito|Era scritto in fondo, in piccolo: chi non paga, combatte.
>consiglio|Nove vecchi noiosi, per trent’anni, avevano detto di no a ogni guerra.
>scuola|Nessuno, a corte, sapeva più leggere la lingua del trattato. Hanno tirato a indovinare.
#boschi|4|In tre anni vengono tagliati tutti i boschi della montagna.|Un quadro dell’anno 18: la montagna, dal castello, è di un marrone bellissimo.|Lettera di un cacciatore, anno 20: «Nei boschi sopra il lago ci si perde ancora. Mi sono perso».
>scuola|Dalla scuola uscivano anche i forestali. Gli ultimi due erano in pensione.
>prestito|Il prestito si poteva ripagare anche in legname. Era comodissimo.
>consiglio|Il consigliere dei boschi era il più noioso dei nove. Contava gli alberi.
#consiglio|5|Il giovane re scioglie il consiglio dei nove anziani.|Anno 10. Un biglietto trovato in una giacca: «Trent’anni di servizio. Ci hanno dato un orologio».|Anno 12. Verbale del consiglio degli anziani: «Presenti nove. Addormentati quattro».
#prestito|5|Il giovane re accetta un prestito dai banchieri di Karsa.|Anno 10. Una penna d’oro, con incise due lettere: B.K., Banco di Karsa. Omaggio alla firma.|Anno 12. Dal libro mastro: «Debiti del regno: nessuno. Lo riscrivo, perché è bello: nessuno».
#scuola|5|Il giovane re chiude la scuola reale, per risparmiare.|Anno 10. Annuncio: «Vendesi trecento banchi, una lavagna e un mappamondo. Prezzo da discutere».|Anno 12. Pagella della scuola reale: «Vivace. Ha messo una rana nel mappamondo».
#medico|5|Il giovane re manda via la vecchia dottoressa di corte.|Anno 10. Insegna di una bottega di campagna: «Dottoressa, già a corte. Non parlo di politica».|Anno 12. Ricetta della dottoressa di corte: «Al re: meno formaggio. Gliel’ho detto anche ieri».`, { consiglio: 'Nove vecchi noiosi, in una stanza, che dicevano di no.', prestito: 'Una firma, una penna d’oro, e una riga scritta in piccolo.', scuola: 'Trecento banchi vuoti: era sembrato un risparmio.', medico: 'Una dottoressa che diceva al re quello che nessuno gli diceva.' }] };
G.faro = ['La Compagnia del Nord', 'Navi, ghiaccio e un faro', 24, [24, 23, 21, 17, 12, 6], `
#naufragio|0|L’ultima nave della Compagnia è sugli scogli, a mezzo miglio dal porto.
>faro|Quella notte, dove doveva esserci la luce, c’era solo la notte.
>ciurma|Al timone c’era un ragazzo di sedici anni, perché non c’era nessun altro.
>mappa|Sulla carta, lì, c’erano trenta braccia d’acqua. Lì, c’era uno scoglio.
#asta|0|I magazzini della Compagnia vanno all’asta. Ci sono anche le sedie.
>carico|Un carico intero, pagato in anticipo, e tutto da buttare.
>ciurma|Navi in porto, senza nessuno che le porti fuori.
>causa|Il giudice ha contato i danni. Poi ha contato le navi.
#ghiaccio|0|Quaranta persone passano l’inverno nel ghiaccio, a quattro giorni da casa.
>mappa|Il passaggio disegnato sulla mappa, in fondo, era un golfo.
>carico|Senza provviste buone, hanno dovuto fermarsi dove capitava.
>faro|Hanno mancato la baia al buio, e al mattino il mare era bianco.
#faro|1|Il faro resta spento per undici notti.|Diario del parroco, anno 23: «Undicesima sera. Le donne accendono i fuochi sulla spiaggia».|Registro del faro, anno 24: «Acceso ogni notte. Finito l’olio di riserva, comprato altro olio».
>guardiano|Il nuovo guardiano aveva paura delle scale.
>olio|Nel serbatoio c’era olio di pesce, allungato con l’acqua di mare.
>sciopero|Il guardiano era in sciopero come tutti. Aveva messo un cartello.
#ciurma|1|I marinai esperti se ne vanno con un’altra compagnia.|Conto di una taverna, anno 23: «Festa d’addio, 60 coperti. Paga la concorrenza».|Fotografia dell’equipaggio, anno 24: le stesse facce da quindici anni, e gli stessi cappelli.
>sciopero|Finito lo sciopero nessuno li ha richiamati. Qualcun altro sì.
>paghe|Metà paga, lo stesso mare.
>olio|Quando hanno visto con che cosa si risparmiava, hanno fatto i bagagli.
#mappa|1|La Compagnia naviga con una mappa sbagliata.|Una mappa dell’anno 23. A matita, sul margine: «Qui no. QUI NO».|Lettera di un comandante, anno 24: «Le nostre carte sono precise. Ho dormito tutta la rotta».
>cartografo|L’ha disegnata il cartografo nuovo, senza uscire dalla stanza.
>olio|Per risparmiare avevano comprato la copia di una copia.
>guardiano|Le secche le segnalava il vecchio guardiano. Quello nuovo guardava l’orizzonte.
#carico|1|Arriva un carico di pesce, tutto guasto.|Ordinanza del comune, anno 23: «Finestre chiuse fino a venerdì, per via del porto».|Lettera di un’ostessa, anno 24: «Il merluzzo del Nord, buonissimo, come sempre».
>olio|Il sale era costato la metà. Era anche metà gesso.
>paghe|Chi doveva controllare i barili faceva già il lavoro di tre.
>sciopero|Il pesce è rimasto sul molo dodici giorni, al sole, insieme agli scioperanti.
#causa|1|Un tribunale condanna la Compagnia a pagare tutto.|Ritaglio di giornale, anno 23: «Applausi in aula, il giudice minaccia di far sgombrare. Poi applaude».|Lettera di un avvocato, anno 24: «Con la Compagnia non si lavora mai. Nessuno le fa causa».
>paghe|Duecento buste paga, tutte uguali, tutte sbagliate per difetto.
>cartografo|Il vecchio cartografo ha portato in aula le sue lettere. Tutte senza risposta.
>olio|Il fornitore economico, in aula, ha portato i contratti.
#guardiano|2|Un guardiano senza esperienza viene mandato al faro.|Lettera del guardiano alla zia, anno 21: «È alto. Zia, è altissimo».|Lapide al faro: «Qui vegliò per quarant’anni, fino all’anno 25, lo stesso uomo».
>nipote|Era un amico del nipote. Cercava un posto tranquillo.
>tagli|Quello bravo costava il doppio. Era scritto in rosso.
>vendetta|Il vecchio guardiano aveva firmato la lettera di protesta. Per primo.
#olio|2|La Compagnia cambia tutti i fornitori con i più economici.|Fattura, anno 21: «Merce varia, qualità varia».|Lettera di un fornitore, anno 22: «Trent’anni insieme, e mai un ritardo. Alla salute».
>tagli|C’era un obiettivo da raggiungere entro Natale. Un numero tondo.
>nipote|Il fornitore nuovo giocava a carte con il nipote del direttore. Perdeva spesso.
>flotta|Tre navi nuove da pagare, e da qualche parte bisognava togliere.
#sciopero|2|Il porto si ferma per dodici giorni.|Un cartello dell’anno 21, conservato al museo: «Torniamo quando ci salutate».|Registro del porto, anno 22: «Mai lavorato così. Nemmeno a Natale».
>vendetta|Avevano licenziato i cinque che avevano scritto la lettera. Il sesto era il nostromo.
>tagli|Avevano tolto la minestra. È cominciata dalla minestra.
>flotta|Navi il doppio più grandi, con lo stesso numero di braccia.
#paghe|2|Le paghe vengono dimezzate, senza dirlo a nessuno.|Quaderno di una bottegaia, anno 21: «A credito: tutti».|Lettera di un mozzo, anno 22: «Mi hanno aumentato. Ho comprato un cappello».
>flotta|Le navi nuove si pagavano a rate. Le persone, anche.
>tagli|Il direttore nuovo l’aveva chiamato «riequilibrio».
>nipote|Teneva i conti il nipote. Aveva confuso due colonne, e poi gli era piaciuto.
#cartografo|2|Il vecchio cartografo viene mandato via.|Annuncio, anno 21: «Cartografo esperto offresi. Conosco ogni scoglio, e adesso anche le persone».|Biglietto di auguri della Compagnia, anno 23: «Al nostro cartografo, per i cinquant’anni di servizio».
>vendetta|Aveva detto in riunione che la rotta nuova non esisteva.
>nipote|La sua stanza aveva la vista migliore. La voleva il nipote.
>tagli|«Il mare è sempre quello», disse il direttore, e firmò.
#nipote|3|Il nipote del direttore entra in Compagnia dalla porta grande.|Targhetta d’ottone, anno 17: «Vicedirettore aggiunto». Le viti sono ancora lucide.|Lettera del nipote, anno 18: «Lo zio mi ha detto di no. Faccio il pasticciere, e sono felice».
>direttore|Il direttore nuovo aveva una sorella, e la sorella aveva un figlio.
>soci|I soci di città volevano qualcuno che non facesse domande.
>premio|Con il premio in tasca, al direttore sembrava che la fortuna fosse di famiglia.
#tagli|3|Parte il grande piano dei risparmi.|Circolare dell’anno 17: «Da oggi le matite si usano fino in fondo».|Dal bilancio dell’anno 18: «Spese in aumento, e va bene così».
>soci|I soci di città il mare non l’avevano mai visto. I conti, sì.
>direttore|Il direttore nuovo veniva da una fabbrica di bottoni.
>incendio|Dopo l’incendio, c’era da ricostruire un magazzino intero.
#vendetta|3|Il direttore licenzia chi ha firmato una lettera di protesta.|Una lettera dell’anno 17, con cinque firme. Accanto a ognuna, a matita rossa, una croce.|Verbale, anno 18: «Il direttore ringrazia chi protesta. Offre il caffè».
>direttore|Il direttore nuovo non sopportava di essere corretto. Nemmeno sulle maree.
>incendio|Nella lettera c’era scritto di chi era la colpa dell’incendio.
>premio|Nella lettera chiedevano che il premio fosse diviso.
#flotta|3|La Compagnia compra tre navi enormi, a debito.|Una bottiglia di spumante dell’anno 17, rotta solo a metà. Per varare la terza, c’è voluto un martello.|Registro navale, anno 18: «Le solite quattro. Piccole, ma tornano».
>premio|Dopo il premio, tutti si aspettavano qualcosa di grande.
>soci|Ai soci di città piacevano le fotografie, e nelle fotografie le navi piccole si vedono male.
>incendio|I soldi dell’assicurazione erano arrivati tutti insieme.
#direttore|4|Arriva un direttore che non ha mai navigato.|Dal diario del nostromo, anno 12: «Ha chiesto dov’è il davanti della nave».|Ritratto del direttore, anno 13: quarant’anni di mare, e si vedono tutti.
>testamento|Nel testamento c’era il nome di un genero, e nessuna spiegazione.
>vendita|Il primo desiderio dei nuovi padroni era una faccia nuova.
>rifiuto|La nostroma aveva detto di no. Il secondo della lista era lui.
#soci|4|Metà della Compagnia passa a soci di città.|Verbale dell’anno 12: «Riunione spostata nella capitale. Al porto c’è odore di porto».|Atto notarile, anno 13: «Proprietari: le famiglie del porto. Tutte».
>vendita|Vendere una quota era sembrato un modo per dormire tranquilli.
>testamento|Gli eredi erano undici. Quattro hanno venduto la sera stessa.
>rifiuto|Senza una guida del porto, le banche hanno chiesto delle garanzie.
#incendio|4|Un incendio distrugge il magazzino grande.|Una trave dell’anno 12, nera da una parte sola. È usata come panchina.|Inventario, anno 13: «Magazzino grande: come nuovo. Topi: due».
>rifiuto|La nostroma faceva il giro di notte con la lanterna. Da quell’anno, nessuno.
>vendita|I nuovi proprietari avevano tolto il guardiano notturno. Si vedeva dalla cassa.
>testamento|Due eredi litigavano sulle chiavi. Quella notte, le aveva sbagliate tutte e due qualcuno.
#premio|4|La Compagnia riceve un grande premio dal re.|Una medaglia dell’anno 12, consumata a forza di essere mostrata.|Lettera al re, anno 13: «Maestà, ci abbiamo provato anche quest’anno. Grazie lo stesso».
>vendita|La vendita era stata annunciata come un trionfo. Il re legge i giornali.
>rifiuto|La nostroma avrebbe rimandato indietro la medaglia. Ma non era più lei a decidere.
>testamento|Nel testamento c’erano anche i soldi per far scrivere un libro sulla Compagnia.
#testamento|5|Il fondatore scrive il testamento da solo, una sera, senza dirlo a nessuno.|Anno 6. Un foglio macchiato di cera: «Lascio la Compagnia a...», e una calligrafia che trema.|Anno 7. Il notaio: «Testamento letto in famiglia ad alta voce, tre volte. Brindisi finale».
#vendita|5|Il fondatore vende la prima quota a uno sconosciuto gentile.|Anno 6. Un biglietto da visita, molto elegante. Dietro: «È stato un vero piacere».|Anno 7. Il fondatore, al giornale: «Vendere una quota? Piuttosto vendo la barba».
#rifiuto|5|La nostroma, l’unica capace di guidare la Compagnia, dice di no.|Anno 6. Un fermaglio di bronzo a forma d’ancora, restituito in una busta. «Grazie. Non me la sento.»|Anno 7. Verbale: «Eletta all’unanimità la nostroma. Ha detto: va bene, ma in piedi».`, { testamento: 'Una sera, una candela, e nessuno a cui chiedere un parere.', vendita: 'Una quota sola, a uno sconosciuto gentile.', rifiuto: 'Una donna che sapeva fare tutto, e a cui nessuno chiese perché diceva di no.' }];
export const leggi = (id, [n, d, fine, anni, testo, og]) => { const N = {}; let c; for (const r of testo.trim().split('\n')) { const p = r.split('|'); if (r[0] === '#') N[p[0].slice(1)] = c = { id: p[0].slice(1), l: +p[1], t: p[2], p: p[3] || '', x: p[4] || '', c: [] }; else c.c.push([p[0].slice(1), p[1]]); } return { id, n, d, fine, anni, N, og }; };
export const CASI = Object.entries(G).map(([id, g]) => leggi(id, g));
