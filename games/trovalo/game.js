import { segue, quanto } from '../../js/tavolo.js';
import { Sali, bt, esc } from '../../js/sali.js';
import { PROVE, GRUPPI, parole } from './prove.js';
// che cosa entra subito nel «po' di tutto» e che cosa dopo
const DA = { contraddizione: 6, versioni: 3, scontrino: 4, spie: 3 };
const STILE = {
  carta: 'background:#f7f1e3;color:#221d16', gior: 'background:#f3ead6;color:#221d16;font-family:Georgia,serif', web: 'background:#eef2f3;color:#17222a', chat: 'background:#d9e4dc;color:#17221c', tab: 'background:#f4f3ee;color:#1b2024', log: 'background:#101820;color:#cfe3e8;font-family:ui-monospace,monospace', indice: 'background:#f7f1e3;color:#221d16;font-family:Georgia,serif' };
export default class extends Sali {
  get via() { return 5; } get quante() { return 12; }
  prova(l) {
    const r = this.r, m = this.modo, L = (GRUPPI[m] || Object.keys(PROVE)).filter(k => l >= (m === 'misto' ? DA[k] || 1 : 1)); if (!this.giro?.length) this.giro = r.shuffle([...L]); const k = this.giro.pop(), V = this.api.load('visti') || []; let P; for (let i = 0; i < 40; i++) { P = PROVE[k](r, l); if (!P.id || !V.includes(P.id)) break; } if (P.id) this.api.save('visti', [...V.filter(x => x !== P.id), P.id].slice(-30)); return P;
  }
  abbellisci() { }
  get trovati() { const s = this.s; if (s.ti !== s.i) { s.ti = s.i; s.tr = []; s.sb = []; s.t0 = this.now || 0; } return s.tr; }
  a_dove(v) {
    const s = this.s, c = this.c; if (s.esito || c.k !== 'trova') return; const T = this.trovati, [i, j] = v.split('.').map(Number), x = c.B[i].s[j]; if (x.no || T.includes(v) || s.sb.includes(v)) return; this.fermo = 1;
    if (x.ok) { T.push(v); if (T.length < c.n) { this.suono('si'); return; } return this.chiudiP(s.sb.length ? .5 : 1); } s.sb.push(v); if (c.n < 2 || s.sb.length > 1) return this.chiudiP(0); this.suono('no');
  }
  chiudiP(v, tardi) { const s = this.s; s.dur = (this.now || 0) - s.t0; s.esito = { ok: v > .7, tardi }; this.voto(v); this.mira = 1; }
  a_ok() { this.scr = 0; super.a_ok(); }
  vive_trova(c, now) { const s = this.s; if (s.esito) return; void this.trovati; const k = 1 - (now - s.t0) / c.sec, b = this.barra; if (b?.isConnected) { b.style.transform = `scaleX(${Math.max(0, k)})`; b.style.background = k < .25 ? 'var(--red)' : 'var(--yel)'; } if (k <= 0) { this.chiudiP(0, 1); this.disegna(); } }
  blocco(b, i) {
    const s = this.s, e = s.esito, T = this.trovati, seg = (x, j, tag, st, dentro) => { const v = `${i}.${j}`, si = T.includes(v) || (e && x.ok), no = s.sb.includes(v), lu = si ? ';background:#5fe0ae;color:#0d2223;border-radius:4px' : no ? ';background:#ff7a5f;color:#0d2223;border-radius:4px' : ''; return `<${tag} ${x.no || e ? '' : `data-a="dove" data-v="${v}" data-muto`} ${x.ok && e ? 'data-ok' : ''} style="${st}${lu}">${dentro ?? esc(x.x)}</${tag}>`; };
    if (b.k === 'tit') return `<div style="font-weight:800;font-size:19px;margin:${i ? 14 : 0}px 0 6px">${esc(b.s[0].x)}</div>`; if (b.k === 'sez') return `<div style="font-weight:700;font-size:15px;margin:10px 0 2px">${esc(b.s[0].x)}</div>`; if (b.k === 'nota') return `<div style="font-size:14px;opacity:.75;border-bottom:1px solid #0003;padding-bottom:8px;margin-bottom:8px">${esc(b.s[0].x)}</div>`;
    if (b.k === 'p') return `<p style="margin:0 0 9px;line-height:1.5">${b.s.map((x, j) => seg(x, j, 'span', '')).join(' ')}</p>`;
    if (b.k === 'bolla') return `<div style="max-width:88%;width:fit-content;margin:0 0 8px ${b.io ? 'auto' : '0'};background:${b.io ? '#bfe8c9' : '#fff'};padding:6px 11px 8px;border-radius:12px"><b style="display:block;font-size:14px;opacity:.7">${esc(b.da)}</b>${b.s.map((x, j) => seg(x, j, 'span', 'line-height:1.45')).join(' ')}</div>`;
    if (b.k === 'annuncio') { const [a, t, z] = b.s[0].x; return seg(b.s[0], 0, 'div', 'background:#fff;padding:9px 12px;border-radius:10px;margin-bottom:8px;line-height:1.4', `<b style="display:block">${esc(a)}</b>${esc(t)}<span style="display:block;font-weight:700;margin-top:2px;overflow-wrap:anywhere">${esc(z)}</span>`); }
    const x = b.s[0], C = Array.isArray(x.x) ? x.x : [x.x], capo = b.k === 'capo', n = C.length, col = n === 4 ? this.c.gr === 'tabelle' ? '58px 58px 1fr 48px' : this.c.stile === 'log' && C[0].length < 9 && /^\d/.test(C[0]) ? '68px 1fr 60px 70px' : '1.5fr 58px .8fr .8fr' : n === 3 ? this.c.stile === 'carta' ? '1.1fr 1.3fr 46px' : '1fr 1.05fr 112px' : n === 2 ? this.c.stile === 'indice' ? '1fr auto' : '1.25fr 1fr' : '1fr';
    return seg(x, 0, 'div', `display:grid;grid-template-columns:${col};gap:8px;padding:8px 5px;border-bottom:1px solid #8883;font-size:${this.c.stile === 'log' ? 14 : 15}px;line-height:1.3;align-items:center${capo ? ';font-weight:700;opacity:.75' : ''}`, C.map((t, j) => `<span style="${j && j === n - 1 ? 'text-align:right;' : ''}${!j && n < 4 ? 'font-weight:600;' : ''}${/^[\d\s]+$|^[A-Z]{2} \w+ \w\w$/.test(t) ? 'white-space:nowrap' : 'overflow-wrap:anywhere'}">${esc(t)}</span>`).join(''));
  }
  pag_trova(c, e) {
    const s = this.s, T = this.trovati, k = Math.max(0, 1 - ((this.now || 0) - s.t0) / c.sec), n = parole(c.B), vel = Math.round(n / Math.max(1, s.dur || 1) * 60 / 10) * 10;
    return `<div style="flex:none"><div class="dim" style="font-size:15px">${esc(c.chi)}</div><p style="margin:2px 0 0;font-size:19px;line-height:1.3;font-weight:700">${esc(c.q)}</p><div style="height:6px;border-radius:3px;background:var(--up);margin-top:8px;overflow:hidden"><i id="bar" style="display:block;height:100%;transform-origin:left;transform:scaleX(${k});background:var(--yel)"></i></div></div>
    <div style="flex:1 1 0;min-height:0;position:relative;margin-bottom:12px"><div id="doc" data-scorre style="${STILE[c.stile]};position:absolute;inset:0;overflow-y:auto;border-radius:10px;padding:14px 14px ${e ? 190 : 24}px;font-size:16px;touch-action:pan-y;-webkit-overflow-scrolling:touch">${c.B.map((b, i) => this.blocco(b, i)).join('')}</div>
    ${c.n > 1 && !e ? `<div style="position:absolute;right:10px;bottom:10px;background:#0a1c1de6;color:var(--ink);border-radius:20px;padding:6px 14px;font-weight:700;pointer-events:none">${T.length} di ${c.n}</div>` : ''}
    ${e ? `<div style="position:absolute;left:0;right:0;bottom:0;background:var(--bg);border-top:3px solid var(--${e.ok ? 'mint' : 'red'});padding:10px 2px 0"><b>${e.ok ? `In ${Math.round(s.dur)} secondi: ${n} parole, come leggerne ${vel} al minuto` : e.tardi ? 'Tempo finito' : 'Non era questa'}</b><p style="margin:4px 0 10px;font-size:16px;line-height:1.35">${esc(c.p)}</p>${segue('ok', quanto(e.ok, c.p))}</div>` : ''}</div>`;
  }
  disegna() { const d = this.el?.querySelector('#doc'); if (d && this.s.ti === this.s.i) this.scr = d.scrollTop; super.disegna(); }
  dopo() { super.dopo(); this.barra = this.el.querySelector('#bar'); const d = this.el.querySelector('#doc'); if (!d) return; d.scrollTop = this.scr || 0; if (this.mira) { this.mira = 0; const o = d.querySelector('[data-ok]'); if (o) { const a = o.getBoundingClientRect(), b = d.getBoundingClientRect(); if (a.top < b.top + 10 || a.bottom > b.bottom - 180) d.scrollTo({ top: d.scrollTop + a.top - b.top - 70, behavior: 'smooth' }); } } }
  bot_trova(c) { const T = this.trovati, L = c.B.flatMap((b, i) => b.s.map((x, j) => [x, `${i}.${j}`])), g = L.filter(x => x[0].ok && !T.includes(x[1])), n = L.filter(x => !x[0].no && !x[0].ok); return ['dove', (Math.random() < .8 || !n.length ? g : n)[0][1]]; }
}
