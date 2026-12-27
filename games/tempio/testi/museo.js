// Atto primo: il museo, di notte. Una riga senza sigla la dice Ettore; «_:» è la didascalia.
export default `
## intro
_: 1936. Museo delle antichità, le otto di sera. Una sola finestra accesa.
amina: Ettore, vieni qui. Questa non è una decorazione.
La tavoletta dell'airone? È esposta da vent'anni come decorazione.
amina: L'airone sì. Ma questi segni in fila sono misure. È un disegno per far funzionare qualcosa.
Che cosa?
amina: Acqua. Tanta. Dammi una settimana e te lo dico.
[suono:porta +rusk_qui]
rusk: Mi dispiace, ingegnera. Una settimana non ce l'ha.
rusk: Maximilian Rusk. Dighe, cotone, ferrovie. Ho comprato la tavoletta oggi alle quattro, dalla famiglia che ve la prestava.
Comprata? Per farne che cosa?
rusk: Ad Ashkera vige un'usanza vecchia di mille anni. Chi si presenta con l'airone d'oro in mano è il padrone dell'acqua. Il Consiglio firma, e nessuno discute.
rusk: L'airone sta in un tempio, nella valle del Luma. Questa pietra dice dove. Fra nove giorni io firmo.
amina: L'acqua di un'intera città, per una statuetta.
rusk: Non le faccio io, le usanze. Io le pago.
rusk: Professor Landi, mi serve qualcuno che legga. Il doppio del suo stipendio, da stanotte.
Il doppio del mio stipendio è ancora poco. E la risposta è no.
rusk: Allora mi arrangerò con Mott. Dorn, faccia imballare.
dorn: Pock, Lund. In deposito, e chiudete la cassa. Si parte domattina.
[suono:porta -rusk_qui !usanza]
amina: Ha comprato la pietra. Non ha comprato quello che c'è scritto.
Un calco. Carta sottile, carbone, cinque minuti da soli con la tavoletta.
amina: I cinque minuti sono la parte difficile.
## sala.entra
_: La sala grande. La direttrice Valeri ha già il cappotto. Anselmo ha già sonno.
anselmo: Professore, quei due giù in deposito hanno chiesto dov'è il bagno e non hanno detto grazie.
## deposito.entra
lund: Zona riservata. Proprietà del signor Rusk, dalla riga del pavimento in poi.
La riga la conosco, l'ho fatta tracciare io.
pock: Allora sa dove fermarsi.
amina: Uno ha fame e l'altro conta. Teniamolo a mente.

## amina1.ciao
amina: Dimmi.
--
amina: Sono qui.
## amina1.calco
> Che cosa ci serve per il calco?
amina: Carta velina, quella che uso per i ponti. E qualcosa di nero e morbido. Non la matita, che riga la pietra.
Il carboncino buono?
amina: L'ho finito martedì. Guarda se la stufa ha qualcosa di utile.
## amina1.guardie
> Come li allontaniamo dalla cassa?
amina: Vedo tre modi. Dargli qualcosa da guardare, dargli qualcosa da mangiare, o mettere una barca in mezzo.
Una barca?
amina: Ne hai una appesa al soffitto da sei anni.
## amina1.rusk
> Che cosa pensi di Rusk?
amina: Ho lavorato a una delle sue dighe. Costruite benissimo. A valle, in tre anni, non è rimasto un orto.
E tu?
amina: Gliel'ho scritto in una relazione di quaranta pagine. Mi ha fatto i complimenti per i disegni.
## amina1.luma
> Che cosa sappiamo della valle del Luma?
amina: Che è a cinque giorni da Ashkera e che ha acqua tutto l'anno. Dopo il terremoto di sessant'anni fa il canale verso la città è rimasto asciutto.
I Lumari ci vivono ancora. Un mio collega scrisse che il tempio è perduto.
amina: Lo aveva chiesto a loro?
Non risulta.
## amina1.via
>* Basta così.
amina: Allora al lavoro.

## tavolo.prendi
Sotto i disegni di Amina c'è la carta velina.
amina: Un foglio solo. Costa più dei tuoi libri.
[+velina]
--
Ne ho già preso un foglio. Gli altri hanno sopra un ponte.
## stufa.prendi
Rametti di salice. Quelli in fondo sono neri fino al cuore e morbidi.
amina: Ecco il tuo carboncino.
[+carboncino]
--
La stufa ha dato quello che poteva dare.
## macchina.prendi
Nel cassetto della macchina da scrivere c'è la carta copiativa. Un foglio blu che sporca tutto quello che ama.
[+copiativa]
--
Il cassetto adesso è vuoto. Le mie dita sono blu.
## macchina.triplice
Modulo, carta copiativa, modulo, carta copiativa. Batto una volta sola.
_: Il museo tace per rispetto. La macchina no.
amina: Hai scritto «idrualica».
In tre copie.
[-modulo -copiativa +mandato]

## valeri.ciao
valeri: Professore. Stavo andando a una cena in cui parleranno bene del signor Rusk. Mi dia una ragione per arrivare tardi.
--
valeri: Ancora qui. Bene, anch'io.
## valeri.missione
> Mi serve una missione ad Ashkera. Stanotte.
valeri: Una missione vuol dire due biglietti, e due biglietti vogliono dire una ragione. Che cosa sa di quella tavoletta che Rusk non sappia?
Ancora niente.
valeri: Allora la legga. Mi basta la prima riga, ma giusta. Non mando nessuno nel deserto per un forse.
[!serve_riga]
## valeri.riga
> Ho letto la prima riga.
Guardi. La sagoma delle mura, poi una barra e due gocce, poi la foglia della valle.
valeri: I segni li vedo anch'io. Quanti giorni di strada sono?
## riga.tre
> Tre giorni.
valeri: Ci sono tre segni, quindi tre giorni. È il ragionamento che ha fatto il professor Mott nel suo libro. È arrivato in una palude.
valeri: In sala abbiamo una bilancia del Luma con i suoi pesi. La usi, prima di tornare.
## riga.cinque
> Cinque giorni.
valeri: Come lo sa?
La barra pesa tre gocce. Non lo dico io, lo dice la nostra bilancia. Tre, più due.
valeri: Ha sentito, Anselmo? Vent'anni in vetrina, e bastava pesarli.
valeri: Tenga il modulo. In triplice copia, per favore, o l'amministrazione vi fa tornare a piedi. Poi firmo.
[+modulo !barra !riga]
## riga.dodici
> Dodici giorni.
valeri: In dodici giorni si arriva al mare, e l'unico tempio è un casinò. Rifaccia il conto.
## riga.lascia
>* Ci penso ancora.
valeri: Pensi in fretta. Il treno è alle sei.
## valeri.rusk
> Non potevamo impedire la vendita?
valeri: Era un prestito, non un regalo. La famiglia ha un tetto da rifare, e lui paga in contanti. Fino a stasera era tutto regolare.
E dopo stasera?
valeri: Dopo stasera vorrei che qualcuno leggesse quella pietra meglio di lui.
## valeri.mott
> Conosce il professor Mott?
valeri: Ha pubblicato undici libri. In ognuno corregge un errore del precedente. Arriverà alla verità, se campa.
## valeri.via
>* La lascio alla sua cena.
valeri: È la cena che non mi lascia.
## valeri.copie
valeri: Prima, seconda, terza. Firmo tutte e tre, e non leggo «idrualica».
valeri: Il treno del deserto parte alle sei. Anche Rusk è su quel treno, nella carrozza privata.
amina: Quanto tempo abbiamo?
valeri: Per dormire, niente. Per la valigia, dodici minuti. Portatemi una ricevuta di tutto. E tornate.
[atto:2 vai:ristorante]

## anselmo.ciao
anselmo: Comandi, professore. Comandi piano, che ho il giro alle due.
--
anselmo: Sempre qui. È il mio mestiere.
## anselmo.automa
> L'automa funziona ancora?
anselmo: La domenica lo carico io, per i bambini. Suona per tre minuti, e gli occhi si muovono. Una volta una signora è svenuta.
Mi presta la chiave?
anselmo: Gliela do volentieri. Di notte non l'ho mai fatto partire. Mi guarda.
[+chiave]
## anselmo.cena
> Ha già cenato?
anselmo: Mia sorella mi fa due panini alla frittata. Uno lo mangio, l'altro lo racconto. Lo vuole lei?
Lo conosco io qualcuno che lo vuole.
[+panino]
## anselmo.finestre
> Come apre quelle finestre lassù?
anselmo: Con l'asta. È lì sotto il lucernario, ha un gancio che prende qualsiasi cosa. Una volta anche il cappello del ministro.
[!sai_gancio]
## anselmo.due
> Quei due giù in deposito, com'erano?
anselmo: Il grosso si è fermato davanti alla bottega del fornaio dipinta sul vaso. Quello magro ha contato i gradini. Due volte.
## anselmo.via
>* Buon lavoro, Anselmo.
anselmo: Speriamo di no.

## pock.ciao
pock: Non si può stare qui.
Ci lavoro.
pock: Allora si può stare lì.
--
pock: Ancora lei. Lund, ancora lui.
## pock.fame
> Lunga, la notte.
pock: Lunga sì. Il signor Rusk paga gli straordinari, ma mica la cena.
[!pock_fame]
## pock.mestiere
> Che cosa faceva, prima di lavorare per Rusk?
pock: Traslochi. Pianoforti, soprattutto. Un pianoforte lo senti se soffre. Una cassa no.
## pock.minuti
> Ci lascia cinque minuti con la tavoletta?
pock: Per me anche dieci. Ma Lund ogni tanto solleva il telo e controlla se la pietra c'è. Se non c'è lo scrive.
[!lund_controlla]
## pock.via
>* Come non detto.
pock: Ecco.
## pock.mangia
pock: Per me?
Di là, sul tavolo grande, c'è anche una sedia.
pock: Alla frittata. Lund, io sono di là. Se succede qualcosa, mastico più in fretta.
[-panino !pock_ok]
amina: Uno di meno. L'altro solleva il telo e vuole vedere una pietra. Una qualsiasi, credo.
## lund.ciao
lund: Ventisei gradini, due porte, una finestrella. Una cassa. Tutto in ordine finché lei sta dietro la riga.
--
lund: La riga, professore.
## lund.minuti
> Vorrei rivedere la tavoletta. Cinque minuti.
lund: La cassa contiene una tavoletta. Ogni cinque minuti verifico che contenga una tavoletta. Non è previsto altro.
[!lund_controlla]
## lund.conta
> Conta sempre tutto?
lund: Chi conta non viene sorpreso.
E funziona?
lund: Sono stato sorpreso quattro volte.
## lund.via
>* La lascio contare.
lund: Quarantuno. Mi ha fatto perdere il quarantadue.

## bilancia.menu
Su un piatto metto la barra di bronzo. Sull'altro le gocce, una alla volta. Quante?
--
La barra da una parte. Dall'altra, quante gocce?
## bilancia.uno
> Una goccia.
La barra resta giù. Una goccia non la impensierisce.
## bilancia.due
> Due gocce.
Quasi. Il piatto si alza e poi ci ripensa.
## bilancia.tre
> Tre gocce.
_: I piatti si fermano alla stessa altezza.
Pari! Una barra vale tre gocce.
amina: Non sono ornamenti. Sono numeri.
[!barra]
## bilancia.quattro
> Quattro gocce.
Troppe. Adesso è la barra a stare per aria.
## bilancia.via
>* Rimettere a posto i pesi.
Li rimetto come stavano.
## automa.no
Senza la chiave l'automa mi guarda e basta.
amina: Chi lo carica, di solito?
Anselmo, la domenica.
## automa.parte
Dodici giri di chiave. Speriamo che la domenica gli piaccia anche di mercoledì.
[suono:carillon !libera !m1_ing]
_: L'automa alza il flauto, apre gli occhi e attacca una marcia. Dal deposito arriva di corsa un rumore di scarpe.
lund: Chi va là? Fermo! Mani in alto!
pock: Lund, suona.
lund: Lo vedo che suona. Chi gli ha dato il permesso?
amina: Tre minuti di marcia. Poi fa il bis. Andiamo.
## automa.dopo
Sta ancora suonando. Pock batte il tempo con il piede.
## gancio.prendi
L'asta con il gancio di Anselmo. Tre metri di prudenza.
[+gancio]
--
L'asta l'ho già presa.
## piroga.scende
La fune passa sopra la trave e si ferma troppo in alto per le mie mani. Non per questo gancio.
[suono:legno]
_: La piroga scende dal soffitto, piano, di traverso, e si posa fra la cassa e i due guardiani. Occupa tutta la stanza.
lund: Che cosa succede? Pock, spingi!
pock: È lunga otto metri e pesa come un pianoforte. A coda.
lund: Allora passaci sotto!
pock: Passaci tu, che sei magro.
[!libera !m1_azi]
amina: Discuteranno per un po'. Alla cassa.
## fune.alta
La fune è annodata in cima al pilastro, a quattro metri. Ci vuole qualcosa di lungo che prenda.
## gesso.prendi
Copie di gesso, fatte per i ciechi e per i ministri. Questa è la tavoletta dell'airone. Da lontano è identica.
amina: Da vicino?
Da vicino è di gesso.
[+gesso]
--
Una copia mi basta.
## gesso.scambia
Lund si gira a contare i cartelli. Fuori la pietra, dentro il gesso.
lund: Verifica.
_: Solleva il telo. Guarda. Riabbassa il telo.
lund: Una tavoletta. In ordine.
[-gesso !libera !m1_com]
amina: L'originale è qui, dietro lo scaffale. Cinque minuti, poi la rimettiamo a posto. È sua.
È la parte che mi dispiace di più.
## gesso.pock
Lund da solo lo distraggo. Con Pock seduto sulla cassa no. Prima bisogna farlo alzare.
## cassa.no
lund: Mani dietro la riga.
Mani dietro la riga.
--
pock: No.
## cassa.aperta
Eccola. Un palmo e mezzo di pietra verde, l'airone, tre file di segni. Serve la velina sopra, e poi il nero.
## cassa.fatto
Il calco l'abbiamo. La tavoletta torna nella sua cassa, dov'è di Rusk.
## calco.velina
La stendo. Si vedono appena i bordi dei segni.
[-velina +velina_su]
amina: Tienila ferma. Adesso il nero.
## calco.nudo
amina: Fermo! Il carbone sulla pietra no. Prima ci va la velina.
Hai ragione. È che ho una certa fretta.
## calco.fatto
_: Il carbone scivola di piatto. Dalla carta escono l'airone, le mura, le gocce, le barre.
Guarda come viene.
amina: Bellissima. Piegala come un documento, non come un fazzoletto.
[-carboncino -velina_su +calco]
_: La tavoletta torna al suo posto. Il telo anche.
lund: Verifica. Una tavoletta. In ordine.
[-libera +calcato]
amina: La direttrice è ancora in sala. Per partire servono la sua firma e due biglietti.
## finestra.apri
Aria di pioggia. Giù c'è un'automobile nera con il motore acceso.
--
L'automobile è ancora lì. Il motore anche. Rusk non spegne niente.
## finestrella.apri
Dà sul cortile. Ci passerebbe un gatto, senza tavoletta.
## libro.firma
Firmo: «Landi, di passaggio». Sopra c'è la firma di Rusk. Ha una penna migliore.
--
Una firma per notte basta.
## cartelli.fruga
«Vaso rituale». Sotto, a matita: «per l'olio». «Oggetto di culto». Sotto: «chiedere ai Lumari». Nessuno ha chiesto.
--
Quarant'anni di «forse» scritti in bella calligrafia.
## piroga.tira
È tenuta su dalla fune, e la fune è lassù. Tirando la piroga ottengo un cigolio.
`;
