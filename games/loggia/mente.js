// Chi gioca da solo, per le prove: a caso, con prudenza (cura e lavoro, nessuna meta), con testa (sa le regole e punta a un'opera).
import { CARTE, CORR, LIBRI, LINGUE, LUOGHI, STANZE, GENTE, PRESENZE, R, VERBI, ha, tutte, accetta, combina, posa, leva, comincia, raccogli, rispondi, leggi, vicenda, contesto, copre, caso, vale, MESTIERI } from './motore.js';
import { mezzo } from './carte.js';
const RELIQ = { r: ['salina', 'ospizio'], c: ['campanile', 'filanda'], s: ['pozzoluogo', 'cisterna'] }, META = { r: ['sale', 'radice'], c: ['campana', 'filo'], s: ['pozzo', 'specchio'] };
export function proposte(s, o = {}) {
  const P = [], p = (pr, v, ...i) => P.push([pr, v, i]), H = k => ha(s, k), ad = Object.keys(s.g).filter(k => s.g[k].grado > 0 && s.g[k].st !== 'via' && H(k)), con = Object.keys(s.g).filter(k => s.g[k].st !== 'via' && H(k)), ric = H('denaro'), sa = c => s.cor[c], pres = Object.keys(PRESENZE).filter(H), ag = [...pres, ...ad.sort((a, b) => s.g[b].lea - s.g[a].lea)];
  const con2 = (k, a) => (CARTE[k].ab || []).includes(a);
  // cure
  const M = H('malanno'), D = H('disp'), F = H('fasc'), S = H('sosp');
  const u = n => n >= 3 ? 100 : n === 2 ? 80 : 0;
  if (M) { const q = Math.max(u(M), 55); if (H('erbe')) p(q + 3, 'sognare', 'malanno', 'erbe'); if (ric > 2 || M > 1 && ric) p(q + 2, 'sognare', 'malanno', 'denaro'); p(q, 'sognare', 'malanno'); if (s.cor.sale > 1 && H('acqua')) p(q + 1, 'celebrare', 'r_lavacro', 'sale', 'acqua'); }
  if (D) { const q = Math.max(u(D), 30); if (D > 1 && H('laudano')) p(q + 5, 'sognare', 'disp', 'laudano'); if (H('eusebio')) p(q + 3, 'parlare', 'eusebio', 'disp'); for (const k of con.filter(k => GENTE[k].in !== 'fragile')) p(q + 2, 'parlare', k, 'disp'); p(q + 1, 'esplorare', 'disp'); p(q, 'sognare', 'disp'); if (F) p(q + 2, 'sognare', 'disp', 'fasc'); if (D > 2) p(q - 1, 'lavorare', 'disp'); }
  if (F && !o.sognatore) { const q = Math.max(u(F), 28); if (H('eusebio')) p(q + 3, 'parlare', 'eusebio', 'fasc'); p(q + 2, 'lavorare', 'fasc'); p(q + 1, 'studiare', 'fasc', 'testa'); }
  if (S && !o.sfacciato) { const q = s.del.on ? 60 + S * 5 + s.prove * 8 : 25; for (const k of ag) p(q + 1 + (con2(k, 'lingua') ? 2 : 0), 'comandare', k, 'sosp'); p(q, 'lavorare', 'sosp'); }
  if (s.prove && !o.sfacciato) { const q = 50 + s.prove * 14; for (const k of ag) if (con2(k, 'mano') || con2(k, 'lingua')) p(q + 2, 'comandare', k, 'delegato'); if (sa('specchio') >= 3) p(q + 1, 'parlare', 'delegato', 'specchio'); if ((s.lez.del || 0) < 2 && (ric > 3 || s.prove > 1)) p(q, 'parlare', 'delegato', 'denaro', 'denaro'); if (H('capelli')) p(q, 'celebrare', 'r_doppio', 'specchio', 'capelli'); }
  // denaro
  const fame = ric < 2 ? 90 : ric < 4 ? 58 : ric < 7 ? 30 : 12, lav = MESTIERI[s.mestiere].lav, perso = s.licenza;
  if (lav && !perso) p(s.mestiere === 'catasto' && s.assenza >= 4 ? 85 : fame + 2, 'lavorare', lav); if (s.mestiere === 'legatoria') for (const b of Object.keys(LIBRI)) if (H(b)) p(fame + 3, 'lavorare', b); for (const m of ['argenti', 'quadro', 'pianoforte']) if (H(m) && ric < 3) p(fame + 1, 'lavorare', m); p(fame, 'lavorare', 'testa'); p(fame - 1, 'lavorare', 'mani'); p(fame, 'lavorare', 'cuore'); if (!s.del.on || !S) for (const c of CORR) if (sa(c) > 1 && ric < 5) p(fame + (s.mestiere === 'palazzo' ? 1 : 0), 'lavorare', 'cuore', c);
  for (const k of ad) if (GENTE[k].rende.includes('denaro')) p(Math.min(fame, 60) - 2, 'comandare', k);
  for (const b of Object.keys(LIBRI)) if (H(b) && s.letti[b] && sa(LIBRI[b][1]) >= LIBRI[b][2]) p(ric < 4 ? 50 : 8, 'parlare', 'vittorina', b);
  p(99, 'studiare', 'lettera');
  if (o.prudente) { p(26, 'studiare', 'nero', 'testa'); p(14, 'esplorare', 'cuore'); for (const k of con) if (s.g[k].chat < 3) p(15, 'parlare', k); if (ric >= 12 && sa('cenere') > 1) p(70, 'celebrare', 'nero', 'cenere', 'denaro'); return P; }
  // la via dell'opera
  const g = s.voto || o.meta || 'r', [c1, c2] = META[g], K = CORR.filter(c => sa(c));
  p(62, 'studiare', 'nero', 'testa'); for (const [b, l] of Object.entries(LIBRI)) if (H(b) && b !== 'nero' && l[2] > sa(l[1])) p(48 + (l[1] === c1 || l[1] === c2 ? 6 : 0) - l[2] + (s.letti[b] ? 0 : 1), 'studiare', b, 'testa');
  const bersaglio = c => c === c1 || o.livelli ? 5 : c === c2 || c === 'specchio' ? 4 : 4;
  if (!o.lettore) for (const a of K) for (const b of K) if (a < b) { const m = mezzo(a, b), n = Math.min(sa(a), sa(b)); if (sa(m) < bersaglio(m) && (sa(m) <= n)) p(44 + (m === c1 ? 12 : m === c2 ? 9 : 0) - sa(m) * 2, 'studiare', a, b, 'testa'); }
  if (con.length < 4) p(46 - con.length * 6, 'esplorare', 'cuore'); if (s.mazzi.carte.includes('vittorina') || s.mazzi.carte.includes('eusebio')) p(47, 'esplorare', 'testa');
  if (ric > 3) { if (H('vittorina') && s.mazzi.libri.length) p(40, 'parlare', 'vittorina', 'denaro', 'denaro'); if (!s.c.latino) p(52, 'parlare', 'eusebio', 'denaro'); else if (!s.c.copto && ric > 6) p(18, 'parlare', 'eusebio', 'denaro'); if (H('anselmo') && !s.c.greco) p(38, 'parlare', 'anselmo', 'denaro'); if (!H('vino') && s.loggia) p(34, 'esplorare', 'denaro'); if (ric > 5) { p(22, 'esplorare', 'denaro'); p(24, 'parlare', 'cuore', 'denaro'); p(23, 'studiare', 'testa', 'denaro'); } for (const k of ad) if (!H('vino') || !H('incenso')) p(26, 'comandare', k, 'denaro'); }
  if (!s.loggia && con.length) for (const c of K) if (sa(c) > 1) p(70, 'parlare', 'cuore', c);
  for (const k of con) { const G = GENTE[k], q = s.g[k]; if ((q.chat || 0) < 2) p(42, 'parlare', k); if (!q.des && (q.chat || 0) >= 2) { if (G.des === 'denaro') { if (ric >= G.costo + 3) p(45, 'parlare', k, 'denaro'); } else p(56, 'parlare', k, G.des.split(':')[0]); } if (!q.grado && s.loggia && ad.length < 5) { p(66, 'parlare', k, G.cor); for (const c of K) if (sa(c) > 2) p(65, 'parlare', k, c); } if (q.grado && q.lea <= 2) { p(q.lea < 2 ? 74 : 36, 'parlare', k); if (ric > 3) p(37, 'parlare', k, 'denaro'); } if (q.grado === 1) p(68, 'celebrare', 'r_bicchiere', k, G.cor, 'vino'); }
  if (o.sognatore) for (const z of Object.keys(s.stanze)) if (STANZE[z].ch) p(60, 'sognare', z, STANZE[z].ch[0]);
  // il sogno
  if (!Object.keys(s.stanze).length) p(54, 'sognare', 'cuore'); if (F < 2) { p(STANZE.s_pianerottolo.v.some(k => !s.stanze[k]) ? 43 : 0, 'sognare', 's_pianerottolo', 'cuore'); for (const z of Object.keys(s.stanze)) { const S = STANZE[z]; if (S.ch && (sa(S.ch[0]) < S.q || S.v.some(v => !s.stanze[v]))) p(40 + (S.ch[0] === c1 ? 8 : S.ch[0] === c2 ? 6 : 0) - F * 4, 'sognare', z, S.ch[0]); } if (s.stanze.s_lavatoio && !H('acqua')) p(12, 'sognare', 's_lavatoio', 'sale'); if (s.stanze.s_archivio) p(20, 'sognare', 's_archivio', 'testa'); }
  if (!s.voto) p(75, 'sognare', 'cuore', c1);
  // reliquie
  const vuoi = [...RELIQ[g], 'seminario', 'cimitero', 'cisterna', 'villa', 'fornace', 'teatro', ...(o.lettore ? ['lazzaretto', 'campanile', 'filanda', 'salina', 'ospizio'] : [])];
  if (RELIQ[g].some(l => !s.c[l] && !s.presi[l]) || o.lettore) { p(35, 'esplorare', 'mani'); for (const c of [c1, c2]) if (sa(c) > 1) p(45, 'esplorare', c); }
  for (const l of vuoi) if (H(l)) { const O = LUOGHI[l].o, q = [], pr = RELIQ[g].includes(l) ? 60 : 32, pool = [...pres, ...ad.sort((a, b) => s.g[b].lea - s.g[a].lea), 'lanterna', 'corda', 'grimaldelli', 'lasciapassare', 'mani'].filter(k => H(k) && !(s.g[k]?.fer > 0)); let tutto = true; for (const x of O) { if (copre(s, x, [...q, 'mani'])?.length && !x[0].includes(':') && copre(s, x, q)) continue; if (x[0].includes(':')) { if (sa(x[0].split(':')[0]) < +x[0].split(':')[1]) tutto = false; continue; } if (copre(s, x, q)) continue; const c = pool.filter(k => !q.includes(k)).find(k => copre(s, x, [k])); if (c && q.length < 3) q.push(c); else tutto = false; } if (tutto && q.length < 3 && !q.some(k => k === 'mani' || GENTE[k] || PRESENZE[k])) q.push('mani'); if (tutto) p(pr, 'esplorare', l, ...q); else if ((s.noti[l] || 0) < O.length) p(10, 'studiare', l, 'testa'); }
  if (H('urna')) p(33, 'celebrare', 'urna', 'cenere'); if (H('erbe') && s.capi.mani < 3 && sa('radice') > 2) p(27, 'celebrare', 'r_innesto', 'radice', 'erbe'); if (H('incenso') && !pres.length && sa('campana') > 2 && D < 1) p(26, 'celebrare', 'r_richiamo', 'campana', 'incenso');
  // rivale
  if (s.riv.op > 3) for (const k of ag) if (con2(k, 'nervi') || con2(k, 'mano')) p(30 + s.riv.op * 6, 'comandare', k, 'rivale'); if (s.riv.op > 3 && H('delegato')) p(30 + s.riv.op * 5, 'parlare', 'delegato', 'rivale', 'cuore');
  // opere
  if (o.lettore || o.livelli) return P;
  const ini = ad.filter(k => s.g[k].grado === 2); for (const k of ini) { p(90, 'celebrare', 'voto_r', 'sale', 'salevivo', k); p(90, 'celebrare', 'voto_c', 'campana', 'batacchio', k); p(90, 'celebrare', 'voto_s', 'pozzo', 'secchio', k); }
  p(95, 'celebrare', 'op_r', 'sale', 'radice', 'semenero'); p(95, 'celebrare', 'op_c', 'campana', 'filo', 'spola'); p(95, 'sognare', 'op_s', 's_portone', 'pozzo', 'specchio');
  if (o.minore || s.riv.op >= 9 || s.prove > 2) p(96, 'celebrare', 'op_' + g, 'cuore');
  if (o.quieta && ric >= 12) p(97, 'celebrare', 'nero', 'cenere', 'denaro');
  return P;
}
// la prossima cosa da fare: { v, in } oppure null
export function piano(s, o = {}) {
  const P = proposte(s, o).sort((a, b) => b[0] - a[0]);
  for (const [pr, v, ins] of P) { if (pr <= 0 || !s.ap.includes(v) || s.att[v].st !== 0) continue; const c = {}; ins.forEach(k => c[k] = (c[k] || 0) + 1); if (Object.entries(c).some(([k, n]) => ha(s, k) < n)) continue; if (pr < 80 && ins.includes('denaro') && ha(s, 'denaro') - (c.denaro || 0) < 1) continue; if (ins.some((k, i) => !accetta(s, v, k, ins.slice(0, i)))) continue; if (combina(s, v, [...ins]).r) return { v, in: ins, pr }; }
  return null;
}
export function esegui(s, m) { while (s.att[m.v].in.length) leva(s, m.v, 0); for (const k of m.in) if (!posa(s, m.v, k)) return false; return !!comincia(s, m.v).r; }
export function aCaso(s, r) { const v = VERBI.filter(v => s.ap.includes(v) && s.att[v].st === 0)[0 | r() * 7]; if (!v) return; while (s.att[v].in.length) leva(s, v, 0); for (let i = 0; i < 4; i++) { const L = Object.keys(s.c).filter(k => ha(s, k) && accetta(s, v, k)); if (!L.length) break; posa(s, v, L[0 | r() * L.length]); if (combina(s, v).r && r() < .75) { comincia(s, v); return; } } while (s.att[v].in.length) leva(s, v, 0); }
// una vita intera: ogni quanto secondi si guarda il tavolo (chi gioca non è una macchina)
export function vita(s, passa, o = {}) {
  const r = o.r || Math.random, step = o.passo || 4; let n = 0;
  while (!s.fine && s.t < 9000 && n++ < 9000) {
    while (s.posta.length) { const q = s.posta[0]; if (q.sc) { const V = vicenda(q.id); let i = o.caso ? 0 | r() * V.sc.length : 0; if (rispondi(s, i) === null) rispondi(s, V.sc.length - 1); } leggi(s); }
    for (const v of VERBI) if (s.att[v].st === 2) raccogli(s, v);
    if (o.caso || o.curioso && r() < .3) aCaso(s, r); else if (o.tutto && r() < .6) o.tutto(s); else for (let i = 0, m; i < (o.mosse || 2) && (m = piano(s, o)); i++) esegui(s, m);
    o.visto?.(s); passa(s, step);
  } return s;
}
// prova una ricetta precisa con le carte che si hanno
export function tentaRicetta(s, R1, r) { if (!s.ap.includes(R1.v) || s.att[R1.v].st !== 0) return false; const M = Object.keys(s.c).filter(k => ha(s, k)).sort(() => r() - .5); while (s.att[R1.v].in.length) leva(s, R1.v, 0); const v = R1.v, L = []; (function giu(i) { if (L.ok || L.stop > 400) return; if (i === R1.q.length) { L.stop = (L.stop || 0) + 1; if (combina(s, v, [...L]).r?.id === R1.id) L.ok = [...L]; return; } for (const k of M) if (vale(s, R1.q[i], k) && L.filter(x => x === k).length < ha(s, k)) { L.push(k); giu(i + 1); L.pop(); if (L.ok) return; } })(0); return !!L.ok && esegui(s, { v, in: L.ok }); }
