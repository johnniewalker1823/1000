import { segue, quanto } from '../../js/tavolo.js';
import { Scacchiera, Motore, bt, da, a, cap, pensa, clamp, MATTO, viso, UM, esc } from '../../js/scacchiera.js';
import { nomeApertura } from '../../js/aperture.js';
import { scorta } from '../../js/scorta.js';
let banca; const INIZIA = 5;
export default class extends Scacchiera {
  constructor(api) { super(api); this.s = api.load('partita') && !api.nuova ? api.load('partita') : { fase: 'carico' }; this.pronto = false; this.disegna(); this.carica(); }
  get chiave() { return 'partita'; }
  salva() { if (!this.over && this.pronto) this.api.save('partita', this.s); }
  async carica() { banca ||= await fetch(new URL('../../dati/scacchi-partite.json', import.meta.url)).then(r => r.json()); if (this.over) return; this.pronto = true; this.after(0, () => { if (this.s.fase === 'carico' || this.s.g === undefined) this.nuovaP(); else this.riprendi(); }); }
  nuovaP() { const n = scorta.ordine(this.r, 'maestri', banca)[0]; scorta.segna('maestri', n); this.s = { fase: 'gioca', g: n, i: 0, pt: 0, n: 0, ug: 0, st: [] }; this.riprendi(); }
  riprendi() { const s = this.s, g = this.G_ = banca[s.g], M = this.M = new Motore(); for (const m of g[4].slice(0, s.i)) M.fa(m); const t = this.tv; t.b = M.b; t.gira = g[3] < 0; t.anim = []; t.fr = []; t.ult = null; t.L = []; this.gn++; this.N = this.nomi(); this.va(); }
  nomi() { const M = new Motore(), N = []; for (const m of this.G_[4]) { N.push(M.scrivi(m)); M.fa(m); } return N; }
  va() { const s = this.s, H = this.G_[4], M = this.M; if (s.i >= H.length) { s.fase = 'fine'; this.salva(); this.disegna(); return; } if (M.t === this.G_[3] && s.i >= INIZIA * 2 - 2) { s.fase = 'tocca'; s.prova = null; this.tv.L = M.mosse(); this.prep(); this.ridis(); this.salva(); this.disegna(); return; } s.fase = 'scorre'; this.disegna(); this.after(s.i < INIZIA * 2 ? .12 : .35, () => this.anima(M, H[s.i], () => { s.i++; this.va(); })); }
  // giudizio pronto mentre si pensa
  prep() { const g = this.gn, i = this.s.i; this.J = null; pensa({ k: 'analizza', f: this.M.fen(), o: { ms: 900, tante: 1 } }).then(R => { if (g === this.gn && i === this.s.i) this.J = R; }); }
  scelta(m, tr) {
    const s = this.s, M = this.M, vera = this.G_[4][s.i], g = this.gn, f = M.fen(); this.tv.L = []; const n = M.scrivi(m), nv = M.scrivi(vera); if (m === vera) { s.pt += 10; s.n++; s.ug++; s.st.push(10); s.msg = `<b style="color:var(--mint)">La stessa: ${nv}.</b> 10 punti`; this.suono('si'); return this.avanza(vera, tr); }
    s.fase = 'conto'; this.disegna(); pensa({ k: 'molte', L: [{ f, o: { solo: [m] } }, { f, o: { solo: [vera] } }], o: { ms: 450 } }).then(R => this.after(0, () => { if (g !== this.gn || this.over) return; const x = R?.[0]?.[0]?.v ?? 0, y = R?.[1]?.[0]?.v ?? 0, cl = v => clamp(v, -900, 900), d = cl(y) - cl(x), p = d <= 0 ? 9 : Math.max(0, Math.round(8 - d / 28)); s.pt += p; s.n++; s.st.push(p); const br = R?.[0]?.[0]?.L?.[1]; let segue = ''; if (p < 5 && br) { const Q = new Motore(f); Q.fa(m); segue = `, ma c’è ${Q.scrivi(br)}`; } s.msg = `Tu <b>${n}</b>${p >= 9 ? ': regge altrettanto' : p >= 6 ? ': buona' : segue || ': meno forte'}. ${this.chi()} giocò <b>${nv}</b>. ${p} punti`; this.tv.fr = [[da(m), a(m), '#8a959bc0'], [da(vera), a(vera), '#1f9d6cd8']]; this.ridis(); s.fase = 'mostra'; this.disegna(); }));
  }
  chi() { const g = this.G_, n = g[g[3] > 0 ? 0 : 1].split(' '); return n.slice(n[0] === 'Duca' ? 0 : 1).join(' ') || n[0]; }
  a_segui() { if (this.s.fase === 'mostra') this.avanza(this.G_[4][this.s.i]); }
  avanza(m, tr) { this.s.fase = 'scorre'; this.disegna(); this.anima(this.M, m, () => { this.s.i++; this.va(); }, { subito: tr }); }
  a_aiuto() { const s = this.s, m = this.G_[4][s.i]; if (s.fase !== 'tocca') return; this.tv.ev = { [da(m)]: '#5fe0b088' }; s.msg = 'Il pezzo è quello verde.'; this.ridis(); }
  a_nuova() { this.nuovaP(); }
  a_esci() { const s = this.s, q = s.n ? s.pt / s.n / 10 : 0; this.score = Math.round(q * 1000); const g = this.G_; this.api.save('partita', null); this.end(q > .8 ? 3 : q > .62 ? 2 : q > .4 ? 1 : 0, [['Accordo', `${Math.round(q * 100)}%`], ['Mosse uguali', `${s.ug} su ${s.n}`]], `${g[0]} – ${g[1]}`); }
  html() {
    const s = this.s, g = this.G_; if (!this.pronto || !g) return '<p>Apro il libro delle partite…</p>'; const io = g[3] > 0 ? 0 : 1, q = s.n ? Math.round(s.pt / s.n * 10) : 0, su = `<div class="scx-p"><span class="scx-n"><b>${g[0]} – ${g[1]}</b><span class="dim">${g[2]}. Tu sei ${this.chi()}, con il ${io ? 'nero' : 'bianco'}.</span></span></div>`, li = `<div class="scx-s">${this.N.slice(Math.max(0, s.i - 6), s.i).map((x, j) => { const k = Math.max(0, s.i - 6) + j; return `<span${k === s.i - 1 ? ' class="u"' : ''}>${k % 2 ? '' : `<i>${k / 2 + 1}.</i> `}${x}</span>`; }).join(' ')}</div>`;
    if (s.fase === 'fine') { const ap = nomeApertura(this.N); return this.campo(su, `${li}<h3>${s.ug} mosse su ${s.n} uguali</h3><p>Accordo con ${this.chi()}: ${q}%.${ap ? ` Apertura: ${ap}.` : ''} La partita finì qui: ${this.M.esito() === 'matto' ? 'scacco matto' : 'l’avversario abbandonò'}.</p><div class="fondo giu"><div class="g2">${bt('Un’altra partita', 'nuova', '', { c: 'c y' })}${bt('Finisci', 'esci', '', { c: 'c' })}</div></div>`); }
    return this.campo(su, `${li}<p style="min-height:72px">${s.fase === 'conto' ? 'Confronto le due mosse…' : s.fase === 'tocca' && !s.msg ? `Che cosa avrebbe giocato ${this.chi()}?` : s.msg || 'Le prime mosse scorrono da sole.'}${s.fase === 'tocca' && s.msg ? '<br><b>E adesso?</b>' : ''}</p><div class="fondo giu">${s.n ? `<p class="dim" style="margin-bottom:6px">Accordo finora: ${q}%</p>` : ''}${s.fase === 'mostra' ? segue('segui', quanto(0, s.msg)) : `<div class="g2">${bt('Quale pezzo?', 'aiuto', '', { c: 'c', off: s.fase !== 'tocca' })}${bt('Basta così', 'esci', '', { c: 'c', off: !s.n }).replace('<button', '<button data-no')}</div>`}</div>`);
  }
  mossa() { const f = this.s.fase; return f === 'mostra' ? ['segui'] : f === 'fine' ? ['esci'] : ['nulla']; }
  bot_(L) { const v = this.G_[4][this.s.i]; return Math.random() < .6 ? v : L[Math.floor(Math.random() * L.length)]; }
}
