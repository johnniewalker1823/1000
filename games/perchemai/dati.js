// Come si scrive un quesito: q(id, materia, titolo, scena, racconto, domanda, [3 aiuti], [3 passi], spiegazione, [fonti 'lingua|Voce'], { l: 'perché è una tradizione', v: scena finale }).
// Passi: s scegli (la prima è giusta), c collega le coppie, o metti in ordine, p completa (parole giuste, intrusi), n stima un numero, t tocca il pezzo che conta (*).
export const TUTTI = [];
export const q = (id, m, t, s, x, d, a, p, e, f, o = {}) => TUTTI.push({ id, m, t, s, x, d, a, p, e, f, ...o });
export const s = (d, n, ...v) => ({ k: 's', d, n, v }), c = (d, n, ...v) => ({ k: 'c', d, n, v }), o = (d, n, ...v) => ({ k: 'o', d, n, v }), p = (d, n, v, x) => ({ k: 'p', d, n, v, x }), t = (d, n, f) => ({ k: 't', d, n, v: f.split('|') }), num = (d, n, v, r, tol, u) => ({ k: 'n', d, n, v, r, tol, u });
export const MATERIE = { tempo: ['Calendari e orologi', 'calendar'], scienza: ['Scienza', 'microscope'], arti: ['Musica e pittura', 'palette'], parole: ['Parole', 'quill-ink'], confini: ['Confini e distanze', 'world'], leggi: ['Leggi e potere', 'gavel'], usanze: ['Usanze', 'ring'], gare: ['Sport', 'soccer-ball'], ingegno: ['Ingegno', 'light-bulb'] };
