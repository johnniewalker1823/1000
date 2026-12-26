// Il mulino, la stazione, il bosco, la chiesa, il cantiere e la galleria.
export default `
## jakob.ciao
jakob: Conte.
Jakob Orn stava sulla porta, bianco di farina fino alle sopracciglia. L'affitto lo paga il primo del mese, contato, in un sacchetto pulito. Il sacchetto lo rivuole.
--
jakob: Conte.
Lo dice in un modo che non lascia fuori niente.
--
jakob: Sì.
--
jakob: Conte.
## jakob.affitto
> L'affitto. Potremmo parlare di abbassarlo.
jakob: No.
c: Di toglierlo, allora.
jakob: No.
Una volta, nel novanta, gli rimandai i soldi. Li riportò lui, a piedi, sotto la pioggia, e aspettò nell'atrio che gli facessi la ricevuta.
## jakob.farina
> Com'è andata la vendemmia, da questa parte?
jakob: Io faccio farina.
Era vero. Parlammo ancora un po' di questo, cioè io.
## jakob.ferrovia
> La ferrovia vorrebbe la sua acqua.
jakob: È sua.
c: Come, prego?
jakob: L'acqua. È del conte. C'è scritto.
Non c'era astio. Era come urtare di notte contro un muro, che è duro senza avercela con te.
## jakob.mutuo
> Potrebbe arrivarle una lettera dalla banca. Una formalità.
jakob: È arrivata.
La tirò fuori da un barattolo. La teneva con il sale. Diceva che il mulino, dal primo dell'anno, avrebbe avuto un altro padrone.
jakob: A chi porto i soldi?
[!jakob_banca]
## jakob.anna1
>* Nominare Anna.
c: Signor Orn. Di Anna.
La ruota fece quattro giri. Li contai perché non c'era altro da guardare.
jakob: No.
Entrò e chiuse la porta. Piano, come si chiude quando qualcuno dorme.
[!anna_detta]
## jakob.anna2
>* Nominare Anna, di nuovo.
c: Signor Orn. Sono tornato per la stessa cosa.
Guardò dietro di me, il ponte, il gelso con le due corde. Poi si fece da parte, e nel vano rimase il posto di una persona.
jakob: Allora entri.
[!inv_mulino vai:mulino_dentro]
Dopo settantanove anni che pagavo quella porta, passai la soglia. Dentro faceva caldo e c'era odore di pane.
jakob: Si sieda. Lì.
Lì era la sedia che non usa nessuno.
## anna.cosa
>* Dirgli com'è andata.
c: Era il diciannove. Mi fermò sul ponte. Voleva dirmi che la macina nuova era sbagliata, di due dita, e che ci perdevamo tutti e due un sacco al mese.
jakob: Due dita.
c: Aveva ragione. Avevo già bevuto, da lei, altre volte, poco. Non se ne accorgeva: diceva che il ponte le faceva girare la testa.
c: Quella sera pensavo alla macina. A quanto mi sarebbe costata. Ero convinto di avere smesso da un pezzo.
c: Quando ho finito il conto, lei non pesava più niente.
Fuori la ruota girava. Lui guardava le mie mani, e io le tolsi dal tavolo.
c: L'ho riportata io. L'ho messa sulla panca, qui fuori, e ho bussato. Dentro non potevo. Non mi avevate mai invitato.
[!anna_jakob]
[pausa]
jakob: Ho sentito bussare. Ero stanco. Ho pensato: ancora un minuto.
jakob: Sono sceso dopo un quarto d'ora. Se scendevo subito.
Non era nemmeno una domanda. Se la teneva da dodici anni, e io ero la sola persona al mondo che potesse rispondere.
## anna.no
> No. Era già finita.
jakob: Sicuro.
c: Sicuro.
Annuì. Sciacquò una tazza, quella capovolta, la asciugò e la rimise com'era. Io non ero sicuro affatto.
[!anna_bugia]
## anna.nonso
> Non lo so.
Mi guardò, per la prima volta, credo, in faccia.
jakob: Nemmeno io.
E per un poco restammo seduti lì, noi due soli, a non saperlo.
[!anna_vero]
## anna.paga
> Perché mi paga l'affitto?
jakob: Così lei ogni mese firma. Con la data. Sono centoquarantaquattro.
Aprì il cassetto. Erano legate a dodici a dodici, con lo spago. In cima a ogni mazzetto c'era un ottobre.
jakob: Lei si dimentica. Io ho visto che si dimentica.
[!ricevute_viste]
## anna.scusa
> Vorrei dirle che mi dispiace.
jakob: Lo dica.
Aprii la bocca. Conosco quella frase in nove lingue e la uso quando pesto un piede. La richiusi.
## anna.via
>* Alzarsi.
jakob: Adesso può andare. L'affitto è il primo del mese.
La macina, l'anno dopo, l'avevo fatta rifare. Due dita. Adesso rende benissimo.
## jakob.via
> Buonanotte, signor Orn.
jakob: Conte.
## jakob.dopo
jakob: Conte.
Rimise a posto la sedia dopo che mi fui alzato, e la pulì.
--
jakob: Il primo del mese.

## klara.ciao
klara: Telegrafo. Quante parole?
c: Buonasera.
klara: Una.
Klara Orn lavora allo sportello della stazione da tre mesi. Ha la visiera, i manicotti neri e gli occhi di suo padre, ma i suoi si alzano.
--
klara: Telegrafo.
--
klara: Dica. Se non è un telegramma, dica in fretta.
--
klara: Conte Morvany. Lo scrivo per esteso: sono due parole e le paga.
## klara.sternau
> Arriva spesso qualcosa da oltre il passo, per me?
klara: Trentuno telegrammi in tre mesi. Media: ventisei parole. Aggettivi: nove. È una signora che non ha mai dovuto fare economia.
c: Che cosa ne pensa?
klara: Io li trasmetto. Se dovessi pensarne qualcosa, ci vorrebbe una tariffa.
[+v_vedova]
## klara.ferrovia
> E la ferrovia scrive molto?
klara: Alla Direzione, ogni sera. Dopo il primo morto, due volte al giorno.
c: E la Direzione risponde?
klara: Il contenuto è riservato. Che ci sia un contenuto, no.
[!telegramma_sai]
## klara.lavoro
> Le piace, questo lavoro?
klara: Ogni parola costa. Così la gente smette di dire quelle che non servono. Dovrebbero mettere lo sportello anche nelle case.
## klara.chiedi
> Mi serve una copia di quello che la Direzione ha risposto.
klara: È reato. Perdo il posto e vado a processo. Lo so da sei giorni, e da sei giorni ce l'ho qui, in tasca.
Tirò giù lo sportello a metà, perché dalla sala non la si vedesse mentre lo diceva.
klara: Glielo do. Però prima le faccio una domanda. Se risponde, mi accorgo se è vero.
klara: La notte del diciannove. Mentre moriva Emmerich. Lei dov'era?
--
> Riproviamo con la sua domanda.
klara: La notte del diciannove. Dov'era?
## klara.bugia
> In casa. Avevo la gotta.
klara: Cinque parole. Tutte false, anche «casa».
Tirò su lo sportello.
klara: Quando ha una risposta più corta, torni.
## klara.vero
>* Dirle dov'ero, la notte del diciannove.
[!alibi_detto]
## alibi.ludmila
c: In cucina. Mi stavo facendo dare da mangiare da una donna di sessantun anni. Con il suo sangue, sì. Lei teneva il tovagliolo.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.stagnino
c: Sulla strada del fiume. Con uno stagnino che si chiamava Ilic. Cantava. È sotto il secondo salice, un po' più a valle.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.krone
c: Alla locanda. In camera del banchiere, seduto sul suo letto. Lui dormiva. Gli ho chiesto scusa.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.macellaio
c: Dietro la chiesa. Bevevo da una bottiglia, in piedi, sangue di bue. Mi vergognavo che mi vedesse qualcuno. Mi avrebbe scagionato.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.rosalia
c: Dalla vedova del guardaboschi. A pagare un braccio con una storia. La storia era come le ho ammazzato il marito.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.mulino
c: Sotto la vostra finestra. Ci vengo ogni anno, il diciannove. Resto finché spegnete.
klara: Papà lascia la lampada accesa apposta. Vuole vedere quanto resiste.
## alibi.svista
c: Non me lo ricordo. Avevo un polsino sporco e una scarpa sola.
Klara non fece una piega. Scrisse qualcosa e poi lo cancellò.
## alibi.casa
c: In casa a leggere. Da solo. È la verità, e mi accorgo che suona come la più pigra delle bugie.
klara: Che libro?
c: Un orario ferroviario.
Per poco non sorrise. Poi le tornò in mente chi ero.
## klara.dodici
klara: E il diciannove ottobre di dodici anni fa?
Aveva quindici anni, allora. Doveva essere lei, quella che piangeva alla finestra di sopra, e che smise di colpo quando guardai su.
## klara.dodici_bugia
> Non ricordo.
klara: No. È questo.
Abbassò lo sportello, e dietro il vetro accese una lampada piccola. Rimase lì a trasmettere, a qualcuno, qualcosa di molto lungo.
## klara.dodici_vero
>* Dirle di Anna.
c: Ero sul ponte con sua sorella. Pensavo ad altro. Ho bevuto finché è morta, e me ne sono accorto dopo.
La macchinetta del telegrafo cominciò a battere da sola: era Mereg che chiedeva del tempo. Klara rispose «coperto», con la mano destra. Con la sinistra si teneva il bordo del banco.
klara: Venti parole. Mio padre è dodici anni che ne aspetta una qualunque.
Mi passò il telegramma sotto lo sportello, piegato in quattro.
klara: Questo non è un grazie.
[!anna_klara +telegramma ora:1]
## klara.sapeva
klara: Papà mi ha detto che è venuto. Ha detto: si è seduto. Non ha detto altro per tutto il giorno.
Mi passò il telegramma sotto lo sportello, piegato in quattro.
klara: Questo non è un grazie.
[!anna_klara +telegramma ora:1]
## klara.dopo
klara: Non ho altro per lei. Se vuole trasmettere, la tariffa è la stessa.
## klara.via
> Buona serata, signorina Orn.
klara: Quattro parole. Offre la ditta.
--
> Allora vado.
klara: Due.
--
> Non c'è altro.
klara: Stop.

## rosalia.ciao
rosalia: Eccolo. Si pulisca i piedi, che dentro casa ho il cane morto. No, è una coperta. Non ci vedo più.
Rosalia è la vedova del guardaboschi, e tiene in bocca una pipa spenta dal 1879. Dal novembre.
--
rosalia: Ancora in piedi, lei. Gli altri della mia età li hanno già messi giù.
--
rosalia: Che vuole. Non mi dica «salutare», che nessuno ha mai fatto un'ora di salita per quello.
## rosalia.sa
> Lei non ha paura di me.
rosalia: Ne avevo di mio marito. La paura è come la legna, una ne ha un tanto e poi basta.
[!rosalia_sa]
## rosalia.paese
> In paese che cosa dicono?
rosalia: Che lei la notte va coi lupi. Io coi lupi ci abito. Quando sentono lei, si tolgono di mezzo e fanno anche la faccia offesa.
[+v_lupi]
## rosalia.mogli
> E di me, prima, che cosa si diceva?
rosalia: Che aveva seppellito tre mogli. Mia madre ne aveva conosciuta una. Diceva: brava donna, ma rideva da sola.
c: Erano due. E rideva perché le leggevo il giornale.
[+v_spose]
## rosalia.cena1
>* Chiederle un braccio.
rosalia: Un braccio glielo presto. Come si presta lo zucchero. Però lo zucchero si rende.
c: Che cosa vuole?
rosalia: Una cosa vera per volta. Prima: mio marito, nel settantanove. È stato lei?
c: Sì.
rosalia: Ecco. Che ci voleva.
Si tirò su la manica. Fuori c'erano i lupi, e per tutto il tempo sentii che trattenevano il fiato.
[bevi:rosalia ora:1 !rosalia1]
## rosalia.cena2
>* Chiederle di nuovo un braccio.
rosalia: La seconda. Ha detto qualcosa?
c: Ha detto: «Non dica a Rosalia che piangevo».
Rosalia rimise in bocca la pipa. La tolse. Disse che era la prima cosa gentile che le arrivava da lui, e che ci aveva messo ventidue anni, il bestione.
[bevi:rosalia ora:1 !rosalia2]
## rosalia.cena3
>* Chiederle ancora un braccio.
rosalia: La terza. Lui mi picchiava, e lei di notte passava qui sotto. L'aveva sentito?
c: Molte volte.
rosalia: E quella sera è venuto per quello?
Potevo dirle di sì. Me l'aveva messo in mano come si mette in mano il cappello a chi se ne va.
c: No. Avevo sete.
rosalia: Meglio. Se no dovevo ringraziarla.
[bevi:rosalia ora:1 !rosalia3]
## rosalia.cena4
>* Chiederle il solito braccio.
rosalia: Non ho più domande. Prenda e stia zitto.
Bevvi zitto. È più difficile di quanto si creda: il silenzio, senza niente da dire, si nota.
[bevi:rosalia ora:1]
## rosalia.matej
> È morto padre Matej.
rosalia: Lo so. Hanno suonato dalla parte del vento. Mi ha sempre detto che andavo all'inferno, e mi portava la legna. Uno si fida di quello con la legna.
## rosalia.via
> Buonanotte, Rosalia.
rosalia: Buona. Io tanto non dormo.
--
> La lascio ai suoi lupi.
rosalia: Se li incontra, gli dica che può tornare fuori la gente.

## matej.ciao
Giochiamo a scacchi da trent'anni sulla soglia della chiesa, padre Matej dentro e io fuori. La riga di pietra passa sotto la scacchiera, fra la quarta e la quinta casella.
matej: Kasimir. Sei in ritardo di un cavallo.
--
matej: Kasimir. Ti ho tenuto il posto. Fuori non è difficile.
--
matej: Siediti. Tocca a te da ieri.
--
matej: Ah, bene. Cominciavo a vincere da solo.
## matej.partita
>* Giocare una mossa.
Mosse l'alfiere e poi tossì, a lungo, girandosi dall'altra parte come se fosse colpa della chiesa.
matej: È polvere.
c: Di che cosa?
matej: Mia, fra poco. Tocca a te.
[ora:1]
--
>* Giocare un'altra mossa.
matej: Sai che cosa mi chiedono in confessione, da un mese? Di chiedere a Dio di toglierti di mezzo. Uno per uno, a bassa voce.
c: E tu che cosa rispondi?
matej: Che c'è la fila.
[ora:1]
--
>* Giocare ancora.
Pensò a lungo. Credetti che pensasse alla torre.
matej: In trent'anni non ti ho mai detto di entrare. Te ne sei accorto?
c: Per i primi dieci pensavo a una dimenticanza.
matej: Avevo paura che entrassi, e che non succedesse niente.
[!matej_invito ora:1]
--
>* Giocare ancora una mossa.
matej: Una cosa la rimpiango. Dodici anni fa ti ho visto passare qui davanti, di corsa, senza cappello. Tu non corri. E io ho mosso il pedone.
Mossi anch'io. Lui aspettò il tempo di una preghiera corta. Poi disse: «Scacco».
[ora:1]
--
>* Giocare.
Giocammo e basta. Ogni tanto una candela, dentro, scoppiettava, e lui diceva «salute».
[ora:1]
## matej.malattia
> Che cosa dice la dottoressa?
matej: Ha detto novembre. È una ragazza seria, si vede che le dispiaceva di non poter dire dicembre.
[!matej_malato]
## matej.potrei
> Potrei fare in modo che non finisca.
matej: Lo so. Ci ho pensato, sai? Un'intera quaresima.
Mosse una pedina senza guardarla.
matej: Poi ho pensato che avrei dovuto giocare con te per sempre, e tu non impari mai le aperture.
## matej.galleria
> Tu credi che sia stato io, nella galleria?
matej: No. Ho visto Emmerich quando l'hanno portato. Era roseo. Tu non lasci la gente contenta.
[!facce]
## matej.via
> A domani.
matej: Se c'è, sì.
--
> Resta coperto.
matej: Resta fuori.
--
> Devo andare.
matej: Lo dici sempre quando perdi.
## matej8.ciao
Aveva fatto portare fuori anche la coperta buona. Alla luce delle candele si vedeva che sotto la tonaca c'era rimasto poco, e quel poco stava seduto molto diritto.
matej: Finiamola stasera, Kasimir. Mi è venuta fretta.
Restavano sette pezzi. Conoscevo la fine da quattro mosse, e anche lui.
## matej8.vinci
>* Vincere.
Diedi scacco con la torre. Matej guardò la scacchiera, poi me, e rise finché la tosse glielo permise.
matej: Grazie. Se mi lasciavi vincere, stasera, mi toccava morire da stupido.
[!vinta]
## matej8.perdi
>* Lasciarlo vincere.
Spinsi il re dove non doveva andare. Matej non toccò il pezzo.
matej: Trent'anni che aspetto un tuo gesto cristiano, e me lo fai con un re.
Poi mi diede matto, però. Era vecchio, e gli faceva piacere.
[!persa]
## matej8.ferma
>* Non muovere.
Tenni la mano sopra la torre finché le candele si accorciarono di un dito. Matej non mi fece fretta. Alla fine coprì la scacchiera con un lembo della coperta.
matej: Così è sospesa. Bravo. Non ci avevo pensato.
[!sospesa]
## matej8.entra
Mi porse l'alfiere bianco. Poi si spostò un poco con la sedia, e accanto a lui, oltre la riga di pietra, ci fu lo spazio per una persona.
matej: Entra, Kasimir.
[+alfiere ora:1]
## matej8.si
>* Passare la soglia.
Passai. Dentro faceva freddo come fuori. Le candele restarono candele. Mi sedetti sul banco della mia famiglia, che ha il mio nome su una targhetta, ed era scomodissimo.
matej: Niente?
c: Niente.
matej: Neanche un po'?
Aspettammo ancora. Fu una delusione per tutti e due, e da vecchi amici ne ridemmo, ma piano, perché eravamo in chiesa.
[!entrato]
## matej8.no
>* Restare fuori.
c: Qui vedo meglio la scacchiera.
matej: Certo.
Non rimise la sedia dov'era. Restammo così fin quasi all'alba, con quel posto in mezzo, e parlammo del prezzo della cera.
[!rimasto_fuori]
## matej8.dopo
matej: Vai, adesso. Il cielo si sta schiarendo la voce. Io resto a vedere. Domani te lo racconto.
## chiesa.vuota
La sedia non c'era più. Qualcuno aveva lasciato la scacchiera su uno sgabello, con i pezzi in ordine per una partita nuova. I bianchi avevano un alfiere solo.

## rehm.ciao
rehm: Conte! Venga, venga! Venga dentro, è casa sua! Anzi è della compagnia, ma la compagnia è lontana!
L'ingegner Rehm invita tutti ovunque. Se il mondo fosse fatto di gente come lui, io potrei entrare dappertutto senza nemmeno bussare, e qualcuno dovrebbe dirglielo.
[!inv_cantiere]
--
rehm: Conte! Caffè? No? Lei è l'uomo più facile da ospitare che conosca!
--
rehm: Eccola! Guardi che notte! Trenta metri, oggi!
--
rehm: Conte! Stavo giusto invitando qualcuno!
## rehm.ciao_sa
rehm: Conte.
Gli mancava il punto esclamativo. Se n'era accorto anche lui.
--
rehm: È lei. Si sieda, se vuole. O no.
## rehm.cambiale
rehm: Krone! Ha già scritto alla Direzione! Trecento metri più a nord, conte, e i bicchieri non vibrano nemmeno!
Prese una gomma e cancellò la riga blu dal mio rettangolino. Ventimila corone, il mulino e il bosco: faceva un rumore da niente.
[!ferr_denaro -picchetti]
## rehm.traccia
> Mi faccia vedere dove passa.
Aprì la carta sul tavolo. Una riga blu, dritta, bellissima, partiva dalla stazione, bucava il monte e arrivava al passo. A metà attraversava un rettangolino.
rehm: Quello è il suo castello! Non si preoccupi, passiamo sotto! Al massimo vibrano i bicchieri!
c: Sotto c'è la cripta di famiglia.
rehm: Ah! Sono ancora... in uso?
[!traccia_sai ora:1]
## rehm.sposta
> Non potrebbe passare più a nord?
rehm: Volentieri! Mi servono ventimila corone, oppure un giudice! Io alle rocce non ho niente da dire, caro conte, è la Direzione che le conta!
[!nord_sai]
## rehm.supplica
Rehm lesse la supplica in piedi, vicino al fuoco. Smise di sorridere a metà della seconda riga, più o meno all'altezza della matita rossa.
rehm: Ma certo. Alle traverse. Da lunedì. Mi dica lei il nome che me lo...
Voltò il foglio. Il nome era lì.
--
rehm: L'ho già letta, conte.
## rehm.supplica_presto
rehm: Ma certo! Alle traverse! Da lunedì! Bravo ragazzo, un po' lungo per la galleria!
Glielo scrisse sul registro, davanti a me, con un punto esclamativo. Mi sentii un uomo sollecito fino a giovedì.
[!pavel_lunedi]
## rehm.ventilatore
> Quella cassa. Che cosa c'è dentro?
rehm: Il ventilatore! Per l'aria! Arriva... è arrivato! Cioè la cassa è arrivata!
c: E il ventilatore?
rehm: La Direzione dice che la cassa conta come consegna. Io ho scritto. Tre volte. Rispondono che l'aria, in montagna, c'è.
[!ventilatore_sai]
## rehm.morti
> Dei morti della galleria, lei che idea ha?
rehm: Il medico della compagnia dice il cuore! Quattro cuori! Io sono ingegnere, conte, se quattro ponti cadono non dico che erano ponti sensibili!
Rise, per abitudine, e si sentì ridere.
## rehm.fattura
Gli misi davanti la fattura con la riga cancellata. La guardò come si guarda una radice che ha appena rotto un muro.
rehm: È la mia firma, sotto. Ho firmato che andava bene senza.
c: E andava bene?
rehm: Costava ottocento corone.
Lo disse come si dice un'altezza. Quella sera non invitò nessuno da nessuna parte.
[!rehm_sa su:v_aria ora:1]
## rehm.offerta
rehm: Conte, la Direzione mi fa dire una cosa. Io la dico e poi mi lavo. Le sono grati. Per la... pazienza. Per il fatto che lei non smentisce.
rehm: Se continua a non smentire, il tracciato si sposta, il ponte si rifà, e per lei c'è un posto in consiglio. Basta che il mostro resti lei.
Trovai la proposta ben scritta. Venivo pagato per una cosa che non avevo fatto, dopo tre secoli che nessuno mi faceva pagare per le altre.
[!offerta]
## rehm.via
> Buon lavoro, ingegnere.
rehm: Torni quando vuole! Davvero! Anche se non ci sono!
--
> A domani.
rehm: A domani! Se domani c'è il sole la fotografo davanti al vagone!
--
> La lascio alle sue rocce.
rehm: Sono pazienti! Più della Direzione!

## marko.ciao
marko: Il conte. Gli uomini preferirebbero che stesse più in là.
c: Quanto?
marko: Dall'altra parte del fiume.
Spostò comunque una cassa, perché potessi sedermi. Il caposquadra Marko è uno che ti manda via con la sedia pronta.
--
marko: Ha sentito gli uomini. Io intanto parlo.
--
marko: Dica. Finché il fuoco tiene.
## marko.lampada
> Mi presta una lampada?
marko: Lei ci vede al buio, dicono.
c: Non è per vedere.
Ci pensò. Era il tipo d'uomo a cui bastava mezza frase, e quasi mai gliela davano.
marko: Terzo gancio. Se si spegne, venga via. Noi lo diciamo da un mese e nessuno ci ha chiesto perché.
[+lampada !lampada_sai]
## marko.uomini
> Che cosa pensano, i suoi uomini?
marko: Che di giorno muoiono di dinamite e di notte di lei. Con la dinamite c'è l'indennità.
## marko.pavel
> Pavel Dorn mi aveva dato una supplica.
marko: Lo so. L'aveva scritta con mia moglie, ci sono state su due sere. Mi disse: gliel'ho data. Era tutto contento.
Mise un'asse sul fuoco. Aspettò che prendesse bene, da tutte e due le parti.
## marko.testimone
> Se si trattasse dell'aria, lei verrebbe a dirlo?
marko: Davanti a tutti? Ho quattro figli e una paga.
c: E dei nomi.
marko: Li so a memoria. Una croce la devo ancora finire.
marko: Vengo se viene una carta. E se viene lei, a dire dov'era quella notte. Perché i miei me lo chiederanno, e io che cosa dico? Che mi fido?
[!marko_vuole]
## marko.prova
Gli mostrai la carta. La lesse seguendo con il dito, e quando arrivò in fondo tornò alla prima riga, come se potesse essere cambiata.
marko: Ottocento corone. In sette viaggi di carbone le facevamo noi. Bastava chiedere.
marko: Domani ci siamo. Tutti. Si metta dove la vediamo.
[!marko_ok su:v_aria giu:v_galleria]
## marko.via
> Si copra bene.
marko: È quello che facciamo.
--
> Grazie della cassa.
marko: Di niente. È quella del ventilatore piccolo. Non è arrivato neanche quello.

## gas.prova
Andai fino in fondo con la lampada accesa. A venti passi dal fronte la fiamma si abbassò, diventò azzurra, si guardò intorno e si spense. Non c'era un filo di vento.
Io stavo benissimo. Respiro solo in società. Mi sedetti dove si era seduto Pavel, contro il muro, e aspettai un'ora, per vedere che effetto faceva.
Non faceva nessun effetto. Era tutto molto quieto. Per terra c'era una pipa di gesso ancora carica, e il segno di due spalle.
Tornai indietro a tentoni per far contenta la lampada.
[!gas_sai +v_aria ora:1]
## gas.prova2
La fiamma si piegò nello stesso punto. È gas puntuale. Per l'orario ferroviario c'è da sperare bene.
## fattura.trova
Nel vagone di Rehm, che mi aveva detto di fare come a casa mia, feci come a casa mia e aprii i cassetti.
C'era una fattura: «Ventilatore a vapore, corone 800». La riga era cancellata con il righello. Sotto, a matita: «Per ora no. J. R.». Sopra, con un altro inchiostro: «Bravo. La Direzione».
[+fattura ora:1]
## ufficio.perche
Il vagone era aperto, i cassetti pure. Ma per frugare in casa d'altri ci vuole un motivo, se no è solo curiosità, e la curiosità non è da conti.
## ufficio.no
Il vagone era aperto e il suo padrone distante. «Casa sua», mi avrebbe detto. Bisognava solo lasciarglielo dire una volta.

## cassa.apri
Alzai il coperchio. C'era della paglia pettinata con cura e, nel mezzo, la forma di un ventilatore che non c'era mai stato.
[!cassa_vuota]
--
Ancora paglia. Una gallina del cantiere ci aveva fatto un uovo. Era la prima cosa utile uscita da quella cassa.

## picchetti.menu
I picchetti erano undici, e il nastrino rosso, al buio, sembrava indicarmi.
## picchetti.via
>* Lasciarli dove sono.
Li lasciai. Dopotutto erano dritti, e in quella cripta lo erano solo loro.
## picchetti.terrore
>* Piegarli, e portarli agli operai mentre dormono.
Presi i picchetti e li piegai. Sono d'acciaio, è come fare un nodo a un cucchiaio, e dopo un po' ci si annoia. Con quelli del cantiere feci una treccia, e la appesi sopra le brande.
Dormivano in trenta. Uno si svegliò, mi vide, e chiuse di nuovo gli occhi, molto forte, come i bambini. Gli rimboccai la coperta. Fu la cosa peggiore, credo, a giudicare da come gridò poi.
La mattina i geometri chiesero di lavorare più a nord. Trecento metri. In otto si licenziarono, e per la galleria ne restarono meno, a turni più lunghi.
[!ferr_terrore -picchetti su:v_galleria su:v_eterno ora:2]
## picchetti.sposta
>* Toglierne uno e basta.
Ne tirai fuori uno. Lasciava nel pavimento un buco tondo, pulito, scientifico. Lo rimisi dentro, e per vederlo sparire davvero avrei dovuto fare spavento a qualcuno.
## nicchia.tocca
Posai la mano sui mattoni. Sono buoni mattoni. Dietro c'è mio fratello Stefan, che nel 1661 mi chiese se avevo freddo, e si voltò a prendermi il mantello.
[!nicchia_sai]
--
Non bussai. Una volta l'ho fatto, avevo bevuto un notaio, e mi parve che rispondesse. Era il mio anello contro la pietra.
## supplica.presto
Tirai fuori il foglio, vidi la matita rossa e lo rimisi in tasca. Domani, pensai. Era una sera piena di domani.
--
Stavo per dirne qualcosa. Poi la conversazione prese un'altra strada, e io la seguii, perché era in discesa.
## nicchia.aperta
La nicchia era vuota e spazzata. Sul fondo, nella polvere, restava più chiara la forma di uno seduto.

## pergamena.trova
Nell'armadio, sotto un secolo di fatture, c'era l'atto del 1684: «Dove sorge la cripta non passi né strada né acqua né aratro, in perpetuo». L'avevo scritto dopo una lite con un vicino, che voleva passarci con le capre.
[+pergamena ora:1]
Avevo una grafia bellissima. Ce l'ho ancora, ed era questo il guaio.
## ricevute.trova
Dietro le pergamene c'erano le mie copie delle ricevute del mulino. Una al mese, dal novembre dell'ottantanove. Le avevo firmate tutte senza leggerle.
[+ricevute]
## archivio.basta
Il resto erano decime, liti di confine e una ricetta per il cinghiale. Richiusi piano, che i vecchi crediti hanno il sonno leggero.
## velo.prendi
Nella cassapanca, sotto le tovaglie, c'era il velo del lutto per me stesso, quello del 1851. L'avevano usato poco. Sapeva di canfora e di un certo sollievo generale.
[+velo]
## mantello.prendi
Appeso accanto al portone c'era il mantello buono, quello con la pelliccia spelacchiata. Tutti in valle mi riconoscono da quello. Della faccia, credo, non si fida nessuno.
[+mantello]
`;
