# Il collegio di musica (`collegio`)

Dai 6 ai 20 anni con uno strumento. La settimana si sceglie in pochi tocchi; lezioni, saggi, concorsi ed esami si suonano davvero con il dito.

## Diverso da
`testalta`, `accademia` e gli altri giochi di crescita: qui la prova è sempre musicale. Dai giochi di ritmo e d'orecchio: qui le prove stanno dentro una vita, e quello che si è studiato cambia come si presentano.

## Una partita
28 settimane (due all'anno), 28 lezioni, 15 serate (saggi, 3 esami a 10, 14 e 20 anni, fino a 4 concorsi a 12, 15, 17 e 19), circa 24 eventi, 11 finali. Circa 19 minuti di sola musica; con scelte e lettura si stimano 50-70 minuti. Si interrompe e si riprende sempre: una prova lasciata a metà ricomincia dall'inizio.

## Strumenti: tre gesti
| Strumento | Gesto |
|---|---|
| Pianoforte | tocco sul tasto; in alto piano, in basso forte |
| Violino | il dito è l'arco: va di lato sulla riga della nota, a ogni nota cambia verso o riga; lento piano, veloce forte |
| Tromba | dito tenuto sulla posizione per tutta la nota; si lascia per respirare, l'aria finisce |

## Prove (60 livelli ciascuna, salgono e scendono da sole)
| Prova | Che cosa si fa | Che cosa conta |
|---|---|---|
| Scale | note di seguito, a tempo | altezza e tempo |
| Ritmo | quattro battiti ascoltati e ripetuti | solo il tempo |
| Orecchio | frase da rifare a memoria | solo l'altezza, senza fretta |
| Lettura | note scritte | altezza; il tempo dai livelli più alti |
| Espressione | piano e forte, corte e lunghe | anche forza o durata |
| Brano | una frase dopo l'altra, con accompagnamento | altezza e tempo |
Ai livelli bassi chi gioca suona solo le note principali: le grigie le fa chi accompagna. Ciò che si è studiato si illumina sullo strumento, il resto si legge soltanto. Le doti aiutano la guida, non suonano.

## La vita
10 attività (scale, brano, solfeggio, scuola, amici, casa; poi insieme, bottega, bambini, serate). Voglia, fatica, soldi, scuola. 58 eventi, 53 ordinari e 5 che nascono da come si vive (concorso, voglia finita, mano stanca, pagella, retta). Gli eventi già visti in altre partite tornano meno spesso. Quello che è stato scelto con Emma, Tobia, Livia, Bruna, i maestri e la famiglia cambia eventi, strade ed epilogo.
**Persone:** 3 primi maestri, 2 maestri del corso superiore, 5 amici e compagni (Emma, Tobia, Livia, Bruna, Alex), famiglia di 4, custode, professore, 4 rivali di concorso oltre a Livia, 3 giurati.
**Finali:** solista, orchestra, quartetto, insegnante, liuteria, banda, comporre, forno, altri studi, il giovedì sera, la custodia riaperta.

## Repertorio: 16 brani di pubblico dominio
Le note sono estratte da un programma dai sorgenti LilyPond di Mutopia (`github.com/MutopiaProject/MutopiaProject`, cartella `ftp/`), non a memoria. I sorgenti sono CC0, tranne i tre segnati CC-BY-SA.
| Brano | Autore | Sorgente |
|---|---|---|
| Inno alla gioia | Beethoven | BeethovenLv/ode |
| The First Noel | canto popolare inglese | Traditional/first_noel |
| Ninna nanna op. 49 n. 4 | Brahms | BrahmsJ/LullabyBrahms-C |
| Wiegenlied D 498 | Schubert | SchubertF/D498 |
| Melodia op. 68 n. 1 | Schumann | SchumannR/O68 (CC-BY-SA) |
| Minuetto in sol | Petzold, dal Quaderno di Anna Magdalena | BachJS/BWVAnh114 |
| Greensleeves | canto popolare inglese | Traditional/greensleeves |
| Tema della sonata K 331 | Mozart | MozartWA/KV331 |
| Sonatina op. 36 n. 1 | Clementi | ClementiM/O36 |
| La primavera | Vivaldi | VivaldiA/O8 (CC-BY-SA) |
| Valzer op. 39 n. 15 | Brahms | BrahmsJ/O39 |
| Largo dalla Sinfonia n. 9 | Dvořák | DvorakA/O95/Sym9 (CC-BY-SA) |
| Nell'antro del re della montagna | Grieg | GriegE/O46 |
| Passeggiata | Musorgskij | MussorgskyM/promenade-1 |
| Per Elisa | Beethoven | BeethovenLv/WoO59 |
| Eine kleine Nachtmusik K 525 | Mozart | MozartWA/KV525 |

**Nostri:** tonalità scelta, tempo, abbellimenti tolti, valori raddoppiati in Per Elisa, accompagnamento calcolato (accordi semplici). Le posizioni della tromba vengono dal calcolo di pistoni e armonici, senza fonte esterna. L'esame, i concorsi e il collegio sono inventati: non seguono un regolamento reale.

## Numeri (`node games/collegio/prova.mjs 100`, livello medio, 100 vite per tipo)
| Chi gioca | Lezioni | Saggi | Diploma | Stelle | Nota |
|---|---|---|---|---|---|
| mai studio | 0,81 | 0,60 | 77% | 1,99 | mai solista |
| sempre studio | 0,93 | 0,81 | 27% | 1,27 | 5,5 crisi, 2,1 infortuni, smette 73% |
| a caso (la settimana) | 0,88 | 0,73 | 76% | 2,62 | 1,3 infortuni |
| equilibrio | 0,91 | 0,79 | 93% | 2,96 | |
| bravura e pigrizia | 0,94 | 0,82 | 100% | 3,00 | mai solista |
| poca bravura, diligenza | 0,83 | 0,69 | 71% | 1,98 | |
| bravura ed equilibrio | 0,97 | 0,91 | 100% | 3,00 | solista 67% |
| amici e gruppo | 0,87 | 0,77 | 85% | 2,79 | orchestra 25% |
| bottega e scuola | 0,86 | 0,77 | 90% | 2,65 | altri studi 99%, liuteria 35% |
| non suona mai | 0,00 | 0,00 | 0% | 1,00 | smette 64% |
| tocca a caso | 0,11 | 0,01 | 0% | 1,00 | |
| batte sempre uguale | 0,14 | 0,01 | 0% | 1,00 | |

Cinque partite di fila: 22, 21, 23, 22, 21 eventi, di cui nuovi 22, 11, 7, 4, 5.

## Lingue
Italiano, inglese, tedesco, russo, cinese: 487 frasi, una lingua per file in `lingue/`. Cinese: 2,9% di parole oltre il livello 4, 5,9% contando le parole di musica. Titoli e autori dei brani e la schermata dei punti restano in italiano.

## Limiti
- I numeri sopra vengono da chi gioca simulato, non da persone.
- L'accompagnamento è semplice e a volte diverso dall'armonia dell'autore.
- Chi suona molto bene arriva a tre stelle anche studiando poco: quello che perde è la strada da solista.
