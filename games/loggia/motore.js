// Regole della Loggia, senza disegno: lo stato è JSON, il tempo passa con passa(s, secondi).
import { CARTE, CORR, CORRENTI, LIBRI, LINGUE, LUOGHI, STANZE, CONFLUENZE, DURA, VERBI, GENERI, SE } from './carte.js';
import { GENTE, ALTRI, PRESENZE, DELEGATO2 } from './gente.js';
import { R, MESTIERI, FINI } from './ricette.js';
import { VICENDE } from './vicende.js';
export { CARTE, CORR, CORRENTI, LIBRI, LINGUE, LUOGHI, STANZE, CONFLUENZE, GENTE, ALTRI, PRESENZE, R, MESTIERI, FINI, VERBI, GENERI, SE, VICENDE, DELEGATO2 };
export const SETT = 45, SOGLIA = 3, TAPPE = 10;
export const LIV = { facile: { riv: 9, del: 125, disp: .1, crisi: 75, dec: .85 }, medio: { riv: 7.2, del: 90, disp: .18, crisi: 55, dec: 1 }, difficile: { riv: 5.8, del: 62, disp: .28, crisi: 42, dec: 1.4 } };
const PRESS = ['malanno', 'disp', 'fasc', 'sosp'];
export function caso(s) { s.rng = (s.rng + 0x6d2b79f5) | 0; let t = s.rng; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const mescola = (s, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(caso(s) * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export const ha = (s, id) => s.c[id]?.n || 0;
// quante se ne hanno in tutto, anche quelle posate sugli strumenti
export const tutte = (s, id) => ha(s, id) + VERBI.reduce((a, v) => a + s.att[v].in.filter(x => x === id).length, 0);
export function nuova({ mestiere = 'catasto', aspetto = 'a', liv = 'medio', lascito = null, seme = 1, vita = 1, viste = [] } = {}) {
  const M = MESTIERI[mestiere], s = { rng: seme | 0, liv, mestiere, aspetto, vita, t: 0, sett: 0, c: {}, att: {}, ap: ['lavorare', 'studiare'], cor: Object.fromEntries(CORR.map(c => [c, 0])), erC: [...M.cor], capi: { mani: 0, testa: 0, cuore: 0 }, studi: {}, g: {}, stanze: {}, sognate: {}, noti: {}, presi: {}, letti: {}, copiati: {}, avuti: {}, viste: {}, oltre: {}, lez: {}, giri: {}, fatti: {}, nero: 0, prove: 0, del: { on: 0, t: 0 }, riv: { on: 0, op: 0, t: 0 }, loggia: null, voto: null, passo: 0, assenza: 0, debito: mestiere === 'palazzo' ? 6 : 0, crisi: {}, cause: { malanno: [], disp: [], fasc: [], sosp: [], prova: [] }, posta: [], cron: [], nuove: [], mazzi: {}, vic: 2, fine: null };
  for (const v of VERBI) s.att[v] = { st: 0, in: [], r: null, resta: 0, dura: 0 };
  const cl = L => L.filter(x => !s.avuti[x]);
  for (const [k, n] of Object.entries(M.da)) { metti(s, k, n); if (s.capi[k] !== undefined) s.capi[k] = n; if (ALTRI[k]) s.riv.on = 1; }
  if (lascito) { const [t, k] = lascito.split(':'); if (t === 'libro' || t === 'lingua') metti(s, k, 1); if (t === 'denaro') metti(s, 'denaro', 4); if (t === 'corrente') { s.cor[k] = 1; metti(s, k, 1); } if (t === 'persona') { s.g[k] = { grado: 0, lea: 3, chat: 2 }; metti(s, k, 1); } }
  metti(s, 'lettera', 1);
  const P = mescola(s, Object.keys(GENTE).filter(k => !s.g[k])), pr = P.findIndex(k => !['ambizioso', 'avido'].includes(GENTE[k].in)); P.unshift(...P.splice(pr, 1));
  const q2 = Object.keys(LIBRI).filter(k => LIBRI[k][2] === 2), rari = Object.keys(LIBRI).filter(k => LIBRI[k][2] > 2 && k !== 'l_radice3');
  s.mazzi = { carte: ['vittorina', 'eusebio', 'carta1', 'seminario', 'carta2'], persone: P, luoghi: [...mescola(s, ['cimitero', 'cisterna']), ...mescola(s, ['villa', 'fornace', 'teatro', 'ospizio', 'campanile', 'salina', 'pozzoluogo', 'filanda', 'lazzaretto'])], libri: cl(mescola(s, [...q2, 'l_radice3'])), rari: cl(mescola(s, rari)), merci: mescola(s, ['lanterna', 'erbe', 'corda', 'vino', 'cera', 'grimaldelli', 'incenso', 'capelli', 'lasciapassare', 'laudano']), vicende: (L => [...L.filter(k => !viste.includes(k)), ...L.filter(k => viste.includes(k))])(mescola(s, VICENDE.map(v => v.id))) };
  return s;
}
// una carta arriva in mano; il posto nello scomparto è il primo libero e resta suo finché la carta esiste
export function metti(s, id, n = 1) {
  const C = CARTE[id]; let c = s.c[id]; if (!c) { c = s.c[id] = { n: 0 }; if (C.g !== 'se' && C.g !== 'sapere') { const usati = new Set(Object.keys(s.c).filter(k => k !== id && CARTE[k].g === C.g).map(k => s.c[k].p)); let p = 0; while (usati.has(p)) p++; c.p = p; } }
  c.n += n; if (LIBRI[id]) s.avuti[id] = 1; const d = DURA[id] ? DURA[id] * LIV[s.liv].dec : C.d; if (d) (c.t ??= []).push(...Array(n).fill(d)); s.viste['c:' + id] = 1; return c;
}
// una carta lascia la mano. fuori = è posata su uno strumento, quindi il posto le resta
export function togli(s, id, n = 1, fuori = false) { const c = s.c[id]; if (!c) return 0; const k = Math.min(n, c.n); c.n -= k; if (c.t) { c.t.sort((a, b) => a - b); c.t.splice(0, k); } if (!fuori) pulisci(s, id); return k; }
function pulisci(s, id) { const c = s.c[id]; if (c && c.n <= 0 && !VERBI.some(v => s.att[v].in.includes(id))) delete s.c[id]; }
const attesa = (s, id) => s.g[id]?.fer > 0;
export function vale(s, tok, id) {
  const C = CARTE[id]; if (tok[0] !== '@') { const [a, n] = tok.split(':'); return a === id && (!n || s.cor[a] >= +n); }
  const t = tok.slice(1), p = !!GENTE[id];
  if ((p || C.a.includes('presenza')) && attesa(s, id) && t !== 'persona') return false;
  return t === 'agente' ? p || C.a.includes('presenza') : t === 'squadra' ? id === 'mani' || C.a.includes('strumento') || C.a.includes('presenza') || p && s.g[id]?.grado > 0 : C.a.includes(t);
}
// tutte le carte trovano posto fra quelle volute (e, in più, fra le facoltative)
function entra(s, r, ins, pieno) {
  const q = r.q, usati = Array(q.length).fill(0); let ok = false;
  (function prova(i, extra) { if (ok) return; if (i === ins.length) { ok = !pieno || usati.every(Boolean); return; } for (let j = 0; j < q.length; j++) if (!usati[j] && vale(s, q[j], ins[i])) { usati[j] = 1; prova(i + 1, extra); usati[j] = 0; if (ok) return; } if (extra < r.o && vale(s, r.ok, ins[i])) prova(i + 1, extra + 1); })(0, 0);
  return ok;
}
const DI = Object.fromEntries(VERBI.map(v => [v, Object.values(R).filter(r => r.v === v)]));
const peso = r => r.q.length * 10 + r.q.reduce((a, t) => a + (t[0] === '@' ? 0 : 4), 0) + (r.pr || 0);
export const accetta = (s, v, id, gia = s.att[v].in) => s.ap.includes(v) && s.att[v].st === 0 && gia.length < 4 && DI[v].some(r => entra(s, r, [...gia, id], false));
// che cosa uscirebbe: { r } se si può cominciare, { no } se manca una condizione, { manca: [...] } se servono altre carte
export function combina(s, v, ins = s.att[v].in) {
  if (!ins.length) return {}; const X = contesto(s, ins), L = DI[v].filter(r => entra(s, r, ins, true)).sort((a, b) => peso(b) - peso(a)); let no;
  for (const r of L) { const q = r.se ? r.se(X) : true; if (q === true) return { r }; if (q !== 'regalo' && !no) no = typeof q === 'string' ? q : 'Non ora.'; }
  if (no) return { no, r0: L[0]?.id }; const P = DI[v].filter(r => entra(s, r, ins, false)); return { manca: P };
}
const PAROLE = { persona: 'qualcuno', agente: 'qualcuno che ti segua', squadra: 'qualcuno o qualcosa da portare', corrente: 'un sapere', libro: 'un libro', luogo: 'un luogo', stanza: 'una stanza di sotto', opera: 'un’opera', mobile: 'un oggetto di casa', mani: 'le mani', testa: 'la testa', cuore: 'il cuore', denaro: 'del denaro', disp: 'un cattivo pensiero', fasc: 'una meraviglia', sosp: 'un sospetto', malanno: 'un malanno' };
export const parola = t => t[0] === '@' ? PAROLE[t.slice(1)] : PAROLE[t] || (CARTE[t.split(':')[0]].a.includes('ingr') || CARTE[t.split(':')[0]].a.includes('reliquia') ? 'una cosa da consumare' : CARTE[t.split(':')[0]].n);
// il suggerimento quando la combinazione è a metà. note = ricette già scoperte: quelle si dicono con il loro nome
export function cenno(s, v, note = {}) {
  const ins = s.att[v].in, { manca = [] } = combina(s, v); if (!manca.length) return '';
  const M = r => { const l = [...r.q]; for (const id of ins) { const j = l.findIndex(t => vale(s, t, id)); if (j >= 0) l.splice(j, 1); } return l; }, L = manca.map(r => [r, M(r)]).filter(x => x[1].length).sort((a, b) => (note[b[0].id] ? 1 : 0) - (note[a[0].id] ? 1 : 0) || a[1].length - b[1].length);
  const noto = L.find(([r]) => note[r.id]); const w = [...new Set(L.slice(0, 12).filter(x => x[1].length === L[0][1].length || note[x[0].id]).map(([, l]) => l.map(parola).join(' e ')))].slice(0, 3);
  return (ins.length ? 'Non basta. ' : '') + 'Qui potrebbe servire ' + w.join(', oppure ') + '.' + (noto && !ins.length ? '' : '');
}
const LENTO = { studiare: 1.2, sognare: 1.2, celebrare: 1.2 };
export const durata = (s, r, ins) => Math.round((LENTO[r.v] && r.d > 14 ? LENTO[r.v] : 1) * (r.id === 'e_luogo' ? 10 + 17 * LUOGHI[ins.find(c => LUOGHI[c])].o.length : r.id === 's_libro' ? 38 + 9 * LIBRI[ins.find(c => LIBRI[c])][2] : r.d));
export function posa(s, v, id) { if (!ha(s, id) || !accetta(s, v, id)) return false; const c = s.c[id]; let t; if (c.t) { c.t.sort((a, b) => a - b); t = c.t[0]; } togli(s, id, 1, true); s.att[v].in.push(id); if (t !== undefined) (s.att[v].tt ??= {})[id + s.att[v].in.length] = t; return true; }
export function leva(s, v, i) { const a = s.att[v]; if (a.st !== 0 || !a.in[i]) return false; const [id] = a.in.splice(i, 1), t = a.tt?.[id + (i + 1)]; metti(s, id, 1); if (t !== undefined && s.c[id].t) { s.c[id].t[s.c[id].t.length - 1] = t; } a.tt = {}; return true; }
export function comincia(s, v) {
  const a = s.att[v], q = combina(s, v); if (a.st !== 0 || !q.r) return q; a.r = q.r.id; a.dura = a.resta = durata(s, q.r, a.in); a.st = 1; a.tt = null; a.ult = [...a.in];
  if (a.r === 'e_luogo') a.sp = pianoSpedizione(s, a.in); return q;
}
// gli ostacoli si decidono alla partenza e si vedono uno alla volta mentre il tempo scorre
export function copre(s, ostacolo, ins) {
  const [g, n] = ostacolo[0].split(':'); for (const id of ins) { const C = CARTE[id]; if (n) { if ((PRESENZE[id] || s.g[id]?.grado === 2) && C.cor === g) return id; } else if (C.ab === g || Array.isArray(C.ab) && C.ab.includes(g) || id === 'mani' && g === 'forza') return id; } return n && s.cor[g] >= +n && ins.some(id => id === 'mani' || GENTE[id] || PRESENZE[id]) ? g : null;
}
function pianoSpedizione(s, ins) { const l = ins.find(c => LUOGHI[c]), P = []; for (const o of LUOGHI[l].o) { const c = copre(s, o, ins), ok = !!c || caso(s) < (ins.some(k => GENTE[k]?.in === 'temerario') ? .3 : .15); P.push([ok ? 1 : 0, c]); if (!ok) break; } return { l, P }; }
const pari = (s, k) => { if (!s.nuove.includes(k)) s.nuove.push(k); };
export function contesto(s, ins = [], a = null) {
  const X = {
    s, in: ins, out: a?.out, r: () => caso(s), scegli: L => L[Math.floor(caso(s) * L.length)], ha: id => ha(s, id), conta: id => s.fatti[id] || 0,
    da(id, n = 1) { if (CARTE[id].a.some(a => ['rito', 'lingua', 'reliquia', 'voto', 'strumento'].includes(a)) && tutte(s, id)) { if (!CARTE[id].a.includes('strumento')) return; id = 'denaro'; } if (PRESS.includes(id) || !X.out) metti(s, id, n); else X.out.c.push([id, n]); if (!X.out && !PRESS.includes(id)) (X.dati ??= []).push([id, n]); },
    via(id, n = 1) { const k = togli(s, id, n); if (k) (X.tolti ??= []).push([id, k]); return k; },
    brucia(id) { const i = ins.indexOf(id); if (i >= 0) { ins.splice(i, 1); (X.arsi ??= []).push(id); } pulisci(s, id); },
    sale(c, m) { if (s.cor[c] >= m) return false; s.cor[c]++; s.viste['k:' + c + s.cor[c]] = 1; pari(s, `k:${c}${s.cor[c]}`); if (!s.c[c]) metti(s, c, 1); (X.liv ??= []).push([c, s.cor[c]]); if (s.cor[c] >= 4) X.fasc(1, CORRENTI[c].n + ' al ' + ['quarto', 'quinto'][s.cor[c] - 4] + ' grado'); return true; },
    press(id, n, why) { metti(s, id, n); s.cause[id].push([s.sett, why]); if (s.cause[id].length > 6) s.cause[id].shift(); if (id === 'sosp') s.sospTot = (s.sospTot || 0) + n; (X.male ??= []).push([id, n]); },
    disp: (n, w) => X.press('disp', n, w), fasc: (n, w) => X.press('fasc', n, w), sosp: (n, w) => X.press('sosp', n, w), mal: (n, w) => X.press('malanno', n, w),
    lega(k, n, max = 5) { const p = s.g[k]; if (!p) return; if (n > 0) p.lea = Math.max(p.lea, Math.min(p.nodo ? 5 : max, p.lea + n)); else if (!p.nodo) p.lea = Math.max(0, p.lea + n * (GENTE[k].in === 'fragile' ? 2 : 1)); if (p.lea > 1) p.avv = 0; },
    ferita(k, w) { const p = s.g[k]; if (p) { p.fer = 4; X.lega(k, -1); (X.feriti ??= []).push(k); s.cron.push([s.sett, 'ferita', k, w]); } },
    perde(k, w) { const p = s.g[k]; if (p) { p.st = 'via'; p.per = w; X.brucia(k); if (s.c[k]) { s.c[k].n = 0; delete s.c[k]; } s.cron.push([s.sett, 'perde', k, w]); } else { X.brucia(k); } (X.persi ??= []).push(k); },
    adepti: () => Object.keys(s.g).filter(k => s.g[k].grado > 0 && s.g[k].st !== 'via'), coppia: () => X.adepti().sort((a, b) => s.g[a].lea - s.g[b].lea).slice(0, 2),
    luogo(l) { if (s.c[l] || s.presi[l]) return false; metti(s, l, 1); s.mazzi.luoghi = s.mazzi.luoghi.filter(x => x !== l); s.mazzi.carte = s.mazzi.carte.filter(x => x !== l); pari(s, 'l:' + l); (X.posti ??= []).push(l); return true; },
    scopri(k) { if (s.stanze[k]) return false; s.stanze[k] = 1; metti(s, k, 1); pari(s, 'z:' + k); (X.posti ??= []).push(k); return true; },
    incontra(k) { if (GENTE[k]) s.g[k] = { grado: 0, lea: 2, chat: 0 }; metti(s, k, 1); X.sblocca('parlare'); pari(s, 'g:' + k); (X.posti ??= []).push(k); },
    sblocca(v) { if (!s.ap.includes(v)) { s.ap.push(v); (X.aperti ??= []).push(v); } },
    mazzo(m) { const L = s.mazzi[m]; while (L.length) { const k = L.shift(); if (LIBRI[k] && s.avuti[k] || LUOGHI[k] && (s.c[k] || s.presi[k])) continue; return k; } return null; },
    merce() { for (; ;) { if (!s.mazzi.merci.length) s.mazzi.merci = mescola(s, ['erbe', 'vino', 'cera', 'incenso', 'capelli', 'laudano', 'chiodi', 'lanterna', 'corda', 'grimaldelli', 'lasciapassare']); const k = s.mazzi.merci.shift(); if (CARTE[k].a.includes('strumento') && tutte(s, k)) continue; return k; } },
    cresce(k) { const n = s.studi[k] = (s.studi[k] || 0) + 1, serve = s.capi[k] < 2 ? 2 : 3; if (n < serve) return false; s.studi[k] = 0; s.capi[k]++; X.da(k, 1); return true; },
    prova(n) { if (n > 0) { s.prove = Math.min(3, s.prove + n); s.cause.prova.push([s.sett]); } else s.prove = Math.max(0, s.prove + n); (X.prove ??= []).push(n); if (s.prove < 3) delete s.crisi.prove; },
    rivale(n) { if (!s.riv.on) { s.riv.on = 1; metti(s, 'rivale', 1); } s.riv.op = Math.max(0, Math.min(TAPPE, s.riv.op + n)); if (n) (X.opera ??= []).push(n); },
    uccidiDelegato() { s.del = { on: 1, t: SETT * 6, due: 1 }; s.prove = Math.max(0, s.prove - 1); X.via('sosp', 9); },
    cronaca(k, x) { s.cron.push([s.sett, k, x]); }, fine(id) { s.fine = id; }, spedizione: () => spedizione(X, a),
  }; return X;
}
function spedizione(X, a) {
  const s = X.s, { l, P } = a.sp, L = LUOGHI[l], T = [], gente = X.in.filter(k => GENTE[k] || PRESENZE[k]); P.forEach(([ok], i) => T.push(ok ? L.o[i][2] : L.o[i][3])); s.noti[l] = Math.max(s.noti[l] || 0, P.length);
  if (P.length === L.o.length && P.every(p => p[0])) {
    s.presi[l] = 1; X.brucia(l); for (const k of L.d) if (!s.avuti[k]) X.da(k, k === 'denaro' ? 2 : 1); pari(s, 'p:' + l); s.cron.push([s.sett, 'preso', l]); if (X.r() < (gente.some(k => GENTE[k]?.in === 'prudente') ? .2 : .5)) X.sosp(1, 'la spedizione: ' + L.n.toLowerCase()); gente.forEach(k => X.lega(k, 1, 4));
    if (X.in.includes('corda') && X.r() < .25) { X.brucia('corda'); T.push('La corda è rimasta là.'); } return T.join(' ') + ' ' + L.fatto;
  }
  const g = L.o[P.length - 1][0], v = gente.find(k => GENTE[k]) || gente[0]; if (g === 'lingua') X.sosp(gente.length ? 1 : 2, 'la spedizione fallita: ' + L.n.toLowerCase()); else if (g === 'mano') X.sosp(1, 'la spedizione fallita: ' + L.n.toLowerCase());
  else if (g === 'forza') { if (v) { X.ferita(v, L.n); T.push(`${CARTE[v].n} resta a letto per qualche settimana.`); } else X.mal(1, 'la spedizione fallita: ' + L.n.toLowerCase()); }
  else if (g === 'nervi') { X.disp(1, 'la spedizione fallita: ' + L.n.toLowerCase()); if (v) X.lega(v, -1); }
  else if (v && X.r() < .5) { X.perde(v, L.n); T.push(`${CARTE[v].n} non ha ritrovato la strada. Avete aspettato fino all’alba.`); X.disp(1, 'chi non è tornato: ' + CARTE[v].n); } else if (v) X.ferita(v, L.n); else { X.fasc(1, 'quello che hai visto: ' + L.n.toLowerCase()); X.disp(1, 'quello che hai visto: ' + L.n.toLowerCase()); }
  return T.join(' ') + ' Si torna indietro.';
}
export const segui = X => ({ liv: X.liv, male: X.male, posti: X.posti, aperti: X.aperti, prove: X.prove, opera: X.opera, persi: X.persi, feriti: X.feriti, arsi: X.arsi, tolti: X.tolti, dati: X.dati });
function compie(s, v, ev) {
  const a = s.att[v], r = R[a.r]; a.out = { c: [] }; s.fatti[r.id] = (s.fatti[r.id] || 0) + 1; const libro = r.id === 's_libro' && a.in.find(c => LIBRI[c]), X = contesto(s, a.in, a), q = r.se && r.id !== 'e_luogo' ? r.se(X) : true; a.out.t = q === true ? r.f(X) : 'Mentre aspettavi, qualcosa è cambiato. ' + (typeof q === 'string' && q !== 'regalo' ? q : 'Non se ne fa nulla.'); a.out.x = segui(X); a.st = 2; a.resta = 0; a.sp0 = a.sp; pari(s, 'r:' + r.id); if (libro) pari(s, 'b:' + libro); const cc = a.ult.filter(c => CORR.includes(c)); if (r.id === 's_confluenza') pari(s, 'x:' + [...cc].sort((x, y) => CORR.indexOf(x) - CORR.indexOf(y)).join('+'));
  s.cron.push([s.sett, 'r', v, a.out.t]); if (s.cron.length > 60) s.cron.splice(0, s.cron.length - 60); ev.push({ k: 'pronto', v, x: a.out.x });
}
export function raccogli(s, v) { const a = s.att[v]; if (a.st !== 2) return null; const o = a.out, L = [...a.in]; a.in = []; for (const id of L) { metti(s, id, 1); } for (const [id, n] of o.c) metti(s, id, n); for (const id of a.ult || []) pulisci(s, id); a.st = 0; a.out = null; a.r = null; a.sp = null; return { torna: L, nuove: o.c }; }
// le stesse carte di prima, se ci sono ancora tutte
export function ripeti(s, v) { const a = s.att[v]; if (a.st !== 0 || a.in.length || !a.ult) return false; const c = {}; a.ult.forEach(k => c[k] = (c[k] || 0) + 1); if (!Object.entries(c).every(([k, n]) => ha(s, k) >= n)) return false; for (const k of a.ult) if (!posa(s, v, k)) return false; return true; }
export const puoRipetere = (s, v) => { const a = s.att[v], q = a.ult; if (!q || !R[a.r]) return false; const L = [...a.in, ...a.out.c.flatMap(([k, n]) => Array(n).fill(k))], c = {}; q.forEach(k => c[k] = (c[k] || 0) + 1); return Object.entries(c).every(([k, n]) => ha(s, k) + L.filter(x => x === k).length >= n) && !q.some(k => attesa(s, k)); };
const notizia = (s, id, o = {}) => { s.posta.push({ id, ...o }); s.cron.push([s.sett, 'n', id]); };
export function passa(s, dt) {
  const ev = []; if (s.fine || s.posta.some(p => p.sc)) return ev; s.t += dt; const L = LIV[s.liv];
  for (const v of VERBI) { const a = s.att[v]; if (a.st === 1 && (a.resta -= dt) <= 0) { compie(s, v, ev); if (s.fine) return ev; } }
  for (const id of Object.keys(s.c)) { const c = s.c[id]; if (!c.t?.length) continue; for (let i = c.t.length - 1; i >= 0; i--) if ((c.t[i] -= dt) <= 0) { c.t.splice(i, 1); c.n--; ev.push({ k: 'svanisce', id }); } if (c.n <= 0) pulisci(s, id); }
  // pressioni al limite: un conto alla rovescia, che si ferma appena una carta se ne va
  for (const p of ['malanno', 'disp', 'fasc']) if (ha(s, p) >= SOGLIA) { if (s.crisi[p] === undefined) { s.crisi[p] = L.crisi; notizia(s, 'crisi_' + p, { imp: 1 }); ev.push({ k: 'crisi', p }); } else if ((s.crisi[p] -= dt) <= 0) { s.fine = 'm_' + p; return ev; } } else delete s.crisi[p];
  if (s.prove >= 3) { if (s.crisi.prove === undefined) { s.crisi.prove = L.crisi + 10; notizia(s, 'crisi_prove', { imp: 1 }); ev.push({ k: 'crisi', p: 'prove' }); } else if ((s.crisi.prove -= dt) <= 0) { s.fine = 'm_arresto'; return ev; } }
  if (s.del.on && s.prove < 3 && (s.del.t -= dt) <= 0) {
    s.del.t = L.del * (s.del.due ? .75 : 1) * (.85 + caso(s) * .3) * (s.passo ? .85 : 1);
    if (ha(s, 'sosp') >= 1) { if (caso(s) < .7) { togli(s, 'sosp', 1); const X = contesto(s); X.prova(1); notizia(s, 'prova' + s.prove, { imp: 1 }); ev.push({ k: 'prova' }); } else ev.push({ k: 'guarda' }); } else if (s.prove && caso(s) < .14) { s.prove--; notizia(s, 'prova_persa'); }
  }
  if (s.riv.on) { s.riv.t += dt; const T = L.riv * SETT * (s.passo ? .85 : 1) * Math.max(.4, 1 - s.sett / 200); if (s.riv.t >= T) { s.riv.t -= T; s.riv.op++; if (s.riv.op >= TAPPE) { s.fine = 'm_rivale'; return ev; } notizia(s, 'opera' + s.riv.op, { imp: s.riv.op > 6 ? 1 : 0 }); ev.push({ k: 'opera' }); } }
  if (s.t >= (s.sett + 1) * SETT) settimana(s, ev);
  return ev;
}
function settimana(s, ev) {
  s.sett++; const X = contesto(s), L = LIV[s.liv]; let costo = 1; if (s.liv === 'difficile' && s.sett % 4 === 0) costo++; if (s.debito && s.sett % 3 === 0) { costo++; s.debito--; }
  const pagato = togli(s, 'denaro', costo); ev.push({ k: 'paga', n: pagato }); if (pagato < costo) { X.mal(1, 'la fame: non c’era denaro per la settimana'); notizia(s, 'fame', { imp: 1 }); }
  if (s.mestiere === 'catasto' && !s.licenza) { s.assenza++; if (s.assenza === 5) notizia(s, 'assenza', { imp: 1 }); if (s.assenza >= 8) { s.licenza = 1; notizia(s, 'licenza', { imp: 1 }); } }
  if (s.sett > 2 && caso(s) < L.disp) { X.disp(1, 'una settimana storta'); ev.push({ k: 'male', id: 'disp' }); }
  if (s.sett === 3 && !s.ap.includes('sognare')) { s.ap.push('sognare'); notizia(s, 'notte', { imp: 1 }); }
  if (!s.riv.vis && s.sett >= 6) { s.riv.vis = 1; if (!s.c.rivale) metti(s, 'rivale', 1); if (!s.riv.on) s.riv.on = 1; X.sblocca('parlare'); notizia(s, 'rivale', { imp: 1 }); }
  if (!s.del.on && (s.sett >= 12 || (s.sospTot || 0) >= 3 && s.sett >= 4)) { s.del = { on: 1, t: L.del }; metti(s, 'delegato', 1); X.sblocca('parlare'); notizia(s, 'delegato', { imp: 1 }); }
  for (const [k, p] of Object.entries(s.g)) { if (p.st === 'via') continue; if (p.fer > 0 && --p.fer === 0) notizia(s, 'guarito', { k }); if (!p.grado || p.nodo) continue; const ogni = ({ ambizioso: 4, fedele: 9, avido: 5 }[GENTE[k].in] || 6) + (p.des ? 3 : 0); p.eta = (p.eta || 0) + 1; if (p.eta % ogni === 0) X.lega(k, -1);
    if (p.lea <= 1 && !p.avv) { p.avv = s.sett; notizia(s, 'freddo', { k, imp: 1 }); } else if (p.lea <= 0 && p.avv && s.sett - p.avv >= 3 && !VERBI.some(v => s.att[v].in.includes(k))) { const alt = GENTE[k].in === 'ambizioso' && caso(s) < .5; X.perde(k, 'tradimento'); if (alt) X.rivale(2); else X.prova(1); notizia(s, 'tradisce', { k, alt, imp: 1 }); } }
  if (s.sett >= s.vic) { s.vic = s.sett + 2 + (caso(s) < .5 ? 1 : 0); const D = s.mazzi.vicende; if (!D.length) D.push(...mescola(s, VICENDE.map(v => v.id))); const i = D.findIndex(id => { const v = VICENDE.find(x => x.id === id); return v && (!v.se || v.se(X)); }); if (i >= 0) { const [id] = D.splice(i, 1), V = VICENDE.find(x => x.id === id); pari(s, 'v:' + id); if (V.sc) notizia(s, 'v:' + id, { sc: 1, imp: 1 }); else { const Y = contesto(s); V.f(Y); notizia(s, 'v:' + id, { x: segui(Y) }); } } }
}
export const vicenda = id => VICENDE.find(v => v.id === id.slice(2));
export function rispondi(s, i) { const p = s.posta[0]; if (!p?.sc) return null; const V = vicenda(p.id), c = V.sc[i], X = contesto(s); if (c[2] && !c[2](X)) return null; const t = c[1](X); s.posta[0] = { id: p.id, esito: t, x: segui(X), imp: 1 }; return t; }
export const leggi = s => s.posta.shift();
const STAG = ['autunno', 'inverno', 'primavera', 'estate']; export const stagione = s => STAG[Math.floor(s.sett / 13) % 4];
export const data = s => { const d = new Date(1907, 9, 7 + s.sett * 7); return `${d.getDate()} ${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][d.getMonth()]} ${d.getFullYear()}`; };
// il pensiero in cima al foglio quando non si è scelto niente: indica una strada, senza dire la ricetta
export function pensiero(s) {
  const H = id => ha(s, id) > 0, m = (id) => tutte(s, id) > 0;
  if (m('lettera')) return 'C’è una lettera listata a lutto, nel cassetto delle cose. Per aprirla come si deve ci vuole un tavolo dove si legge.';
  for (const p of ['malanno', 'disp', 'fasc']) if (ha(s, p) >= 2) return { malanno: 'Due malanni addosso. Ancora uno e non ci si alza. Chi dorme guarisce, e una moneta affretta le cose.', disp: 'La sera pesa. Ancora un poco e diventa pericolosa. Dormire, camminare, parlarne con qualcuno: qualcosa va fatto.', fasc: 'Le cose brillano troppo. Contare numeri, annotare, spazzare: serve qualcosa di piccolo e di noioso.' }[p];
  if (!H('denaro') && s.sett > 0) return 'Non c’è più denaro, e alla fine della settimana la padrona di casa sale le scale.';
  if (s.prove === 2) return 'Il delegato ha due cartelline su tre. Vanno fatte sparire: comprandole, rubandole, o confondendo chi le tiene.';
  if (s.nero === 0) return 'Il libro di Ersilia è sul tavolo. Per capirlo non basta aprirlo: ci vuole la testa.';
  if (s.nero < 3) return 'Le note a matita vanno avanti ancora per molte pagine.';
  if (!s.g || !Object.keys(s.g).length) return 'Qualcuno, in città, deve aver conosciuto Ersilia. Con il cuore si trovano le persone, con la testa i libri.';
  if (!m('latino') && s.nero >= 3) return s.c.eusebio ? 'Il resto delle note è in latino. Don Eusebio lo insegna, un biglietto a lezione.' : 'Il resto delle note è in latino. In città ci sarà pure un prete, o un professore.';
  if (!Object.keys(s.stanze).length) return 'Di notte la scala continua. Chi dorme con il cuore aperto, forse, la trova.';
  if (!s.loggia) return CORR.some(c => s.cor[c] >= 2) ? 'Sai abbastanza da raccontarlo a qualcuno. Con il cuore, e con le parole giuste, in cantina può nascere qualcosa.' : 'Un sapere solo non basta. Due correnti vicine, sul leggio, ne fanno nascere una terza.';
  if (!s.voto) return CORR.some(c => ['sale', 'campana', 'pozzo'].includes(c) && s.cor[c] >= 3) ? 'Che cosa vuoi davvero? Certe domande si fanno di notte, con il cuore e con una corrente profonda.' : 'Il Sale fa restare, la Campana richiama, il Pozzo porta giù. Portane una al terzo grado, e saprai che cosa vuoi.';
  if (!s.passo) return CARTE['voto_' + s.voto].t.split('. ').slice(-1)[0];
  return CARTE['op_' + s.voto]?.t.split('. ').slice(-1)[0] || '';
}
export function lasciti(s) { const L = [], b = Object.keys(s.letti).filter(k => k !== 'nero').sort((x, y) => LIBRI[y][2] - LIBRI[x][2])[0], c = CORR.reduce((m, k) => s.cor[k] > s.cor[m] ? k : m, 'sale'), p = Object.keys(s.g).filter(k => s.g[k].st !== 'via').sort((x, y) => s.g[y].lea - s.g[x].lea)[0]; if (b) L.push(['libro:' + b, 'Un libro', `«${CARTE[b].n}», dentro una cassetta, con un nome sopra che non è ancora il tuo.`]); if (s.cor[c] > 1) L.push(['corrente:' + c, 'Un’abitudine', `${CORRENTI[c].n}: ${CORRENTI[c].senso}. Chi viene dopo lo saprà già, senza averlo imparato.`]); if (p) L.push(['persona:' + p, 'Una conoscenza', `${GENTE[p].n} si ricorda di voi. Anche di chi non è ancora arrivato.`]); if (s.c.latino) L.push(['lingua:latino', 'Il latino', 'Una grammatica fitta di note, e la voglia di aprirla.']); L.push(['denaro:', 'Quattro biglietti', 'Cuciti nella fodera di un cappotto che andrà bene a qualcuno.']); return L.slice(0, 4); }
// tutto ciò che si può scoprire, per il conto nel menu e nel taccuino
export const CATALOGO = [...Object.keys(R).map(k => 'r:' + k), ...CORR.flatMap(c => [1, 2, 3, 4, 5].map(i => `k:${c}${i}`)), ...Object.keys(CONFLUENZE).map(k => 'x:' + k), ...Object.keys(LIBRI).filter(k => k !== 'nero').map(k => 'b:' + k), ...Object.keys(LUOGHI).flatMap(k => ['l:' + k, 'p:' + k]), ...Object.keys(STANZE).map(k => 'z:' + k), ...[...Object.keys(GENTE), 'eusebio', 'vittorina'].map(k => 'g:' + k), ...VICENDE.map(v => 'v:' + v.id), ...Object.keys(FINI).map(k => 'f:' + k)];
