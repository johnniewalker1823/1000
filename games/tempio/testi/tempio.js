// Atto sesto: il tempio, e i finali.
export default `
## atrio.entra
_: L'atrio. Pilastri a forma di canna, luce verde dall'alto, e in mezzo un pavimento a riquadri. Sotto i riquadri si sente correre l'acqua.
amina: I pilastri sono puliti. Imbo passa anche qui.
Sui riquadri ci sono foglie, onde e soli. Quattro file.
## vasi.entra
_: Una sala tonda. Tre vasi di pietra, alti come noi, con un collare di bronzo che gira. Dai vasi partono dei condotti che vanno sotto una porta a grata.
amina: Sole, foglia, onda. Ogni vaso è una stagione, e ogni collare dice quante bocche si aprono.
Tutto quello che c'era scritto sul taglio.
## stelle.entra
_: Il soffitto è blu, con stelle d'oro. In terra un anello di bronzo largo tre metri, con tre sedi. Due hanno la loro piastra, una è vuota. Sopra l'anello, un airone di pietra.
amina: È un calendario. O un interruttore.
Per chi l'ha fatto erano la stessa cosa.
## cuore.entra
_: Il cuore del tempio. Un pozzo largo come una piazza, ruote di bronzo grandi come case, e in mezzo all'acqua, da solo, l'airone d'oro.
amina: Ettore.
Sì.
amina: Si muove.
_: L'airone sale di un palmo. Una ruota gira di un dente. In qualche punto della montagna una paratoia si chiude. L'airone scende.

## amina6.ciao
amina: Parla piano. Non per rispetto, è che voglio sentire gli ingranaggi. Dimmi.
--
amina: Dimmi.
## amina6.dove
> A che punto siamo?
amina: Ogni sala controlla la successiva. Se ragioniamo come chi ha costruito tutto questo, le porte si aprono da sole.
## amina6.pavimento
> Che cosa ne dici di quel pavimento?
amina: Ogni riquadro è un tappo. Quello giusto regge, quello sbagliato si abbassa e ti accompagna fuori. Nessuno si fa male. È pensato per chi impara.
Per i bambini?
amina: O per gli archeologi.
## amina6.airone
> A che cosa serve l'airone?
amina: È cavo. Galleggia. Il lago sale, l'airone sale, le paratoie si aprono. Il lago scende, si chiudono. Non lo guarda nessuno, e lavora da mille anni.
E se qualcuno lo porta via?
amina: Le paratoie restano come sono, il lago continua a salire, e fra tre ore il villaggio non c'è più.
[!galleggia]
## amina6.masso
> Si può togliere quel masso?
amina: È caduto dal soffitto durante il terremoto e tiene fermo il canale di Ashkera. Con una leva lunga, il punto giusto, e due persone. Imbo è sempre venuto da solo.
## amina6.piombi
> Mi presti i piombi del tuo filo?
amina: Per appesantire l'airone di Samir? Rusk pesa tutto. Ci vorranno tutti e quattro, dentro il collo.
amina: Li rivoglio.
[+piombi !pesa]
## amina6.via
>* Continuiamo.
amina: Senza correre.

## salti.menu
Prima fila. Dove metto i piedi?
--
Di nuovo la prima fila. Dove metto i piedi?
## salti.due
Regge. Seconda fila.
## salti.tre
Regge. Terza fila.
## salti.quattro
Regge. Ultima fila.
## salti.foglia
> Sulla foglia.
## salti.onda
> Sull'onda.
## salti.sole
> Sul sole.
## salti.via
>* Torno indietro.
Torno sui riquadri che conosco.
## salti.bagno
[suono:spruzzo]
_: Il riquadro si abbassa, gentile e irrevocabile. Uno scivolo, una curva, molta acqua, e sono di nuovo all'ingresso.
amina: Com'è?
Fresca. Se sbagli ti bagni. L'ho già sentita da qualcuno.
## salti.fatto
[suono:pietra]
_: L'ultima fila regge. In fondo alla sala una porta scivola di lato.
amina: Foglia, foglia, onda, sole. Mille anni di bambine che saltano, e hanno tenuto la chiave al sicuro.
[!atrio_ok]
## salti.dopo
Ormai i riquadri restano fermi. La porta in fondo è aperta.

## vaso.menu
Quante bocche apriamo, in questo vaso?
## vaso.due
> Due gocce.
[suono:ruota]
## vaso.tre
> Una barra.
[suono:ruota]
## vaso.quattro
> Una barra e una goccia.
[suono:ruota]
## vaso.sei
> Due barre.
[suono:ruota]
## vaso.via
>* Lascio com'è.
Lascio com'è.
## vasi.manca
Il collare si ferma con uno scatto. Gli altri vasi aspettano il loro numero.
--
Uno scatto. Ne manca ancora.
## vasi.torna0
_: L'acqua entra nei condotti, gorgoglia e torna indietro tutta.
amina: Nessun vaso ha il numero suo. Pensa al taglio della tavoletta.
## vasi.torna1
_: L'acqua entra nei condotti. Uno canta, due gorgogliano.
amina: Uno su tre è giusto. L'ho sentito.
## vasi.torna2
_: Due condotti cantano, il terzo gorgoglia.
amina: Due su tre.
## vasi.apre
[suono:acqua]
_: I tre condotti cantano insieme, tre note diverse. L'acqua corre sotto il pavimento e la porta a grata si solleva. La vasca in mezzo alla sala si vuota.
Sole tre, foglia quattro, onda sei.
amina: E guarda sul fondo della vasca. C'è qualcosa di bronzo.
[!vasi_ok]
## vasi.fermi
I collari adesso sono bloccati al loro posto. Tre note, sempre quelle.
## piastra.prendi
Una piastra di bronzo con un'onda incisa. Si è staccata da qualcosa di rotondo.
[+piastra]
## piastra.acqua
C'è qualcosa che luccica sotto due metri d'acqua. Andrebbe vuotata la vasca.
## grata.chiusa
La grata sale quando corre l'acqua nei condotti. Lo dicono i condotti.
## grata.aperta
È aperta. Da lì si va alla sala dopo.

## sede.vuota
Una sede vuota, fra la foglia e il sole. Manca una stagione.
amina: Una piastra così pesante non va lontano. L'acqua l'avrà portata nella sala dei vasi.
## sede.metti
_: La piastra dell'onda entra al suo posto con un rumore soddisfatto.
[-piastra !piastra_ok]
amina: L'anno è completo. Adesso va fatto girare.
## sede.piena
L'onda è di nuovo fra la foglia e il sole.
## anello.manca
L'anello ha tre sedi e due piastre. Così l'anno salta una stagione.
## anello.menu
Tre piastre. Da quale comincia l'anno?
--
Le piastre sono tornate su. Da quale comincia l'anno?
## anello.poi
E poi?
## anello.foglia
> La foglia.
[suono:ruota]
## anello.onda
> L'onda.
[suono:ruota]
## anello.sole
> Il sole.
[suono:ruota]
## anello.via
>* Ci penso.
amina: L'anno aspetta.
## anello.torna
_: L'airone di pietra scuote la testa. No, è l'anello che si è riaperto. Le piastre risalgono tutte e tre.
amina: Non è l'ordine giusto. Come va il giro dell'anno, qui? Che cosa fanno per prima cosa?
## anello.apre
[suono:pietra]
_: Foglia, onda, sole. L'anello fa un giro intero e le stelle del soffitto si accendono una dopo l'altra: sono fori, e dietro c'è il giorno.
_: Il portale di bronzo si apre.
amina: Semina, piena, magra. E poi si ricomincia.
[!anello_ok]
## anello.fatto
L'anno gira da solo, adesso. Lentissimo, com'è giusto.
## portale.chiuso
Il portale non ha battente. È collegato all'anello.
## portale.aperto
È aperto. Dietro si sente un rumore di ruote.

## airone.tocca
Allungo la mano. L'airone scende, e la mia mano resta lì.
amina: Non toccarlo. Guarda che cosa fa.
--
Va su e giù. Nuri aveva ragione, non si lamenta.
## ingranaggio.gira
La ruota grande è inchiodata. Fra due denti c'è un masso grosso come un vitello.
## masso.mani
Spingo. Il masso ha già sentito i buoi, le corde e le cattive parole.
amina: Ci vuole una leva lunga. E tutti e due.
## masso.presto
amina: Aspetta. Prima di spostare qualcosa qui dentro, capiamo che cosa fa quell'airone.
## masso.leva
Leva qui sotto?
amina: Più a sinistra. Lì. Al tre.
Al tre o al due?
amina: Al due.
[suono:pietra pausa]
_: Il masso rotola, prende l'angolo e finisce nel pozzo di scarico, dove è sempre stato il suo posto. La ruota grande fa un dente. Poi un altro.
[!masso_ok suono:acqua]
_: In fondo alla sala, in un canale di pietra asciutto da sessant'anni, scende un dito d'acqua. Poi una spanna.
amina: Va ad Ashkera. Ettore, va ad Ashkera.
rusk: Magnifico lavoro. Davvero. Vi avrei pagati per farlo.
[+arrivati]
_: Rusk è sulla porta, con Strand, Mott, Pock e Lund. Dietro di loro, Hedda Dorn con le braccia conserte, e Tala, che ha camminato con le gambe di una donna saggia.
rusk: E adesso, se permettete, prendo il mio airone. Colonnello, lei è testimone. Chi lo tiene in mano comanda l'acqua.

## masso.via
Il masso non c'è più. C'è una ruota che gira.

## resa.menu
rusk: Allora, professore? Si sposti.
--
rusk: Ha ancora qualcosa da dire?
## resa.legge
> Prima leggiamo il contratto. Tutto, e davanti a tutti.
rusk: Quale contratto? È una pietra con un uccello.
## resa.copia
> Il suo airone è questo. L'avevamo già tolto noi.
_: Tiro fuori l'airone di Samir. Nella luce verde del pozzo è bellissimo. Quello vero, dietro di me, è appena sceso oltre il bordo del pozzo.
rusk: Lund. La bilancia.
## resa.leggero
_: Lund monta la bilancia. Due pesi, tre pesi.
lund: Quattro chili e cento. Mancano quattro chili e nove.
rusk: Ottone. Mi hanno già venduto un Buddha, professore.
mott: Io l'avrei comprato.
_: Mi restituisce l'airone di Samir. Con garbo, devo dire.
## resa.prendilo
> Lo prenda, se ci riesce.
amina: Ettore, se lo toglie da lì il lago non si ferma più.
tala: Il villaggio è già sulla collina. Li ho fatti salire quando ho visto le bandierine.
## prendilo.si
> Allora lo prenda.
## prendilo.no
> No. Aspetti.
Aspetti. Non così.
## prova.testa0
rusk: «Chi tiene l'airone comanda l'acqua». Lo dicono da mille anni. Mi dica dove sbaglio.
--
rusk: Dunque. «Chi tiene l'airone comanda l'acqua.» Dove sbaglio?
## prova.testa
> Guardi la testa.
Sulla tavoletta, sulla parete, su ogni vaso di questa valle. L'airone ha la testa china.
tala: Testa alta, comanda. Testa china, serve.
«Chi tiene l'airone serve l'acqua, per un giro dell'anno. Poi se ne va a mani vuote.» Non è un trono, signor Rusk. È un turno di lavoro.
mott: È la lettura corretta. Mi costa dirlo. Undici libri, mi costa.
## prova.vecchia
> È solo una vecchia usanza.
rusk: È legge, ad Ashkera. Lei stesso me l'ha confermato, venendo fin qui.
amina: Ha ragione lui, Ettore. Non buttare via l'usanza. Leggila bene.
## prova.rubato
> Lei è un ladro.
rusk: Ho la ricevuta di tutto. Anche del pranzo.
## prova.strand0
strand: Un momento. Servire, comandare. Il mio governo ha un contratto per del cotone, non per la grammatica.
--
strand: Il mio governo ha un contratto per del cotone.
## prova.telegramma
> Allora legga questo, colonnello.
strand: «Primo raccolto non prima di tre anni. Tacere a Strand.»
_: Il colonnello rilegge il proprio nome. Succede raramente che gli piaccia così poco.
strand: Ottocentomila divise, signor Rusk.
rusk: Un ritardo tecnico.
strand: Lei verrà con me a spiegare che cosa vuol dire «tacere».
dorn: E c'è la pagina quattro. Quella la leggo io, davanti a un giudice.
## prova.diga
> La diga allagherà un villaggio.
strand: Il villaggio non è nel mio contratto.
tala: Grazie della chiarezza.
## prova.valle
> Questa valle è bellissima.
strand: Prendo nota.
## prova.mano0
rusk: Pagherò la penale. Ho pagato di peggio. Ma l'airone è lì, io sono qui, e di voi nessuno è armato.
_: Rusk entra nel pozzo fino alle ginocchia e mette le mani sull'airone.
--
rusk: Vi ho detto che lo prendo.
## prova.solleva
> Lo sollevi di un palmo. Uno solo, e guardi l'acqua.
rusk: Che cosa dovrebbe...
_: Lo solleva di un palmo. Le ruote si fermano. Nel silenzio, l'acqua gli sale dalle ginocchia alla cintura.
amina: È un galleggiante. Tiene il livello del lago. Fra tre ore lei è padrone di una valle con sopra trenta metri d'acqua. Senza cotone, senza operai e senza strada per tornare.
_: Rusk pesa l'airone con le mani. Pesa tutto. Poi lo rimette giù, piano, dov'era.
rusk: Non rende.
[!vinto]
_: Le ruote ripartono. Pock si toglie il cappello, non sa bene a chi.
_: Più tardi, sulla terrazza.
[atto:7 vai:terrazza]
## prova.ferma
> Pock, lo fermi!
pock: Vorrei, professore. Ma non so nuotare, e sono in pausa.
lund: Ancora per sei minuti.
## prova.prega
> La prego.
rusk: È una bella parola. Non è un'offerta.
## prova.via
>* Mi faccia pensare.
rusk: Pensi pure. L'oro non scade.

## terrazza.entra
_: La terrazza sul lago. Sotto, il villaggio torna dalla collina con le pentole in testa. A nord una riga d'argento attraversa il deserto.
kiro: È arrivata al primo pozzo! L'ho vista io! Correva più di me!
dorn: Strand si porta via Rusk. Io li accompagno fino al treno. Interi, come da contratto.
dorn: Il contratto è mio, stavolta. L'ho letto fino in fondo.
tala: Avete letto la pietra e mosso il masso. L'airone sta dove lavora. Resta da decidere che cosa portate a casa voi.
## amina7.ciao
amina: Un canale spazzato per sessant'anni. E stanotte ci passa l'acqua.
--
amina: Lasciami guardare ancora un momento.
## amina7.dopo
> E adesso che cosa farai?
amina: Imbo mi ha chiesto se resto fino alla piena, per rifare tre chiuse. Gli ho detto di sì prima che finisse la frase. E tu?
Io devo riscrivere un cartello.
amina: Quale?
Quello che dice «perduto».
## amina7.museo
> La direttrice vorrà qualcosa da esporre.
amina: Una ricevuta. Ha detto ricevuta di tutto. Se vuoi chiedere altro, chiedilo a Tala. Ma il posto dell'airone non può restare vuoto nemmeno un'ora.
Servirebbe qualcosa che galleggia.
## amina7.via
>* Guardiamo il lago.
amina: Guardiamo il lago.
## tala7.ciao
tala: Dunque. A mani vuote?
--
tala: Dunque?
## tala7.chi
> Di chi è, adesso, il turno?
tala: Quest'anno tocca alla famiglia di Nuri. Lei ha già spiegato all'airone le regole.
## tala7.resta
> A mani vuote. È scritto così.
tala: Allora avete capito tutto.
_: China la testa e ci versa da bere. Beviamo, e capovolgiamo le ciotole.
_: Dieci giorni dopo, ad Ashkera, Zohra legge al Consiglio tre righe copiate da una parete. Firmano in undici. Poi vanno tutti a guardare il canale.
nadir: Zucche! Tre zucche al prezzo di sei! C'è l'acqua, signori, sono zucche felici!
_: Al museo, nella vetrina del Luma, adesso c'è un calco a carboncino. Il cartello nuovo è corto.
_: «Contratto per il servizio dell'acqua. Ancora in vigore.»
valeri: E la ricevuta?
È quella.
[fine:tutti]
## tala7.prestito
> Potremmo averlo in prestito? Per un anno. Con una ricevuta.
tala: E intanto chi lavora?
Lui. L'ha fatto un calderaio di Ashkera. È d'ottone, è vuoto, e galleggia.
_: Imbo posa l'airone di Samir nel pozzo. Affonda un po', ci ripensa, risale. Una ruota gira di un dente.
imbo: È più leggero. Gli metto una rondella.
tala: Un anno. Un giro intero, e poi torna. E lo spolverate voi, con le vostre mani.
_: L'inverno dopo, al museo, c'è la fila fino in strada. L'airone d'oro ha la testa china. Accanto c'è un foglio in triplice copia, «ricevuta per un airone, da restituire alla semina».
anselmo: Professore, di notte mi sembra che si muova.
È abituato a lavorare.
_: Alla semina lo riportiamo. Nuri controlla se è spolverato anche sotto le ali.
[fine:prestito]
## tala7.aspetta
>* Guardiamo ancora un po' il lago.
tala: Il lago non ha fretta.

## copia.finale
_: Lund monta la bilancia. Tre pesi, sei pesi, nove.
lund: Nove chili e duecento grammi. Oro cavo. Conforme al calcolo.
_: I piombi di Amina non fanno rumore. Amina nemmeno.
rusk: Vede, professore? Bastava che qualcuno lo pesasse.
_: Rusk avvolge l'airone di Samir nella sua giacca e se ne va in fretta, con il colonnello che cammina al suo passo. Mott guarda la testa dell'airone, guarda me, e non dice niente. È la sua nota migliore.
tala: Che cosa gli avete dato?
Una lampada.
_: Ad Ashkera, davanti al Consiglio, Rusk alza l'airone. Zohra chiede di vederlo da vicino, come si fa con le coppe. Lo gira. Sotto c'è scritto: «Samir, bazar, terza porta. Si fanno anche teiere».
zohra: Per la teiera il Consiglio può firmare subito.
_: Il colonnello Strand vuole indietro i suoi soldi. Hedda Dorn vuole il suo saldo. Samir ha ordini fino a primavera.
_: Quella notte l'acqua arriva in piazza. Nessuno la comanda. Si mettono in fila, con le coppe.
amina: I miei piombi.
Te li ricompro.
amina: Erano tarati al grammo. Ma per vedere la sua faccia, va bene.
[fine:copia]
## acqua.finale
_: Rusk prende l'airone con tutte e due le mani e lo alza sopra la testa. Le ruote si fermano.
rusk: Colonnello! Lei è testimone!
strand: Di che cosa? Ho i piedi bagnati.
amina: Tutti fuori! Dalla scala dei filtri! Adesso!
[suono:acqua pausa]
_: L'acqua sale un gradino per volta, senza fretta e senza fermarsi. Pock porta Tala in braccio e Lund conta i gradini ad alta voce. Sono duecentoquattro.
_: Rusk esce per ultimo. Per nuotare servono due mani, e l'airone ne occupava due. Ha dovuto scegliere.
_: Dalla collina guardiamo il lago che si allarga. Copre la soglia, il guado, le tende e la bandierina. Le case più basse. Poi trova la vecchia sponda e si ferma.
tala: Le case si rifanno. Più in alto, stavolta. Aveva ragione lui, sul panorama.
E il canale di Ashkera?
amina: Sotto trenta metri d'acqua. Ci vorranno anni.
tala: Avete da fare, la prossima settimana?
_: Ci sono voluti quattro anni, due cugine capitane e tutte le zucche di Nadir. Ma la prima barca da Ashkera l'ha guidata Kiro, e non ha ripescato nessuno.
_: L'airone è ancora là sotto. Qualcuno, quando il lago è calmo, dice che va su e giù.
[fine:lago]
`;
