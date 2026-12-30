// Casi di coscienza: piccoli casi che si risolvono cercando nel proprio Catechismo di carta. I casi in casi.js, la geografia del libro in regole.js e indice.js, i disegni in scene.js.
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { store } from '../../js/store.js';
import { segno } from '../../js/figure.js';
import { CASI, TIPI } from './casi.js';
import { vicino, DISTANZA, AIUTI, aiuto, mischia, pagina, MAX } from './regole.js';
import { quadro, pagine, scena, errore, perche } from './scene.js';
const VIA = 'coscienza:fatti', COL = { Persone: '--ora', Concetti: '--sky', Scene: '--pink', 'Il libro stesso': '--mint', 'Storie lunghe': '--yel' };
const CSS = `<style>
.csc-t{display:flex;align-items:center;gap:10px;min-height:46px;padding-right:58px}.csc-t b{flex:1;font:800 21px/1.08 Display,sans-serif}.csc-t small{display:block;font:600 14px/1.25 Body,sans-serif;color:var(--k,var(--dim))}.csc-q0{flex:none;width:44px;height:44px;border-radius:10px;background:var(--up);color:var(--yel);display:grid;place-items:center;padding:0}
.csc-sc,.csc-dis{display:block;width:100%;height:auto;border-radius:14px;flex:none}.csc-sc{height:clamp(96px,calc(var(--utile,640px)*.2),170px);object-fit:cover}
.csc-dis g[data-a]{cursor:pointer}.csc-dis .gia{opacity:.45}.csc-dis .si{filter:drop-shadow(0 0 5px #ffd96a) drop-shadow(0 0 3px #ffd96a)}.csc-dis text{font-family:Body,sans-serif}
.csc-p{margin:0;font-size:17px;line-height:1.42;white-space:pre-line}.csc-d{margin:2px 0 0;font:700 18px/1.3 Body,sans-serif;scroll-margin-top:8px}
.csc-o{display:flex;flex-direction:column;gap:8px}.csc-o.csc-2{display:grid;grid-template-columns:1fr 1fr}.csc-o .csc-riga{display:flex;align-items:center;gap:12px;min-height:44px;padding:5px 13px}.csc-riga b{font:700 21px/1 Georgia,serif;min-width:56px}.csc-riga i{margin:0;font-size:16px}.csc-o .on{scroll-margin-bottom:290px;scroll-margin-top:70px}.csc-o button{min-height:52px;border-radius:12px;background:var(--up);color:var(--ink);font:600 16px/1.28 Body,sans-serif;padding:9px 13px;text-align:left}.csc-o button:disabled{opacity:1}.csc-o .si{background:var(--mint);color:#10231c}.csc-o .no{background:var(--red);color:#fff}.csc-o .spento{opacity:.5!important}.csc-o .on{outline:3px solid var(--yel);outline-offset:-3px}
.csc-o i{font-style:normal;display:block;font:700 14px/1.2 Body,sans-serif;margin-top:3px}
.csc-n{display:flex;align-items:center;gap:10px}.csc-n output{flex:1;min-height:58px;border-radius:12px;background:#f4ecd9;color:#241a14;font:700 34px/58px Georgia,serif;text-align:center;letter-spacing:4px}.csc-n small{font:600 16px/1 Body,sans-serif;letter-spacing:0;color:#7c6c58}
.csc-k{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.csc-k button{min-height:50px;border-radius:10px;background:var(--up);color:var(--ink);font:700 23px/1 Body,sans-serif;padding:0;display:grid;place-items:center}.csc-k .ok{background:var(--yel);color:#1c1608;font-size:16px}.csc-k button:disabled{opacity:.45}
.csc-m{scroll-margin-bottom:96px;margin:0;padding:10px 13px;border-radius:12px;background:var(--up);font-size:16px;line-height:1.38}.csc-m b{color:var(--yel)}.csc-m.si{border-left:5px solid var(--mint)}.csc-m.no{border-left:5px solid var(--red)}
.csc-a{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px;font-size:16px;line-height:1.35}.csc-a li,.csc-num .csc-m{scroll-margin-bottom:206px}.csc-a li{padding:7px 11px;border-radius:10px;background:var(--up)}.csc-a small{display:block;font:700 14px/1.2 Body,sans-serif;color:var(--yel)}
.csc-c{display:flex;flex-wrap:wrap;gap:6px}.csc-c span{padding:5px 10px;border-radius:9px;background:#f4ecd9;color:#241a14;font:700 17px/1.1 Georgia,serif}.csc-c .x{background:var(--up);color:var(--dim);font:600 15px/1.3 Body,sans-serif}
.csc-w{display:flex;flex-wrap:wrap;gap:6px 5px;justify-content:center}.csc-w button{min-height:42px;padding:4px 9px;border-radius:9px;background:#f4ecd9;color:#241a14;font:600 19px/1.1 Georgia,serif}.csc-w button:disabled{opacity:1}.csc-w .no{background:#d9cdb6;color:#8b7c68}.csc-w .si{background:var(--mint)}.csc-w s{color:#a3241a}
.csc-g{font:800 16px/1.2 Display,sans-serif;color:var(--k);margin:6px 0 0}.csc-l{display:grid;grid-template-columns:1fr 1fr;gap:8px}.csc-l button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:92px;border-radius:13px;background:var(--up);color:var(--ink);padding:10px 11px;text-align:left;border-left:4px solid var(--k)}.csc-l b{font:700 16px/1.15 Body,sans-serif}.csc-l small{font:500 14px/1.25 Body,sans-serif;color:var(--dim)}.csc-l em{font:700 14px/1 Body,sans-serif;color:var(--k);margin-top:auto}.csc-l svg{color:var(--k)}
.csc-e{display:flex;flex-direction:column;gap:8px}.csc-e button{display:flex;align-items:center;gap:10px;min-height:56px;border-radius:12px;background:var(--up);color:var(--ink);padding:8px 12px;text-align:left;font:700 17px/1.2 Body,sans-serif}.csc-e button span{flex:1}.csc-e small{display:block;font:500 14px/1.25 Body,sans-serif;color:var(--dim)}.csc-e em{font:700 14px/1.2 Body,sans-serif;color:var(--mint)}
.csc-r{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}.csc-r li{display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:center;background:var(--up);border-radius:12px;padding:8px 10px;font-size:16px;line-height:1.35}.csc-r b{font:700 23px/1 Georgia,serif;color:#f0dcae;text-align:center}.csc-r a{display:inline-block;padding:6px 0;color:var(--sky);font-weight:700}
.csc-due{display:flex;gap:8px}.csc-due>*{flex:1}
.csc-pag{display:flex;flex-direction:column;gap:11px;flex:1}.csc-corpo,.csc-lato{display:flex;flex-direction:column;gap:11px;min-width:0}.csc-lato{flex:1}
</style>`;
const G = new Map(CASI.map(x => [x.id, x])), del = t => CASI.filter(x => x.t === t);
export default class Coscienza extends Tavolo {
  constructor(api) { super(api); this.avvia(); }
  nuova() { return { pagina: 'casa', chiusi: 0, buoni: 0 }; }
  get F_() { return this.f_ ??= store.get(VIA, {}); }
  tieni() { store.set(VIA, this.F_); }
  get c() { return G.get(this.s.id); }
  get P() { return this.F_[this.s.id]; }
  get p() { return this.c.passi[this.P.i]; }
  get R() { return this.P.R[this.P.i] ??= { h: 0 }; }
  html() { const pg = this.s.pagina; return CSS + this['p_' + (pg === 'caso' && !this.c ? 'casa' : pg)](); }
  dopo() { const k = this.s.pagina === 'caso' ? `${this.s.id}:${this.P.i}:${this.R.fatto ? 1 : 0}` : this.s.pagina + (this.s.t || ''); if (this.eraQui === k) { const v = this.vai; delete this.vai; [...this.el.querySelectorAll(v || '.csc-o .on[data-a=riga]')].at(-1)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; } const primo = !this.eraQui || this.s.pagina !== 'caso' || (this.P.i === 0 && !this.R.fatto); this.eraQui = k; const e = (primo ? this.el.querySelector('.csc-t') : this.el.querySelector('.csc-m') || this.el.querySelector('.csc-d')); e?.scrollIntoView({ block: primo ? 'start' : 'nearest', behavior: 'smooth' }); }
  testa(t, sot, k, ind = 'casa') { return `<div class="csc-t" style="--k:var(${k || '--dim'})"><b>${t}<small>${sot}</small></b><button class="csc-q0" data-a="${ind}" data-v="" aria-label="Indietro">${segno('entry-door', 26)}</button></div>`; }
  /* ---------- la prima pagina ---------- */
  p_casa() {
    const F = this.F_, fatti = CASI.filter(x => F[x.id]?.fine).length, ap = CASI.filter(x => F[x.id] && !F[x.id].fine), gr = [...new Set(Object.values(TIPI).map(x => x[3]))];
    return `<div class="csc-pag"><div class="csc-t"><b>Casi di coscienza<small>${fatti ? `${fatti} risolti su ${CASI.length}` : 'Tieni vicino il tuo Catechismo di carta'}</small></b></div>`
      + (fatti || ap.length ? '' : `<p class="csc-p">Ogni caso si risolve cercando nel libro. Quando trovi il paragrafo, scrivi il suo numero. Se ti fermi, un caso resta aperto finché vuoi.</p>`)
      + `<div class="csc-due">${this.s.chiusi ? bt('Basta per ora', 'smetti', '', { c: 'c' }) : ''}${bt(fatti || ap.length ? 'Un caso nuovo' : 'Il primo caso', 'nuovo', '', { c: 'y c', off: fatti + ap.length >= CASI.length })}</div>`
      + (ap.length ? `<div class="csc-g" style="--k:var(--yel)">Aperti</div><div class="csc-e">${ap.map(x => this.riga(x)).join('')}</div>` : '')
      + gr.map(g => `<div class="csc-g" style="--k:var(${COL[g]})">${g}</div><div class="csc-l" style="--k:var(${COL[g]})">${Object.entries(TIPI).filter(([, x]) => x[3] === g).map(([k, x]) => { const L = del(k), n = L.filter(y => F[y.id]?.fine).length; return `<button data-a="tipo" data-v="${k}">${segno(x[2], 26)}<b>${x[0]}</b><small>${x[1]}</small><em>${n} su ${L.length}</em></button>`; }).join('')}</div>`).join('')
      + '</div>';
  }
  riga(x) { const f = this.F_[x.id]; return `<button data-a="apri" data-v="${x.id}">${segno(TIPI[x.t][2], 26)}<span>${x.ti}<small>${f && !f.fine ? `${TIPI[x.t][0]} · passo ${f.i + 1} di ${x.passi.length}` : TIPI[x.t][0]}</small></span><em>${f?.fine ? f.b ? 'da te' : 'fatto' : f ? 'aperto' : ''}</em></button>`; }
  p_tipo() { const [n, d, , g] = TIPI[this.s.t]; return `<div class="csc-pag">${this.testa(n, d, COL[g])}<div class="csc-e">${del(this.s.t).map(x => this.riga(x)).join('')}</div></div>`; }
  a_casa() { this.s.pagina = 'casa'; delete this.s.t; }
  a_tipo(t) { if (!TIPI[t]) return; this.s.t = t; this.s.pagina = 'tipo'; }
  a_indietro() { if (this.s.t) this.s.pagina = 'tipo'; else this.a_casa(); }
  a_nuovo() {
    // si alternano i generi: prima quelli toccati di meno; i casi grandi solo ogni tanto
    const F = this.F_, visti = CASI.filter(x => F[x.id]).length, K = Object.keys(TIPI).filter(t => del(t).some(x => !F[x.id]) && (t !== 'grande' || visti > 11 * (1 + del('grande').filter(x => F[x.id]).length)));
    const T = K.length ? K : Object.keys(TIPI).filter(t => del(t).some(x => !F[x.id])); if (!T.length) return; const n = t => del(t).filter(x => F[x.id]).length / del(t).length;
    const t = !visti ? 'caso' : T.includes('grande') ? 'grande' : T.map(x => [n(x) + this.r() * .05, x]).sort((a, b) => a[0] - b[0])[0][1]; delete this.s.t; this.a_apri(del(t).find(x => !F[x.id]).id);
  }
  a_apri(id) { if (!G.has(id)) return; this.s.id = id; this.F_[id] ??= { i: 0, R: [] }; if (this.F_[id].fine) this.s.pagina = 'chiuso'; else this.s.pagina = 'caso'; this.tieni(); }
  a_smetti() { if (!this.s.chiusi) return; const p = this.s.buoni / this.s.chiusi; this.score = this.s.chiusi * 10 + this.s.buoni * 10; this.fine(p > .7 ? 3 : p > .35 ? 2 : 1, [['Casi chiusi', this.s.chiusi], ['Senza aiuti né errori', this.s.buoni], ['In tutto', `${CASI.filter(x => this.F_[x.id]?.fine).length} su ${CASI.length}`]], 'Casi di coscienza'); }
  /* ---------- un caso ---------- */
  p_caso() {
    const c = this.c, P = this.P, p = this.p, T = TIPI[c.t], prima = c.passi.slice(0, P.i).map((x, i) => x.k === 'N' ? `<span>${P.R[i].tuo || x.ok[0]}</span>` : '').join('');
    return `<div class="csc-pag csc-gioca">${this.testa(c.ti, `${T[0]}${c.passi.length > 1 ? ` · ${P.i + 1} di ${c.passi.length}` : ''}`, COL[T[3]], 'indietro')}<div class="csc-corpo">${p.k === 'D' ? '' : this.figura(c)}<p class="csc-p">${esc(c.te)}</p>${prima ? `<div class="csc-c">${prima}</div>` : ''}</div><div class="csc-lato${p.k === 'N' && !this.R.fatto ? ' csc-num' : ''}">${this['v_' + p.k](p, this.R)}</div></div>`;
  }
  figura(c, tutto) { const p = c.passi[0], R = this.P.R[0] || {}; return c.t === 'filo' ? pagine(p.num.map((n, i) => tutto || R.fatto || i < (R.n || 2) ? n : '?'), tutto || R.fatto ? p.op[0] : '') : c.t === 'ponte' ? pagine([c.a, tutto || R.fatto ? R.tuo || p.ok[0] : '?'], c.v) : quadro(c.sc); }
  dom(p) { return `<p class="csc-d">${esc(p.q)}</p>`; }
  esito(p, R, t) { return `<p class="csc-m ${R.male ? 'no' : 'si'}">${t}</p><div class="giu fondo">${bt(this.P.i + 1 < this.c.passi.length ? 'Avanti' : 'Chiudi il caso', 'avanti', '', { c: 'y c' })}</div>`; }
  fatto(male) { const R = this.R; R.fatto = 1; if (male) R.male = 1; this.suono(male ? 'no' : 'si'); this.tieni(); }
  a_avanti() {
    const P = this.P; if (this.s.pagina !== 'caso' || !this.R.fatto) return; P.i++;
    if (P.i >= this.c.passi.length) { P.i = this.c.passi.length - 1; P.fine = 1; P.b = P.R.every(r => !r.male && !r.h) ? 1 : 0; this.s.chiusi++; this.s.buoni += P.b; this.s.pagina = 'chiuso'; this.suono('vinci'); } this.tieni();
  }
  // il numero
  v_N(p, R) {
    const bet = this.P.i && this.c.passi[this.P.i - 1].bet ? this.c.passi[this.P.i - 1] : null, d = R.d || '';
    if (R.fatto) { const n = R.tuo || p.ok[0], alt = p.ok.filter(x => x !== n); let t = R.mio ? `Tu dici il <b>${R.mio}</b>. Il gioco aveva in mente il <b>${p.ok[0]}</b>. ` : `<b>${n}</b>. `; t += esc(p.ch) + (alt.length && !R.mio ? ` Ne parla${alt.length > 1 ? 'no' : ''} anche ${alt.join(', ')}.` : ''); if (bet) { const v = this.P.R[this.P.i - 1].v; t += `<br><br>${v === 0 ? 'La scommessa era giusta.' : `Avevi scommesso: «${esc(bet.op[v])}». Invece: «${esc(bet.op[0])}».`} ${esc(bet.ch)}`; } return this.dom(p) + this.esito(p, R, t); }
    const tr = R.L || [], u = tr.at(-1);
    return this.dom(p) + `<div class="csc-n"><output aria-live="polite">${d || '<small>il numero</small>'}</output></div>`
      + (u ? `<p class="csc-m no"><b>${u}</b>: ${u > MAX ? `il libro finisce al ${MAX}.` : DISTANZA[vicino(u, p.ok, p.vic)]}${tr.length > 1 ? `<br>Già provati: ${tr.slice(0, -1).join(', ')}.` : ''}</p>` : '')
      + (R.h ? `<ul class="csc-a">${Array.from({ length: R.h }, (_, i) => `<li><small>${AIUTI[i]}</small>${esc(aiuto(p, i))}</li>`).join('')}</ul>` : '')
      + `<div class="giu fondo"><div class="csc-due">${R.h < AIUTI.length ? bt(`Un aiuto: ${AIUTI[R.h].toLowerCase()}`, 'aiuto', '', { c: 'c' }) : ''}${u ? bt(`Per me è il ${u}`, 'mio', '', { c: 'c' }) : ''}</div><div class="csc-k" style="margin-top:8px">${[1, 2, 3, 4, 5].map(n => this.tasto(n, d)).join('')}<button data-a="togli" data-v="" aria-label="Cancella"${d ? '' : ' disabled'}>←</button>${[6, 7, 8, 9, 0].map(n => this.tasto(n, d)).join('')}<button class="ok" data-a="prova" data-v=""${d ? '' : ' disabled'}>Prova</button></div></div>`;
  }
  tasto(n, d) { return `<button data-a="cifra" data-v="${n}"${d.length >= 4 || (!d && !n) ? ' disabled' : ''}>${n}</button>`; }
  sta(k) { return this.s.pagina === 'caso' && this.p.k === k && !this.R.fatto; }
  a_cifra(n) { if (!this.sta('N')) return; const R = this.R, d = R.d || ''; if (d.length < 4 && (d || +n)) R.d = d + n; }
  a_togli() { if (this.sta('N')) this.R.d = (this.R.d || '').slice(0, -1); }
  a_prova() {
    if (!this.sta('N')) return; const R = this.R, n = +R.d, p = this.p; if (!n) return; R.d = '';
    if (p.ok.includes(n)) { R.tuo = n; this.suono('si'); R.fatto = 1; } else { (R.L ??= []).push(n); R.L = [...new Set(R.L.filter(x => x !== n)), n]; this.vai = '.csc-m'; this.suono('no'); } this.tieni();
  }
  a_aiuto() { if (!this.sta('N') || this.R.h >= AIUTI.length) return; this.R.h++; this.vai = '.csc-a li'; this.tieni(); }
  a_mio() { if (!this.sta('N') || !this.R.L?.length) return; this.R.mio = this.R.L.at(-1); this.fatto(); }
  // una scelta
  v_S(p, R) { const O = mischia(p.op, this.c.id + p.q), f = R.fatto; return this.dom(p) + `<div class="csc-o">${O.map(i => `<button data-a="scegli" data-v="${i}"${f ? ' disabled' : ''} class="${f ? i === 0 ? 'si' : i === R.v ? 'no' : 'spento' : ''}">${esc(p.op[i])}</button>`).join('')}</div>` + (f ? this.esito(p, R, esc(p.ch)) : ''); }
  a_scegli(i) { if (!this.sta('S')) return; i = +i; if (!this.p.op[i]) return; this.R.v = i; if (this.p.bet) { this.R.fatto = 1; this.suono('carta'); this.a_avanti(); return; } this.fatto(i !== 0); }
  // chi c'entra
  v_P(p, R) { const V = R.V || [], f = R.fatto; return this.dom(p) + (f ? '' : '<p class="csc-p" style="color:var(--dim);font-size:15px">Puoi toccarne più di uno.</p>') + `<div class="csc-o">${p.chi.map(([t, s], i) => { const on = V.includes(i); return `<button data-a="segna" data-v="${i}"${f ? ' disabled' : ''} class="${f ? on === !!s ? 'si' : 'no' : on ? 'on' : ''}">${esc(t)}${f ? `<i>${s ? 'C’entra' : 'Non c’entra'}</i>` : ''}</button>`; }).join('')}</div>` + (f ? this.esito(p, R, esc(p.ch)) : `<div class="giu fondo">${bt('Decido così', 'decidi', '', { c: 'y c', off: !V.length })}</div>`); }
  a_segna(i) { if (!this.sta('P')) return; i = +i; const V = this.R.V ??= []; this.R.V = V.includes(i) ? V.filter(x => x !== i) : [...V, i]; }
  a_decidi() { if (!this.sta('P') || !this.R.V?.length) return; this.fatto(this.p.chi.some(([, s], i) => !!s !== this.R.V.includes(i))); }
  // dividere e abbinare: si tocca la riga, poi il nome
  gruppi(voci, nomi, R, unico) {
    const V = R.V ??= {}, f = R.fatto, su = f ? -1 : R.su ?? voci.findIndex((_, i) => V[i] === undefined), pieno = voci.every((_, i) => V[i] !== undefined), presi = Object.values(V);
    return `<div class="csc-o">${voci.map(([t, g], i) => `<button data-a="riga" data-v="${i}"${f ? ' disabled' : ''} class="${unico ? 'csc-riga ' : ''}${f ? V[i] === g ? 'si' : 'no' : i === su ? 'on' : ''}">${unico ? `<b>${t}</b>` : esc(String(t))}<i>${V[i] === undefined ? '…' : esc(nomi[V[i]])}${f && V[i] !== g ? ` → ${esc(nomi[g])}` : ''}</i></button>`).join('')}</div>`
      + (f ? '' : `<div class="giu fondo"><div class="csc-o csc-2">${(unico ? mischia(nomi, this.c.id) : nomi.map((_, i) => i)).map(k => `<button data-a="metti" data-v="${k}"${su < 0 ? ' disabled' : ''} class="${unico && presi.includes(k) ? 'spento' : ''}">${esc(nomi[k])}</button>`).join('')}</div><div style="margin-top:8px">${bt('Decido così', 'gruppo', '', { c: 'y c', off: !pieno, s: 'width:100%' })}</div></div>`);
  }
  dati(p) { return p.k === 'M' ? [p.voci, p.gr] : [p.coppie.map(([n], i) => [n, i]), [...p.coppie.map(x => x[1]), p.extra]]; }
  v_M(p, R) { return this.dom(p) + this.gruppi(...this.dati(p), R) + (R.fatto ? this.esito(p, R, esc(p.ch)) : ''); }
  v_A(p, R) { return this.dom(p) + this.gruppi(...this.dati(p), R, 1) + (R.fatto ? this.esito(p, R, esc(p.ch)) : ''); }
  a_riga(i) { if (this.sta('M') || this.sta('A')) this.R.su = +i; }
  a_metti(k) { if (!this.sta('M') && !this.sta('A')) return; const R = this.R, [voci] = this.dati(this.p), V = R.V ??= {}, i = R.su ?? voci.findIndex((_, j) => V[j] === undefined); if (i < 0) return; k = +k; if (this.p.k === 'A') for (const j in V) if (V[j] === k) delete V[j]; V[i] = k; delete R.su; this.suono('carta'); this.tieni(); }
  a_gruppo() { if (!this.sta('M') && !this.sta('A')) return; const [voci] = this.dati(this.p), V = this.R.V || {}; if (voci.some((_, i) => V[i] === undefined)) return; this.fatto(voci.some(([, g], i) => V[i] !== g)); }
  // la parola sbagliata
  v_W(p, R) { const L = p.frase.split(' '), V = R.V || [], f = R.fatto; return this.dom(p) + `<div class="csc-w">${L.map((w, i) => { const g = w[0] === '*', t = esc(g ? w.slice(1) : w); return `<button data-a="parola" data-v="${i}"${f || V.includes(i) ? ' disabled' : ''} class="${f && g ? 'si' : V.includes(i) ? 'no' : ''}">${f && g ? `<s>${t}</s>` : t}</button>`; }).join('')}</div>` + (f ? this.esito(p, R, `Ci va «<b>${esc(p.giusta)}</b>». ${esc(p.ch)}`) : V.length ? '<p class="csc-m no">No, quella va bene. Riprova.</p>' : ''); }
  a_parola(i) { if (!this.sta('W')) return; const R = this.R, w = this.p.frase.split(' ')[+i]; if (!w) return; if (w[0] === '*') { this.fatto(R.V?.length); return; } if (!R.V?.includes(+i)) (R.V ??= []).push(+i); this.vai = '.csc-m'; this.suono('no'); this.tieni(); }
  // quattro numeri e un filo
  v_F(p, R) { const n = R.n || 2, V = R.V || [], f = R.fatto; return this.dom(p) + (f ? '' : bt('Scopri un altro numero', 'altro', '', { c: 'c', off: n >= p.num.length })) + `<div class="csc-o csc-2">${mischia(p.op, this.c.id).map(i => `<button data-a="filo" data-v="${i}"${f || V.includes(i) ? ' disabled' : ''} class="${f && !i ? 'si' : V.includes(i) ? 'no' : f ? 'spento' : ''}">${esc(p.op[i])}</button>`).join('')}</div>` + (f ? this.esito(p, R, `${p.num.join(', ')}: ${esc(p.ch)}`) : V.length ? '<p class="csc-m no">Non sta in tutti e quattro. Guarda ancora.</p>' : ''); }
  a_altro() { if (this.sta('F')) { this.R.n = Math.min(4, (this.R.n || 2) + 1); this.tieni(); } }
  a_filo(i) { if (!this.sta('F')) return; const R = this.R; i = +i; if (!this.p.op[i] || R.V?.includes(i)) return; if (!i) { this.fatto(R.V?.length); return; } (R.V ??= []).push(i); R.n = Math.min(4, (R.n || 2) + 1); this.vai = '.csc-m'; this.suono('no'); this.tieni(); }
  // la scena
  v_D(p, R) { const V = R.V || [], f = R.fatto; return this.dom(p) + scena(p.sc, { fermo: f, giusto: f ? errore(p.sc) : -1, visti: V }) + (f ? this.esito(p, R, esc(p.ch)) : V.length ? `<p class="csc-m no">${esc(perche(p.sc, V.at(-1)))}</p>` : ''); }
  a_tocca(i) { if (!this.sta('D')) return; const R = this.R; i = +i; if (i === errore(this.p.sc)) { this.fatto(R.V?.length); return; } R.V = [...(R.V || []).filter(x => x !== i), i]; this.vai = '.csc-m'; this.suono('no'); this.tieni(); }
  /* ---------- il caso chiuso ---------- */
  p_chiuso() {
    const c = this.c, P = this.P, N = c.passi.map((p, i) => [p, P.R[i]]).filter(x => x[0].k === 'N'), resta = CASI.some(x => !this.F_[x.id]);
    return `<div class="csc-pag">${this.testa(c.ti, P.b ? 'Risolto senza aiuti e senza errori' : 'Caso chiuso', COL[TIPI[c.t][3]], 'indietro')}${this.figura(c, 1)}${N.length ? `<ul class="csc-r">${N.map(([p, r]) => { const n = r?.tuo || p.ok[0]; return `<li><b>${n}</b><span>${esc(p.ch)}<br><a href="${pagina(n)}" target="_blank" rel="noopener">Il testo tedesco in rete</a></span></li>`; }).join('')}</ul>` : `<p class="csc-p">${esc(c.passi.at(-1).ch)}</p>`}<div class="giu fondo csc-due">${bt('Rifai', 'rifai', '', { c: 'c' })}${resta ? bt('Un altro caso', 'nuovo', '', { c: 'y c' }) : bt('Tutti i casi', 'casa', '', { c: 'y c' })}</div></div>`;
  }
  a_rifai() { if (this.s.pagina !== 'chiuso') return; this.F_[this.s.id] = { i: 0, R: [] }; this.s.pagina = 'caso'; this.tieni(); }
  /* ---------- chi prova da solo ---------- */
  mossa() {
    const s = this.s; if (s.pagina === 'casa') return s.chiusi > 2 ? ['smetti', ''] : ['nuovo', '']; if (s.pagina === 'tipo') return ['casa', '']; if (s.pagina === 'chiuso') return s.chiusi > 2 ? ['indietro', ''] : ['nuovo', '']; if (s.pagina !== 'caso') return null;
    const p = this.p, R = this.R; if (R.fatto) return ['avanti', '']; const V = R.V || {};
    if (p.k === 'N') { const t = String(p.ok[0]), d = R.d || ''; return d === t ? ['prova', ''] : t.startsWith(d) ? ['cifra', t[d.length]] : ['togli', '']; }
    if (p.k === 'S') return ['scegli', '0']; if (p.k === 'W') return ['parola', String(p.frase.split(' ').findIndex(w => w[0] === '*'))]; if (p.k === 'F') return ['filo', '0']; if (p.k === 'D') return ['tocca', String(errore(p.sc))];
    if (p.k === 'P') { const i = p.chi.findIndex(([, x], j) => x && !(R.V || []).includes(j)); return i < 0 ? ['decidi', ''] : ['segna', String(i)]; }
    const [voci] = this.dati(p), i = voci.findIndex((_, j) => V[j] === undefined); return i < 0 ? ['gruppo', ''] : ['metti', String(voci[R.su ?? i][1])];
  }
}
