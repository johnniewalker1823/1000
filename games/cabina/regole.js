// Regole senza disegno, si provano con node (prova.mjs). Fonte del meccanismo: voce «Lascia o raddoppia?» di Wikipedia in italiano, sezione Regolamento (letta il 29 dicembre 2026):
//  · prima serata: otto domande sulla propria materia, trenta secondi l'una, si parte da 2.500 lire e ogni risposta giusta raddoppia fino a 320.000; chi ne ha date almeno cinque e poi sbaglia riceve un gettone da 40.000 lire
//  · poi una serata alla settimana: si lascia tenendo la somma, oppure si raddoppia con una domanda sola in cabina, un minuto; chi sbaglia perde tutto e va via con un'utilitaria
//  · al massimo cinque serate: la quinta vale 5.120.000 lire, la domanda è in tre parti e in cabina può entrare un esperto; chi sbaglia riceve un'automobile più grande
// Nostri: il quaderno della settimana, le quattro risposte fra cui scegliere, nomi, domande e gradi.
export const SCALA = [0, 2500, 5000, 10000, 20000, 40000, 80000, 160000, 320000, 640000, 1280000, 2560000, 5120000], GETTONE = 40000;
export const LIVELLI = [{ sera: [1, 1, 2, 2, 3, 4, 5, 6], sett: [7, 8, 10, 11], apre: 5 }, { sera: [1, 2, 3, 4, 5, 6, 7, 8], sett: [9, 10, 12, 13], apre: 4 }, { sera: [3, 4, 5, 6, 7, 8, 9, 10], sett: [11, 12, 14, 15], apre: 3 }];
export const VOCI = 10; // voci del quaderno: la domanda in cabina è una di queste
const nudo = t => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim();
// una voce che dice già la risposta non può stare nel quaderno
export const parla = d => { const f = nudo(d.f || ''), g = nudo(d.op[0]); return !f || f.includes(g) || g.includes(f) || g.split(' ').some(w => w.length > 4 && f.includes(w)); };
export const mischia = (r, k) => ({ k, o: r.shuffle([0, 1, 2, 3]) });
export function domanda(D, m, grado, viste, gia, r) { const P = D.map((d, i) => i).filter(i => D[i].m === m && !viste.includes(i)), no = P.filter(i => !gia.has(i)), Q = no.length > 12 ? no : P, C = Q.map(i => [Math.abs(D[i].g - grado) + r() * .5, i]).sort((a, b) => a[0] - b[0]); return C[0][1]; }
export function quaderno(D, m, grado, viste, gia, r) { const P = D.map((d, i) => i).filter(i => D[i].m === m && !viste.includes(i) && !parla(D[i]) && D[i].f.length < 40), C = P.map(i => [Math.abs(D[i].g - grado) + (gia.has(i) ? 1.5 : 0) + r() * .6, i]).sort((a, b) => a[0] - b[0]), L = [], f = new Set(); for (const [, i] of C) { if (f.has(D[i].f)) continue; f.add(D[i].f); L.push(i); if (L.length === VOCI) break; } return r.shuffle(L); }
// quanto vale raddoppiare: somma × 2 × probabilità contro la somma sicura
export const conviene = p => p > .5;
