// Melodie molto note e di pubblico dominio: [altezza midi, durata in battiti], 0 = pausa
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, f = (t, s) => s.trim().split(/\s+/).map(x => { const m = x.match(/^([A-G]|-)(#?)([,']*)([\d.]*)$/), d = +(m[4] || 1); return m[1] === '-' ? [0, d] : [t + N[m[1]] + (m[2] ? 1 : 0) + [...m[3]].reduce((a, c) => a + (c === "'" ? 12 : -12), 0), d]; });
export const ARIE = [
  ['Fra Martino campanaro', 112, 4, 'marimba', f(62, "C D E C C D E C E F G2 E F G2 G.5 A.5 G.5 F.5 E C G.5 A.5 G.5 F.5 E C C G, C2 C G, C2")],
  ['Inno alla gioia', 116, 4, 'archi', f(62, "E E F G G F E D C C D E E1.5 D.5 D2 E E F G G F E D C C D E D1.5 C.5 C2 D D E C D E.5 F.5 E C D E.5 F.5 E D C D G,2 E E F G G F E D C C D E D1.5 C.5 C2")],
  ['Tanti auguri a te', 108, 3, 'piano', f(60, "G,.75 G,.25 A, G, C B,2 G,.75 G,.25 A, G, D C2 G,.75 G,.25 G E C B, A, F.75 F.25 E C D C2")],
  ['Brilla, brilla la stellina', 104, 4, 'campane', f(62, "C C G G A A G2 F F E E D D C2 G G F F E E D2 G G F F E E D2 C C G G A A G2 F F E E D D C2")],
  ['Jingle Bells', 168, 4, 'marimba', f(62, "E E E2 E E E2 E G C1.5 D.5 E4 F F F1.5 F.5 F E E E.5 E.5 E D D E D2 G2 E E E2 E E E2 E G C1.5 D.5 E4 F F F1.5 F.5 F E E E.5 E.5 G G F D C4")],
  ['Per Elisa', 72, 3, 'piano', f(69, "G.5 F#.5 G.5 F#.5 G.5 D.5 F.5 D#.5 C1.5 D#,.5 G,.5 C.5 D1.5 G,.5 B,.5 D.5 D#1.5 G,.5 G.5 F#.5 G.5 F#.5 G.5 D.5 F.5 D#.5 C1.5 D#,.5 G,.5 C.5 D1.5 G,.5 D#.5 D.5 C2")],
  ['Quando i santi marciano', 176, 4, 'brass', f(60, "C E F G5 C E F G5 C E F G2 E2 C2 E2 D5 E E D C3 C E2 G2 G F4 E F G2 E2 C2 D2 C4")],
  ['Il valzer delle candele', 100, 4, 'flauto', f(65, "G, C1.5 C.5 C E D1.5 C.5 D E C1.5 C.5 E G A3 A G1.5 E.5 E C D1.5 C.5 D E C1.5 A,.5 A, G, C3")],
  ['Astro del ciel', 88, 3, 'campane', f(60, "G.75 A.25 G.5 E1.5 G.75 A.25 G.5 E1.5 D'1 D'.5 B1.5 C'1 C'.5 G1.5 A1 A.5 C'.75 B.25 A.5 G.75 A.25 G.5 E1.5 A1 A.5 C'.75 B.25 A.5 G.75 A.25 G.5 E1.5 D'1 D'.5 F'.75 D'.25 B.5 C'1.5 E'1.5 C'.5 G.5 E.5 G.75 F.25 D.5 C3")],
  ['Greensleeves', 150, 3, 'flauto', f(60, "A C'2 D' E'1.5 F#'.5 E' D'2 B G1.5 A.5 B C'2 A A1.5 G#.5 A B2 G# E2 A C'2 D' E'1.5 F#'.5 E' D'2 B G1.5 A.5 B C'1.5 B.5 A G#1.5 F#.5 G# A3 A2")],
  ['Hänschen klein', 116, 4, 'marimba', f(62, "G E E2 F D D2 C D E F G G G2 G E E2 F D D2 C E G G C4")],
  ['Eine kleine Nachtmusik', 132, 4, 'archi', f(60, "G1 -.5 D.5 G1 -.5 D.5 G.5 D.5 G.5 B.5 D'1 -1 C'1 -.5 A.5 C'1 -.5 A.5 C'.5 A.5 F#.5 A.5 D1")]
];
