// Giorni 8-10 e finali
export default `
## g8.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Sabato. Una settimana esatta. Le scatole sono finite, e con quelle anche le scuse.
[nonnaidea] altro(calmo): La nonna dice che il letto è pronto. Una notte sola. Allora?
[!nonnaidea] altro(calmo): E se stanotte Bice dormisse dalla nonna? Una notte sola.
bice(triste): E lui con chi parla?
> Va bene. Una notte, e domani mattina torni. {cop+7 fid-4 +dallanonna}
  bice(calmo): Allora mi serve il foglio grande. Gli lascio scritto dove vado.
> No. Restiamo insieme. {fid+5 cop-3}
  altro(calmo): Insieme. Va bene. Allora stasera dormiamo tutti nel lettone, e non è una proposta.
---
*giorno

## pianta36
@studio chi:io@studio
Un metro e dieci dal muro di fuori. L’asse è più corta delle altre di due dita, e viene su con il cacciavite come un coperchio.
Sotto c’è un rotolo di carta oleata. «Casa Fantini, 1936. Primo piano.»
foglio:pianta36
«Camera nostra, 3,60. Scale, 2,30. Bambini, 3,00. Stanza piccola, 1,80.» {+pianta36 app:pianta36}
La stanza piccola è in fondo, oltre quella di Bice. Ha una porta, una finestra, e un letto disegnato con cura, con il cuscino.
[mis1] Rileggi le tue misure di questa settimana, una colonna dopo l’altra. Non stanno scendendo a caso. Scendono verso questi numeri.
> Non sta rubando spazio. Sta tornando. {+r6 app:r6 crede+2}
  Dalla scala, la voce di Bice, che non può averti sentito:
  bice(calmo): Te l’avevo detto!
> Bisogna farla vedere a %A. {+r6 app:r6 crede+12 cop+3}
  {Davide|Marta} posa il dito sulla stanza piccola e lo lascia lì.
  altro(paura): Dilà. Lo chiama Dilà. È la stanza di là.
  altro(triste): Ce l’ha detto il primo giorno.
---

## b.g8
@bice chi:bice@bice chi:io@bice
bice(calmo): Lui da grande vuole fare la stanza.
io: E adesso che cosa fa?
bice(pensa): Adesso fa il muro. Ma non è portato.
> E che cosa gli serve, per fare la stanza? {fid+5 +serve app:serve}
  bice(calmo): Quello che serve a tutte. Che uno apre la finestra. Che uno ci lascia le scarpe.
  bice(calmo): Che nessuno chiude la porta quando va via.
> Bice, hai paura di lui? {fid+3}
  bice(calmo): Di lui no. Della porta un po’, perché non sta attenta.
---

## a.g8
@studio chi:altro@studio chi:io@studio
[crede>=40] altro(calmo): Ti credo. L’ho deciso stanotte. Non mi fa stare meglio, ma almeno siamo in due.
[crede<40] altro(triste): Io ci provo, a crederti. Poi scendo a buttare la spazzatura, guardo la casa da fuori, ed è una casa.
> Che cosa ti aiuterebbe? {cop+4}
  altro(pensa): Che tu mi chiedessi come sto prima di chiedermi quanto è largo il corridoio.
  io: Come stai?
  altro(sorride): Male. Grazie. Il corridoio è due metri e qualcosa, l’ho misurato anch’io.
> Vieni, ti faccio misurare. {crede+10}
  Tiene il metro dall’altro capo. Leggete lo stesso numero, tutti e due, ad alta voce.
---

## g8.sera
@cucina luce:sera chi:altro@cucina chi:io@cucina chi:bice@cucina
=> g8.via [cop<30 | cop<45 & crede<40]
[dallanonna] chi:bice@via
[dallanonna] La sedia di Bice è vuota. Avete apparecchiato per quattro lo stesso, senza dirvelo.
[!dallanonna] bice(sorride): Stasera dormo in mezzo. Chi russa esce.
[!dallanonna] altro(calmo): È una casa democratica. Usciamo tutti.
=> sera.scelta [!dallanonna]
=> sera.due [dallanonna]

## sera.due
La sera è corta, e siete in due.
> In cucina con %A, a parlare. {cop+6 sera:cucina}
  => sera.cucina
> In camera vostra, porta chiusa. {cop+5 sera:genitori}
  => sera.genitori
> In camera di Bice, a leggere la volpe ad alta voce al muro. {sera:bice cop-2 +voltemuro}
  @bice chi:io@bice chi:altro@cucina
  Leggi tutta la volpe a una stanza vuota. Quando giri pagina, ti sembra che qualcuno smetta di respirare per ascoltare.
> Nello studio, con il quaderno delle misure. {cop-4 sera:studio +extra}
  => sera.studio
---

## g8.via
altro(duro): Io domattina porto Bice dalla nonna. Non per una notte.
bice(triste): Si può votare?
altro(triste): No, topo.
> Restate. Vi faccio vedere una cosa. [trovati>=6] {crede+22 cop+12}
  Metti sul tavolo tutto: numeri, fotografie, i disegni di Bice in fila. Ci vuole mezz’ora. Nessuno accende la televisione.
  altro(paura): Fino a lunedì. Poi ne riparliamo.
> Vengo con voi. {fine:altrove}
> Andate. Io resto a finire. {fine:luce}
> Resta anche solo fino a lunedì. Te lo chiedo per favore. [fid>=55] {cop+10}
  bice(calmo): Lo chiedo anch’io. Siamo due contro uno.
  altro(triste): Fino a lunedì.
---

## g8.notte
=> g8.nonna [dallanonna]
@genitori luce:notte chi:io@genitori chi:altro@genitori chi:bice@genitori
[fid>=58] Bice ti ha dato il foglio di nascosto, sotto la coperta.
=> foglio.solo [fid>=58]
Tre in un letto da due. Bice dorme di traverso, un piede contro le tue costole.
Verso le due, dalla sua camera vuota, qualcuno comincia a leggere la storia della volpe.
> Ascoltare fino in fondo. {sonno+5}
  dila: La volpe non sapeva nuotare, e lo diceva a tutti, così nessuno glielo chiedeva.
  Non salta una riga. Fa le tue pause. Alla fine della pagina aspetta, come aspetti tu, che qualcuno dica «ancora».
  dila: %F1 {app:r4 +r4}
  Bice, nel sonno, dice «ancora».
> Andare a chiudere quella porta. {sonno+6 fid-2}
  Arrivi alla soglia e la voce si interrompe a metà parola. La stanza è vuota e in ordine. Sul letto, il libro aperto alla pagina giusta.
> Rispondere, piano. {fid+3 +risposto}
  io: È tardi. Continua domani.
  Silenzio. Poi, con la tua voce di sabato scorso:
  dila: Buonanotte. Anche a te.
---
*notte

## g8.nonna
@genitori luce:notte chi:io@genitori chi:altro@genitori chi:bice@via
Alle dieci avete telefonato. Bice aveva già il pigiama e la bocca piena di biscotto.
bice(calmo): Qui di là non c’è nessuno. C’è solo il bagno.
Alle due e un quarto, dalla camera di Bice, che è vuota, una voce dice buonanotte.
dila: Buonanotte, topo.
altro(paura): Quella è mia. L’ho detta io, al telefono.
> Andare a vedere, in due. {crede+10 cop+3 sonno+5}
  Sul letto intatto, il foglio grande di Bice. Lei ha scritto: «SONO DALLA NONNA TORNO DOMENICA». Sotto, con una riga dritta da righello, qualcuno ha disegnato un rettangolo piccolo e solo. {app:r4 +r4}
> Restare dove siete. {cop+2}
  Per un’ora la casa ripete la telefonata, un pezzo alla volta, come si ripassa una lezione. {app:r4 +r4}
---
*notte

## g9.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
[dallanonna] Bice è tornata alle nove e mezza, con un barattolo di marmellata e molte domande. La prima non è per voi: sale di corsa, e la sentite parlare per dieci minuti.
[!dallanonna] Domenica. Fuori c’è il sole e i vestiti di tutti hanno preso lo stesso odore di calce.
altro(calmo): Stasera si decide. Oggi ognuno fa quello che deve fare.
bice(calmo): Io devo dirgli che siamo persone serie.
*giorno

## b.g9
@bice chi:bice@bice chi:io@bice
bice(calmo): Lui dice che gli manca poco. Poi ha finito e non si muove più.
io: Finito che cosa?
bice(pensa): Di tornare com’era.
> E tu che cosa vorresti? {fid+6 detto:racconta}
  bice(imbarazzo): Che gli date la mano. Non proprio la mano. Quello che si dà a una stanza.
> E se noi andassimo via? {fid+1}
  bice(triste): Allora restringe.
  Con le dita fa vedere quanto. Alla fine le dita si toccano.
---

## o.g9
@fuori chi:io@fuori chi:ottavio@fuori
ottavio(calmo): Se dovete spaccare qualcosa, ho la mazzetta e lo scalpello di mio padre. Se dovete murare, c’è Haddad, in fondo alla via. Lavora bene e non fa domande due volte.
> La mazzetta, grazie. {+mazzetta app:mazzetta}
  ottavio(pensa): È pesante. Non la usi con rabbia, ché va storta.
> Lei che cosa farebbe? {+ottaviodice}
  ottavio(calmo): Io ho guidato un tram. Per trentasei anni ho aperto le porte e ho aspettato che la gente salisse. Chieda a uno che ha fatto un altro mestiere.
---
ottavio(calmo): Comunque la sera io sono alla rete. Se serve uno che tiene ferma una cosa, so stare fermo. {+ottavioqui}

## a.g9
@genitori chi:altro@genitori chi:io@genitori
altro(triste): Hai notato che parliamo di più? Da quando abbiamo paura, dico.
> Sì. Mi dispiace che ci sia voluto questo. {cop+6}
  altro(calmo): Anche a me. Però il monolocale era piccolo e non parlavamo lo stesso.
> Parliamo della casa, non di noi. {cop-4}
  altro(calmo): È la stessa cosa. Pensavo lo avessi misurato.
---

## g9.sera
@soggiorno luce:sera chi:bice@soggiorno chi:altro@soggiorno chi:io@soggiorno
Quattro sedie in cerchio. Bice ha messo un foglio su quella vuota: «OCCUPATO».
altro(calmo): Comincia tu. Che cosa facciamo?
> Ce ne andiamo. {+p_via}
  altro(calmo): Domani telefono all’agenzia.
  bice(piange): Ma ha quasi finito!
  => g9.via
> Chiudiamo quel muro. Per bene, una volta sola. {+p_mura fid-6 cop+4}
  altro(calmo): Chiamo Haddad stasera.
  bice(triste): Lui c’è già passato, in questa cosa.
  => g9.dormi
> Nessuna stanza deve restare zitta. Lo facciamo noi, una sera per una. [r2] {+p_sere fid+5}
  altro(pensa): Come annaffiare le piante.
  io: Sì. Con le parole.
  bice(calmo): Lui ci sta. Però gli dovete dire anche le cose noiose.
  => g9.dormi
> Lasciamolo tornare com’era. Poi gli apriamo la finestra. [r6 & r1] {+p_apri fid+8}
  => g9.apri
> Aspettiamo ancora. {cop-6}
  altro(duro): Ancora.
  Bice toglie il foglio dalla sedia e lo piega. Non dice dove lo mette.
  => g9.dormi
---

## g9.via
> Sì. Andiamo via. {fine:altrove}
> Aspetta. Un giorno ancora. {-p_via cop-3 fid+3}
  altro(calmo): Uno. Lo segno sul calendario.
  => g9.dormi
---

## g9.apri
altro(paura): Vuoi dargli un metro e novanta di casa nostra.
io: Erano suoi. Un metro e ottanta, più il muro.
[crede<30 & cop<45] altro(triste): No. Non con lei in casa. Mi dispiace.
[crede<30 & cop<45] bice(calmo): Allora aspettiamo che ci credi.
[crede<30 & cop<45] {-p_apri}
=> g9.dormi [crede<30 & cop<45]
altro(pensa): E come si fa, a dirgli di sì?
bice(calmo): Di sopra deve stare zitto tutto. Dormiamo qui.
Trascinate i materassi davanti al camino. Di sopra spegnete le luci, una per una, e per la prima volta nessuno dice buonanotte alle scale.
@soggiorno luce:notte tutto sera:soggiorno
Alle due comincia. Non colpi, questa volta: un suono lungo, di legno e calce, come una nave che esce dal porto.
bice(chiusi): Bravo. Ancora un po’.
{Davide|Marta} ti stringe la mano finché smette. Poi si sente uno scatto, piccolo, di maniglia. E più niente.
*notte

## g9.dormi
=> sera.scelta9

## sera.scelta9
Resta poca sera. Dove la passi?
> In camera di Bice, a leggere. {fid+6 sera:bice}
  @bice chi:bice@bice chi:io@bice chi:altro@cucina
  La volpe nuota da quando la conoscete. Bice vuole sapere se adesso va anche a trovare i pesci.
> Con %A, in camera vostra. {cop+6 sera:genitori}
  @genitori chi:altro@genitori chi:io@genitori chi:bice@bice
  Parlate di niente con molta cura. È una cosa che si impara.
> Tutti insieme davanti al camino. {fid+3 cop+3 sera:soggiorno}
  @soggiorno
  Bice si addormenta in mezzo a una frase di qualcun altro, e nessuno la finisce.
---
@genitori luce:notte chi:io@genitori chi:altro@genitori chi:bice@bice
[manca>=70] Verso le tre senti ridere piano, in fondo al piano. Poi un «sssh», detto da due.
[manca<70] Alle tre apri gli occhi. Dal fondo del piano arriva un sospiro lungo, da corridoio.
> Andare a controllare. {sonno+5}
  Bice dorme, o fa finta molto bene. Contro il muro in fondo ha appoggiato le ciabatte, in fila, con le punte verso di là.
> Lasciarli ridere. {fid+2 cop-1}
  Dopo un po’ smettono. Prima lei.
---
*notte

## g10.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Lunedì.
[p_apri] Bice scende le scale, si ferma a metà e torna su a guardare ancora.
[p_apri] bice(sorride): C’è! Anche di giorno! È grande come me due volte!
[p_apri] In fondo alla sua camera c’è una porta di legno, chiusa. Sembra che ci sia sempre stata, ed è la verità.
[p_mura] altro(calmo): Haddad viene nel pomeriggio. Vuole sapere quanto è largo di là, dice che così sceglie i ferri.
[p_sere] altro(calmo): Ho fatto un calendario. Ogni sera una stanza. Le scale mi sembrano sfortunate, le ho messe di martedì.
[!p_apri & !p_mura & !p_sere] altro(calmo): Oggi è oggi. Io le valigie le ho tirate giù, stanno all’ingresso. Vuote. Per ora.
bice(calmo): Posso stare a casa?
> No. Ma quando torni siamo qui. Tutti. {fid+4 detto:quisono}
  bice(calmo): Ha sentito anche lui.
> Dopo ne parliamo. {fid-4 detto:dopo}
  bice(triste): Dopo è già oggi.
---
*giorno

## haddad
@bice chi:io@bice chi:haddad@bice
Haddad appoggia l’orecchio al muro, poi la mano, poi si toglie il berretto.
haddad(calmo): Vuoto. Se mi dice quanto è largo di là, da muro a muro, taglio i ferri giusti. Se sbaglia di molto, buco il muro di fuori.
*numero
[numero] haddad(pensa): Combacia. Sua figlia le ha detto qualcosa? No, scusi. Non sono affari miei.
[numero] In tre ore il passaggio è chiuso: ferri, mattoni, malta. Haddad lavora con la porta della camera spalancata e non volta mai le spalle al muro. {+murato fid-8}
[!numero] La punta entra e trova il giorno: un foro tondo, il prato, la rete di Ottavio.
[!numero] haddad(imbarazzo): Di qua si esce in giardino. Il conto non torna. Richiudo e non le faccio pagare niente, ma io qui non buco più.

## tieni
@studio chi:io@studio chi:altro@studio
io: Stasera la porta va tenuta. Tutto il tempo, da fuori, senza lasciarla mai.
[crede>=40] altro(calmo): Con un piede, una spalla e la sedia della cucina. Non la lascio.
[crede<40 & cop>=50] altro(pensa): Non so se ci credo. Ma so tenere una porta. Va bene.
[crede<40 & cop<50] altro(triste): Se mi chiami vengo. Ma non chiedermi di restare fuori mentre voi siete dentro. Non credo di riuscirci.
[crede>=40 | cop>=50] {+a_tiene app:a_tiene}

## chiamarina
@cucina chi:io@cucina
io: Signora Corsi? Sono via Sella 14.
marina(calmo): Quando?
io: Stasera.
marina(pensa): Porto una sedia. Di quelle vecchie, che tengono le porte. {+m_tiene app:m_tiene}

## chiediottavio
@fuori chi:io@fuori chi:ottavio@fuori
io: Mi serve uno che sappia stare fermo.
ottavio(calmo): A che ora?
io: Quando vede quattro luci.
Ottavio non chiede altro. Si va a mettere il cappotto buono. {+o_tiene app:o_tiene}

## b.g10
@bice chi:bice@bice chi:io@bice
bice(pensa): Se stanotte mi chiama, che cosa faccio?
> Mi svegli. Ci andiamo insieme. {fid+8 detto:insieme +patto}
  bice(calmo): Patto?
  Ti dà la mano come fanno i grandi quando vendono una macchina.
> Non rispondi e resti a letto. {fid-7 detto:basta}
  bice(chiusi): Va bene.
  Lo dice troppo in fretta.
---

## g10.sera
@cucina luce:sera chi:bice@cucina chi:altro@cucina chi:io@cucina
Cena presto. Nessuno ha fame, tranne Bice.
=> fine.murata0 [murato]
=> g10.sere [p_sere & fid>=48]
[p_sere] Il calendario è appeso al frigorifero. Bice lo guarda e non dice niente. Quando le chiedi quale stanza vuole per stasera, risponde «quella che non c’è scritta».
=> g10.piccola [manca<71]
altro(calmo): Stanotte dormo vestit{o|a}. Non chiedermi perché.
bice(calmo): Perché hai freddo?
altro(sorride): Ecco. Perché ho freddo.
=> g10.notte

## g10.sere
altro(calmo): Lunedì: camera di Bice. Chi porta le sedie?
bice(ride): Quattro!
=> fine.sere

## g10.piccola
La notte passa. Al mattino Bice ha gli occhi rossi e le ciabatte bagnate.
bice(triste): Non ce la fa. È troppo stretto, e adesso è stanco.
altro(calmo): Non possiamo restare così, a metà. Decidi tu. Io ti vengo dietro.
> Chiudiamo il muro. {fine:murata}
> Andiamo via. {fine:altrove}
> Una sera per stanza, finché serve. [r2] {fine:sere}
---

## g10.notte
@bice luce:notte chi:io@bice chi:altro@genitori chi:bice@di
suono:maniglia
=> notte.insieme [patto & fid>=50 | fid>=66]
Le tre e dieci. Il letto di Bice è vuoto. Le ciabatte non ci sono.
In fondo c’è la porta, chiusa. Sotto, la riga gialla. Dietro, qualcuno canticchia la canzone della pubblicità del detersivo.
=> notte.scelta

## notte.insieme
@bice chi:bice@bice
Le tre e dieci. Una mano piccola sulla faccia.
bice(calmo): Ha aperto. Avevo detto che ti svegliavo.
In fondo la porta è aperta di un palmo. La luce gialla arriva fino al letto.
Prima che tu trovi le ciabatte, lei è già sulla soglia. {+insieme}
bice(sorride): Vado a dirgli che arrivi.
chi:bice@di
La porta, senza fretta, comincia a chiudersi.
=> notte.scelta

## notte.scelta
> Chiamare %A, prima di toccare la maniglia. [!chiamato] {+chiamato}
  => notte.altro
> C’è Marina, con la sua sedia. [m_tiene & !tiene] {+tiene +t_marina chi:marina@bice}
  Marina è salita senza far rumore. Mette la sedia contro la porta e ci si siede, con la borsetta in grembo.
  marina(calmo): Vada. Io so quanto tempo è.
  => notte.scelta
> C’è Ottavio, alla rete, con il cappotto. [o_tiene & !tiene] {+tiene +t_ottavio chi:ottavio@bice}
  Fai un cenno dalla finestra. Due minuti dopo è lì, con la schiena contro la porta e le mani in tasca, come a una fermata.
  ottavio(calmo): Quattro luci. Vada, vada.
  => notte.scelta
> Aprire e entrare subito. [!tiene]
  => notte.solo
> Aprire la porta ed entrare. Fuori, qualcuno la tiene. [tiene]
  => dentro
> Aprire e restare sulla soglia, con un piede fuori. [!tiene]
  => notte.soglia
---

## notte.altro
[crede>=40 | cop>=50] chi:altro@bice
[crede>=40 | cop>=50] {Davide|Marta} arriva scalz{o|a}, guarda la porta, guarda te. Poi ci mette contro la spalla.
[crede>=40 | cop>=50] altro(paura): La tengo. Vai. Vai, ché la tengo. {+tiene +t_altro}
[crede<40 & cop<50] altro(paura): Dov’è? Bice! Bice!
[crede<40 & cop<50] Non guarda la porta: guarda la finestra, il prato, la strada. Scende le scale di corsa. Senti la voce allontanarsi nel giardino.
=> notte.scelta

## notte.soglia
Apri. Tieni la porta con la schiena. È leggera, ma non smette mai di spingere.
Dentro, una lampadina e Bice per terra, con i pastelli. Alza una mano senza voltarsi: un momento.
> Bice, esci subito. {fid-5 detto:basta}
  bice(duro): Finisco il disegno.
> Bice, io sono qui. {fid+4 detto:quisono}
  bice(calmo): Ti ho sentito. Finisco il disegno.
---
[fid>=46] Finisce, firma, si alza. Quando ti passa accanto ha in mano il foglio e la polvere di calce sulle ginocchia.
[fid>=46] chi:bice@bice
=> notte.fuori [fid>=46]
Il disegno non finisce. Ogni volta che alzi la voce, lei ricomincia da capo. Il braccio ti trema.
> Entrare a prenderla. 
  => notte.solo
> Restare così fino a mattina. {sonno+20 cop+2}
  Alle sei e mezza arriva {Davide|Marta}. Alle sette Bice si volta, vi vede tutti e due nella porta, e viene fuori da sola.
  chi:bice@bice chi:altro@bice
  => notte.fuori
---

## notte.fuori
La porta si chiude alle vostre spalle, piano. Dall’altra parte uno scatto, e la luce si spegne.
altro(calmo): Adesso però si decide.
> Murare. Domani stesso. {fine:murata}
> Andare via. {fine:altrove}
> Non lasciare più zitta nessuna stanza. [r2] {fine:sere}
---

## notte.solo
Tre passi. Bice è seduta per terra, con i pastelli in fila. Alza la testa, contenta.
bice(sorride): Ce l’hai fatta! Aspetta che finisco.
Dietro di te, senza un rumore, la porta arriva in fondo alla sua corsa.
Da questa parte non c’è la maniglia.
=> fine.disegno

## dentro
@di luce:notte chi:io@di chi:bice@di
[r6 & tutto] La stanza è piccola e giusta. Un metro e ottanta: ci sta un letto, e chi ci dorme.
[!tutto] La stanza è stretta come un vestito dell’anno prima. I gomiti toccano da tutte e due le parti.
Un pavimento mai consumato. Una finestra di mattoni. I disegni di Bice in fila, e in mezzo uno giallo di polvere. Al centro, lei, con i pastelli.
bice(sorride): Lui è contento. Però non sa dirlo, perché nessuno l’ha mai detto forte.
Poi la stanza parla. Lo fa con quello che ha.
dila: %F1
> Chiedergli che cosa vuole da lei.
  dila: Fammi un po’ di posto.
  Aspetta. Prova ancora, con la voce del primo sabato, quella delle pizze sulle scatole.
  dila: Mancano due pezzi. Li porto su io?
  bice(calmo): Vedi? Vuole che ci stiamo a cena.
> Dirgli di lasciarvi in pace.
  Le pareti non si muovono. La voce arriva da molto vicino, ed è la tua, e non è arrabbiata.
  dila: %F2
  bice(triste): Tu gli hai insegnato quello.
> Dirgli che siete qui. {fid+3}
  dila: Attenzione che è fragile.
  bice(ride): Quella è del signore delle scatole!
  Ridete, dentro un muro, alle tre di notte. La lampadina fa un po’ più luce.
---
[t_altro] Dalla porta, la voce di {Davide|Marta}: «Ci sono. La tengo. Ma non metteteci una vita».
[t_marina] Dalla porta, la voce di Marina: «Sono sei minuti. Fuori quasi un’ora».
[t_ottavio] Dalla porta, la voce di Ottavio: «Io non ho fretta. Ma il pollaio apre alle sei».
> Prendere la mazzetta. La finestra si apre adesso. [p_apri & tutto & mazzetta]
  => fine.stanza0
> Cercare qualcosa per rompere i mattoni. [p_apri & tutto & !mazzetta]
  Hai solo le mani e un temperino da pastelli. I mattoni di Berto sono buoni mattoni.
  dila: Dopo, Bice. Adesso no.
  bice(calmo): Dice che può aspettare. Però bisogna promettere.
  => dentro.altro
> Bice, vieni. Usciamo.
  => dentro.altro
---

## dentro.altro
@bice chi:io@bice chi:bice@bice
Uscite. La porta si richiude da sola, con educazione.
altro(calmo): E adesso?
> Adesso si mura. {fine:murata}
> Adesso si va via. {fine:altrove}
> Adesso nessuna stanza resta più zitta. [r2] {fine:sere}
---

## fine.stanza0
bice(paura): Gli fai male?
io: No. Gli apro gli occhi.
suono:mazzetta
Il primo mattone non vuole. Il secondo si muove. Il terzo cade fuori, nel buio, e si sente l’erba.
Dal buco entra un’aria fredda che sa di prato e di pollaio. I disegni sulla parete si alzano tutti insieme.
suono:mazzetta
Quando la finestra è libera, il cielo è già grigio. La luce arriva sul pavimento per la prima volta in novant’anni, e trova i pastelli.
Fuori, dalla rete, qualcuno conta ad alta voce. Una. Due. Tre.
ottavio(sorride): Quattro!
[t_altro] Dietro di voi la porta è aperta. {Davide|Marta} ha tolto la spalla da un pezzo, e nessuno se n’era accorto. Non spinge più.
[!t_altro] Dietro di voi la porta è aperta. Nessuno la tiene più da un pezzo, e non spinge.
=> fine.stanza

## fine.stanza
@di luce:sera chi:io@di chi:bice@di chi:altro@di
La prima cena la fate lì, con le sedie della cucina. Quattro, e su una ci va il pane.
Bice racconta della scuola. {Davide|Marta} racconta della rata. Tu dici una cosa noiosa, apposta, e poi un’altra.
Il geometra viene a novembre. Misura due volte, perché la pianta del notaio non gli torna.
«Tre e sessanta. Due e trenta. Tre. Uno e ottanta. Più i tramezzi. Fa undici metri.» Lo scrive e firma.
A Natale rimisuri tutto. Il giorno della Befana, ancora. Undici metri.
Una sera trovi Bice seduta per terra nella stanza piccola, con il gatto disegnato quasi finito. Parla del suo compleanno, a voce normale.
io: Bussi mai, al muro?
bice(calmo): No. Perché?
io: Per sentire se risponde.
bice(sorride): Ma si bussa a chi è di là.
Colora un baffo, con la lingua fra i denti.
bice(calmo): Lui adesso è di qua.
*fine stanza

## fine.sere
@bice luce:sera chi:io@bice chi:bice@bice chi:altro@bice
Il calendario ha un colore per stanza. Il lunedì si cena in camera di Bice, il martedì sulle scale con i piatti sulle ginocchia, il mercoledì in lavanderia, che è più accogliente di quanto si pensi.
Da fuori sembrate una famiglia che non sa stare ferma. Ottavio, la sera, conta le luci e a volte saluta.
Le misure vanno e vengono di un dito. Quando avete la febbre tutti e tre, in quattro giorni perdete diciassette centimetri. Poi guarite, e li ridà.
altro(calmo): E quando lei sarà grande e andrà a vivere da un’altra parte?
Bice, sotto il tavolo, sta spiegando a qualcuno come si gioca a scopa.
> Allora parleremo noi due.
  altro(sorride): Dopo tutti questi anni avremo finito le cose da dire.
> Ci penseremo.
  altro(sorride): Diglielo tu, a lui. Che ci penseremo.
---
Dal muro in fondo, con la voce di qualcuno che ha imparato bene:
dila: Raccontami.
*fine sere

## fine.murata0
Bice mangia tutto, sparecchia il suo piatto e lava quello che avanza.
bice(calmo): Posso andare a letto?
Quella notte non succede niente. La ascoltate tutta.
=> fine.murata

## fine.murata
@bice luce:sera chi:io@bice chi:bice@bice chi:altro@cucina
Il muro è doppio, intonacato, dipinto. Haddad ha fatto un lavoro pulito.
In una settimana le stanze riprendono le misure del notaio. Quattro e dieci. Due e cinquanta. Quattro e venti. Le finestre non si muovono più, i gradini sono diciotto.
La sera apparecchiate per tre. È Bice che mette i piatti.
A novembre parla con i compagni. A dicembre Tobia viene a fare merenda. La maestra dice che è un’altra bambina, e lo dice come una buona notizia.
Una sera passi davanti alla sua porta. È seduta sul letto, con la faccia verso il muro in fondo.
io: Con chi parli?
bice(calmo): Con nessuno.
Hai aspettato settimane, per questa risposta. Non è una bugia. È la prima volta che la verità è così corta.
Più tardi, quando dormono tutti, vai a bussare. Tre colpi.
Resti lì finché hai freddo ai piedi.
*fine murata

## fine.altrove
@ingresso luce:giorno chi:io@ingresso chi:bice@ingresso chi:altro@ingresso
Le scatole non erano nemmeno state buttate. In due giorni la casa è di nuovo undici metri e ottanta di eco.
Bice sale da sola a salutare. Quando scende ha gli occhi rossi e le mani sporche di calce.
bice(triste): Ha detto «buonanotte». Era giorno.
L’appartamento nuovo è al terzo piano, sessantun metri quadri. I muri sono di cemento, i vicini si sentono, e sono vicini.
Ogni sabato mattina Bice prende il metro e misura la sua stanza. Due e novanta. Lo scrive sullo stipite, con la data.
io: È cambiata?
bice(calmo): No.
Dovrebbe essere contenta. Lo siete voi.
A gennaio arriva un biglietto di Ottavio, con dentro una foglia secca. La casa è venduta: una coppia, un bambino di sei anni che parla poco.
«La sera li saluto dalla rete», scrive. «Brava gente. Ieri, di sopra, ne ho contate quattro.»
*fine altrove

## fine.disegno
@di luce:notte chi:io@di chi:bice@di
Bice disegna. Tu tieni la mano sul legno, dove la maniglia dovrebbe essere, e intanto le reggi il foglio.
Non fa freddo e non fa caldo. La lampadina non ronza. Dieci minuti, forse. Hai il tempo di vedere il gatto, e poi il sole.
dila: Sono qui.
Non è la tua voce. È quella di {Davide|Marta}, e viene dall’altra parte. La porta si apre.
@bice luce:giorno chi:io@bice chi:bice@bice chi:altro@bice
{Davide|Marta} è per terra, con la schiena contro il muro e addosso i vestiti di lunedì.
altro(piange): Mercoledì. È mercoledì.
Sul pianerottolo ci sono due carabinieri, un cane, e Ottavio con le uova in mano.
Bice sta bene. Tu stai bene. Lo scrivono anche sul verbale, alla riga «note», perché non c’è una riga per il resto.
La casa la vendete in primavera. {Davide|Marta} non ha più voluto sapere che cosa c’era, e da allora lascia aperte tutte le porte, anche quella del frigorifero.
Il disegno è appeso in cucina, nella casa nuova. Una stanza, una lampadina, quattro persone.
io: Siamo in tre, Bice.
bice(calmo): Sì. Voi non contate mai bene.
*fine disegno

## fine.luce
@cucina luce:giorno chi:io@cucina chi:bice@via chi:altro@via
{Davide|Marta} carica due valigie e una scatola di conchiglie. Bice abbraccia lo stipite della sua camera, poi te.
bice(triste): Gli leggi tu la volpe?
@bice luce:sera chi:io@bice
La leggi. La prima sera ti sembra ridicolo, la seconda meno. Di giorno misuri, di sera leggi.
Camera, tre e sessanta. Scale, due e trenta. Camera di Bice, tre metri giusti. In fondo adesso c’è una porta, anche di giorno.
Non ti chiama. Non ti ha mai chiamato. Quando passi, ti ripete quello che ha sentito in questa casa, piano, per tenerti compagnia.
dila: Buonanotte. Non a te. Anche a te.
La domenica telefoni. Bice va subito al punto.
bice(calmo): Quanto è largo, adesso?
io: Uno e ottanta.
bice(pensa): Allora ci stai.
Dalla rete, la sera, Ottavio vede una finestra accesa in più. Alza la mano. Qualcuno, da dentro, gli risponde.
*fine luce
`;
