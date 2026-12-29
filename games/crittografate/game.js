import { segue } from '../../js/tavolo.js';
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { scorta } from '../../js/scorta.js';
import { LETTERE, perForma, possibili, passo, ragiona, leggi } from './regole.js';
const ID = 'crittografate', LIV = { facile: ['a', 'Facile'], medio: ['b', 'Medio'], difficile: ['c', 'Difficile'], maestro: ['d', 'Durissimo'] }, VOC = 'aeiou';
let SCH = [], NOTE = null, QUANTE = 0; const file = async f => { const u = new URL(f, import.meta.url); return u.protocol === 'file:' ? (await import('node:fs')).readFileSync(u, 'utf8') : (await fetch(u)).text(); };
function sciogli(t) { const o = []; let p = ''; for (const m of t.matchAll(/([A-Z])([a-z]*)/g)) o.push(p = p.slice(0, m[1].charCodeAt(0) - 65) + m[2]); return o; }
const G = x => x.toUpperCase(), e2 = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' e ' + L.at(-1), o2 = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' o ' + L.at(-1);
// esempio della spiegazione: NONNO, OTTO, NOTA
const ES = { n: 5, c: [...'nonno.t.o..t.t..o.a.'].map(x => x === '.' ? null : x), num: { n: 1, o: 2, t: 3, a: 4 }, passi: [
  [[], [1, 4, 8, 16], 'Ogni numero nasconde una lettera, sempre la stessa. Qui il <b>2</b> compare quattro volte: è quattro volte la stessa lettera. Numeri diversi, lettere diverse.'],
  [['n', 'a'], [0, 2, 3, 18], 'Qualche lettera è già data. L’<b>1</b> è la <b>N</b> e il <b>4</b> è la <b>A</b>: si scrivono in tutte le caselle con quei numeri.'],
  [['n', 'o', 'a'], [1, 4, 8, 16], 'La prima riga è <b>N 2 N N 2</b>. NANNA no, perché la A è il 4. Resta <b>NONNO</b>: il <b>2</b> è la <b>O</b>.'],
  [['n', 'o', 't', 'a'], [6, 11, 13], 'Resta il <b>3</b>. In verticale <b>O 3 3 O</b> può essere OTTO o OSSO; <b>N O 3 A</b> può essere NOTA, NOIA o NOVA. Una sola lettera va bene a tutte e due: la <b>T</b>.'],
] };
const CSS = `<style>
.foglio.cc-el{padding:6px max(8px,calc(50% - 280px)) var(--sotto,0px)}.foglio.cc-el>*{max-width:none}
.foglio.cc-el>.cc-g{flex:1 1 0;min-height:0;margin:0;display:grid;gap:6px;padding-bottom:8px;grid-template:44px auto minmax(40px,1fr) auto/100%;grid-template-areas:"h" "s" "m" "k"}
.cc-h{grid-area:h;display:flex;align-items:center;gap:8px;padding-right:58px}.cc-h b{flex:1;font:800 20px/1.05 Display,sans-serif}.cc-h .tb{min-height:44px;padding:4px 12px;font-size:15px}
.cc-s{grid-area:s;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:1.5px;background:#1b2f31;padding:1.5px;border-radius:4px;width:min(100%,calc(var(--utile,100dvh) - 322px));max-width:520px;justify-self:center;box-shadow:0 3px 12px #0007}
.cc-c{position:relative;aspect-ratio:1;min-width:0;padding:0;border-radius:0;background:#f7efdc;color:#5a4a34;font:600 clamp(14px,calc(42vw/var(--n)),21px)/1 Body,sans-serif;display:grid;place-items:center;touch-action:manipulation}
.cc-c.x{background:#1b2f31}.cc-c.l{color:#15292b;font:800 clamp(19px,calc(62vw/var(--n)),31px)/1 Body,sans-serif;text-transform:uppercase}.cc-c.d{color:#9a4a06}.cc-c.w{background:#ffe9b4}.cc-c.u{background:#ffc845}.cc-c.q{background:#ffc845;box-shadow:inset 0 0 0 3px #c8432e}.cc-c.e{background:#f3b6a6;color:#a3200a}.cc-c.a{background:#a9dcb7}.cc-c.a2{background:#a8d3ea}.cc-c.a.a2{background:linear-gradient(135deg,#a9dcb7 50%,#a8d3ea 50%)}.cc-c.fo{box-shadow:inset 0 0 0 3px #17805a}
.cc-m{grid-area:m;display:flex;align-items:center;justify-content:center;text-align:center;font-size:16px;line-height:1.28;overflow:hidden}
.cc-k{grid-area:k;display:grid;gap:6px;align-self:end}.cc-t{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.cc-t button{min-width:0;height:46px;padding:0;border-radius:8px;background:var(--up);display:flex;align-items:center;justify-content:center;gap:5px;font:800 22px/1 Body,sans-serif;text-transform:uppercase;touch-action:manipulation}.cc-t small{font:700 15px/1 Body,sans-serif;color:var(--yel)}.cc-t .s{background:#0f2b2c;color:#8fa79e}.cc-t .dt{background:#4a3218;color:#f6d9a8}.cc-t .q{outline:3px solid var(--yel);outline-offset:-3px}
.cc-t button:active{background:var(--yel);color:var(--bg)}.cc-z{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.cc-z .tb{min-height:46px;padding:4px 2px;font-size:15px}
.cc-p{grid-row:3/5;grid-column:1;align-self:stretch;min-height:0;display:flex;flex-direction:column;gap:8px;background:#f4e9cf;color:#2a2118;border-radius:8px;padding:12px 14px;box-shadow:0 3px 12px #0007}.cc-p>div:first-child{flex:1;min-height:0;overflow-y:auto}.cc-p p{font-size:17px;line-height:1.36;margin:0 0 7px}.cc-p h3{font:800 20px/1.1 Display,sans-serif;text-transform:none;margin:0 0 6px}.cc-p .tb{min-height:46px;font-size:16px;padding:6px 8px}.cc-p .tb:not(.y){background:#e2d3ae;color:#2a2118}
.cc-w{display:inline-block;background:#fffaf0;border:1px solid #2a211840;border-radius:5px;padding:2px 7px;margin:2px;font-weight:700;text-transform:uppercase}
.cc-r{display:inline-flex;gap:2px;vertical-align:middle;margin:2px 0}.cc-r i{min-width:25px;height:27px;border-radius:3px;background:#fffaf0;border:1px solid #2a211855;font:800 18px/26px Body,sans-serif;text-align:center;text-transform:uppercase}.cc-r i.n{font-weight:600;font-size:15px;color:#6b5a40;background:#e9dcbb}.cc-r i.v{background:#ffc845}
.cc-f{background:#f4e9cf;color:#2a2118;border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:0}.cc-f>div{display:grid;grid-template-columns:26px 1fr;gap:2px 9px;padding:8px 0;border-top:1px solid #2a211830;font-size:16px;line-height:1.35}.cc-f em{font:800 17px/27px Display,sans-serif;font-style:normal;color:#8a6a3a;text-align:right}.cc-f h3{font:800 21px/1.1 Display,sans-serif;text-transform:none;margin-bottom:8px}
@media (max-height:728px) and (orientation:portrait){.cc-t button{height:43px}.cc-z .tb{min-height:43px}.foglio.cc-el>.cc-g{gap:4px;padding-bottom:4px}.cc-s{width:min(100%,calc(var(--utile,100dvh) - 292px))}.cc-m{font-size:15px}.cc-p{padding:9px 12px}.cc-p p{font-size:16px;margin-bottom:5px}}
@media (orientation:landscape) and (max-height:560px){.foglio.cc-el{padding:6px 10px 0}.foglio.cc-el>.cc-g{grid-template:44px minmax(30px,1fr) auto/auto minmax(0,1fr);grid-template-areas:"s h" "s m" "s k";gap:5px 14px;padding-bottom:6px}.cc-s{width:calc(var(--utile,100dvh) - 14px);align-self:start}.cc-c{font-size:clamp(14px,calc(calc(var(--pieno,100dvh)*.42)/var(--n)),20px)}.cc-c.l{font-size:calc(calc(var(--pieno,100dvh)*.62)/var(--n))}.cc-p{grid-row:2/4;grid-column:2;padding:9px 12px}.cc-m{font-size:16px}.cc-t button{height:46px}}
</style>`;
export default class extends Tavolo {
  static async prepara() { if (!SCH.length) { SCH = (await file('schemi.txt')).trim().split('\n').map(r => ({ id: r.split('|', 1)[0], r: r.slice(r.indexOf('|') + 1) })); const L = sciogli(await file('note.txt')); QUANTE = L.length; NOTE = perForma(L); } }
  constructor(api) { super(api); this.el.classList.add('cc-el'); this.pr = null; this.avvia(); }
  nuova() { const s = { pagina: this.api.load('visto') ? 'gioco' : 'guida', pg: 0 }; this.s = s; this.nuovoSchema(); return s; }
  nuovoSchema() { const s = this.s, k = LIV[this.api.opt.livello]?.[0] || 'a', L = SCH.filter(x => x.id[0] === k), v = new Set(scorta.viste(ID)), n = L.filter(x => !v.has(x.id)), x = this.r.pick(n.length ? n : L), q = leggi(x.r); Object.assign(s, { id: x.id, m: {}, cur: -1, dir: 1, st: [], a: null, aiuti: 0, err: [], msg: '', t: 0, finito: 0 }); const i = q.V.filter(z => z.o).sort((a, b) => b.N.filter(y => q.dati.includes(q.sol[y])).length - a.N.filter(y => q.dati.includes(q.sol[y])).length)[0]; s.cur = i.p.find(z => !q.dati.includes(q.c[z])) ?? i.p[0]; }
  get q_() { if (this.cq?.id !== this.s.id) { const x = SCH.find(y => y.id === this.s.id) || SCH[0]; this.cq = { id: this.s.id, ...leggi(x.r) }; const q = this.cq; q.nd = Object.fromEntries(q.dati.map(l => [q.num[l], l])); q.quanti = Object.keys(q.num).length; q.volte = {}; for (const l of q.c) if (l) q.volte[q.num[l]] = (q.volte[q.num[l]] || 0) + 1; } return this.cq; }
  let_(n) { return this.q_.nd[n] || this.s.m[n]; }
  num_(i) { const q = this.q_; return q.num[q.c[i]]; }
  get att() { const q = this.q_, s = this.s; return q.V.find(v => v.o === s.dir && v.p.includes(s.cur)) || q.V.find(v => v.p.includes(s.cur)); }
  // ---- comandi
  a_cella(i) { const s = this.s, q = this.q_; i = +i; if (s.finito) return; if (s.cur === i && q.V.filter(v => v.p.includes(i)).length > 1) s.dir = this.att.o ? 0 : 1; s.cur = i; s.dir = this.att.o; s.msg = ''; }
  a_l(c) {
    const s = this.s, q = this.q_, n = this.num_(s.cur); if (s.finito) return; s.msg = '';
    if (q.nd[n]) { s.msg = `Il ${n} è dato: è la ${G(q.nd[n])}.`; if (c !== q.nd[n]) return; return this.avanza(); } if (q.dati.includes(c)) { s.msg = `La ${G(c)} è già il ${q.num[c]}, ed è una lettera data.`; return; }
    if (s.m[n] === c) return this.avanza(); this.ricorda(); const k = Object.keys(s.m).find(x => s.m[x] === c); if (k) { delete s.m[k]; s.err = s.err.filter(x => x != k); s.msg = `La ${G(c)} era al ${k}: ora è al ${n}.`; }
    s.m[n] = c; s.err = s.err.filter(x => x != n); if (this.api.opt.subito === 'si' && q.sol[n] !== c) { s.err.push(+n); this.suono('no'); s.msg = `Il ${n} non è la ${G(c)}.`; } else { this.play('pluck', 74, 0, .2, .3); this.avanza(); } this.vedi();
  }
  avanza() { const s = this.s, v = this.att, k = v.p.indexOf(s.cur); for (let j = 1; j < v.p.length; j++) { const i = v.p[(k + j) % v.p.length]; if (!this.let_(this.num_(i))) { s.cur = i; return; } } }
  ricorda() { const s = this.s; s.st.push({ ...s.m }); if (s.st.length > 60) s.st.shift(); }
  a_togli() { const s = this.s, n = this.num_(s.cur); if (this.q_.nd[n]) { s.msg = 'Le lettere date restano dove sono.'; return; } if (!s.m[n]) { s.msg = 'In questa casella non c’è ancora una lettera.'; return; } this.ricorda(); delete s.m[n]; s.err = s.err.filter(x => x !== n); s.msg = ''; }
  a_annulla() { const s = this.s, m = s.st.pop(); if (!m) { s.msg = 'Non c’è niente da annullare.'; return; } s.m = m; s.err = s.err.filter(n => m[n] && m[n] !== this.q_.sol[n]); s.msg = ''; }
  a_controlla() { const s = this.s, q = this.q_, M = Object.keys(s.m); if (!M.length) { s.msg = 'Non hai ancora messo lettere.'; return; } s.err = M.filter(n => s.m[n] !== q.sol[n]).map(Number); s.aiuti++; s.msg = s.err.length ? s.err.length === 1 ? `Il ${s.err[0]} non è giusto.` : `Da rivedere: ${e2(s.err)}.` : 'Finora è tutto giusto.'; }
  vedi() { const s = this.s, q = this.q_, n = Object.keys(s.m).length + q.dati.length; if (n < q.quanti) return; if (Object.keys(s.m).every(k => s.m[k] === q.sol[k])) return this.chiudi(1); s.msg = 'Le lettere ci sono tutte, ma qualcosa non torna. «Controlla» ti dice dove.'; }
  chiudi(ok) { const s = this.s, q = this.q_; s.finito = ok ? 1 : 2; s.giuste = Object.keys(s.m).filter(k => s.m[k] === q.sol[k]).length; s.m = Object.fromEntries(Object.keys(q.sol).filter(k => !q.nd[k]).map(k => [k, q.sol[k]])); s.err = []; s.a = null; s.pagina = 'fine'; this.suono(ok ? 'vinci' : 'carta'); scorta.segna(ID, s.id); }
  a_resa() { const s = this.s; if (!s.resa) { s.resa = 1; return; } s.resa = 0; this.chiudi(0); }
  // ---- aiuto: prima dove guardare, poi perché, poi la lettera
  a_aiuto() {
    const s = this.s, q = this.q_, no = Object.keys(s.m).filter(n => s.m[n] !== q.sol[n]); s.msg = ''; s.resa = 0;
    if (no.length) { s.aiuti++; s.a = { t: 'no', n: +no[0], l: s.m[no[0]] }; return; } const sa = { ...q.nd, ...s.m }, p = passo(NOTE, q.S, sa); if (!p) return; s.aiuti++;
    // all'inizio, quando quasi tutto è buio, prima si guardano le vocali
    if (p.costo > 7.5 && !s.voc) { const f = {}; for (const v of q.V) if (v.N.length > 3) { const n = v.N.at(-1); f[n] = (f[n] || 0) + 1; } const L = Object.keys(f).filter(n => !sa[n] && f[n] > 1 && VOC.includes(q.sol[n])).sort((a, b) => f[b] - f[a]).slice(0, 4).map(Number); if (L.length > 1) { s.voc = 1; s.a = { t: 'voc', L, f: L.map(n => f[n]), tot: q.V.filter(v => v.N.length > 3).length }; return; } }
    s.a = { t: 'passo', g: 0, k: p.k, due: p.due ?? null, da: p.da };
  }
  a_ancora() { this.s.a.g++; this.s.aiuti++; }
  a_metti() { const s = this.s, a = s.a, [n, l] = a.da[0]; s.aiuti++; this.ricorda(); s.m[n] = l; s.a = null; const i = this.q_.V[a.k].p.find(i => this.num_(i) === n); s.cur = i; s.msg = `Il ${n} è la ${G(l)}.`; this.suono('si'); this.vedi(); }
  a_via() { const s = this.s; if (s.a?.t === 'no') { this.ricorda(); delete s.m[s.a.n]; s.err = s.err.filter(x => x !== s.a.n); } s.a = null; s.resa = 0; }
  a_chiudi() { const s = this.s, a = s.a; if (a?.k !== undefined) { const v = this.q_.V[a.k]; s.cur = v.p.find(i => !this.let_(this.num_(i))) ?? v.p[0]; s.dir = v.o; } s.a = null; s.resa = 0; }
  riga(N, sa, forte = []) { return `<span class="cc-r">${N.map(n => sa[n] ? `<i>${sa[n]}</i>` : `<i class="n${forte.includes(n) ? ' v' : ''}">${n}</i>`).join('')}</span>`; }
  // il perché di un passo, a parole
  perche(p, sa, tutto) {
    const q = this.q_, N = q.V[p.k].N, L = possibili(NOTE, N, sa), da = p.da.map(x => x[0]), par = L => L.length < 9 ? L.map(w => `<span class="cc-w">${w}</span>`).join(' ') : `${L.slice(0, 6).map(w => `<span class="cc-w">${w}</span>`).join(' ')} e altre ${L.length - 6}`;
    if (p.due === null || p.due === undefined) return L.length === 1 ? tutto ? `Fra le parole comuni ci sta solo ${par(L)}` : 'Fra le parole comuni ce ne sta <b>una sola</b>. Bastano le lettere che hai e i numeri uguali.' : `Ci stanno ${par(L)}. ${da.length === 1 ? `In tutte, il <b>${da[0]}</b> è la stessa lettera` : `In tutte, i numeri <b>${e2(da)}</b> sono le stesse lettere`}${tutto ? ': ' + e2(p.da.map(([n, l]) => `${n} = <b>${G(l)}</b>`)) : ''}.`;
    const M = q.V[p.due].N, L2 = possibili(NOTE, M, sa), n = da[0], A = [...new Set(L.map(w => w[N.indexOf(n)]))].sort(), B = [...new Set(L2.map(w => w[M.indexOf(n)]))].sort(); return `Il <b>${n}</b> sta in tutte e due le parole. Nella prima può essere ${o2(A.map(G))}; nella seconda ${o2(B.map(G))}. ${tutto ? `In comune c’è solo la <b>${G(p.da[0][1])}</b>.` : 'C’è <b>una sola</b> lettera che va bene a tutte e due.'}`;
  }
  p_aiuto() {
    const s = this.s, q = this.q_, a = s.a, sa = { ...q.nd, ...s.m };
    if (s.resa) return `<div class="cc-p"><div><h3>Vuoi vedere la soluzione?</h3><p>Lo schema si chiude, con la spiegazione passo per passo.</p></div><div class="g2">${bt('No, continuo', 'chiudi', '', { c: 'y c' })}${bt('Sì, mostrala', 'resa', '', { c: 'c' })}</div></div>`;
    if (a.t === 'no') return `<div class="cc-p"><div><h3>Prima di andare avanti</h3><p>Una lettera non torna: il <b>${a.n}</b> non è la <b>${G(a.l)}</b>. Guarda le parole dove compare: qualcuna non esiste.</p></div><div class="g2">${bt('Lasciala lì', 'chiudi', '', { c: 'c' })}${bt('Toglila', 'via', '', { c: 'y c' })}</div></div>`;
    if (a.t === 'voc') return `<div class="cc-p"><div><h3>Comincia dalle vocali</h3><p>Le parole italiane finiscono quasi sempre con una vocale. Qui, su ${a.tot} parole lunghe, ${e2(a.L.map((n, i) => `il <b>${n}</b> ne chiude ${a.f[i]}`))}. Sono vocali.</p><p>Le più comuni in fondo sono O, E, A, I. La U in fondo è rara.</p></div>${segue('chiudi')}</div>`;
    const v = q.V[a.k], N = v.N, dop = N.some((n, i) => N.indexOf(n) !== i && !sa[n]), d2 = a.due !== null ? q.V[a.due].N : null, da = a.da.map(x => x[0]);
    const uno = d2 ? `Due parole che si legano nel <b>${da[0]}</b>.` : `${N.length} lettere, ${v.o ? 'in orizzontale' : 'in verticale'}.${dop ? ' I numeri uguali aiutano.' : ''}`;
    return `<div class="cc-p"><div><h3>${['Guarda qui', 'Perché', 'La lettera'][a.g]}</h3><p>${uno}</p><p>${this.riga(N, sa, da)}${d2 ? ' &nbsp; ' + this.riga(d2, sa, da) : ''}</p>${a.g ? `<p>${this.perche(a, sa, a.g > 1)}</p>` : ''}</div><div class="${a.g < 2 ? 'g3' : 'g2'}">${a.g < 2 ? bt('Mi arrendo', 'resa', '', { c: 'c' }) + bt(a.g ? 'Dimmi la lettera' : 'Spiegami perché', 'ancora', '', { c: 'c' }) + bt('Ci provo', 'chiudi', '', { c: 'y c' }) : bt('La metto io', 'chiudi', '', { c: 'c' }) + bt(`Metti la ${G(a.da[0][1])}`, 'metti', '', { c: 'y c' })}</div></div>`;
  }
  a_passo(d) { const s = this.s; s.pg = Math.max(0, s.pg + (+d || 1)); if (s.pg >= ES.passi.length) { this.api.save('visto', 1); s.pagina = 'gioco'; s.pg = 0; } this.suono('carta'); }
  a_regole() { this.s.pagina = 'guida'; this.s.pg = 0; }
  a_esci() { const s = this.s, q = this.q_, tot = q.quanti - q.dati.length, liv = 'abcd'.indexOf(s.id[0]), m = `${s.t / 60 | 0}:${String(s.t % 60 | 0).padStart(2, '0')}`, c = scorta.conto(ID, SCH.length); this.score = s.finito === 1 ? Math.max(50, 300 + liv * 200 - s.aiuti * 25) : s.giuste * 5; this.fine(s.finito === 1 ? s.aiuti < 1 ? 3 : s.aiuti < 6 ? 2 : 1 : 0, [['Tempo', m], ['Aiuti', s.aiuti], ['Lettere trovate', s.finito === 1 ? tot : `${s.giuste} su ${tot}`], ['Schemi mai risolti', `${c.nuove} su ${c.t}`]], s.finito === 1 ? 'Schema completo' : 'Soluzione vista'); }
  tempo(now) { const s = this.s; if (s.pagina === 'gioco' && !s.finito) s.t += Math.min(.2, Math.max(0, now - (this.pr ?? now))); this.pr = now; }
  // ---- pagine
  html() { return CSS + this['p_' + this.s.pagina](); }
  griglia(q, let_, cls, az = 'cella') { return `<div class="cc-s" style="--n:${q.n}">${q.c.map((l, i) => { if (!l) return '<span class="cc-c x"></span>'; const n = q.num[l], x = let_(n); return `<button class="cc-c${x ? ' l' : ''}${cls(i, n)}" data-a="${az}" data-v="${i}" data-no aria-label="${x ? G(x) : 'Numero ' + n}">${x || n}</button>`; }).join('')}</div>`; }
  p_guida() {
    const s = this.s, P = ES.passi[s.pg], ult = s.pg === ES.passi.length - 1;
    return `<div class="cc-g"><div class="cc-h"><b>Come si gioca</b></div>${this.griglia({ ...ES }, n => P[0].find(l => ES.num[l] === n), (i, n) => (P[1].includes(i) ? ' u' : ''), 'niente')}<div class="cc-p"><div><p style="font-size:18px">${P[2]}</p>${ult ? '<p>Tocca una casella e poi la lettera. Tocca di nuovo la casella per passare da orizzontale a verticale.</p>' : ''}</div><div class="g2">${s.pg ? bt('Indietro', 'passo', -1, { c: 'c' }) : bt('Lo so già', 'passo', 9, { c: 'c' })}${bt(ult ? 'Comincia' : 'Avanti', 'passo', 1, { c: 'y c' })}</div></div></div>`;
  }
  a_niente() {}
  p_gioco() {
    const s = this.s, q = this.q_, a = s.a, v = this.att, n0 = this.num_(s.cur), let_ = n => this.let_(n), W = new Set(v.p), H = a?.k !== undefined ? new Set(q.V[a.k].p) : null, H2 = a?.due != null ? new Set(q.V[a.due].p) : null, fa = a?.da?.map(x => x[0]) || a?.L || [];
    const cls = (i, n) => (q.nd[n] ? ' d' : '') + (a ? (H?.has(i) ? ' a' : '') + (H2?.has(i) ? ' a2' : '') + ((H ? H.has(i) || H2?.has(i) : true) && fa.includes(n) ? H ? ' fo' : ' u' : '') + (a.t === 'no' && n === a.n ? ' e' : '') : s.err.includes(n) ? ' e' + (i === s.cur ? ' q' : '') : i === s.cur ? ' q' : n === n0 ? ' u' : W.has(i) ? ' w' : ''), fatte = Object.keys(s.m).length + q.dati.length;
    const msg = s.msg || (let_(n0) ? `Il ${n0} è la ${G(let_(n0))}${q.nd[n0] ? ', lettera data' : ''}.` : `Il <b>${n0}</b> compare ${q.volte[n0] === 1 ? 'una volta sola' : `${q.volte[n0]} volte`}. Quale lettera è?`);
    return `<div class="cc-g"><div class="cc-h"><b>${fatte} letter${fatte > 1 ? "e" : "a"} su ${q.quanti}</b>${bt('Come si gioca', 'regole')}</div>${this.griglia(q, let_, cls)}${a || s.resa ? this.p_aiuto() : `<div class="cc-m"><span>${msg}</span></div><div class="cc-k"><div class="cc-t">${[...LETTERE].map(l => { const k = q.dati.includes(l) ? q.num[l] : Object.keys(s.m).find(x => s.m[x] === l); return `<button data-a="l" data-v="${l}" class="${q.dati.includes(l) ? 'dt' : k ? 's' : ''}${k == n0 ? ' q' : ''}">${l}${k ? `<small>${k}</small>` : ''}</button>`; }).join('')}</div><div class="cc-z">${bt('Aiuto', 'aiuto', '', { c: 'c' })}${bt('Controlla', 'controlla', '', { c: 'c' })}${bt('Togli', 'togli', '', { c: 'c' })}${bt('Annulla', 'annulla', '', { c: 'c' })}</div></div>`}</div>`;
  }
  p_fine() {
    const s = this.s, q = this.q_; this.via_ ??= {}; const P = this.via_[s.id] ??= ragiona(NOTE, q.S, q.nd, q.sol) || [], sa = { ...q.nd }, R = P.map((p, i) => { const r = `<div><em>${i + 1}</em><span>${this.riga(q.V[p.k].N, sa, p.da.map(x => x[0]))}${p.due !== undefined ? ' ' + this.riga(q.V[p.due].N, sa, p.da.map(x => x[0])) : ''}<br>${this.perche(p, sa, true)}</span></div>`; for (const [n, l] of p.da) sa[n] = l; return r; }).join('');
    return `<h2 style="padding-right:58px;min-height:44px">${s.finito === 1 ? 'Schema completo' : 'La soluzione'}</h2>${this.griglia(q, n => q.sol[n], (i, n) => q.nd[n] ? ' d' : '', 'niente')}<div class="cc-f"><h3>Come ci si arriva</h3>${R}</div><div class="fondo giu">${bt('Continua', 'esci', '', { c: 'y c' })}</div>`;
  }
  ferme() {}
  dopo() { this.kf || addEventListener('keydown', this.kf = e => { if (this.over || this.s.pagina !== 'gioco' || this.s.a) return; const k = e.key.toLowerCase(); if (k === 'backspace') this.fai('togli'); else if (k.length === 1 && LETTERE.includes(k)) this.fai('l', k); }); }
  stop() { removeEventListener('keydown', this.kf); super.stop(); }
  mossa() { const s = this.s, q = this.q_; if (s.pagina === 'guida') return ['passo', 1]; if (s.pagina === 'fine') return ['esci']; if (s.resa || s.a) return ['chiudi']; const n = Object.keys(q.sol).find(k => this.let_(k) !== q.sol[k]); if (+n !== this.num_(s.cur)) return ['cella', q.c.findIndex(l => l && q.num[l] === +n)]; return ['l', q.sol[n]]; }
}
