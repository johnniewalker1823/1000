// King: regole e avversari, senza disegno. Carta = seme * 8 + rango (0 = sette … 7 = asso); semi 0 cuori 1 quadri 2 fiori 3 picche.
// Fonte principale: ru.wikipedia.org «Кинг (игра)»; confronti: en.wikipedia.org «King (card game)», pagat.com «King».
export const sm = c => c >> 3, rk = c => c & 7, KING = 6;
export const NEG = ['prese', 'cuori', 'fanti', 'donne', 'ultime', 'king', 'tutto'];
// punti: a ogni mano in quattro si dividono 16 punti di penalità (24 in premio), in tre 40 (80 in premio)
export const PV = { 4: { prese: 2, cuori: 2, fanti: 4, donne: 4, ultime: 8, king: 16, premio: 3 }, 3: { prese: 4, cuori: 5, fanti: 10, donne: 10, ultime: 20, king: 40, premio: 8 } };
export const lista = (n, corto) => [...NEG.slice(0, corto ? 6 : 7), ...Array(corto ? n : 2 * n).fill('premio')];
export const carte = n => n === 4 ? 8 : 10;
export const mazzo = n => Array.from({ length: 32 }, (_, i) => i).filter(c => n === 4 || (c !== 16 && c !== 24)); // in tre escono i due sette neri
export const mescola = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// una mano: g gioco, sb seme di briscola o -1, inv = mizer (il sette è la più alta, l'asso la più bassa)
export function mano(n, g, primo, r, mz) { const d = mz || mescola(mazzo(n), r), q = carte(n); return { n, g, sb: -1, inv: false, mani: Array.from({ length: n }, (_, i) => d.slice(i * q, i * q + q)), ban: [], primo, tu: primo, k: 0, pt: Array(n).fill(0), pr: Array(n).fill(0), vis: [], senza: Array.from({ length: n }, () => []), noK: Array(n).fill(false), fase: 'gioca' }; }
export const forza = (m, c) => m.inv ? 7 - rk(c) : rk(c);
export const chiusi = g => g === 'cuori' || g === 'king' || g === 'tutto'; // giochi in cui non si esce a cuori
export function lecite(m, g) { const l = m.mani[g]; if (!m.ban.length) { if (!chiusi(m.g)) return l; const x = l.filter(c => c > 7); return x.length ? x : l; } const q = sm(m.ban[0]), x = l.filter(c => sm(c) === q); if (x.length) return x; return m.g === 'king' && l.includes(KING) ? [KING] : l; }
export function vince(m, ban = m.ban) { let b = 0; for (let i = 1; i < ban.length; i++) { const x = ban[i], y = ban[b]; if (sm(x) === sm(y) ? forza(m, x) > forza(m, y) : sm(x) === m.sb) b = i; } return b; }
// quanto vale una carta presa e quanto vale la presa in sé
export const vc = (g, c, P) => (g === 'cuori' || g === 'tutto') && c < 8 && g !== 'x' ? P.cuori + (g === 'tutto' ? extra(c, P) : 0) : g === 'fanti' ? rk(c) === 4 ? P.fanti : 0 : g === 'donne' ? rk(c) === 5 ? P.donne : 0 : g === 'king' ? c === KING ? P.king : 0 : g === 'tutto' ? extra(c, P) : 0;
const extra = (c, P) => rk(c) === 4 ? P.fanti : rk(c) === 5 ? P.donne : c === KING ? P.king : 0;
export const vp = (g, k, n, P) => (g === 'prese' || g === 'tutto' ? P.prese : 0) + ((g === 'ultime' || g === 'tutto') && k >= carte(n) - 2 ? P.ultime : 0);
export function punti(m, ban = m.ban) { const P = PV[m.n]; return m.g === 'premio' ? P.premio : -(vp(m.g, m.k, m.n, P) + ban.reduce((a, c) => a + vc(m.g, c, P), 0)); }
const restano = { cuori: c => c < 8, fanti: c => rk(c) === 4, donne: c => rk(c) === 5, king: c => c === KING };
export function finita(m) { if (m.mani.every(l => !l.length)) return true; const f = restano[m.g]; return !!f && !m.mani.some(l => l.some(f)); }
export function butta(m, c) {
  const g = m.tu, l = m.mani[g]; if (m.senza) { if (m.ban.length && sm(c) !== sm(m.ban[0])) { if (!m.senza[g].includes(sm(m.ban[0]))) m.senza[g].push(sm(m.ban[0])); if (m.g === 'king' && c !== KING) m.noK[g] = true; } if (!m.ban.length && chiusi(m.g) && c < 8) m.senza[g] = [1, 2, 3]; m.vis.push(c); }
  l.splice(l.indexOf(c), 1); m.ban.push(c); if (m.ban.length === m.n) m.fase = 'presa'; else m.tu = (m.tu + 1) % m.n;
}
export function risolvi(m) { const w = (m.primo + vince(m)) % m.n, v = punti(m); m.pt[w] += v; m.pr[w]++; m.ban = []; m.primo = m.tu = w; m.k++; m.fase = finita(m) ? 'finita' : 'gioca'; return [w, v]; }

// --- avversari ---
export function istinto(m, g) {
  const L = lecite(m, g); if (L.length === 1) return L[0]; const ban = m.ban, F = c => forza(m, c), q = ban.length, best = (l, f) => l.reduce((a, c) => f(c) > f(a) ? c : a), lu = s => m.mani[g].reduce((a, c) => a + (sm(c) === s), 0);
  if (m.g === 'premio') {
    if (!q) { const non = L.filter(c => sm(c) !== m.sb), alte = non.filter(c => F(c) === 7); if (alte.length) return best(alte, c => lu(sm(c))); const br = L.filter(c => sm(c) === m.sb); if (br.length > 3) return best(br, F); return best(L, c => F(c) * .3 + lu(sm(c)) - (sm(c) === m.sb ? 3 : 0)); }
    const w = vince(m), vin = L.filter(c => vince(m, [...ban, c]) === q); if (!vin.length) return best(L, c => -F(c) - (sm(c) === m.sb ? 20 : 0)); if (q === m.n - 1 || sm(vin[0]) !== sm(ban[0])) return best(vin, c => -F(c)); const top = best(vin, F); return F(top) >= 6 || w < 0 ? top : best(L, c => -F(c));
  }
  const P = PV[m.n], V = c => vc(m.g, c, P), libere = m.g === 'ultime' && m.k < carte(m.n) - 2;
  if (!q) { if (libere) return best(L, c => F(c) + lu(sm(c)) * -.2); return best(L, c => -F(c) - lu(sm(c)) * .35 - V(c) * .2); }
  const s0 = sm(ban[0]), seg = sm(L[0]) === s0; if (!seg) return best(L, c => V(c) * 4 + F(c) + (lu(sm(c)) < 3 ? 1 : 0) + (m.g === 'donne' && F(c) > 5 ? 1.5 : 0) + (chiusi(m.g) && c < 8 ? 1.5 : 0));
  if (libere) return best(L, F); const top = Math.max(...ban.filter(c => sm(c) === s0).map(F)), sot = L.filter(c => F(c) < top); if (sot.length) return best(sot, c => F(c) + V(c) * 3);
  const pul = L.filter(c => !V(c)), l = pul.length && m.g !== 'cuori' ? pul : L; return q === m.n - 1 ? best(l, F) : best(l, c => -F(c));
}
const copia = m => ({ n: m.n, g: m.g, sb: m.sb, inv: m.inv, mani: m.mani.map(l => l.slice()), ban: m.ban.slice(), primo: m.primo, tu: m.tu, k: m.k, pt: Array(m.n).fill(0), pr: Array(m.n).fill(0), fase: m.fase });
// distribuisce le carte mai viste rispettando i semi che qualcuno ha mostrato di non avere
function mondo(m, g, r) {
  const w = copia(m), ig = mazzo(m.n).filter(c => !m.vis.includes(c) && !m.mani[g].includes(c)); const puo = (i, c) => !m.senza[i].includes(sm(c)) && !(m.noK[i] && c === KING), chi = m.mani.map((_, i) => i).filter(i => i !== g);
  for (let t = 0; t < 14; t++) { const p = mescola(ig.slice(), r).sort((a, b) => chi.filter(i => puo(i, a)).length - chi.filter(i => puo(i, b)).length), mm = m.mani.map(() => []); let ok = true; for (const c of p) { const l = chi.filter(i => mm[i].length < m.mani[i].length && (t > 11 || puo(i, c))); if (!l.length) { ok = false; break; } let tot = l.reduce((a, i) => a + m.mani[i].length - mm[i].length, 0) * r(), j = 0; while ((tot -= m.mani[l[j]].length - mm[l[j]].length) > 0 && j < l.length - 1) j++; mm[l[j]].push(c); } if (ok) { chi.forEach(i => w.mani[i] = mm[i]); return w; } }
  const p = mescola(ig.slice(), r); chi.forEach(i => w.mani[i] = p.splice(0, m.mani[i].length)); return w;
}
function svolgi(w) { for (;;) { if (w.fase === 'presa') risolvi(w); if (w.fase === 'finita') return w; butta(w, istinto(w, w.tu)); } }
export function studia(m, g, r, giri, ms = 1e9, car = {}) { const L = lecite(m, g); if (L.length === 1) return L[0]; const f = istinto(m, g), tot = L.map(() => 0), t0 = Date.now(); let k = 0; for (; k < giri; k++) { if (k > 7 && Date.now() - t0 > ms) break; const w = mondo(m, g, r); L.forEach((c, i) => { const z = copia(w); butta(z, c); svolgi(z); tot[i] += z.pt[g] - (car.capo && car.chi >= 0 ? car.capo * z.pt[car.chi] : 0); }); } let b = 0, bv = -1e9; L.forEach((c, i) => { const v = tot[i] / k + (c === f ? .15 : 0) + (car.alte || 0) * forza(m, c); if (v > bv) { bv = v; b = i; } }); return L[b]; }
export function scegli(m, g, lv, r, ms = 220, car) { if (lv === 0 && r() < .45) { const L = lecite(m, g); return L[Math.floor(r() * L.length)]; } return studia(m, g, r, [1, 3, 80][lv], ms, car); }

// --- mani in positivo: con tre carte in mano si sceglie. Ordini: s0…s3 briscola, 'nt' senza, 'ult' il seme dell'ultima carta, 'miz' alla rovescia, 'div' due prese a testa
export const ORD = n => ['s0', 's1', 's2', 's3', 'nt', 'ult', 'miz', ...(n === 4 ? ['div'] : [])];
export function applicaOrdine(m, o, g) { m.ord = o; m.inv = o === 'miz'; m.sb = o[0] === 's' ? +o[1] : o === 'ult' ? sm(m.mani[g].at(-1)) : -1; }
// quante prese farebbe in media chi ordina, per ogni ordine
export function stima(tre, g, n, primo, r, giri = 24) { const d0 = mazzo(n).filter(c => !tre.includes(c)), O = ORD(n), tot = O.map(() => 0), q = carte(n); for (let t = 0; t < giri; t++) { const p = mescola(d0.slice(), r), mm = []; for (let i = 0; i < n; i++) mm.push(i === g ? [...tre, ...p.splice(0, q - 3)] : p.splice(0, q)); O.forEach((o, i) => { if (o === 'div') { tot[i] += 2; return; } const m = { n, g: 'premio', sb: -1, inv: false, mani: mm.map(l => l.slice()), ban: [], primo, tu: primo, k: 0, pt: Array(n).fill(0), pr: Array(n).fill(0), fase: 'gioca' }; applicaOrdine(m, o, g); tot[i] += svolgi(m).pr[g]; }); } return O.map((o, i) => [o, tot[i] / giri]).sort((a, b) => b[1] - a[1]); }
export function ordina(tre, g, n, primo, lv, r) { if (lv === 0) { const n_ = [0, 1, 2, 3].map(q => tre.filter(c => sm(c) === q).reduce((a, c) => a + 1 + rk(c) / 10, 0)); return 's' + n_.indexOf(Math.max(...n_)); } return stima(tre, g, n, primo, r, lv === 1 ? 10 : 50)[0][0]; }
// quante prese vale poter ordinare, rispetto a subire l'ordine di un altro
export function vantaggio(tre, g, n, primo, r, giri = 24) { const media = carte(n) / n; return stima(tre, g, n, primo, r, giri)[0][1] - media * .9; }
