# Stormo Levante: fonti e scelte

Gioco originale, ispirato al genere aperto da Wing Commander (Origin, 1990). Dall'opera del 1990 vengono solo la struttura e l'atmosfera. Nome, mondo, navi, personaggi, trama, testi, figure, cabine e musica sono nostri: nessuna immagine, nessun suono, nessun dato e nessuna melodia dell'originale è stato estratto o ricalcato. Niente nemici felini.

## Letto davvero
[W] en.wikipedia.org, «Wing Commander (video game)», testo dell'articolo.
[G] archive.org, guida di riferimento e scheda dei comandi dell'edizione Amiga, testo.
[E] wcnews.com, enciclopedia: schede dei quattro caccia, elenco dei sistemi, pagina delle medaglie. Viste anche alcune schermate, solo per capire come funzionava il gioco: cabine, stanze, navi e inquadrature di questo gioco non le riprendono.
Non leggibili: strategywiki.org (chiede una verifica al visitatore), mobygames.com.

| Che cosa | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| Campagna a rami | Si va avanti anche fallendo, purché si sopravviva; chi perde riceve missioni più difensive e può risalire | [W] | 12 sistemi su 5 livelli, ogni sistema ha un'uscita di chi vince e una di chi ripiega, che si incrociano |
| Due finali | Attacco al comando nemico, oppure ritirata della portaerei | [W] | Sei finali, altri eventi |
| Nome di battaglia | Scelto da chi gioca | [W] | 12 nomi, usati da tutti alla radio |
| Medaglie, gradi, navi migliori | Premio per chi riesce | [W] | 6 medaglie, 5 gradi, 4 caccia |
| Gregari | Ricevono ordini e muoiono per sempre | [W] | 8, con carattere, memoria e ubbidienza propria; possono salvarsi una volta con la capsula |
| Quattro caccia da pilotare | Con progetti nella scatola | [W] | 4, ognuno con la sua cabina e i suoi numeri |
| Bersagli e obiettivi multipli | Più obiettivi per missione | [W] | Pattuglia, attacco, scorta, difesa, ripresa, soccorso, inseguimento, passaggio |
| «La seconda guerra mondiale nello spazio» | Parole dell'autore | [W] | Tono da portaerei: sala piloti, mensa, funerale |
| Vita a bordo | Il bar fa da centro: si parla con chi c'è, si guardano i punteggi, si va alla camerata o alla missione | [G] | Mensa, cuccette, sala piloti e ponte, collegati dalla base |
| Strumenti | Radar, bersaglio, scudi e corazza, energia, carburante, velocità, guasti, comunicazioni | [G] | Le stesse informazioni, che servono a ogni simulatore, in quattro cabine disegnate da noi |
| Rotte | Punti da raggiungere, pilota automatico, ritorno alla portaerei | [G] | Tasto Rotta, mappa, attracco |
| Rivista di bordo come manuale | Consigli e schede | [W] | I consigli li dà Osvaldo in mensa, una cosa a missione |

## Conosciuto, ma non riletto in una fonte
Provocazioni alla radio, assi nemici, mine, musica che cambia col combattimento, 320×200 a 256 colori. Sono usati come abitudini del genere, non come citazioni.

## Scelte nostre
- Figure: navi modellate a triangoli in `modelli.js` e disegnate dal vivo; volti, stanze e cabine scolpiti con funzioni di distanza in `modelli/*.c` e rimpaccati in `quadri.js`. Tavolozza unica di 256 colori con retino.
- Musica: nove temi scritti qui, sintesi a due operatori in `banda.js`. In volo i quattro temi hanno la stessa velocità e si scambiano a ogni battuta.
- Aiuti: il muso segue il bersaglio solo mentre lo si tiene già vicino al mirino, e il colpo si piega di pochi gradi. Misure in `prova.mjs` (`mira`, `schemi`).
- I gregari tolgono poco finché chi gioca non ha messo a segno un colpo: la missione non si vince stando a guardare.

## Regole del combattimento, dopo le rifiniture
- Chi vira e spinge è più difficile da colpire; gli scudi tornano più in fretta con energia da parte.
- Dopo 110 s di duello un caccia nemico smette di scartare; dopo 5 minuti nello stesso punto i caccia rimasti si ritirano, uno ogni 8 s, ma solo se si è combattuto.
- Le ondate in più (`AGG`) saltano per chi vola senza gregari o è in volo da troppo tempo.
- Pesi per livello in `PESI`, tarati con `prova.mjs missioni`.
