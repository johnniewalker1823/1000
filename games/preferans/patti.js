// Le convenzioni, raccontate. Solo quello che si è letto nelle fonti; dove si è dovuto scegliere, è scritto.
export const REGOLE = {
  soci: ['Il {vist} risponde in pieno: ogni presa che manca alla difesa costa in {gora} quanto il contratto.', 'Se il contratto cade, le prese le segna tutte chi ha detto vist: è lo {zlobskij}. A chi ha passato resta la {konsoljacija}.', 'Un punto di {pulja} vale 10 vist, uno di {gora} ne toglie 10.'],
  leningrado: ['Montagna e vist si scrivono doppi. La {pulja} no, ma alla fine un suo punto vale 20 vist.', 'Il {vist} risponde a metà: ogni presa che manca costa metà del contratto.', 'Se il contratto cade, le prese della difesa si dividono a metà con chi ha passato: è il {gentlmenskij}.'],
  rostov: ['Niente {gora}: per ogni punto di penalità si pagano 5 vist a ciascuno degli altri.', 'Il {vist} risponde a metà.', 'Nella mano a passare il {prikup} resta coperto. Chi prende meno segna 5 vist per ogni presa degli altri due.'],
  tutte: ['Un contratto da 6 vale 2, da 7 vale 4, da 8 vale 6, da 9 vale 8, da 10 vale 10. Il {mizer} vale 10.', 'Ogni presa della difesa vale altrettanti vist. Se il contratto cade, per ogni presa mancante ognuno riceve quella stessa somma.', 'Contro 6 la difesa deve 4 prese, contro 7 ne deve 2, da 8 in su 1. Con due vist la quota si divide; quando è una sola, risponde chi ha detto vist per secondo.', 'A passare ogni presa costa un punto. Chi non ne fa nessuna segna un punto di {pulja}.', 'Il {mizer} si dice solo come prima parola, e lo supera solo un 9.'],
};
export const DUBBI = [
  'Rostov: la voce inglese dice che la montagna non si usa e si paga in vist; quella russa descrive una montagna di partenza da consumare. Qui vale la prima.',
  'A passare: la voce russa toglie a tutti il minimo («amnistia»), quella inglese scrive ogni presa. In tre il saldo finale è lo stesso, e qui si scrive ogni presa.',
  'L’asta: secondo la voce inglese la prima mano può sempre pareggiare; secondo quella russa può farlo solo quando si resta in due. Qui vale la russa.',
  'Per Rostov nessuna delle due dice a chi vanno le prese quando il contratto cade: qui come a Soči. E se a passare in due prendono il minimo, qui si dividono i vist: è una scelta nostra.',
  'Restano fuori varianti che le fonti danno come facoltative: vist obbligato su 6 picche («Stalingrado»), mizer senza tallone, prezzi che crescono nelle mani a passare di fila, premi del tallone per chi dà le carte, aiuto di chi chiude prima la pulja.',
];
export const FONTI = 'Fonti: Wikipedia in russo, voce «Преферанс», e Wikipedia in inglese, voce «Preferans». Pagat.com elenca le quattro varietà ma non ne pubblica ancora le regole.';
