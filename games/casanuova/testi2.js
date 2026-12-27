// Giorni 4-7
export default `
## g4.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
bice(calmo): Mi hanno dato il tema. «Il mio migliore amico.»
altro(sorride): E di chi hai scritto?
bice(calmo): Una pagina. La maestra ha detto se potete telefonare.
altro(pensa): Per una pagina?
bice(imbarazzo): Era scritta tutta sul bordo. Al centro ho lasciato il posto.
> E perché al centro no? {fid+4 detto:racconta}
  bice(calmo): Perché lì ci sta lui. Se scrivi sopra uno, poi non lo vedi.
> Potevi scrivere di Tobia. {fid-3 detto:grande}
  bice(duro): Non è il mio migliore amico. È il mio peggiore amico.
---
bice(calmo): Comunque stanotte è stato bravo. Dice che manca ancora un po’.
io: Un po’ a che cosa?
bice(pensa): A starci.
*giorno

## maestra
@cucina chi:io@cucina
maestra(calmo): Bice scrive bene. Volevo chiederle solo una cosa: a casa va tutto bene?
io: Ci siamo appena trasferiti.
maestra(calmo): Sì. Le leggo la fine. «Lui è quello che c’era prima e poi non più. È largo come me con le braccia aperte. Quando sarà largo come il papà posso andarci a dormire.»
> Da quando i bambini misurano gli amici? {+tema}
  maestra(sorride): Misurano tutto. È il quando, che mi ha colpito. Lei lo aspetta. Come si aspetta un compleanno.
> È fantasia. Le passerà. {+tema fid-1}
  maestra(pensa): Di solito sì. Di solito però gli amici immaginari hanno sette anni e un cane. Questo ha una larghezza.
---

## b.g4
@bice chi:bice@bice chi:io@bice
bice(pensa): Se uno è piccolo e poi cresce, lo misurano sulla porta. Vero?
io: Sì. Con la matita.
bice(calmo): E se è lui la porta?
> Chi è una porta, Bice? {fid+4 detto:cosadice}
  bice(imbarazzo): Nessuno. Era un indovinello.
  Aspetta di vedere se ci arrivi. Poi si stufa e ti mostra il foglio nuovo.
  bice(calmo): La casa, vista dal prato. Le finestre le ho fatte giuste.
  foglio:facciata
> Le porte non crescono. {fid-3 detto:fantasia}
  bice(duro): Allora niente. Avevo un disegno, ma è venuto male.
---

## a.g4
@cucina chi:altro@cucina chi:io@cucina
altro(calmo): Va bene, facciamo finta di essere due persone serie. Secondo te che cos’è?
> La casa che si assesta. Il legno, i muri vecchi. {cop+3 +ip_casa}
  altro(calmo): Anche secondo me. Mercoledì viene il tecnico per la caldaia, gli chiedo di guardare anche le crepe.
  io: Crepe non ce ne sono.
  altro(pensa): No. Infatti è questo che non mi piace.
> Qualcuno che entra. {cop+1 +ip_uomo}
  altro(paura): Entra e sposta un muro di dieci centimetri?
  io: Entra e sposta le cose.
  altro(calmo): Domani cambio la serratura. Anche solo per dormire.
> Bice, che ci fa gli scherzi. {fid-4 +ip_bice}
  altro(pensa): Ha sette anni e non arriva alla mensola. Però sì, sarebbe la cosa più bella.
> Non lo so. Ma ho dei numeri. {crede+5 cop+2 +ip_num} [trovati>=2]
  Apri il quaderno. {Davide|Marta} legge in silenzio, con il dito, come fa con le bollette.
  altro(pensa): I numeri di solito mi fanno stare tranquill{o|a}.
---

## o.g4
@fuori chi:io@fuori chi:ottavio@fuori
ottavio(calmo): Le famiglie? Prima i Fantini, che l’hanno costruita. Poi i Corsi. Poi due sposini, un dentista e uno che non salutava.
io: I Corsi avevano figli?
ottavio(pensa): Una bimba. Marina.
Taglia una foglia secca dalla rete e se la mette in tasca.
ottavio(triste): Nel settantuno non si trovò per due giorni. I carabinieri, i cani, noi tutti nel canale con i bastoni. Il terzo giorno era in camera sua, che disegnava.
> E dov’era stata? {+marina app:marina}
  ottavio(calmo): «Di là», disse. Sua madre le diede uno schiaffo e poi non la lasciò più, per un mese.
  ottavio(calmo): Sta bene, eh. Ha un negozio di cornici. Mi scrive a Natale.
> E i Corsi, dopo? {+marina app:marina}
  ottavio(calmo): Venduto in primavera. La bimba stava bene, erano loro. Marina ha un negozio di cornici, adesso. Mi scrive a Natale.
---

## g4.sera
@soggiorno luce:sera chi:bice@soggiorno chi:altro@soggiorno chi:io@soggiorno
Bice mangia in fretta e guarda le scale.
altro(calmo): Hai un appuntamento?
bice(calmo): No. Solo che quando siamo tutti qui, di sopra non parla nessuno.
altro(sorride): Di solito si chiama silenzio.
bice(pensa): Lui lo chiama «libero».
> Libero come un posto sull’autobus? {fid+4 +libero app:libero}
  bice(sorride): Sì. Come quello.
> Finisci la minestra. {fid-3 detto:dopo}
  bice(triste): È finita. Questo è il brodo.
---
=> sera.scelta

## g4.notte
@bice luce:notte chi:io@scala chi:bice@bice chi:altro@genitori
[fid>=58] Sul comodino, un foglio con scritto «PER TE» e tre sottolineature.
=> foglio.solo [fid>=58]
Le tre. Passi sul pianerottolo e ti fermi, perché la camera di Bice è più chiara di come dovrebbe.
La luce non viene dalla finestra. È una riga sottile, gialla, lungo il pavimento: esce da sotto il muro in fondo, come da sotto una porta.
suono:ronzio
> Mettersi a terra e guardare sotto. {sonno+8 +riga crede+0}
  Il battiscopa è attaccato al muro. Non c’è fessura, non ci passa un’unghia. La luce esce lo stesso.
  Un’ombra attraversa la riga da destra a sinistra, senza fretta. Poi la luce si spegne, con lo scatto di un interruttore vecchio. {app:riga}
> Fare una fotografia. {+rigafoto crede+8}
  Il lampo sbianca la stanza. Quando gli occhi tornano, il muro è un muro. Nella foto, però, la riga c’è. {app:riga}
> Portare Bice nel lettone. {fid+3 cop+1 +lettone}
  Pesa come un sacco di sabbia tiepida. Nel corridoio apre un occhio.
  bice(chiusi): Ha lasciato acceso. Dice che gli dispiace. {app:riga}
---
*notte

## g5.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Mercoledì. Alle otto suonano: il tecnico della caldaia, con la valigetta e un berretto di lana.
tecnico(calmo): Mi hanno detto rumori, mal di testa e cose che si spostano. Allora comincio dal monossido.
altro(imbarazzo): Io il mal di testa non l’ho detto.
tecnico(calmo): Lo dicono tutti alla fine.
Passa in ogni stanza con lo strumento in mano. Bice lo segue a due metri, con le mani dietro la schiena.
tecnico(calmo): Zero. Zero. Zero. Questa casa respira meglio di casa mia. {app:gas}
bice(calmo): In camera mia ha sbattuto la valigia.
tecnico(pensa): Sì, scusi, signorina. Ho preso male la misura.
> Quindi non è il gas. {crede+4}
  altro(pensa): No. Ci speravo.
> Ci sono altre spiegazioni semplici? {cop+2}
  tecnico(calmo): Quelle semplici le ho finite. Vi resta l’idraulico.
---
[marta] altro(calmo): Ho cambiato la serratura. Ci sono tre chiavi, una per uno. Bice ne ha chiesta un’altra.
[davide] altro(calmo): Ho parlato con una collega di neuropsichiatria. Dice di farla parlare e di non aver fretta. Costa meno della caldaia.
*giorno

## giornale
@lavanderia chi:io@lavanderia
Dietro il lavatoio c’è una scatola di latta da biscotti, incollata dalla ruggine. Dentro, un registro da cantiere: «A. Fantini, capomastro. Casa mia, 1936».
Le pagine sono quasi tutte numeri. Mattoni, calce, giornate di Berto. Verso la fine la scrittura si fa più stretta.
«14 marzo. Finita la stanza piccola di sopra. Un metro e ottanta, ci sta un letto e chi ci dorme. Finestra a levante sul prato.»
«2 giugno. Il secondo non viene. Il dottore dice di non insistere.»
«9 giugno. Elsa non vuole più passare davanti alla stanza. Berto mi ha murato la finestra. La porta l’ho chiusa io.»
«10 giugno. La lascio com’è, vuota. Una stanza può aspettare.» {+giornale app:giornale +r6a}
In fondo, a matita, un’ultima riga.
«La pianta buona l’ho messa sotto l’asse corta dello studio. Un metro e dieci dal muro che non si muove.» {app:asse}
> Portarlo a %A, subito. {crede+6 cop+2}
  @studio chi:altro@studio chi:io@studio
  altro(pensa): «Il muro che non si muove.» Perché, gli altri?
> Tenerlo per sé, per ora. {cop-1}
  Rimetti il coperchio sulla latta. Il registro lo tieni sotto il maglione, contro la pancia, come da piccoli si nascondono i fumetti.
---

## b.g5
@soggiorno chi:bice@soggiorno chi:io@soggiorno
In una scatola avete ritrovato l’interfono di quando Bice era neonata: due conchiglie di plastica bianca.
bice(ride): Quello lo mettevate per sentire me?
io: Per sentire se dormivi.
bice(pensa): E se parlavo?
> Correvamo. Tutte le volte. {fid+4 detto:quisono +interfono}
  bice(calmo): Lo mettiamo ancora? Così se parla lo senti anche tu.
> Non parlavi. Urlavi. {fid+1 +interfono}
  bice(sorride): Mettilo. Così sentiamo chi urla.
---
Lo sistema sulla mensola, girato verso il muro. Non verso il letto.

## b.regola
@bice chi:bice@bice chi:io@bice
bice(sorride): Facciamo che indovini. Da quale stanza prende il posto, lui?
> Da quella più fredda. {-indovina}
  bice(ride): No! Ma che c’entra il freddo.
  io: Mi arrendo.
  bice(calmo): Non vale. Guarda dove è entrato ieri, e poi guarda dove eravamo la sera.
> Da quella dove la sera non parla nessuno. {fid+3}
  bice(pensa): Potevi averlo detto a caso. Allora stanotte: dove ha preso?
  => b.regola2
> Dalla tua, perché ci sei tu. {-indovina}
  bice(pensa): No. Quando mi leggi la volpe, da me non prende niente. Guarda bene.
---

## b.regola2
> Dalla camera nostra. [preso_genitori]
  => b.regola3
> Dalla camera nostra. [!preso_genitori]
  => b.regola0
> Dalle scale. [preso_scala]
  => b.regola3
> Dalle scale. [!preso_scala]
  => b.regola0
> Da camera tua. [preso_bice]
  => b.regola3
> Da camera tua. [!preso_bice]
  => b.regola0
---

## b.regola0
bice(ride): Ecco. Vedi che non guardi bene? Prova domani, ma prima misura.

## b.regola3
Bice ti guarda come si guarda qualcuno che ha imparato ad andare in bicicletta.
bice(sorride): Sì. Perché se è zitta, pensa che non serve.
io: E dove invece si parla?
bice(calmo): Lì non prende. Anzi, un po’ ridà. Non è maleducato. {fid+5 +r2 app:r2}

## a.g5
@cucina chi:altro@cucina chi:io@cucina
altro(triste): Oggi l’ho sentita ridere da sola, in camera. Sono sal{ito|ita}. Quando sono entrat{o|a} ha detto: «Scusa, era una cosa nostra».
> Entriamoci anche noi, in quella cosa. {cop+3 fid+2}
  altro(pensa): E come?
  io: Chiedendo permesso, credo.
> Dobbiamo farla smettere. {cop+2 fid-3}
  altro(calmo): Con la nonna funzionava. Si metteva un piatto in meno e basta. Solo che poi io quel piatto continuavo a vederlo.
---

## g5.sera
@cucina luce:sera chi:bice@cucina chi:altro@cucina chi:io@cucina
[bice<405] altro(pensa): L’armadio adesso è di traverso. Domani lo togliamo, tanto la metà delle ante non si apre.
[bice>=405] altro(calmo): Domani portiamo su le ultime scatole. Poi giuro che non ne apro più una.
bice(calmo): Se una stanza ha sonno, dorme?
altro(sorride): Le stanze non dormono, topo.
bice(calmo): Allora stanno sveglie sempre.
> Che cosa farebbe, una stanza sveglia? {fid+4 +stanza}
  bice(pensa): Aspetta. Che cosa deve fare, una stanza?
> Basta stanze, per stasera. {fid-4 detto:basta}
  Bice conta i piselli nel piatto. Quando arriva a venti ricomincia.
---
=> sera.scelta

## g5.notte
@genitori luce:notte chi:io@genitori chi:altro@genitori chi:bice@bice
[fid>=58] Prima di spegnere trovi il foglio di oggi sotto la porta.
=> foglio.solo [fid>=58]
suono:fruscio
[interfono] La conchiglia bianca sta sul tuo comodino, con la lucetta verde. Verso l’una la lucetta diventa arancione: c’è qualcuno che parla.
[!interfono] Verso l’una ti svegli con la certezza che qualcuno, di là, stia parlando.
> Ascoltare. {sonno+6}
  @bice chi:io@genitori
  *ascolta voce
  [udito] dila: %F1
  [udito] È la tua voce. Non una che le assomiglia: la tua, con la stanchezza che avevi quando l’hai detto. Ma tu sei qui, e hai la bocca chiusa.
  [udito] Una pausa. Poi, come chi prova una frase per vedere se gli sta:
  [udito] dila: %F2
  [udito] bice(chiusi): Non si dice così. Si dice più piano.
  [udito] dila(piano): %F2 {app:r4 +r4}
  [!udito] Parole, sì. Ma l’orecchio perde il punto e resta solo il fruscio. Ti sembra di riconoscere chi parla. Preferisci non dire chi.
> Spegnere tutto e abbracciare il cuscino. {fid-1}
  Nel buio la casa finisce la frase senza di te.
> {Svegliare Davide e farlo sentire anche a lui.|Svegliare Marta e farlo sentire anche a lei.} {cop+1 crede+10 +sentito}
  altro(paura): È la tua voce.
  io: Sì.
  altro(paura): Tu sei qui.
  dila: %F1
  Vi tenete la mano come sugli aerei. {app:r4 +r4}
---
*notte

## g6.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Giovedì. Bice ha disegnato sul vetro appannato una porta con la maniglia.
[sentito] altro(calmo): Non ho dormito. Ho pensato a tutte le frasi che ho detto da sabato.
[!sentito] altro(calmo): Hai una faccia. Hai sentito ancora qualcosa?
> Sì. La mia voce, dal muro. {crede+3 cop-1} [r4 & !sentito]
  altro(pensa): La tua voce.
  Lo dice piano, senza sorridere. È la prima volta che non trova la battuta.
> Che cosa hai detto, da sabato? {cop+3} [sentito]
  altro(triste): Quasi sempre «dopo».
> Ho dormito male. {cop+1}
  altro(calmo): Dormi stasera. Alla casa ci penso io.
  bice(calmo): La casa ci pensa da sola.
---
[bice<405] altro(calmo): Quando esce da scuola le togliamo l’armadio. Non si apre più, e lei i vestiti li prende dalle fessure, come la posta.
*giorno

## togliarmadio
@bice chi:altro@bice chi:io@bice
[bice<405] Per farlo uscire bisogna smontarlo. Dove stava, la carta con le foglie ha un colore più vivo.
[bice>=405] Lo spostate per passare lo straccio, e già che ci siete lo portate su in studio: a Bice serve spazio per terra.
[manca<120] In mezzo alle foglie c’è una riga dritta, in rilievo sotto la carta. Poi un angolo. È il bordo di una finestra.
[manca<120] altro(pensa): Murata. Bene, ma allora dov’è il resto?
[manca<120] Il bordo arriva al muro in fondo e lì finisce, come se il muro ci fosse passato davanti. {app:murata +murata}
[manca>=120] Il muro in fondo è liscio. Ci appoggi la mano per spostarti, e la togli subito: è tiepido come una fronte.
Per liberare il battiscopa {Davide|Marta} si china dietro il termosifone. Tira fuori un foglio, grigio di polvere.
foglio:marina
altro(pensa): Un rettangolo con le gambe.
In un angolo, a penna, una maestra ha scritto: «Marina Corsi, 2ª B, 1971. Brava, ma chi è?» {+dis71 +marina app:dis71 crede+8 +armvia}
> Quello di Bice è uguale. {crede+4}
  Li mettete vicini. Cinquantacinque anni, la stessa mano aperta, lo stesso giallo dentro.
  altro(paura): Può averlo visto. Può averlo trovato prima lei.
  io: Era incollato alla polvere.
> I bambini disegnano tutti le stesse cose. {cop+3}
  altro(calmo): Una casa, un sole, un gatto. Questo no.
---

## b.g6
@bice chi:bice@bice chi:io@bice
bice(calmo): Stanotte forse apre.
io: Che cosa apre?
bice(imbarazzo): Ho promesso di non dirlo. Però se me lo chiedi tre volte, vale.
> Che cosa apre? Che cosa apre? Che cosa apre? {fid+6 detto:racconta}
  bice(ride): La porta! Ma piano, perché è tanto che non la usa.
  bice(calmo): Dice che si chiude da sola. Non lo fa apposta. È abituata così. {app:chiude +chiude}
> Allora te lo dico io: non si apre a nessuno. {fid-4 detto:basta}
  bice(duro): Infatti da dentro non si apre. Me l’ha detto.
  Si tappa la bocca con tutte e due le mani, troppo tardi. {+chiude app:chiude}
---

## a.g6
@genitori chi:altro@genitori chi:io@genitori
altro(rabbia): Io non ce la faccio a fare il tifo per un muro. Tu giri con il metro, Bice parla con la parete, e io cucino per quattro.
> Hai ragione. Dimmi che cosa vuoi fare. {cop+7}
  altro(triste): Voglio una settimana normale. Una. Poi misuro tutto quello che vuoi.
> Guarda i numeri. Solo quelli. {crede+8 cop-2} [trovati>=5]
  Gira le pagine del quaderno. A un certo punto smette di girarle.
  altro(paura): Queste sono la nostra camera. E io ci dormo.
> Se avevi paura, bastava dirlo. {cop-8}
  altro(duro): Lo sto dicendo.
---

## o.g6
@fuori chi:io@fuori chi:ottavio@fuori
ottavio(calmo): Fantini? Uno preciso. Diceva che le case bisogna abitarle tutte, se no la parte vuota si offende.
ottavio(sorride): Erano battute da capomastro. Però lui, in tutte le case che ha fatto, l’ultima sera ci portava la famiglia a mangiare. Una sedia per ogni stanza.
io: In tutte?
ottavio(pensa): In questa no. In questa una sedia gli avanzò. {app:sedia +sedia}

## g6.sera
@cucina luce:sera chi:bice@cucina chi:altro@cucina chi:io@cucina
A cena parlate sottovoce, e a Bice non sfugge.
bice(triste): Litigate per lui?
altro(calmo): No, topo. Litighiamo per la stanchezza.
bice(calmo): Lui dice che quando litigate la casa diventa tutta zitta, dopo.
> Noi facciamo pace. Guarda. {fid+4 cop+4}
  Ti alzi e {lo|la} baci sulla testa, sui capelli che sanno di cipolla. Bice controlla che sia vero.
> Sono cose da grandi. {fid-4 detto:grande}
  bice(duro): Le cose da grandi le sento meglio di quelle da piccoli.
---
=> sera.scelta

## g6.notte
@bice luce:notte chi:io@bice chi:bice@bice chi:altro@genitori
[fid>=58] Bice ti ha infilato il foglio in tasca durante la cena.
=> foglio.solo [fid>=58]
[manca>=70] => g6.porta
Le tre e dieci. Bice è seduta sul letto e guarda il muro in fondo.
bice(calmo): Non ci riesce. È ancora stretto.
Lungo il pavimento c’è la riga di luce. Trema, come quando qualcuno, dall’altra parte, sposta il peso da un piede all’altro.
> Stare con lei finché si spegne. {fid+5 detto:quisono sonno+6}
  Si spegne alle quattro meno un quarto. Bice sbadiglia per prima.
> Portarla via da lì. {fid-2 cop+2}
  bice(triste): Così pensa che ce l’abbiamo con lui.
---
*notte

## g6.porta
Le tre e dieci. La torcia del telefono fa un cerchio piccolo. In fondo alla stanza c’è qualcosa che di giorno non c’era.
*torcia
Una porta. Stretta, di legno verniciato, con la maniglia di ottone consumata da un lato solo: quello di qua. {+porta app:porta crede+0}
È aperta di un palmo. Oltre, un buio che sa di calce e di carta da disegno.
> Aprire del tutto e guardare, restando fuori. {sonno+6 +visto}
  Un corridoio cieco, largo quanto le tue spalle. In fondo, dei mattoni a forma di finestra.
  Sulla parete, all’altezza di una bambina, qualcuno ha appeso i disegni di Bice. Tutti dritti, alla stessa distanza l’uno dall’altro.
  Quando lasci la maniglia, la porta comincia a tornare indietro. Piano, senza cigolare. Si chiude da sola. {app:chiude +chiude}
> Entrare. {sonno+14 +entrato -visto}
  Tre passi, i gomiti contro i muri. I disegni di Bice appesi in fila. Uno non è suo: la carta è gialla, la firma dice Marina.
  Dietro di te la luce si stringe. Fai in tempo a mettere il piede fra la porta e lo stipite.
  In camera l’orologio di Bice segna le cinque meno dieci. Dentro hai guardato sei disegni, uno per uno. {app:tempo app:chiude +chiude +tempo}
> Chiuderla e metterci davanti la scrivania. {fid-3 +sbarrata}
  Si chiude senza fare resistenza. Al mattino la scrivania è al suo posto, il muro è un muro, e per terra ci sono i segni di quattro piedini.
---
*notte

## g7.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Venerdì. Pioggia. {Davide|Marta} ha in mano il telefono da un minuto e non telefona a nessuno.
=> g7.porta [porta]
altro(calmo): Io dico una cosa sola. Se domenica siamo ancora così, si decide. Tutti e tre, seduti.
bice(calmo): Tutti e quattro.
*giorno

## g7.porta
@cucina
> Stanotte c’era una porta. {crede+5}
  altro(paura): Dove?
  io: Dove Bice ha sempre detto.
  altro(calmo): Adesso non c’è.
  bice(calmo): Di giorno si vergogna.
> Non dire niente della porta. {cop-3 crede-2}
  Bice ti guarda per tutto il tempo dei cereali. Alla fine ti copre lei: parla della pioggia.
---

## marina
@cucina chi:io@cucina
marina(calmo): Cornici Corsi. Se è per il ritiro, chiudo alle sette.
io: Chiamo da via Sella 14.
Dall’altra parte un rumore di carta velina si ferma.
marina(calmo): Quanti anni ha?
io: Bice? Sette.
marina(pensa): Come me allora. Mi ascolti, perché di solito a questo punto la gente si arrabbia. Io sto bene. Sono sempre stata bene. Sono entrata per finire un disegno, lui mi ha tenuto la luce accesa, e quando sono uscita erano passati due giorni.
> Che cosa c’era, dentro? {+r5 app:r5 +marinasa}
  marina(calmo): Niente. È questo che nessuno ha mai capito. Una stanza vuota e contenta.
  marina(calmo): Non mi ha tenuta. La porta si chiude da sola, e da dentro non c’è maniglia. Finché è chiusa, lì non passa il tempo.
> Chi l’ha fatta uscire? {+r5 app:r5 +marinasa}
  marina(calmo): Mio padre, senza saperlo. Era in camera mia e ha detto a voce alta: «Marina, io sono qui». E si è appoggiato al muro.
  marina(calmo): Si apre solo da fuori. E da dentro sono passati dieci minuti: il tempo di un disegno.
---
io: E lui? Lui chi è?
marina(sorride): Mi permetta di non dirglielo al telefono. Se lo dice un altro, non ci si crede. Lo guardi. Guardi com’è fatto.
marina(calmo): Una cosa però gliela dico. Non lasci mai che qualcuno entri senza uno che tiene la porta. {app:tiene}
> Se servisse, verrebbe? {+marinaviene}
  marina(pensa): Sono cinquantacinque anni che non passo da quella strada.
  marina(calmo): Mi chiami. Vengo.
> Grazie. Le farò sapere.
  marina(calmo): No. Non lo farà, e la capisco. Buona fortuna.
---

## b.g7
@bice chi:bice@bice chi:io@bice
bice(pensa): Se vado a dormire da lui, tu ti arrabbi?
> Mi spavento, che è diverso. Ci andiamo insieme, o niente. {fid+7 detto:insieme}
  bice(calmo): Insieme non ci stiamo ancora. Ho provato con le braccia.
  bice(calmo): Però glielo dico. Che venite in tre.
> Tu dormi nel tuo letto. Punto. {fid-6 detto:basta}
  bice(duro): Anche il mio letto era in un’altra casa.
> Perché ci vuoi andare? {fid+5 detto:racconta}
  bice(calmo): Perché me l’ha chiesto. E perché lì, se dico una cosa, resta.
---

## a.g7
@studio chi:altro@studio chi:io@studio
altro(calmo): Ho chiamato mia sorella. Se vogliamo, sabato Bice può andare dalla nonna. Una notte. Per vedere se è lei o la casa.
> È un’idea. Ne parliamo domani. {cop+4 +nonnaidea}
  altro(calmo): Grazie. Non per l’idea. Per il «ne parliamo».
> Non è lei. {cop-3 crede+3}
  altro(pensa): Lo so che non è lei. È che speravo di sentirtelo dire con un po’ più di dubbio.
---

## g7.sera
@soggiorno luce:sera chi:bice@soggiorno chi:altro@soggiorno chi:io@soggiorno
Piove ancora. Bice ha steso i suoi disegni sul tappeto, dal più vecchio al più nuovo. Il rettangolo, da un foglio all’altro, si allarga.
altro(pensa): Cresce.
bice(calmo): No. Torna.
> Torna da dove? {fid+4 +torna app:torna}
  bice(calmo): Da stretto.
> È ora di mettere via, Bice. {fid-3 detto:dopo}
  bice(calmo): Li metto via. Lui no.
---
=> sera.scelta

## g7.notte
@genitori luce:notte chi:io@genitori chi:altro@genitori chi:bice@bice
[fid>=58] Il foglio di stasera è arrivato sotto la porta senza bussare.
=> foglio.solo [fid>=58]
[genitori<395] Ti svegli perché hai il muro contro la spalla. Quando siete andati a letto, fra il materasso e il muro passava una persona.
[genitori>=395] Ti svegli perché {Davide|Marta} è sedut{o|a} sul letto, al buio, e conta le mattonelle con le labbra.
suono:trascina
Nel buio qualcosa di grande si sposta, con una pazienza da animale domestico.
> Mettere la mano sul muro. {sonno+4 +mano}
  È tiepido, e si muove come si muove un fianco mentre uno respira. Un dito alla volta. Quando dici «piano», rallenta. {app:mano}
> Svegliare %A e restare a guardare insieme. {crede+12 cop+2 sonno+4 +vistomuro}
  altro(paura): Dimmi che lo vedi anche tu.
  io: Lo vedo.
  altro(paura): Allora non so se è meglio o peggio.
> Accendere la luce. {-mano}
  La lampadina fa il suo ronzio. Il muro è immobile, con l’aria di chi è stato interrotto.
---
*notte
`;
