// Il sogno guidato. # id|titolo  = regola del sogno (due per sogno)  @ tappa; i s c e ingredienti; ? domanda: + risposta che tiene vere tutte e due le regole, - le altre|quale regola rompe
const T = `
#scale|La casa che scende
=Sei tu, ma sei anche tuo fratello. Tutti e due, interi.
=In questa casa le scale scendono soltanto. Anche per andare in alto.
@Sei sulla porta di una casa che conosci. È la tua, ma il corridoio è più lungo. Nello specchio dell’ingresso ti vedi, e ti vedi anche da fuori, con gli occhi di tuo fratello.
i|Un solo riflesso, e due sguardi dentro.
s|Due respiri che vanno a tempo.
c|Le mani che riconosci, e un paio di spalle che non sono le tue.
e|Familiarità, con una vertigine piccola.
?Suona il telefono. Una voce chiede di tuo fratello. Che cosa rispondi?
+«Sono io», ed è vero.
-«Ha sbagliato, qui ci sono solo io.»|Ci sei tu, ma ci siete tutti e due.
-«Aspetti, glielo passo.»|Non c’è nessuno a cui passarlo: siete la stessa persona.
@In cima alla casa c’è la soffitta. Si sente camminare, lassù. Davanti a te ci sono le scale. Il primo gradino è in basso.
i|Una scala che sprofonda, e in fondo, molto giù, la luce del tetto.
s|I passi sopra la testa.
c|Il piede che cerca il gradino più in basso.
e|Curiosità, senza fretta.
?Come arrivi in soffitta?
+Scendi, un piano dopo l’altro, finché sei sotto il tetto.
-Sali, tenendoti al corrimano.|Qui le scale scendono soltanto.
-Non puoi: la soffitta è in alto.|È in alto, e ci si arriva scendendo. Tieni vere tutte e due.
@La soffitta è piena di giocattoli. Ce n’è uno solo che ricordi: una locomotiva rossa. Ricordi che era tua. Ricordi anche di averla rubata a tuo fratello.
i|La locomotiva, con una ruota di un altro colore.
s|Le rotelle sul legno.
c|Il metallo freddo nella mano, e la stessa mano che la vuole indietro.
e|Colpa e perdono, nello stesso petto.
?A chi la dai?
+La tieni. Così l’hai restituita.
-A tuo fratello, quando arriva.|È già arrivato. È qui, sei tu.
-La nascondi, perché lui non la trovi.|Non puoi nasconderla a chi ha i tuoi occhi.
@Dalla finestra si vede il giardino, piccolo, molto in basso. Vostra madre chiama: è pronto. Per tornare al piano terra c’è una scala sola.
i|Il giardino in basso, con una tovaglia bianca.
s|Un nome chiamato, il tuo e il suo, con una parola sola.
c|La fame, quella dei pomeriggi interi fuori.
e|La felicità semplice di essere chiamati a tavola.
?Quanti posti ha apparecchiato, per voi due? E tu come ci arrivi?
+Un posto solo. E ci arrivi scendendo, ancora.
-Due posti. E ci arrivi scendendo.|Siete in due, ma siete uno: due sedie sarebbero una di troppo.
-Un posto solo. E ci arrivi risalendo.|Le scale scendono soltanto, anche al ritorno.
#mare_|Il mare in casa
=L’acqua arriva alle ginocchia, in tutte le stanze. Nessuno la trova strana.
=Il tempo va avanti solo quando chiudi gli occhi.
@È mattina, in cucina. L’acqua è limpida e tiepida, e arriva alle ginocchia. Tuo padre legge il giornale. Sull’orologio sono le otto in punto.
i|Le gambe delle sedie, piegate dall’acqua come cannucce.
s|Una pagina di giornale che non finisce di girare.
c|Il tiepido alle ginocchia, e il bordo dell’acqua che fa il solletico.
e|Una calma da domenica.
?Il caffè è quasi pronto. Come fai a farlo salire?
+Chiudi gli occhi, e aspetti di sentirne l’odore.
-Guardi bene la caffettiera, senza distrarti.|Finché guardi, il tempo sta fermo. Il caffè non sale.
-Prima asciughi il pavimento.|L’acqua qui non è un guaio. È il pavimento.
@Ti cade un bicchiere di mano. Hai gli occhi aperti. Il bicchiere resta lì, a un palmo dall’acqua, con tre gocce ferme accanto.
i|Il bicchiere inclinato, e dentro, capovolta, la finestra.
s|Niente. Il silenzio di una cosa che non è ancora successa.
c|La mano ancora aperta.
e|Potere, e un po’ di soggezione.
?Vuoi salvarlo. Qual è la cosa giusta?
+Lo prendi con calma, a occhi aperti.
-Chiudi gli occhi e speri.|A occhi chiusi il tempo riparte, e il bicchiere cade.
-Ti sbrighi, prima che tocchi l’acqua.|Non c’è nessuna fretta: finché guardi, non cade.
@Tua sorella deve uscire per andare a scuola. Si infila le scarpe sott’acqua, fa il doppio nodo, e prende l’ombrello. «Piove», dice.
i|I lacci che galleggiano prima di stringersi.
s|La pioggia fuori, e l’acqua dentro, due rumori diversi.
c|Il freddo della porta aperta sopra le ginocchia, e il tiepido sotto.
e|Tenerezza per le sue abitudini.
?Che cosa le dici?
+«Copriti, che ti bagni i capelli.»
-«Ma sei già bagnata fino alle ginocchia!»|Nessuno trova strana l’acqua in casa. Nemmeno tu.
-«Aspetta che l’acqua scenda.»|L’acqua sta lì. Non è un’emergenza.
@La casa resta tutta per te, con tutta la giornata davanti. Vorresti che durasse. Vorresti anche che venisse sera, perché la sera tornano tutti.
i|La luce delle otto, ferma sul muro.
s|L’acqua che respira piano contro i mobili.
c|Le palpebre pesanti, e la voglia di tenerle su.
e|Il desiderio di due cose che non stanno insieme.
?Che cosa fai, per avere un po’ dell’una e un po’ dell’altra?
+Batti le palpebre piano: un poco di giorno, un poco di attesa.
-Dormi fino a sera.|A occhi chiusi passerebbe tutto, e la giornata non l’avresti avuta.
-Tieni gli occhi aperti fino a sera.|A occhi aperti la sera non arriva mai.
#teatro|Il teatro senza muri
=Tutti quelli che incontri sono morti da tempo, e stanno benissimo.
=Quando dici una bugia, diventa vera.
@Un teatro all’aperto, di notte. In platea ci sono i tuoi bisnonni, un maestro, una signora del terzo piano. Ti salutano con la mano, contenti, come alla fine di una cena.
i|Le sedie di velluto sull’erba, e le facce illuminate dal basso.
s|Un brusio allegro, con dentro voci che non sentivi da anni.
c|La mano che si alza a salutare prima di te.
e|Gioia, senza la nostalgia. Provaci: solo gioia.
?La signora del terzo piano ti offre una caramella e chiede come va. Che cosa è giusto dire?
+«Bene, e lei? La trovo in forma.»
-«Ma lei... è ancora viva?»|È morta, sta benissimo, e non è un argomento.
-«Mi dispiace tanto per quello che è successo.»|Qui nessuno ha bisogno di condoglianze.
@Il direttore ti prende per un braccio. Mancano tre minuti, e non trovano l’attore. «Lei la parte la sa, vero?», chiede. Tu non sai nemmeno che parte sia.
i|Un sipario rosso, che comincia e finisce nel vuoto.
s|Tre colpi battuti sul legno.
c|Il sudore sotto il colletto di un costume che ti sta perfetto.
e|Panico, e sotto il panico, la voglia di dire di sì.
?Come ti salvi?
+Rispondi: «Certo che la so».
-Confessi: «Non la so».|È la verità, e resta vera: non la sai, e fra tre minuti si comincia.
-Ti fai dare il copione e studi in fretta.|In tre minuti no. Ma qui basta dirlo.
@Sei in scena, e reciti ogni parola. In prima fila tuo bisnonno si è addormentato. Accanto a lui c’è una sedia vuota. Nessuno la guarda, tranne te.
i|La sedia vuota, con un programma aperto sopra.
s|La tua voce, che arriva fino all’ultima fila senza sforzo.
c|Le assi sotto le scarpe, che rispondono.
e|Presenza piena, e una mancanza precisa.
?Vuoi che qualcuno la occupi. Che cosa dici, dal palco?
+«Buonasera», alla sedia, e un nome. Non è vero: ancora.
-Niente: chi non c’è, non c’è.|In questo sogno una bugia basta a cambiarlo.
-«Peccato che non sia venuta nessuno.»|Attenzione: detta da te, anche questa diventa vera.
@Applausi. Le luci della platea si spengono una alla volta, e a ogni luce qualcuno si alza e se ne va passeggiando nel bosco. Il direttore ti chiede: «Torna domani?».
i|Una fila di lumi che si allontana fra gli alberi.
s|Passi sull’erba, e una risata che riconosceresti ovunque.
c|Le mani che ancora ronzano per gli applausi.
e|Un congedo senza tristezza: loro stanno bene.
?Domani ti sveglierai, e lo sai. Ma vuoi rivederli. Che cosa rispondi?
+«Sì, torno domani.»
-«No, domani mi sveglio.»|Sarebbe la verità. Ma detto un sì, diventa vero quello.
-«Restate voi, vi prego: di là non si torna.»|Stanno benissimo. Non c’è nessuno da trattenere.
#lingua|La città straniera
=Capisci perfettamente una lingua che non hai mai sentito.
=Ogni volta che attraversi una porta, è un’altra stagione.
@Scendi da un tram in una piazza che non hai mai visto. È estate. Le insegne hanno lettere mai viste, e tu leggi: «Pane», «Orologi», «Si affittano barche».
i|Segni ricurvi, come ami da pesca, e il loro significato che arriva insieme.
s|Un ragazzo che grida il giornale, in suoni nuovi e chiari.
c|Il sole sulla nuca, e la camicia leggera.
e|Il piacere di capire senza sapere come.
?Una donna ti chiede qualcosa in quella lingua. È la prima volta che la senti. Che cosa succede?
+Vuole sapere l’ora, e tu guardi l’orologio.
-Le fai segno che non capisci.|La lingua è nuova, e la capisci perfettamente.
-Rispondi: «L’ho studiata tanti anni fa».|Non l’hai mai sentita. È questo il bello.
@Entri dal fornaio. La porta si chiude dietro di te con un campanello. Dentro, dietro il banco, nevica piano sulle pagnotte.
i|La neve sul pane caldo, che si scioglie prima di toccarlo.
s|Il campanello, e poi l’ovatta dell’inverno.
c|Il freddo sulle braccia scoperte.
e|Sorpresa, che un attimo dopo è già abitudine.
?Vuoi uscire e tornare al sole di prima. Che cosa trovi fuori dalla porta?
+La primavera, forse. O l’autunno. L’estate di prima no.
-L’estate, com’era.|Ogni porta è un’altra stagione. Anche all’indietro.
-L’inverno, come dentro.|Attraversando la porta la stagione cambia.
@Hai un appuntamento in una stanza all’ultimo piano. Il corridoio ha quattro porte, una dopo l’altra. Un biglietto dice, in quella lingua: «Si copra, e poi si scopra».
i|Quattro porte in fila, e sotto ognuna una luce di colore diverso.
s|Vento, poi cicale, poi pioggia, dietro il legno.
c|La pelle che si prepara, a ogni maniglia.
e|Un’impazienza allegra.
?Che cosa ti conviene portare?
+Una giacca da mettere e togliere a ogni porta.
-Un cappotto: fa freddo.|Fa freddo di qua. Fra una porta non si sa.
-Un vocabolario, per leggere il biglietto.|Il biglietto l’hai già capito.
@Nell’ultima stanza c’è una persona anziana alla finestra. Fuori cadono le foglie. Ti dice una parola sola, e quella parola, nella tua lingua, non esiste.
i|Le foglie che passano davanti al vetro, tutte in diagonale.
s|Quella parola: due sillabe, dette piano.
c|Il petto che capisce per primo.
e|Riconoscere qualcosa che non aveva un nome.
?Che cosa vuol dire?
+Lo sai benissimo. Ma non puoi tradurlo.
-Non puoi saperlo: nella tua lingua non c’è.|La capisci perfettamente. Tradurla è un’altra cosa.
-«Autunno», per via delle foglie.|Quella parola ce l’avresti. Questa non ce l’hai.
#peso|Il mercato dei pesi
=Le cose pesano quanto ci tieni, non quanto sono grandi.
=Nessuno può vederti le mani. Neanche tu.
@Un mercato sotto i portici. Sui banchi ci sono pianoforti, sassi, cartoline. Un uomo passa con un armadio sotto il braccio, fischiettando. Una bambina non riesce ad alzare un bottone.
i|Un bottone azzurro, e una bambina che tira con tutto il corpo.
s|Il fischio dell’uomo, che si allontana.
c|Le braccia che finiscono ai polsi, e più in là solo la sensazione.
e|Attenzione, come in un posto sacro e allegro.
?Vuoi aiutarla ad alzare il bottone. Ci riesci?
+Sì, facilmente: per te è solo un bottone.
-No: se pesa per lei, pesa per tutti.|Pesa quanto ci tieni. E tu a quel bottone non tieni.
-Sì, e le fai vedere come si tiene fra le dita.|Le dita non le vede nessuno.
@Su un banco c’è una cosa tua, persa da anni. Decidi tu quale. È piccola. Il venditore la indica con il mento: con le mani, qui, non indica nessuno.
i|La cosa che hai scelto, su un panno scuro.
s|Il venditore che schiarisce la voce, e aspetta.
c|Le mani che la sentono prima che tu l’abbia toccata.
e|Un tuffo al cuore, di quelli rari.
?Che cosa succede quando la prendi?
+Quasi non riesci a sollevarla.
-Sta in un palmo, leggera come allora.|Se l’hai scelta fra tutte, non può essere leggera.
-Vedi le dita che si chiudono attorno.|Le tue mani non le vedi neanche tu.
@Devi portarla a casa. La strada è lunga e in salita. A ogni passo pensi a quella cosa, e a ogni passo pesa un po’ di più.
i|La strada bianca, e il tuo passo corto.
s|Il fiato, e la ghiaia.
c|Il peso vero nelle braccia, e un punto preciso della schiena.
e|Amore e fatica, senza riuscire a separarli.
?Un passante ti offre un modo per alleggerirla. Quale funziona?
+Raccontargliela, finché ti importa un po’ meno.
-Tagliarla a metà.|La grandezza non conta. Metà cosa, stesso peso.
-Prenderla con una mano sola, per riposare l’altra.|Pesa quanto ci tieni, non quanto è comoda.
@Arrivi. Sul tavolo c’è posto. L’appoggi, e il tavolo regge appena. Qualcuno che ami entra nella stanza, vede la cosa, e la solleva con due dita. Lo capisci perché si alza da sola.
i|La cosa a mezz’aria, sopra il tavolo.
s|Il legno che smette di lamentarsi.
c|Le braccia vuote, che salgono un po’ da sole.
e|Una piccola ferita, e subito dopo una risata.
?Che cosa hai capito?
+Che a quella cosa ci tieni solo tu. E va bene.
-Che è una persona fortissima.|Non è questione di forza.
-Che la cosa è diventata leggera anche per te.|L’ha alzata un’altra persona. A te pesa come prima.`;
const K = { i: 'immagine', s: 'suono', c: 'corpo', e: 'emozione' };
export const SOGNI = []; for (const r of T.trim().split('\n')) { const c = r[0], x = r.slice(1); if (c === '#') { const [id, n] = x.split('|'); SOGNI.push({ id, n, g: [], P: [] }); continue; } const S = SOGNI.at(-1), p = S.P.at(-1); if (c === '=') S.g.push(x); else if (c === '@') S.P.push({ t: x, r: [], no: [] }); else if (c === '?') p.q = x; else if (c === '+') p.si = x; else if (c === '-') p.no.push(x.split('|')); else p.r.push([K[c], r.slice(2)]); }
