// Per ripicca, terzo pezzo: il litigio, il matrimonio, la corsa e i finali.
export default `
# riunione Allegato C
~ ruff giorno
-
+ nina sx sorride
+ priya dx stupore
: Giovedì, ore dieci. Ho dormito due ore, ho il cappotto abbottonato storto e saluto la fotocopiatrice.
priya/stupore: Che cosa ti è successo?
nina/sorride: Un tubo.
priya/ride: Si chiama così, adesso?
: Vivian ci vuole nel suo ufficio, con la relazione finale. Le consegno la cartellina gialla con un sorriso. Tutta. Senza guardarci dentro.
- priya
+ theo dx sorride
+ vivian cx calmo
theo/sorride: Buongiorno, Clarke.
nina/imbarazzo: Buongiorno, Bell.
vivian/pensa: Budget. Tavoli. Ospiti. Ordinato, come sempre. E questo che cos’è, l’allegato C?
: Vedo il foglio. Vedo la sottolineatura doppia. Il mio cuore scende al piano terra senza aspettare l’ascensore.
vivian/calmo: «Dieci motivi per cui Theo Bell non deve avere la sedia. Uno: arriva sempre in ritardo.»
nina/paura: Vivian, no, quello è vecchio...
vivian: «Tre: prende appunti sulla mano, come a scuola. Quattro: improvvisa tutto. Otto: porta quella sciarpa.»
: Li legge con la voce che usa per i menù. Le correzioni le ho nel quaderno, a casa. Sul foglio c’è solo un lunedì di novembre.
vivian/duro: ...Vado a prendere un caffè. Lungo.
- vivian
theo/sorride: È scritto molto bene. Chiaro. Numerato.
: Sorride. È un sorriso che non avevo mai visto, e io li ho contati tutti. Gli occhi non partecipano.
? Mancava «permaloso». > q1a = att
? Era solo uno sfogo. Non pensiamoci più. > q1p = par
? L’ho scritto quando non ti conoscevo. Me ne vergogno. > q1v = ver

# q1a
theo/duro: Aggiungilo. Lo spazio c’è.
: Era una battuta. È caduta sul tappeto fra noi due, e nessuno la raccoglie.
> q2

# q1p
theo/calmo: Certo. Un foglio con il nome dell’agenzia, nella relazione per Vivian. Uno sfogo archiviato.
: Detto così non si difende bene. Anche perché l’ho archiviato proprio io.
> q2

# q1v
+= luci
[scin<11]+= scin
theo/calmo: Sei anni, Clarke. Mi conoscevi da sei anni.
nina/triste: No. Ti sedevo accanto da sei anni.
: Per un momento quasi funziona. Le sue spalle scendono di un centimetro. Poi guarda di nuovo il foglio.
> q2

# q2
theo/duro: Comunque non serviva. La sedia è già tua. Ieri pomeriggio ho detto a Vivian che mi ritiro.
nina/stupore: Che hai fatto?
theo/imbarazzo: La volevi così tanto. Ho pensato: gliela lascio. Doveva essere un regalo.
: Prima del tubo. Prima degli asciugacapelli. Per tutta la notte lui lo sapeva, e non me l’ha detto.
? Allora il numero undici è facile: decidi tu per gli altri! > q2a = att
? Grazie. Ne parliamo dopo il matrimonio. > q2p = par
? Io volevo vincere contro di te. Non volevo che ti scansassi. > q2v = ver

# q2a
theo/rabbia: Io decido per gli altri? Tu hai fatto un ELENCO!
nina/rabbia: Un elenco si può correggere! Tu hai fatto la cosa e sei stato zitto!
: Dietro il vetro tutto l’ufficio finge di lavorare. Una stampante stampa fogli bianchi.
> q3

# q2p
theo/duro: «Grazie.» Come al corriere.
nina/duro: Che cosa vuoi che ti dica?
theo: Non lo so, Clarke. Non ho un modulo.
> q3

# q2v
+= luci
[scin<11]+= scin
theo/stupore: ...Ma io volevo farti contenta.
nina/triste: Lo so. Però così ho vinto perché tu ti sei seduto. Come faccio a sapere se ero brava?
theo/triste: Tu lo sei sempre stata. Bastava chiedermelo.
nina/rabbia: Bastava DIRMELO!
> q3

# q3
: Theo si mette la sciarpa. Fa due giri. Gliene serve sempre uno solo.
theo/duro: Sabato finiamo il matrimonio. Lo facciamo bene. Poi chiamo Odile e prendo l’ultimo treno per Parigi.
? Prendilo in orario, almeno questo. > q3a = att
? Come preferisci. Sabato alle otto, allora. > q3p = par
? E ieri notte? Quella non era nell’elenco. > q3v = ver

# q3a
theo/calmo: Numero uno. Vedi? L’elenco funziona.
: E se ne va. Puntuale.
> scatola

# q3p
theo/calmo: Alle otto.
: Siamo educatissimi. Se qualcuno ci vedesse adesso, penserebbe che non ci siamo mai conosciuti.
> scatola

# q3v
+= luci
[scin<11]+= scin
theo/triste: No. Quella no.
: Resta con la mano sulla maniglia. Io dovrei dire una cosa. Lui dovrebbe dirne un’altra. Aspettiamo tutti e due che cominci l’altro, educati fino alla stupidità.
: Poi suona un telefono, e lui esce.
> scatola

# scatola Venerdì senza Bell
~ rcas sera
-
+ nina sx triste
+ priya dx calmo
: Venerdì. Theo lavora dal Marlowe, io dall’ufficio. Ci scriviamo mail perfette. Lui risponde a tutte. È orribile.
priya/pensa: Allora, ricapitolo. Tu hai scritto una cosa cattiva quando lo odiavi. Lui ha fatto una cosa carina senza dirtela.
nina/duro: Detto così sembriamo due idioti.
priya/sorride: No, no. Detto così siete ancora presentabili.
: Priya apre il mio frigo. Dentro c’è un panino. Al tacchino. L’ho fatto io. È molto triste.
priya/calmo: Che cosa vuoi, Nina? Non l’agenzia. Tu.
? La sedia. La volevo da otto anni e la voglio ancora. > sc_sed
? Litigare con lui domani. E dopodomani. > sc_lit
? Un panino migliore di questo. > sc_pan

# sc_sed
priya/calmo: E va benissimo volerla. Però una sedia, la sera, non ti chiede com’è andata.
nina: Tu sì.
priya/sorride: Io sì. Ma io alle dieci vado a dormire.
> nozze

# sc_lit
priya/stupore: È la cosa più romantica che ti abbia mai sentito dire. Mi dà un po’ i brividi.
nina/imbarazzo: Non dirlo a nessuno.
priya: L’ho già scritto a tre persone.
> nozze

# sc_pan
priya/pensa: Con il formaggio buono e la mostarda?
nina/stupore: Come lo sai?
priya/imbarazzo: Ehm. Diciamo che da due anni prendo i ringraziamenti per i panini di un altro.
> nozze

# nozze Il giorno
~ rbal giorno sereno x
-
+ nina sx calmo
+ theo dx calmo
: Sabato ventuno dicembre. Fuori comincia a nevicare. Dentro ci sono trecento sedie, novemila fiori bianchi, e un auricolare a testa.
theo/calmo: Prova, prova. Bell a Clarke.
nina/duro: Ti sento. Il coro?
theo: In posizione. Il tenore ha la tosse, gli ho dato il miele. Piano F.
: Lavoriamo benissimo. Non ci guardiamo mai. È come ballare con una parete molto competente.
- theo
: Ore undici. La voce di Theo nell’auricolare, bassa. C’è un sorriso che cerca di non farsi sentire.
theo/sorride: Bell a Clarke. Lo zio Rupert si è seduto sulla torta di riserva. Dice che è comoda.
? Fallo restare lì, almeno sappiamo dov’è. > z1a = att
? Ricevuto. Mando qualcuno a pulire. > z1p = par
? Mi manca litigare con te. > z1v = ver

# z1a
+= luci
[scin<11]+= scin
theo/ride: Gli porto una forchetta?
nina/ride: E un bavaglino.
: Due secondi. Ci siamo dimenticati per due secondi. Poi se lo ricorda, lo sento dal silenzio, e torna alle sedie.
> z2

# z1p
theo/calmo: Ricevuto. Passo.
: «Passo.» Non l’ha mai detto nessuno dei due. Neanche per scherzo.
> z2

# z1v
: Un lungo fruscio.
theo/imbarazzo: Clarke... siamo sul canale di tutti.
: Dalla cucina, dal coro e dal parcheggio arriva un silenzio pieno di gente.
> z2

# z2
: Ore quattordici. Mancano venti minuti. La voce di Theo adesso è dura e veloce.
theo/duro: Clarke, la sposa è chiusa in bagno e non esce. Le damigelle piangono. Ho bisogno di te, subito.
? Hai bisogno di me? Questa me la incornicio. > z2a = att
? Arrivo. Tu tieni occupato lo sposo. > z2p = par
? Theo, dobbiamo parlare di giovedì. > z2v = ver

# z2a
theo/duro: Non adesso, Clarke. Per favore.
: Ha ragione. C’è una ragazza che piange dietro una porta. Corro.
> sposa

# z2p
+= luci
[scin<11]+= scin
theo/calmo: Gli faccio contare le candele. Clarke?
nina: Sì?
theo/sorride: Grazie.
> sposa

# z2v
theo/triste: Sì. Ma adesso c’è una sposa in un bagno.
: Ho trovato il momento sbagliato con una precisione che di solito tengo per i segnaposti. Corro.
> sposa

# sposa La porta del bagno
~ rhal giorno
-
+ nina sx calmo
+ clem dx piange
: Clementine apre di dieci centimetri. Ha il velo storto e tiene in mano un pezzo di torta al limone.
clem/piange: E se ho sbagliato? Io sbaglio sempre! Ho cambiato quindici torte! E se fra vent’anni...
nina/calmo: Clem. Quante volte hai cambiato idea su Sam?
clem/stupore: ...Su Sam? Mai.
? E allora esci, che la torta l’hai già scelta. > sp_1
? Avere paura va bene. Io ne ho tanta. > sp_2
? Vuoi che lo chieda a lui? > sp_3

# sp_1
clem/ride: È vero. L’ho anche già mangiata.
> sp_si

# sp_2
clem/stupore: Tu? Ma tu non hai paura di niente.
nina/imbarazzo: Io ho una borsa con dentro l’ago, il filo e il passaporto. Una che non ha paura gira con le mani in tasca.
nina/triste: C’è uno che mi piace moltissimo. E invece di dirglielo gli ho fatto un elenco.
clem/pensa: Ma non era il tuo fidanzato?
nina/paura: ...Sì. Certo. Capita, tra fidanzati.
> sp_si

# sp_3
clem/paura: No! Lui dirà che per lui va bene!
: Dietro di me qualcuno si schiarisce la voce.
> sp_si

# sp_si
-
+ clem sx stupore
+ sam dx calmo
sam/calmo: Clem. No.
clem/stupore: No?
sam/duro: No. Per me non va bene. Non va bene se sei lì dentro da sola a piangere. La torta, i fiori, la musica, mi va bene tutto. Tutto. Perché di tutto questo a me interessa solo una cosa.
clem/piange: Quale?
sam/imbarazzo: ...Tu, Clem. Pensavo si capisse.
clem/ride: Sam! Hai detto di NO!
: La porta si apre. Il velo si raddrizza quasi da solo. Io mi soffio il naso in un segnaposto.
> verde

# verde Il dito verde
~ rbal sera sereno x
-
+ nina sx calmo
+ augusta cx sorride
: Ore diciotto e trenta. Si sono sposati, hanno mangiato, i bicchieri suonano. La signora Augusta mi fa segno di sedermi accanto a lei. È la prima volta.
augusta/calmo: Mi dia la mano. No, l’altra. Quella verde.
nina/paura: Signora... io le devo dire una cosa. Io e Theo non siamo...
augusta: Fidanzati. Lo so da quattro settimane. Lui non sa nemmeno come le piacciono le uova.
nina/stupore: Ma allora perché non ci ha mandati via?
augusta/pensa: Ho ottantun anni, cara. Ho visto molta gente che fingeva di amarsi. Voi due eravate i primi che fingevano il contrario.
: Mi restituisce la mano. La tratta come una cosa che si può ancora aggiustare.
nina/triste: È troppo tardi. Il suo treno parte alle otto e un minuto.
augusta/sorride: Tardi è una parola da orologi. Io ho sposato il terzo a settantaquattro anni.
- augusta
+ theo dx calmo
: Theo è sulla porta. Cappotto, zaino, sciarpa verde. Fa un giro solo, stavolta.
theo/calmo: È tutto a posto. Il ballo comincia alle sette. La lista è nella cartellina.
nina/calmo: Grazie. Hai fatto un bel lavoro.
theo: Anche tu. Buona fortuna con la sedia, Clarke.
nina/imbarazzo: Buon viaggio, Bell.
: Ci diamo la mano. Come il primo giorno, sei anni fa. Poi la porta gira, entra un po’ di neve, e lui non c’è più.
- theo
> foglio

# foglio Punto dieci
[scin>10]= forte
= scin 0
: Apro la cartellina gialla per cercare la scaletta del ballo. Sopra c’è il mio elenco. Accanto a ogni punto c’è la scrittura storta di Theo.
: «1. Vero.» «2. Vero. Però erano tristi.» «3. La carta si perde. Le mani no.» «5. Scusa per l’ascensore.»
: «8. È blu.»
nina/ride: ...Blu.
: E in fondo, accanto a «10. Quel sorriso»: «Di questo non sapevo niente. Succede solo quando entri tu».
nina/piange: Oh, Bell. Brutto idiota puntuale.
: Sono le diciotto e cinquantadue. Alle diciannove e trenta chiudono i cancelli di St Pancras. Fra otto minuti trecento persone aspettano un ballo, e lo dirigo io.
? Lo vado a prendere. > aiuto
? Resto. C’è un ballo, e c’è una sedia che aspetto da otto anni. > resto

# aiuto Mi date una mano?
-
+ nina sx paura
+ priya dx calmo
+ bernard cx calmo
nina/paura: Priya. Bernard. Io devo... mi serve... Mi date una mano?
priya/stupore: Puoi ripetere? Sono sei anni che aspetto.
nina/rabbia: PRIYA!
priya/ride: Dammi l’auricolare! Il ballo lo faccio io! Vai! VAI!
bernard/sorride: Il cappotto, signora. L’avevo già portato giù alle sei. Senza vedere niente.
- bernard
- priya
+ augusta dx calmo
augusta: La mia macchina è davanti alla porta. Rolls-Royce, 1962. Ha portato in chiesa tutti e tre i miei mariti.
: Fuori la neve scende grossa. Sul lungofiume le macchine sono ferme in una lunga fila di luci rosse. Bernard intanto mi porge le chiavi della sua bicicletta.
: Un ciclista passa a piedi, con la bicicletta in spalla. Poi un treno attraversa il ponte, basso e lento. Quella notte Theo mi ha detto dove va.
? La Rolls della signora Augusta. È romantico. > v_rol = tardi
? La bicicletta di Bernard. Passo tra le macchine. > v_bic = tardi
? Il treno, qui da Blackfriars. Sono nove minuti. > v_tre

# v_rol
~ raut sera neve
-
+ nina cx paura
: Dentro è tutto velluto. L’autista ha ottant’anni e guanti bianchi. In dieci minuti facciamo duecento metri. Con grande eleganza.
nina/rabbia: Ci sorpassa un signore con il deambulatore!
: A Holborn scendo e corro. Ho le scarpe da cerimonia e il cappotto abbottonato storto. La neve entra ovunque.
> stazione

# v_bic
~ rstr sera neve
-
+ nina cx paura
: È una bicicletta pieghevole. Si piega. Si piega una volta a Fleet Street e una volta a Holborn, sempre con me sopra.
nina/rabbia: Bernard, questa la dovevi VEDERE!
: Gli ultimi due chilometri li faccio a piedi, con una bicicletta sotto il braccio e la neve nelle orecchie.
> stazione

# v_tre
~ raut sera neve x
-
+ nina cx calmo
: «Da lì a St Pancras ci mette nove minuti.» Me l’ha detto lui, al buio, con sei cuscini in mezzo. Lascio la Rolls, lascio la bicicletta e corro giù per le scale.
: Il treno arriva subito, vuoto e tutto illuminato. City Thameslink. Farringdon. Una signora mi guarda la mano.
nina/sorride: È verde perché è finto.
nina/pensa: Il resto no.
> stazione

# stazione St Pancras
~ rsta sera
-
+ nina cx paura
: St Pancras. Una volta di ferro e di vetro grande come il cielo, un orologio, un albero di Natale, e metà Londra con le valigie.
[tardi]: Le diciannove e ventinove. Ho la neve fino alle ginocchia e un minuto solo.
[!tardi]: Le diciannove e dodici. Ho diciotto minuti e nessuna idea di dove sia.
nina/pensa: Gridare non serve, qui gridano tutti. Pensa, Clarke. Che cosa fa Theo quando ha paura? E chi porta sempre con sé?
[c5]? Mi fermo, chiudo gli occhi, e cerco un fischio. > st_fis
? Cerco un cane grande come un divano. > st_can
? Corro verso le partenze e chiamo il suo nome. > st_cor
? Compro un caffè. Prima o poi passerà di qui. > st_caf

# st_fis
nina/chiusi: ...
: Valigie. Bambini. Un annuncio in francese. E sotto, piano, stonata: la canzone del dentista.
nina/stupore: Ha paura. È qui, e ha paura!
[tardi]> chiuso
> incontro

# st_can
: Sotto l’orologio c’è un gruppo di turisti che fotografa qualcosa di molto grande e molto calmo.
+ nina sx stupore
+ otto dx sorride
otto: Bu.
nina/ride: Otto!
+ kowalski cx calmo
: Accanto a lui c’è un vecchio signore con il bastone. Non fa domande. Indica laggiù una sciarpa verde.
kowalski: Va’, ragazza! È quella blu!
[tardi]> chiuso
> incontro

# st_cor
nina/paura: Bell! BELL! THEO!
: Si girano in nove. Tre si chiamano Theo. Uno mi sorride e ha un mazzo di fiori, ma non sono per me.
: Quando arrivo ai cancelli, l’addetto sta tirando la corda rossa.
> chiuso

# st_caf
: La fila è di dodici persone. Il mio cervello, che ha organizzato quattrocento matrimoni, mi ha portata a fare la fila per un caffè.
: Quando arrivo ai cancelli ho un bicchiere bollente in mano, e l’addetto sta tirando la corda rossa.
> chiuso

# incontro Correzioni
-
+ nina sx paura
+ theo dx stupore
theo/stupore: Clarke? Il ballo! È crollato il soffitto?
nina: Il ballo lo fa Priya. Ho chiesto aiuto.
theo/stupore: ...Hai la febbre?
nina/rabbia: Sta’ zitto e fammi leggere!
: Dalla borsa dei disastri tiro fuori ago, filo, cerotti, passaporto e infine il quaderno. Mi tremano le mani. La gente comincia a fermarsi.
nina: «Dieci difetti di Theo Bell. Versione corretta.»
[c1]nina: «Uno. Arriva in ritardo perché prima porta fuori Otto.»
[c2]nina: «Due. Mi ruba i panini tristi e me ne lascia uno buono.»
[c3]nina: «Tre. Sulla mano si scrive le persone, per non perderle.»
[c4]nina: «Quattro. Improvvisa, dopo aver scritto dodici piani.»
[c5]nina: «Cinque. Fischietta quando ha paura. E io sbuffavo.»
[c6]nina: «Sei. Il merito lo dà a me, quando non ci sono.»
[c7]nina: «Sette. Non risponde alle mail. Risponde alla gente.»
[c8]nina: «Otto. La sciarpa è blu.»
nina/imbarazzo: «Nove. Mi chiama Clarke.» Tranne due volte. Le ho contate.
[cor>2 & forte]> si
> poco

# si
[cor<7]nina: «Gli altri li sto ancora correggendo. Mi serve tempo.»
theo/imbarazzo: Manca il dieci.
nina/piange: Il dieci è quel sorriso. Il dieci è giusto. Il dieci non si corregge.
theo/sorride: ...
nina/ride: QUELLO! Ecco! Lo sta facendo!
: Una signora con tre valigie comincia ad applaudire. Suo marito le dice di aspettare, che non è finita.
theo/triste: Io ti ho regalato una sedia senza chiederti niente. Pensavo di essere generoso, e invece avevo paura di dirti il perché.
nina: E adesso?
theo/imbarazzo: Adesso ho più paura di quel treno.
: Si gira la mano. Sul dorso, a penna, un po’ sbavato dalla neve, c’è scritto un nome solo. Nina.
nina/stupore: Ma tu quelli li scrivi per non dimenticarli.
theo/sorride: Quello l’ho scritto per farmi coraggio. Volevo tornare indietro da solo. Sono in fila al contrario da venti minuti.
? Sei in ritardo anche per tornare indietro! > si_a = att
? Zitto, Bell. > si_p = par
? Ti amo. Non è nell’elenco, l’ho aggiunto adesso. > si_v = ver

# si_a
theo/ride: Arrivo dopo, Clarke. Te l’ho detto. Però arrivo.
> si2

# si_p
theo/sorride: Se mi fai stare zitto tu, per me va bene.
> si2

# si_v
theo/stupore: ...Con che numero?
nina/ride: Zero.
theo/piange: Allora viene prima di tutti.
> si2

# si2
nina/chiusi: ...
theo/chiusi: ...
: Lo bacio io, stavolta. Nessun dubbio su chi ha cominciato: ci sono sessanta testimoni, e una scolaresca che fa «uuuh».
otto: Bu!
nina/ride: Theo. Fra quaranta minuti la nonna vuole il valzer.
theo/sorride: Come mi hai chiamato?
nina: Corri.
> valzer

# valzer Mezzanotte
~ rbal notte sereno x
-
+ nina sx sorride
+ theo dx sorride
+ vivian cx calmo
: Arriviamo che Priya sta dirigendo trecento persone con un cucchiaio di legno. Va tutto benissimo. Mi offendo solo un po’.
vivian: Clarke. Bell. Avete le scarpe piene di neve.
nina: Vivian, la sedia. Io non la voglio, se...
vivian/duro: La sedia è una, l’ho detto. Ieri ne ho comprata un’altra. Uguale. Così la smettete.
theo/stupore: Due sedie?
vivian/sorride: E una porta in mezzo che si chiude. Per quando litigate.
theo/imbarazzo: Avremmo anche un’idea. Matrimoni piccoli. Per chi non ha i soldi della signora Augusta.
nina/sorride: I conti li faccio io.
- vivian
+ priya cx stupore
priya/stupore: No. No! Le scommesse! Ventuno dicembre, prima di mezzanotte. Chi è che aveva il ventuno dicembre?
: Dal fondo della sala Vivian Pemberton alza il bicchiere. Una volta sola. L’aveva puntato il primo giorno, un quarto d’ora prima di darci il matrimonio.
- priya
+ augusta cx sorride
augusta: E la storia della proposta, giovanotto? Inventata, si capisce. Però mi piace.
theo/imbarazzo: Non tutta.
- augusta
: L’orologio della sala comincia a battere. Dodici colpi. Theo guarda l’anello di ottone.
theo/calmo: Mezzanotte. Regola cinque. Il fidanzamento finto è finito.
nina/pensa: Peccato. Mi stavo abituando al verde.
theo/imbarazzo: Allora, quello vero... con calma. Quando vuoi. Io arrivo sempre dopo.
nina/ride: Le prove cominciano lunedì. Alle nove. In punto.
! sedie Due sedie
: Lunedì Theo arriva alle nove e ventisette, con Otto, due panini buoni e la sciarpa blu. Sull’elenco aggiungo l’undici. «Mi fa aspettare. Ne vale la pena.»

# poco
[cor<3]theo/calmo: E gli altri?
[cor<3]nina/imbarazzo: Gli altri... non lo so. Non sono riuscita a capirli.
[cor<3]theo/sorride: Mi hai corso dietro nella neve per dirmi che metà di me non ti è ancora chiara.
[cor>2]theo/stupore: Questi li hai capiti bene.
[cor>2]nina/imbarazzo: Allora perché fai quella faccia?
[cor>2]theo/sorride: Perché tu mi conosci, e io quando apri la bocca non so mai se ridi o se mordi. Ci siamo parlati così poco sul serio.
nina/triste: Detto così è orribile.
theo/ride: No. È la cosa più onesta che ci siamo detti in un mese.
: Non ci baciamo. Ci abbracciamo, forte, con lo zaino in mezzo. Sa di lana bagnata.
theo/calmo: Facciamo così. Io vado a Parigi. Tu tieni l’elenco aperto.
nina/sorride: E se trovo altre correzioni?
theo/sorride: Telefona. Lo sai che alle mail non rispondo.
> mazzo

# chiuso
-
+ nina cx paura
: La corda è chiusa. Di là dal vetro, sulla scala mobile, una sciarpa verde sale verso i binari.
nina/paura: Theo!
: Il vetro è spesso. Lui non si gira.
[forte]> parigi
nina/triste: ...Avevo ancora tante cose da chiedergli.
: Mi siedo sulla valigia di uno sconosciuto. Poi mi squilla il telefono.
+ theo dx imbarazzo
theo/imbarazzo: Clarke? Ti ho vista dalla scala mobile. Avevi la neve sulla testa e un’aria da assassina.
nina/ride: Era l’aria giusta. Volevo parlarti.
theo/calmo: Parlami. Ho due ore e un quarto, e nessuno accanto.
: Parliamo fino a Parigi. Tutto il viaggio. È la prima volta che ci facciamo delle domande, e ascoltiamo le risposte.
> mazzo

# mazzo Sei mesi dopo
~ rmer giorno
-
+ nina sx calmo
+ theo dx sorride
+ priya cx sorride
: Giugno. Si sposa Priya, al mercato dei fiori, con il ragazzo dei tulipani. Le quote davano lui a uno e cinquanta.
nina: Sei tornato da Parigi.
theo/sorride: Per il buffet. E tu sei la capa.
nina/sorride: Da sei mesi. La sedia è scomodissima.
theo/pensa: E l’elenco?
nina/imbarazzo: Un paio di correzioni. Ti ho telefonato tutte le domeniche, qualcosa ho imparato.
priya/ride: Il MAZZO! Chi prende il mazzo?
- priya
: Il mazzo vola. Io allungo la mano solo perché l’allunga lui. Lo prendiamo tutti e due, nello stesso momento, e nessuno dei due lo lascia.
theo/duro: Mollalo, Clarke.
nina/duro: Mollalo tu, Bell.
theo/sorride: Potremmo discuterne a cena.
nina/pensa: Per ripicca?
theo/ride: Per ripicca.
! mazzo Il mazzo
: A mezzanotte lo stiamo ancora tenendo tutti e due. Priya ha riaperto le scommesse. La prossima volta, prima di correre, guardo meglio.

# parigi
nina/duro: No. No, no, no.
: Apro la borsa dei disastri. Ago, filo, cerotti. E in fondo, accanto alle spille, il mio passaporto.
nina/ride: Non si sa mai!
- nina
+ nina sx paura
+ bernard dx calmo
bernard/calmo: Signora. La biglietteria è a sinistra. Mi ha mandato la signora Augusta, con questo. Io naturalmente non sono qui.
: È un biglietto per Parigi. Carrozza undici. Bernard ha scritto l’ora sul retro e se n’è già andato, visto da nessuno.
nina/paura: L’ultima viaggiatrice! Aspettate! Sono l’ultima viaggiatrice!
: L’addetto guarda me, la neve, il dito verde. Poi solleva la corda.
> carrozza

# carrozza Carrozza undici
~ raut notte neve x
-
+ nina sx paura
+ theo dx pensa
: Il treno si muove. Theo è vicino al finestrino, con la fronte sul vetro, e fischietta.
nina: È libero, questo posto?
theo/stupore: ...
nina/imbarazzo: Il ballo lo fa Priya. L’elenco è sbagliato. E io ho fatto una cosa senza un piano, per la prima volta in vita mia, e credo di stare male.
theo/stupore: Clarke. Tu hai un ballo a Londra e sei su un treno per Parigi.
nina/ride: Lo SO!
? Ti sto rubando il viaggio. Siamo pari con i panini. > ca_a = att
? C’è una carrozza ristorante? > ca_p = par
? Non volevo che partissi pensando a quel foglio. > ca_v = ver

# ca_a
theo/ride: No. Ne mancano almeno duecento.
> ca2

# ca_p
theo/sorride: Hai corso nella neve, sei salita su un treno, e vuoi un panino.
nina/imbarazzo: Al formaggio. Con la mostarda.
theo: Ne ho uno nello zaino. Era per te. È sempre per te, è un’abitudine.
> ca2

# ca_v
theo/calmo: L’ho letto trenta volte, quel foglio. Sai che cosa ho pensato? Che nessuno mi aveva mai guardato così tanto.
nina/ride: Con odio!
theo/sorride: Con grande attenzione.
> ca2

# ca2
theo/imbarazzo: Nina. Io quella sedia dovevo giocarmela fino in fondo. Tu ti meriti qualcuno che non si scansa.
nina/sorride: Allora non scansarti.
: Non si scansa. Il finestrino è pieno di neve, poi di buio. Poi siamo sotto il mare, e non ce ne accorgiamo.
theo/sorride: Che cosa facciamo, a Parigi?
nina/pensa: Non ne ho la minima idea.
theo/stupore: Dillo ancora. Piano.
! parigi Carrozza undici
: Torniamo il ventiquattro, con un cane da riprendere, una nonna da ringraziare e una sedia da disputarci come si deve. A Parigi non abbiamo organizzato niente. È andata benissimo.

# resto La sedia
~ rbal notte sereno x
-
+ nina sx calmo
+ vivian dx calmo
: Alle diciannove in punto comincia il ballo. È perfetto. Il parquet non fa una piega. Io conto i giri di valzer degli altri.
vivian: Un lavoro magnifico, Clarke. La sedia è tua.
nina/calmo: Grazie, Vivian.
vivian/pensa: L’hai desiderata tanto. Perché hai la faccia di quando manca un cucchiaio?
nina/pensa: Perché manca un cucchiaio.
: Lei non sorride quasi mai. Stavolta un po’ sì.
vivian/sorride: Allora siediti e fa’ in modo che torni.
> marzo

# marzo Il primo di marzo
~ ruff giorno
-
+ nina sx calmo
+ priya dx sorride
: Marzo. La sedia è comoda. Il mio pranzo resta nel frigo, intatto, tutti i giorni. È una noia mortale.
priya/sorride: Hai saputo? Di fronte ha aperto un’altra agenzia. Matrimoni piccoli.
nina: Chi?
priya: Guarda dalla finestra.
- priya
+ theo dx sorride
: Dall’altra parte della strada c’è una vetrina minuscola. Dentro, una scatola da scarpe, un cane enorme, e uno con una sciarpa verde che attacca un’insegna. Storta.
: Squilla il telefono.
theo/sorride: Clarke. Parigi era bellissima, ma lì nessuno mi odiava. Ti ho appena rubato un cliente.
? Goditelo. Venerdì te ne rubo due. > ma_a = att
? L’insegna è storta, Bell. > ma_p = par
? Era ora. Qui si moriva di noia. > ma_v = ver

# ma_a
theo/ride: Venerdì? E perché aspettare?
> ma2

# ma_p
theo/sorride: Lo so. L’ho messa storta apposta. Volevo vedere quanto resistevi.
nina/duro: Arrivo con il righello.
> ma2

# ma_v
theo/imbarazzo: Anche là. C’era un panino solo, in quel frigo. Il mio.
> ma2

# ma2
: Mi affaccio alla finestra. Lui si affaccia alla sua. In mezzo passano un autobus rosso, due taxi e un postino.
nina/duro: È guerra, Bell.
theo/sorride: Speravo che lo dicessi. Pranzo?
! guerra È guerra
: Priya sposta tutte le quote e compra un binocolo. La sedia ce l’ho. Per il resto, ci sto lavorando. Dalle nove alle nove e ventisette, tutti i giorni.
`;
