// Tutti i legami usati dal gioco, scritti a mano e riletti. Ogni voce: parola-parola, e per opere e coppie la spiegazione.
export const TIPI = {
  s: { n: 'Sinonimi', d: 'Due parole che vogliono dire la stessa cosa.', e: ['svelto', 'veloce'] },
  c: { n: 'Contrari', d: 'Due parole di significato opposto.', e: ['alto', 'basso'] },
  a: { n: 'Anagramma', d: 'Le stesse lettere in un altro ordine.', e: ['trio', 'rito'] },
  l: { n: 'Cambio di una lettera', d: 'Uguali, tranne una lettera nella stessa posizione.', e: ['botte', 'notte'] },
  o: { n: 'Titolo', d: 'Insieme fanno pensare al titolo di un libro, un film, un’opera o un quadro.', e: ['guerra', 'pace'] },
  f: { n: 'Coppia famosa', d: 'Due nomi o due cose che si dicono sempre insieme.', e: ['ago', 'filo'] },
  p: { n: 'Parola composta', d: 'Una dopo l’altra formano una parola nuova.', e: ['porta', 'foglio'] },
};
export const CONTRARI = `alto-basso grande-piccolo caldo-freddo giorno-notte bianco-nero vero-falso ricco-povero vecchio-giovane antico-moderno duro-morbido dolce-amaro aperto-chiuso pieno-vuoto lungo-corto largo-stretto magro-grasso forte-debole presto-tardi vicino-lontano dentro-fuori sopra-sotto destra-sinistra nord-sud est-ovest amico-nemico amore-odio pace-guerra vita-morte vittoria-sconfitta guadagno-perdita inizio-fine nascita-morte ordine-caos ordine-disordine luce-buio salita-discesa entrata-uscita andata-ritorno partenza-arrivo domanda-risposta dare-avere comprare-vendere ridere-piangere aprire-chiudere salire-scendere accendere-spegnere vincere-perdere ricordare-dimenticare tacere-parlare dritto-storto asciutto-bagnato allegro-triste bello-brutto buono-cattivo pulito-sporco facile-difficile leggero-pesante veloce-lento coraggio-paura silenzio-rumore estate-inverno alba-tramonto cielo-terra sapienza-ignoranza verità-bugia assente-presente ospite-padrone maggioranza-minoranza massimo-minimo avaro-generoso pigro-attivo sano-malato crudo-cotto liscio-ruvido curvo-dritto attacco-difesa premio-castigo colpevole-innocente ottimista-pessimista sincero-bugiardo dispari-pari singolare-plurale credito-debito interno-esterno superiore-inferiore primo-ultimo sempre-mai tutto-niente qui-là molto-poco avanti-indietro pregio-difetto vizio-virtù fortuna-sfortuna gioia-dolore libertà-prigionia abbondanza-carestia timido-sfacciato raro-comune fertile-arido dilatare-restringere montare-smontare promosso-bocciato prosa-poesia sveglio-addormentato profondo-superficiale nobile-plebeo fresco-stantio saggio-stolto umile-superbo positivo-negativo concavo-convesso acceso-spento fedele-traditore assolvere-condannare costruire-demolire alleato-avversario verticale-orizzontale sole-ombra dritto-rovescio cominciare-finire`;
export const SINONIMI = `svelto-veloce casa-abitazione strada-via viso-faccia insegnante-maestro medico-dottore auto-macchina aereo-velivolo gatto-micio asino-somaro maiale-porco nave-bastimento treno-convoglio barca-scialuppa bara-feretro regalo-dono errore-sbaglio paura-timore gioia-felicità rabbia-collera guerra-conflitto battaglia-scontro ladro-furfante prigione-carcere poliziotto-agente cibo-alimento pranzo-desinare vestito-abito calzature-scarpe soldi-denaro paga-stipendio lavoro-mestiere viaggio-tragitto compito-incarico aiuto-soccorso consiglio-suggerimento litigio-diverbio fretta-premura pigro-indolente furbo-astuto stupido-sciocco matto-folle stanco-affaticato triste-malinconico felice-contento famoso-celebre bravo-abile buio-oscurità fuoco-incendio vento-brezza pioggia-acquazzone fango-melma bosco-foresta collina-altura cima-vetta riva-sponda sentiero-viottolo sasso-pietra buca-fossa grotta-caverna campo-podere contadino-agricoltore bambino-fanciullo vecchio-anziano moglie-consorte capo-comandante re-sovrano popolo-gente villaggio-borgo fine-termine metà-mezzo pezzo-frammento insieme-gruppo elenco-lista prezzo-costo guadagno-profitto dolore-male malattia-morbo ferita-lesione rumore-chiasso grido-urlo parola-vocabolo racconto-novella bugia-menzogna segreto-mistero scommessa-puntata spettacolo-rappresentazione palcoscenico-ribalta danza-ballo gara-competizione vincitore-campione coltello-pugnale fucile-schioppo lampada-lume sedia-seggiola letto-giaciglio tappeto-stuoia coperta-plaid piatto-pietanza bicchiere-calice bottiglia-fiasco matrimonio-nozze desiderio-voglia inganno-truffa rifugio-riparo naso-proboscide pancia-ventre stomaco-ventriglio chioma-capelli cammino-percorso ira-furore malinconia-tristezza onestà-rettitudine salvare-soccorrere chiedere-domandare guardare-osservare camminare-passeggiare cadere-precipitare mandare-spedire nascondere-celare rubare-sottrarre rompere-spezzare cucire-rammendare orma-impronta alba-aurora crepuscolo-tramonto`;
// opere: titolo, che cos'è e di chi
export const OPERE = `guerra-pace|«Guerra e pace», romanzo di Lev Tolstoj
delitto-castigo|«Delitto e castigo», romanzo di Fëdor Dostoevskij
rosso-nero|«Il rosso e il nero», romanzo di Stendhal
orgoglio-pregiudizio|«Orgoglio e pregiudizio», romanzo di Jane Austen
ragione-sentimento|«Ragione e sentimento», romanzo di Jane Austen
vecchio-mare|«Il vecchio e il mare», romanzo di Ernest Hemingway
nome-rosa|«Il nome della rosa», romanzo di Umberto Eco
cime-tempestose|«Cime tempestose», romanzo di Emily Brontë
coscienza-Zeno|«La coscienza di Zeno», romanzo di Italo Svevo
barone-rampante|«Il barone rampante», romanzo di Italo Calvino
visconte-dimezzato|«Il visconte dimezzato», romanzo di Italo Calvino
cavaliere-inesistente|«Il cavaliere inesistente», romanzo di Italo Calvino
luna-falò|«La luna e i falò», romanzo di Cesare Pavese
gita-faro|«Gita al faro», romanzo di Virginia Woolf
addio-armi|«Addio alle armi», romanzo di Ernest Hemingway
uomini-topi|«Uomini e topi», romanzo di John Steinbeck
piccolo-principe|«Il piccolo principe», racconto di Antoine de Saint-Exupéry
isola-tesoro|«L’isola del tesoro», romanzo di Robert Louis Stevenson
libro-giungla|«Il libro della giungla», racconti di Rudyard Kipling
cuore-tenebra|«Cuore di tenebra», romanzo di Joseph Conrad
fattoria-animali|«La fattoria degli animali», romanzo di George Orwell
signore-mosche|«Il signore delle mosche», romanzo di William Golding
amore-colera|«L’amore ai tempi del colera», romanzo di Gabriel García Márquez
casa-spiriti|«La casa degli spiriti», romanzo di Isabel Allende
lettera-scarlatta|«La lettera scarlatta», romanzo di Nathaniel Hawthorne
deserto-Tartari|«Il deserto dei Tartari», romanzo di Dino Buzzati
personaggi-autore|«Sei personaggi in cerca d’autore», dramma di Luigi Pirandello
lessico-famigliare|«Lessico famigliare», romanzo di Natalia Ginzburg
solitudine-numeri|«La solitudine dei numeri primi», romanzo di Paolo Giordano
ombra-vento|«L’ombra del vento», romanzo di Carlos Ruiz Zafón
conte-Montecristo|«Il conte di Montecristo», romanzo di Alexandre Dumas
tre-moschettieri|«I tre moschettieri», romanzo di Alexandre Dumas
padri-figli|«Padri e figli», romanzo di Ivan Turgenev
giardino-ciliegi|«Il giardino dei ciliegi», dramma di Anton Čechov
casa-bambola|«Casa di bambola», dramma di Henrik Ibsen
affinità-elettive|«Le affinità elettive», romanzo di Johann Wolfgang von Goethe
fiori-male|«I fiori del male», poesie di Charles Baudelaire
foglie-erba|«Foglie d’erba», poesie di Walt Whitman
Gerusalemme-liberata|«Gerusalemme liberata», poema di Torquato Tasso
Orlando-furioso|«Orlando furioso», poema di Ludovico Ariosto
promessi-sposi|«I promessi sposi», romanzo di Alessandro Manzoni
divina-commedia|«Divina Commedia», poema di Dante Alighieri
canne-vento|«Canne al vento», romanzo di Grazia Deledda
cuore-cane|«Cuore di cane», romanzo di Michail Bulgakov
anime-morte|«Le anime morte», romanzo di Nikolaj Gogol’
notti-bianche|«Le notti bianche», racconto di Fëdor Dostoevskij
Cristo-Eboli|«Cristo si è fermato a Eboli», libro di Carlo Levi
giorno-civetta|«Il giorno della civetta», romanzo di Leonardo Sciascia
ossi-seppia|«Ossi di seppia», poesie di Eugenio Montale
allegria-naufragi|«Allegria di naufragi», poesie di Giuseppe Ungaretti
mille-notte|«Le mille e una notte», raccolta di novelle orientali
bella-bestia|«La bella e la bestia», fiaba
brutto-anatroccolo|«Il brutto anatroccolo», fiaba di Hans Christian Andersen
principessa-pisello|«La principessa sul pisello», fiaba di Hans Christian Andersen
soldatino-stagno|«Il soldatino di stagno», fiaba di Hans Christian Andersen
imperatore-vestiti|«I vestiti nuovi dell’imperatore», fiaba di Hans Christian Andersen
gatto-stivali|«Il gatto con gli stivali», fiaba di Charles Perrault
rosso-Cappuccetto|«Cappuccetto Rosso», fiaba
sogno-estate|«Sogno di una notte di mezza estate», commedia di William Shakespeare
mercante-Venezia|«Il mercante di Venezia», dramma di William Shakespeare
bisbetica-domata|«La bisbetica domata», commedia di William Shakespeare
rumore-nulla|«Molto rumore per nulla», commedia di William Shakespeare
malato-immaginario|«Il malato immaginario», commedia di Molière
cantatrice-calva|«La cantatrice calva», commedia di Eugène Ionesco
servitore-padroni|«Il servitore di due padroni», commedia di Carlo Goldoni
berretto-sonagli|«Il berretto a sonagli», commedia di Luigi Pirandello
miseria-nobiltà|«Miseria e nobiltà», commedia di Eduardo Scarpetta
Natale-Cupiello|«Natale in casa Cupiello», commedia di Eduardo De Filippo
flauto-magico|«Il flauto magico», opera di Wolfgang Amadeus Mozart
barbiere-Siviglia|«Il barbiere di Siviglia», opera di Gioachino Rossini
gazza-ladra|«La gazza ladra», opera di Gioachino Rossini
italiana-Algeri|«L’italiana in Algeri», opera di Gioachino Rossini
cavalleria-rusticana|«Cavalleria rusticana», opera di Pietro Mascagni
forza-destino|«La forza del destino», opera di Giuseppe Verdi
ballo-maschera|«Un ballo in maschera», opera di Giuseppe Verdi
elisir-amore|«L’elisir d’amore», opera di Gaetano Donizetti
nozze-Figaro|«Le nozze di Figaro», opera di Wolfgang Amadeus Mozart
pescatori-perle|«I pescatori di perle», opera di Georges Bizet
vedova-allegra|«La vedova allegra», operetta di Franz Lehár
lago-cigni|«Il lago dei cigni», balletto di Pëtr Il’ič Čajkovskij
quattro-stagioni|«Le quattro stagioni», concerti di Antonio Vivaldi
carnevale-animali|«Il carnevale degli animali», suite di Camille Saint-Saëns
quadri-esposizione|«Quadri di un’esposizione», suite di Modest Musorgskij
volo-calabrone|«Il volo del calabrone», di Nikolaj Rimskij-Korsakov
sagra-primavera|«La sagra della primavera», balletto di Igor Stravinskij
Danubio-blu|«Sul bel Danubio blu», valzer di Johann Strauss figlio
dolce-vita|«La dolce vita», film di Federico Fellini
prova-orchestra|«Prova d’orchestra», film di Federico Fellini
ladri-biciclette|«Ladri di biciclette», film di Vittorio De Sica
miracolo-Milano|«Miracolo a Milano», film di Vittorio De Sica
via-vento|«Via col vento», romanzo di Margaret Mitchell e film
pugno-dollari|«Per un pugno di dollari», film di Sergio Leone
finestra-cortile|«La finestra sul cortile», film di Alfred Hitchcock
silenzio-innocenti|«Il silenzio degli innocenti», film di Jonathan Demme
ali-libertà|«Le ali della libertà», film di Frank Darabont
miglio-verde|«Il miglio verde», film di Frank Darabont
nido-cuculo|«Qualcuno volò sul nido del cuculo», film di Miloš Forman
pianeta-scimmie|«Il pianeta delle scimmie», film di Franklin J. Schaffner
signore-anelli|«Il Signore degli Anelli», romanzo di J. R. R. Tolkien
grande-bellezza|«La grande bellezza», film di Paolo Sorrentino
pane-tulipani|«Pane e tulipani», film di Silvio Soldini
albero-zoccoli|«L’albero degli zoccoli», film di Ermanno Olmi
soliti-ignoti|«I soliti ignoti», film di Mario Monicelli
armata-Brancaleone|«L’armata Brancaleone», film di Mario Monicelli
riso-amaro|«Riso amaro», film di Giuseppe De Santis
tempi-moderni|«Tempi moderni», film di Charlie Chaplin
luci-ribalta|«Luci della ribalta», film di Charlie Chaplin
febbre-oro|«La febbre dell’oro», film di Charlie Chaplin
quarto-potere|«Quarto potere», film di Orson Welles
mezzogiorno-fuoco|«Mezzogiorno di fuoco», film di Fred Zinnemann
ombre-rosse|«Ombre rosse», film di John Ford
arancia-meccanica|«Arancia meccanica», film di Stanley Kubrick
odissea-spazio|«2001: Odissea nello spazio», film di Stanley Kubrick
orizzonti-gloria|«Orizzonti di gloria», film di Stanley Kubrick
colazione-Tiffany|«Colazione da Tiffany», film di Blake Edwards
vacanze-romane|«Vacanze romane», film di William Wyler
viale-tramonto|«Viale del tramonto», film di Billy Wilder
attimo-fuggente|«L’attimo fuggente», film di Peter Weir
stanza-figlio|«La stanza del figlio», film di Nanni Moretti
caro-diario|«Caro diario», film di Nanni Moretti
battaglia-Algeri|«La battaglia di Algeri», film di Gillo Pontecorvo
morte-Venezia|«Morte a Venezia», racconto di Thomas Mann e film di Luchino Visconti
porto-nebbie|«Il porto delle nebbie», film di Marcel Carné
settimo-sigillo|«Il settimo sigillo», film di Ingmar Bergman
posto-fragole|«Il posto delle fragole», film di Ingmar Bergman
ultimo-imperatore|«L’ultimo imperatore», film di Bernardo Bertolucci
fuga-Alcatraz|«Fuga da Alcatraz», film di Don Siegel
guerre-stellari|«Guerre stellari», film di George Lucas
ritorno-futuro|«Ritorno al futuro», film di Robert Zemeckis
incontri-ravvicinati|«Incontri ravvicinati del terzo tipo», film di Steven Spielberg
fronte-porto|«Fronte del porto», film di Elia Kazan
gioventù-bruciata|«Gioventù bruciata», film di Nicholas Ray
arsenico-merletti|«Arsenico e vecchi merletti», film di Frank Capra
sesto-senso|«Il sesto senso», film di M. Night Shyamalan
fabbrica-cioccolato|«La fabbrica di cioccolato», romanzo di Roald Dahl
re-leone|«Il re leone», film d’animazione della Disney
notte-stellata|«Notte stellata», quadro di Vincent van Gogh
mangiatori-patate|«I mangiatori di patate», quadro di Vincent van Gogh
nascita-Venere|«Nascita di Venere», quadro di Sandro Botticelli
persistenza-memoria|«La persistenza della memoria», quadro di Salvador Dalí
giudizio-universale|«Giudizio universale», affresco di Michelangelo
scuola-Atene|«Scuola di Atene», affresco di Raffaello
dama-ermellino|«Dama con l’ermellino», quadro di Leonardo da Vinci
ultima-cena|«Ultima Cena», pittura murale di Leonardo da Vinci
canestra-frutta|«Canestra di frutta», quadro di Caravaggio
zattera-Medusa|«La zattera della Medusa», quadro di Théodore Géricault
quarto-stato|«Il quarto stato», quadro di Giuseppe Pellizza da Volpedo
ronda-notte|«La ronda di notte», quadro di Rembrandt
colazione-erba|«La colazione sull’erba», quadro di Édouard Manet
ragazza-orecchino|«Ragazza con l’orecchino di perla», quadro di Jan Vermeer`;
export const COPPIE = `Romolo-Remo|I gemelli della fondazione di Roma
Caino-Abele|I figli di Adamo ed Eva
Adamo-Eva|I primi abitanti dell’Eden
Dante-Beatrice|Il poeta e la donna amata
Petrarca-Laura|Il poeta e la donna cantata nel «Canzoniere»
Stanlio-Ollio|La coppia comica
Tom-Jerry|Il gatto e il topo dei cartoni animati
Sansone-Dalila|Nella Bibbia, Dalila gli fa tagliare i capelli
Davide-Golia|Nella Bibbia, il pastore che abbatte il gigante
Ulisse-Penelope|Marito e moglie, nell’«Odissea»
Paolo-Francesca|Gli amanti dell’«Inferno» di Dante
Renzo-Lucia|I promessi sposi
Romeo-Giulietta|Gli innamorati di Verona
Otello-Desdemona|Marito e moglie nella tragedia di Shakespeare
Orfeo-Euridice|Nel mito, Orfeo scende nell’Ade a riprenderla
Bonnie-Clyde|I due rapinatori americani
Hansel-Gretel|I fratelli della casetta di marzapane
Cesare-Bruto|Il dittatore e uno dei congiurati
Achille-Patroclo|Gli amici dell’«Iliade»
Dedalo-Icaro|Padre e figlio, con le ali di cera
Pinocchio-Geppetto|Il burattino e chi l’ha costruito
Holmes-Watson|L’investigatore e il dottore
Robinson-Venerdì|I due dell’isola
Lancillotto-Ginevra|Il cavaliere e la regina
Castore-Polluce|I Dioscuri
gatto-volpe|I due imbroglioni di «Pinocchio»
cane-gatto|I due che non vanno d’accordo
gatto-topo|Chi caccia e chi scappa
sale-pepe|I condimenti sulla tavola
olio-aceto|I condimenti dell’insalata
ago-filo|Per cucire
chiave-serratura|Una entra nell’altra
carta-penna|Per scrivere
arco-freccia|L’arma e ciò che scocca
coltello-forchetta|Le posate
martello-incudine|Gli attrezzi del fabbro
usi-costumi|Gli usi e costumi di un popolo
armi-bagagli|Partire armi e bagagli
anima-corpo|Darsi anima e corpo
sole-luna|Uno di giorno, l’altra di notte
cielo-terra|Muovere cielo e terra
acqua-sapone|Per lavarsi, o per dire semplice
pane-burro|La merenda
cacio-pepe|La pasta alla romana
prosciutto-melone|Il piatto dell’estate
fragole-panna|Il dolce di primavera
baci-abbracci|Il saluto alla fine di una lettera
lacrime-sangue|Costare lacrime e sangue
botta-risposta|Una botta e risposta
causa-effetto|Il legame di causa ed effetto
lampo-tuono|Prima si vede, poi si sente
fischi-fiaschi|Prendere fischi per fiaschi
lucciole-lanterne|Prendere lucciole per lanterne
guardie-ladri|Il gioco dei bambini
testa-croce|Le due facce della moneta
bastone-carota|Il modo di convincere, tra castigo e premio
fumo-arrosto|Tanto fumo e poco arrosto
uovo-gallina|Chi è nato prima?
cicala-formica|La favola di Esopo
lepre-tartaruga|La favola di Esopo
lupo-agnello|La favola di Fedro
volpe-uva|La favola di Esopo
corvo-formaggio|La favola del corvo che apre il becco
vitto-alloggio|Vitto e alloggio
ferro-fuoco|Mettere a ferro e fuoco
furto-scasso|Furto con scasso
capo-coda|Non avere né capo né coda
occhio-dente|Occhio per occhio, dente per dente
pentola-coperchio|Uno sopra l’altra
piede-porco|L’attrezzo dello scassinatore, il piede di porco
rose-spine|Non c’è una senza l’altra
fulmine-sereno|Un fulmine a ciel sereno
torre-Pisa|La torre che pende
tarallucci-vino|Finire a tarallucci e vino
pizza-birra|La cena del sabato
latte-miele|Il paese dove scorrono latte e miele
mamma-papà|I genitori
nonno-nonna|I genitori dei genitori
zio-zia|I fratelli dei genitori
re-regina|Sul trono e sulla scacchiera
marito-moglie|Chi è unito in matrimonio
falce-martello|Il simbolo della bandiera rossa
Cip-Ciop|Gli scoiattoli dei cartoni animati
scopa-paletta|Per raccogliere la polvere
dadi-bulloni|Per stringere, con la chiave inglese
secchiello-paletta|Per giocare sulla sabbia
braccio-ferro|La sfida di forza, il braccio di ferro
bue-asinello|Nella capanna del presepe
pecora-lupo|Uno si traveste dall’altra
toro-torero|I due dell’arena
cappa-spada|I film di cappa e spada
scettro-corona|I segni del re
Tizio-Caio|Nomi di chi non si vuole nominare
Scilla-Cariddi|I mostri dello stretto
alfa-omega|La prima e l’ultima lettera greca`;
// parole che si uniscono: prima-seconda
export const COMPOSTE = `capo-stazione capo-lavoro capo-giro capo-linea capo-luogo capo-danno capo-treno capo-famiglia capo-classe porta-foglio porta-chiavi porta-cenere porta-fortuna porta-bagagli porta-lettere porta-ombrelli porta-finestra porta-voce sotto-marino sotto-passo sotto-scala sotto-terra sotto-bosco sotto-titolo gira-sole gira-mondo giro-tondo arco-baleno ferro-via terra-ferma terra-cotta banco-nota salva-gente salva-danaio spazza-neve spazza-camino cassa-forte cassa-panca piano-forte piano-terra mezzo-giorno mezza-notte mezza-luna tosta-pane apri-scatole guarda-roba guarda-boschi guarda-linee asciuga-mano aspira-polvere attacca-panni para-fulmine para-urti para-cadute para-vento para-petto para-sole para-brezza gratta-cielo batti-cuore batti-becco batti-panni bene-stare buon-gusto contro-senso contro-luce contro-mano contro-piede franco-bollo alto-piano alto-parlante altro-ieri basso-rilievo campo-santo chiaro-scuro dormi-veglia mal-umore mal-tempo madre-perla madre-patria mano-scritto mano-dopera palco-scenico pelle-rossa pesce-spada pesce-cane pesce-martello retro-scena retro-bottega sali-scendi senza-tetto spaventa-passeri stuzzica-denti taglia-carte taglia-erba tira-molla torna-conto acqua-vite acqua-santiera agro-dolce cava-tappi croce-via rompi-capo rompi-ghiaccio rompi-scatole ficca-naso guasta-feste grano-turco mille-piedi mille-foglie passa-porto passa-tempo passa-parola passa-montagna porto-gallo pianta-grane perdi-giorno schiaccia-noci schiaccia-sassi lava-piatti lava-stoviglie lungo-mare lungo-lago mare-moto terre-moto oltre-mare punta-spilli scaccia-pensieri scioglie-lingua segna-libro segna-posto segna-punti scalda-bagno tele-visione vice-preside volta-faccia fuori-legge fuori-gioco fuori-strada fuori-classe via-letto sci-volo astro-nave auto-grafo auto-strada auto-gol auto-ritratto corri-mano marcia-piede para-dosso caccia-vite copri-letto copri-fuoco fermo-posta pungi-topo reggi-mento reggi-libri trita-carne bacia-mano lancia-fiamme lancia-razzi monta-carichi porta-bandiera`;
export const ANAGRAMMI = `donna-danno verso-servo loro-orlo cento-conte nome-meno caso-cosa sapere-pesare anno-nano insetto-sentito reparto-portare porta-prato torta-ratto corte-certo mese-seme padre-preda rispetto-prestito moglie-meglio evento-Veneto mela-male metro-morte alto-lato marea-amare passera-passare rapire-aprire netto-notte setta-testa recare-creare torace-creato erbe-bere serpente-presente nastro-strano resa-sera palco-colpa mentire-termine siero-serio pazzia-piazza regia-agire meta-tema tentazione-attenzione tassare-stasera arco-caro marito-mirato perfetto-prefetto sacco-casco altare-realtà cranio-carino cena-cane drago-grado gestore-segreto passero-sposare noto-tono repubblica-pubblicare guarire-giurare cabina-bianca cartone-contare laccio-calcio trionfo-fornito attore-teatro gelato-legato vena-nave rame-mare sorso-rosso ripresa-sparire resto-sorte regalo-regola capro-parco circo-ricco barella-ballare pane-pena anima-mania denaro-donare concerto-concreto merito-timore fiore-fiero cima-mica sigaretta-strategia lotteria-titolare voglia-vaglio impero-premio roccia-carico senato-onesta ferrovia-favorire colazione-locazione motore-remoto vela-leva naso-sano cubo-buco ricetta-attrice torre-retro isola-asilo strega-strage trascinare-incastrare gola-lago estraneo-senatore preside-spedire nodo-dono altrove-voltare carrello-crollare frase-sfera tosse-sesto corsa-sacro pozione-opzione pasto-posta allegria-galleria gaio-agio tenero-eterno trio-rito calore-corale impasto-imposta patria-pirata cattiveria-creatività rivale-virale insalata-analista orto-toro fogna-fango dentista-distante grano-ragno mancia-manica ascolto-costola recinto-incerto balena-banale portiera-rapitore tornado-rotonda palmo-lampo cauto-acuto teorico-erotico valanga-lavagna soia-oasi Roma-amor mora-ramo arpa-rapa`;
export const CAMBI = `botte-notte pesca-pesce gatto-ratto cane-pane letto-lento ponte-monte barca-banca porto-porco sale-sole fuoco-cuoco tetto-petto letto-petto rana-lana rana-tana luna-lana naso-vaso mosca-mossa collo-pollo pollo-bollo pasta-posta torta-porta testa-festa neve-nave note-noce noce-voce luce-duce volpe-colpe colpo-corpo corvo-corpo pino-vino lino-pino filo-file fila-pila pila-pala pala-sala palo-polo polo-molo mulo-muro moro-toro toro-foro moto-voto nido-lido viso-vino riso-viso tana-tara pera-cera cera-sera sera-seta zucca-mucca stella-stalla bocca-rocca tocco-tacco tacco-sacco scala-scalo sposa-spesa spina-spiga ombra-ombre campo-lampo cassa-tassa tazza-pazza piatto-pianto pianta-pianto quadro-quadri corsa-borsa borsa-morsa mensa-menta menta-lenta tenda-benda benda-banda banda-bando treno-freno grillo-brillo trillo-grillo giglio-miglio figlio-foglio figlio-giglio paglia-maglia paglia-taglia maglia-taglia orso-orto orso-orzo orto-otto torto-porto lato-lago gallo-callo ballo-gallo bello-bella ballo-bullo legno-regno regno-segno legno-segno bagno-ragno frate-frase crema-trema trama-trema treccia-freccia breccia-freccia braccio-braccia caccia-faccia faccia-fascia lancia-mancia barba-barca balla-palla bolla-colla colla-culla polpo-colpo polpo-polso rospo-raspo vento-lento vento-cento mento-vento sedia-sedie patto-gatto matto-gatto dente-gente gente-mente mente-monte lente-dente lente-gente fossa-mossa rosso-rospo dosso-rosso basso-tasso tasso-sasso masso-tasso passo-basso passo-pasto pasto-tasto zio-zia bacca-vacca vacca-vasca vasca-tasca capra-copra cerro-ferro verme-ferme fermo-ferro forno-corno serra-terra gonna-donna donna-nonna nonno-sonno panna-canna canna-manna penna-panna penna-renna benna-penna calza-balza calza-calma palma-calma salsa-balsa salto-malto malto-molto salto-saldo saldo-caldo caldo-baldo moglie-doglie foglie-voglie soglia-foglia voglia-foglia pista-lista vista-pista lista-vista costa-posta sosta-costa pietra-pietre limone-timone`;
// altri legami veri, che negli schemi compaiono solo come false piste
export const ALTRI = `s|marito-consorte
c|lento-svelto
c|coraggio-timore
c|bene-male
c|inizio-termine
f|rosa-spina|Non c’è rosa senza spine
f|rosa-spine|Non c’è rosa senza spine
f|madre-padre|I genitori
f|carne-pesce|Non essere né carne né pesce
f|gatto-ratto|Chi caccia e chi scappa`;
