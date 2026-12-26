// Puntata 2, Sei ore: un rapimento. Colpevole Fausto Morandi, lo zio.
export default `
# p2 Sei ore
= e 0
= x 0
= y 0
= lib 0
-
~ parcheggio giorno
+ bianca cx sorride
: Martedì, le quattro e cinque del pomeriggio. Una ragazza esce dal retro del conservatorio con un violoncello sulla schiena.
bianca/sorride: Buonasera! È per me?
-
: Un furgone grigio, con il motore acceso. Una portiera che si chiude.
: Alle quattro e sei il parcheggio è vuoto.
-
~ commissariato sera
+ tosi cx
tosi: Ispettrice, ispettore. Il capo vi vuole subito. Non ha urlato. Vi ha chiesto per favore.
-
+ serra sx stupore
+ molina dx paura
molina/paura: Per favore?
serra/duro: Prendi la giacca.
> p2_a
# p2_a
-
~ capo sera
+ galli cx duro
galli: Bianca Morandi, diciannove anni. La figlia di Renato, quello dei cantieri navali. L’hanno presa oggi pomeriggio.
galli/duro: Alle cinque e mezza la telefonata. Cinquecentomila euro entro mezzanotte. Niente polizia. Renato ha chiamato me lo stesso.
- galli
+ galli dx duro
+ serra sx
serra: Sono le sei. Ci restano sei ore.
[k1] galli: Per questo ho chiamato voi due e non il reparto. Dopo la Stella del porto vi devo un po’ di fiducia. UN PO’!
[!k1] galli: Dopo la storia della collana il questore non vuole più sentire i vostri nomi. Fateglieli piacere.
galli: E un’altra cosa. La ragazza suona al concerto di Natale. Ho già il biglietto. Riportatela a casa.
> p2_b
# p2_b
-
~ parcheggio sera
+ sami cx
sami: Eccoci. Retro del conservatorio. Qui ci passano solo gli allievi e chi viene a prenderli.
sami/pensa: Il furgone l’ha visto una bidella: grigio, senza scritte. La targa no. Stava guardando un gatto.
> p2_park
# p2_park
? La telecamera > p2_park_a
? Il violoncello > p2_park_b
? Le tracce delle gomme > p2_park_c
? La bacheca > p2_park_d
? Il posto riservato > p2_park_e
? Abbiamo visto tutto > p2_che
# p2_park_a
-
+ sami cx
sami/duro: Girata verso il muro. Con un manico di scopa, credo. Da ieri sera filma mattoni.
sami: Quindi non è stato un colpo di testa. Qualcuno è venuto qui prima, a preparare.
= i_p2cam
> p2_park
# p2_park_b
-
+ serra sx
+ molina dx
serra/pensa: La custodia è in piedi, appoggiata al muro. Chiusa, e dalla parte dove non tocca l’acqua.
molina: Sono sei chili di legno che valgono quanto casa mia. L’ha messa giù piano.
= i_p2cello
> p2_park
# p2_park_c
-
+ molina cx
molina/pensa: Senti qui sotto le scarpe. Scricchiola. Dalle gomme è caduta ghiaia bianca, piena di conchiglie rotte.
molina: In centro è tutto asfalto. Questa roba si trova solo vicino all’acqua.
= i_p2conch
> p2_park
# p2_park_d
-
+ serra cx
serra: «Classe di violoncello, martedì, dalle 16 alle 18.» Ma sopra c’è un foglietto: «Solo oggi, dalle 14 alle 16».
serra/pensa: L’hanno attaccato ieri sera. Chi l’aspettava alle quattro sapeva di un cambio deciso da un giorno.
= i_p2orario
> p2_park
# p2_park_e
-
+ molina cx
molina: «Riservato Morandi.» L’autista di famiglia parcheggia qui, tutti i martedì. Oggi il posto è rimasto vuoto.
= i_p2posto
> p2_park
# p2_che
-
+ serra sx
+ molina dx
serra: Una ragazza forte, di pomeriggio, in un posto dove passa gente. Nessuno l’ha sentita gridare.
molina/pensa: Forse non ha gridato. Forse è salita da sola.
serra: Che cosa, qui, ci dice che era tranquilla?
> p2_dito
# p2_dito
? La telecamera > p2_dito_a
? Il violoncello > p2_calma
? Le tracce delle gomme > p2_dito_c
? La bacheca > p2_dito_d
? Il posto riservato > p2_dito_e
# p2_dito_a
+= e
[e>4] > p2_perso
-
+ sami cx
sami: La telecamera ci dice che erano preparati loro. Di Bianca non dice niente.
> p2_dito
# p2_dito_c
+= e
[e>4] > p2_perso
-
+ molina cx
molina/pensa: Le gomme ci dicono da dove veniva il furgone. Cerchiamo una cosa toccata da lei.
> p2_dito
# p2_dito_d
+= e
[e>4] > p2_perso
-
+ serra cx
serra: L’orario l’ha scritto la segreteria. Ci serve qualcosa che ha fatto Bianca, un attimo prima.
> p2_dito
# p2_dito_e
+= e
[e>4] > p2_perso
-
+ molina cx
molina: Il posto vuoto riguarda l’autista. Di lei che cosa abbiamo, qui?
> p2_dito
# p2_calma
-
+ serra sx
+ molina dx
serra: Se ti afferrano, uno strumento cade. Lei l’ha posato con cura, come si fa quando si saluta qualcuno.
molina/duro: Allora chi guidava le ha detto la frase giusta. Qualcuno gliel’aveva insegnata.
> p2_casa
# p2_casa
-
~ salone sera
+ renato cx triste
: Casa Morandi. Sul tavolo c’è una torta con cinquantacinque candeline spente. È il compleanno di Renato, e nessuno ha avuto il coraggio di spostarla.
renato/triste: Doveva uscire alle sei, come sempre. Io a quell’ora ero dal notaio, con la mia segretaria. Non sapevo niente.
- renato
+ renato sx triste
+ carla dx
carla: Bianca ci ha scritto ieri sera, a noi quattro. Voleva farle una sorpresa, signor Renato.
: Carla Dossi, la segretaria, mostra il telefono con due mani.
carla: «Domani esco alle quattro! Non ditelo a papà, porto io la torta.» L’ha mandato a me, a suo zio Fausto, a Nevio l’autista e a Leo.
= i_p2msg
-
+ renato sx
+ serra dx
serra: E la telefonata?
: Renato l’ha registrata. Una voce d’uomo, storta, come passata dentro un tubo.
: «Abbiamo Bianca. Cinquecentomila, entro mezzanotte. Niente polizia.» Poi, mentre la voce respira, si sente il mondo intorno.
: Una campanella che suona a colpi regolari. E una sirena di nave, lunga, così vicina che copre l’ultima parola.
serra/pensa: Le diciassette e trenta. È il traghetto della sera che lascia il porto. E quella campanella è un passaggio a livello.
= i_p2voce
-
+ renato sx triste
+ fausto dx
: Un uomo entra senza bussare, in cappotto, con dei fogli in mano. Ha gli stessi occhi di Renato e scarpe più care.
fausto: Renato, ho trovato una soluzione. Ispettori, Fausto Morandi, suo fratello. E suo socio.
fausto: C’è chi compra il cantiere stasera stessa. In contanti. Firmi, paghiamo e Bianca torna a casa.
renato/stupore: Il cantiere? Papà l’ha costruito con le mani.
fausto/triste: È tua figlia, Renato.
: Serra chiede di vedere i fogli. Sono arrivati per fax. In alto, in piccolo, la macchina ha stampato data e ora: oggi, 15:52.
= i_p2fax
serra: Possiamo farne una copia?
fausto/duro: Fate pure. Ma in fretta. Mezzanotte non aspetta nessuno.
> p2_bid
# p2_bid
-
~ strada sera
+ assunta cx
: Davanti al conservatorio li aspetta Assunta Greco, la bidella. Ha in braccio un gatto rosso, e un’aria colpevole.
assunta/triste: Io il furgone l’ho visto. Ma c’era Mozart sul cornicione, e guardavo lui.
- assunta
+ assunta dx triste
+ molina sx
molina: Il gatto si chiama Mozart?
assunta: Si chiamava Verdi. Poi ha cominciato a camminare sulla tastiera.
molina/sorride: Mi dica quello che ricorda. Anche le cose piccole.
assunta/pensa: Era lì dalle quattro meno dieci, fermo nel posto dei Morandi. Ho pensato: hanno cambiato macchina.
molina: Chi guidava l’ha visto?
assunta: Un braccio, fuori dal finestrino. Quando Bianca è uscita ha fatto ciao con la mano. Come un parente.
-
+ assunta dx triste
+ serra sx
serra: Lei ha sentito gridare?
assunta: No, signora. Ho sentito Bianca ridere. E poi la portiera.
assunta/piange: In diciassette anni ho visto passare trecento ragazzi con le custodie. Lei è l’unica che mi porta il caffè.
serra: Domani glielo riporta. Ci conti.
: Il gatto Mozart guarda Serra come se prendesse nota.
> p2_leoa
# p2_aut
-
~ abitacolo sera
+ molina sx
+ serra dx pensa
: Le sette e mezza. Restano quattro ore e mezza. Molina guida e, per una volta, non mangia.
molina: Diciotto rate. Hai capito? Quello non ha i soldi per l’affitto e compra un anello.
serra/pensa: Quando avevo la sua età ho comprato un armadio per i fascicoli.
molina/stupore: A ventidue anni?
serra: Era in offerta.
: Molina ride, poi smette. Guarda il cassetto del cruscotto.
molina/imbarazzo: Paola. Quella busta di Roma. Non te lo chiedo. Lo dico soltanto, che non te lo chiedo.
serra: È un posto. Una squadra nuova, al ministero. Venti persone, un ufficio con la porta. Vogliono me.
molina/stupore: Con la porta!
serra: Ho tempo fino a giugno per rispondere.
molina/pensa: E tu che cosa vuoi?
serra/duro: Voglio trovare Bianca Morandi prima di mezzanotte.
molina: Giusto. Una cosa alla volta.
: Accelera. La rotonda la fa contromano, e Serra non dice niente. Quando non dice niente è preoccupata sul serio.
> p2_mappaa
# p2_leoa
-
~ strada sera
+ sami cx
sami: Il fidanzato si chiama Leo Conti. Suona nei locali, ha ventidue anni e un motorino con più multe che chilometri.
sami/sorride: L’ultima è fresca: divieto di sosta in via degli Orefici. Oggi, ore 16:15.
= i_p2multa
-
~ camera sera
+ leo dx paura
+ molina sx
: Leo abita in una stanza sola con tre chitarre. Ha saputo di Bianca da Carla, e da allora sta in piedi.
leo/paura: Ditemi che cosa posso fare. Qualsiasi cosa. Vado a cercarla a piedi.
molina: Per ora rispondimi. Dal principio.
= x 0
> p2_leo
# p2_leo
? «Sapevo che usciva alle quattro. Me l’aveva scritto ieri.» > p2_leo1
? «Suo padre non mi sopporta. Dice che le chitarre non pagano l’affitto.» > p2_leo2
? «Oggi pomeriggio sono rimasto qui a suonare. Dalle tre alle cinque.» > p2_leo3
? «Il furgone? Non so guidare. Ho solo il motorino.» > p2_leo4
? La prova è quella giusta > p2_leo_ok
? La prova non c’entra > p2_leo_no
# p2_leo1
leo/triste: Le ho risposto con un cuore. Un cuore! Dovevo dirle: vengo a prenderti io.
> p2_leo
# p2_leo2
leo/imbarazzo: L’affitto, infatti, è di due mesi fa. Ma io i suoi soldi non li voglio.
molina: Questo dillo così anche a lui, quando sarà finita. Senza la prima parte.
> p2_leo
# p2_leo3
leo/imbarazzo: Sì. Qui. Da solo. Con le chitarre.
molina/pensa: E la vicina di sotto ti avrà sentito.
leo/imbarazzo: È... in vacanza.
> p2_leo
# p2_leo4
leo: La patente l’ho provata tre volte. Il terzo esaminatore è sceso prima della fine.
> p2_leo
# p2_leo_no
+= e
+= x
[e>4] > p2_perso
leo/stupore: Non capisco. Che cosa c’entra questo con Bianca?
[x=1] molina/pensa: Niente, forse. Ma una bugia l’hai detta, e io la sento da qui. Ripetimi dov’eri.
[x>1] molina/pensa: Oggi pomeriggio, hai detto, eri qui. Però il tuo motorino era in giro, e ha preso anche la multa.
> p2_leo
# p2_leo_ok
molina: Alle quattro e un quarto il tuo motorino prendeva una multa in via degli Orefici. Le chitarre guidano?
leo/imbarazzo: Non volevo che lo sapesse nessuno. Ero dal signor Orsi. Il gioielliere.
: Leo apre il cassetto dei calzini e tira fuori una scatolina. Dentro c’è un anello piccolo come una promessa a rate.
leo/triste: Diciotto rate. Glielo davo dopo il concerto.
: Molina telefona. Orsi conferma: dalle quattro meno venti alle quattro e mezza, a scegliere e a piangere sul prezzo.
= i_p2anello
molina/sorride: Rimettilo nei calzini. Ti servirà.
> p2_aut
# p2_mappaa
-
~ commissariato sera
+ serra sx
+ sami dx
: Le otto. Sami ha steso la carta della città sul tavolo e ci ha messo sopra quattro tazze.
sami: Il furgone è finito in uno di questi posti. Sono vuoti, isolati, e ci si entra con un mezzo.
sami: Il magazzino 9 al Molo Vecchio. Il faro. La cava. Il mercato generale, che di sera è chiuso.
= i_p2carta
serra: Abbiamo la ghiaia, la sirena e la campanella. Devono tornare tutte e tre.
serra/duro: Se sbagliamo posto perdiamo un’ora. E loro ci sentono arrivare.
-
~ mappa giorno
> p2_mappa
# p2_mappa
? Il Molo Vecchio > p2_blitz
? Il faro > p2_map_b
? La cava > p2_map_c
? Il mercato generale > p2_map_d
# p2_map_b
+= e
[e>4] > p2_perso
-
+ serra dx
serra/pensa: Al faro ci sono le conchiglie e la sirena si sente bene. Ma la ferrovia passa dall’altra parte della città.
> p2_mappa
# p2_map_c
+= e
[e>4] > p2_perso
-
+ serra dx
serra/pensa: Alla cava passa il treno. Il mare però è a otto chilometri: la sirena non coprirebbe una voce.
> p2_mappa
# p2_map_d
+= e
[e>4] > p2_perso
-
+ sami dx
sami/pensa: Il mercato ha il passaggio a livello davanti al cancello. Ma è tutto asfalto, e il porto è lontano.
> p2_mappa
# p2_blitz
-
~ capo sera
+ galli cx duro
galli: Molo Vecchio. D’accordo. Si entra alle nove precise. Lo sappiamo in pochi e deve restare così.
- galli
+ galli dx
+ renzi sx duro
: Nella stanza ci sono Galli, Sami con la pianta del magazzino, e il vicecommissario Fulvio Renzi, che non sorride dal giorno del concorso.
renzi/duro: Per la cronaca, io avrei aspettato i reparti speciali.
galli/rabbia: PER LA CRONACA, Renzi, tu verrai con noi! Tosi, prepara le macchine!
-
+ tosi cx
tosi: Già pronte, capo. Serbatoi pieni.
= i_p2chi
-
~ mag9 notte
+ molina sx
+ serra dx
: Molo Vecchio, magazzino 9. Le nove in punto. La porta è aperta.
molina/stupore: Il caffè è ancora caldo. E la radio è accesa.
serra/duro: Se ne sono andati da pochi minuti. In fretta. Hanno lasciato anche le carte da gioco.
: Da dietro una pila di casse arriva un colpo. Poi un altro, a tempo. Tre lunghi e uno breve.
molina/sorride: Qualcuno, là dietro, conta le battute.
-
+ bianca cx
bianca/piange: Ci avete messo ottocentododici battute. Le ho contate tutte.
= lib 1
> p2_bia
# p2_bia
-
~ mag9 notte
+ bianca dx
+ serra sx
: Una coperta, un tè del distributore. Bianca Morandi trema solo nelle mani, e le guarda come se fossero di un’altra.
serra: Perché è salita sul furgone?
bianca/triste: Quello alla guida mi ha detto: «Bibi, ti porto da papà, Nevio ha un contrattempo». Mi ha chiamata Bibi.
bianca: Così mi chiamano solo papà, lo zio Fausto e Nevio. Leo non lo sa nemmeno. Ho pensato: è uno del cantiere.
= i_p2bibi
serra/pensa: Li conosceva?
bianca: No. Mai visti. Erano in due, e giocavano male a carte.
bianca/pensa: Poi, alle nove meno dieci, a uno è squillato il telefono. Ha detto solo: «Dieci minuti? Sicuro?» E sono scappati.
serra/duro: Dieci minuti. Qualcuno sapeva a che ora saremmo entrati.
-
+ molina sx duro
+ serra dx
molina/duro: Eravamo in sei a saperlo, Paola. Tutti dei nostri.
serra: Prima finiamo questa. Bianca, può restare nascosta ancora un’ora? Lo diciamo solo a suo padre.
> p2_nev
# p2_nev
-
~ salone notte
+ nevio dx triste
+ molina sx
: Le dieci. Nevio, l’autista, è seduto in cucina con il cappello sulle ginocchia.
nevio/triste: Ventidue anni che la porto a scuola. L’unico giorno che serviva, ero all’aeroporto.
nevio: Alle 15:35 mi chiama il numero dell’ufficio soci. Una voce mi dice: corri, arriva un cliente dalla Norvegia. Non è arrivato nessuno.
: Nevio appoggia sul tavolo lo scontrino: parcheggio dell’aeroporto, entrata alle 16:12.
= i_p2nev
molina: L’ufficio soci. Chi ci lavora?
nevio: Il signor Renato e il signor Fausto. È una stanza sola, chiusa a chiave. Il signor Renato oggi era dal notaio.
> p2_faua
# p2_faua
-
~ salone notte
+ fausto dx duro
+ serra sx
: Nel salone Fausto ha già tolto il cappuccio alla penna. Renato guarda Serra. Serra scuote appena la testa.
fausto/duro: Sono le dieci passate! Mentre voi fate domande, mia nipote è chissà dove. Fatelo firmare.
serra: Due minuti. Mi racconti questa offerta.
= x 0
> p2_fau
# p2_fau
? «Oggi non sono andato dal notaio. Sono rimasto in ufficio, da solo.» > p2_fau1
? «Il cantiere è di tutti e due. Senza la firma di Renato non si vende.» > p2_fau2
? «Ho cercato un compratore quando ho saputo del riscatto. L’offerta è arrivata dopo.» > p2_fau3
? «Chi compra è una società seria. Si chiama Levante Sviluppo.» > p2_fau4
? La prova è quella giusta > p2_fau_ok
? La prova non c’entra > p2_fau_no
# p2_fau1
fausto: Dovevo fare dei conti. Qualcuno in quel cantiere i conti li deve pur fare.
> p2_fau
# p2_fau2
fausto/duro: Mio fratello ha sempre detto di no. A tutti. Anche quando perdevamo soldi ogni mese.
> p2_fau
# p2_fau3
serra: Dopo la telefonata delle cinque e mezza.
fausto: Naturalmente. Prima, che motivo avevo?
> p2_fau
# p2_fau4
[k1] serra/pensa: Levante. Un sole che sorge dal mare?
[k1] fausto/imbarazzo: Può darsi. Non guardo i disegni.
[!k1] fausto: Edilizia, terreni sul porto. Pagano subito, e in una notte come questa è l’unica cosa che conta.
> p2_fau
# p2_fau_no
+= e
+= x
[e>4] > p2_perso
fausto/rabbia: Mia nipote rischia la vita, e lei mi mostra questo?
[x=1] serra/pensa: Ha ragione. Mi interessa di più l’ordine in cui sono successe le cose.
[x>1] serra/pensa: Prima il riscatto, poi l’offerta. Così dice. Eppure i fax hanno un orologio.
> p2_fau
# p2_fau_ok
serra: L’offerta è uscita dal fax alle 15:52. Bianca è sparita alle 16:05, e il riscatto è arrivato alle 17:30.
fausto/paura: L’orologio di quel fax è sbagliato. È sempre stato sbagliato.
-
+ carla cx
carla/duro: No, signor Fausto. Lo rimetto io, ogni lunedì mattina. Spacca il minuto.
: Nella stanza si sente solo il frigorifero.
> p2_lav
# p2_lav
-
~ capo notte
+ galli dx duro
+ serra sx
: Le undici, ufficio di Galli. Bianca dorme sul divano del capo, sotto il cappotto del capo. Il capo parla piano, e gli costa moltissimo.
galli/duro: Il questore ha già un colpevole: il chitarrista senza soldi. Ditemi se ha ragione.
> p2_r1
# p2_r1
? Una chiamata dall’ufficio soci l’ha mandato via > p2_r2
? Era d’accordo con i rapitori > p2_r1b
? Bianca gli aveva detto di non venire > p2_r1c
? Non sapeva del cambio d’orario > p2_r1d
# p2_r1b
+= e
[e>4] > p2_perso
serra/pensa: No. Alle 16:12 entrava nel parcheggio dell’aeroporto. Chi è d’accordo non corre a prendere un norvegese che non c’è.
> p2_r1
# p2_r1c
+= e
[e>4] > p2_perso
serra/pensa: No. Nel messaggio c’era anche lui, e Bianca si aspettava di trovarlo.
> p2_r1
# p2_r1d
+= e
[e>4] > p2_perso
serra/pensa: No. Il messaggio di Bianca l’aveva ricevuto anche lui, la sera prima.
> p2_r1
# p2_r2
serra: Una voce dall’ufficio soci lo ha spedito all’aeroporto. Così alle quattro il posto era libero per il furgone.
galli/pensa: E tutto questo per mezzo milione?
> p2_r2q
# p2_r2q
? A far vendere il cantiere in una notte > p2_r3
? A pagare i debiti di Leo > p2_r2b
? Ai soldi, e basta > p2_r2c
? A vendicarsi di Renato > p2_r2d
# p2_r2b
+= e
[e>4] > p2_perso
serra/pensa: No. Leo a quell’ora comprava un anello in diciotto rate. E il nome Bibi non lo conosce.
> p2_r2q
# p2_r2c
+= e
[e>4] > p2_perso
serra/pensa: No. Se bastavano i soldi, non serviva qualcuno già pronto a comprare il cantiere.
> p2_r2q
# p2_r2d
+= e
[e>4] > p2_perso
serra/pensa: No. Al telefono nessun insulto, nessun rancore. Un prezzo e un’ora. È un affare.
> p2_r2q
# p2_r3
serra: Renato non avrebbe mai venduto. Ma di notte, con l’orologio che corre, avrebbe firmato qualsiasi cosa.
galli/duro: Un foglio, voglio. Un foglio che lo dimostri. Quale?
> p2_r3q
# p2_r3q
? L’offerta di Levante Sviluppo > p2_r4
? Il messaggio di Bianca > p2_r3b
? La multa di Leo > p2_r3c
? Lo scontrino dell’aeroporto > p2_r3d
# p2_r3b
+= e
[e>4] > p2_perso
serra/pensa: Il messaggio dice chi sapeva dell’orario, cioè tutti e quattro. Non basta a sceglierne uno.
> p2_r3q
# p2_r3c
+= e
[e>4] > p2_perso
serra/pensa: Quella dice soltanto dov’era Leo. E che parcheggia male.
> p2_r3q
# p2_r3d
+= e
[e>4] > p2_perso
serra/pensa: Quello salva Nevio. Per accusare qualcuno serve un’altra carta.
> p2_r3q
# p2_r4
serra: Il fax delle 15:52. Tredici minuti prima del rapimento c’era già pronta la soluzione.
galli/duro: E allora, chi?
> p2_chi
# p2_chi
? Fausto Morandi, lo zio > p2_vero
? Nevio, l’autista > p2_chib
? Leo Conti, il fidanzato > p2_chic
? Carla Dossi, la segretaria > p2_chid
# p2_chib
+= e
+= e
+= y
[y>1] > p2_perso
[e>4] > p2_perso
galli/duro: Nevio non ha le chiavi dell’ufficio soci e del cantiere non guadagna un chiodo. Ricominciate, piano.
> p2_chi
# p2_chic
+= e
+= e
+= y
[y>1] > p2_perso
[e>4] > p2_perso
galli/duro: Il questore sarebbe contento. Io no. Era dal gioielliere, e non sa che la chiamano Bibi.
> p2_chi
# p2_chid
+= e
+= e
+= y
[y>1] > p2_perso
[e>4] > p2_perso
galli/duro: La segretaria era dal notaio con Renato, dalle tre alle cinque. Chi telefonava dall’ufficio, il suo fantasma?
> p2_chi
# p2_vero
serra: Fausto. Sapeva dell’orario, sapeva il nome Bibi, ed era l’unico nell’ufficio soci.
galli/duro: Il fratello. Povero Renato.
-
~ salone notte
+ renato sx triste
+ fausto dx
: Mancano venti minuti a mezzanotte. Fausto spinge la penna verso il fratello.
fausto: Firma. Non c’è più tempo.
renato/duro: Hai ragione. Il tempo è finito. Bianca, vieni.
-
+ bianca cx
bianca: Ciao, zio.
: La penna cade, rotola fino al bordo del tavolo e si ferma contro la torta.
-
+ fausto cx triste
fausto/triste: Non doveva farsi niente. Me l’avevano giurato. Io dovevo solo dare un orario e un nome.
- fausto
+ fausto dx triste
+ serra sx
serra/duro: A chi?
fausto/paura: A quelli di Levante. Avevo dei debiti con loro. Hanno preparato tutto, anche il fax. È partito troppo presto.
= f2
: In fondo all’offerta c’è una firma di avvocato, Prandi, e un timbro: un sole che sorge dal mare.
= k2 1
> p2_f
# p2_perso
= k2 0
-
~ capo notte
+ galli cx rabbia
galli/rabbia: BASTA CON LE IPOTESI! Il questore vuole il chitarrista. Senza soldi, fidanzato di nascosto. Prendete lui.
-
~ salone notte
+ renato cx triste
[!lib] : A mezzanotte Bianca viene lasciata su una panchina della stazione. Sta bene, e conta le battute per non piangere.
[lib] : Bianca è a casa, avvolta in una coperta. Sta bene. Ma nessuno sa dire a Renato chi gliel’ha portata via, e se tornerà.
renato/triste: Ho firmato. Metà del cantiere. Mi hanno detto che avrei dormito tranquillo.
-
+ serra sx
+ molina dx
molina/triste: Leo è fuori. Il gioielliere si è presentato con lo scontrino. Dell’anello, ormai, sa tutta la città.
serra/duro: E chi ha organizzato tutto, stasera, cena in quella casa.
: Il caso si può riaprire dall’elenco delle puntate.
> p2_f
# p2_f
[k2] -
[k2] ~ chiosco notte
[k2] + molina sx
[k2] + serra dx
[k2] : La sera del concerto. Dal conservatorio arriva un violoncello, fino al molo. Molina ha il panino fermo a mezz’aria.
[k2] molina/sorride: Leo gliel’ha dato, l’anello. Nell’intervallo. Galli si è commosso, e ha dato la colpa al raffreddore.
[k2&k1] serra/pensa: Lanza aveva un debito con Levante. Fausto aveva un debito con Levante. Lo stesso sole, due volte.
[k2&!k1] serra/pensa: Un timbro con un sole. Una società che sa le cose prima che succedano.
[k2] molina/duro: E un telefono che squilla dieci minuti prima del nostro arrivo.
[k2] serra/duro: Quella è la cosa che mi piace di meno. Mangia. Ne parliamo quando siamo soli.
[k2] molina: Siamo soli.
[k2] serra: Quando siamo più soli.
? La prossima puntata > p3
`;
