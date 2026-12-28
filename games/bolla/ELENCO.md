# La bolla
Quattro al tavolo, ognuno con 100. Prezzo iniziale 10, valore vero 10. Campagna: sei capitoli da due bolle. Partita libera: una delle sei a scelta, 2, 3 o 5 bolle, con debito e ribasso sempre permessi. Nessun contenuto finito: ogni bolla è generata.

**Un turno.** Arrivano compratori e venditori della folla; poi ognuno al tavolo compra, vende o aspetta, uno alla volta (chi apre cambia a ogni turno); poi il prezzo si muove dell'1,5% per ogni persona di differenza. Si compra al massimo 3 per volta; si vende al massimo a quante persone sono arrivate, e i compratori sono gli stessi per tutti.
**La soglia** sale verso il prezzo con il debito in giro e quando il prezzo sta fermo. Se il prezzo la tocca la bolla scoppia: il prezzo cade sotto il valore vero.
**Perché scoppia.** La città ha un numero nascosto di persone (20-190): gli arrivi crescono, poi calano quando ne restano poche; con il prezzo lontano dal valore vero o in discesa, le uscite crescono. Le notizie sulla gente ancora fuori sono sempre vere. Gli spaventi passeggeri sono dichiarati nella notizia.
**Regole dei capitoli:** 1 allo scoppio resta un decimo · 2 debito, e una volta sola la Compagnia sostiene il prezzo · 3 rata ai turni 5, 9, 13… · 4 ribasso · 5 sblocco a un turno noto, valore vero in calo · 6 la vendita si incassa a fine turno, al prezzo nuovo.
**Al tavolo**, con le stesse regole e le stesse informazioni di chi gioca, sette modi: la cifra da raggiungere, chi segue la folla, chi compra a debito, chi imita, chi vende quando è caro, chi conta la porta, chi prova a immaginare i turni seguenti. Il modo resta uguale per tutta la partita.

Le regole, le cifre del gioco e le persone al tavolo sono nostre. I segnali, le quote e i turni non vogliono essere una ricostruzione: storici sono solo i testi dei capitoli.

## Fonti dei testi storici
Lette attraverso un estratto automatico della pagina, dicembre 2026 (Wikipedia in inglese):
- Tulipani: `Tulip_mania` (locande, contratti a termine, febbraio 1637, asta di Haarlem secondo una satira, proposta del 10%, dubbi degli storici).
- Mari del Sud: `South_Sea_Company` (128 sterline a gennaio, 1.000 ad agosto, circa 150 a fine settembre; prestiti della Compagnia; acquisti degli amministratori per tenere il prezzo; Newton).
- Ferrovie: `Railway_Mania` (deposito del 10%, 263 leggi nel 1846, interessi, un terzo mai costruito).
- 1929: `Wall_Street_crash_of_1929` (massimo del 3 settembre, prestiti oltre i due terzi e più dei contanti in circolazione, −23% in due giorni, −89% a luglio 1932).
- Internet: `Dot-com_bubble` (10 marzo 2000, −78% a ottobre 2002, vincolo di sei mesi, pubblicità, 48% ancora vive nel 2004).
- Case: `2000s_United_States_housing_bubble` (massimo a inizio 2006, Phoenix, rate iniziali basse, calo dell'indice nel 2008).

Che il resto delle azioni ferroviarie si pagasse a richiesta della compagnia, e che molti vendessero per pagare, viene solo dal riassunto di una ricerca (Winton, Queen's University Belfast): le pagine non sono state aperte.

## Misure
`node games/bolla/prova.mjs [partite] [capitolo 0-5] [livello]`. Primo posto su quattro dopo due bolle, 200 partite per ogni voce, dal capitolo più basso al più alto. Parità 25%.

| | facile | medio | difficile |
|---|---|---|---|
| sempre fermo | 0-3% | 0-1% | 0-1% |
| a caso | 0-3% | 0-2% | 0-1% |
| resta fino in fondo | 0% | 0% | 0% |
| esce a un turno fisso (5-11) | 13-33% | 5-31% | 4-19% |
| esce appena raddoppia | 9-21% | 4-11% | 2-6% |
| esce al primo calo | 2-13% | 0-5% | 1-6% |
| guarda due segnali | 30-53% | 19-30% | 10-23% |
| guarda i cinque segnali | 46-65% | 33-53% | 19-37% |
| immagina i turni seguenti | 46-74% | 34-73% | 27-57% |

Le bolle durano 8-21 turni (metà fra 11 e 13) e il prezzo massimo va da 15 a 70.
