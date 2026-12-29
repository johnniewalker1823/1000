import { segue } from '../../js/tavolo.js';
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { carica, scheda, SACCO, OPZ } from '../../js/parole.js';
let D; const VICINI = {};
const vic = (n, i) => VICINI[n + '/' + i] ??= [...Array(n * n).keys()].filter(j => j !== i && Math.abs(j % n - i % n) < 2 && Math.abs((j / n | 0) - (i / n | 0)) < 2);
const BON = { dl: ['×2 L', 'var(--sky)'], tl: ['×3 L', 'var(--mint)'], dp: ['×2 P', 'var(--yel)'], tp: ['×3 P', 'var(--red)'] };
export default class extends Tavolo {
  static async prepara(o) { const { l, h } = OPZ(o); D = await carica(l, h); }
  constructor(api) {
    super(api); this.zh = D.l === 'zh'; this.n = +api.opt.griglia || 4; this.sec = +(api.opt.tempo ?? 120); this.gare = api.opt.modo !== 'libero'; this.sel = []; this.ult = null; this.prima = null;
    this.el.addEventListener('pointerdown', e => { const c = this.casella(e); if (c < 0 || this.s.pagina !== 'gioco') return; e.preventDefault(); this.trac = e.pointerId; this.sel = [c]; this.segna(); });
    this.el.addEventListener('pointermove', e => { if (e.pointerId !== this.trac) return; const c = this.casella(e, .4); if (c < 0) return; const k = this.sel.indexOf(c); if (k === this.sel.length - 2 && k >= 0) this.sel.pop(); else if (k < 0 && vic(this.n, this.sel.at(-1)).includes(c)) this.sel.push(c); else return; this.api.buzz(5); this.segna(); });
    for (const ev of ['pointerup', 'pointercancel']) this.el.addEventListener(ev, e => { if (e.pointerId !== this.trac) return; this.trac = null; if (ev === 'pointerup') this.prova(); this.sel = []; this.segna(); });
    this.avvia(); this.score = this.s.io;
  }
  nuova() { const s = { giro: 0, io: 0, lui: 0, storia: [] }; this.tavola(s); return s; }
  valore(c) { return this.zh ? 2 : (SACCO[D.l].l[c] || [1, 4])[1]; }
  tavola(s) {
    const n = this.n, r = this.r; let best;
    if (this.zh) { for (let k = 0; k < 6; k++) { const c = this.cinese(n), p = this.risolvi(c, n); if (!best || p.size > best.p.size) best = { c, p }; } }
    else {
      const lungo = D.lex.slice(0, 6000).filter(x => x.w.length >= 6 && x.w.length <= (n > 4 ? 10 : 8)), borsa = Object.entries(SACCO[D.l].l).flatMap(([c, [q]]) => Array(q).fill(c));
      for (let k = 0; k < 26; k++) {
        const w = r.pick(lungo).w, c = Array(n * n).fill(''); let via = [r.int(0, n * n - 1)], g = 0; while (via.length < w.length && g++ < 300) { const L = vic(n, via.at(-1)).filter(i => !via.includes(i)); if (!L.length) { via = [r.int(0, n * n - 1)]; continue; } via.push(r.pick(L)); } if (via.length < w.length) continue;
        via.forEach((i, j) => c[i] = w[j]); for (let i = 0; i < c.length; i++) if (!c[i]) { let x; do x = r.pick(borsa); while (c.filter(y => y === x).length > 2); c[i] = x; }
        const p = this.risolvi(c, n), v = p.size + 8 * [...p.keys()].filter(w => w.length > 5).length; if (!best || v > best.v) best = { c, p, v }; if (k > 9 && best.p.size > (D.l === 'de' ? 110 : 150)) break;
      }
    }
    s.n = n; s.c = best.c; s.bon = {}; if (this.gare) { const L = r.shuffle([...Array(n * n).keys()]), q = [['dl', 1 + s.giro], ['tl', s.giro], ['dp', 1 + (s.giro > 0)], ['tp', s.giro > 1 ? 1 : 0]]; for (const [b, k] of q) for (let i = 0; i < k; i++) s.bon[L.pop()] = b; }
    s.mie = []; s.sue = []; s.t = 0; s.pagina = 'gioco'; s.msg = ''; this.sol = best.p; this.punti(s); if (this.gare) this.piano(s);
  }
  // cinese: si riempie la griglia incastrando parole una sull'altra
  cinese(n) {
    const r = this.r, c = Array(n * n).fill(''), L = D.lex.filter(x => x.w.length > 1 && x.w.length < 5), per = {}; for (const x of L) for (const y of x.w) (per[y] ??= []).push(x.w);
    const metti = w => { for (const da of r.shuffle([...c.keys()])) { const via = []; const va = (i, k) => { if (c[i] && c[i] !== w[k] || via.includes(i)) return false; via.push(i); if (k === w.length - 1) return true; for (const j of r.shuffle(vic(n, i))) if (va(j, k + 1)) return true; via.pop(); return false; }; if ((!c.some(Boolean) || c[da] === w[0] || !c[da]) && va(da, 0)) { via.forEach((i, k) => c[i] = w[k]); return true; } } return false; };
    metti(r.pick(L).w); let g = 0; while (c.includes('') && g++ < 400) { const vuote = c.filter(x => !x).length, base = r.pick(c.filter(Boolean)), w = r.pick(per[base]); if ([...w].filter(y => !c.includes(y)).length <= vuote && ![...w].some(y => c.filter(z => z === y).length > 1)) metti(w); }
    for (let i = 0; i < c.length; i++) if (!c[i]) c[i] = r.pick(r.pick(L).w); return c;
  }
  risolvi(c, n) {
    const p = new Map(), min = this.zh ? 2 : D.l === 'de' || D.l === 'en' || D.l === 'ru' ? 3 : 2, max = this.zh ? 4 : 12, usati = [];
    const va = (i, w) => { w += c[i]; if (!D.inizio(w)) return; usati.push(i); if (w.length >= min && D.ha(w) && !p.has(w)) p.set(w, [...usati]); if (w.length < max) for (const j of vic(n, i)) if (!usati.includes(j)) va(j, w); usati.pop(); };
    for (let i = 0; i < n * n; i++) va(i, ''); return p;
  }
  vale(via, s = this.s) { let v = 0, m = 1; for (const i of via) { const b = s.bon[i]; v += this.valore(s.c[i]) * (b === 'dl' ? 2 : b === 'tl' ? 3 : 1); if (b === 'dp') m *= 2; if (b === 'tp') m *= 3; } return v * m + (this.zh ? (via.length - 2) * 6 : Math.max(0, via.length - 4) * 5); }
  punti(s) { this.sol ??= this.risolvi(s.c, s.n); }
  // l'avversario conosce una parte delle parole e le trova una alla volta
  piano(s) { const r = this.r, q = [.13, .24, .4][this.lv] * (this.sec ? this.sec / 120 : 1), noti = [1500, 4500, 1e9][this.lv], L = [...this.sol.keys()].filter(w => (D.per.get(w)?.i ?? 9999) < noti || this.lv && w.length < 6 && r() < .15 * this.lv), k = Math.min(L.length, Math.round(this.sol.size * q * (.85 + r() * .3)), [22, 38, 60][this.lv]); s.piano = r.shuffle(L).sort((a, b) => a.length - b.length + r() * 5 - 2.5).slice(0, k).map(w => [w, Math.round(4 + r() * ((this.sec || 120) - 6))]).sort((a, b) => a[1] - b[1]); }
  casella(e, raggio = .5) { const b = this.el.querySelector('#gri'); if (!b) return -1; const q = b.getBoundingClientRect(), k = q.width / this.n, x = (e.clientX - q.left) / k, y = (e.clientY - q.top) / k; if (x < 0 || y < 0 || x >= this.n || y >= this.n) return -1; if (raggio < .5 && Math.hypot(x % 1 - .5, y % 1 - .5) > raggio) return -1; return (y | 0) * this.n + (x | 0); }
  segna() {
    const s = this.s, w = this.sel.map(i => s.c[i]).join(''), e = this.el.querySelector('#par'); if (!e) return; if (this.sel.length) { e.textContent = w.toUpperCase(); e.style.color = 'var(--ink)'; }
    this.el.querySelectorAll('.lt').forEach((b, i) => { const on = this.sel.includes(i); b.style.background = on ? 'var(--ink)' : ''; b.style.color = on ? 'var(--bg)' : ''; }); const n = this.n, l = this.el.querySelector('#via'); l.setAttribute('points', this.sel.map(i => `${(i % n + .5) * 100},${((i / n | 0) + .5) * 100}`).join(' '));
  }
  prova() { if (this.sel.length < 2) return; this.parola(this.sel.map(i => this.s.c[i]).join(''), this.sel); }
  parola(w, via) {
    const s = this.s, e = this.el.querySelector('#par'), dire = (t, c) => { if (e) { e.textContent = t; e.style.color = `var(--${c})`; } };
    if (s.mie.some(x => x[0] === w)) { dire(w.toUpperCase() + ' già presa', 'yel'); return; } if (!this.sol.has(w)) { dire(w.toUpperCase() + ' non c’è', 'red'); this.api.buzz(35); this.suono('no'); return; }
    const p = this.vale(via); s.mie.push([w, p]); s.io += p; this.score = s.io; dire(`${w.toUpperCase()} +${p}`, 'mint'); this.play('pluck', 70 + Math.min(12, w.length * 2), 0, .2, .55); this.conta(); this.salva();
  }
  conta() { const s = this.s, a = this.el.querySelector('#io'), b = this.el.querySelector('#lui'), n = this.el.querySelector('#num'); if (a) a.textContent = s.io; if (b) b.textContent = s.lui; if (n) n.textContent = `${s.mie.length} ${s.mie.length === 1 ? 'parola' : 'parole'}${this.gare ? '' : ` su ${this.sol.size}`}`; const u = this.el.querySelector('#ultime'); if (u) u.textContent = s.mie.slice(-14).reverse().map(x => x[0]).join('  '); }
  tempo(now) {
    const s = this.s, d = Math.min(.2, Math.max(0, now - (this.prima ?? now))); this.prima = now; if (s.pagina !== 'gioco') return; this.sol ??= this.risolvi(s.c, s.n); s.t += d;
    if (this.gare) while (s.sue.length < s.piano.length && s.piano[s.sue.length][1] <= s.t) { const w = s.piano[s.sue.length][0], p = this.vale(this.sol.get(w)); s.sue.push([w, p]); s.lui += p; this.conta(); }
    if (this.sec) { const l = Math.max(0, this.sec - s.t), e = this.el.querySelector('#ora'); if (e) { const t = `${l / 60 | 0}:${String(l % 60 | 0).padStart(2, '0')}`; if (e.textContent !== t) { e.textContent = t; e.style.color = l < 15 ? 'var(--red)' : ''; if (l < 10) this.play('rim', 0, 0, .1, .4); } } if (!l) this.a_chiudi(); }
  }
  a_chiudi() { const s = this.s; if (s.pagina !== 'gioco') return; if (this.gare) while (s.sue.length < s.piano.length) { const w = s.piano[s.sue.length][0], p = this.vale(this.sol.get(w)); s.sue.push([w, p]); s.lui += p; } s.storia.push([s.mie.reduce((a, x) => a + x[1], 0), s.sue.reduce((a, x) => a + x[1], 0)]); s.pagina = 'esito'; this.ult = null; this.suono('oro'); this.salva(); this.disegna(); }
  a_leggi(w) { this.ult = w; const v = this.sol.get(w); this.mostra = v; }
  a_avanti() { const s = this.s; if (this.gare && s.giro < 2) { s.giro++; this.tavola(s); this.prima = null; return; } const vinto = s.io > s.lui, q = s.mie.length / Math.max(1, this.sol.size); this.fine(this.gare ? vinto ? 3 : s.io > s.lui * .75 ? 2 : s.io > s.lui * .45 ? 1 : 0 : q > .4 ? 3 : q > .2 ? 2 : q > .08 ? 1 : 0, this.gare ? [['Tu', s.io], ['Avversario', s.lui], ...s.storia.map((x, i) => [`Giro ${i + 1}`, `${x[0]} a ${x[1]}`])] : [['Parole', `${s.mie.length} su ${this.sol.size}`], ['Più lunga', s.mie.map(x => x[0]).sort((a, b) => b.length - a.length)[0] || 'nessuna']], this.gare ? vinto ? 'Hai vinto' : s.io === s.lui ? 'Pari' : 'Ha vinto l’avversario' : 'Finito'); }
  griglia(segn) { const s = this.s, n = s.n, z = this.zh ? 'lang="zh-Hans"' : ''; return `<div id="gri" style="position:relative;display:grid;grid-template-columns:repeat(${n},1fr);touch-action:none;user-select:none;aspect-ratio:1;max-width:min(560px,calc(var(--pieno,100dvh)*.6))">${s.c.map((c, i) => `<div style="padding:4%;display:grid"><div class="lt" ${z} style="position:relative;border-radius:14px;background:${segn?.includes(i) ? 'var(--ink);color:var(--bg)' : 'var(--up)'};display:grid;place-items:center;font:800 ${this.zh ? 40 : 44}px/1 ${this.zh ? 'sans-serif' : 'Body,sans-serif'};box-shadow:inset 0 0 0 ${s.bon[i] ? 3 : 0}px ${s.bon[i] ? BON[s.bon[i]][1] : 'transparent'}">${c.toUpperCase()}${this.zh ? '' : `<small style="position:absolute;right:8px;bottom:6px;font:700 13px/1 Body,sans-serif;opacity:.7">${this.valore(c)}</small>`}${s.bon[i] ? `<small style="position:absolute;left:7px;top:6px;font:800 12px/1 Body,sans-serif;color:${BON[s.bon[i]][1]}">${BON[s.bon[i]][0]}</small>` : ''}</div></div>`).join('')}<svg viewBox="0 0 ${n * 100} ${n * 100}" style="position:absolute;inset:0;pointer-events:none"><polyline id="via" points="" fill="none" stroke="var(--yel)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/></svg></div>`; }
  dopo() { if (this.s.pagina === 'gioco') this.conta(); }
  html() {
    const s = this.s; this.sol ??= this.risolvi(s.c, s.n);
    if (s.pagina === 'gioco') return `<div style="display:flex;gap:12px;align-items:baseline;padding-right:56px;height:36px;white-space:nowrap;overflow:hidden"><b style="font-size:26px;min-width:52px"><span id="io">${s.io}</span></b>${this.gare ? `<span class="dim" style="min-width:92px">contro <b id="lui" style="font-size:20px">${s.lui}</b></span><span class="dim">giro ${s.giro + 1}/3</span>` : ''}${this.sec ? '<b id="ora" style="margin-left:auto;font-size:26px;min-width:58px;text-align:right"></b>' : ''}</div><div id="par" ${this.zh ? 'lang="zh-Hans"' : ''} style="height:38px;font:800 clamp(18px,6.6vw,28px)/38px Body,sans-serif;text-align:center;white-space:nowrap;overflow:hidden"></div>${this.griglia()}<div class="dim" id="num" style="text-align:center;height:24px"></div><div class="dim" id="ultime" style="word-spacing:6px;height:70px;overflow:hidden;text-align:center"></div>${this.sec ? '' : `<div class="giu">${bt('Ho finito', 'chiudi', '', { c: 'c' })}</div>`}`;
    const mie = new Set(s.mie.map(x => x[0])), sue = new Set(s.sue.map(x => x[0])), voto = w => (D.per.has(w) ? 40 : 0) + w.length * 6 - (D.per.get(w)?.i ?? 9e3) / 900, tutte = [...this.sol.keys()].filter(w => !mie.has(w)).sort((a, b) => voto(b) - voto(a)).slice(0, 90), p = (w, c) => `<button class="tb c" ${this.zh ? 'lang="zh-Hans"' : ''} data-a="leggi" data-v="${esc(w)}" data-no style="flex:none;min-height:40px;padding:4px 12px${c ? `;color:var(--${c})` : ''}">${esc(w)}</button>`, v = s.storia.at(-1);
    return `<h2 style="padding-right:56px">${this.gare ? `Giro ${s.giro + 1}: ${v[0]} a ${v[1]}` : `${s.mie.length} parole su ${this.sol.size}`}</h2>${this.gare ? `<p class="dim" style="margin:0">In tutto ${s.io} a ${s.lui}. Nella griglia c’erano ${this.sol.size} parole.</p>` : ''}${this.ult ? scheda(D, this.ult) + `<div style="width:min(230px,60vw)">${this.griglia(this.sol.get(this.ult)).replace(/800 4[04]px/g, '800 24px').replace(/id="(gri|via)"/g, '')}</div>` : '<p class="dim" style="margin:0">Tocca una parola per vedere che cosa vuol dire e dov’era.</p>'}<h3>Le tue</h3><div class="riga">${s.mie.map(x => p(x[0], 'mint')).join('') || '<span class="dim">Nessuna.</span>'}</div>${this.gare ? `<h3>Dell’avversario</h3><div class="riga">${s.sue.map(x => p(x[0], 'pink')).join('')}</div>` : ''}<h3>Altre che c’erano</h3><div class="riga">${tutte.filter(w => !sue.has(w)).map(w => p(w)).join('')}</div><div class="fondo giu">${segue('avanti', 0, { t: this.gare && s.giro < 2 ? 'Tocca per il prossimo giro' : 'Fine' })}</div>`;
  }
  demo(now) { if (!this.ready(now, 1.4)) return; if (this.s.pagina !== 'gioco') return this.fai('avanti'); const w = [...this.sol.keys()].find(w => !this.s.mie.some(x => x[0] === w) && D.per.has(w)); if (w) this.parola(w, this.sol.get(w)); else if (!this.sec) this.fai('chiudi'); }
}
