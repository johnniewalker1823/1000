// Regole della raggiera e testa dei concorrenti. Nessun disegno: si prova con node a migliaia di partite.
export const VOC = 'aeiou', CONS = 'bcdfghjklmnpqrstvwxyz', RIGHE = 4, COL = 13, PV = 500, PLAMPO = 500, MINIMO = 1000, FINALE = 'rste';
export const nudo = c => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const lettera = c => /[a-z]/.test(nudo(c));
const S = (v, c) => ({ v, c });
// 24 spicchi: valori, due bancarotte (tre dalla seconda manche), due passa, un jolly. Nella terza manche i valori raddoppiano
const BASE = [600, 300, 'passa', 500, 400, 800, 300, 'jolly', 500, 200, 700, 400, 'bancarotta', 300, 600, 500, 900, 200, 'passa', 400, 700, 'bancarotta', 1000, 200];
export const spicchi = m => BASE.map((v, i) => typeof v === 'number' ? (m >= 2 && i === 4 ? 'bancarotta' : m >= 3 ? v * 2 : v) : v);
export const PASSO = 360 / 24;
// frase su quattro righe da tredici: null se non ci sta
export function impagina(t) {
  const P = t.split(' '), R = ['']; for (const w of P) { if (w.length > COL) return null; const r = R.at(-1); if (!r) R[R.length - 1] = w; else if (r.length + 1 + w.length <= COL) R[R.length - 1] = r + ' ' + w; else R.push(w); } if (R.length > RIGHE) return null;
  const su = (RIGHE - R.length) / 2 | 0, G = Array(RIGHE * COL).fill(''); R.forEach((r, i) => { const x = (COL - r.length) / 2 | 0; [...r].forEach((c, j) => { if (c !== ' ') G[(i + su) * COL + x + j] = c; }); }); return G;
}
export const celle = (G, l) => G.map((c, i) => c && nudo(c) === l ? i : -1).filter(i => i >= 0);
export const conta = (t, l) => [...nudo(t)].filter(c => c === l).length;
export const restano = (s, quali) => [...new Set([...nudo(s.f.t)].filter(c => quali.includes(c) && !s.sco.includes(c)))];
const FREQ = { n: 6.9, r: 6.4, t: 5.6, l: 6.5, s: 5, c: 4.5, d: 3.7, p: 3.1, m: 2.5, v: 2.1, g: 1.6, h: 1.5, f: 1, b: .9, z: .5, q: .5, j: .01, k: .01, w: .01, x: .01, y: .01, e: 11.8, a: 11.7, o: 9.8, i: 10.2, u: 3 };
// quanto della frase si vede: le consonanti dicono più delle vocali, le iniziali più del resto
export function visto(t, sco) { let a = 0, b = 0; for (const w of nudo(t).split(' ')) [...w].filter(c => /[a-z]/.test(c)).forEach((c, i) => { const p = (VOC.includes(c) ? .7 : 1.3) * (i ? 1 : 1.7); b += p; if (sco.includes(c)) a += p; }); return a / b; }
export function nuova(r, frasi, gente, lv) { const s = { lv, G: ['tu', ...gente], tot: [0, 0, 0], parz: [0, 0, 0], jolly: [0, 0, 0], manche: 0, frasi, fase: 'inizio', turno: 0, ang: r() * 360 }; return s; }
// soglia oltre la quale un concorrente riconosce la frase: decisa all'inizio della frase, uguale per tutta la manche
export const soglia = (lv, extra, r) => Math.max(.3, Math.min(.96, [.82, .7, .58][lv] - extra + (r() + r() - 1) * .22));
export function frase(s, f, r, extra) { s.f = f; s.sco = ''; s.usate = ''; s.va = null; s.sog = s.G.map((g, i) => i ? soglia(s.lv, extra?.(g, f.c) || 0, r) : 0); s.parz = [0, 0, 0]; s.comprata = 0; }
// il lancio: la forza conta, ma attrito e mano variano ogni volta, quindi non si può mirare a uno spicchio
export function lancio(s, forza, r) { const giri = (1.4 + Math.max(0, Math.min(1, forza)) * 3) * (1 + (r() - .5) * .3) + r() * .16; const a = s.ang + giri * 360, dentro = ((a % PASSO) + PASSO) % PASSO; const fin = dentro < 1 ? a + 1.2 : dentro > PASSO - 1 ? a - 1.2 : a; return { da: s.ang, a: fin, dur: 1.9 + giri * .75 }; }
export const sotto = ang => Math.floor((((360 - ang) % 360 + 360) % 360) / PASSO) % 24;
// esito della ruota: 'cons' (si chiama una consonante), 'passa', 'bancarotta'
export function esce(s) { const v = spicchi(s.manche)[sotto(s.ang)], t = s.turno; s.va = v; if (v === 'bancarotta') { s.parz[t] = 0; return perdi(s, v); } if (v === 'passa') return perdi(s, v); return 'cons'; }
// perdere il turno: il jolly lo salva (non salva dalla perdita dei soldi)
export function perdi(s, perche) { s.comprata = 0; if (s.jolly[s.turno]) { s.jolly[s.turno]--; return perche + '+jolly'; } s.turno = (s.turno + 1) % 3; return perche; }
export function chiama(s, l) { // consonante dopo la ruota
  const n = s.sco.includes(l) || s.usate.includes(l) ? 0 : conta(s.f.t, l); s.usate += l; if (!n) return 0; s.sco += l; const v = s.va === 'jolly' ? 0 : s.va; if (s.va === 'jolly') s.jolly[s.turno]++; s.parz[s.turno] += v * n; return n;
}
export function compra(s, l) { s.parz[s.turno] -= PV; const n = s.usate.includes(l) ? 0 : conta(s.f.t, l); s.usate += l; if (n) s.sco += l; return n; }
export const puoVocale = s => s.parz[s.turno] >= PV && [...VOC].some(v => !s.usate.includes(v));
export const giusta = (a, b) => nudo(a).replace(/[^a-z]/g, '') === nudo(b).replace(/[^a-z]/g, '');
export function risolta(s, t = s.turno) { const v = Math.max(MINIMO, s.parz[t]); s.tot[t] += v; s.vinta = v; s.vince = t; s.turno = t; return v; }
export const primo = s => { const m = Math.max(...s.tot); return s.tot[0] === m ? 0 : s.tot.indexOf(m); };
// ---- che cosa fa un concorrente. p: { rischio }. Conosce solo quello che vede: la frase la "sa" quando il tabellone supera la sua soglia
export const sa = (s, t) => visto(s.f.t, s.sco) >= s.sog[t];
export function pensa(s, p, r) {
  const t = s.turno, k = sa(s, t), cons = restano(s, CONS), S = spicchi(s.manche), num = S.filter(x => typeof x === 'number'), med = num.reduce((a, b) => a + b, 0) / num.length, male = S.filter(x => x === 'bancarotta' || x === 'passa').length / 24, banca = S.filter(x => x === 'bancarotta').length / 24;
  if (k) { // sa la frase: girare ancora solo se conviene
    if (!cons.length) return ['soluzione']; const best = Math.max(...cons.map(l => conta(s.f.t, l))), guad = (1 - male) * med * best, perd = male * Math.max(MINIMO, s.parz[t]) * (s.jolly[t] ? .6 : 1); return guad * (.6 + p.rischio * .9) > perd ? ['gira'] : ['soluzione'];
  }
  if (!cons.length) return puoVocale(s) && restano(s, VOC).length ? ['vocale', vocale(s, r)] : ['soluzione?'];
  if (puoVocale(s) && restano(s, VOC).length && r() < .62 - p.rischio * .45 && s.parz[t] >= PV * (1 + p.rischio)) return ['vocale', vocale(s, r)];
  return ['gira'];
}
export const vocale = (s, r) => [...VOC].filter(v => !s.usate.includes(v)).sort((a, b) => FREQ[b] - FREQ[a] + (r() - .5) * 5)[0];
// consonante: chi sa la frase chiama quella che c'è di più; chi non la sa va per frequenza e per quello che si intravede
export function consonante(s, r, t = s.turno) {
  const lib = [...CONS].filter(l => !s.usate.includes(l)); if (sa(s, t)) { const q = lib.map(l => [l, conta(s.f.t, l)]).sort((a, b) => b[1] - a[1]); if (q[0][1]) return q[0][0]; }
  const fiuto = [.12, .3, .5][s.lv]; return lib.sort((a, b) => peso(b) - peso(a))[0]; function peso(l) { return FREQ[l] * (.55 + ((l.charCodeAt(0) * 37 + s.usate.length * 91 + t * 13) % 100) / 100 * .9) + (conta(s.f.t, l) ? fiuto * 3 : 0); }
}
// quando un concorrente ci prova senza sapere: una parola sbagliata che però sta al posto giusto (mai la soluzione regalata)
export function sbaglia(s, r, parole) {
  const W = s.f.t.split(' '), O = [...W.keys()].filter(i => [...nudo(W[i])].some(c => /[a-z]/.test(c) && !s.sco.includes(c))).sort(() => r() - .5);
  for (const i of O) { const w = nudo(W[i]), c = parole.filter(x => x.length === w.length && x !== w && [...x].every((ch, j) => s.sco.includes(w[j]) || !/[a-z]/.test(w[j]) ? ch === w[j] : /[a-z]/.test(ch) && !s.usate.includes(ch))); if (c.length) { const V = [...W]; V[i] = c[r.int(0, c.length - 1)]; return V.join(' '); } } return null;
}
