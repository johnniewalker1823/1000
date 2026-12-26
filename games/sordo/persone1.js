// Le persone del viaggio, prima parte. Formato spiegato in duello.js (leggi).
// Righe: «prima» racconto, «?» cosa da guardare, «>» battuta sua, «modo frase | reazione» risposte, poi vuole, teme, dai, gia, via, fine, impara.
export default {
ottavia: { n: 'Ottavia Brenn', r: 'la voce più ascoltata della Serra', col: '#e8b46a', lu: 'cucina', ora: 'sera', scopo: 'Farti mandare al Tavolo al posto suo.', p: { f: 1, eta: 58, p: '#e8bd9c', h: '#9a8f88', t: 'raccolti', a: 'vestito', c: '#4a3f5c', c2: '#c79a45', oc: '#4d6a72' }, d: `
prima Portalma, ultimo porto prima del mare aperto. Ottavia Brenn ha parlato per trent’anni al posto degli altri, e da due mesi non ha più voce.
prima Fra quattordici giorni i due paesi della Serra si siedono al Tavolo per rinnovare il patto. Aspettano lei. Lei ha una lavagnetta e un pezzo di gesso.
prima Ti ha insegnato il mestiere e ti ha dato una casa. Stasera devi convincerla a mandare te.
? lavagna | La lavagnetta | Prima di pulirla aveva scritto una strada: Portalma, il canale, il ponte, il Passo. Mancano le Baracche, che pure sono sulla via più corta.
? foto | Una fotografia | Ottavia a vent’anni o poco più, con una cuffia da telegrafista. Dietro c’è scritto: Posto del Corvo.
? scatola | Una cassetta di legno | Chiusa con la ceralacca. La polvere attorno è stata smossa da poco.
> R 1 | Si porta la mano al mento e poi scrive piano. | «Sono in due, e si odiano con educazione. Tu che cosa diresti, appena seduti?»
mostra* Leggerei a voce alta le date. Trent’anni, nessun morto. | Annuisce appena. Il gesso fa un punto dopo «morto».
taci (Ci pensi, e la risposta tarda.) | Scrive: «Troppo tardi. Hanno già cominciato loro.»
chiedi E tu, che cosa dicevi? | Fa un gesto vago. «Dipendeva da chi era seduto.»
fermo Direi che comando io. | Cancella con la manica. «Allora resti qui.»
> C | Incrocia le braccia. La lavagnetta resta sul tavolo, vuota. | Guarda la pentola. Non scrive niente.
taci* (Prendi un canovaccio e asciughi i piatti accanto a lei.) | Dopo il terzo piatto riprende il gesso da sola.
chiedi Perché non mi rispondi? | Volta la lavagnetta contro il muro.
fermo Devi decidere adesso, Ottavia. | Stringe di più le braccia. Il fuoco schiocca.
mostra Ho già preparato la borsa, guarda. | Guarda la borsa. Poi di nuovo la pentola.
> F K es=duro | Batte il gesso sul tavolo e si spezza. | «Hai perso con il guardiano del faro, un mese fa. Per una barca. E vuoi due paesi?»
fermo* Ho perso, sì. Il giorno dopo ci ho riprovato, e la barca è partita. | Raccoglie i due pezzi di gesso. Ne dà uno a te.
chiedi Chi te l’ha raccontato? | «Tutti.» Lo sottolinea due volte.
mostra Ne ho vinte undici, ho il conto qui. | «Io le perse, conto.»
taci (Abbassi gli occhi.) | Aspetta. Poi alza le spalle e riprende la zuppa.
> S es=sorride | Sorride e ti riempie il piatto. Le mani hanno sempre qualcos’altro da fare. | «Mangia, che si fredda. Hai visto che mare? Domani cambia il vento.»
chiedi* Che cosa c’è sulla strada, che non vuoi dirmi? | Il mestolo si ferma a metà. Poi riparte.
fermo Mangio dopo. Prima parliamo del viaggio. | Posa il mestolo. «Va bene. Parliamone.»
taci (Mangi la zuppa in silenzio.) | Contenta, ti serve anche il pane. Il discorso è finito lì.
mostra Il vento cambia fra tre giorni, dice il bollettino. | «Allora tre giorni di zuppa.»
> S | Cerca un panno, poi gli occhiali, che ha sulla fronte. | «Se vai, prendi il canale e poi il ponte. È più lunga ma è più bella. Le Baracche lasciale stare, c’è solo fango.»
chiedi* Le Baracche sono sulla via più corta. Perché no? | Scrive «fango» un’altra volta, più piccolo.
fermo La strada la scelgo quando la vedo. | Ti guarda a lungo. Non cancella.
taci (Aspetti che trovi gli occhiali.) | Li trova. Ride senza suono e cambia argomento.
mostra Sulla carta il ponte allunga di due giorni. | «Le carte non le hanno mai fatte a piedi.»
> A es=calmo | Tiene le mani strette in grembo. | «Ho parlato per tutti. Non ho mai pensato a chi avrebbe parlato dopo.»
taci (Metti la mano sul tavolo, vicino alla sua.) | Copre la tua con la sua. Il gesso ti sporca le dita.
chiedi* C’è qualcosa che devo sapere, prima di sedermi là? | Le trema il gesso. «Dopo. Quando torni.»
mostra Hai allievi in ogni città. | «Allievi, sì.» Ritira le mani.
fermo Adesso ci sono io, basta pensarci. | «Basta», ripete sulla lavagna, e chiude gli occhi.
> R | Ti studia con un dito sulle labbra. | «Quello di Campora ti dirà che il suo paese ha sofferto di più. È vero. Che cosa rispondi?»
mostra* Gli leggo i quarantuno nomi. Tutti, senza saltarne. | Il dito scende dalle labbra. «Nessuno lo fa mai.»
chiedi Lo pensi anche tu? | «Io non penso. Io traducevo.»
taci (Lasci cadere la domanda.) | «Se taci, ha ragione lui.»
fermo Gli dico che non è una gara. | «È una gara da trent’anni. E loro lo sanno.» Scuote la testa.
vuole Che tu vada al posto suo, ma senza fermarti alle Baracche. | Andare di persona, anche senza voce. | Che al Tavolo si sieda un allievo più esperto. | Che qualcuno la ringrazi per questi trent’anni.
vrep Posa il gesso. Per un attimo sembra che voglia dire di più. Poi ti spinge davanti la cassetta sigillata e scrive: «Aprila solo al Tavolo.»
vno Legge quello che hai detto come se fosse scritto in un’altra lingua. Scuote la testa.
teme Che tu scopra qualcosa di lei lungo la strada. | Che il patto sia rinnovato senza di lei. | Di restare da sola a Portalma. | Che la voce non le torni più.
trep Resta con il gesso a mezz’aria. Poi ti allunga la cassetta, in fretta, senza guardarti.
tno «No.» Lo scrive grande, e pulisce il tavolo.
dai Scriverle da ogni tappa. | Ti scrivo da ogni posto dove mi fermo. Se la cosa si mette male, mi richiami. | «Ogni tappa», scrive. Ti dà la cassetta tenendola ancora un momento.
gia «Questa l’ho inventata io.» Lo scrive e quasi sorride. | «Di nuovo? Cambia passo.»
via «Per stasera basta.» Spegne lei la lampada.
capire Partirai prima dell’alba. Sotto la porta trovi un foglio: «Se una cosa non torna, fermati. Io non l’ho sempre fatto.»
piegare Partirai prima dell’alba. La sua finestra è accesa, ma non si affaccia.
promessa Partirai prima dell’alba. In tasca hai quattordici cartoline già affrancate.
perso Al mattino la cassetta è davanti alla tua porta, con la carta della strada. Ottavia non è venuta a salutare. Ti manda, ma non si fida.
impara rispecchia | «Lezione tre», ha scritto sul retro della carta. «Di’ all’altro quello che ha addosso. Quando qualcuno gli dà un nome, pesa meno.»
` },

bastiano: { n: 'Bastiano Reda', r: 'guardia del molo di Portalma', col: '#8fb8e0', lu: 'pontile', ora: 'notte', scopo: 'Farti aprire il cancello: il battello del canale parte fra poco, poi per tre giorni niente.', p: { eta: 34, p: '#e6b48e', h: '#4a3222', t: 'corti', a: 'divisa', c: '#33465f', cap: 'berretto', cc: '#263448', baffi: 1, g: '#263040' }, d: `
prima Il molo è chiuso con una catena. Di là c’è il battello del canale, con il fanale già acceso.
prima Una guardia sola, dritta sotto la lampada. Ogni tanto si volta verso le case, dall’altra parte dell’acqua.
? finestra | Una finestra accesa | Terzo piano, dall’altra parte della darsena. È l’unica luce della strada. Passano ombre, di fretta.
? orologio | Il registro dei turni | Stanotte dovevano essere in due. Il secondo nome è cancellato, con scritto «malato».
? lettera | Un foglio appeso | «Richiamo scritto alla guardia Reda, per essersi allontanata dal posto il giorno 9.» Il giorno 9 era una settimana fa.
> F 1 | Alza la mano aperta e viene avanti. | «Alt. Il molo è chiuso fino alle sei. Tornate indietro, subito.»
fermo* Resto da questa parte della catena. Però resto. | La mano scende. «Da quella parte, allora.»
chiedi E perché è chiuso? | «Le domande le faccio io.»
mostra Ho un biglietto regolare per quel battello. | «Il regolamento non legge i biglietti!»
taci (Ti fermi dove sei, senza parlare.) | Ti punta la lanterna addosso e aspetta.
> C | Braccia strette sul petto. Guarda sopra la tua testa, verso le case. | «Non ho altro da dire.»
rispecchia State contando i minuti. | «Da quattro ore.» Le braccia si allentano.
taci* (Guardi anche tu la finestra accesa, dall’altra parte.) | «È il terzo piano», dice dopo un po’. Come se glielo avessi chiesto.
chiedi Siete di guardia da molto? | «Da quando serve.» Serra la mascella.
fermo Così non andiamo avanti. | «Appunto.»
mostra Il battello parte fra venti minuti. | «Lo so quando parte.»
> S es=sorride | Fa un sorriso di servizio. Le mani non sanno dove stare. | «Una notte tranquilla, no? Dicono che nevica già, su alla Serra. Voi siete della Serra?»
chiedi* E a voi, chi vi aspetta stanotte? | Il sorriso va via. «Aspettare, aspetto io.»
rispecchia Avete i nervi tesi. | «Io? È il freddo. Che freddo, eh?»
fermo Parliamo del cancello. | «Il cancello.» Sospira. «Sì.»
taci (Lasci che parli del tempo.) | Parla del tempo. E poi della neve, e del freddo ai piedi.
mostra Ecco i documenti, c’è scritto di dove. | Li prende, li guarda, li rende. «Bene. Bella notte.»
> R | Si gratta il mento e conta sulle dita. | «Se apro per voi, chi mi dice che dietro non ne arrivano altri dieci? Datemi un motivo che sta scritto.»
mostra* L’articolo c’è: chi viaggia per il Tavolo passa a ogni ora. Leggete. | Avvicina la lanterna e legge muovendo le labbra. «È vero. C’è.»
chiedi Quanti ne avete visti, stanotte? | «Voi. E un gatto.»
taci (Aspetti che finisca il conto.) | «Vedete? Un motivo non l’avete.»
fermo Dietro di me non c’è nessuno. | «Lo dite voi.» Guarda dietro di te.
> A es=triste | Le mani si stringono davanti alla cintura. | «Mia moglie è lassù. È cominciato alle nove. La levatrice mi fa segno con la tenda, ma adesso non si vede più niente.»
chiedi* Che segno vi fa, se va tutto bene? | «Tenda aperta, bene. Chiusa, non ancora.» Deglutisce. «È a metà.»
taci (Vi mettete a guardare la tenda in due.) | Respira più piano. «In due si vede meglio.»
fermo Allora aprite, così mi tolgo di mezzo. | «Certo. Così vi togliete.» Si ricompone.
rispecchia Vorreste essere su quella scala. | «Al terzo gradino. Da lì si sente tutto.»
mostra Alle nove. Sono passate cinque ore e dieci. | «Le so contare anch’io!»
> A | Tiene il berretto con tutte e due le mani, contro la pancia. | «Il giorno 9 sono salito un momento. Un momento. E mi hanno scritto.»
taci (Non dici niente del richiamo appeso.) | Lo indica lui. «L’avete letto. Pazienza.»
chiedi! Se vi scrivono ancora, che cosa succede? | «Che a gennaio il posto è di un altro.» Lo dice alla catena.
mostra Il foglio dice «allontanata dal posto». Un momento conta. | «Grazie. L’avevo capito.»
fermo Un richiamo non è niente. | «Per chi non ha tre bocche.»
> F K | Fa un passo oltre la lampada, col braccio teso. | «E voi chi siete, che parlate per gli altri? Parlate per la Brenn? E lei non viene perché ha paura?»
fermo* Non viene perché ha perso la voce. E stanotte qui ci sto io. | Rimane fermo. Poi fa un passo indietro. «Mi dispiace. Non lo sapevo.»
chiedi Paura di che cosa? | «Ditemelo voi, siete voi che parlate!»
mostra Ho la sua lettera, col sigillo. | «Una lettera! Tutti hanno una lettera.»
rispecchia Siete arrabbiato. | «Sono stanco.» Il braccio trema.
taci (Non raccogli.) | «Ecco. Chi tace…» Non finisce la frase.
> C es=calmo | Voce gentile, braccia conserte. | «Avete ragione, avete ragione. Se dipendesse da me.»
taci* (Ti appoggi alla catena e guardi l’acqua.) | Scioglie un braccio. «Dipende da me, in effetti.»
fermo Dipende da voi. | «Già.» Le braccia restano dove sono.
mostra C’è un solo nome sul registro, stanotte: il vostro. | «L’altro è malato. O dice.» Guarda la finestra.
chiedi E da chi dipende? | «Dal comando. Che dorme.»
vuole Sapere come sta sua moglie, senza lasciare il posto. | Che qualcuno lo copra mentre beve qualcosa di caldo. | Tornare sul mare, dove comandava lui. | Un regalo per chiudere un occhio.
vrep Gli occhi gli si riempiono e non li asciuga. «Dal battello la finestra si vede di fronte. Se la tenda è aperta, fate due giri di fanale. Due.» Toglie la catena.
vno «No. Non avete capito che notte è.»
teme Un altro richiamo, e perdere il posto. | Che arrivino altri dieci dietro di te. | Che il comando venga a sapere del collega malato. | L’acqua, di notte.
trep «Non lo scriverete a nessuno.» Apre in fretta, senza guardarti. La catena cade in terra.
tno «Questo ve lo siete inventato. Fuori dal molo.»
dai Scrivere al comando in sua difesa. | Scrivo io al comando: stanotte la guardia Reda non si è mossa, con un figlio che nasceva a cento metri. | «Lo scrivete davvero?» Ti detta il numero di matricola due volte, e apre.
gia «Questa me l’avete già detta.» | «Provate con un’altra chiave, questa è consumata.»
via «Basta così. Il battello è andato.» Il fanale si allontana sull’acqua.
capire Dal ponte del battello la finestra è di fronte. La tenda è aperta. Due giri di fanale. Sul molo, una lanterna risponde come impazzita.
piegare Dal ponte del battello guardi la finestra. La tenda è aperta, ma sul molo la lanterna è già spenta.
promessa Dal ponte del battello scrivi la prima lettera del viaggio, sulle ginocchia.
perso Il battello successivo è una chiatta di sabbia. Si sale dal lato dei carichi, bagnandosi fino al ginocchio.
impara racconta | Ha detto della moglie quando ha visto che anche tu guardavi quella finestra. Si può mettere sul tavolo una cosa propria, piccola e vera, e aspettare.
` },

delia: { n: 'Delia Corsi', r: 'notaia della bassa', col: '#c9b0e8', lu: 'studio', ora: 'giorno', scopo: 'Avere la delega firmata: senza, al Tavolo non ti fanno sedere.', q: ['A', 'mostra', 1, 'Con lei una carta è sempre gentile, anche quando si apre.'], p: { f: 1, eta: 54, p: '#dfb294', h: '#2f2830', t: 'caschetto', a: 'giacca', c: '#5a4a72', c2: '#efe7da', occ: 1, go: 1, g: '#3a3148' }, d: `
prima Prima chiusa del canale. Lo studio della notaia Corsi è l’unica porta con la targa lucida.
prima Le serve un’ora per una firma. Tu hai mezza mattina.
? timbro | I sigilli sul tavolo | Una vetrina con le impronte di tutti i sigilli della valle, etichettate. Due hanno lo stesso piccolo difetto nel bordo.
? registro | Un volume di trent’anni fa | «Praticante: D. Corsi.» La pagina del patto ha un segnalibro nuovo.
? tazza | Il tè | Quando le cose si dicono con un foglio in mano, la notaia lascia raffreddare il tè. Quando si dicono a voce, lo beve d’un fiato.
> R 1 | Penna sospesa, mano al mento. | «Una delega di Ottavia Brenn. Non c’è un testimone. Perché dovrei crederla autentica?»
mostra* Confrontate la firma con quella del patto. Ce l’avete voi, sul volume col segnalibro. | Alza gli occhi dal foglio. «Avete guardato il segnalibro.»
rispecchia Vi sento in ansia per questa firma. | «Io non sono in ansia. Sono in regola.»
chiedi Che cosa vi serve? | «Quello che ho appena detto.»
taci (Aspetti.) | Il tempo passa e lei scrive altro. «Quindi, no.»
> R | Tamburella con la penna e si tocca il mento. | «Al Tavolo si aprono due lettere, chiuse da trent’anni. Se qualcosa non va, la prima a essere chiamata sono io.»
mostra! Eravate presente. C’è il vostro nome da praticante. | «Presente. Non testimone. C’è differenza.» Però gira la pagina verso di te.
chiedi E qualcosa non va? | «Ho detto se.»
fermo A me serve soltanto la delega. | «A me no.»
rispecchia Vi pesa. | «Pesa mezzo chilo, è un volume in pelle.»
> C | Incrocia le braccia sopra il registro. | «Su questo punto non ho dichiarazioni.»
taci* (Raddrizzi la penna sul tavolo e non insisti.) | «All’epoca avevo ventiquattro anni», dice al registro.
rispecchia Vi tenete qualcosa da molto tempo. | «Le notaie tengono tutto. È il mestiere.» Una pausa. «Sì. Molto.»
chiedi Quale punto, di preciso? | «Quello di cui non parlo.»
racconta In casa mia c’è una cosa di cui non si parla. Non so nemmeno quale. | «Anche in casa vostra», dice. Le braccia pesano un po’ meno.
fermo Qui prima o poi ci si arriva. | «Poi, allora.»
> S es=sorride | Riordina fogli già in ordine. | «Bello, il vostro sigillo. Al giorno d’oggi li fanno tutti uguali. Prendete un po’ di tè?»
chiedi* Uguali come quei due in vetrina? | Le cade un foglio. «Quali due.» Non è una domanda.
fermo Il tè dopo la firma. | «Sì. La firma.» Smette di riordinare.
taci (Accetti il tè.) | È un ottimo tè. Parla del tè per cinque minuti.
rispecchia Vi vedo agitata. | «Per il tè? Ma no.» E ride.
> A | Le mani intrecciate sul volume, forte. | «Mi dissero: metti il timbro qui, e io lo misi. Non lessi. Una praticante non legge.»
mostra* Qui il timbro c’è. La nota «letto e confrontato», no. | Annuisce piano. «Non ho mai scritto il falso. Ho lasciato uno spazio.» Il tè è freddo.
racconta Anch’io porto una cassetta che non ho aperto. | «Allora mi capite», dice. «Non la apra nessuno, si dice. E uno non la apre.»
rispecchia Vi vergognate di quello spazio bianco. | «Ogni volta che apro questo armadio.»
taci (Le lasci finire la frase.) | «Poi mi hanno fatta notaia.»
fermo Era vostro dovere leggere. | «Grazie. Mi mancava.» Chiude il volume.
> F K es=duro | Si alza. Il dito indica la porta. | «Se siete qui per dirmi che il patto l’ho rovinato io, quella è la porta. La Brenn vi manda a cercare un colpevole?»
fermo* Mi manda a cercare una firma. Il resto lo state dicendo voi. | Guarda il proprio dito e lo abbassa. «È vero. Lo sto dicendo io.»
chiedi Colpevole di che cosa? | «Uscite!» Però si risiede.
mostra Ecco il mandato: qui si parla di delega e basta. | «I mandati li scrivo io, so che cosa nascondono!»
rispecchia Siete arrabbiata con lei. | «Con lei, con voi, con questo armadio.»
> F | Batte la mano piatta sul registro. | «Trent’anni che arriva gente a chiedermi “una cosa semplice”! Non esistono, le cose semplici!»
fermo* Allora facciamo una cosa complicata, ma fatta bene. | Il palmo resta sul registro, aperto. «Così sì che si lavora.»
chiedi Che cosa vi hanno chiesto, quella volta? | «Un timbro! Uno solo!»
taci (Aspetti che la mano smetta di tremare.) | Ci mette un po’.
racconta Anche a me chiedono solo cose semplici. | «E voi le fate!»
mostra La mia è di una riga. | «Anche quella lo era!»
> S | Si toglie gli occhiali, li pulisce, li rimette, li ritoglie. | «Le lettere vengono aperte al Tavolo, no? Quindi qualcuno le guarderà. Con comodo. Gente esperta.»
chiedi* Sperate che ci guardi qualcuno, vero? | «Sarebbe… corretto.» Si infila gli occhiali storti.
fermo Lì ci sarò io. | «Voi.» Ti soppesa. «Voi le guardereste?»
taci (Aspetti che finisca con gli occhiali.) | «Ma sì. Ci penseranno loro.»
mostra Il regolamento dice che si leggono e basta. | «Si leggono, giusto. Ad alta voce.»
> A es=calmo | Le mani giunte davanti alla bocca. | «Avete presente quando si sa una cosa, e nessuno la chiede mai? Si diventa molto educate.»
taci (Non le chiedi niente. Resti lì.) | «Ecco», dice. «Così.» E sorride per davvero.
chiedi* E se qualcuno la chiedesse? | «Risponderei. Con le carte in mano.»
rispecchia Dev’essere stato un silenzio molto lungo. | «Lungo e ben pagato.»
fermo Non posso farci niente io. | «No, certo.» Riprende la penna.
vuole Che qualcuno guardi bene quei due sigilli al posto suo. | Essere pagata meglio per questa firma. | Che il patto non venga rinnovato. | Prendere il posto di Ottavia al Tavolo.
vrep Tira fuori la vetrina e la mette alla luce. «Stesso difetto nel bordo. Uno chiude la lettera di Campora, l’altro quella di Tarvenna. Due paesi, un sigillo solo. Io non l’ho mai scritto.» Firma. «Voi guardateci.»
vno «No. E da una voce mi aspettavo di meglio.»
teme Che si sappia che timbrò senza leggere. | Che la delega sia falsa. | Di perdere il treno per la città. | Le ritorsioni di Ottavia.
trep Firma premendo tanto che la penna buca il foglio. «Ecco. E quella pagina non l’avete vista.»
tno «Mi confondete con qualcun altro. Buongiorno.»
dai Fare tu il confronto scritto, al Tavolo. | Al Tavolo faccio io il confronto dei sigilli, davanti a tutti. E scrivo che me l’avete chiesto voi. | «Che ve l’ho chiesto io.» Assapora la frase. «Sì. Mettetelo a verbale.»
gia «Già risposto. Punto precedente.» | «Vi ripetete. Lo metto a verbale?»
via «Lo studio chiude.» Appende il cartello mentre sei ancora sulla sedia.
capire Con la delega ti ha dato un foglio in più: le impronte dei due sigilli, ricalcate a matita, una sopra l’altra. Combaciano.
piegare La delega ha un buco dove finisce la firma. Attaccato sotto c’è un ricalco: due sigilli, lo stesso difetto. La notaia ha già tirato le tende.
promessa Sulla delega ha aggiunto una riga: «Con incarico di confrontare i sigilli.» E ti ha dato il ricalco: combaciano. Adesso devi dirlo.
perso La delega te la fa un impiegato della chiusa, con un timbro da merci. Nel raccogliere i fogli ti è rimasto in mano un ricalco della notaia: due sigilli, lo stesso difetto nel bordo.
impara taglia | «Vada al punto», diceva ai clienti. Tre parole e la gente smetteva di girare intorno. Si può togliere tutto quello che non serve, e dire solo il resto.
` },

tullio: { n: 'Tullio Arca', r: 'battelliere del canale', col: '#8fd0b0', lu: 'chiatta', ora: 'alba', tempo: 'nebbia', scopo: 'Risalire il canale stanotte stessa, senza aspettare il rimorchiatore.', q: ['C', 'taci', -1, 'Il silenzio lo spaventa: a casa sua ce n’è troppo.'], p: { eta: 66, p: '#c98f68', h: '#6b5a4c', t: 'spettinati', a: 'maglione', c: '#3f6a66', cap: 'coppola', cc: '#5a4a3c', barba: 1, g: '#4a4438' }, d: `
prima Dopo la chiusa il canale è un corridoio di nebbia. Alla riva c’è una sola chiatta con il motore caldo.
prima L’uomo al timone parla da prima che tu salga a bordo. Parla con te, con il cane che non c’è, con la nebbia.
? tazza | Due tazze | Una è usata. L’altra è pulita, appesa al suo gancio, e ha un nome dipinto: Rosa.
? carta | La carta del canale | C’è un segno a matita accanto al chilometro 31, una casa. Lui rallenta sempre lì, si vede dalla scia nera sul legno.
? corda | Un cane di pezza sul timone | La campanella al collo suona a ogni onda. «Se non suona qualcosa», ti dice, «mi sembra di essere morto.»
> S 1 es=ride | Ride e indica la riva con il gomito. Le mani vanno dappertutto. | «Salire? Ma certo! Cioè, vediamo. Col tempo che fa. Lo sapete che qui nel ’12 è gelato il canale? Si camminava!»
chiedi* E voi, dove dovete andare stanotte? | «Io? Su. Fino al trentuno. Cioè, oltre il trentuno.» Tossisce.
fermo Il ’12 dopo. Mi portate o no? | «Ah, dritti dritti. Mi piace. Ci sto pensando.»
taci (Ascolti la storia del gelo.) | È una storia lunga. Ne segue una sul disgelo.
racconta Una volta ho camminato anch’io sul ghiaccio. | «Davvero? E teneva?» Un’altra mezz’ora di ghiaccio.
> S | Sistema una cima che era già a posto. | «Bella notte per dormire a terra. C’è una locanda. Fanno le anguille. Io le anguille non le mangio più, per esempio.»
chiedi* Da quando non le mangiate più? | «Da marzo.» Annoda e snoda la stessa cima.
taglia Voi non volete partire. | «Io? Io parto sempre!» Ma la cima resta in mano.
taci (Lasci passare il discorso sulle anguille.) | E infatti passa. Arriva quello sulle trote.
mostra La locanda è chiusa da ottobre. | «Chiusa? Pensa te. E com’è che non lo so.»
> C es=calmo | Tace, di colpo. Le braccia si chiudono sul maglione. | «…»
racconta* Il primo inverno a Portalma tenevo la radio accesa tutta la notte. | «Ah.» Scioglie le braccia. «E la notte? Pure la notte?»
taci (Taci anche tu.) | Il silenzio cresce. Lui si guarda attorno come se l’acqua salisse.
chiedi Che è successo? | «Niente, è successo.» Sputa in acqua.
rispecchia Vi si è fatto il vuoto intorno. | «Intorno e sotto.» Batte il piede sul legno, a sentire se tiene.
> R | Si tocca la barba e guarda la nebbia. | «Con questa nebbia al trentuno non si vede il segnale. Se tocco il fondo, chi paga la chiatta?»
mostra Il segnale lo tengo io, a prua, con la lanterna. Da qui al trentuno sono due ore. | «A prua.» Misura con gli occhi. «A prua ci vuole qualcuno, sì.»
taglia* Avete già passato il trentuno mille volte. Stavolta che cos’ha? | «Stavolta…» Si ferma. «La nebbia è uguale. Avete ragione.»
racconta A me una volta è affondata una barca. | «Un buon augurio, grazie!»
taci (Aspetti che decida.) | «Non rispondete, vedete? Nemmeno voi lo sapete.»
> A es=triste | Le mani unite sulla barra. Guarda la tazza pulita. | «Rosa faceva il conto dei ponti ad alta voce. Ventidue. Io le dicevo: smetti, li so. Adesso arrivo al settimo e mi perdo.»
racconta* Mia madre non l’ho conosciuta. Però so a memoria una filastrocca, e non so chi me l’ha detta. | «Allora ve l’ha detta lei.» Lo dice al canale, sicuro. «Cominciate voi, coi ponti?»
chiedi Il settimo quale sarebbe? | «Quello coi panni stesi.» E poi, piano: «Otto è la chiusa vecchia.»
mostra Sulla carta i ponti sono ventitré. | «Ventidue. Uno l’hanno fatto dopo. Lei non c’era.» Stringe la barra.
taglia Allora ve li fate da solo. | «Da solo, sì. Come tutto.»
> A | Tiene la lanterna con due mani, bassa. | «Mio figlio dice: vendila, papà, vieni in città da noi. Ha una camera pronta. Con la finestra sul muro.»
chiedi! E voi che cosa gli avete detto? | «Che ci penso. Ha già trovato il compratore, il furbo.»
taci (Guardi la lanterna con lui.) | «Una buona camera, eh. Asciutta.» Tira su col naso.
taglia Vendetela, allora. | «Anche voi.» Alza la lanterna fra voi due.
mostra La chiatta ha trent’anni, un prezzo ce l’avrà. | «Un prezzo.» Gira la lanterna dall’altra parte.
> F K | Molla la barra e agita il braccio verso la riva. | «E scendete, se avete tanta fretta! Siete tutti uguali, voi delle città! Salite, scendete, e a uno neanche il nome gli chiedete!»
fermo* Vi chiamate Tullio Arca, è dipinto sulla prua. E io non scendo. | Il braccio resta su, poi cade. «È dipinto storto», borbotta. «L’ha dipinto lei.»
mostra Ho pagato il biglietto fino alla salina. | «Riprendetevelo!»
chiedi Con chi ce l’avete? | «Con chi se ne va!»
racconta Anch’io ho viaggiato con gente così. | «E chi se ne importa!»
> C | Si volta verso il motore, le braccia strette. Fischietta. | «Si parte quando si parte.»
racconta* Il primo anno, a Portalma, contavo le scale per non pensare. Diciotto. | Il fischio si ferma. «Diciotto fino a dove?»
taci (Aspetti seguendo il fischio.) | Il fischio finisce. Il silenzio dopo è brutto, e se la prende con te.
mostra Il motore è caldo da un’ora. L’avete acceso per qualcosa. | «Per partire.» Si volta a metà. «Poi però bisogna partire.»
taglia Partite adesso. | «Adesso un accidente.»
> F | Pugno sul legno, forte. | «Il trentuno, il trentuno! Tutti a dirmi: Tullio, tira dritto, non guardare! Provateci voi!»
fermo* Allora guardiamo. In due. | Il pugno si apre sul legno. «In due», ripete.
chiedi Che cosa c’è al trentuno? | «C’è una casa! Che altro!»
taglia E non guardate. | «Bravi! Bravi tutti!»
racconta Anch’io avevo una casa che non volevo vedere. | «E io che c’entro con la vostra?»
vuole Non passare da solo davanti alla casa dove viveva con Rosa. | Che qualcuno gli compri la chiatta. | Che la nebbia si alzi, per non rovinare la chiatta. | Tornare giovane, sul canale ghiacciato.
vrep Si toglie la coppola. «Al trentuno rallento. Voi non dite niente di intelligente, dite solo: otto, la chiusa vecchia. E poi nove.» Ti dà la tazza pulita, e il motore parte.
vno «No, no.» Ride, ma per finta. «Siete fuori rotta.»
teme Che il figlio gli venda la chiatta. | Di toccare il fondo nella nebbia. | Che torni il gelo del ’12. | Che Rosa lo lasci.
trep Il motore parte con uno strappo. Per due ore non dice una parola, ed è la prima volta in vita sua.
tno «Ma che ne sapete. Giù dalla mia chiatta.»
dai Parlare tu con suo figlio. | Con vostro figlio ci parlo io, appena arrivo a un telefono. Gli dico che la chiatta naviga ancora. | «Glielo dite voi? Che a me non mi sente.» Ti stringe la mano con la mano unta.
gia «Sì sì, l’avete detto. E poi?» | «Anche mio cognato dice sempre la stessa cosa.»
via «Oh, sentite, si è fatto tardi e io parlo troppo.» Slega la cima e ti lascia a riva.
capire Al chilometro 31 c’è una casa bassa con le imposte chiuse. «Otto», dici. «La chiusa vecchia.» «Nove», dice lui, e tira dritto con gli occhi aperti.
piegare Al chilometro 31 il motore accelera. Tullio guarda i propri piedi.
promessa Al chilometro 31 rallenta. Ti ripete il numero di telefono del figlio per la quarta volta.
perso Risali con il rimorchiatore del carbone, che si ferma a ogni paese. Al chilometro 31 vedi la chiatta di Tullio, ferma, con la lanterna accesa.
impara ripeti | «Otto.» «Otto», rispondeva lui, e si calmava. A chi grida e a chi scappa si possono ridare le sue parole, tali e quali: si sente parlare.
` },

irma: { n: 'Irma Sasso', r: 'capofila allo sciopero della salina', col: '#ff9f86', lu: 'salina', ora: 'giorno', scopo: 'Far togliere la catena che chiude il canale.', p: { f: 1, eta: 43, p: '#b97a56', h: '#2a1c18', t: 'raccolti', a: 'grembiule', c: '#8a4a3a', c2: '#d8d2c0', cap: 'fascia', cc: '#c9533a', go: 1, g: '#4a3a34' }, d: `
prima La salina è ferma da nove giorni. Una catena taglia il canale da riva a riva, e dietro la catena ci sono sessanta donne sedute sui mucchi di sale.
prima Una si alza e viene verso di te. Le altre la guardano camminare.
? scarpe | Tre paia di zoccoli | In fila su un muretto, puliti. Nessuna se li mette, e tutte ci girano intorno.
? lettera | L’accordo del padrone | Affisso al capanno: più paga, un’ora in meno. In fondo c’è scritto: «Per l’incidente del carrello, nulla da aggiungere.»
? tazza | Una tazzina da caffè buona | Dietro il capanno, di porcellana, col bordo d’oro: è del servizio del padrone. Qualcuno qui è stato ricevuto in casa sua.
> F 1 | Mani sui fianchi, poi una si alza verso di te. | «Di qua non passa nemmeno il papa. L’ha mandato il padrone, questo bel cappotto?»
fermo* Il padrone non lo conosco. Aspetto qui finché mi credi. | Ti squadra dalle scarpe in su. «Le scarpe sono di chi cammina. Aspetta pure.»
chiedi Perché avete chiuso il canale? | «Perché ci piace il ferro! Che domande.»
racconta Anche dalle mie parti si scioperava. | «Tutti hanno scioperato, a sentirli!»
taci (Resti in piedi nel sole.) | Sessanta donne ti guardano. Lei pure.
> F | Il braccio indica i mucchi di sale. | «Nove giorni! E ci dicono: prendete i soldi, che volete ancora? Che vogliamo ancora!»
taci (Non hai la risposta, e si vede.) | «Neanche tu lo sai. Bene. Almeno non fai finta.»
fermo* Se non sono i soldi, dillo tu che cos’è. | Il braccio si abbassa verso il muretto, dove ci sono gli zoccoli. Poi lo ritira.
mostra Sul foglio c’è un aumento. | «Sul foglio! L’avete letto tutto, il foglio?»
chiedi Quanto avete chiesto? | «Non è una bancarella!»
> C | Braccia conserte sul grembiule. Bianche di sale fino ai gomiti. | «Con chi viene da fuori non ne parlo.»
taci (Ti siedi per terra, sul sale, come le altre.) | Dopo un po’ si siede anche lei. «Brucia, vero? Dopo tre anni non si sente.»
racconta* Porto un nome che mi hanno dato altri. Il mio vero non è scritto da nessuna parte. | Ti guarda per la prima volta. «Da nessuna parte. E ti dà noia?» «Sì.» «Eh.»
chiedi E con chi ne parlate? | «Fra noi. Quando i cappotti se ne vanno.»
taglia Con qualcuno dovrete parlarne. | «Dovremo? Senti senti.»
rispecchia Vi hanno deluso in tanti. | «Quasi tutti.» Tiene ancora le braccia incrociate, ma parla.
> S es=sorride | Mostra i denti, e intanto lega e slega la fascia. | «Ma no, qui stiamo benissimo. Cantiamo, prendiamo il sole. Una villeggiatura.»
chiedi* Di chi sono quegli zoccoli? | La fascia le resta in mano. «Di tre che non se li mettono.»
taglia Nove giorni non sono una villeggiatura. | «No.» Smette di mostrare i denti.
taci (Lasci che scherzi.) | Le altre ridono. Anche il discorso va a ridere.
rispecchia Voi non state bene per niente. | «Ma sentitela, la voce! Un medico!»
> R | Si gratta il mento con il pollice e calcola. | «Se tolgo la catena a te, dopo cinque minuti passa il sale del padrone. Che ci guadagno?»
mostra Io sono una barca sola. La catena la rimettete voi, ho contato: due minuti. | «Due minuti e mezzo, è arrugginita.» Ci sta pensando sul serio.
taglia* Che al Tavolo parlo di voi. | «Di noi. E che cosa dici? I nomi, li dici?»
rispecchia Capisco che non vi fidiate. | «Capisci, capisci. Rispondi.»
racconta Una volta mi hanno lasciato fuori da una chiusa. | «E allora?»
> A es=triste | Le mani strette, una dentro l’altra, screpolate. | «Il carrello è sceso da solo. Tilde, Nives, la piccola Rina. “Nulla da aggiungere.” L’ha scritto come si scrive della pioggia.»
chiedi* Come si scrivono, i loro nomi? | Te li detta lettera per lettera. Le altre, dietro, si alzano in piedi.
taci (Guardi le tre paia di zoccoli.) | «Li puliamo a turno», dice. «È una stupidaggine.»
fermo Bisogna andare avanti lo stesso. | «Così dice anche lui.»
mostra Per legge basterebbe un risarcimento. | «Ti ho parlato di soldi, io?»
> A | Si pulisce le mani sul grembiule, e poi le tiene ferme lì. | «Decido io per sessanta. La sera me le conto tutte, prima di dormire. Sai quante volte arrivo a cinquantasette?»
rispecchia Le tre che mancano le conti sempre. | «Sempre per prime.»
racconta* Io conto chi mi ha lasciato passare. Quando sbaglio, è uno che ho convinto male. | «Convinto male.» Ci gira intorno con la testa. «È giusto. Si può anche convincere male.»
mostra Sessanta firme non sono sessanta persone. | «Per me sì.» Si rialza.
taglia Sono cinquantasette, ormai. | Ti guarda come si guarda il sale nell’occhio.
> F K | Ti viene a un palmo, con le altre dietro. | «E tu per chi parli, eh? Per la Brenn. La pagano bene, per far fare la pace agli altri! Quanto ti dà?»
fermo* Mi ha dato una casa quando ne avevo bisogno. A te questa risposta non serve, ma è la verità. | Le altre mormorano. Lei alza una mano, e smettono. «Mi serve, invece.»
mostra Ecco i conti del viaggio, se li vuoi. | «Li ha portati! I conti!» Ridono in sessanta.
chiedi Chi ti ha detto che la pagano? | «Lo sanno anche i gabbiani!»
taci (Reggi lo sguardo.) | Non si muove nessuno. Finisce pari.
> S | Guarda il capanno, poi il canale, poi di nuovo il capanno. | «Con il padrone ci parliamo, certo. Tutte insieme. Sempre tutte insieme, eh.»
chiedi! Tutte insieme anche col caffè? | Arrossisce fino al collo. «Una volta. Una. E piano, per l’amor di Dio.»
taglia C’è qualcosa che le altre non sanno. | «Abbassa la voce», dice subito. Troppo subito.
rispecchia Ti senti in colpa. | «Io? E di che?» La voce si alza.
taci (Lasci che guardi il capanno.) | «Insomma, è una bella giornata.»
vuole Che i nomi delle tre ferite siano scritti nell’accordo. | Che il padrone venga cacciato dalla salina. | Un aumento più alto. | Lasciare la salina e partire.
vrep Non risponde. Si volta e grida tre nomi, e sessanta donne li ripetono. Poi, a te: «Al Tavolo li dici?» La catena scende in acqua con un rumore lungo.
vno «Ecco. Un cappotto come gli altri.»
teme Che le compagne sappiano che è andata da sola dal padrone. | Che lo sciopero finisca senza aumento. | Che il canale resti chiuso per sempre. | Il carrello.
trep Sbianca sotto il sale. «Togliete la catena», dice. «Perché?» chiede una. «Perché lo dico io.» È la prima volta che lo dice così.
tno «Piano con le parole: qui l’eco arriva a sessanta.»
dai Dire i tre nomi al Tavolo. | Al Tavolo c’è mezza valle. I tre nomi li dico lì, prima di cominciare. | «Prima di cominciare.» Ti stringe il polso con la mano di sale. «Tilde, Nives, Rina. Ripeti.»
gia «Il disco si è rotto?» | «Questa l’ha già provata il padrone.»
via «Finita l’udienza!» Le altre cominciano a cantare, e non si sente più niente.
capire La catena scende. Passando fra le due rive senti che cantano. Nella canzone ci sono tre nomi.
piegare La catena scende. Nessuna canta. Irma guarda l’acqua, e due compagne guardano Irma.
promessa La catena scende. Sul dorso della mano hai scritto tre nomi con la matita copiativa.
perso Si prosegue a piedi per l’argine, con la borsa in spalla e il sale nelle scarpe.
` },

livia: { n: 'Livia Sarte', r: 'voce, di passaggio', col: '#f2a7c3', lu: 'osteria', ora: 'notte', scopo: 'Sapere che cosa sa del patto, e perché ti stava aspettando.', q: ['R', 'racconta', 1, 'Ha tolto il corpo da quello che dice, ma le storie vere la prendono ancora.'], p: { f: 1, eta: 41, p: '#ecc3a6', h: '#5a2f22', t: 'mossi', a: 'cappotto', c: '#6a2f44', c2: '#efe0d0', oc: '#3f5a4a', cr: '#c79a45' }, d: `
prima Osteria della salina, l’ultimo tavolo libero. Una donna in cappotto scuro ha già ordinato per due.
prima «Siedi. Quel modo di entrare lo conosco: hai guardato le mani a tutti. Ce l’ha insegnato la stessa persona.»
prima Livia Sarte. È stata allieva di Ottavia prima di te. In casa il suo nome non si dice.
? guanti | I guanti | Li tiene anche a tavola. Con lei le mani non dicono niente: bisogna ascoltare le parole.
? lettera | Una busta spiegazzata | La scrittura è di Ottavia. Dentro è vuota: qualcuno ha buttato il foglio e tenuto la busta.
? registro | Il quaderno degli appunti | In prima pagina una frase di Ottavia, copiata bene. Sotto, più piccolo: «E invece no.»
> R 1 h es=calmo | I guanti sul tavolo, immobili. La voce misura ogni parola. | «Ragioniamo. Tu porti una cassetta che non hai aperto, a un Tavolo che non conosci, per una persona che non ti ha detto tutto. Fin qui ho sbagliato qualcosa?»
mostra Una: la cassetta è sigillata, e il sigillo è intatto. So quello che non so. | «Buona.» Beve un sorso. «Io alla tua età non lo sapevo.»
racconta* No. Quando ho chiesto, ha scritto «dopo». Ha scritto «dopo» anche a me. | «Anche a te», ripete. La misura le si incrina un attimo.
rispecchia Sei piena di rabbia. | «Lezione tre, dire all’altro quello che prova. Male, però.»
taci (Aspetti.) | «E questa è la lezione uno.»
> S h es=sorride | Sorride sempre allo stesso modo. | «Come sta la vecchia casa? C’è ancora il pero? Faceva delle pere immangiabili.»
chiedi* È di lei che vuoi sapere, o del pero? | Il sorriso resta, ma tarda a parlare. «Del pero, naturalmente.»
taglia Il pero è morto. Che cosa vuoi? | «Morto. Peccato.» Posa il bicchiere. «Va bene, togliamo le pere.»
racconta C’è ancora. Ci ho messo un’altalena. | «Che bello», dice, come si dice a un bambino.
taci (Lasci perdere il pero.) | Passa a parlare del melo.
> S h es=sorride | Fa girare il vino senza berlo. | «Io non ho niente contro Ottavia. Le devo tutto. Sul serio, tutto. Brindiamo?»
ripeti* Tutto. | Il vino smette di girare. «Tutto quello che non le perdono, intendi. Sì.»
chiedi Quando vi siete viste l’ultima volta? | «Undici anni fa. Pioveva. Me lo ricordo male», e lo dice con precisione.
rispecchia Le vuoi ancora bene. | «Lezione tre, bis.»
mostra La busta nella tua borsa è sua. | «Osservi bene. Peccato che non serva a niente.»
> C h es=calmo | La voce si fa piatta. | «Di questo non discuto con chi vive ancora in quella casa.»
racconta* La mia camera era la tua. C’è una L incisa sotto il davanzale. | Sta zitta per tutto il tempo che ci mette l’oste a passare. «C’è ancora», dice poi.
taci (Versi l’acqua, un bicchiere per parte.) | Beve la tua acqua invece del suo vino.
taglia Io non vivo in casa sua, ci lavoro. | «Lo dicevo anch’io.» E chiude lì.
chiedi Perché te ne sei andata? | «Chiedilo a chi scrive “dopo”.»
> A h es=calmo | Per la prima volta non ti guarda. | «Sai che cosa mi disse? “Brava.” Avevo piegato un uomo in tre frasi, davanti ai figli. E lei: “Brava.”»
taci* (Non dici «brava». Non dici niente.) | «Grazie», dice Livia al bicchiere.
rispecchia Da allora non sai più se eri brava o cattiva. | «No. Non lo so.» Questa volta niente numero di lezione.
fermo Hai scelto tu di farlo. | «Sì. È quello che dico a me stessa ogni mattina.» Si riabbottona il colletto.
mostra Ha funzionato, però. | «Funziona sempre. È questo il guaio.» Si raffredda.
> A h es=triste | La voce scende. Un’altra persona, quasi. | «Ho paura di sentirmi parlare, certe volte. Apro la bocca ed esce lei.»
chiedi! E che cosa ti dice? | «Trova la paura e premi.» Si tocca la gola.
racconta* Io ho cominciato a sognare con le sue parole. | «Anche tu.» Allunga una mano, poi la ritira.
taglia Allora cambia mestiere. | «Dieci mestieri, ho provato.» La voce torna quella di prima.
fermo Tu non sei lei. | «Mi conosci da un quarto d’ora.»
> F K h es=duro | Non alza la voce. La abbassa, ed è peggio. | «Vuoi sapere una cosa? Ti ha preso in casa perché le serviva. Una creatura così comoda, senza nessuno. Non te lo sei mai chiesto?»
fermo* Sì, me lo sono chiesto. E ho ancora voglia di saperlo da lei, non da te. | Resta in ascolto, come se aspettasse il resto. «Bene», dice piano. «Così ti ho visto.»
rispecchia Mi vuoi ferire. | «Ti voglio svegliare. Sono gesti simili.»
mostra Ho le sue lettere, i conti di scuola, tutto. | «I conti! Ti ha tenuto anche i conti!»
chiedi Che ne sai? | «Più di te. È questo il punto.»
> F h | Il bicchiere batte sul tavolo, piano ma preciso. | «Va’ al Tavolo, leggi le due belle letterine, commuovi tutti! E poi per altri trent’anni quella gente porterà fiori alla persona sbagliata!»
ripeti* Alla persona sbagliata. | Si accorge di quello che ha detto. «…Sì. L’ho detto io, vero?»
fermo Io leggo quello che c’è scritto. Prima però voglio capire. | «Prima.» Le spalle le scendono. «Se lo fai prima, è già un’altra cosa.»
racconta Io ai fiori ci tengo. | «E allora portaglieli tu!»
chiedi Quale persona? | «Trovatela!»
> C h es=sorride | Gentile, e chiusa come una porta. | «È tardi. Tu hai strada da fare, io un letto prenotato.»
racconta* Io stanotte dormo nella stalla: hai preso l’ultima stanza. | Le scappa una risata, corta. «C’è un divano. Non dirlo in giro.»
rispecchia Ti dispiace che finisca qui. | «Un poco», ammette, infilandosi il cappotto molto lentamente.
chiedi Ci rivediamo al Tavolo? | «Troppe domande, per quest’ora.»
mostra Sono solo le dieci. | «A teatro direbbero: sipario.»
vuole Sapere se Ottavia chiede mai di lei. | Rubarti la cassetta. | Prendere il tuo posto al Tavolo. | Che Ottavia le ridia i soldi che le deve.
vrep «In casa il tuo nome non si dice», le hai raccontato, «ma la tua tazza è ancora sulla mensola.» Livia si toglie i guanti. «Allora ti dico una cosa anch’io. Alle Baracche conta le tombe. E poi conta i morti.»
vno «Fuochino. Anzi, acqua.»
teme Di essere diventata uguale a Ottavia. | Che tu apra la cassetta. | Di non trovare lavoro. | Di tornare alla Serra.
trep Resta immobile. «Ecco. L’hai fatto. In tre frasi.» Si alza. «Alle Baracche, conta le tombe. E guardati le mani, dopo.»
tno «Hai premuto a caso. Lei non l’avrebbe mai fatto.»
dai Chiedere a Ottavia di scriverle. | Quando torno, a Ottavia chiedo di scriverti. Una lettera intera, non una busta. | «Non promettere quello che dipende da lei.» Ma non dice di no. «Alle Baracche conta le tombe.»
gia «Questa è la lezione che hai appena fatto.» | «Due volte la stessa. Ti avrebbe fermato subito.»
via «Buonanotte.» Paga per due e sparisce su per la scala.
capire Dormi sul divano della sua stanza. Al mattino è già partita. Sul tavolo c’è un paio di guanti.
piegare Dormi male. Hai usato la mossa di Ottavia, ed è stata la più facile della tua vita.
promessa Al mattino è già partita. Ha lasciato la busta vuota, con un indirizzo scritto a matita.
perso Al mattino l’oste ti dice solo: «La signora mi ha detto di dirvi: contate le tombe.» Se è un consiglio o uno scherzo, non si sa.
impara premi | «Trova la paura e premi.» Era la lezione che Ottavia ti aveva lasciato per ultima. Ora sai com’è, da questa parte del tavolo.
` }
};
