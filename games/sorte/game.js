import { Partita, Motore, bt, da, a, VAL, PED, CAV, ALF, TOR, DON, RE, LET, clamp } from '../../js/scacchiera.js';
// Due eserciti estratti a sorte. Il grado dice quanto la sorte è contraria: sale vincendo, scende perdendo.
const NOMI = ['Bruno', 'Ines', 'Tullio', 'Elsa', 'Nando', 'Carla', 'Dino', 'Marta', 'Gino', 'Rosa'];
// forza totale dei due eserciti (senza re) per grado: da 1,6 volte la nostra a metà
const rap = g => 1.55 * .93 ** (g - 1);
// sparsi: i pezzi, pedoni compresi, capitano ovunque sulle due file; altrimenti i più deboli stanno davanti
function esercito(r, tot, sparsi) { const pz = [PED, PED, PED, PED, CAV, ALF, TOR, CAV, ALF, TOR, DON]; let E = Array.from({ length: 15 }, () => r.pick(pz)), som = () => E.reduce((s, k) => s + VAL[k], 0); for (let i = 0; i < 900 && Math.abs(som() - tot) > 60; i++) { const j = r.int(0, 14), k = r.pick(pz), d = som() - tot; if (Math.abs(d + VAL[k] - VAL[E[j]]) < Math.abs(d)) E[j] = k; } if (sparsi) E = r.shuffle(E); else E.sort((x, y) => VAL[y] - VAL[x]); const die = r.shuffle(E.slice(0, 7)), dav = r.shuffle(E.slice(7)); die.splice(4, 0, RE); return [die, dav]; }
export default class extends Partita {
  constructor(api) { super(api); this.avvia(); }
  get chiave() { return 'partita:' + (this.api.opt.pedoni || 'sparsi'); }
  nuova() {
    const g = this.api.load('grado') || 1, r = this.r, base = 3900, sp = this.api.opt.pedoni !== 'davanti'; for (let k = 0; k < 60; k++) { const [d1, a1] = esercito(r, base * Math.min(1.25, rap(g)) / Math.max(1, rap(g) / 1.25), sp), [d2, a2] = esercito(r, base * Math.min(1.25, 1 / rap(g)), sp), f = p => p.map(x => LET[x]).join(''), fen = `${f(d2).toLowerCase()}/${f(a2).toLowerCase()}/8/8/8/8/${f(a1)}/${f(d1)} w - -`, M = new Motore(fen); // nessuno dei due può dare matto o prendere pezzi subito
      const v = M.analizza({ ms: 60 })[0]?.v ?? 0; M.passa(); const w = M.scacco(-1) || M.scacco(1) ? 1 : M.genera(true).length; M.ripassa(); if (!M.scacco() && !M.scacco(-1) && !M.genera(true).length && !w && Math.abs(v) < 9000 || k === 59) return this.comincia({ f0: fen, g, n: r.pick(NOMI), u: 'neutro' }); } }
  forza() { const g = this.s.g; return { prof: Math.min(9, 2 + Math.floor(g / 3)), err: Math.max(2, 34 - g * 3), svista: Math.max(0, .09 - g * .012), ms: clamp(100 + g * 60, 100, 900) }; }
  fatta(m, chi, x) { this.s.u = this.M.scacco() ? chi > 0 ? 'stupore' : 'ghigno' : x ? chi > 0 ? 'male' : 'sicuro' : 'neutro'; }
  finita() { const s = this.s, g = s.g, n = clamp(g + s.fin.v, 1, 15); if (!s.tolte || s.fin.v < 1) this.api.save('grado', n); s.dopo = s.tolte && s.fin.v > 0 ? g : n; s.u = s.fin.v > 0 ? 'male' : 'ride'; }
  bil() { const b = this.M.b; let v = 0, w = 0; for (let s = 0; s < 128; s++) if (!(s & 0x88)) { const p = b[s]; if (p > 0) v += VAL[p]; else w += VAL[-p]; } return [v, w]; }
  html() { const s = this.s, f = s.fin, [v, w] = this.bil(), t = v + w || 1; const bar = `<div aria-label="Forza dei due eserciti" style="display:flex;height:26px;border-radius:7px;overflow:hidden;font-weight:700;font-size:15px;line-height:26px"><span style="width:${v / t * 100}%;background:#f3e8cf;color:#17201f;padding-left:9px;transition:width .3s">Tu ${Math.round(v / 100)}</span><span style="flex:1;background:#3a3431;text-align:right;padding-right:9px">${Math.round(w / 100)} ${s.n}</span></div>`;
    const su = this.striscia(s.n, { u: this.pensando && !f ? 'pensa' : s.u, t: !f && !this.mio, d: `Grado ${s.g} di 15` }); if (!f) return this.campo(su, bar + this.mosseScritte() + this.tastiPartita()); const [a1, b1] = this.comeFinita(); return this.campo(su, `${bar}<h3>${a1}</h3><p>${b1}. ${s.dopo > s.g ? `Passi al grado ${s.dopo}: la sorte sarà un po’ più contraria.` : s.dopo < s.g ? `Torni al grado ${s.dopo}.` : f.v > 0 && s.tolte ? 'Con mosse riprese il grado non sale.' : `Resti al grado ${s.g}.`}</p><div class="fondo giu"><div class="g2">${bt('Altri eserciti', 'ancora', '', { c: 'c y' })}${bt('Finisci', 'esci', '', { c: 'c' })}</div></div>`); }
  a_ancora() { this.s = this.nuova(); this.apri(); }
  a_esci() { const s = this.s, v = s.fin.v; this.score = s.dopo * 100 + (v > 0 ? 50 : 0); this.fine(v > 0 ? 3 : v ? 1 : 2, [['Grado', s.dopo], ['Mosse', Math.ceil(s.H.length / 2)]], this.comeFinita()[0]); }
  mossa() { return this.s.fin ? ['esci'] : ['nulla']; }
}
