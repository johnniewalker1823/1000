# Grafica fatta con l'AI: conviene?

**In breve:** sì, si può fare, e con immagini ferme il salto è grande. Personaggi animati e modelli 3D sono più incerti. Partirei da una prova su 8 giochi, non da tutti.

## Che cosa aspettarsi

| Che cosa | Risultato probabile |
|---|---|
| Sfondi, luoghi, copertine, icone | Molto buono |
| Illustrazioni per carte, scelte, GDR, storie | Molto buono: qui cambia di più |
| Ritratti dei personaggi | Buono; la stessa persona con più espressioni va controllata |
| Oggetti, piatti, attrezzi, tessere | Buono |
| Personaggi animati (picchiaduro, sport, omini) | Incerto: i fotogrammi tendono a non combaciare. Meglio pezzi disegnati, mossi dalle animazioni che ci sono già |
| Modelli 3D (auto, armi, arredi) | Discreti per gli oggetti, da alleggerire per il telefono. Persone 3D animate: deludenti |

Non cambia come si gioca: un gioco noioso resta noioso, solo più bello. Ritmici, parole e concentrazione ci guadagnano poco.

## Quanto ci vuole (stime mie)

- **Prova su 8 giochi:** meno di un'ora di lavoro mio, 3-10 dollari.
- **Tutti i giochi che ci guadagnano (rifatta il 25 dicembre):** 1.000-1.500 immagini. Con gli scarti e un modello da 0,04 dollari, 60-120 dollari; con i modelli economici molto meno. Tempo mio: 5-10 ore, che girano da sole.
- La prima stima (30-60 ore, 300-700 dollari) era gonfiata: contava ogni gioco da capo, il modello più caro e tempi da persona. Adesso carte, storie e oggetti prendono le figure da pochi punti comuni (`js/illustra.js`, `js/carta.js`, `js/cose.js`): cambiata lì, la figura cambia in tutti i giochi.
- Restano stime: le prove vere sono i primi 8 giochi.
- Tu dovresti solo dire se lo stile ti piace.

Prezzi trovati per fal, da siti che non sempre concordano: circa 0,04-0,15 dollari a immagine, 0,01-0,03 per togliere lo sfondo, da 0,02 a oltre 1 dollaro per un modello 3D.

## Le difficoltà vere

1. **Uno stile solo per ogni gioco.** Senza regole fisse sembra un collage. Va deciso prima e ogni immagine va guardata.
2. **Il peso.** Oggi tutta l'app pesa circa 42 MB; così arriverebbe a 250-350. Farei scaricare le immagini gioco per gioco, con un tasto «scarica tutto» per chi gioca senza rete.
3. **Leggibilità.** Nei giochi veloci la grafica ricca può nascondere quello che devi vedere: lì si cambia solo lo sfondo.

## La chiave

Non scriverla in chat. Ti farei comparire un modulo protetto dove incollarla: io non la vedo e non finisce nell'app. Su fal metti poco credito prepagato, per esempio 20 dollari.

## La prova che farei

Un gioco per tipo: uno di carte, una storia, un GDR, un mestiere, un picchiaduro, una corsa, uno sport, uno del telefonino. Prima e dopo affiancati, poi decidi.
