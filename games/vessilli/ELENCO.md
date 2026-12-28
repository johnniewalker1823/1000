# Vessilli: fonti e scelte

Gioco originale nello stile di generals.io. Dall'originale vengono solo le regole del genere. Nome, casate, volti, valli, sfide, testi, disegni e suoni sono nostri. Non è collegato all'originale.

**Come sono state lette le fonti.** Due pagine si sono aperte e sono state lette attraverso un riassunto: la wiki e la pagina del simulatore `strakam/generals-bots` su GitHub, che dichiara di seguire le regole dell'originale. La guida ufficiale (wiki.generals.io) e la wiki di Reddit non si aprivano da qui: di quelle ci sono solo estratti trovati con la ricerca.

| Che cosa | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| Rocca e città | Un soldato ogni due mosse | wiki di generals-bots | Uguale |
| Terra | Un soldato per casella ogni 50 mosse (25 turni di due mosse) | wiki di generals-bots; estratto di wiki.generals.io sui round di 25 turni | Uguale: l'«adunata» |
| Marcia | Tutti meno uno, oppure metà per difetto; servono almeno due soldati | wiki di generals-bots | Uguale |
| Scontro | Si annullano a coppie, a parità resta chi difende | wiki di generals-bots | Uguale |
| Vista | Le proprie caselle e quelle attorno | wiki di generals-bots | Uguale, diagonali comprese |
| Generale preso | Tutto il regno passa a chi lo prende, con i soldati dimezzati per eccesso | pagina di generals-bots | Uguale: la «rocca» |
| Squadre | Muovere su un compagno unisce i soldati e la casella passa a chi muove; si perde quando cadono tutti i generali | pagina di generals-bots | Uguale, ma se cade la rocca di chi gioca la partita finisce |
| Città neutrali | 40-50 soldati | estratti di arXiv 2507.06825 e di un gist | 22-34, perché le valli sono più piccole |
| Mappe | 20-30 caselle di lato in due, 30-40 in otto | estratto di wiki.generals.io | 12×16 in due, 15×19 in quattro: si leggono su un telefono |

## Non trovato, deciso da noi
- **Ordine delle marce nello stesso passo:** prima chi si sposta in casa, poi gli attacchi, per ultime le rocche; a parità ci si alterna.
- **Palude:** toglie un soldato ogni due passi. Nell'originale ci sono paludi, ma una fonte con i numeri non è stata trovata.
- **Rocca conquistata:** diventa un borgo.
- **Sagome nella nebbia:** monti, acqua, borghi e torri si intravedono uguali.

## Nostre
- **Torri di guardia:** 12 soldati da battere, non producono, ma si vede a quattro caselle di distanza.
- **Sei casate** con modi di giocare diversi, scritti nella scheda del gioco.
- **Cinque valli disegnate**, simmetriche; quelle generate scelgono rocche con quanta più terra possibile alla pari.
- **Dodici sfide** su mappe disegnate. Le soglie delle stelle vengono dalle partite simulate.
- **Due contro due:** per vincere bisogna aver preso di persona almeno 25 caselle, così non basta aspettare l'alleato. L'alleato gioca un livello sotto.
- **Nessun potenziamento.**

## Avversari
Leggono solo la vista della loro squadra e la classifica, che è pubblica. Quello che esce dalla vista resta nella loro memoria com'era. Fanno al massimo una marcia per passo. Il livello cambia ritardo, passi persi, prudenza e quanti soldati sanno radunare: mai le regole.

## Prove
`node games/vessilli/prova.mjs [partite] [duello|tutti|squadre] [stili] [livelli] [valle]`, `prova.mjs caratteri`, `prova.mjs sfide`.
