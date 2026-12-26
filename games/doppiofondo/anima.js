// Lo schema fatto vedere: le lettere volano dalla parola di partenza a quella d'arrivo. Tutto dipende dal tempo t, così si può ridisegnare quando serve.
import { lega, piana } from './schemi.js';
import { icona, viso } from '../../js/illustra.js';
const alte = w => [...w.toUpperCase()], dolce = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const COL = ['#b8402a', '#1f6d8c', '#7a4f9e'];
export const segnaposto = (t, P, S) => `<div class="df-an" data-t="${t}" data-p="${P.join('|')}" data-s='${S ? JSON.stringify(S).replace(/&/g, '&amp;').replace(/'/g, '&#39;') : ''}'></div>`;
// quali lettere di partenza vanno perse
const persi = (P, L) => { const u = new Set(L.M.flat().map(([w, i]) => w + '.' + i)); return L.da.map(w => [...piana(P[w])].map((_, i) => !u.has(w + '.' + i))); };
// lo schema fermo, in una riga: MAI(S) / (S)ALE = MAIALE
export function riga(t, P) {
  const L = lega(t, P)?.[0]; if (!L || ['indovinello', 'bisenso', 'accento'].includes(t)) return ''; const X = persi(P, L), due = L.da.length > 1, st = t === 'palindromo';
  const A = L.da.map(w => `<span class="df-w">${alte(P[w]).map((c, i) => X[w][i] ? `<s>${c}</s>` : `<b style="color:${due ? COL[w] : '#2a2118'}">${c}</b>`).join('')}</span>`).join(' + ');
  return `<p class="df-riga">${A}${st ? ' letto da destra' : ''} = <span class="df-w">${alte(P[L.a]).map((c, k) => `<b style="color:${!L.M[k].length ? '#2b7d4c' : due ? L.M[k].length > 1 ? '#a3700a' : COL[L.M[k][0][0]] : '#2a2118'}">${c}</b>`).join('')}</span></p>`;
}
// figurina dello schema per l'indice: quadretti e fili
export function mini(t, P) {
  const L = lega(t, P)?.[0]; if (!L || ['indovinello', 'bisenso', 'accento'].includes(t)) { const c = { indovinello: ['?', '!'], bisenso: ['A', 'A'], accento: ['a', 'à'] }[t] || ['?', '!']; return `<svg viewBox="0 0 64 44" class="df-mini" aria-hidden="true"><circle cx="21" cy="22" r="15" fill="#b8402a"/><circle cx="43" cy="22" r="15" fill="#1f6d8c" opacity=".88"/><g fill="#fff6e4" font-family="Georgia,serif" font-weight="700" font-size="17" text-anchor="middle"><text x="18" y="28">${c[0]}</text><text x="46" y="28">${c[1]}</text></g></svg>`; }
  const n = [...L.da.map(w => P[w].length)], tot = n.reduce((a, b) => a + b, 0) + (n.length - 1), r = piana(P[L.a]).length, q = Math.min(8, 62 / Math.max(tot, r)), X = persi(P, L), xs = []; let o = 32 - tot * q / 2; n.forEach((k, w) => { xs[w] = o; o += (k + 1) * q; }); const x1 = 32 - r * q / 2; let s = '';
  L.M.forEach((S, k) => S.forEach(([w, i]) => s += `<path d="M${xs[w] + (i + .5) * q} 12L${x1 + (k + .5) * q} 33" stroke="${COL[w]}" stroke-width="1" opacity=".7"/>`));
  n.forEach((k, w) => { for (let i = 0; i < k; i++) s += `<rect x="${xs[w] + i * q + .6}" y="4" width="${q - 1.2}" height="8" rx="1" fill="${X[w][i] ? 'none' : COL[w]}" stroke="${COL[w]}" stroke-width="1"/>`; });
  L.M.forEach((S, k) => s += `<rect x="${x1 + k * q + .6}" y="33" width="${q - 1.2}" height="8" rx="1" fill="${S.length ? COL[S[0][0]] : '#2b7d4c'}"/>`);
  return `<svg viewBox="0 0 64 44" class="df-mini" aria-hidden="true">${s}</svg>`;
}
export class Anima {
  constructor(el, cap, passi) {
    this.el = el; this.cap = cap; this.passi = passi; this.t = el.dataset.t; const P = this.P = el.dataset.p.split('|'); this.S = el.dataset.s ? JSON.parse(el.dataset.s) : null; const W = el.clientWidth || 300;
    if (this.S) return this.sensi(W);
    const L = this.L = lega(this.t, P)[0], n = L.da.length, X = persi(P, L), m = Math.max(...L.da.map(w => P[w].length), P[L.a].length), q = this.q = Math.min(36, Math.floor((W - 12) / m)), h = this.h = Math.round(q * 1.16), sp = h + 9; el.style.height = sp * n + h + 26 + 'px';
    const xy = (w, i) => { const a = w === 'r', k = a ? P[L.a].length : P[w].length; return [(W - k * q) / 2 + i * q, a ? sp * n + 20 : L.da.indexOf(w) * sp + 4]; }, crea = (c, k) => { const e = document.createElement('i'); e.className = 'df-t ' + k; e.textContent = c; e.style.cssText = `width:${q - 3}px;height:${h}px;font-size:${Math.round(q * .66)}px;line-height:${h - 3}px`; el.append(e); return e; };
    const pos = (e, x, y, r = 0, z = 1) => e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${z})`;
    this.pos = pos; this.src = []; this.vuote = L.M.map((_, k) => { const e = crea('', 'df-tv'); pos(e, ...xy('r', k)); return e; });
    for (const w of L.da) alte(P[w]).forEach((c, i) => { const e = crea(c, n > 1 ? 'c' + w : 'c9'); const [x, y] = xy(w, i); pos(e, x, y); this.src.push({ e, x, y, w, i, via: X[w][i] }); });
    this.vo = []; const buttate = this.src.some(s => s.via), t3 = this.t3 = buttate ? 2.7 : 1.5; let k2 = 0;
    // i pezzi volano nell'ordine in cui si legge la parola nuova; le lettere nuove arrivano per ultime
    const C = alte(P[L.a]); L.M.forEach((S, k) => { const [x, y] = xy('r', k); for (const [w, i] of S) { const s = this.src.find(s => s.w === w && s.i === i), e = crea(C[k], (n > 1 ? 'c' + w : 'c9') + ' vo'); (s.parte ??= t3 + k2 * .26); this.vo.push({ e, x0: s.x, y0: s.y, x, y, da: t3 + k2 * .26, s }); } if (S.length) k2++; });
    L.M.forEach((S, k) => { if (S.length) return; const [x, y] = xy('r', k); this.vo.push({ e: crea(C[k], 'nu vo'), x0: x, y0: y - h * 1.4, x, y, da: t3 + k2++ * .26 + .3, nuova: 1 }); });
    this.fine = t3 + k2 * .26 + .9; this.giro = this.fine + 3.4;
  }
  sensi(W) { const { P, S, t, el } = this; const due = S.map((s, i) => `<div class="df-se s${i}">${s[3] ? viso(s[0], 48, { ruolo: s[0] }) : icona(s[1] || s[0], 44, i ? '#1f6d8c' : '#b8402a') || ''}<span>${s[0]}</span></div>`); el.innerHTML = `<div class="df-pa">${S.map((s, i) => `<b class="p${i}">${t === 'indovinello' ? s[2] || '' : P[Math.min(i, P.length - 1)]}</b>`).join('')}</div><div class="df-due">${due.join('')}</div>`; this.fine = 2.6; this.giro = 5.2; }
  dice(i) { if (this.cap && this.passi && this.ora !== i) { this.ora = i; this.cap.textContent = this.passi[i] || ''; } }
  passo(T) {
    const t = T % this.giro; if (this.S) { const i = t < 2.6 ? 0 : 1; if (this.i !== i) { this.i = i; this.el.classList.toggle('df-gira', !!i); } return this.dice(i); }
    this.dice(t < 1.3 ? 0 : t < this.fine ? 1 : 2);
    for (const s of this.src) { let o = Math.min(1, .15 + t * 2.4), y = s.y, r = 0; if (s.via) { const k = dolce((t - 1.7) / .8); y += k * this.h * .5; r = k * 14; o = 1 - k * .86; s.e.classList.toggle('via', t > 1.25); } else if (s.parte && t > s.parte) o = .26; this.pos(s.e, s.x, y, r); s.e.style.opacity = o; }
    for (const v of this.vo) { const k = dolce((t - v.da) / .6), arco = Math.sin(k * Math.PI) * (v.nuova ? 0 : 10); v.e.style.opacity = t < v.da ? 0 : v.nuova ? k : 1; this.pos(v.e, v.x0 + (v.x - v.x0) * k + arco, v.y0 + (v.y - v.y0) * k, 0, 1 + Math.sin(k * Math.PI) * .12); }
  }
}
