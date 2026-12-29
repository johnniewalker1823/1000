// Calma! — la corsa delle quattro pedine (Mensch ärgere Dich nicht), da soli o in quattro sullo stesso telefono.
import { Tavolo, bt } from '../../js/tavolo.js';
import { dado } from '../dubito/dado.js';
const COL = ['#ffc233', '#ff5a3c', '#5fb0f0', '#4fd0a0'], SCU = ['#8a6410', '#8c2413', '#1f5c8c', '#1d7a58'], NC = ['Giallo', 'Rosso', 'Blu', 'Verde'];
const VIA = []; { let x = 0, y = 4; const v = (dx, dy, n) => { for (let i = 0; i < n; i++) { VIA.push([x, y]); x += dx; y += dy; } }; v(1, 0, 4); v(0, -1, 4); v(1, 0, 2); v(0, 1, 4); v(1, 0, 4); v(0, 1, 2); v(-1, 0, 4); v(0, 1, 4); v(-1, 0, 2); v(0, -1, 4); v(-1, 0, 4); v(0, -1, 2); }
const CASA = [i => [1 + i, 5], i => [5, 1 + i], i => [9 - i, 5], i => [5, 9 - i]], BASE = [[0, 0], [9, 0], [9, 9], [0, 9]];
const dove = (p, k, i) => k < 0 ? [BASE[p][0] + i % 2, BASE[p][1] + (i >> 1)] : k < 40 ? VIA[(k + p * 10) % 40] : CASA[p](k - 40);
export default class extends Tavolo {
  constructor(api) { super(api); this.att = null; this.avvia(); }
  nuova() { const n = +this.api.opt.posti || 4, u = Math.min(n, +this.api.opt.umani || 1), chi = n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3]; return { chi, u, P: chi.map(() => [-1, -1, -1, -1]), t: this.r.int(0, n - 1), d: 0, f: 'tira', prove: 0, arr: [], giri: 0, presi: chi.map(() => 0), msg: '' }; }
  umano(i) { return i < this.s.u; }
  nome(i) { return NC[this.s.chi[i]]; }
  // tutte e quattro ferme, a casa in fondo o in partenza: si hanno tre tentativi
  fermo(i) { const h = this.s.P[i].filter(k => k >= 40).sort((a, b) => b - a); return this.s.P[i].every(k => k < 0 || k >= 40) && h.every((k, j) => k === 43 - j); }
  mosse(i = this.s.t, d = this.s.d) {
    const P = this.s.P[i], l = []; P.forEach((k, j) => { const a = k < 0 ? d === 6 ? 0 : -1 : k + d; if (a < 0 || a > 43 || P.includes(a)) return; if (a >= 40 && P.some(q => q >= 40 && q > k && q < a)) return; l.push([j, a]); });
    // la casella di partenza va liberata finché ci sono pedine da far uscire; col sei si esce per forza
    if (P.includes(-1)) { const su = l.filter(([j]) => P[j] === 0); if (su.length) return su; const fuori = l.filter(([j]) => P[j] < 0); if (fuori.length) return [fuori[0], ...(this.lib ? l : [])]; } return l;
  }
  a_tira() { const s = this.s; if (s.f !== 'tira' || !this.umano(s.t)) return; this.lancia(); }
  lancia() { const s = this.s; s.d = this.r.int(1, 6); s.giri++; s.prove++; s.msg = ''; this.suono('colpo'); const M = this.mosse(); if (!M.length) { const ancora = this.fermo(s.t) && s.prove < 3 || s.d === 6; s.f = 'nulla'; s.poi = ancora ? 'tira' : 'passa'; s.msg = ancora ? 'Ancora un tentativo.' : 'Nessuna mossa.'; } else s.f = 'muovi'; }
  a_ped(v) { const s = this.s, [i, j] = v.split('.').map(Number); if (s.f !== 'muovi' || i !== s.t || !this.umano(i)) return; const m = this.mosse().find(x => x[0] === j); if (m) this.muovi(m); }
  muovi([j, a]) { const s = this.s; s.f = 'corre'; s.an = [j, a]; this.pas = null; }
  arriva() {
    const s = this.s, i = s.t, [j, a] = s.an; s.an = null; if (a < 40) { const q = (a + s.chi[i] * 10) % 40; s.P.forEach((Q, z) => { if (z !== i) Q.forEach((k, w) => { if (k >= 0 && k < 40 && (k + s.chi[z] * 10) % 40 === q) { Q[w] = -1; s.presi[i]++; s.msg = `${this.nome(i)} rimanda a casa ${this.nome(z)}.`; this.suono(this.umano(i) ? 'oro' : 'forte'); this.api.buzz(40); if (!i) this.score += 40; } }); }); }
    if (a >= 40) { this.suono('si'); if (!i) this.score += 60; } if (s.P[i].every(k => k >= 40)) { s.arr.push(i); s.msg = `${this.nome(i)} ha finito.`; this.suono('vinci'); const resto = s.chi.map((_, k) => k).filter(k => !s.arr.includes(k)); if (resto.length < 2 || !resto.some(k => this.umano(k))) { s.arr.push(...resto.sort((a, b) => this.via(b) - this.via(a))); s.f = 'fine'; return; } return this.passa(); }
    if (s.d === 6) { s.f = 'tira'; s.prove = 3; } else this.passa();
  }
  via(i) { return this.s.P[i].reduce((a, k) => a + k + 1, 0); }
  passa() { const s = this.s; do s.t = (s.t + 1) % s.chi.length; while (s.arr.includes(s.t)); s.f = 'tira'; s.prove = 0; }
  a_esci() { const s = this.s, n = s.arr.indexOf(0), N = s.chi.length; this.score += [600, 300, 120, 0][n]; this.fine(s.u >= N ? 3 : n === 0 ? 3 : n === 1 && N > 2 ? 2 : n < N - 1 ? 1 : 0, [...s.arr.map((i, k) => [`${k + 1}°`, this.nome(i)]), ['Pedine rimandate a casa', s.presi[0]]], `Vince ${this.nome(s.arr[0])}`); }
  // rischio: avversari che possono arrivare sulla casella con un tiro
  risc(i, a) { if (a < 0 || a >= 40) return 0; const s = this.s, q = (a + s.chi[i] * 10) % 40; let n = 0; s.P.forEach((Q, z) => { if (z === i || s.arr.includes(z)) return; const g = (q - s.chi[z] * 10 + 80) % 40; Q.forEach(k => { if (k >= 0 && k < 40 && g > k && g - k < 7) n++; }); if (g === 0 && Q.includes(-1)) n += 1; }); return n; }
  ia() { const s = this.s, i = s.t, M = this.mosse(), v = ([j, a]) => { const k = s.P[i][j]; if (this.lv === 0 && this.r() < .5) return this.r() * 20; let p = a - max0(k) + this.r() * 3; if (a < 40) { const q = (a + s.chi[i] * 10) % 40; s.P.forEach((Q, z) => { if (z !== i) Q.forEach(w => { if (w >= 0 && w < 40 && (w + s.chi[z] * 10) % 40 === q) p += 18 + w * (this.lv ? .8 : .2); }); }); } if (this.lv) p += (this.risc(i, k) - this.risc(i, a)) * (4 + a * (this.lv > 1 ? .35 : .15)); if (a >= 40 && k < 40) p += 16; if (k < 0) p += 12; return p; }; this.muovi(M.map(m => [v(m), m]).sort((a, b) => b[0] - a[0])[0][1]); }
  tempo(now) {
    const s = this.s; if (this.over || !s || s.f === 'fine') return; if (this.att == null) this.att = now + (s.f === 'corre' ? .1 : s.f === 'nulla' ? .75 : .5); if (now < this.att) return; const um = this.umano(s.t), vel = this.api.opt.passo === 'svelto' ? .55 : 1; let cosa = 0;
    if (s.f === 'corre') { const [j, a] = s.an, P = s.P[s.t]; P[j] = P[j] < 0 ? 0 : P[j] + 1; this.play('rim', 0, 0, .1, .35); cosa = 1; if (P[j] >= a) { this.arriva(); } this.att = now + (s.f === 'corre' ? .1 : .45) * vel; }
    else if (s.f === 'nulla') { cosa = 1; if (s.poi === 'tira') s.f = 'tira'; else this.passa(); this.att = now + .4 * vel; }
    else if (!um && s.f === 'tira') { cosa = 1; this.lancia(); this.att = now + .7 * vel; }
    else if (!um && s.f === 'muovi') { cosa = 1; this.ia(); this.att = now + .1; }
    else if (um && s.f === 'muovi' && this.mosse().length === 1) { if (this.sola == null) { this.sola = now + .35; } if (now > this.sola) { this.sola = null; this.muovi(this.mosse()[0]); cosa = 1; } this.att = now + .05; }
    if (cosa) { this.salva(); this.disegna(); }
  }
  chiTocca() { const s = this.s; if (s.f === 'fine') return null; const c = COL[s.chi[s.t]]; return !this.umano(s.t) || s.u > 1 ? { n: '', c, t: `Tocca al ${this.nome(s.t).toLowerCase()}` } : 'tu'; }
  html() {
    const s = this.s, N = s.chi.length, m = s.f === 'muovi' && this.umano(s.t) ? this.mosse().map(x => x[0]) : [], q = 34, c = ([x, y]) => [x * q + q / 2 + 3, y * q + q / 2 + 3], L = 11 * q + 6; let g = '';
    for (let p = 0; p < 4; p++) { const [bx, by] = BASE[p], on = s.chi.includes(p); g += `<rect x="${bx * q + 1}" y="${by * q + 1}" width="${2 * q + 4}" height="${2 * q + 4}" rx="16" fill="${SCU[p]}" opacity="${on ? .55 : .2}"/>`; for (let i = 0; i < 4; i++) { const [x, y] = c(dove(p, -1, i)); g += `<circle cx="${x}" cy="${y}" r="13" fill="#0d2526" opacity=".5"/>`; const [u, v] = c(dove(p, 40 + i, i)); g += `<circle cx="${u}" cy="${v}" r="14" fill="${SCU[p]}" stroke="${COL[p]}" stroke-width="2.5" opacity="${on ? 1 : .35}"/>`; } }
    VIA.forEach((v, i) => { const [x, y] = c(v), p = i % 10 === 0 ? i / 10 : -1; g += `<circle cx="${x}" cy="${y}" r="14.5" fill="${p >= 0 ? COL[p] : '#f3ead4'}" stroke="#0a1c1d" stroke-width="1.5" opacity="${p >= 0 && !s.chi.includes(p) ? .45 : 1}"/>`; });
    s.P.forEach((P, i) => P.forEach((k, j) => { const p = s.chi[i], [x, y] = c(dove(p, k, j)), ok = i === s.t && m.includes(j); g += `<g ${ok ? `data-a="ped" data-v="${i}.${j}" data-no` : ''} style="${ok ? 'cursor:pointer' : ''}">${ok ? `<circle cx="${x}" cy="${y}" r="20" fill="#fff" opacity=".01"/><circle cx="${x}" cy="${y}" r="16.5" fill="none" stroke="#fff" stroke-width="3.5"/>` : ''}<ellipse cx="${x}" cy="${y + 8}" rx="10" ry="4.5" fill="#0005"/><path d="M${x - 9} ${y + 8}q2-12 6-15h6q4 3 6 15z" fill="${COL[p]}" stroke="#17292b" stroke-width="1.6"/><circle cx="${x}" cy="${y - 9}" r="6.2" fill="${COL[p]}" stroke="#17292b" stroke-width="1.6"/></g>`; }));
    if (s.f === 'fine') return `<h2 style="padding-right:56px">Vince ${this.nome(s.arr[0])}</h2><div class="col">${s.arr.map((i, k) => `<div class="quad" style="border-left:6px solid ${COL[s.chi[i]]}"><b>${k + 1}°</b> ${this.nome(i)}${s.u > 1 || i ? '' : ' (tu)'}</div>`).join('')}</div><div class="fondo">${bt('Continua', 'esci', '', { c: 'p c', s: 'width:100%' })}</div>`;
    const um = this.umano(s.t), col = COL[s.chi[s.t]];
    return `<div class="testa" style="flex-wrap:nowrap"><b style="color:${col}">${this.nome(s.t)}</b><span>${um ? s.u > 1 ? 'tocca a chi ha questo colore' : 'tocca a te' : ''}</span></div><svg viewBox="0 0 ${L} ${L}" style="display:block;background:#12302f;border-radius:14px;max-width:min(560px,calc(var(--pieno,100dvh)*.62))">${g}</svg><p class="dim" style="height:24px;margin:0;overflow:hidden">${s.msg}</p><div class="fondo" style="display:flex;gap:14px;align-items:center"><div style="flex:none;padding:5px;border-radius:15px;background:${col}">${s.d && s.f !== 'tira' ? dado(s.d, 66) : s.d ? dado(s.d, 66, 'opacity:.45') : dado(0, 66)}</div><div style="flex:1">${bt(s.f === 'muovi' && um ? 'Scegli una pedina' : 'Tira', 'tira', '', { c: 'y c', s: 'width:100%;min-height:70px;font-size:20px', off: !um || s.f !== 'tira' })}</div></div>`;
  }
  mossa() { const s = this.s; if (s.f === 'fine') return ['esci']; if (!this.umano(s.t)) return ['nulla']; if (s.f === 'tira') return ['tira']; if (s.f === 'muovi') return ['ped', `${s.t}.${this.mosse()[0][0]}`]; return ['nulla']; }
}
const max0 = k => Math.max(0, k);
