// I rompicapi: «vinci in questo turno». La ricerca prova tutte le mosse di chi gioca contro tutti i modi di bloccare: un rompicapo entra solo se la vittoria è certa comunque si blocchi.
import * as M from './motore.js'; import { svelta } from './ia.js'; import { prepara } from './scuola.js';
const { car, carta } = M;
export function sottoinsiemi(L, min, max) { const out = []; for (let m = 0; m < 1 << L.length; m++) { const v = L.filter((_, i) => m >> i & 1); if (v.length >= min && v.length <= max) out.push(v); } return out; }
const uguali = (s, id) => { const o = s.o[id]; return !o ? id : o.k + '|' + o.z + (o.z === 'campo' ? o.ct + '|' + (o.tap ? 1 : 0) + (o.mal ? 1 : 0) + (o.att || '') + JSON.stringify([o.seg, o.dan, o.atk]) + s.campo.some(j => s.o[j].att === id) : ''); };
const diversi = (s, L) => { const v = new Set(); return L.filter(id => { const k = uguali(s, id); return !v.has(k) && v.add(k); }); };
// tutte le risposte sensate alla scelta in corso
export function risposte(s) {
  const q = s.sc; switch (q.t) {
    case 'priorita': { if (q.g || s.pila.at(-1)?.me === 0 || !['pr1', 'blo', 'pr2'].includes(s.passo)) return [{ a: 'passa' }]; // al tavolo ci si ferma solo qui: nessun rompicapo deve chiedere altro
      const v = new Set(), A = M.azioni(s, q.g).filter(a => { const k = a.a + uguali(s, a.id) + a.i + a.come; return !v.has(k) && v.add(k); }); return [...A.sort((a, b) => (b.a === 'terra') - (a.a === 'terra')), { a: 'passa' }]; }
    case 'bersagli': { const L = diversi(s, q.el); return q.n === 1 ? [...L.map(x => [x]), ...(q.min ? [] : [[]])] : sottoinsiemi(q.el.slice(0, 7), q.min, q.n); }
    case 'carte': { const L = q.n === 1 ? diversi(s, q.el) : q.el.slice(0, 6); return q.n === 1 ? [...L.map(x => [x]), ...(q.min ? [] : [[]])] : sottoinsiemi(L, q.min, q.n); }
    case 'modi': return sottoinsiemi(q.el, Math.max(1, q.min), Math.min(q.max, 2)); case 'si': return [true, false]; case 'numero': return Array.from({ length: Math.min(8, q.max - q.min + 1) }, (_, i) => q.max - i); case 'quale': return q.el.slice(0, 6);
    case 'attacca': return sottoinsiemi(q.el, 0, 9).filter(L => (q.obb || []).every(i => L.includes(i))).sort((a, b) => b.length - a.length).map(L => Object.fromEntries(L.map(i => [i, -2])));
    case 'blocca': { let R = [{}]; for (const b of q.bl) { const P = q.at.filter(a => M.puoBloccare(s, b, a)); R = [...R, ...R.flatMap(r => P.map(a => ({ ...r, [b]: [a] })))]; } return R.filter(r => q.at.every(a => { const n = Object.values(r).filter(x => x[0] === a).length; return !n || n >= M.minBlocco(s, a); })).sort((a, b) => Object.keys(b).length - Object.keys(a).length); }
    default: return [svelta(s)];
  }
}
const FUORI = new Set(['nid', 'ts', 'ver', 'log', 'nov', 'fatti', 'seme', 'rnd', 'r']);
const firma = s => JSON.stringify(s, (k, v) => FUORI.has(k) ? undefined : k === 'lib' ? v.length : k === 'o' ? Object.fromEntries(Object.entries(v).filter(([, o]) => ['campo', 'mano', 'pila', 'gy', 'es'].includes(o.z) && !(o.z === 'campo' && o.tap && carta(o).ty.includes('Land') && !o.seg)).map(([i, o]) => [i, { ...o, ts: 0, t: 0 }])) : v);
// chi gioca può vincere di sicuro prima che il turno finisca? null = troppe strade, non si sa
export function vince(s, o = { n: 0, max: 9000, m: new Map() }) {
  while (true) { if (s.fin) return s.fin.v === 0; if (s.tu !== 0 || s.passo === 'fine' || s.passo === 'puli' || s.passo === 'pr2' && !s.g[0].mano.length && !s.pila.length) return false; const R = risposte(s); if (R.length > 1) {
    if (++o.n > o.max) return null; const k = firma(s); if (o.m.has(k)) return o.m.get(k); const mio = s.sc.g === 0; let e = mio ? false : true; for (const r of R) { const c = M.copia(s); try { M.rispondi(c, r); } catch { continue; } const v = vince(c, o); if (v === null) return null; if (v === mio) { e = mio; break; } } o.m.set(k, e); return e; }
    s = M.copia(s); try { M.rispondi(s, R[0]); } catch { return false; } }
}
// il blocco che dà più fastidio: se esiste una difesa la trova, altrimenti quella che lascia meno strade
export function difesa(s) { const R = risposte(s); for (const r of R) { const c = M.copia(s); M.rispondi(c, r); if (vince(c, { n: 0, max: 2500, m: new Map() }) === false) return r; } return R[0]; }
// una strada che vince, raccontata: [che cosa, carta, bersagli]
export function strada(s) {
  const P = []; s = M.copia(s); const nome = id => id === -1 ? 'io' : id === -2 ? 'tu' : s.o[id]?.k; for (let i = 0; i < 90 && !s.fin; i++) { const q = s.sc, R = risposte(s); let r = R[0]; if (q.g === 0 && R.length > 1) { r = R.find(x => { const c = M.copia(s); try { M.rispondi(c, x); } catch { return false; } return vince(c) === true; }); if (r === undefined) return null; } else if (q.t === 'blocca') r = difesa(s);
    if (q.g === 0) { if (q.t === 'priorita' && r.a !== 'passa') P.push([r.a, s.o[r.id].k, []]); else if ((q.t === 'bersagli' || q.t === 'carte') && r.length && P.length) P.at(-1)[2].push(...r.map(nome)); else if (q.t === 'modi' && P.length) P.at(-1).push(r); else if (q.t === 'attacca' && Object.keys(r).length) P.push(['attacca', '', Object.keys(r).map(nome)]); } else if (q.t === 'blocca' && Object.keys(r).length) P.push(['blocca', '', Object.entries(r).map(([b, a]) => nome(+b) + '>' + nome(a[0]))]); M.rispondi(s, r); }
  return s.fin?.v === 0 ? P : null;
}
export const tavola = p => prepara({ campo: p.a, mano: p.m, gy: p.g || [], vita: 20 }, { campo: p.b, vita: p.v }, {});
// chi gioca d'istinto: lancia quello che può, attacca con tutto. Se basta questo, non è un rompicapo
function istinto(s) { s = M.copia(s); const n0 = s.n; for (let i = 0; i < 200 && !s.fin && s.n === n0; i++) { const q = s.sc; let r; if (q.g === 1 && q.t === 'blocca') r = difesa(s); else if (q.g === 0 && q.t === 'priorita' && s.passo === 'pr1' && !s.pila.length) r = M.azioni(s, 0)[0] || { a: 'passa' }; else if (q.g === 0 && q.t === 'attacca') r = Object.fromEntries(q.el.map(i => [i, -2])); else r = svelta(s); try { M.rispondi(s, r); } catch { return false; } } return s.fin?.v === 0; }
const TERRA = { W: 'Pianura', U: 'Isola', B: 'Palude', R: 'Montagna', G: 'Foresta' };
// ne costruisce uno; `r` dà numeri a caso, `lv` da 0 a 3 quante carte ci sono. Restituisce null se quello venuto fuori non è buono
export function crea(r, CARTE, lv = 1, max = 1200) {
  const pr = L => L[Math.floor(r() * L.length)], due = [...'WUBRG'].sort(() => r() - .5).slice(0, lv ? 2 : 1), cost = c => M.vm(c), ok = c => c.co.length && c.co.every(x => due.includes(x)), CRE = CARTE.filter(c => c.ty.includes('Creature') && !c.su.includes('Legendary')), mie = CRE.filter(c => ok(c) && cost(c) < 6), MA = CARTE.filter(c => ok(c) && !c.ty.includes('Planeswalker') && cost(c) < 5 && !/library|scry|random|next turn|end step|discard/i.test(JSON.stringify(c.testo || '')) && (!c.ty.includes('Creature') || c.kw.haste || /When ~ enters/.test(c.testo || ''))); if (mie.length < 3 || MA.length < 4) return null;
  const nt = 2 + lv + Math.floor(r() * 2), a = Array.from({ length: nt }, (_, i) => TERRA[due[i % due.length]]), p = { a: [...a, ...Array.from({ length: 1 + Math.floor(r() * (1.4 + lv * .6)) }, () => pr(mie).n)], m: Array.from({ length: 2 + Math.floor((lv + r()) / 1.6) }, () => pr(MA).n), b: Array.from({ length: 1 + Math.floor(r() * (1.5 + lv * .7)) }, () => pr(CRE).n), v: 1 };
  const prova = v => { p.v = v; const s = tavola(p); return s.sc?.t === 'priorita' ? vince(s, { n: 0, max, m: new Map() }) : null; }; let v = 0; for (let x = 4; x <= 24; x += 3) { const e = prova(x); if (e === null) return null; if (!e) break; v = x; } if (!v) return null; for (let x = v + 1; x < v + 3; x++) { const e = prova(x); if (e === null) return null; if (!e) break; v = x; } if (v < 4 || v >= 24) return null; p.v = v; const s = tavola(p); if (istinto(s)) return null; const P = strada(s); if (!P) return null; const carte = P.filter(x => x[0] === 'lancia' || x[0] === 'attiva').length; if (carte < 1 + (lv > 1)) return null;
  // quante prime mosse portano alla vittoria: meno sono, più è difficile
  const R = risposte(s), buone = R.filter(x => { const c = M.copia(s); try { M.rispondi(c, x); } catch { return false; } return vince(c, { n: 0, max, m: new Map() }) === true; }).length; p.s = P; p.d = Math.round((carte * 10 + p.m.length * 4 + p.b.length * 4 + (1 - buone / R.length) * 20 + (P.some(x => x[0] === 'blocca') ? 5 : 0) + (P.findLastIndex(x => x[0] === 'lancia') > P.findIndex(x => x[0] === 'attacca') ? 12 : 0))); p.q = [buone, R.length]; return p;
}
