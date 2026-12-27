// Il colpo di Ferragosto. Formato: vedi motore.js
export default `
= titolo | Il colpo di Ferragosto
= genere | La rapina
= epoca | Riviera, agosto 1963
= invito | Una banca, una notte di fuochi, quattro persone e un orecchio che sente girare le serrature.
= atto1 | Mercoledì, 14 agosto · Il piano
= atto2 | La notte dei fuochi · Il colpo
= atto3 | Mezzanotte e un quarto · L’imprevisto
= fine.perfetto | Il colpo perfetto | La Motonave Aurora era già al largo quando il direttor Malagodi aprì la valigia. Dentro c’erano novanta milioni in carta di giornale, legati con cura. Non poté denunciare nessuno: avrebbe dovuto spiegare che cosa si aspettava di trovarci. A settembre, in una via di Nizza, aprì una bottega di carillon. Il campanello della porta suonava due note, e quella che la mandava avanti le riconosceva sempre un attimo prima che entrasse qualcuno.
= fine.pulite | Le mani pulite | Il maresciallo Corsi trovò la valigia sulla canna della bicicletta, con sopra un biglietto per Tangeri e una busta scritta in verde. Impiegò undici minuti a capire e quattro a fermare la nave. I pescatori riebbero i loro risparmi fino all’ultima lira. In banca nessuno seppe spiegare perché la vecchia Bauer, da quella notte, si aprisse senza fare rumore. In bottega, il lunedì dopo, arrivarono undici carillon da riparare. Il primo era della moglie del maresciallo.
= fine.sirene | Sirene | La 1100 di Tullio passò il ponte un minuto prima del posto di blocco. Dietro, le sirene; sul sedile, un sacco pieno di giornali. Il direttore raccontò a tutti la rapina, si asciugò gli occhi e partì in vacanza. Di Dora, Brera, Gemma e Tullio la polizia non ebbe mai un nome, solo una descrizione: quattro persone che ridevano. «Novanta milioni di cruciverba» diceva Tullio, e ogni volta doveva fermare la macchina.

* bar | Retro del bar Miramare
chi: brera?!atto2 tullio?!atto2 gemma?!atto2+!spillata
esce: piazza?piano
* piazza | Piazza del Mare
chi: corsi?!atto2
esce: bar banca bottega
* banca | Banca Marittima
chi: pini?!atto2 malagodi?!atto2 gemma?spillata+!atto2
esce: piazza
* bottega | La bottega di Dora
esce: piazza
* cortile | Il cortile della banca
chi: tullio gemma?arrivato brera?arrivato malagodi?arrivato
esce: ufficio?aperta
* ufficio | L’ufficio del direttore
chi: gemma?!arrivato brera?atto3+!arrivato
esce: cortile caveau?grata
* caveau | Il caveau
chi: brera?!atto3
esce: ufficio

& milo | Dora | #f2a65a
& brera | Brera | #8fc7c0
g: Attilio Brera. Abito grigio, voce bassa, mai una macchia. Dicono che abbia svaligiato una gioielleria senza svegliare il gatto.
& tullio | Tullio | #f0c84a
g: Tullio guida come altri respirano. Ha le chiavi della macchina in mano anche quando dorme.
& gemma | Gemma | #ef7d6a
g: Gemma Fiore, attrice. In quattro anni non ha mai detto a nessuno il suo vero cognome. Nemmeno a noi.
& pini | Ragionier Pini | #b8d08a
g: Il cassiere conta le banconote con il pollice, senza guardarle. Al polso ha un anello con sei chiavi. Una è diversa: lunga, vecchia, di ferro.
& malagodi | Direttor Malagodi | #d8a0c8
g: Ottavio Malagodi, il direttore. Panciotto anche ad agosto. Sorride a tutti per lo stesso numero di secondi.
& corsi | Maresciallo Corsi | #8fb4e8
g: Il maresciallo Corsi fa la ronda in bicicletta da ventisei anni. Conosce ogni gatto di questa piazza, e ogni ladro. Quasi.

$ pianta | La busta con la pianta
i: La pianta della banca, disegnata bene: cortile, ufficio, caveau. La busta dice «Al signor Brera», in stampatello, con un inchiostro verde bottiglia.
o: La pianta mi dice dove sono le cose, non come aprirle. // Meglio non sventolare questa busta. // Un disegno non serve, qui.
$ rotto | Lo stetoscopio rotto
i: Il mio stetoscopio. La membrana è crepata: sente il mare, ma non le serrature. Ci vuole qualcosa di sottile e teso.
o: Prima devo cambiargli la membrana. // Così com’è, sente soltanto fruscii.
$ toppa | Un pezzo di camera d’aria
i: Gomma sottile, tagliata tonda. Tullio ne tiene sempre un pezzo in tasca, come altri un santino.
o: La gomma va tesa sopra qualcosa di rotondo. // Qui non c’è niente da rattoppare.
$ orecchio | Lo stetoscopio
i: Membrana nuova, tesa come un tamburo. Sento il mio orologio dal tavolo accanto.
o: Appoggio e ascolto: niente che giri, qui dentro. // Silenzio. Questo posto non ha ingranaggi.
$ cera | La cera da stampo
i: Cera rossa da stampo. Ci faccio i calchi delle chiavi dei carillon, che si perdono sempre.
o: La cera serve per prendere un’impronta. Qui non saprei di che cosa. // Se la scaldo ancora con le mani, si scioglie.
$ calco | Il calco della chiave
i: L’impronta della chiave del cortile: quattro denti e una tacca storta. Con la lima del mio banco diventa una chiave.
o: È solo il vuoto di una chiave. Devo ancora riempirlo. // Al mio banco. Non qui.
$ chiave | La chiave del cortile
i: Copiata bene. Persino la tacca storta è storta uguale.
o: Questa apre una porta sola. // Non è la sua serratura.
$ spilla | La spilla rotta di Gemma
i: Una spilla a forma di rondine. Il fermaglio è saltato via.
o: Va aggiustata prima. Con le mie pinzette, in bottega. // È una spilla, non un grimaldello.
$ rondine | La spilla riparata
i: La rondine adesso sta su da sola. Gemma non può fare la vedova senza una spilla, dice.
o: È di Gemma. La aspetta. // Sta bene su una giacca, non qui.
$ coperta | La coperta di Tullio
i: Una coperta a quadri, pesante, che sa di benzina e di gite al lago.
o: Fa troppo caldo per una coperta. // Copre bene e smorza i rumori. Ma non di questa cosa.
$ chiavetta | Una chiavetta d’ottone
i: Era appesa al pendolo dell’orologio. Una chiavetta corta, da cancello.
o: Troppo piccola per questo. // Non gira.
$ sacco | Il sacco di giornali
i: Novanta mazzette. La prima banconota è vera, le altre sono «Il Corriere del Golfo» di lunedì, ritagliato con pazienza.
o: Carta di giornale. Pesa come i soldi, ma non li imita da vicino. // Non qui.
$ biglietto | Il biglietto della nave
i: Motonave Aurora, Tangeri. Una persona, sola andata. Parte questa notte all’una e dieci.
o: Questo biglietto vale più come prova che come viaggio. // Qui non serve a niente. A qualcuno sì.
$ forcina | La forcina di Gemma
i: Una forcina di ferro. Gemma dice che ha aperto più porte di un maggiordomo.
o: La serratura non è fatta per una forcina. // Non c’è niente da sbloccare.
$ valigia | La valigia del direttore
i: Novanta milioni, in mazzette vere. Li ho contati due volte, perché la prima non ci credevo.
o: Pesa. E non è il posto dove aprirla. // La tengo stretta.

% banca90 | Nel caveau ci sono novanta milioni: gli stipendi del porto e i risparmi dei pescatori.
% targa | La cassaforte è una Bauer & Figli del 1921, a tre ruote.
% modello | Bauer del 1921: primo numero verso destra, secondo verso sinistra, terzo verso destra. Il suono può mentire; l’ago no.
% dito_verde | In banca il direttore scrive i cartelli con un inchiostro verde. Li fa arrivare apposta lui.
% ferragosto | Il direttore vuole che i carillon della moglie si riportino «dopo Ferragosto, con tutta calma».
% fuochi | I fuochi cominciano alle 23.30 e durano un’ora. Solo con i fuochi si può fare rumore.
% ronda | Corsi passa davanti al cortile alle 22.40, poi ogni cinquanta minuti.
% tram | Il tram passa sotto il muro alle 22.40, 23.10 e 23.40. Il manovratore vede dentro il cortile.
% forno | Il fornaio apre la finestra sul cortile a mezzanotte e mezza.
% ora | Si entra alle 23.50. Mezz’ora esatta, prima che torni Corsi.
% vuota | La cassaforte era piena di giornali. Qualcuno l’aveva già svuotata, con comodo.
% inchiostro | La busta di Brera e i cartelli del direttore: stesso inchiostro verde.
% ritagli | Nel cestino del direttore c’è «Il Corriere del Golfo» di lunedì, tagliato a misura di banconota.
% partenza | Malagodi ha un biglietto di sola andata per Tangeri. Stanotte.

? stetoscopio | rotto | orecchio | Come si aggiusta lo stetoscopio? | La membrana è crepata: serve un materiale sottile che si possa tendere. | Chi ripara gomme ne ha sempre un pezzo con sé. | Chiedi la gomma a Tullio, nel retro del bar, poi unisci i due oggetti.
? cassa | piano | modello | Com’è fatta la cassaforte? | In banca c’è un’immagine della cassaforte appesa al muro. | Letto il nome della fabbrica, in bottega c’è il catalogo giusto. | Guarda la fotografia in banca, poi usa i cataloghi in bottega.
? entrata | piano | chiave | Come si apre la porta del cortile? | La chiave ce l’ha Pini, e non la lascia mai. Ma ogni tanto posa le mani. | Gemma può distrarlo, se le aggiusti la spilla. Per copiare una chiave basta un’impronta. | Spilla e pinzette in bottega, poi a Gemma. In banca usa la cera sull’anello di chiavi, e il calco sul banco in bottega.
? orario | piano | ora | A che ora si entra? | Servono quattro orari: i fuochi, la ronda, il tram e il forno. Sono tutti in piazza. | Il manifesto, la palina del tram, il cartello del forno. La ronda la conosce solo chi la fa. | Letti i tre cartelli e fatto parlare Corsi, torna da Brera e scegli mezz’ora libera, dentro i fuochi.
? campana | atto2 | muta | Che cosa si fa con la campana d’allarme? | Se suona, deve suonare piano. | Una stoffa pesante la fa tacere. Tullio viaggia attrezzato. | Chiedi la coperta a Tullio e mettila sulla campana.
? cancello | aperta | grata | Dove tiene la chiave della grata, il direttore? | In un posto che si guarda ogni giorno senza vederlo. | Nell’ufficio c’è un orologio fermo. Un orologio si ferma se qualcosa pesa dove non deve. | Usa la pendola dell’ufficio, poi la chiavetta sulla grata.
? amico | vuota | capita | Chi ha svuotato la cassaforte? | Chi aveva tempo, chiavi e giornali. Guarda bene l’ufficio. | Confronta la busta di Brera con quello che c’è sulla scrivania. Poi il cestino e il cassetto. | Usa la busta sul calamaio, guarda nel cestino, apri il cassetto. Poi parlane con Brera.
? soldi | capita | valigia | Dove sono i soldi veri? | Chi parte stanotte ha già fatto i bagagli. | L’automobile del direttore è parcheggiata nel cortile. | Chiedi una forcina a Gemma e usala sul baule dell’automobile.

@ bar.biliardo | Il tavolo da biliardo
g: Il panno è consumato in un angolo solo: quello dove Brera appoggia i gomiti quando pensa.
u: Tiro una palla a caso. Va in buca. Tullio applaude, Brera no.
@ bar.lavagna | La lavagna del bar
g: Sotto «Granita 80 lire» Brera ha scritto quattro parole: PORTA. ORARIO. GRATA. CASSA. Sembra una lista della spesa.
u: Non cancello niente. Se la leggesse il barista, penserebbe a un trasloco.
@ bar.radio | La radio | Accendi
g: Una radio a valvole. Prende bene solo le canzoni tristi.
u: Una canzone, poi il bollettino del mare: calmo. Almeno lui.
@ bar.finestra | La finestrella
g: Dà sulla piazza. Si vede la banca, bianca come una torta. I pescatori fanno la fila per versare la settimana.
u: La socchiudo. Il fumo esce, il caldo entra. Un cattivo affare.

@ piazza.manifesto | Il manifesto della festa | Leggi
g: Un manifesto con i razzi disegnati. L’orario è scritto in piccolo, come sempre.
u: «Ferragosto sul mare. Grande spettacolo pirotecnico, dalle ore 23.30 alle 0.30.» Un’ora di rumore, gentilmente offerta dal Comune.
[!fuochi]
@ piazza.palina | La palina del tram | Leggi
g: Linea unica: Porto, Piazza, Stazione. Passa proprio sotto il muro del cortile.
u: «Corse serali: 22.40, 23.10, 23.40. Ultima corsa.» Il manovratore sta in alto, e vede sopra il muro.
[!tram]
@ piazza.forno | La vetrina del forno | Leggi
g: Focaccia, grissini, e una finestra sul retro che dà sul cortile della banca.
u: «Stanotte pane caldo dalle ore 0.30.» Allora a mezzanotte e mezza quella finestra si apre, e con lei gli occhi del fornaio.
[!forno]
@ piazza.fontana | La fontana
g: Un tritone di bronzo che sputa acqua da un secolo e non ha ancora finito.
u: Mi bagno i polsi. Mani fresche, mani ferme.

@ banca.foto | La fotografia incorniciata
g: L’inaugurazione, nel 1921. Tre signori con i baffi davanti alla cassaforte nuova. Sullo sportello c’è una targa: «Bauer & Figli». Tre ruote.
[!targa]
u: La raddrizzo di un dito. La targa si legge meglio: «Bauer & Figli, 1921».
[!targa]
@ banca.cartello | Il cartello allo sportello
g: «La Direzione ringrazia la gentile clientela.» Una bella calligrafia, in un inchiostro verde bottiglia che non ho mai visto in cartoleria.
[!dito_verde]
u: L’inchiostro non viene via col dito. Roba buona.
[!dito_verde]
@ banca.grata | La porta del caveau
g: In fondo, dietro la porta a vetri, comincia la scala del caveau. Di giorno ci arriva solo il direttore.
u: Pini tossisce. È una tosse molto educata, e vuol dire no.
@ banca.anello | L’anello di chiavi | Prendi ? spillata
g: Pini l’ha posato sul banco per baciare la mano a Gemma. Sei chiavi. Quella lunga è del cortile.
u: Se le prendo, se ne accorge. Se prendo soltanto la forma, no. Ci vuole qualcosa di morbido.

@ bottega.banco | Il banco da lavoro | Lavora
g: Lime, pinzette, molle, tre lenti. Qui dentro il disordine sono solo io.
u: Potrei lavorarci fino a sera. Ma adesso mi serve un oggetto preciso da mettere nella morsa.
@ bottega.cataloghi | I cataloghi | Cerca
g: Cataloghi di serrature, dal 1880 in poi. Mio padre li leggeva la sera, come altri i romanzi.
u: Bauer, Fichet, Mosler, Parma… Senza il nome della fabbrica è inutile cominciare.
@ bottega.cera | Il barattolo della cera | Prendi
g: Cera rossa da stampo, ancora morbida. Ad agosto non serve nemmeno scaldarla.
u: Ne stacco un pezzo grande come una noce.
[+cera]
@ bottega.carillon | I carillon
g: Dodici carillon in attesa. Suonano tutti canzoni diverse, e io li sento anche quando sono chiusi.
u: Apro quello della signora Malagodi. Valzer in la, una nota stonata. L’ha fatto cadere qualcuno arrabbiato.
@ bottega.gancio | Il gancio dello stetoscopio | Prendi ? !preso_orecchio
g: Il mio stetoscopio è appeso al solito posto. Da qui vedo già che la membrana è crepata.
u: Lo prendo lo stesso. Un orecchio rotto si può riparare.
[!preso_orecchio] [+rotto]

@ cortile.campana | La campana d’allarme
g: Una campana di bronzo, avvitata sopra la porta. Un filo la lega alla serratura. Vecchia, ma in ottima voce.
u: La tocco con un’unghia. Fa «din» così piano che tutti e quattro smettiamo di respirare.
@ cortile.porta | La porta sul cortile | Apri ? !aperta
g: Quercia, ferro, una toppa antica. Di quelle che si offendono, se si usa la chiave sbagliata.
u: Chiusa, com’è giusto.
@ cortile.auto | L’automobile del direttore
g: Una Flaminia color crema. Il direttore l’ha lasciata qui per andare a vedere i fuochi dal palco delle autorità. Il muso è già verso il cancello.
u: Le portiere sono chiuse. Tullio la guarda come si guarda un dolce in vetrina.
@ cortile.forno | La finestra del forno
g: Buia, per ora. A mezzanotte e mezza diventa un paio d’occhi.
u: Troppo in alto. E poi non voglio svegliare il pane.

@ ufficio.scrivania | La scrivania | Apri
g: Tutto parallelo: penna, tagliacarte, fotografia della moglie. La fotografia è voltata verso il muro.
u: Il cassetto è chiuso. Non mi serve un cassetto: mi serve una grata.
@ ufficio.calamaio | Il calamaio
g: Inchiostro verde bottiglia, in un calamaio di cristallo. Sull’etichetta: «Preparato apposta per il Dott. O. Malagodi».
[!dito_verde]
u: Lo chiudo bene. Un inchiostro così si riconosce ovunque.
@ ufficio.cestino | Il cestino | Fruga
g: Pieno fino all’orlo di carta di giornale. Strano, per uno che il giornale lo legge in ufficio e poi lo stira.
u: Carta straccia. In questo momento cerco altro.
@ ufficio.pendola | La pendola | Apri
g: Una pendola alta come me. Segna le quattro meno dieci. Il pendolo pende storto, come se portasse un peso.
u: Apro lo sportello. Dietro il pendolo, legata con un filo, c’è una chiavetta. Ecco perché si era fermata.
[+chiavetta] [!presa_chiavetta]
@ ufficio.grata | La grata del caveau | Apri ? !grata
g: Sbarre grosse un pollice e una serratura piccola, da cancello.
u: Chiusa. La serratura è semplice, ma le sbarre no.

@ caveau.cassaforte | La cassaforte Bauer | Ascolta
g: Eccola. Verde scuro, tre ruote, una manopola che ha visto una guerra e sei direttori. È bella, e lo sa.
u: A mani nude non sento niente. Mi serve l’orecchio buono.
@ caveau.cassette | Le cassette di sicurezza
g: Centoventi cassette numerate. I segreti piccoli di una città piccola. Quelli non li tocchiamo.
u: No. Siamo ladri, non pettegoli.
@ caveau.lampada | La lampada
g: Una lampadina nuda. Ronza in si bemolle.
u: La lascio accesa. Lavoro a orecchio, ma gli altri inciampano.

~ brera
pianta: Tienila tu. Io la so a memoria. / Anche la busta? / Anche la busta. Mai lasciare carta in un bar.
rotto: Dora, se non senti le ruote, noi facciamo solo una gita. / Trovo di che ripararlo.
orecchio: Bene. Adesso siamo in cinque: noi quattro e lui.
chiave(sorride): Una bella mano. Non la vende nessuno, una mano così.
calco: Manca il ferro. Falla diventare una chiave.
cera: Buona idea. Ora serve qualcuno che guardi da un’altra parte.
spilla|rondine: Gli spilli sono il regno di Gemma. Io porto solo la cravatta.
sacco(offeso): Portalo via dai miei occhi. O meglio, no: portalo con noi.
biglietto|forcina|valigia: Non sventolarla. Decidiamo, prima.
resto: Ogni cosa a suo tempo. // Dora, il piano. Pensa al piano. // Se non è sulla lavagna, non ci serve.
~ tullio
rotto: Gli manca la pelle. Come a un tamburo. / Hai qualcosa di sottile? / Se me lo chiedi bene.
pianta: Io le strade le guardo dal vero. La carta non ha i semafori.
chiave: Bella. Ma quella della mia macchina è più bella.
coperta: Tienila. Basta che torni a casa senza buchi.
sacco(ride): Novanta milioni di cruciverba! / Tullio. / Scusa. Dopo rido, adesso guido.
biglietto: Tangeri. Ci si arriva anche in macchina, sai, con un po’ di fantasia.
valigia(sorpreso): Dora. Quella non pesa come un picnic.
forcina: Sulle automobili altrui guardo e non tocco. Tocca tu.
resto: Se non ha quattro ruote, non chiedere a me. // Lo metto nel baule? No? Allora no. // Io aspetto col motore acceso. È il mio talento.
~ gemma
spilla: È lei. Un fermaglio, e la vedova Castelli torna a vivere.
cera: Per la ceretta sei in ritardo, per lo stampo sei in orario.
chiave(sorride): Io gli ho sorriso, tu hai lavorato. Come sempre.
pianta: La recito a memoria, se vuoi. Ma manca la parte comica.
sacco(offeso): Ho fatto la vedova per un sacco di giornali?
biglietto: Sola andata. E la moglie? / Per lei, i carillon.
coperta: Quadri. No, tesoro. Neanche di notte.
valigia(sorpreso): È quella vera. Le valigie finte le riconosco: ne ho avute tante.
resto: Con quale faccia lo prendo? Ne ho nove. // Non si addice a una vedova. // Tienilo tu, io ho già la borsetta piena.
~ pini
pianta(sospetto): Che cos’è? / Una ricetta. / Molto geometrica.
cera: È per i carillon, signorina Lanza? Che mestiere delicato.
orecchio|rotto: Non sta bene, signorina? / Io sì. È lui che ha la tosse.
rondine|spilla: Graziosa. Mia madre ne aveva una così, ma era un’oca.
calco: Che cosa tiene lì? / Un biscotto. / Rosso. Che fantasia, oggi, i pasticceri.
chiave: Le chiavi, signorina, sono una responsabilità.
resto: Allo sportello solo denaro, assegni e libretti. // Non saprei in quale modulo metterlo. // Mi dispiace, non è di mia competenza. Quasi niente lo è.
~ malagodi
pianta(sospetto): Che busta… elegante. Dove l’ha presa? / Me l’ha data un amico. / Si scelga amici meno eleganti. (La rimetto via.)
rondine|spilla: Molto grazioso. Buongiorno, signorina.
chiave|calco|cera: Attrezzi del mestiere? Che bellezza, il lavoro manuale. Visto da lontano.
orecchio|rotto: Mia moglie ha un medico per queste cose.
sacco|biglietto|valigia|forcina: Quella è roba mia, signorina.
resto: Si rivolga al ragioniere, cara. // Ho una riunione. Ne ho sempre una. // Dopo Ferragosto, signorina. Dopo Ferragosto.
~ corsi
cera: Per i carillon? Il mio fa «Santa Lucia», ma si ferma a «Lucia».
rotto|orecchio: Fa il dottore, adesso? / Per scatole piccole.
chiave|calco|pianta: Che cos’ha lì? / Lavoro. / Allora non la trattengo.
spilla|rondine: Bella rondine. Mia moglie direbbe: costosa.
resto: Se l’ha trovato, c’è l’ufficio oggetti smarriti. Lunedì. // Io mi occupo di ladri, signorina. Purtroppo sono pochi. // Lo metta via, che con questo caldo si scioglie tutto.

## inizio
_: Il retro del bar Miramare. Fuori, trentatré gradi e la fila degli ombrelloni. Dentro, quattro persone intorno a un biliardo.
brera: Banca Marittima. Domani notte, durante i fuochi. Novanta milioni.
tullio(sorpreso): Novanta… milioni? Quelli con gli zeri?
gemma(furbo): No, Tullio. Quelli con le pinne.
[!banca90]
brera: Un amico mi ha mandato la pianta. Cortile, ufficio, caveau. Manca solo chi sappia parlare con la cassaforte.
_: Tutti guardano me.
milo: Mi chiamo Dora Lanza. Riparo carillon. Il resto è una faccenda di orecchio.
milo(dubbio): «Un amico»? Quale amico?
brera(pensoso): Uno che non si firma. Ma la pianta è giusta: l’ho controllata passo per passo.
brera: Quattro cose, Dora. La porta del cortile, l’orario, la grata, la cassaforte. Io penso, voi fate.
[+pianta] [!piano]
milo: E io sento. D’accordo.

## brera.ciao
brera: Dimmi, Dora.
--
brera: A che punto siamo?
## brera.ciao@2 ? atto2+!atto3
brera: Piano con la voce. Ci sono cinquanta scalini e un’eco.
## brera.ciao@3 ? atto3
brera(pensoso): Non mi è mai capitato. Trent’anni di mestiere, e mi pagano in cruciverba.
## brera.amico ? !atto2
> Chi è questo amico che regala piante?
brera: Una busta sotto la porta, tre settimane fa. Niente firma. Chi scrive in stampatello non vuole farsi conoscere.
milo(dubbio): E che cosa vuole in cambio?
brera: Niente. È questo che non mi piace. Ma novanta milioni mi piacciono abbastanza da non pensarci.
## brera.cassa ? !modello
> Che cassaforte è?
brera: Vecchia e tedesca. Di più la pianta non dice. In banca c’è una fotografia dell’inaugurazione: guardala bene.
## brera.modelloc ? modello+!atto2
> È una Bauer del ’21. Destra, sinistra, destra.
brera(sorride): La conosci?
Di fama. Fa finta di scattare anche quando non scatta. Bisogna guardarle l’ago, non solo ascoltarla.
brera: Un’altra che recita. Andrà d’accordo con Gemma.
## brera.porta ? !chiave
> Come entriamo nel cortile?
brera: Con la chiave di Pini. Ce l’ha addosso anche al mare. Ma io non voglio la chiave: voglio la sua gemella.
## brera.orario ? !ora+!atto2 # resta
> A che ora si entra?
brera: Mezz’ora ci basta. Dev’essere durante i fuochi, senza ronda, senza tram e senza fornaio alla finestra. Portami gli orari, e apriamo la tabella.
## brera.tabella ? fuochi+ronda+tram+forno+!ora # resta
> Ho gli orari. Facciamo la tabella.
brera: Carta, matita e silenzio. Se sbagliamo di dieci minuti, sbagliamo di dieci anni.
[prova:turni]
## brera.andiamo ? ora+chiave+orecchio+modello+!atto2
> Abbiamo tutto. Quando vuoi.
brera: Chiave, orario, orecchio, cassaforte. La lavagna è vuota.
tullio: La macchina è lucida. Se ci arrestano, almeno facciamo bella figura.
gemma(ride): In scena, signori.
[pausa] [atto:2] [vai:cortile]
## brera.manca ? piano+!atto2+!b:brera.andiamo # resta
> Che cosa manca ancora?
brera: Guarda la lavagna. Porta, orario, cassa. E il tuo orecchio, che deve funzionare. La grata la risolviamo da dentro.
## brera.capito ? inchiostro+ritagli+partenza+!capita
> Il tuo amico è il direttore.
brera(sorpreso): Malagodi?
La busta è scritta con il suo inchiostro. I ritagli sono nel suo cestino. E stanotte parte per Tangeri. Da solo.
gemma(offeso): Svuota la banca, poi invita dei ladri veri a farsi trovare dentro. E piange davanti ai giornali.
brera(offeso): Mi ha scritturato. Me, Attilio Brera, come comparsa.
Chi parte stanotte ha già fatto i bagagli. E l’automobile è qui sotto, con il muso verso il cancello.
brera(furbo): Dora. Credo che ci sia ancora un lavoro da fare.
[!capita]
## brera.fuga ? atto3+!capita # resta
> Lasciamo tutto e scappiamo. Subito.
brera: Con un sacco di giornali? Se qualcosa non torna, io vorrei sapere che cosa. In quest’ufficio c’è di sicuro una risposta. Ma decidi tu: l’orecchio è tuo.
[menu:fuga]
## fuga.resto # fine
> Hai ragione. Guardiamo meglio qui dentro.
brera: Tre minuti. Poi si va comunque.
[!cerca]
## fuga.via # fine
> No. Via, adesso.
brera(triste): Allora via. Ma mi resterà la curiosità, e a me la curiosità fa venire il mal di stomaco.
[fine:sirene]

## tullio.ciao
tullio(sorride): Dora! Se serve una curva stretta, sono qui.
--
tullio: Dimmi. Ho il pieno.
## tullio.ciao@2 ? atto2
tullio: Motore caldo, fari spenti. Io non esisto.
--
tullio: Sono ancora qui e non esisto ancora.
## tullio.gomma ? rotto
> Hai qualcosa di sottile e teso? Come la pelle di un tamburo.
tullio(pensoso): Camera d’aria. Della Vespa di mio cugino, che riposi in pace.
milo(triste): Tuo cugino?
tullio: La Vespa.
[+toppa]
## tullio.auto ? !atto2
> Con che cosa scappiamo?
tullio(orgoglioso): Una 1100 del ’56. Fuori sembra un’impiegata delle poste. Dentro, ho cambiato tutto.
milo: Tutto?
tullio: Il posacenere è originale.
## tullio.fuga ? !atto2
> E se arriva il maresciallo?
tullio: In bicicletta? Dora, io sono stato seminato una volta sola. Da un gelataio in discesa.
## tullio.coperta ? atto2+!muta+!coperta # resta
> Mi serve qualcosa per far tacere una campana.
tullio: La coperta da picnic. Lana doppia. Ci ho fatto tacere una suocera, una volta.
milo(dubbio): Tullio.
tullio: Russava, in treno.
[+coperta]
## tullio.flaminia ? atto2+!atto3
> Che ci fa qui quella Flaminia?
tullio: È del direttore. Va ai fuochi a piedi, cento metri, e lascia qui l’automobile col serbatoio pieno. L’ho sentito dalla molla: è bassa dietro. C’è peso, nel baule.
milo(pensoso): Peso?
tullio: Libri, sassi, una zia. Chi lo sa.
## tullio.baule ? capita+!valigia # resta
> Sai aprire il baule della Flaminia?
tullio(offeso): Con il piede di porco, certo. Ma guardala! Non si può. Ci vuole una cosa sottile e una mano leggera. La tua.

## gemma.ciao
gemma(sorride): Tesoro. Di’ pure.
--
gemma: Sono tutta orecchi. Ma tu di più.
## gemma.ciao@2 ? spillata+!atto2 # solo
gemma(triste): Il mio povero Alfonso… lui sì che capiva i libretti di risparmio.
_: Mi strizza un occhio da sotto il velo.
--
gemma(triste): Alfonso, vede, diceva sempre: «Mai fidarsi di chi conta senza guardare».
## gemma.ciao@3 ? atto2
gemma: Sottovoce, tesoro. È la mia battuta migliore.
## gemma.pini ? !atto2
> Puoi distrarre il ragionier Pini?
gemma(furbo): Un cassiere? Per un cassiere ci vuole una vedova. Ricca, confusa, con un libretto intestato al marito. La vedova Castelli.
milo: Hai il costume?
gemma: Ho tutto. Tranne la spilla: si è rotta a Viareggio, sotto un commendatore. Senza spilla non sono una vedova, sono una in nero.
[+spilla]
## gemma.mestiere ? !atto2
> Perché non sei rimasta in teatro?
gemma: Perché in teatro muoio alle undici tutte le sere, e mi pagano a fine mese. Quando mi pagano.
## gemma.voce ? atto2+!atto3
> Tutto tranquillo, qui?
gemma: Il tappeto è persiano, i quadri sono brutti, la fotografia della moglie guarda il muro. Uno che gira la moglie verso il muro ha qualcosa da farsi perdonare.
## gemma.forcina ? capita+!valigia+!forcina # resta
> Mi presti una forcina?
gemma: L’ultima. Se la perdi, mi cade l’acconciatura e con lei la carriera.
[+forcina]
## gemma.pensa ? atto3+!capita
> Che cosa ne pensi?
gemma(pensoso): Che non torna. In teatro, quando un attore si fa male da solo, è perché vuole che guardino lui. Cerca bene, Dora: qui dentro qualcuno ha provato la parte.

## pini.ciao
pini: Banca Marittima, buongiorno. Versamento o prelievo?
Prelievo, vorrei dire.
milo: Sono solo venuta a guardare.
pini: Guardare è gratuito. Fino a mezzogiorno.
--
pini: Signorina Lanza. Ancora a guardare?
## pini.ciao@2 ? spillata # solo
pini(imbarazzato): Un momento, signorina. La signora Castelli ha bisogno di tutta la mia assistenza. Tutta.
## pini.chiavi
> Quante chiavi, ragioniere.
pini(orgoglioso): Sei. Quella lunga è del cortile, dell’Ottocento. Non esce mai dal mio polso. Ci dormo.
milo: Comodo?
pini: Per niente. Ma la responsabilità non è comoda.
## pini.grata
> E la grata del caveau?
pini: Quella chiave la tiene il direttore. Non so dove, e non chiedo. Dice sempre che è «nel posto più puntuale della banca». Uno spiritoso.
[!puntuale]
## pini.festa
> Va a vedere i fuochi, domani?
pini: Fino a mezzanotte e mezza. Poi mi viene sonno per regolamento.

## malagodi.ciao
malagodi(sorride): Signorina Lanza! La nostra maga dei carillon. Come sta quello di mia moglie?
--
malagodi: Signorina. Sono atteso.
## malagodi.ciao@2 ? arrivato # solo
malagodi(paura): Lei… la signorina dei carillon?
## malagodi.carillon
> È pronto. Lo porto domani?
malagodi: No, no. Dopo Ferragosto, con tutta calma. Anzi, a settembre. Non c’è nessuna fretta.
milo(dubbio): Sua moglie ci teneva tanto.
malagodi: Mia moglie tiene a tutto. È il suo difetto.
[!ferragosto]
## malagodi.sicuro
> È sicura, questa banca?
malagodi(ride): Una fortezza! Una Bauer del ’21, un allarme, un maresciallo. Ci vorrebbe un genio, per rubare qui.
malagodi(furbo): O qualcuno che si creda tale.
## malagodi.fuochi
> Lei dove li guarda, i fuochi?
malagodi: Dal palco delle autorità, in prima fila, sotto gli occhi di tutti. È importante, farsi vedere.

## corsi.ciao
corsi: Buongiorno, signorina Lanza. Caldo, eh?
--
corsi(sorride): Sempre in giro, lei. Come me.
## corsi.ronda
> Lavora anche domani notte, maresciallo?
corsi: Sempre. Alle dieci e quaranta parto da qui, davanti al cortile della banca. Un giro è cinquanta minuti precisi, poi ricomincio.
milo: Precisi?
corsi(orgoglioso): Ci regolano gli orologi, i pescatori. Una volta ho tardato di due minuti: è venuto il parroco a casa.
[!ronda]
## corsi.ladri
> Ce ne sono, di ladri, qui?
corsi: Uno. Rubava le galline di sua sorella. Ma dicono che in Riviera ci sia Brera.
milo(sorpreso): Chi?
corsi: Attilio Brera. Un signore, pare. Se lo prendo, gli chiedo come fa a non sudare.
## corsi.direttore
> Che tipo è, il direttore Malagodi?
corsi(pensoso): Gentile. Ieri mi ha chiesto tre volte se domani notte sono di servizio. Tre volte. «È importante sentirsi protetti», dice.

## con.toppa.bottega.banco
Prima mi serve lo stetoscopio, poi la gomma ci sta sopra.
## unisci.rotto.toppa
Tolgo la membrana vecchia, tendo la gomma, giro la ghiera. Appoggio l’orecchio al mio orologio. Toc. Toc. Toc. Un cavallo al galoppo.
[-rotto] [-toppa] [+orecchio]
## usa.bottega.cataloghi@2 ? targa
«Bauer & Figli, serie 1921, tre ruote. Primo numero girando a destra, secondo a sinistra, terzo a destra.» E una nota di mio padre, a matita: «Finge. Il suono ha falsi scatti. Guardare l’ago.»
[!modello]
Grazie, papà.
## con.spilla.bottega.banco
Una goccia di stagno, due giri di pinzetta. La rondine riapre le ali.
[-spilla] [+rondine]
## con.rondine.gemma
gemma(felice): Guardala! Vola.
milo: Quando cominci?
gemma(triste): Povero Alfonso. Dieci anni di matrimonio, e mi lascia un libretto e tanti, tanti dubbi. Come sono?
milo: Mi viene da piangere.
gemma(sorride): Allora vado in banca. Tieni pronta la tua cera, e guarda le mani del ragioniere. Gli uomini posano sempre le chiavi, quando baciano una mano.
[-rondine] [!spillata]
## con.cera.banca.anello
pini(imbarazzato): Signora Castelli, se permette… il libretto del compianto…
_: Appoggio la chiave lunga sulla cera. Conto fino a tre. La stacco.
[suono:tic] [-cera] [+calco] [!preso_calco]
milo: Buona giornata, ragioniere.
pini: Eh? Ah. Sì. Certo. Buona… tutto.
## con.calco.bottega.banco
Colo il metallo, lo lascio raffreddare, limo. Un’ora di lavoro, e la tacca storta viene perfetta.
[suono:ferro] [-calco] [+chiave]
## con.cera.pini
Finché le chiavi stanno al suo polso, non se ne parla.
## usa.bottega.cera@2 ? cera|calco|chiave|preso_calco
Ne ho già preso abbastanza.
## usa.ufficio.pendola@2 ? presa_chiavetta
Il pendolo oscilla di nuovo. Ha solo dieci ore di ritardo.
## passa.bar.piazza@2 ? !piano
Prima sentiamo Brera.

## prova.turni.si
brera(sorride): Ventitré e cinquanta. Il tram è passato, Corsi è dall’altra parte della città, il fornaio dorme ancora.
milo: Mezz’ora.
brera: Mezz’ora è un secolo. Basta non sprecarla.
[!ora]
## prova.turni.no
brera(offeso): No. Così ci vedono. Rifacciamo i conti con calma: i fuochi coprono il rumore, ma ronda, tram e forno hanno occhi.
## prova.turni.oltre
brera(pensoso): Dammi la matita. Dunque… ventitré e cinquanta. Tra l’ultimo tram e il ritorno di Corsi. Ecco fatto.
[!ora]

## entra.cortile ? atto2
_: Alle ventitré e cinquanta il cielo scoppia. Rosso, poi verde, poi oro. Dal porto sale un «ooh» lungo come un treno.
tullio: Puntuali. Il Comune fa bene almeno questo.
brera: Io e Gemma dietro di te. Prima la campana, poi la porta.
## entra.ufficio ? !atto3
gemma: Nessuno. Solo cattivo gusto.
brera: Il caveau è lì sotto. Ma c’è una grata, e la chiave la tiene il direttore.
milo(pensoso): Qui dentro?
brera: Un uomo così non porta chiavi in tasca. Gli rovinano la linea.
## entra.caveau ? !atto3
_: Cinquanta scalini. L’aria sa di ferro e di carta. Sopra le nostre teste, i fuochi sono solo un tamburo lontano.
brera(sorride): Eccola. Ti lascio sola con lei.
## con.chiave.cortile.porta
brera(paura): Ferma! La campana. È collegata alla serratura.
## con.chiave.cortile.porta@2 ? muta
La chiave entra, esita, poi ci pensa la tacca storta. Sopra di noi la campana si agita sotto la coperta e fa «puf».
brera: La più bella parola che abbia sentito stanotte.
[suono:porta] [-chiave] [!aperta]
## con.coperta.cortile.campana
Tre giri di lana e un nodo da marinaio. Provo con le nocche: «puf».
[-coperta] [!muta]
## con.chiavetta.ufficio.grata
Gira. Un quarto di giro, e la grata scorre senza un cigolio. Il direttore la tiene ben oliata.
milo(dubbio): Oliata di fresco. Per una grata che non si apre quasi mai.
[suono:ferro] [-chiavetta] [!grata]
## con.orecchio.caveau.cassaforte ? !vuota
Appoggio la membrana. Dietro l’acciaio, tre ruote aspettano da quarant’anni che qualcuno le ascolti.
[prova:cassaforte]
## usa.caveau.cassaforte@2 ? orecchio+!vuota
Appoggio la membrana. Dietro l’acciaio, tre ruote aspettano che qualcuno le ascolti.
[prova:cassaforte]
## usa.caveau.cassaforte@3 ? vuota
È aperta, ed è vuota. Mi fa quasi pena.
## prova.cassaforte.si
_: Clac. Non un rumore: un sospiro. Lo sportello si muove da solo di un dito.
milo(orgoglioso): Buonasera, signora Bauer.
[menu:aperto]
## prova.cassaforte.no
brera(paura): Fermati. Troppi giri a vuoto, e qui ogni scatto rimbomba. Aspettiamo il prossimo botto e ricominciamo.
## prova.cassaforte.oltre
Chiudo gli occhi e lascio stare i numeri. Ascolto solo il ferro che respira. Ci metto il doppio, ma lo sportello cede.
[!lenta] [menu:aperto]
## aperto.sacco # fine
> Apri lo sportello
_: Novanta mazzette, in fila come soldatini. Brera ne prende una, la sfoglia. La prima banconota è vera. La seconda è una partita di calcio.
brera(sorpreso): «Sampdoria due, Genoa…» Che cos’è?
milo: È il giornale di lunedì.
brera: Sono tutte così. Tutte!
milo(pensoso): Qualcuno è arrivato prima di noi. E ha avuto tempo di ritagliare.
[+sacco] [!vuota] [atto:3] [vai:ufficio]
## entra.ufficio@2 ? atto3
gemma(sorpreso): Perché avete quelle facce?
brera(offeso): Novanta milioni di giornali.
gemma: Allora via di qui.
brera(pensoso): Un momento. Uno mi regala la pianta. Le guardie sono dall’altra parte. La grata è oliata. E la cassa è vuota. Chi ci voleva, qui dentro?
milo: Qualcuno che stanotte aveva bisogno di ladri veri.
## con.pianta.ufficio.calamaio
Intingo un dito e faccio una riga accanto a «Al signor Brera». È lo stesso verde. Lo stesso identico verde.
[!inchiostro]
## con.pianta.ufficio.scrivania@2 ? atto3
Metto la busta sotto la lampada. Il calamaio è a un palmo: conviene confrontare l’inchiostro con quello.
## con.pianta.banca.cartello
_: Guardo la busta, guardo il cartello. Verde l’una, verde l’altro. Sarà di moda.
[!dito_verde]
## usa.ufficio.cestino@2 ? atto3
«Il Corriere del Golfo» di lunedì. Pieno di finestre rettangolari, grandi come banconote. Novanta mazzette, tutte ritagliate su questa scrivania.
[!ritagli]
## guarda.ufficio.cestino@2 ? atto3
Giornali a pezzi. Meglio tirarli fuori e guardarli bene.
## usa.ufficio.scrivania@2 ? atto3+!partenza
Un cassetto. Dopo una Bauer, è come rubare una caramella. Dentro c’è una busta della Società di Navigazione.
[+biglietto]
milo(sorpreso): Tangeri. Una persona. Stanotte, all’una e dieci.
[!partenza]
## usa.ufficio.scrivania@3 ? partenza
Il resto sono matite. Tutte appuntite uguali.
## passa.ufficio.cortile@2 ? atto3+!capita
milo(pensoso): No. Se esco adesso, esco con un sacco di giornali. Qui c’è la risposta. Oppure lo dico a Brera, e ce ne andiamo tutti.
## con.forcina.cortile.auto
_: La serratura del baule è italiana, elegante e distratta. Cinque secondi.
[suono:tic]
milo(sorpreso): Una valigia di pelle. E dentro…
tullio(sorpreso): Quelli hanno gli zeri. Tutti.
[-forcina] [+valigia] [suono:passo]
brera: Zitti. Passi sulla ghiaia.
[!arrivato]
malagodi: Chi è là?
gemma(triste): Oh, signor direttore! Mi sono perduta. Tutti questi scoppi… il mio povero Alfonso li temeva tanto…
malagodi(imbarazzato): Signora Castelli? A quest’ora?
_: Gemma lo prende sottobraccio e lo volta verso il cielo. Abbiamo un minuto. Forse meno.
brera: Il baule è aperto, Dora. La valigia l’hai in mano tu, e anche il sacco. Che cosa facciamo?
[menu:scelta]
## scelta.scambio # fine
> I giornali a lui, i soldi a noi.
_: Le mazzette vere nel sacco. Quelle finte nella valigia, una per una, in bell’ordine. Il baule si chiude come un bacio.
malagodi: Signora, mi perdoni. Ho una nave… una nave da salutare.
_: La Flaminia esce dal cancello. Tullio si toglie il cappello, per rispetto dell’automobile.
brera(ride): Ha ritagliato novanta mazzette. Mi sembra giusto che se le legga.
[pausa] [fine:perfetto]
## scelta.pulito # fine
> Questi sono i risparmi dei pescatori. Li rende Corsi.
tullio(sorpreso): Tutti? Tutti tutti?
milo: Tutti. Ho rubato a chi ruba. Mai a chi pesca.
brera(pensoso): In trent’anni non ho mai restituito niente. Dev’essere una sensazione curiosa.
_: Corsi passa a mezzanotte e venti, puntuale. Appoggia la bicicletta al muro per accendersi la pipa. Quando si volta, sulla canna c’è una valigia. Sopra, il biglietto e la busta verde.
corsi(sorpreso): E questa?
malagodi(paura): Maresciallo, io… posso spiegare.
[pausa] [fine:pulite]
## scelta.niente # fine
> Lasciamo tutto dov’è e spariamo.
brera(triste): La valigia nel baule e noi a casa? Dora, tu sei più onesta di quanto mi avessi detto.
_: Tullio parte. Al terzo tornante sentiamo le sirene, e nessuna cerca il direttore.
[pausa] [fine:sirene]
`;
