import { segue } from '../../js/tavolo.js';
import { scorta } from '../../js/scorta.js';
import { Duello, bt, barra } from '../../js/duelli.js';
import { persona } from '../../js/volti.js';
import { TR, D } from './testi.js';
const NT = Object.keys(TR);
export default class extends Duello {
  nuova() { const r = this.r, f = this.by(6, 8, 10), q = scorta.ordine(r, 'dibattito', D).slice(0, f); return { fase: 'parla', q, k: 0, pub: 50, p: 0, giusti: 0, colpi: 0, a: { ...persona(r), abito: 'giacca' }, op: this.opz(q[0]), rest: this.t0, visti: [] }; }
  get t0() { return this.by(0, 30, 20); }
  opz(i) { const r = this.r, g = D[i][2]; return { n: r.shuffle([g, ...r.shuffle(NT.filter(x => x !== g)).slice(0, this.by(2, 3, 5))]), r: r.shuffle([0, 1, 2]) }; }
  a_nome(v) { const s = this.s, g = D[s.q[s.k]][2]; if (s.fase !== 'parla') return; scorta.segna('dibattito', s.q[s.k]); s.n = v; s.ok1 = v === g; s.fase = 'replica'; if (s.ok1) { s.giusti++; this.punti(50 + Math.round((s.rest || 0) * 2)); s.pub = Math.min(100, s.pub + 5); } else s.pub -= 5; this.suono(s.ok1 ? 'si' : 'no'); if (!s.visti.includes(g)) s.visti.push(g); s.rest = this.t0 * 1.3; }
  a_ribatto(v) { const s = this.s; if (s.fase !== 'replica') return; s.r = +v; const e = [12, -4, -12][+v]; s.pub = Math.max(0, Math.min(100, s.pub + e)); s.fase = 'esito'; if (!+v) { s.colpi++; this.punti(80); } this.suono(+v ? 'no' : 'oro'); }
  a_poi() { const s = this.s; s.lib = null; if (s.pub <= 0 || ++s.k >= s.q.length) { const v = s.pub; return this.fine(v >= 85 ? 3 : v >= 65 ? 2 : v > 50 ? 1 : 0, [['Pubblico dalla tua parte', Math.round(v) + '%'], ['Trucchi riconosciuti', `${s.giusti} su ${s.q.length}`], ['Repliche efficaci', s.colpi]], v > 50 ? 'Hai vinto il dibattito' : v === 50 ? 'Pareggio' : 'Ha vinto l’altra parte'); } s.op = this.opz(s.q[s.k]); s.fase = 'parla'; s.rest = this.t0; }
  a_guida() { this.s.pf = this.s.fase; this.s.fase = 'guida'; } a_torna() { this.s.fase = this.s.pf; }
  tempo(now) { const s = this.s, dt = Math.min(.25, now - (this.ora ?? now)); this.ora = now; if (!this.t0 || s.attesa || !['parla', 'replica'].includes(s.fase) || this.el.querySelector('details[open]')) return; s.rest -= dt; const b = this.el.querySelector('#tb'); if (b) b.style.width = Math.max(0, s.rest / (s.fase === 'parla' ? this.t0 : this.t0 * 1.3) * 100) + '%'; if (s.rest <= 0) { s.fase === 'parla' ? this.a_nome('') : this.a_ribatto(1); s.tardi = true; this.salva(); this.disegna(); } }
  perAI() { const [tema, t, tr] = D[this.s.q[this.s.k]]; return `Dibattito pubblico sul tema «${tema}». L’avversario ha detto: «${t}» ${tr === 'Nessun trucco' ? 'È un argomento corretto e serio: una buona replica lo riconosce e risponde nel merito.' : `È un trucco retorico: ${tr}. Una buona replica lo smaschera con calma e riporta la discussione sul punto, senza attacchi personali.`}`; }
  libero(v, rep, t, pe) { const s = this.s; s.pub = Math.max(0, Math.min(100, s.pub + Math.round(v * 26 - 12))); s.fase = 'esito'; s.lib = [t, rep, pe, v]; if (v >= .6) { s.colpi++; this.punti(Math.round(v * 110)); } this.suono(v >= .6 ? 'oro' : 'no'); }
  html() {
    const s = this.s; if (s.fase === 'guida') return this.testa('Guida ai trucchi', 'Come si riconoscono e come si risponde') + NT.map(n => `<div><b>${n}</b><br>${TR[n]}</div>`).join('') + `<div class="fondo">${bt('Torna al dibattito', 'torna', '', { c: 'c y', s: 'width:100%' })}</div>`;
    const [tema, t, g, ...R] = D[s.q[s.k]], top = this.testa(tema, `Intervento ${s.k + 1} di ${s.q.length}`) + barra(s.pub, 100, 'var(--mint)', `Pubblico con te: ${Math.round(s.pub)}%`) + (this.t0 && ['parla', 'replica'].includes(s.fase) ? '<span class="barra" style="height:6px"><i id="tb" style="width:100%;background:var(--yel);transition:none"></i></span>' : ''); if (s.attesa) return top + this.attende(); const av = this.dice(s.a, t, { nome: s.a.nome, px: 19 });
    if (s.fase === 'parla') return top + av + `<p>Che trucco sta usando?</p><div class="g2">${s.op.n.map(n => bt(n, 'nome', n, { c: 'c' })).join('')}</div><div class="giu">${bt('Guida ai trucchi', 'guida', '', { c: 'c' })}</div>`;
    if (s.fase === 'replica') return top + av + `<p><b style="color:var(--${s.ok1 ? 'mint' : 'red'})">${s.ok1 ? 'Esatto' : 'No'}: ${g.toLowerCase()}.</b> ${TR[g]}</p><p>Come ribatti?</p><div class="col">${s.op.r.map(i => bt(R[i], 'ribatto', i)).join('')}${this.campo()}</div>`;
    return top + av + (s.lib ? this.io(s.lib[0]) + this.dice(s.a, s.lib[1], { nome: '', w: 60, px: 17 }) + `<p class="dim">${s.lib[2]}</p>` : this.io(R[s.r]) + `<p><b style="color:var(--${s.r ? 'red' : 'mint'})">${['La sala annuisce.', 'Risposta tiepida: la sala non capisce dove vuoi arrivare.', 'La sala mormora. Hai risposto male a chi parlava male.'][s.r]}</b></p>${s.r ? `<p class="dim">Meglio così: «${R[0]}»</p>` : ''}`) + `<div class="giu fondo">${segue('poi')}</div>`;
  }
  mossa() { const s = this.s; if (s.fase === 'parla') return ['nome', this.r() < .7 ? D[s.q[s.k]][2] : s.op.n[0]]; if (s.fase === 'replica') return ['ribatto', this.r() < .7 ? 0 : 1]; if (s.fase === 'esito') return ['poi']; return ['torna']; }
}
