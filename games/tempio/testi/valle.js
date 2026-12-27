// Atto quinto: la valle del Luma.
export default `
## villaggio.entra
_: La valle del Luma. Canali diritti, chiuse di legno, orti a scalini. Una donna anziana versa l'acqua in due ciotole, china la testa e ce le porge.
tala: Bevete. Poi ditemi come vi chiamate.
Ettore Landi. Amina Rezk. Grazie. Cerchiamo il tempio perduto dell'airone.
tala: Perduto? Da chi?
Dagli studiosi, soprattutto.
tala: È dietro quella collina. Imbo ci va il martedì, a pulire i filtri.
amina: Hanno dei filtri. Ettore, hanno dei filtri.
tala: L'uomo di Rusk è arrivato ieri con un geometra e una bandierina. Ha messo la bandierina in mezzo alla scuola.
## guado.entra
_: Il fiume, largo e tranquillo. Dall'altra parte, fra gli alberi, le tende di Rusk. Un ragazzo pesca con due lenze e non guarda nessuna delle due.
kiro: Se passate dritti, vi ripesco al mulino. Ne ho ripescati tre ieri.
## campo.entra
_: Il campo di Rusk. Tende in fila, casse numerate, una radio. Hedda Dorn è in piedi all'imbocco del sentiero che porta al tempio.
dorn: Fin qui siete arrivati. Complimenti. Oltre non si passa.
## soglia.entra
_: Una parete di pietra coperta di radici, e in mezzo una porta alta tre metri. Davanti, una vasca vuota e molti secchi.
amina: Nessuna maniglia, nessuna serratura. Uno scarico, però. Questa non è una porta, è un rubinetto.

## amina5.ciao
amina: Hai visto quelle chiuse? Legno, e non una goccia persa. Dimmi.
--
amina: Dimmi.
## amina5.dorn
> Come convinciamo Hedda Dorn?
amina: È una che finisce i lavori e vuole essere pagata. Noi abbiamo una carta che parla di tutte e due le cose.
## amina5.porta
> Che cosa ne pensi, della porta?
amina: La vasca si riempie, il peso dell'acqua tira un contrappeso, la porta si apre. L'hanno fatta così perché chi arriva qui debba prima portare qualcosa.
E Mott che cosa ha sbagliato?
amina: Niente, tranne tutto. La vasca ha una crepa, e la canaletta che la dovrebbe riempire è sepolta. Una si tappa e l'altra si scava.
[!porta]
## amina5.lumari
> I Lumari sanno già tutto.
amina: Sanno farlo andare. Non sanno più leggere quello che c'è scritto, e hanno un canale bloccato che nessuno è riuscito a liberare. Tu leggi, io libero. Loro decidono.
Mi sembra giusto.
amina: È giusto. Per questo Rusk non ci ha pensato.
## amina5.piombi
> Mi presti i piombi del tuo filo?
amina: Per appesantire l'airone di Samir? Rusk pesa tutto. Ci vorranno tutti e quattro, dentro il collo.
amina: Li rivoglio.
[+piombi !pesa]
## amina5.via
>* Andiamo.
amina: Vai avanti tu, che mi guardo un'altra chiusa.

## tala.ciao
tala: Avete bevuto? Allora parliamo.
--
tala: Dite pure.
## tala.testa
> Perché china la testa quando versa l'acqua?
tala: Chi versa serve chi beve. Lo fanno anche gli aironi, da noi: testa alta quando comandano lo stormo, testa china quando pescano per i piccoli. Sui vasi è disegnato così da sempre.
[!china]
## tala.tempio
> Possiamo andare al tempio?
tala: Ci va chi sa che cos'è. Al centro della piazza c'è una pietra. Mia nonna la leggeva, io so solo la melodia. Leggetela a voce alta, e capirò se è quella.
[!serve_pietra]
## tala.airone
> Che cos'è l'airone d'oro?
tala: Una cosa che lavora. Gli altri lo chiamano tesoro. Chi lavora con lui lo chiama «attento alle dita».
## tala.rusk
> Che cosa vi ha offerto Rusk?
tala: Una casa nuova a ognuno, più in alto. Gli ho chiesto perché più in alto. Si è messo a parlare del panorama.
## tala.canale
> Il canale verso Ashkera è vostro?
tala: Di tutti e due. Sessant'anni fa la terra ha tremato e un masso l'ha chiuso, nel cuore del tempio. Ci abbiamo provato con le corde, con i buoi e con le cattive parole. Laggiù credono che l'abbiamo chiuso noi?
Non lo so. Ma lo spazzano ancora.
_: Tala guarda il fiume per un po'.
tala: Lo spazzano.
## tala.dopo
> Può venire con noi?
tala: Vi raggiungo. Ho le gambe di una donna saggia, cioè lente.
## tala.via
>* Grazie, Tala.
tala: Le ciotole si lasciano capovolte.
## pietra.menu
Un airone, un'onda, due barre. Leggo a voce alta?
--
Un airone, un'onda, due barre. Riprovo.
## pietra.comanda
> «L'airone comanda. Alla piena, sei.»
tala: No. La nonna qui abbassava la voce, non la alzava. Guardate meglio la testa.
## pietra.due
> «L'airone serve. Alla piena, due.»
tala: Due, alla piena? Avremmo i pesci in cucina.
amina: Una barra non vale uno, Ettore. Vale tre gocce.
## pietra.magra
> «L'airone serve. Nella magra, sei.»
tala: Nella magra il fiume è un gatto che dorme. Quella che vedete lì non dorme.
## pietra.sei
> «L'airone serve. Alla piena, sei.»
_: Tala canta tre note, piano, e le parole ci stanno dentro.
tala: È quella. Era quella. «Alla piena, sei». Io cantavo «alla schiena, sai».
imbo: Per quarant'anni ho pensato che parlasse del mal di schiena.
tala: Andate pure al tempio. Kiro è al guado. E dite a Imbo che cosa vi serve.
[!permesso]
## pietra.via
>* Ci penso ancora.
tala: È lì da mille anni. Non si offende.
## pietra.fatto
«L'airone serve. Alla piena, sei.» Adesso la cantano anche i bambini, con le parole giuste.

## imbo.ciao
imbo: Un momento, che tengo la vite con i denti. Ecco. Dite.
--
imbo: Dite.
## imbo.mestiere
> Di che cosa si occupa?
imbo: Delle paratoie. Legno, bronzo, cuoio. Il martedì salgo al tempio dalla parte di dietro, per il camino dei filtri. Ci passo io, che sono largo così.
Noi due non ci passiamo.
imbo: No. Voi mangiate.
imbo: Con la foglia si semina, con l'onda si sta in casa, col sole si ripara tutto. Poi ricomincia la foglia.
[!giro]
## imbo.resina
> Come tappate le crepe?
imbo: Resina di pino. Tiene il legno, la pietra e le bocche dei curiosi. Prendetene un pane, l'ho scaldata stamattina.
[+resina]
## imbo.leva
> Ha qualcosa per scavare e per spostare pietre?
imbo: La leva di mio padre. Ferro buono. Ha spostato tutto, tranne un masso.
Quale masso?
imbo: Quello nel cuore del tempio. Uno solo non ce la fa, e nel camino dei filtri ci passo soltanto io.
[+leva]
## imbo.presto
> Ci servirebbero degli attrezzi.
imbo: Volentieri. Ma prima sentiamo che cosa dice Tala.
## imbo.via
>* Grazie, Imbo.
imbo: La leva torna, vero?
## nuri.ciao
nuri: Hai la barba storta.
--
nuri: Ancora tu! Giochi?
## nuri.gioco
> A che cosa giochi?
nuri: Ai salti! Foglia, foglia, onda, sole! Se sbagli ti bagni. Me l'ha insegnato la nonna di mia nonna. Cioè, non a me.
E perché proprio in quest'ordine?
nuri: Perché se no ti bagni. L'ho appena detto.
[!salti]
## nuri.airone
> Hai mai visto l'airone d'oro?
nuri: Certo. È bravo. Va su e giù tutto il giorno e non si lamenta.
## nuri.acqua
> Hai versato tu l'acqua per noi?
nuri: Sì. La tua ciotola era quella sbeccata. Amina mi piaceva di più.
## nuri.via
>* Ci vediamo, Nuri.
nuri: Attento alla barba!
## salti.gioca
_: Riquadri di terra battuta, con disegnati foglie, onde, soli. Provo. Finisco con un piede nel canale.
nuri: Bagnato! Chiedimi le regole, prima!
--
_: Nuri salta: foglia, foglia, onda, sole. Io salto e basta.
[!salti]
## pini.tocca
La corteccia piange resina. È tiepida e non mi lascia più andare il dito.
--
Ho già un dito incollato all'altro.
## officina.guarda
Chiavi di legno, ruote di bronzo, un cuscino per il gatto. Tutto ha un posto, anche il gatto.
## canali.tocca
Fredda e veloce. La chiusa si alza con un dito.
amina: Contrappeso a destra. Che eleganza.
--
Alzo e abbasso la chiusa. Imbo aspetta che finisca e la rimette giusta.

## kiro.ciao
kiro: Zitti, che abboccano. No, era l'altra.
--
kiro: Dite, tanto ormai.
## kiro.guado
> Come si attraversa?
kiro: Sulle pietre. Però sono sotto l'acqua, e non si vedono. Gli aironi lo sanno. Dove uno sta in piedi, ci state in piedi anche voi.
[!aironi]
## kiro.rusk
> Gli uomini di Rusk come passano?
kiro: Con una barca. Ieri con due barche. Oggi con una.
## kiro.tempio
> Sei mai stato al tempio?
kiro: Da piccolo, per il giro. A ogni famiglia tocca un anno. Si va su, si guarda l'airone, si unge, si scende. L'anno della mia è finito, e ci hanno mandati via con le mani vuote e un bel pranzo.
[!sai_giro]
## kiro.via
>* Buona pesca.
kiro: Era buona.
## guado.presto
kiro: Tala ha detto di sì? No? Allora vi conviene tornare da lei. A me ascoltano i pesci, e poco.
## guado.menu
Tre file di pietre sotto il pelo dell'acqua. Da dove si comincia? A monte, in mezzo, a valle.
--
Di nuovo a riva. Da dove si comincia?
## guado.due
Un pezzo è fatto. Gli aironi si sono spostati.
## guado.tre
Mezzo fiume dietro, mezzo davanti.
## guado.monte
> A monte.
## guado.mezzo
> In mezzo.
## guado.valle
> A valle.
## guado.lascia
>* Torniamo indietro.
kiro: Asciutti? Peccato.
## guado.bagno
[suono:spruzzo]
_: Il passo successivo non c'è. L'acqua mi arriva al collo, poi al cappello che non ho. Kiro mi riporta a riva con la lenza buona.
kiro: Lì l'airone non c'era! Guarda le zampe, non l'acqua!
[!aironi]
## guado.fatto
_: Ultima pietra. Dietro di noi gli aironi tornano al loro posto, come se fossimo un ritardo del treno.
amina: Asciutta. Quasi.
[!guado_ok]
kiro: E adesso li fate voi, i ripescaggi?
## guado.ormai
Ormai il passaggio lo sappiamo a memoria. Lo sanno anche gli aironi.
## cartello.tira
«Proprietà Rusk». Viene via senza sforzo. Sotto c'è scritto, inciso nel palo: «Attenti, scivola».
--
Il palo da solo sta meglio.

## dorn5.ciao
dorn: Rusk è alla gola con i geometri. Torna fra poco. Fino ad allora sono la porta.
--
dorn: Sempre qui.
## dorn5.passare
> Ci lasci passare.
dorn: Mi pagano per dire di no.
La pagano?
dorn: Alla consegna.
[!dorn_consegna]
## dorn5.treno
> Ci avete lasciati in discesa verso un viadotto.
dorn: Il freno di quella carrozza l'avevo controllato io. Arrugginito, ma sano. Rusk non lo sapeva.
amina: Poteva dircelo.
dorn: Ho lasciato una spranga.
## dorn5.valle
> Sa che cosa succede a questa valle, con la diga?
dorn: So leggere una pianta. Il villaggio è sotto la linea blu.
E le va bene?
dorn: No. Ma non me l'ha ancora chiesto nessuno che possa farci qualcosa.
## dorn5.via
>* Aspettiamo qui.
dorn: Siete liberi di aspettare.
## dorn5.legge
dorn: Che cos'è?
Il telegramma di Rusk alla sua banca. L'ha scritto con troppo inchiostro.
_: Hedda Dorn legge. Rilegge l'ultima riga. Non cambia faccia, ma piega il foglio con molta precisione.
dorn: Pagina quattro.
amina: C'è sempre una pagina quattro.
dorn: Allora la consegna l'ho fatta: Rusk è arrivato dove voleva. Da questo momento non lavoro per nessuno.
[!dorn_via]
dorn: Il sentiero è quello. Pock, Lund, in pausa.
pock: In pausa quanto?
dorn: Lund, conta tu.
lund: Con piacere.
## mott5.ciao
mott: Landi! Il cammello mi ha portato qui. Io volevo andare da un'altra parte, ma ci siamo capiti dopo.
--
mott: Sto correggendo un capitolo.
## mott5.porta
> Che cosa ha trovato, al tempio?
mott: Una porta senza maniglia e una vasca. Ho dedotto che la porta ha sete. Ho versato quaranta secchi.
E allora?
mott: Beve, ma non apre. L'acqua se ne va da qualche parte. Ho anche provato a recitare l'inno alle rane.
[!porta]
## mott5.rane
> E la regina delle rane?
mott: Ho pensato molto a quello che mi ha detto. L'airone visto da davanti. È insopportabile, ma torna.
## mott5.via
>* Buona correzione.
mott: Sono a pagina due. Ne restano trecento.
## strand5.ciao
strand: I turisti con la pala. Avete camminato.
--
strand: Aspetto Rusk. Aspettare è metà del mio lavoro.
## strand5.cotone
> Quando pensa di avere il suo cotone?
strand: A primavera. Me l'ha garantito a voce.
A voce.
strand: Con una stretta di mano.
[!strand_sai]
## strand5.mostra
strand: Se ha dei reclami contro il signor Rusk, li faccia davanti al signor Rusk. Io non ascolto metà di una conversazione.
## strand5.via
>* La lasciamo aspettare.
strand: Riposo.
## pock5.ciao
pock: Professore! C'è la zuppa. È di Lund, quindi è tutta uguale.
--
pock: Si serva.
## pock5.diga
> Che cosa pensa della diga?
pock: Io trasporto. Però stamattina una bambina mi ha dato da bere. Poi ho guardato dove arriva l'acqua, sulla pianta. E mi è passata la fame.
[!pock_pensa]
## pock5.via
>* A dopo, Pock.
pock: Speriamo.
## lund5.ciao
lund: Sessantuno tende, no, dodici tende. Vede? Sono stanco.
--
lund: Dodici tende.
## lund5.tempio
> Quanti gradini ha il tempio?
lund: Non sono entrato. È la cosa che mi pesa di più.
## lund5.via
>* Ci faccia sapere.
lund: Prenda nota lei. Dei gradini.
## campo.fermi
dorn: No.
amina: Almeno è chiara.
--
dorn: Ancora no.
## radio.accendi
Prezzo del cotone, previsioni del tempo, prezzo del cotone. Domani: sole.
--
Il cotone è salito di mezzo punto, sulla parola di Rusk.
## bilancia5.pesa
[!pesa]
La bilancia di Rusk, con i pesi d'oro da un chilo. Aspetta l'airone. Accanto c'è un foglio: «Volume, dodici litri. Se è oro cavo, non meno di nove chili».
--
«Non meno di nove chili.» Ha già fatto il conto.
## marmitta.assaggia
Zuppa. Ogni cubetto di carota è largo quanto gli altri. È Lund.
--
Ancora buona. Ancora esatta.
## casse5.apri
Dinamite, picchetti, bandierine. E una cassetta di targhe: «Ospedale Rusk», «Ponte Rusk», «Scuola Rusk».
--
C'è anche una targa in bianco. Per ogni evenienza.
## tenda5.scosta
Un letto rifatto, due orologi, nessun libro.
--
Il letto è ancora rifatto.

## vasca.versa
Verso un secchio. L'acqua fa un giro, trova una crepa sul fondo e se ne va.
amina: Mott poteva andare avanti fino a Natale.
[!porta]
--
Un altro secchio, un'altra crepa. La stessa, veramente.
## vasca.tappa
_: Amina scalda il pane di resina fra le mani e lo preme nella crepa. Io verso un secchio di prova. L'acqua resta.
[-resina !vasca_ok]
## vasca.fatta
La crepa tiene. Con i secchi ci vorrebbe un mese: l'acqua deve arrivare da sola.
## canaletta.mani
Con le mani arrivo alle radici, e le radici arrivano a mio nonno. Ci vuole un ferro.
## canaletta.scava
_: La leva entra fra le radici. Una zolla, due, e sotto compare una canaletta di pietra, pulita come un piatto. Il torrente ci si infila subito.
[!canaletta_ok]
## porta.apre
[suono:acqua]
_: L'acqua del torrente corre nella canaletta, cade nella vasca, sale. Dentro la parete qualcosa di molto pesante si mette in moto.
[suono:pietra pausa]
_: La porta si solleva. Dall'altra parte c'è aria fresca, e odore di pietra pulita.
amina: Contrappeso ad acqua. Mille anni, e non cigola.
Prima si porta l'acqua, poi si entra. È una porta con delle buone maniere.
[!porta_aperta]
## porta.spingi
Spingo. La porta non lo prende come un argomento.
--
Pietra. Tanta. Non è una questione di spalle.
## porta.crepa
La canaletta porta acqua, ma dalla crepa ne esce altrettanta.
amina: Prima di brindare, tappiamo il bicchiere.
## porta.secca
La vasca tiene, ma è vuota. L'acqua del torrente si ferma dietro la terra della canaletta.
## secchi.prendi
Ne provo uno. Ha un buco anche lui.
--
Quaranta secchi, e uno solo buono. Povero Mott.
`;
