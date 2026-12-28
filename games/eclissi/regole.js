// Le regole della scacchiera, senza disegno e senza orologio: si provano con node (prova.mjs). Le fonti di ogni numero sono in ELENCO.md.
const { abs, max, min, floor } = Math;
export const L = 0, B = 1; // Luce e Buio
export const NOMI = ['Luce', 'Buio'];
// mov: a terra (a passi, non scavalca), volo (anche in diagonale, scavalca), tele (come il volo). por portata, vita, dan danno per colpo, ric ricarica in sessantesimi, vp velocità del colpo in multipli del passo normale, pas passo
const F = (p, n, mov, por, vita, dan, ric, arma, o = {}) => ({ p, n, mov, por, vita, dan, ric, arma, vp: 4, pas: 1, ...o });
export const TIPI = {
  cavaliere: F(0, 'cavaliere', 'terra', 3, 5, 5, 47, 'spada'), arciera: F(0, 'arciera', 'terra', 3, 5, 5, 94, 'freccia', { vp: 4 }), valchiria: F(0, 'valchiria', 'volo', 3, 8, 7, 94, 'lancia', { vp: 3 }), golem: F(0, 'golem', 'terra', 3, 15, 10, 117, 'sasso', { vp: 3, pas: .75 }),
  unicorno: F(0, 'unicorno', 'terra', 4, 9, 7, 70, 'raggio', { vp: 7 }), genio: F(0, 'genio', 'volo', 4, 15, 6, 105, 'tromba', { vp: 4.8 }), fenice: F(0, 'fenice', 'volo', 5, 12, 2, 117, 'scoppio'), mago: F(0, 'mago', 'tele', 3, 10, 10, 94, 'palla', { vp: 4.8, capo: 1 }),
  goblin: F(1, 'goblin', 'terra', 3, 5, 5, 47, 'clava'), manticora: F(1, 'manticora', 'terra', 3, 8, 4, 94, 'aculei', { vp: 3 }), banshee: F(1, 'banshee', 'volo', 3, 8, 1, 117, 'urlo'), troll: F(1, 'troll', 'terra', 3, 14, 10, 117, 'sasso', { vp: 3, pas: .75 }),
  basilisco: F(1, 'basilisco', 'terra', 3, 6, 9, 70, 'sguardo', { vp: 7 }), mutaforma: F(1, 'mutaforma', 'volo', 5, 0, 0, 0, 'copia'), drago: F(1, 'drago', 'volo', 4, 17, 11, 140, 'fiamma', { vp: 4 }), strega: F(1, 'strega', 'tele', 3, 10, 8, 94, 'fulmine', { vp: 6, capo: 1 }),
  terra: F(2, 'elementale di terra', '', 0, 17, 9, 117, 'sasso', { vp: 3, pas: .75 }), acqua: F(2, 'elementale d’acqua', '', 0, 14, 6, 117, 'onda', { vp: 3 }), aria: F(2, 'elementale d’aria', '', 0, 12, 5, 94, 'soffio', { vp: 4 }), fuoco: F(2, 'elementale di fuoco', '', 0, 10, 9, 94, 'palla', { vp: 4.8 }),
};
export const ELEM = ['terra', 'acqua', 'aria', 'fuoco'];
// W bianca, K nera, L luminosa (cambia con il ciclo)
export const SUOLO = 'KWKLLLWKW WKLWLKLWK KLWKLWKLW LWKWLKWKL WLLLLLLLK LWKWLKWKL KLWKLWKLW WKLWLKLWK KWKLLLWKW'.split(' ').join('');
export const cella = (c, r) => r * 9 + c, cx = q => q % 9, cy = q => q / 9 | 0;
export const PUNTI = [cella(0, 4), cella(4, 0), cella(4, 4), cella(4, 8), cella(8, 4)], ePunto = q => PUNTI.includes(q);
export const CASA = [cella(0, 4), cella(8, 4)];
// ciclo di luce: 0 nero, 1 blu, 2 viola, 3 verde, 4 ciano, 5 bianco
export const LUCI = ['nero', 'blu', 'viola', 'verde', 'ciano', 'bianco'], VANT = [[0, 1, 3, 4, 6, 7], [7, 6, 4, 3, 1, 0]];
export const luce = (S, q, t = S.t) => SUOLO[q] === 'W' ? 5 : SUOLO[q] === 'K' ? 0 : t;
// punti di vita in più dati dalla casella; sulla casella di casa di chi lancia gli incantesimi, uno in meno per ogni incantesimo già usato
export const vantaggio = (S, q, p, t = S.t) => VANT[p][luce(S, q, t)] - (q === CASA[p] ? 7 - S.inc[p].length : 0);
export const INC = ['teletrasporto', 'guarigione', 'inversione', 'scambio', 'elementale', 'resurrezione', 'prigionia'];
export const chi = (S, q) => S.F.find(f => f.q === q), capo = (S, p) => S.F.find(f => f.p === p && TIPI[f.k].capo), copia = S => ({ ...S, F: S.F.map(f => ({ ...f })), inc: S.inc.map(x => [...x]), morti: S.morti.map(x => [...x]), sc: S.sc && { ...S.sc }, fine: S.fine && { ...S.fine } });
export const SCHIERA = [['valchiria', 'golem', 'unicorno', 'genio', 'mago', 'fenice', 'unicorno', 'golem', 'valchiria'], ['banshee', 'troll', 'basilisco', 'mutaforma', 'strega', 'drago', 'basilisco', 'troll', 'banshee']];
export function nuova(primo = L) {
  const S = { F: [], t: primo === L ? 2 : 3, d: primo === L ? -1 : 1, primo, tocca: primo, inc: [[...INC], [...INC]], morti: [[], []], giro: 1, mosse: 0, quiete: 0, sc: null, fine: null }; let id = 0;
  const m = (k, c, r) => S.F.push({ id: id++, k, p: TIPI[k].p, q: cella(c, r), v: TIPI[k].vita, pr: false });
  for (let r = 0; r < 9; r++) { m(SCHIERA[0][r], 0, r); m(r % 8 ? 'cavaliere' : 'arciera', 1, r); m(r % 8 ? 'goblin' : 'manticora', 7, r); m(SCHIERA[1][r], 8, r); } return S;
}
// dove può andare una figura: casella → strada percorsa
export function mosse(S, f) {
  const M = new Map(), T = TIPI[f.k]; if (f.pr) return M; const x = cx(f.q), y = cy(f.q), O = new Map(S.F.map(g => [g.q, g]));
  if (T.mov !== 'terra') { for (let j = max(0, y - T.por); j <= min(8, y + T.por); j++) for (let i = max(0, x - T.por); i <= min(8, x + T.por); i++) { const q = cella(i, j); if (q !== f.q && O.get(q)?.p !== f.p) M.set(q, [f.q, q]); } return M; }
  let bordo = [[f.q]]; const V = new Set([f.q]); for (let n = 0; n < T.por; n++) { const poi = []; for (const st of bordo) { const a = st[st.length - 1], i = cx(a), j = cy(a); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = i + dx, r = j + dy, q = cella(c, r); if (c < 0 || r < 0 || c > 8 || r > 8 || V.has(q)) continue; const o = O.get(q); if (o?.p === f.p) continue; V.add(q); M.set(q, [...st, q]); if (!o) poi.push([...st, q]); } } bordo = poi; } return M;
}
const liberaSubito = (S, p) => S.t === (p === L ? 5 : 0);
// bersagli del passo n di un incantesimo (n = 0 il primo, a la scelta già fatta)
export function bersagli(S, p, k, n = 0, a = null) {
  const X = [], M = capo(S, p); if (!M) return X; const ok = f => !ePunto(f.q);
  if (k === 'teletrasporto') { if (!n) { for (const f of S.F) if (f.p === p && ok(f) && !f.pr) X.push(f.q); } else for (let q = 0; q < 81; q++) if (!ePunto(q) && chi(S, q)?.p !== p) X.push(q); }
  else if (k === 'guarigione') { for (const f of S.F) if (f.p === p && ok(f)) X.push(f.q); }
  else if (k === 'scambio') { for (const f of S.F) if (ok(f) && !f.pr && f.q !== a) X.push(f.q); }
  else if (k === 'elementale') { for (const f of S.F) if (f.p !== p && ok(f)) X.push(f.q); }
  else if (k === 'resurrezione') { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const c = cx(M.q) + i, r = cy(M.q) + j; if (c >= 0 && r >= 0 && c < 9 && r < 9 && !chi(S, cella(c, r)) && !ePunto(cella(c, r))) X.push(cella(c, r)); } }
  else if (k === 'prigionia') { if (!liberaSubito(S, 1 - p)) for (const f of S.F) if (f.p !== p && ok(f) && !f.pr) X.push(f.q); }
  return X;
}
export function puo(S, p, k) { const m = capo(S, p); if (!m || m.pr || !S.inc[p].includes(k)) return false; if (k === 'inversione') return true; if (k === 'resurrezione' && !S.morti[p].length) return false; if (k === 'scambio') return bersagli(S, p, k).length > 1; return bersagli(S, p, k).length > 0; }
export const qualcosa = (S, p) => S.F.some(f => f.p === p && mosse(S, f).size) || INC.some(k => puo(S, p, k));
function controlla(S) {
  const n = [0, 1].map(p => S.F.filter(f => f.p === p).length); if (!n[0] || !n[1]) return S.fine = { v: n[0] ? 0 : n[1] ? 1 : -1, per: n[0] || n[1] ? 'figure' : 'vuoto' };
  for (const p of [0, 1]) if (PUNTI.every(q => chi(S, q)?.p === p)) return S.fine = { v: p, per: 'punti' }; return null;
}
// fine del turno: dopo il secondo giocatore passa un gradino di luce, chi sta sui punti di potere guarisce, si aprono le prigioni
export function passa(S) {
  if (S.fine || controlla(S)) return S; S.mosse++; S.quiete++; const era = S.tocca; S.tocca = 1 - era;
  if (era !== S.primo) {
    S.giro++; if (S.salto) { S.t = 5 - S.t; S.d = S.t ? -1 : 1; S.salto = false; } else { S.t = max(0, min(5, S.t + S.d)); if (S.t === 5) S.d = -1; if (S.t === 0) S.d = 1; }
    const cima = S.t === 5 || S.t === 0; for (const f of S.F) { if (f.v < TIPI[f.k].vita && (ePunto(f.q) || cima)) f.v++; if (f.pr && liberaSubito(S, f.p)) f.pr = false; }
  }
  // chi ha una sola figura, ed è prigioniera, si arrende
  const mie = S.F.filter(f => f.p === S.tocca); if (mie.length === 1 && mie[0].pr) S.fine = { v: 1 - S.tocca, per: 'resa' }; return S;
}
// m: { da, a } · { inc, a, b, id, k } · {} per passare. Se si finisce su un avversario resta S.sc, e si chiude con esito()
export function gioca(S, m, caso = Math.random) {
  const p = S.tocca, scontro = (att, d, el) => { S.sc = { a: att.id, d: d.id, q: d.q, da: att.q, el: el || null, t: S.t }; return S; };
  if (m.inc) {
    S.inc[p] = S.inc[p].filter(k => k !== m.inc);
    if (m.inc === 'teletrasporto') { const f = chi(S, m.a), d = chi(S, m.b); if (d) return scontro(f, d); f.q = m.b; }
    else if (m.inc === 'guarigione') { const f = chi(S, m.a); f.v = TIPI[f.k].vita; }
    else if (m.inc === 'inversione') { if (S.t === 0 || S.t === 5) S.salto = true; else S.d = -S.d; }
    else if (m.inc === 'scambio') { const f = chi(S, m.a), g = chi(S, m.b); [f.q, g.q] = [g.q, f.q]; }
    else if (m.inc === 'elementale') { const k = m.k || ELEM[floor(caso() * 4)]; return scontro({ id: -1, q: -1 }, chi(S, m.a), k); }
    else if (m.inc === 'resurrezione') { const i = S.morti[p].indexOf(m.k); S.morti[p].splice(i, 1); S.F.push({ id: max(...S.F.map(f => f.id), 99) + 1, k: m.k, p, q: m.a, v: TIPI[m.k].vita, pr: false }); }
    else if (m.inc === 'prigionia') chi(S, m.a).pr = true;
  } else if (m.da !== undefined) { const f = chi(S, m.da), d = chi(S, m.a); if (d) return scontro(f, d); f.q = m.a; }
  return passa(S);
}
// i due che si battono: [Luce, Buio], con la vita di base e quella data dalla casella
export function sfidanti(S) {
  const c = S.sc, d = S.F.find(f => f.id === c.d), a = c.el ? { k: c.el, p: 1 - d.p, v: TIPI[c.el].vita, el: 1 } : S.F.find(f => f.id === c.a), R = []; for (const f of [a, d]) R[f.p] = { k: f.k, v: f.v, b: f.el ? 0 : vantaggio(S, c.q, f.p, c.t), el: !!f.el };
  if (R[1].k === 'mutaforma') { R[1].copia = R[0].k; R[1].v = TIPI[R[0].k].vita; } return R;
}
// resta: vita totale rimasta a [Luce, Buio]; il vantaggio della casella copre i graffi
export function esito(S, resta) {
  const c = S.sc, d = S.F.find(f => f.id === c.d), a = c.el ? null : S.F.find(f => f.id === c.a), va = resta[1 - d.p], vd = resta[d.p]; S.sc = null; S.quiete = 0; const via = f => { S.F = S.F.filter(g => g !== f); S.morti[f.p].push(f.k); };
  if (a) { if (va > 0) { a.v = min(a.v, va); if (vd <= 0) { via(d); a.q = c.q; } } else via(a); } if (vd > 0) d.v = min(d.v, vd); else if (S.F.includes(d)) via(d); return passa(S);
}
