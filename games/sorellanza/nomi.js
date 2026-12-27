// Le sette case, i mondi, i nomi e i volti d’origine. I valori di volto seguono l’ordine di TRATTI in regole.js.
export const INDOLI = ['superba', 'leale', 'diffidente', 'collerica', 'cortese', 'devota', 'spregiudicata'];
export const CASE = [
  { n: 'Aldemar', m: 'Altacorte', di: 'il mondo delle colonne, dove da quattro secoli siede il trono', ind: 'superba', carat: 'Misurano tutto in antichità. Un favore lo accettano come un tributo, un’offesa la tengono per tre regni.', col: '#c9a24a', col2: '#6e1f2a', volto: { t: [2, 5, 3, 6, 6, -4, -2, 0, 3, 5, -2, 3, 3, 3], o: [2, 0, 2], k: [3, 2, 3] } },
  { n: 'Serravento', m: 'Cresta', di: 'il mondo delle montagne, dove ogni valle ha la sua guarnigione', ind: 'leale', carat: 'Promettono poco e mantengono. Mandano i figli in guerra per primi, e li contano al ritorno.', col: '#8fa3b8', col2: '#2b3a4c', volto: { t: [5, 3, 1, 2, -1, 1, -4, -3, 6, 7, 1, 6, 1, 6], o: [0, 0, 1], k: [0, 2, 0] } },
  { n: 'Mornas', m: 'Acquanera', di: 'il mondo dei laghi, che vive di sale e di prestiti', ind: 'diffidente', carat: 'Parlano piano e fanno i conti due volte. Sanno sempre chi è entrato in casa loro, quasi mai lo dicono.', col: '#6fa8a0', col2: '#1f3d40', volto: { t: [-3, 0, 4, 8, 0, -6, -3, 2, -5, -4, 4, -3, 6, 1], o: [1, 1, 2], k: [3, 3, 2] } },
  { n: 'Brandis', m: 'Fornace', di: 'il mondo delle fonderie, che arma tutti gli altri', ind: 'collerica', carat: 'Si offendono in fretta e in fretta si battono. Rispettano chi sopporta il caldo e chi non abbassa gli occhi.', col: '#c4643a', col2: '#4a2018', volto: { t: [-5, 8, 5, -2, 2, 0, 2, 3, 4, 8, -4, 8, -6, -3], o: [2, 2, 1], k: [1, 3, 1] } },
  { n: 'Lysande', m: 'Verzura', di: 'il mondo dei giardini, dove si firmano le paci', ind: 'cortese', carat: 'Dicono di sì con grazia e di no con più grazia ancora. Collezionano alleati come altri collezionano piante.', col: '#93a860', col2: '#33421f', volto: { t: [4, -4, -4, -4, -6, 6, 4, 5, 0, -4, 6, -4, 4, -1], o: [1, 2, 1], k: [2, 1, 2] } },
  { n: 'Tessaro', m: 'Neve Alta', di: 'il mondo del ghiaccio, retto da chi prega e da chi scava', ind: 'devota', carat: 'Digiunano, ricordano, aspettano. Una parola detta nelle loro cappelle dopo cent’anni è ancora lì.', col: '#c3bcd6', col2: '#3c3654', volto: { t: [8, -2, 0, 3, -3, -1, -5, -5, -2, -1, 2, -6, 8, 8], o: [0, 0, 0], k: [0, 0, 3] } },
  { n: 'Corvane', m: 'Capo Rame', di: 'il mondo degli arcipelaghi, nobile da appena sei generazioni', ind: 'spregiudicata', carat: 'I nonni assalivano le navi, i nipoti le assicurano. Tutto ha un prezzo e nessuno si vergogna di chiederlo.', col: '#a583b5', col2: '#3a2346', volto: { t: [-2, 1, -3, 1, 5, 4, 6, 7, 2, 1, 3, 2, -2, -8], o: [2, 1, 2], k: [3, 3, 3] } },
  { n: 'L’Ordine', m: 'Pietralba', di: 'il mondo della Casa del Lino', ind: '', carat: '', col: '#cfc8ba', col2: '#4a463f', volto: { t: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], o: [2, 1, 0], k: [3, 2, 1, 0] } },
  { n: 'Case minori', m: '', di: '', ind: '', carat: '', col: '#9b9384', col2: '#3d3a34' },
];
const l = s => s.split(' ');
export const NOMI = [
  [l('Aldric Teodoro Corrado Ottone Manfredi Lotario Guelfo Ruggero Arrigo Folco'), l('Costanza Matilde Adelaide Imelda Berta Gisella Ermina Oda Isotta Beatrice')],
  [l('Ennio Bastiano Rinaldo Ivo Martino Gaddo Tancredi Lapo Neri Ulrico'), l('Brunilde Ginevra Alda Norma Tullia Freda Ilda Marzia Elda Rosmunda')],
  [l('Silvano Emerico Cosmo Lazzaro Saul Elio Damiano Orso Tobia Ismaele'), l('Nerina Livia Miriam Ondina Selene Talia Edda Zoe Marina Dalila')],
  [l('Brando Ettore Rocco Gaspare Dragan Sigmaro Ottavio Vanni Bruno Gualtiero'), l('Agata Brenna Greta Tosca Ramona Erica Vanda Fiamma Orsola Olga')],
  [l('Floriano Aurelio Narciso Leandro Fabrizio Celio Ippolito Amedeo Flavio Silvio'), l('Melissa Flora Iris Violante Oriana Delia Clizia Ortensia Angelica Eleonora')],
  [l('Anselmo Benedetto Samuele Elia Gioele Fedele Abramo Simeone Zeno Natan'), l('Chiara Fede Noemi Rachele Serafina Agnese Lucia Prisca Abigaille Candida')],
  [l('Zaccaria Baldo Ciro Jago Morgan Diego Sandor Falco Ramiro Achille'), l('Zara Carmina Ines Fosca Jara Moira Sabina Leila Pilar Rossana')],
];
export const NOMI_ORDINE = l('Alma Bice Cloe Dora Emma Gaia Irma Lena Mara Nives Petra Rea Sibilla Vera Vilma Ada Elsa Ida Nora Rita');
export const NOMI_MINORI = [l('Aimone Berto Carlo Dino Egidio Furio Gino Igor Luca Mauro Nino Oreste Piero Quinto Remo Santo Ugo Valerio'), l('Anna Bianca Clara Diana Elisa Franca Giada Irene Laura Marta Nadia Paola Rosa Silvia Teresa Ursula Viola Wanda')];
