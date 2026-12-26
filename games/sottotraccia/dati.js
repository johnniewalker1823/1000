// Definizioni di Sottotraccia: tutte scritte per questo gioco. Una per riga:
// SOLUZIONE | definizione a pezzi | come si costruisce | la frase in italiano, letta così com'è | note (chiave testo; …)
// pezzi: <d …> definizione, <i …> segnale, <1 …> <2 …> materiale, <c …> parola che accosta i pezzi, <l …> cerniera fra le due metà
// costruzione: 1 = le lettere del pezzo · 1=xx = un'altra parola che vuol dire quello · + accosta · ana rev hid ini fin dis tes cod cuo in sub hom pal dd cd lit
// Regole: analisi.js le controlla lettera per lettera (node games/sottotraccia/prova.mjs).
export const SCHEMI = [
  { id: 'a1', liv: 0, n: 5, s: '...../.#.#./...../.#.#./.....', d: `
SHARE|<d Split> <1 hares> <i running wild>|ana.i(1)|Lepri divise che corrono all’impazzata|d dividere, spartire
ALONG|<d Down> <1 a> <2 pine>|1+2=long|Giù da un pino|2 pine, oltre che pino, è «desiderare molto»: to long;d lungo: walk down the street, walk along the street
TREAT|<1 Care for> <2 something nice to eat>|dd(1,2)|Interesse per qualcosa di buono da mangiare|1 curare, detto di un medico: to treat;2 una cosa buona, un piccolo lusso: a treat;d curare; cosa buona
START|<d Begin> <1 street> <2 painting>|1=st+2=art|Comincia la pittura di strada|1 sulle targhe street si abbrevia St;2 la pittura è un’arte: art;d cominciare
ALONE|<1 A> <2 learner><c ,> <3 one> <d without company>|1+2=l+3|Chi impara, senza compagnia|2 la L di chi impara a guidare, learner;d da solo, da sola
EIGHT|<i Topless> <1 burden> <l for> <d rowing crew>|tes.i(1=weight)|Un peso senza cima per l’equipaggio di canottaggio|1 un peso, un carico: weight;d otto, e nel canottaggio la barca da otto` },
  { id: 'a2', liv: 0, n: 5, s: '...../.#.#./...../.#.#./.....', d: `
LIGHT|<1 Lamp> <l that’s> <2 easy to carry>|dd(1,2)|Una lampada facile da portare|1 una luce: a light;2 leggero: light;d luce; leggero
AWAKE|<1 A> <2 funeral party> <d not asleep>|1+2=wake|Una veglia funebre che non dorme|2 la veglia, o il ritrovo dopo un funerale: wake;d sveglio
THERE|<d In that place>, <i some> <1 other exits>|hid.i(1)|In quel posto, qualche altra uscita|d là, in quel posto
LEAST|<1 Tales> <i retold> <l in> <d the smallest amount>|ana.i(1)|Racconti ripetuti nella quantità più piccola|d il meno, la quantità minima
GRADE|<d Class> <1 raged> <i uncontrollably>|ana.i(1)|La classe s’infuriò senza controllo|d grado, livello; negli Stati Uniti la classe di scuola
THEME|<1 The> <2 writer><l ’s> <d subject>|1+2=me|L’argomento di chi scrive|2 chi scrive la definizione parla di sé: me;d tema, argomento` },
  { id: 'a3', liv: 0, n: 5, s: '...../.#.#./...../.#.#./.....', d: `
RIGHT|<d Proper> <1 ceremony>, <i we hear>|hom.i(1=rite)|Una vera cerimonia, sentiamo|1 un rito, una cerimonia: rite;d giusto, corretto
FLAME|<d Fire> <1 left> <i in> <2 glory>|in.i(1=l,2=fame)|Fuoco lasciato nella gloria|1 left, sinistra, si abbrevia L;2 la gloria, la celebrità: fame;d fiamma
RIDER|<d Jockey> <i in> <1 horrid error>|hid.i(1)|Un fantino in un errore orribile|d chi va a cavallo
REFER|<d Send for advice>, <i coming and going>|pal.i|Mandare a chiedere consiglio, andando e venendo|d indirizzare a qualcuno, rimandare
GRAND|<1 Great> <2 piano>|dd(1,2)|Un gran bel pianoforte|1 grandioso, magnifico: grand;2 il pianoforte a coda si chiama grand;d grandioso; pianoforte a coda
THEIR|<d Those people’s> <i part of> <1 the Irish>|hid.i(1)|La parte degli irlandesi che spetta a quelle persone|d loro, di quelle persone` },
  { id: 'a4', liv: 0, n: 5, s: '...../.#.#./...../.#.#./.....', d: `
PAINT|<1 Suffering> <c before> <2 time> <l to> <d decorate>|1=pain+2=t|Soffrire prima del momento di decorare|1 il dolore: pain;2 time si abbrevia T;d dipingere, imbiancare
TENSE|<1 Teens> <i troubled> <l and> <d stressed>|ana.i(1)|Adolescenti con problemi e sotto stress|d teso, nervoso
HORSE|<1 Husky>, <i we hear>, <l is> <d another animal>|hom.i(1=hoarse)|L’husky, sentiamo, è un altro animale|1 husky è un cane, ma anche «con la voce roca»: hoarse;d cavallo
PITCH|<1 Quiet> <2 desire> <l to> <d throw>|1=p+2=itch|Un desiderio tranquillo di lanciare|1 in musica piano si scrive p: quiet;2 una gran voglia, come un prurito: itch;d lanciare
INNER|<d Central> <1 meal> <i without starter>|tes.i(1=dinner)|Un pasto del centro senza antipasto|1 il pasto principale: dinner;i starter è l’antipasto, ma anche la prima lettera: via la D;d interno, più vicino al centro
THESE|<d The ones here> <l are> <i part of> <1 the sea>|hid.i(1)|Quelli che stanno qui fanno parte del mare|d questi, queste` },
  { id: 'a5', liv: 0, n: 5, s: '...../.#.#./...../.#.#./.....', d: `
STORE|<d Shop> <1 floor> <i not quite finished>|cod.i(1=storey)|Il pavimento del negozio non è ancora finito|1 floor è il pavimento, ma anche il piano di un edificio: storey;d negozio
USHER|<d Show to a seat> <2 that woman> <c after> <1 us>|1+2=her|Accompagna al posto quella donna dopo di noi|2 quella donna, lei: her;d accompagnare al posto, come a teatro
FORTH|<d Out> <1 after third>, <i we hear>|hom.i(1=fourth)|Fuori dopo il terzo, sentiamo|1 dopo il terzo viene il quarto: fourth;d fuori, avanti: go forth, uscire
STUFF|<1 Cram> <2 things>|dd(1,2)|Ammassare cose|1 riempire a forza: to stuff;2 roba: stuff;d riempire; roba
OTHER|<1 Annoy>, <i losing head>: <l that’s> <d different>|tes.i(1=bother)|Dare fastidio perdendo la testa: è un’altra cosa|1 dare fastidio: to bother;d altro, diverso
EARTH|<1 Heart> <i transplant> <l for> <d planet>|ana.i(1)|Un trapianto di cuore per il pianeta|d la Terra` },
  { id: 'b1', liv: 1, n: 7, s: '...#.../.#.#.#./......./.#.#.#./......./.#.#.#./...#...', d: `
FEE|<i Part of> <1 coffee> <d charge>|hid.i(1)|Una parte del prezzo del caffè|d tariffa, compenso
POP|<1 Father><l ’s> <2 music>|dd(1,2)|La musica di papà|1 papà, alla buona: pop;2 un tipo di musica: pop;d papà; musica pop
RESTORE|<1 Concerning> <2 shop> <d repair>|1=re+2=store|Riguardo alla riparazione del negozio|1 nelle lettere d’affari Re: vuol dire «riguardo a»;2 un negozio: store;d restaurare, riparare
AWESOME|<d Wonderful> <i transformation of> <1 same woe>|ana.i(1)|Splendida trasformazione della stessa sventura|d magnifico, impressionante
MAN|<1 Staff> <2 island>|dd(1,2)|L’isola del personale|1 fornire il personale: to man;2 l’isola di Man, fra Inghilterra e Irlanda: Man;d fornire personale; isola di Man
EAT|<d Consume> <1 tea> <i brewed>|ana.i(1)|Bere il tè preparato|d mangiare
FIREARM|<1 Sack> <2 member> <l for> <d weapon>|1=fire+2=arm|Licenziare un membro per un’arma|1 sack è un sacco, ma anche licenziare: to fire;2 un membro del corpo, il braccio: arm;d arma da fuoco
EASTERN|<1 Time for eggs> <c and> <2 noodles>, <i initially> <d from Asia>|1=easter+ini.i(2)|L’ora delle uova e delle tagliatelle, venute dall’Asia|1 il tempo delle uova (di cioccolato) è Pasqua: Easter;d orientale
PROMOTE|<d Advertise> <1 for> <2 speck of dust>|1=pro+2=mote|Fare pubblicità per un granello di polvere|1 a favore di: pro;2 un granello di polvere: mote;d promuovere, fare pubblicità
PRESENT|<1 Here> <l is> <2 a gift>|dd(1,2)|Ecco un regalo|1 qui, presente all’appello: present;2 un regalo: a present;d presente; regalo` },
  { id: 'b2', liv: 1, n: 7, s: '......./.#.#.#./......./.#.#.#./......./.#.#.#./.......', d: `
CONTENT|<1 Happy> <l with> <2 what’s inside>|dd(1,2)|Felice di quello che c’è dentro|1 contento: content;2 quello che c’è dentro, il contenuto: content;d contento; contenuto
RECOUNT|<d Tell> <1 about> <2 nobleman>|1=re+2=count|Raccontare di un nobile|1 riguardo a, nelle lettere d’affari: re;2 un nobile: count, conte;d raccontare
OVERALL|<1 Finished> <2 everything> <d in total>|1=over+2=all|Finito tutto, in totale|1 finito: over;2 tutto: all;d complessivo, in tutto
NURSERY|<1 Look after> <2 railway> <d where young plants are raised>|1=nurse+2=ry|Prendersi cura della ferrovia dove crescono le piantine|1 prendersi cura di qualcuno: to nurse;2 railway si abbrevia Ry;d vivaio
CARTOON|<d Animated film> <l with> <1 no actor>, <i strangely>|ana.i(1)|Un film animato senza attori, stranamente|d cartone animato
NUCLEAR|<d Like some energy>, <1 unclear> <i after reform>|ana.i(1)|Come certa energia, poco chiara dopo la riforma|d nucleare
EDUCATE|<d Teach> <1 a cute Ed> <i dancing>|ana.i(1)|Insegnare il ballo a un simpatico Ed|d istruire
TOTALLY|<1 Small child> <c with> <2 supporter> <d all the way>|1=tot+2=ally|Un bimbo con chi lo sostiene per tutta la strada|1 un bimbo piccolo: tot;2 chi sta dalla tua parte, un alleato: ally;d completamente` },
  { id: 'b3', liv: 1, n: 7, s: '......./.#.#.#./......./.#####./......./.#.#.#./.......', d: `
TRANSIT|<d Passage>: <1 it rants> <i wildly>|ana.i(1)|Il brano: sbraita senza freno|d passaggio, attraversamento
ARRANGE|<d Plan> <1 a> <2 river> <c with> <3 mountains>|1+2=r+3=range|Progettare un fiume con le montagne|2 sulle mappe river si abbrevia R;3 una catena di montagne: range;d organizzare, disporre
HARVEST|<1 Her vast> <i ruined> <d crop>|ana.i(1)|Il suo immenso raccolto rovinato|d raccolto
REPLACE|<d Change> <1 about> <2 home>|1=re+2=place|Cambiare qualcosa in casa|1 riguardo a: re;2 casa mia, my place;d sostituire
TEACHER|<1 Cheater> <i reformed> <l to become> <d school worker>|ana.i(1)|Un baro pentito che va a lavorare in una scuola|d insegnante
AIR|<1 Broadcast> <2 tune>|dd(1,2)|Una melodia trasmessa|1 mandare in onda: to air;2 una melodia, un’aria: air;d mandare in onda; aria
SIN|<d Wrong> <l to> <1 croon> <i briefly>|cod.i(1=sing)|Sbagliato cantare sottovoce per poco|1 cantare: to sing;d peccato
THEATRE|<d Drama>: <1 the tear> <i flowing>|ana.i(1)|Dramma: la lacrima che scorre|d teatro
RIP|<1 Tear> <l in> <2 letters on grave>|dd(1,2)|Una lacrima fra le lettere sulla tomba|1 tear è lacrima, ma anche strappo: rip;2 riposi in pace, in latino requiescat in pace: RIP;d strappo; riposi in pace
ERA|<d Time> <i part of> <1 operation>|hid.i(1)|Cronometra una parte dell’operazione|d epoca` },
  { id: 'b4', liv: 1, n: 7, s: '.....##/.#.#.##/...#.../.#.#.#./...#.../##.#.#./##.....', d: `
BACON|<1 No cab> <i back> <l for> <d breakfast food>|rev.i(1)|Nessun taxi per tornare a fare colazione|d pancetta
SIP|<d Drink a little> <i during> <1 gossip>|hid.i(1)|Bere qualcosina durante i pettegolezzi|d sorseggiare
TIP|<1 Money for the waiter> <l in> <2 rubbish dump>|dd(1,2)|I soldi del cameriere nella discarica|1 la mancia: a tip;2 nel Regno Unito anche la discarica è a tip;d mancia; discarica
SPA|<d Resort> <i in> <1 Las Palmas>|hid.i(1)|Un posto di villeggiatura a Las Palmas|d località termale
BOO|<i Some> <1 taboo> <d cry of disapproval>|hid.i(1)|Un grido di protesta proibito|d buu
NIECE|<1 Energy> <i in> <2 French city> <l for> <d a relative>|in.i(1=e,2=nice)|Energia, nella città francese, per qualcuno di famiglia|1 in fisica energy è E;2 la città francese più amata da chi scrive definizioni è Nizza, Nice: sembra l’aggettivo «gentile»;d nipote (di zio o zia)
BASIS|<1 Book> <2 as is>, <l for> <d groundwork>|1=b+2|Un libro così com’è, per il lavoro di base|1 book si abbrevia B;d fondamento
CAPTAIN|<1 Panic at> <i mutiny> <l for> <d skipper>|ana.i(1)|Panico all’ammutinamento per chi comanda la nave|i mutiny è l’ammutinamento: le lettere si ribellano all’ordine;d capitano
NOTABLE|<1 Not> <2 clever>, <l but> <d worth noticing>|1+2=able|Non brillante, ma degno di nota|2 capace: able;d notevole
PHONE|<1 Quiet> <2 hospital> <3 one> <l to> <d call>|1=p+2=h+3|Un ospedale tranquillo, da chiamare|1 in musica piano si scrive p;2 sui cartelli stradali H è l’ospedale;d telefonare` },
  { id: 'b5', liv: 1, n: 7, s: '.....##/.#.#.##/......./.#.#.#./......./##.#.#./##.....', d: `
STARE|<d Look hard> <l as> <1 rates> <i fluctuate>|ana.i(1)|Guarda bene mentre i tassi oscillano|d fissare
AIRLINE|<d Carrier> <l to> <1 broadcast> <2 queue>|1=air+2=line|Un vettore per trasmettere la coda|1 mandare in onda: to air;2 una coda di gente: line;d compagnia aerea
NEGLECT|<1 Gentle>, <2 cold>, <i strange> <d lack of care>|ana.i(1+2=c)|Una trascuratezza gentile, fredda e strana|2 sui rubinetti cold è C;d trascuratezza
TUTOR|<d Teacher><l ’s> <1 disapproving noise> <c before> <2 soldiers>|1=tut+2=or|Il verso di disapprovazione dell’insegnante davanti ai soldati|1 il verso di chi disapprova, da noi «tsk»: tut;2 i soldati semplici, other ranks: OR;d insegnante privato
STAIN|<1 Satin> <i ruined>? <l That’s> <d a mark>|ana.i(1)|Raso rovinato? È un segno|d macchia
ALRIGHT|<d OK>, <1 gangster><c ’s> <2 correct>|1=al+2=right|Va bene, il gangster ha ragione|1 Al Capone: Al;2 corretto: right;d va bene
EVIDENT|<d Clear> <1 papers> <i brought into> <2 contest>|in.i(1=id,2=event)|Sgombrare le carte portate alla gara|1 i documenti d’identità: ID;2 una gara, un evento sportivo: event;d evidente
ENTER|<d Go into> <i some> <1 tent erected>|hid.i(1)|Entrare in una tenda montata|d entrare` },
  { id: 'c1', liv: 2, n: 9, s: '........#/.#.#.#.#./...#...../.#.#.###./....#..../.###.#.#./.....#.../.#.#.#.#./#........', d: `
DESCRIBE|<d Tell> <1 of French> <2 writer>|1=de+2=scribe|Raccontare di uno scrittore francese|1 la parola «of», in francese: de;2 chi scrive a mano, lo scriba: scribe;d descrivere, raccontare
SEA|<1 Look> <i out loud> <l for> <d water>|hom.i(1=see)|Cercare l’acqua a voce alta|1 guardare, vedere: to see;i look out è «sta’ attento», ma out loud vuol dire «a voce alta»;d mare
LAYER|<1 Hen><l ’s> <2 coat>|dd(1,2)|Il mantello della gallina|1 chi fa le uova: layer, da to lay eggs;2 una mano di vernice, uno strato: layer;d gallina che depone; strato
OVER|<d Finished> <1 port>, <i after the first>|tes.i(1=dover)|Finito il porto, dopo il primo|1 port è un vino, ma anche un porto: Dover;d finito
SCAM|<1 Computers> <i sent back> <l in> <d fraud>|rev.i(1=macs)|Computer rispediti indietro in una frode|1 i computer della Apple: Macs;d truffa
ERASE|<2 Comfort> <i about> <1 right> <l to> <d rub out>|in.i(1=r,2=ease)|Sentirsi a posto con il diritto di cancellare|1 right si abbrevia R;2 l’agio, la comodità: ease;i about è «riguardo a», ma anche «intorno a»;d cancellare
ICE|<d Something cold> <i in> <1 juice>|hid.i(1)|Qualcosa di freddo nel succo|d ghiaccio
ADORABLE|<1 A bear, old>, <i battered> <l but> <d lovable>|ana.i(1)|Un orso vecchio, malconcio ma da amare|d adorabile
DISCOVER|<d Find> <1 record> <2 remaining>|1=disc+2=over|Trovare il disco che resta|1 un disco: disc;2 rimasto, avanzato: left over, over;d scoprire
STATE|<1 Taste> <i different> <d country>|ana.i(1)|Assaggiare un altro paese|d Stato
RULE|<d Law> <1 student> <i stuck in> <2 French street>|in.i(1=l,2=rue)|Chi studia legge è fermo in una strada francese|1 chi studia, chi impara: L;2 una strada, in francese: rue;d regola, norma
BAY|<1 Horse> <l in> <2 coastal water>|dd(1,2)|Un cavallo nelle acque della costa|1 un cavallo dal pelo bruno: bay, baio;2 una baia: bay;d baio; baia
PREMIERE|<1 Prime minister> <c needing> <2 energy> <l for> <d first night>|1=premier+2=e|Al capo del governo serve energia per la prima notte|1 il capo del governo: premier;2 in fisica energy è E;d la prima di uno spettacolo
CLIMB|<d Go up> <1 cold> <2 branch>|1=c+2=limb|Salire su un ramo freddo|1 cold, sui rubinetti, è C;2 un grosso ramo: limb;d arrampicarsi
GEAR|<1 Good> <2 listener> <l in> <d neutral, perhaps>|1=g+2=ear|Qualcuno che sa ascoltare, forse neutrale|1 good si abbrevia G, come sui voti;2 quello che ascolta è l’orecchio: ear;d marcia dell’auto: in neutral è «in folle»
AID|<d Help> <l with> <i some> <1 Thai dish>|hid.i(1)|Aiuto con un piatto thailandese|d aiuto` },
  { id: 'c2', liv: 2, n: 9, s: '.....#.../.#.#.#.#./...#...../.###.#.#./....#..../.#.#.###./.....#.../.#.#.#.#./...#.....', d: `
LOCAL|<1 Pub> <2 near here>|dd(1,2)|Un pub qui vicino|1 il pub sotto casa: the local;2 di questa zona: local;d pub; del posto
ONE|<d Single> <i bit of> <1 money>|hid.i(1)|Un solo pezzo di denaro|d uno
TOP|<i Put back> <1 pot> <d lid>|rev.i(1)|Rimetti il coperchio alla pentola|d cima, coperchio
TIGHT|<1 Drunk> <l and> <2 mean>|dd(1,2)|Ubriaco e cattivo|1 brillo, detto alla vecchia maniera: tight;2 mean è cattivo, ma anche tirchio: tight;d brillo; tirchio
RING|<1 Call> <2 band>|dd(1,2)|Chiamare il gruppo musicale|1 telefonare: to ring;2 band è un gruppo, ma anche una fascetta, un anello: wedding band, ring;d telefonare; anello
STAB|<d Attack> <1 street> <2 sailor>|1=st+2=ab|Aggredire un marinaio di strada|1 street si abbrevia St;2 il marinaio scelto della marina inglese è able seaman: AB;d pugnalare
LEGAL|<d Allowed> <1 member> <c to meet> <2 gangster>|1=leg+2=al|Ha permesso al socio di incontrare un gangster|1 un membro del corpo, la gamba: leg;2 il gangster più famoso, Al Capone: Al;d consentito dalla legge
SKI|<i Nearly> <1 jump> <l and> <d go downhill fast>|cod.i(1=skip)|Quasi salta e va giù in fretta|1 saltellare: to skip;d sciare
YET|<1 Himalayan monster> <i not finished> <d so far>|cod.i(1=yeti)|Un mostro himalayano non ancora finito|1 l’uomo delle nevi: yeti;d ancora, finora
WITCH|<1 Humour> <c by> <2 church> <l for> <d woman on broomstick>|1=wit+2=ch|Umorismo vicino alla chiesa per una donna sulla scopa|1 l’arguzia: wit;2 church si abbrevia Ch;d strega
LITERALLY|<1 Low-calorie> <2 meeting>, <d word for word>|1=lite+2=rally|Una riunione poco calorica, parola per parola|1 sulle etichette dei cibi leggeri: lite;2 una riunione di tanta gente, un comizio: rally;d alla lettera
CAP|<1 Put limit on> <2 headgear>|dd(1,2)|Mettere un limite ai copricapi|1 porre un tetto: to cap;2 un berretto: cap;d mettere un tetto; berretto
LATE|<1 Left> <c and> <2 had dinner> <d after the usual time>|1=l+2=ate|Andar via e cenare più tardi del solito|1 left è «andato via», ma anche sinistra: L;2 ha mangiato: ate;d in ritardo, tardi
OUGHT|<d Should> <1 nothing> <i lose its head>?|tes.i(1=nought)|Niente dovrebbe perdere la testa?|1 lo zero, il niente: nought;d dovrebbe
ESTABLISH|<d Found> <1 this Basel> <i novel>|ana.i(1)|Trovato questo romanzo di Basilea|i novel è romanzo, ma anche «nuovo, insolito»;d found è «trovato», ma anche fondare: to establish
NIGHT|<i Headless> <1 horseman> <l seen in> <d dark hours>|tes.i(1=knight)|Il cavaliere senza testa visto nelle ore buie|1 il cavaliere: knight;d notte
BLOW|<d Punch> <1 black> <c and> <2 blue>|1=b+2=low|Prendere a pugni fino ai lividi|1 sulle matite B sta per black;2 blue è blu, ma anche triste, giù: low;d colpo
SET|<1 Ready> <l for> <2 part of a tennis match>|dd(1,2)|Pronti per una parte della partita di tennis|1 pronto: ready, steady… all set;2 una parte della partita: set;d pronto; set` },
  { id: 'c3', liv: 2, n: 9, s: '.....#.../.#.#.#.#./...#...../.###.#.#./....#..../.#.#.###./.....#.../.#.#.#.#./...#.....', d: `
MADAM|<d Lady><l ’s> <1 crazy> <2 in the morning>|1=mad+2=am|La signora è matta, la mattina|1 matto: mad;2 le ore prima di mezzogiorno: a.m.;d signora
BEE|<1 Drink> <i not finished> <l by> <d busy worker>|cod.i(1=beer)|Una bibita non finita da chi ha molto lavoro|1 una bevanda: beer;d ape, l’operaia sempre in moto
LIE|<1 Stay in bed> <l with> <2 made-up story>|dd(1,2)|Restare a letto con una storia inventata|1 stare sdraiati: to lie;2 una bugia: a lie;d stare sdraiati; bugia
THREE|<1 There>, <i out of order>, <l is> <d a crowd, they say>|ana.i(1)|Là, in disordine, c’è una folla, dicono|d tre: «two’s company, three’s a crowd», in due si sta bene, in tre si è già folla. Qui they say non indica un suono: fa parte della definizione
STAR|<d Lead> <1 rats> <i back>|rev.i(1)|Riportare indietro i topi|d the lead è chi ha la parte principale: la stella
MEAT|<1 Team> <i cooked> <d beef, perhaps>|ana.i(1)|La squadra ha cucinato, forse manzo|d carne
OPERA|<1 Work> <2 time> <l for> <d Aida, say>|1=op+2=era|Orario di lavoro per Aida, per esempio|1 un’opera d’ingegno, opus: op.;2 un tempo della storia: era;d opera lirica. Qui say vuol dire «per esempio», non un suono
WAR|<d Conflict>, <i almost> <1 friendly>|cod.i(1=warm)|Un conflitto quasi amichevole|1 cordiale, caldo: warm;d guerra
END|<d Stop> <i some> <1 friends>|hid.i(1)|Fermare alcuni amici|d finire
LOYAL|<d True> <1 alloy>, <i forged>|ana.i(1)|Vera lega di metalli, forgiata|i to forge è forgiare, ma anche falsificare;d leale, fedele
MILESTONE|<1 Limestone> <i broken up> <l for> <d roadside marker>|ana.i(1)|Pietra calcarea fatta a pezzi per un segnale lungo la strada|d pietra miliare
DIE|<d Stop> <1 the German>|1=die|Fermate il tedesco|1 la parola «the», in tedesco: die;d morire, spegnersi: the engine died
MATE|<1 Friend> <l at> <2 end of chess game>|dd(1,2)|Un amico alla fine della partita a scacchi|1 un amico, alla buona: mate;2 lo scacco matto: mate;d amico; matto
BARGE|<1 Pub>, <2 say>, <i backing> <d canal boat>|1=bar+rev.i(2=eg)|Un pub, diciamo, che sostiene un battello del canale|1 un pub: bar;2 per esempio, in latino exempli gratia: e.g.;i backing è «che sostiene», ma anche «all’indietro»;d chiatta
ELECTORAL|<1 Pick> <2 exam> <d to do with voting>|1=elect+2=oral|Scegliere un esame che riguarda il voto|1 scegliere, eleggere: to elect;2 un esame orale: oral;d elettorale
AHEAD|<d In front>: <1 a> <2 school leader>|1+2=head|Davanti: chi dirige la scuola|2 chi dirige una scuola: head;d davanti, avanti
TALL|<d High> <1 count>, <i not quite>|cod.i(1=tally)|Un conto alto, non del tutto|1 un conteggio: tally;d alto
WAY|<d Street> <1 check on scales>, <i reportedly>|hom.i(1=weigh)|Controllo stradale sulla bilancia, a quanto si dice|1 mettere sulla bilancia: to weigh;d via, strada` },
];
// Definizioni della scuola: esempi ed esercizi. La chiave è la soluzione.
export const SCUOLA = `
KEYBOARD|<1 Important> <2 directors><l ’> <d typing equipment>|1=key+2=board|L’attrezzatura per scrivere di dirigenti importanti|1 importante, chiave: key;2 chi dirige un’azienda, tutti insieme: board;d tastiera
PASSPORT|<1 Go by> <2 harbour> <l with> <d travel document>|1=pass+2=port|Passare accanto al porto con un documento di viaggio|1 passare: to pass;2 un porto: port;d passaporto
SEASON|<1 Water> <2 boy> <l in> <d spring, perhaps>|1=sea+2=son|Annaffia il ragazzo, magari in primavera|1 un’acqua grande, il mare: sea;2 un ragazzo, il figlio: son;d stagione: la primavera ne è un esempio
NOTICE|<1 Not> <2 frozen water>? <d See>|1+2=ice|Non è acqua gelata? Guarda|2 l’acqua gelata: ice;d notare, accorgersi
NETWORK|<1 Catch> <2 job> <l in> <d computer system>|1=net+2=work|Trovare un posto in un sistema informatico|1 prendere con la rete: to net;2 un lavoro: work;d rete
HEADLINE|<1 Boss><c ’s> <2 queue> <l is> <d big news>|1=head+2=line|La coda di chi comanda è una grande notizia|1 chi comanda: head;2 una coda di gente: line;d titolo di giornale
TREE|<d It has a bark, but it doesn’t bite>|cd|Abbaia, ma non morde|d bark è il latrato, ma anche la corteccia: albero
PALM|<1 Tree> <l in> <2 hand>|dd(1,2)|Un albero in mano|1 una palma: palm;2 il palmo della mano: palm;d palma; palmo
BANK|<1 Lean> <l on> <2 side of river>|dd(1,2)|Appoggiarsi al bordo del fiume|1 l’aereo che si inclina in curva: to bank;2 la riva: bank;d inclinarsi; riva
CANOE|<d Boat> <l in> <i rough> <1 ocean>|ana.i(1)|Una barca nell’oceano agitato|d canoa
LEMON|<1 Melon> <i mashed> <l for> <d sour fruit>|ana.i(1)|Un melone schiacciato al posto di un frutto aspro|d limone
BELOW|<1 Elbow> <i broken> <d lower down>|ana.i(1)|Un gomito rotto più in basso|d sotto, più in basso
GARDEN|<1 Danger>, <i wild> <d flowers grown here>|ana.i(1)|Pericolo, qui crescono fiori selvatici|d giardino
CARPET|<1 Vehicle> <c with> <2 favourite> <d floor covering>|1=car+2=pet|Un veicolo con il tappeto preferito|1 un veicolo: car;2 il preferito, il cocco di qualcuno: pet;d tappeto, moquette
KIDNAP|<d Seize> <1 child> <c before> <2 short sleep>|1=kid+2=nap|Afferrare il bambino prima del sonnellino|1 un bambino: kid;2 un sonnellino: nap;d rapire
LAPTOP|<1 Circuit> <2 best> <l for> <d portable computer>|1=lap+2=top|Il circuito migliore per un computer portatile|1 un giro di pista: lap;2 il migliore: top;d computer portatile
MANAGE|<1 Fellow> <c with> <2 time> <l to> <d cope>|1=man+2=age|Un tale con il tempo di farcela|1 un tale, un uomo: man;2 un’epoca, un’età: age;d cavarsela, farcela
SPORT|<2 Place> <i around> <1 right> <l for> <d football, perhaps>|in.i(1=r,2=spot)|Un posto più o meno adatto al calcio|1 right si abbrevia R;2 un posto: spot;d sport: il calcio ne è un esempio
BLAND|<d Boring>: <1 left> <i in> <2 group>|in.i(1=l,2=band)|Che noia: lasciati in gruppo|1 left si abbrevia L;2 un gruppo, anche musicale: band;d insipido
SPAIN|<1 Father> <i in> <2 evil> <d country>|in.i(1=pa,2=sin)|Il padre nel paese malvagio|1 papà: pa;2 il male, il peccato: sin;d Spagna
BOAST|<d Show off> <1 son> <i in> <2 ship>|in.i(1=s,2=boat)|Mettere in mostra il figlio sulla nave|1 negli alberi genealogici son è s;2 una nave: boat;d vantarsi
OVEN|<d Cooker> <i in> <1 love nest>|hid.i(1)|Una cucina nel nido d’amore|d forno
ROME|<d Capital> <i part of> <1 promenade>|hid.i(1)|La parte magnifica del lungomare|d capitale d’Italia
VERANDA|<i Part of> <1 river and a> <d covered terrace>|hid.i(1)|Un tratto di fiume e una terrazza coperta|d veranda
GRIP|<d Hold> <i some> <1 big ripples>|hid.i(1)|Tenere qualche grossa increspatura|d stringere, tenere forte
STRESSED|<d Under pressure>, <i sending back> <1 puddings>|rev.i(1=desserts)|Sotto pressione, a rimandare indietro i dolci|1 i dolci: desserts;d stressato
EVIL|<1 Live> <i backwards>? <d That’s bad>|rev.i(1)|Vivere all’indietro? Che brutto|d malvagio
LOOT|<1 Instrument> <i returned> <l from> <d stolen goods>|rev.i(1=tool)|Uno strumento restituito dalla refurtiva|1 uno strumento, un attrezzo: tool;d bottino
REWARD|<1 Part of desk> <i returned> <l as> <d prize>|rev.i(1=drawer)|Un pezzo di scrivania restituito come premio|1 il cassetto della scrivania: drawer;d ricompensa
FLOWER|<d Rose, perhaps>, <1 needed by baker>, <i we hear>|hom.i(1=flour)|Rosa, forse, serve a chi fa il pane, sentiamo|1 a chi fa il pane serve la farina: flour;d fiore
MALE|<d Man><l ’s> <1 post>, <i we hear>|hom.i(1=mail)|Il posto di lavoro dell’uomo, sentiamo|1 post è un posto, un palo, ma anche la posta: mail;d maschio
TALE|<1 Animal’s end>, <i reportedly>, <l in> <d story>|hom.i(1=tail)|La fine dell’animale, dicono, nella storia|1 l’animale finisce con la coda: tail;d racconto
PEACE|<d Quiet> <1 bit>, <i on the radio>|hom.i(1=piece)|Un pezzetto tranquillo, alla radio|1 un pezzetto: piece;d pace
CARE|<1 Fear> <i losing head>? <l That’s> <d worry>|tes.i(1=scare)|Paura di perdere la testa? Questa è ansia|1 la paura, lo spavento: scare;d preoccupazione, cura
PLAN|<i Unfinished> <1 aircraft>? <l That’s> <d the scheme>|cod.i(1=plane)|Un aereo non finito? È questo il progetto|1 un aereo: plane;d piano, progetto
CHAT|<d Talk> <l to> <i heartless> <1 swindler>|cuo.i(1=cheat)|Parlare a un imbroglione senza cuore|1 chi imbroglia: cheat;d chiacchierare
LOWER|<1 Bloom> <i losing its head> <l is> <d less high>|tes.i(1=flower)|Il fiore che perde la testa è meno alto|1 un fiore: flower;d più basso
SPIN|<d Turn> <1 back>, <i nearly>|cod.i(1=spine)|Quasi torna indietro|1 back è indietro, ma anche la schiena: spine;d girare su sé stessi
COST|<d Price> <l of> <i heartless> <1 seaside>|cuo.i(1=coast)|Il prezzo di un mare senza cuore|1 il mare come posto di vacanza, la costa: coast;d costo
MAP|<i Starts to> <1 make apple pie> <l using> <d plan>|ini.i(1)|Comincia a fare la torta di mele seguendo un piano|d mappa, pianta
SONG|<d Tune>: <1 some old nuns gasp> <i at first>|ini.i(1)|Una melodia: alcune vecchie suore restano senza fiato, all’inizio|d canzone
NEST|<d Home>: <1 iron cage was hot> <i in the end>|fin.i(1)|Casa: alla fine la gabbia di ferro scottava|d nido
COLD|<1 Crow led> <i oddly>, <d showing no warmth>|dis.i(1)|Il corvo guidava in modo strano, senza calore|i oddly è «stranamente», ma anche «ai posti dispari»;d freddo
ROAD|<1 Burden>, <i with> <2 right> <i for> <3 left>, <l in> <d street>|sub.i(1=load,2=r,3=l)|Un peso, con la destra al posto della sinistra, per strada|1 un carico: load;2 right si abbrevia R;3 left si abbrevia L;d strada
MOUSE|<1 Home>, <i with> <2 male> <i replacing> <3 husband>, <l for> <d small animal>|sub.i(1=house,2=m,3=h)|Una casa per animaletti, con un maschio che sostituisce il marito|1 una casa: house;2 male si abbrevia M;3 husband si abbrevia H;d topo
PINE|<d Tree>: <1 drink> <i with> <2 parking> <i for> <3 wife>|sub.i(1=wine,2=p,3=w)|Un albero: una bibita, e parcheggio per la moglie|1 una bevanda: wine;2 i cartelli del parcheggio: P;3 wife si abbrevia W;d pino
FAIR|<1 Just> <2 blonde>|dd(1,2)|Soltanto bionda|1 just è soltanto, ma anche giusto, equo: fair;2 chiaro di capelli: fair;d giusto; biondo
SPRING|<1 Season> <l to> <2 jump>|dd(1,2)|La stagione per saltare|1 la primavera: spring;2 balzare: to spring;d primavera; balzare
MATCH|<1 Game> <l for> <2 fire lighter>|dd(1,2)|Un gioco per chi accende il fuoco|1 una partita: match;2 quello che accende il fuoco, un fiammifero: match;d partita; fiammifero
WATCH|<1 Look at> <2 the time here>|dd(1,2)|Guarda che ora è qui|1 guardare: to watch;2 l’ora si legge qui, sull’orologio: watch;d guardare; orologio
MOTORWAY|<d Where jam spreads in the rush hour>|cd|Dove si spalma la marmellata nell’ora di punta|d jam è la marmellata, ma anche l’ingorgo, traffic jam: autostrada
DANCER|<d Someone paid to take steps>|cd|Qualcuno pagato per prendere provvedimenti|d to take steps è «prendere provvedimenti», ma anche fare dei passi: chi danza di mestiere
SOCKET|<d Current supplier on the wall>|cd|Il fornitore attuale, appeso al muro|d current è «attuale», ma anche la corrente elettrica: presa
STAR|<1 Something tiny and remote>, <i at first>!|lit(ini.i(1))|Una cosa piccolissima e lontana, a prima vista!|d stella
RAIN|<1 Really awful in November>, <i initially>!|lit(ini.i(1))|Davvero terribile a novembre, all’inizio!|d pioggia
OGRE|<1 Old, grotesque, rather evil> <i at first>!|lit(ini.i(1))|Vecchio, grottesco, piuttosto malvagio a prima vista!|d orco
THREAD|<2 Daughter> <c after> <i broken> <1 heart> <l gets> <d cotton>|ana.i(1)+2=d|La figlia, dopo una delusione d’amore, si compra del cotone|2 daughter, negli alberi genealogici, è d;d filo da cucire
HANDLE|<1 Hard> <2 and> <3 the French> <d touch>|1=h+2+3=le|Duro, e il tocco francese|1 sulle matite H sta per hard;3 la parola «the», in francese: le;d toccare, maneggiare
SLEEP|<1 Small> <2 skin> <i turned over> <l for> <d rest>|1=s+rev.i(2=peel)|Una pelle piccola rivoltata per riposare|1 sulle etichette dei vestiti small è S;2 la buccia: peel;d sonno, dormire
WINTER|<1 Triumph> <c before> <i short> <2 school period> <l in> <d cold season>|1=win+cod.i(2=term)|Un trionfo prima di un breve periodo di scuola, nella stagione fredda|1 vincere: to win;2 il trimestre di scuola: term;d inverno
BRIGHT|<1 British> <c and> <2 correct>? <d Clever>|1=b+2=right|Britannico e corretto? Che intelligenza|1 British si abbrevia B;2 corretto: right;d intelligente, brillante
GOLD|<1 Good> <c and> <2 ancient> <d metal>|1=g+2=old|Un buon metallo antico|1 good si abbrevia G;2 vecchio: old;d oro
PLATE|<1 Quiet> <c and> <2 not on time> <l for> <d dish>|1=p+2=late|In silenzio, e in ritardo per il piatto|1 in musica piano si scrive p;2 in ritardo: late;d piatto
STABLE|<1 Saint> <2 capable>, <d not likely to fall>|1=st+2=able|Un santo capace, che difficilmente cadrà|1 saint si abbrevia St;2 capace: able;d stabile
NOMAD|<1 No>! <2 Crazy> <d wanderer>|1+2=mad|No! Un vagabondo matto|2 matto: mad;d nomade
TEAM|<i Some> <1 tea, mum>, <l for> <d players>|hid.i(1)|Un po’ di tè, mamma, per chi gioca|d squadra
RADIO|<1 Dior: a> <i broken> <d set>|ana.i(1)|Dior: un insieme rotto|d set è un insieme, ma anche l’apparecchio radio
`;
// Definizioni sciolte, da fare una alla volta.
export const SCIOLTE = `
BATTERY|<1 Cricketer> <c given> <2 unknown> <d source of power>|1=batter+2=y|A chi gioca a cricket danno una fonte di energia sconosciuta|1 chi batte, nel cricket: batter;2 in algebra un’incognita è X, Y o Z;d pila, batteria
CAPTION|<1 Cat in op>, <i sadly>: <d words under a photo>|ana.i(1)|Gatto in sala operatoria, purtroppo: parole sotto una foto|d didascalia
NOWHERE|<1 At this moment> <2 at this point>, <d not in any place>|1=now+2=here|In questo momento e a questo punto, in nessun posto|1 in questo momento: now;2 in questo punto: here;d da nessuna parte
VISITOR|<1 Go to see> <2 gold> <l with> <d tourist>|1=visit+2=or|Andare a vedere l’oro con un turista|1 andare a vedere: to visit;2 negli stemmi l’oro si chiama or;d visitatore
LEATHER|<2 Foam> <i covering> <1 English> <d hide>|in.i(1=e,2=lather)|Schiuma che copre un nascondiglio inglese|1 English si abbrevia E;2 la schiuma del sapone: lather;d hide è nascondere, ma anche la pelle conciata: cuoio
PORTRAY|<d Paint> <1 wine> <c with> <2 fish>|1=port+2=ray|Dipingere vino e pesce|1 un vino portoghese: port;2 un pesce piatto, la razza: ray;d ritrarre
CABINET|<1 Taxi> <2 in> <3 film> <l for> <d ministers>|1=cab+2+3=et|Un taxi in un film per ministri|1 un taxi: cab;3 il film sull’extraterrestre: ET;d il consiglio dei ministri
THOUGHT|<1 However>, <2 time> <l for> <d an idea>|1=though+2=t|Però è ora di avere un’idea|1 però: though;2 time si abbrevia T;d pensiero, idea
CAPITAL|<1 Money> <l for> <2 Rome, perhaps>|dd(1,2)|Soldi, forse per Roma|1 i soldi da investire: capital;2 Roma è un esempio di capitale: capital;d capitale (denaro); capitale (città)
VIRAL|<1 Rival> <i broadcast> <l is> <d spreading online fast>|ana.i(1)|La trasmissione concorrente si diffonde in fretta in rete|i broadcast, trasmettere, all’origine è «spargere»: lettere sparse;d virale
EARLY|<1 Almost>, <i missing start>, <l but> <d in good time>|tes.i(1=nearly)|Quasi persa la partenza, ma in tempo|1 quasi: nearly;d presto, in anticipo
WEE|<d Tiny> <1 week> <i cut short>|cod.i(1)|Una settimana cortissima, interrotta prima|d piccolissimo, detto in Scozia
CATCH|<1 Pet> <c by> <2 church> <l has> <d hidden snag>|1=cat+2=ch|L’animale vicino alla chiesa ha un problema nascosto|1 un animale di casa: cat;2 church si abbrevia Ch;d fregatura: what’s the catch?
TOTAL|<d Complete> <1 child>, <2 a> <3 learner>|1=tot+2+3=l|Vero e proprio bambino, che impara|1 un bimbo piccolo: tot;3 la L di chi impara a guidare;d totale
`;
