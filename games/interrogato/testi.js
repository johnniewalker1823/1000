import { scorta } from '../../js/scorta.js';
export const CASI = [
  ['Il furto al deposito', 'Ieri notte qualcuno ha svuotato un deposito vicino al porto. Tu non hai rubato niente, ma eri in zona.', 'Eri lì per aiutare tuo fratello, che lavora in nero e perderebbe tutto. Il suo nome non deve uscire.'],
  ['La lettera al giornale', 'Un giornale ha pubblicato documenti riservati della tua azienda. Vogliono sapere chi li ha consegnati.', 'È stata una tua collega, e aveva ragione. Tu l’hai accompagnata. Non vuoi tradirla.'],
  ['La finestra del museo', 'Un vetro del museo è stato rotto, senza che mancasse nulla. Ti hanno visto nel quartiere.', 'Sai chi è stato: un ragazzo di quindici anni che ci giocava a pallone. Hai promesso di non dirlo.'],
  ['L’uomo scomparso', 'Il tuo vicino è sparito da due giorni. Sei l’ultima persona ad averlo salutato.', 'È partito perché qualcuno lo minacciava, e ti ha chiesto di guadagnare tempo.'],
];
export const PRESS = ['Un testimone ci ha detto un’altra cosa: {x}. Vuole correggersi?', 'Abbiamo un filmato. Si vede bene: {x}. Conferma?', 'La sua amica ha già parlato. Dice così: {x}. Allora?', 'Il collega, di là, ha un foglio firmato. C’è scritto: {x}. È vero?', 'Facciamo finta che prima si sia confuso. La verità è questa: {x}. Giusto?'];
// domanda, quattro versioni, e domande che ci tornano sopra con la risposta coerente per ogni versione
const X = `Come si spostava, quella sera?|A piedi.|In bicicletta.|In autobus.|In auto, guidavo io.
>Dove ha lasciato il mezzo?|Quale mezzo? Camminavo.|Legata a un palo, vicino alla farmacia.|Non è mio, io sono sceso e basta.|In un parcheggio a pagamento.
>Quanto ha speso per arrivare fin lì?|Niente. Le suole delle scarpe.|Niente. Ho gonfiato le gomme a casa.|Il prezzo di un biglietto.|La benzina e la sosta.
>Se qualcuno l’avesse incontrata per strada, che cosa avrebbe visto?|Una persona che cammina.|Una persona che pedala.|Una persona seduta vicino al finestrino.|Una persona al volante.
A che ora ha lasciato casa?|Alle otto, c’era ancora il telegiornale.|Alle nove e mezza.|Verso le undici.|Dopo mezzanotte.
>Il suo vicino rientra sempre alle dieci. Vi siete incrociati sulle scale?|No, io ero fuori già da due ore.|No, ero fuori da mezz’ora.|No, a quell’ora ero ancora in casa, e ci sono rimasto un’ora.|No, a quell’ora dormivo sul divano, la porta l’ho presa molto dopo.
>Che cosa c’era in televisione, quando ha spento?|Il telegiornale.|Il film, cominciato da poco.|Il film, stava finendo.|Le repliche della notte.
>Alle undici e un quarto lei dov’era?|Fuori, da più di tre ore.|Fuori, da quasi due ore.|Appena fuori dal portone.|A casa mia, sul divano.
Con chi era?|Con nessuno.|Con mia cugina.|Con un collega di lavoro.|Con il cane.
>Chi può confermare quello che dice?|Nessuno, purtroppo.|Una persona della mia famiglia.|Uno che vedo ogni mattina in ufficio.|Nessuno che sappia parlare.
>Di che cosa avete parlato?|Con chi? Non c’era nessuno.|Di parenti, soprattutto della zia.|Del capo, e delle ferie.|Io parlavo. Lui annusava.
>Quante persone eravate, allora?|Una. Io.|Due, e abbiamo gli stessi nonni.|Due, e lavoriamo nello stesso posto.|Una, più quattro zampe.
Che cosa indossava?|Un impermeabile grigio.|Un maglione rosso.|Una tuta blu.|Un cappotto nero, lungo.
>Se le mostro una foto di quella sera, di che colore la vedo?|Grigio.|Rosso.|Blu.|Nero.
>Perché proprio quei vestiti?|Temevo la pioggia.|È di lana, avevo freddo.|È comoda, ci faccio ginnastica.|È quello elegante, lungo fino al ginocchio.
>In lavanderia hanno un suo capo. Che cos’è?|Un impermeabile, immagino.|Un maglione di lana.|Una tuta da ginnastica.|Un cappotto.
Dove ha mangiato?|A casa, una minestra.|In pizzeria.|Un panino in piedi, a un chiosco.|Non ho mangiato.
>Ha uno scontrino?|No, ho cucinato io.|Forse. Era una margherita e una birra.|No, i chioschi non lo danno sempre.|E di che cosa? Ero a digiuno.
>Quanto tempo ha passato a tavola?|Venti minuti, nella mia cucina.|Un’ora, il servizio era lento.|Nemmeno un minuto, in piedi si fa presto.|Nessuna tavola, quella sera.
>Aveva ancora fame, al ritorno?|No, un piatto caldo basta.|No, una pizza intera riempie.|Un po’. Un panino è un panino.|Sì, una fame terribile.
Perché si trovava in quella strada?|Cercavo una farmacia aperta.|Tornavo dal cinema.|Dovevo restituire un libro.|Avevo bisogno d’aria.
>Che cosa aveva in tasca, o in mano?|Una ricetta medica.|Il biglietto dello spettacolo.|Un libro.|Niente. Le mani in tasca.
>C’è riuscito, poi?|No, la trovai chiusa: niente medicina.|A fare che? Il film era già finito.|Sì, l’ho lasciato nella cassetta.|Sì, respirare ho respirato.
>Era una cosa urgente?|Sì, avevo la febbre.|No, stavo solo rientrando dopo il film.|Abbastanza, il prestito era scaduto.|No, passeggiavo.
Aveva il telefono con sé?|Sì, ma era scarico.|Sì, e l’ho usato.|L’avevo dimenticato a casa.|L’avevo prestato a un’amica.
>L’abbiamo chiamata alle undici. Perché non ha risposto?|Era spento, senza batteria.|Stavo già parlando con un’altra persona.|Squillava a casa, sul tavolo.|Deve chiederlo a chi ce l’aveva in mano.
>Se controlliamo la batteria, che cosa troviamo?|Zero per cento, quella sera.|Carica, con delle telefonate.|Carica, ferma sul mio tavolo.|Non lo so: non l’avevo io.
>Come avrebbe chiamato aiuto, in caso di bisogno?|Non avrei potuto: era morto in tasca.|Con il telefono, come tutti.|Bussando a una porta: non l’avevo con me.|Dalla mia amica, che aveva il mio.
Che cosa ha sentito, per strada?|Un allarme.|Un vetro che si rompeva.|Due persone che litigavano.|Niente, silenzio.
>E lei che cosa ha fatto?|Ho pensato a un’auto, e ho tirato dritto: suonano sempre.|Ho cambiato marciapiede, per i vetri.|Ho affrettato il passo, non erano fatti miei.|Che cosa dovevo fare? Non c’era niente.
>Quanto è durato?|Un paio di minuti, sempre la stessa nota.|Un attimo. Un colpo secco.|Parecchio, una voce alta e una bassa.|Tutta la strada: non volava una mosca.
>Me lo descriva.|Una sirena acuta.|Come un bicchiere enorme che cade.|Un uomo e una donna, arrabbiati.|Non si può descrivere il silenzio.
Quando ha riaperto la porta di casa?|Prima di mezzanotte.|All’una.|Alle tre passate.|All’alba, c’era già luce.
>Ha acceso la luce delle scale?|Sì, e ho sentito suonare mezzanotte già dal letto.|Sì, poco dopo l’una.|Sì, erano le tre e tutti dormivano.|Non serviva: era giorno.
>Quante ore ha dormito, se la sveglia era alle sette?|Più di sette.|Meno di sei.|Meno di quattro.|Praticamente nessuna.
>Il fornaio apre alle quattro. L’ha vista passare?|No, dormivo da ore.|No, a quell’ora ero a letto da tre ore.|No, ero in casa da un’ora scarsa.|È possibile: ero ancora fuori.
Conosce il proprietario?|Mai visto.|Di vista, ci salutiamo.|Abbiamo fatto la scuola insieme.|Gli ho venduto un’auto, una volta.
>Come si chiama, di nome?|Non ne ho idea. Non so chi sia.|Non lo so. Ci diciamo buongiorno.|Eravamo nella stessa classe, certo che lo so.|È scritto sul passaggio di proprietà.
>Quando vi siete parlati l’ultima volta?|Mai.|Un «buongiorno», non più di quello.|Alla cena dei vecchi compagni.|Quando gli ho dato le chiavi e il libretto.
>Le deve dei soldi?|E come potrebbe? Non lo conosco.|No, ci salutiamo soltanto.|No. Una merenda, dalla terza media.|No, l’auto l’ha pagata subito.
Che tempo faceva?|Pioveva.|C’era nebbia.|Sereno, si vedevano le stelle.|Tirava un vento fortissimo.
>In che stato erano le sue scarpe?|Zuppe.|Umide, ma non bagnate.|Asciutte.|Asciutte, ma piene di polvere e foglie.
>Fino a dove riusciva a vedere?|Fino all’angolo, fra le gocce.|A cinque metri, non di più.|Fino in fondo alla via, e oltre.|Bene, ma dovevo strizzare gli occhi per le raffiche.
>Aveva l’ombrello?|Sì, e serviva.|No: contro la nebbia non serve.|No, perché mai?|Impossibile: si sarebbe rovesciato.`;
export const V = []; for (const l of X.split('\n')) { if (l[0] === '>') V.at(-1).poi.push(l.slice(1).split('|')); else { const [d, ...v] = l.split('|'); V.push({ d, v, poi: [] }); } }
scorta.banca('interrogato', V);
