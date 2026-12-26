// Durak: regole e avversari, senza disegno. Carta = seme * 9 + rango (0 = sei … 8 = asso); semi 0 cuori 1 quadri 2 fiori 3 picche.
// Fonti: pagat.com (Podkidnoy e Perevodnoy Durak), ru.wikipedia.org «Дурак (карточная игра)», en.wikipedia.org «Durak».
export const sm = c => c / 9 | 0, rk = c => c % 9;
export const batte = (a, b, br) => sm(a) === sm(b) ? a > b : sm(a) === br;
export const costo = (c, br) => rk(c) + (sm(c) === br ? 9 : 0);
const togli = (l, c) => { const i = l.indexOf(c); if (i >= 0) l.splice(i, 1); return i >= 0; };
export const mescola = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

// --- la mano: d = mazzo, si pesca dalla fine; d[0] è la briscola scoperta, sotto a tutte ---
// o: { n, cop due contro due, gira si può girare, sei il sei si scambia, perso chi ha perso la mano prima (-1 = prima mano) }
export function nuova(o, r) {
  const n = o.n, d = mescola(Array.from({ length: 36 }, (_, i) => i), r), mani = Array.from({ length: n }, () => d.splice(-6)), br = sm(d[0]);
  const s = { n, cop: !!o.cop, gira: !!o.gira && !o.cop, sei: !!o.sei, d, mani, br, atout: d[0], scarti: [], note: mani.map(() => []), usciti: [], perso: null, turni: 0 };
  s.sei6 = mani.findIndex(m => m.includes(br * 9)); let va;
  if (o.perso >= 0) { va = (o.perso + 1) % n; s.perche = 'perso'; } else { va = 0; let b = 99; mani.forEach((m, g) => m.forEach(c => { if (sm(c) === br && c < b) { b = c; va = g; } })); s.perche = b < 99 ? b : 'sorte'; }
  apri(s, va); return s;
}
export const fuori = (s, g) => !s.d.length && !s.mani[g].length;
const segue = (s, g) => { for (let k = 1; k <= s.n; k++) { const i = (g + k) % s.n; if (!fuori(s, i)) return i; } return g; };
// a coppie chi ha finito lascia il turno al compagno: va e vd sono i posti, att e dif le persone
const vero = (s, v) => fuori(s, v) ? (v + 2) % 4 : v;
function apri(s, va) { s.va = va; if (s.cop) { s.vd = (va + 1) % 4; s.att = vero(s, va); s.dif = vero(s, s.vd); } else { s.att = fuori(s, va) ? segue(s, va) : va; s.dif = segue(s, s.att); } s.ini = s.att; s.tav = []; s.coda = []; s.lim = Math.min(6, s.mani[s.dif].length); s.fase = 'att'; s.tu = s.att; s.turni++; }
export function attaccanti(s) { const l = [s.att]; if (s.cop) l.push((s.att + 2) % 4); else for (let k = 1; k < s.n; k++) { const i = (s.dif + k) % s.n; if (i !== s.att) l.push(i); } return l.filter(i => s.mani[i].length); }
export const scoperte = s => s.tav.map((_, i) => i).filter(i => s.tav[i][1] === null);
export const ranghi = s => { let m = 0; for (const [a, b] of s.tav) { m |= 1 << rk(a); if (b !== null) m |= 1 << rk(b); } return m; };
// a chi andrebbe l'attacco girandolo, oppure -1
export function giraA(s, k = 1) { if (!s.gira || s.fase !== 'dif' || !s.tav.length) return -1; const v = rk(s.tav[0][0]); if (s.tav.some(([a, b]) => b !== null || rk(a) !== v)) return -1; const q = segue(s, s.dif); return q !== s.dif && s.mani[q].length >= s.tav.length + k && s.tav.length + k <= 6 ? q : -1; }
// mosse: ['att', [carte]] ['batti', c, i] ['gira', [c]] ['prendi'] ['agg', c] ['basta']
export function mosse(s, tutte) {
  const m = s.mani[s.tu], out = [];
  if (s.fase === 'att') { const g = new Map(); for (const c of m) { out.push(['att', [c]]); g.set(rk(c), [...(g.get(rk(c)) || []), c]); } for (const l of g.values()) { const p = l.filter(c => sm(c) !== s.br); for (const x of p.length !== l.length ? [p, l] : [l]) if (x.length > 1 && x.length <= s.lim) out.push(['att', x]); } }
  else if (s.fase === 'dif') { let sc = scoperte(s); if (!tutte) sc = [sc.reduce((a, i) => costo(s.tav[i][0], s.br) > costo(s.tav[a][0], s.br) ? i : a)]; for (const i of sc) for (const c of m) if (batte(c, s.tav[i][0], s.br)) out.push(['batti', c, i]); if (giraA(s) >= 0) for (const c of m) if (rk(c) === rk(s.tav[0][0])) out.push(['gira', [c]]); out.push(['prendi']); }
  else if (s.fase === 'agg' || s.fase === 'pre') { const R = ranghi(s); if (s.tav.length < s.lim) for (const c of m) if (R >> rk(c) & 1) out.push(['agg', c]); out.push(['basta']); }
  return out;
}
const avanti = s => { while (s.coda.length && !s.mani[s.coda[0]].length) s.coda.shift(); if (!s.coda.length || s.tav.length >= s.lim) { s.fase = s.fase === 'pre' ? 'raccolta' : 'bita'; s.tu = s.dif; s.coda = []; } else s.tu = s.coda[0]; };
const usa = (s, g, c) => { togli(s.mani[g], c); if (s.note) togli(s.note[g], c); if (s.sei6 === g && c === s.br * 9) s.sei6 = -1; };
export function applica(s, m) {
  const g = s.tu;
  if (m[0] === 'att') { for (const c of m[1]) { usa(s, g, c); s.tav.push([c, null, g]); } s.fase = 'dif'; s.tu = s.dif; }
  else if (m[0] === 'batti') { usa(s, g, m[1]); s.tav[m[2]][1] = m[1]; if (!s.tav.some(t => t[1] === null)) { s.fase = 'agg'; s.coda = s.mani[s.dif].length ? attaccanti(s) : []; avanti(s); } }
  else if (m[0] === 'gira') { const q = giraA(s, m[1].length); for (const c of m[1]) { usa(s, g, c); s.tav.push([c, null, g]); } s.att = g; s.dif = q; s.lim = Math.min(6, s.mani[q].length); s.tu = q; }
  else if (m[0] === 'prendi') { s.fase = 'pre'; s.coda = attaccanti(s); avanti(s); }
  else if (m[0] === 'agg') { usa(s, g, m[1]); s.tav.push([m[1], null, g]); if (s.fase === 'agg') { s.fase = 'dif'; s.tu = s.dif; s.coda = []; } else avanti(s); }
  else if (m[0] === 'basta') { s.coda.shift(); avanti(s); }
}
// fine dell'attacco: carte agli scarti o in mano a chi difendeva, poi si pesca (chi ha attaccato, gli altri in giro, ultimo chi ha difeso)
export function chiudi(s) {
  const preso = s.fase === 'raccolta', tutte = s.tav.flatMap(t => t[1] === null ? [t[0]] : [t[0], t[1]]);
  if (preso) { s.mani[s.dif].push(...tutte); s.note?.[s.dif].push(...tutte); } else s.scarti.push(...tutte);
  const ord = []; for (let k = 0; k < s.n; k++) { const i = (s.ini + k) % s.n; if (i !== s.dif) ord.push(i); } ord.push(s.dif); s.pes = Array(s.n).fill(0);
  for (const g of ord) while (s.mani[g].length < 6 && s.d.length) { const c = s.d.pop(); s.mani[g].push(c); s.pes[g]++; if (c === s.br * 9 && s.d.length) s.sei6 = g; if (!s.d.length) s.note?.[g].push(c); }
  if (!s.d.length) for (const g of ord) if (!s.mani[g].length && !s.usciti.includes(g)) s.usciti.push(g);
  const vivi = s.mani.map((_, i) => i).filter(i => !fuori(s, i));
  if (s.cop ? new Set(vivi.map(i => i % 2)).size < 2 : vivi.length < 2) { s.fase = 'fine'; s.tav = []; s.perso = vivi.length ? vivi[0] : -1; return; }
  apri(s, s.cop ? preso ? (s.vd + 1) % 4 : s.vd : preso ? segue(s, s.dif) : s.dif);
}
export const puoScambiare = (s, g) => s.sei && s.d.length > 0 && s.sei6 === g && rk(s.atout) > 0 && s.mani[g].includes(s.br * 9);
export function scambia(s, g) { const x = s.br * 9; togli(s.mani[g], x); s.mani[g].push(s.atout); s.note?.[g].push(s.atout); s.d[0] = s.atout = x; s.sei6 = -1; }

// --- avversari ---
// regola pratica. k: quanto si spinge ad aggiungere (1 = normale), p: quanto si tiene strette le briscole (1 = normale)
export function istinto(s, g, k = 1, p = 1) {
  const L = mosse(s), br = s.br, m = s.mani[g], q = s.d.length, C = c => costo(c, br);
  if (s.fase === 'att') { let b = null, bv = 1e9; for (const x of L) { const l = x[1], v = C(l[0]) - (l.length - 1) * 2.4 + (l.some(c => sm(c) === br) ? 3 * p : 0) + (l.length === 1 && l.length < m.length && m.some(c => c !== l[0] && rk(c) === rk(l[0]) && sm(c) !== br) ? -1.6 : 0) + (!q && l.length === m.length ? -40 : 0); if (v < bv) { bv = v; b = x; } } return b; }
  if (s.fase === 'dif') {
    const sc = scoperte(s), R = ranghi(s), gir = L.filter(x => x[0] === 'gira' && sm(x[1][0]) !== br); if (gir.length) return gir[0];
    // prova a coprire tutto, partendo dalla più difficile
    const mano = [...m].sort((a, b) => C(a) - C(b)), piano = []; let spesa = 0; for (const i of [...sc].sort((a, b) => C(s.tav[b][0]) - C(s.tav[a][0]))) { let b = -1, bv = 1e9; for (const c of mano) if (batte(c, s.tav[i][0], br)) { const v = C(c) - (R >> rk(c) & 1 ? 1 : 0); if (v < bv) { bv = v; b = c; } } if (b < 0) { const gt = L.find(x => x[0] === 'gira'); return gt || ['prendi']; } togli(mano, b); piano.push(['batti', b, i]); spesa += Math.max(0, C(b) - 6) * p; }
    const alt = L.find(x => x[0] === 'gira'); if (alt && spesa > C(alt[1][0]) - 6) return alt;
    if (!q) return piano[0]; const peso = s.tav.length * 1.9 + (q < 8 ? 4 : 0) + (s.tav.some(t => t[1] !== null && sm(t[1]) === br) ? 3 : 0); return spesa > 3 + peso ? ['prendi'] : piano[0];
  }
  const v = L.filter(x => x[0] === 'agg'); if (!v.length) return ['basta']; const b = v.reduce((a, x) => C(x[1]) < C(a[1]) ? x : a), c = C(b[1]);
  if (!q) return c < 9 || s.fase === 'agg' && (m.length <= 3 || s.mani[s.dif].length <= 2) ? b : ['basta'];
  return c <= (s.fase === 'pre' ? 5 : 7.5 - (q > 8 ? 0 : -1)) * k ? b : ['basta'];
}
const copia = s => ({ n: s.n, cop: s.cop, gira: s.gira, br: s.br, d: s.d.slice(), mani: s.mani.map(m => m.slice()), tav: s.tav.map(t => t.slice()), att: s.att, dif: s.dif, va: s.va, vd: s.vd, ini: s.ini, lim: s.lim, fase: s.fase, tu: s.tu, coda: s.coda.slice(), scarti: [], usciti: [], perso: null, turni: 0 });
// che cosa può sapere g: le sue carte, il tavolo, gli scarti, la briscola scoperta e quello che gli altri hanno raccolto davanti a tutti
export function ignote(s, g) { const v = new Set([...s.mani[g], ...s.scarti, ...s.tav.flatMap(t => [t[0], t[1]])]); if (s.d.length) v.add(s.atout); s.note.forEach((l, i) => i !== g && l.forEach(c => v.add(c))); return Array.from({ length: 36 }, (_, i) => i).filter(c => !v.has(c)); }
function mondo(s, g, r) { const w = copia(s), p = mescola(ignote(s, g), r); for (let i = 0; i < s.n; i++) if (i !== g) { const l = [...s.note[i]]; while (l.length < s.mani[i].length) l.push(p.pop()); w.mani[i] = l; } if (s.d.length) w.d = [s.atout, ...p]; return w; }
const esito = (s, g) => s.perso === -1 ? .6 : (s.cop ? s.perso % 2 === g % 2 : s.perso === g) ? 0 : 1;
function gioca(w, g, r) { for (let i = 0; i < 400; i++) { if (w.fase === 'fine') return esito(w, g); if (w.fase === 'bita' || w.fase === 'raccolta') chiudi(w); else applica(w, istinto(w, w.tu, .8 + r() * .4, .8 + r() * .5)); } return .4; }
// in due e senza mazzo si conosce tutto: si cerca la vittoria fino in fondo
function cerca(s, g, r, tetto) {
  let nodi = 0; const memo = new Map(), stop = { v: false };
  const K = w => `${w.mani[0].slice().sort()}|${w.mani[1].slice().sort()}|${w.tav.map(t => t[0] + '.' + t[1])}|${w.fase}${w.tu}${w.att}${w.lim}`;
  const val = (w, giu) => { while (w.fase === 'bita' || w.fase === 'raccolta') chiudi(w); if (w.fase === 'fine') return esito(w, g); if (++nodi > tetto || giu > 70) { stop.v = true; return .4; } const k = K(w); if (memo.has(k)) return memo.get(k); memo.set(k, .4); const mio = w.tu === g; let b = mio ? -1 : 2; const f = istinto(w, w.tu), L = mosse(w); L.sort((a, b) => (String(b) === String(f)) - (String(a) === String(f))); for (const m of L) { const z = copia(w); applica(z, m); const v = val(z, giu + 1); if (stop.v) return .4; if (mio ? v > b : v < b) b = v; if (mio ? b === 1 : b === 0) break; } memo.set(k, b); return b; };
  let best = null, bv = -1; const f = istinto(s, g); for (const m of mosse(s).sort((a, b) => (String(b) === String(f)) - (String(a) === String(f)))) { const z = copia(s); applica(z, m); const v = val(z, 0); if (stop.v) return null; if (v > bv) { bv = v; best = m; if (v === 1) break; } } return [best, bv];
}
export function pensa(s, g, r, { mondi = 40, tetto = 12000, ms = 1e9, car = [1, 1], abitudine = .035 } = {}) {
  const L = mosse(s); if (L.length === 1) return L[0]; if (s.n === 2 && !s.d.length && tetto) { const w = mondo(s, g, r), x = cerca(w, g, r, tetto); if (x) return x[0]; }
  const tot = L.map(() => 0), f = String(istinto(s, g, car[0], car[1])), t0 = Date.now(); let k = 0; for (; k < mondi; k++) { if (k > 7 && Date.now() - t0 > ms) break; const w = mondo(s, g, r); L.forEach((m, i) => { const z = copia(w); applica(z, m); tot[i] += gioca(z, g, r); }); }
  let b = 0, bv = -1; L.forEach((m, i) => { const v = tot[i] / k + (String(m) === f ? abitudine : 0); if (v > bv) { bv = v; b = i; } }); return L[b];
}
// carattere: [quanto aggiunge, quanto si tiene le briscole]
export function scegli(s, g, lv, r, car = [1, 1], ms = 220) {
  if (lv === 0) { if (r() < .3) { const L = mosse(s); return L[Math.floor(r() * L.length)]; } return istinto(s, g, car[0], car[1] * .6); }
  if (lv === 1) return pensa(s, g, r, { mondi: 3, tetto: 0, car, abitudine: .2 }); return pensa(s, g, r, { mondi: 70, ms, car });
}
