# Reparto notte

**È un gioco originale.** Nome, protagonista, venti sogni, luogo di passaggio, disegni, tavolozze, livelli, testi, musica e suoni sono stati inventati e fatti per Mille. Dall'opera d'epoca indicata fra le etichette viene solo il genere: un sogno sotto anestesia a scene fisse, pericoli presi dalle cose quotidiane, si impara sbagliando. Nessuna sua scena, figura, musica o frase è ripresa o ridisegnata.

## Che cosa si è letto dell'opera d'epoca, e dove
Tutto da Wikipedia, voce «Weird Dreams» (testo letto il 28 dicembre 2026):
- cornice: chi sogna è in sala operatoria; dopo ogni sconfitta si torna lì, poi si riprende; alla fine ci si sveglia;
- un contatto basta per perdere, e in certi posti si perde anche restando troppo a lungo; nessun salvataggio;
- circa quindici pericoli diversi; gli oggetti di norma non passano da una scena all'altra; i progressi sono in percentuale e tempo;
- le recensioni lodavano le immagini e criticavano la difficoltà frustrante.

Da un riassunto di ricerca in rete (non dalle recensioni lette per intero): comandi giudicati lenti a rispondere.

**Non trovato o non letto:** l'elenco ordinato delle scene, le soluzioni, il numero di vite, la novella, le recensioni originali. C64-Wiki ha risposto con una pagina d'errore. Non serve al gioco, che ha scene sue.

## Che cosa ne segue qui
Stesso genere, difetti corretti: comandi pronti, salvataggio a ogni sogno, ripresa in poco più di un secondo, un segnale prima di ogni pericolo, il motivo della sconfitta scritto sotto l'immagine, aiuto in tre gradi (che cosa guardare, la regola, si guarda come si fa).

## La cornice (nostra)
Nora dorme in reparto la notte prima dell'alba. Chi viene preso si sfa in piume, per poco più di un secondo si ritrova in sala operatoria (`sala.js`: lampada, figure in controluce, mani, il battito che inciampa; un tocco salta) e ricomincia. Alla fine Nora si siede sul letto; i calzini rossi sulla sedia gocciolano.

## La distesa (nostra)
Fra un sogno e l'altro si cammina in una pianura vuota con porte in piedi da sole (`passaggio.js`). Le porte arrivano a gruppi, si aprono una dopo l'altra e lasciano vedere il sogno che c'è dietro; quelle passate cadono a terra. A ogni ritorno cambiano sole, ombre e letto, che è sempre più vicino; a ogni gruppo cambia il luogo: griglia, acqua, sedie, tende, neve che sale, alba.

## Le cose da portare (nostre)
La sagoma sulla porta dice che cosa serve. Si raccolgono passando, prima dell'uscita: lampadina (biblioteca → giostra), ombrello (tetti → mezzogiorno), gomitolo (sartoria → giardino).

## Le stonature (nostre)
In ognuno dei primi quindici sogni una cosa sola è sbagliata e compare in silenzio dopo qualche secondo (`stonature.js`). Non serve a passare e non fa perdere.

## Il battito (nostro)
Sopra le frecce scorre il battito di Nora: 58 quando tutto è quieto, fino a 136 quando il pericolo è vicino. Si vede e si sente, e fa da avviso in più. Lo calcola `paura()` in `sogno.js` dalla distanza dal pericolo.

## I venti sogni (tutti nuovi)
| | Sogno | Segnale | Regola |
|---|---|---|---|
| 1 | La corsia | due fanali nel buio, bassi o alti | letti bassi si saltano, letti volanti si passano chinandosi |
| 2 | Il guardaroba | la lampadina ronza | con la luce non ci si muove |
| 3 | Il cassettone | il cassetto trema | si sale sui cassetti aperti mentre il buio sale, poi si alza la finestra |
| 4 | La tavola | la teiera si inclina | l'onda di tè si aspetta su un piattino |
| 5 | Il telefono | il telefono trema | si riporta la cornetta saltando le frustate del filo, due volte |
| 6 | I tetti | il cielo lampeggia | si plana con l'ombrello, mai sotto il fulmine |
| 7 | Il ferro | sbuffo e spia accesa | ci si rannicchia nelle pieghe |
| 8 | La biblioteca | lo sciame si alza | le pagine vanno verso la lampada accesa per ultima |
| 9 | La sala d'attesa | moto sempre uguale | si nuota fra i paralumi e si respira sotto le campane |
| 10 | La galleria | scricchiolio | la cornice vuota cammina solo se le si danno le spalle |
| 11 | Il salotto | semaforo | treno basso: mensola; treno alto: a terra, giù |
| 12 | La sartoria | le forbici si sentono | corsa: strappi, bottoni, aghi appesi |
| 13 | L'orologio | la catena trema | i pesi cadono sempre nello stesso ordine |
| 14 | La palla di vetro | l'occhio si allarga, la neve si alza | ci si regge a un lampione |
| 15 | Le persiane | due occhi bassi nel buio | ogni finestra aperta ricaccia il buio |
| 16 | Il mezzogiorno | la polvere si alza | l'ombrello ripara dal sole, ma il vento lo strappa |
| 17 | La giostra | il cavallo scende | si passa da un cavallo all'altro sopra la fossa |
| 18 | Il giardino | le ombre dei cipressi | si passa dal varco con l'ombra sbagliata |
| 19 | La natura morta | il colore cola | regge solo ciò che è già dipinto |
| 20 | La spiaggia | l'ombra si stacca | l'ombra rifà la strada in ritardo e si scavalca |

## Immagine e suono
320×200 punti, al massimo 32 colori per scena (scelti fra 4096), sfumature a retino 4×4, tutto disegnato da `tela.js`. Nora è alta 56 punti e cammina con `js/passo.js`. Le forme che fanno perdere hanno le misure del disegno. Musica in `banda.js`: una nota tenuta e un motivo di poche note per ogni sogno, scritti per questo gioco.

## Misure
`node games/reparto/prova.mjs [id] [quante]`: robot bravo, lo stesso con i comandi in ritardo di un decimo di secondo, chi fa a caso, chi tiene solo «avanti», chi sta fermo.
