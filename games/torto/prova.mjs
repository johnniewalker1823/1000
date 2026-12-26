// node games/torto/prova.mjs — forma delle cause, equilibrio e quanto rende rispondere a caso
import { CASI as L } from './casi.js';
import { N, TETTO, scegli, punti, stelle } from './regole.js';
let no = 0; const di = (v, t) => { if (!v) { no++; console.log('✗', t); } };
di(new Set(L.map(c => c.id)).size === L.length, 'id doppi');
for (const c of L) { di(/^https:\/\/www\.(brocardi|studiocataldi|foroeuropeo)\.it\/|^https:\/\/brocardi\.it\//.test(c.u), c.id + ' fonte ' + c.u); di(c.c[0] && +c.c[1] && +c.c[2], c.id + ' numero'); di(c.ok.length === 3 && c.ko.length === 3 && c.q.length === 2, c.id + ' forma'); }
const q = c => L.filter(c).length, a = q(c => c.v === 'A'); di(a > L.length * .42 && a < L.length * .58, 'esiti sbilanciati'); di(q(c => c.ok[0].length > Math.max(c.ok[1].length, c.ok[2].length)) < L.length * .35, 'la ragione vera è troppo spesso la più lunga');
const r = { shuffle: x => { x = [...x]; for (let i = x.length; i > 1;) { const j = Math.random() * i-- | 0; [x[i], x[j]] = [x[j], x[i]]; } return x; } };
const gioca = f => { const s = [0, 0, 0, 0]; let m = 0; for (let i = 0; i < 5000; i++) { const p = scegli(r, L, []).reduce((t, c) => t + punti(f(c)), 0); m += p; s[stelle(p)]++; } return `media ${(m / 5000).toFixed(1)} su ${TETTO}, stelle 0-3: ${s.map(x => (x / 50).toFixed(1) + '%').join(' ')}`; };
const d3 = () => Math.random() * 3 | 0, caso = c => ({ chi: [], giusto: Math.random() < .5, mot: d3(), rip: d3() });
console.log(L.length, 'cause; per chi chiede', a, '· per l’altra parte', L.length - a, '· facili/medie/insidiose', [1, 2, 3].map(d => q(c => c.d === d)).join('/'));
console.log('a caso:', gioca(caso)); console.log('sempre la ragione più lunga:', gioca(c => { const i = c.ok.map(s => s.length), g = Math.random() < .5; return { chi: [], giusto: g, mot: i.indexOf(Math.max(...i)), rip: i.indexOf(Math.max(...i)) }; }));
let v = []; for (let i = 0; i < L.length / N; i++) { const g = scegli(r, L, v); di(new Set(g).size === N && (i >= Math.floor(L.length / N) || g.every(c => !v.includes(c.id))), 'ripetute'); v = [...new Set([...v, ...g.map(c => c.id)])]; } di(v.length === L.length, 'non escono tutte');
console.log(no ? no + ' errori' : 'tutto a posto'); process.exit(no ? 1 : 0);
