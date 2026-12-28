// Che cosa è vietato e quando lo si è fatto. Articoli letti su Brocardi.it (testo aggiornato), il 27 dicembre 2026; importi: il minimo previsto. Senza disegno.
import { giro } from './mappa.js';
import { VICINO } from './terreno.js';
const { min, max, abs, hypot, cos, sin } = Math;
// k: [nome, regola in una frase, articolo, euro, segnale]
export const VIETATO = {
  inversione: ['Inversione vietata', 'Non ci si gira vicino a un incrocio, in curva o su un dosso.', 'art. 154, commi 6 e 7', 87, 'inversione'],
  senso: ['Senso vietato', 'Il disco rosso con la barra bianca: da questa parte non si entra.', 'art. 146, comma 2', 42, 'senso'],
  contromano: ['Contromano', 'Si sta sulla destra della carreggiata, nel verso giusto.', 'art. 143, commi 1 e 11', 167, 'contromano'],
  svolta: ['Svolta vietata', 'Qui un cartello vieta di girare da quella parte.', 'art. 146, comma 2', 42, 'svoltaD'],
  linea: ['Linea continua', 'La striscia continua non si supera e non si calpesta.', 'art. 40, comma 8, e 146, comma 2', 42, 'linea'],
  pedonale: ['Area pedonale', 'Qui passano solo i pedoni.', 'art. 7, comma 14', 83, 'pedonale'],
  chiusa: ['Divieto di transito', 'Questa strada è chiusa alle auto.', 'art. 146, comma 2', 42, 'transito'],
  marciapiede: ['Sul marciapiede', 'Il marciapiede è fuori dalla carreggiata ed è riservato ai pedoni.', 'art. 3, n. 33, e 143, comma 13', 42, 'marciapiede'],
  velocita: ['Troppo veloce', 'In città il limite è 50, dove il cartello non dice altro.', 'art. 142', 42, 'limite'],
  rosso: ['Rosso bruciato', 'Con il rosso ci si ferma prima della riga.', 'art. 146, comma 3', 167, 'rosso'],
  stop: ['Stop non rispettato', 'Allo stop ci si ferma sempre, anche se non arriva nessuno.', 'art. 145, commi 5 e 10', 167, 'stop'],
  pedoni: ['Precedenza ai pedoni', 'Chi attraversa sulle strisce passa per primo.', 'art. 191, commi 1 e 4', 167, 'pedoni'],
  urto: ['Urto', 'Si va piano quanto basta per potersi sempre fermare.', 'art. 141, commi 2 e 11', 42, 'urto'],
};
export const FONTE_REGOLE = 'Regole: Codice della strada (d.lgs. 285/1992), articoli 3, 7, 40, 141, 142, 143, 145, 146, 154 e 191, letti su Brocardi.it. La multa è il minimo previsto.';
export const BARRA = 2.6; // il muso dell'auto: metri fra il centro e la riga
export class Regole {
  constructor(C, T) { Object.assign(this, { C, T, conto: {}, ult: {}, fatti: new Map(), nR: 0 }); }
  // una sola segnalazione per manovra: finché la cosa continua non si ripete
  da(k, o = {}) { return { k, ...o }; }
  // G: il taxi. m: { ora, attraversa: gente sulle strisce [{ e, s, lat, vicino }], ingombro: c'è qualcosa davanti nella corsia }. Torna l'elenco di ciò che si è appena fatto
  passo(dt, G, m) {
    const { C, T } = this, z = G.z, e = z >> 1, L = C.len[e], s = G.s, S = z & 1 ? L - s : s, due = C.ver[e] === 3, avanti = G.v >= 0, mosso = abs(G.v) * dt, R = [], c = this.conto, inc = T.inIncrocio(e, S), sull = abs(G.lat) < T.hw(e) + 1, dritto = abs(G.th) < .55, vz = avanti ? z : z ^ 1;
    const da = (k, o) => { R.push({ k, x: G.x, y: G.y, ...o }); }, accumula = (k, si, di, ogni) => { if (!si) { if (c[k]) { c[k + '_'] = (c[k + '_'] || 0) + mosso; if (c[k + '_'] > 5) c[k] = c[k + '!'] = c[k + '_'] = 0; } return false; } c[k + '_'] = 0; c[k] = (c[k] || 0) + mosso; if (c[k] > di && !c[k + '!']) { c[k + '!'] = 1; return true; } if (ogni && c[k] > di + ogni) { c[k] = di; return true; } return false; };
    // ---- contromano e senso vietato
    if (!due && c.senso && C.puo(vz)) c.senso = max(0, c.senso - mosso); // chi manovra avanti e indietro in un ingorgo non sta andando contromano: conta la strada netta
    const contro = !due && !C.puo(vz) && !inc && sull && dritto && G.oltre < 1; if (accumula('senso', contro, avanti ? 5 : 22, 160)) { const u = G.strada[G.strada.length - 1], p = G.strada[G.strada.length - 2]; if (this.invE === e && G.km - this.invK < 60) da('contromano', { che: 'Ci si è girati in una via a senso unico.' }); else da(p && u[1] < 14 && avanti ? 'senso' : 'contromano', p ? {} : { che: 'La via è a senso unico, dall’altra parte.' }); }
    const sin_ = due && C.w[e] >= 5.2 && G.lat < (C.w[e] < 6 ? -.95 : -.55) && dritto && !inc && sull && avanti && G.v > 1 && G.oltre < 1 && !m.ingombro; if (m.ingombro) c.contro = 0; if (accumula('contro', sin_, 13, 160)) da('contromano');
    // ---- linea continua: superata mentre si va lungo la via (girandosi, si segnala l'inversione)
    if (due && T.continua(e, S) && sull) { const l = G.lat; if (this.le === z && this.la > -.1 && l <= -.1) this.passata = { km: G.km, x: G.x, y: G.y, z }; this.le = z; this.la = l; } else this.le = -1;
    if (this.passata) { const p = this.passata; if (G.z === (p.z ^ 1) || abs(G.th) > 1.2 && G.z === p.z) { if (G.km - p.km > 12) this.passata = null; } else if (G.z === p.z ? G.lat < -.5 && abs(G.th) < .7 && G.km - p.km > 1.5 : G.km - p.km > 4) { this.passata = null; if (!(this.lk > G.km - 25)) { da('linea', { x: p.x, y: p.y }); this.lk = G.km; } } else if (G.lat > .3) this.passata = null; }
    // metri fatti davvero in avanti lungo ogni verso: una manovra per infilare una curva stretta non è un'inversione
    if (avanti && dritto && sull) { if (this.fz !== z) { this.fz = z; this.fatti.delete(z); if (this.fatti.size > 8) this.fatti.delete(this.fatti.keys().next().value); } this.fatti.set(z, (this.fatti.get(z) || 0) + mosso); }
    // ---- inversione e svolte: si guarda la strada fatta, quando si è ormai sicuri della via presa
    const U = G.strada, n = U.length, u = U[n - 1]; if (n !== this.nR || u !== this.uR) { this.nR = n; this.uR = u; this.daVedere = true; this.dovG = { x: G.x, y: G.y, S, e }; if (n > 1 && U[n - 2][0] === (u[0] ^ 1) && this.fatti.get(U[n - 2][0]) > 4) { this.invE = u[0] >> 1; this.invK = G.km; } }
    if (this.daVedere && avanti && G.km - u[2] > min(5, L * .6) && !inc && dritto && sull && !this.ambigua(G)) {
      this.daVedere = false; const p = U[n - 2]; if (p) {
        let A = p[0]; const nodo = C.da(z); for (let j = n - 2; j >= 0 && u[2] - (U[j + 1]?.[2] ?? u[2]) < 13; j--) if (U[j][0] === (z ^ 1)) { A = z ^ 1; break; } if (A === (z ^ 1)) { // girati sulla stessa via
          if (due && this.fatti.get(A) > 4) { const q = this.dovG, pe = this.perche(e, q.S); if (pe) da('inversione', { x: q.x, y: q.y, che: pe }); }
        } else if (C.al(A) === nodo && A >> 1 !== e && (p[3] || 0) > min(4, C.len[A >> 1] * .5) && this.fatti.get(A) > 3 && C.puo(A) && C.puo(z) && C.no.has((A >> 1) * C.n + e)) { const g = C.curva(A, z), t = T.nodo(nodo); da('svolta', { x: t.x, y: t.y, segno: abs(g) < .6 ? 'dritto' : g > 0 ? 'svoltaD' : 'svoltaS', che: abs(g) < .6 ? 'Qui un cartello obbliga a girare: dritto non si va.' : `Qui un cartello vieta di girare a ${g > 0 ? 'destra' : 'sinistra'}.` }); }
      }
    }
    // ---- fuori dalla strada
    const pie = G.fuori > 1 ? T.bordo(G.x, G.y, false, true) < 0 : false, qp = pie && accumula('pie', true, 5, 200); if (!pie) accumula('pie', false); if (qp) { const v = C.accanto(G.x, G.y, 12, e => !C.ver[e]); da(v && C.cl[v.e] < 7 ? 'chiusa' : 'pedonale'); }
    if (accumula('marc', G.fuori > 1 && !pie && !G.sotto && abs(G.v) > .4, 2.2, 90)) da('marciapiede');
    // ---- limite: cinque chilometri l'ora di tolleranza, come per gli apparecchi
    const lim = C.limite(e), ecc = G.kmh - lim; if (this.limE !== lim) { this.limE = lim; this.limT = 0; } this.limT += dt; c.vel = ecc > 5 && this.limT > 3 ? (c.vel || 0) + dt : max(0, (c.vel || 0) - dt * 2); if (c.vel > 1.1 && !c.velo) { c.velo = 1; c.vel = 2; da('velocita', { lim, euro: ecc <= 10 ? 42 : ecc <= 40 ? 173 : 543, che: `Il limite qui è ${lim}. Il contachilometri segnava ${Math.round(G.kmh)}.` }); } if (!c.vel) c.velo = 0;
    // ---- righe d'arresto
    const dopo = this.pz !== z && this.pz >= 0 && C.al(this.pz) === C.da(z) && this.pz >> 1 !== e; // la riga può stare proprio all'inizio del tratto
    if ((this.pz === z || dopo) && avanti) for (const q of T.arresti(z)) { if (dopo && q.t) continue; const f = s + BARRA, f0 = dopo ? this.ps - C.len[this.pz >> 1] + BARRA : this.ps + BARRA; if (q.t === 1 && f > q.s - 9 && f < q.s + 1.2) { const k = 'st' + z; if (this.stz !== k) { this.stz = k; this.stm = 99; } this.stm = min(this.stm, G.v); } if (f0 <= q.s && f > q.s && dritto && sull && G.lat > -1.2) { if (q.t === 0) { const [l, da_] = T.luce(q.n, q.f, m.ora); if (l === 'r' && da_ > .5 && G.v > .7) da('rosso'); } if (q.t === 1 && this.stz === 'st' + z && this.stm > .55) { this.att = { z, km: G.km, x: G.x, y: G.y }; } } }
    if (this.att) { if (G.v < .5 && G.km - this.att.km < 2) this.att = null; else if (G.km - this.att.km > 1.2) { da('stop', { x: this.att.x, y: this.att.y }); this.att = null; } }
    // ---- pedoni sulle strisce
    if (this.pz === z || avanti) for (const p of m.attraversa || []) { if (p.e !== e || p.visto) continue; const sc = z & 1 ? L - p.s : p.s, la = z & 1 ? -p.lat : p.lat; if (this.pz === z && this.ps + 2.2 <= sc && s + 2.2 > sc && G.v > .9 && abs(la - G.lat) < 2.7) { p.visto = true; if (!(this.pk > this.ora_ - 3)) { this.pk = this.ora_; da('pedoni'); } } }
    this.ora_ = m.ora; this.pz = z; this.ps = s; return R;
  }
  // dove due vie si staccano appena, si aspetta di capire quale si è presa
  ambigua(G) { for (const e of this.T.attorno(G.x, G.y).E) { if (e === G.e || !this.C.ver[e]) continue; const q = G.proietta(e); if (q.d < this.T.hw(e) + .3 && !q.oltre && abs(cos(G.a - q.a)) > .85) return true; } return false; }
  // perché qui non ci si può girare; '' se si può. S dal capo a
  perche(e, S) {
    const { C, T } = this, L = C.len[e]; if (T.continua(e)) return 'Qui c’è la linea continua: girandosi la si supera.'; for (const [n, d] of [[C.a[e], S], [C.b[e], L - S]]) { const q = T.nodo(n); if (q.incrocio && d < q.zona + VICINO) return 'Vicino a un incrocio non ci si gira.'; } if (T.piega(e, S, 12) > .6) return 'In curva non ci si gira.'; if (C.fl[e] & 1) return 'In galleria non ci si gira.'; return '';
  }
}
