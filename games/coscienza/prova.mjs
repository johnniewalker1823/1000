// Controlla i casi: numeri dentro il libro e fuori dai paragrafi cambiati nel 1997, risposte che stanno in piedi, scene con un solo errore, casi tutti finibili.
import { CASI, TIPI, PIENO } from './casi.js';
import { MAX, vicino, aiuto, AIUTI, mischia, strada, pagina } from './regole.js';
import { errore, quante, perche, GENTE } from './scene.js';
let male = 0, n = 0; const no = (...a) => { male++; console.log('NO', ...a); }, ids = new Set();
for (const c of CASI) {
  if (ids.has(c.id)) no('doppio', c.id); ids.add(c.id); if (!TIPI[c.t]) no('tipo', c.id); if (!c.passi.length) no('vuoto', c.id);
  for (const p of c.sc.slice(2)) if (!GENTE[p.split(':')[0]]) no('persona', c.id, p);
  for (const p of c.passi) {
    n++; if (!p.q || !p.ch) no('testo', c.id);
    if (p.k === 'N') { if (!p.ok.length || !p.par) no('numero', c.id); for (const x of [...p.ok, ...(p.vic || [])]) if (!(x > 0 && x <= MAX)) no('fuori', c.id, x); for (const x of p.ok) { if (PIENO.has(x)) no('cambiato', c.id, x); if (!/vatican/.test(pagina(x)) || !strada(x).some(Boolean)) no('posto', x); } if ((p.vic || []).some(x => p.ok.includes(x))) no('vicino e buono', c.id); if (vicino(p.ok[0], p.ok) !== 4) no('distanza', c.id); for (let i = 0; i < AIUTI.length; i++) if (!aiuto(p, i) || /undefined|null|\|/.test(aiuto(p, i))) no('aiuto', c.id, i, aiuto(p, i)); const m = aiuto(p, 3).match(/\d+/g).map(Number); if (p.ok[0] < m[0] || p.ok[0] > m[1]) no('ventina', c.id); }
    if (p.k === 'S' || p.k === 'F') { if (new Set(p.op).size !== p.op.length || p.op.length < 2) no('scelte', c.id); if (mischia(p.op, c.id + p.q).length !== p.op.length) no('ordine', c.id); }
    if (p.k === 'P' && !(p.chi.some(x => x[1]) && p.chi.some(x => !x[1]))) no('colpe', c.id);
    if (p.k === 'M') { if (p.voci.some(v => !p.gr[v[1]])) no('gruppi', c.id); p.gr.forEach((g, i) => { if (!p.voci.some(v => v[1] === i)) no('gruppo vuoto', c.id, g); }); }
    if (p.k === 'W' && p.frase.split('*').length !== 2) no('parola', c.id);
    if (p.k === 'A' && p.coppie.some(x => x[1] === p.extra)) no('extra', c.id);
    if (p.k === 'D') { if (errore(p.sc) < 0) no('scena', c.id); for (let i = 0; i < quante(p.sc); i++) if (i !== errore(p.sc) && !perche(p.sc, i)) no('perché', c.id, i); }
  }
}
const posto = CASI.flatMap(c => c.passi.filter(p => p.k === 'S').map(p => mischia(p.op, c.id + p.q).indexOf(0))); console.log(CASI.length, 'casi,', n, 'passi; la giusta in posizione', [0, 1, 2, 3].map(i => posto.filter(x => x === i).length).join(' '), male ? male + ' da guardare' : 'tutto a posto'); process.exit(male ? 1 : 0);
