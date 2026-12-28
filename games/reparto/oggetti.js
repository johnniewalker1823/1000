// Le cose che si portano da un sogno a un altro. Colori fissi, così sono uguali dappertutto. (x, y) è il centro.
export const NOMI = { lampadina: 'una lampadina', ombrello: 'un ombrello', gomitolo: 'un gomitolo di filo' };
const forma = {
  lampadina: (T, x, y, C) => { T.oval(x, y - 2, 4.5 + C.e, 4.8 + C.e, C.a ?? 7); T.rect(x - 2 - C.e, y + 2, 4 + C.e * 2, 4 + C.e, C.a ?? 5); if (C.a === undefined) { T.oval(x - 1.4, y - 3.4, 1.7, 1.9, 12); T.rect(x - 2, y + 4, 4, 1, 6); } },
  ombrello: (T, x, y, C) => { T.poli([[x - 3 - C.e, y - 6], [x + 3 + C.e, y - 6], [x + .8 + C.e, y + 7], [x - .8 - C.e, y + 7]], C.a ?? 11); T.rect(x - .5 - C.e, y - 10, 1 + C.e * 2, 4, C.a ?? 1); T.filo([[x, y - 9], [x + 1, y - 11], [x + 3, y - 10], [x + 3, y - 8]], .8 + C.e * .6, C.a ?? 5); if (C.a === undefined) T.rect(x, y - 5, 1, 10, 10); },
  gomitolo: (T, x, y, C) => { T.oval(x, y, 5 + C.e, 5 + C.e, C.a ?? 11); if (C.a === undefined) for (const d of [-2.4, .2, 2.6]) T.filo([[x - 4 + Math.abs(d), y + d + 1.5], [x, y + d - .6], [x + 4 - Math.abs(d), y + d - 2]], .45, 10); T.filo([[x + 3, y + 4], [x + 7, y + 5], [x + 9, y + 3]], .6 + C.e * .5, C.a ?? 11); },
};
export const oggetto = (T, P, k, x, y) => { forma[k](T, x, y, { e: 1, a: 1 }); forma[k](T, x, y, { e: 0 }); };
export const sagoma = (T, P, k, x, y) => forma[k](T, x, y, { e: 1, a: 1 });
