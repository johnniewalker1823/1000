// Sul telefono parte subito l'app. Su un computer l'app gira dentro una cornice che le dà la forma e la grandezza giuste (js/computer.js).
// Computer: c'è un mouse e la finestra è grande. Un telefono, anche girato, o un tablet non cambiano in niente.
const grande = self === top && matchMedia('(hover:hover) and (pointer:fine)').matches && innerWidth >= 800 && innerHeight >= 500;
if (grande) import('./computer.js'); else import('./app.js');
