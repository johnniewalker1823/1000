// Rumori di casa, fatti al momento. Niente musica: legno, passi, nocche, un soffio.
import { rumore, continuo } from '../../js/rumori.js';
export class Suoni {
  constructor(G) { this.G = G; this.fondo = null; this.n = 0; this.prox = 0; }
  colpo(v = .5, lato = .3) { rumore('cavallo', v, .75, lato); rumore('passo', v * .7, 1.4, lato); }
  fa(k) {
    const G = this.G, dopo = (t, f) => G.after(t, f); if (k === 'colpi3') for (const t of [0, .42, .84, 3, 3.42, 3.84]) dopo(t, () => this.colpo(t > 2 ? .35 : .55, .45)); else if (k === 'risposta') for (const t of [.6, 1.02, 1.44]) dopo(t, () => this.colpo(.5, .5)); else if (k === 'miei') for (const t of [0, .4]) dopo(t, () => this.colpo(.6, -.2));
    else if (k === 'trascina') { for (let i = 0; i < 4; i++) dopo(i * 1.5, () => this.soffio(.10, 210, 1.05)); for (let i = 0; i < 4; i++) dopo(i * 1.5 + .95, () => rumore('porta', .16, .6, .3)); dopo(6.1, () => this.colpo(.4)); }
    else if (k === 'ronzio') this.tono(98, .022, 4.5); else if (k === 'fruscio') this.soffio(.05, 1500, 3.5); else if (k === 'maniglia') { rumore('ferro', .25, .5, .4); dopo(.5, () => rumore('porta', .22, .8, .4)); } else if (k === 'mazzetta') for (const t of [0, .9, 1.8]) dopo(t, () => { rumore('pugno', .8, .7); rumore('ferro', .4, .7); dopo(.2, () => rumore('passo', .6, 1.6)); }); else if (k === 'porta') rumore('porta', .5);
    else if (k === 'gradino') { rumore('passo', .6, .8 + (this.n++ % 2) * .15); if (this.n % 5 === 0) rumore('porta', .12, 1.6); } else if (k === 'metro') { rumore('ferro', .2, 1.3); this.soffio(.03, 4200, .3); } else if (k === 'foto') { rumore('tic', .7); G.after(.09, () => rumore('tic', .5, .8)); } else if (k === 'gesso') this.soffio(.06, 3600, .22); else if (k === 'si') { G.play('pluck', 74, 0, .3, .35); G.play('pluck', 81, G.ct + .09, .4, .3); } else if (k === 'no') G.play('pluck', 45, 0, .35, .4); else if (k === 'pagina') this.soffio(.05, 2600, .16); else if (k === 'voce') this.voce();
  }
  soffio(v, f, d) { const c = continuo('rumore', 0, f); c.set(v); this.G.after(d * .7, () => c.set(0)); this.G.after(d + .3, () => c.via()); (this.accesi ??= new Set()).add(c); this.G.after(d + .4, () => this.accesi.delete(c)); }
  tono(f, v, d) { const c = continuo('sine', f, 900); c.set(v); (this.accesi ??= new Set()).add(c); this.G.after(d, () => c.set(0)); this.G.after(d + .4, () => { c.via(); this.accesi.delete(c); }); }
  // qualcuno che parla dall'altra parte: si sentono la cadenza e il timbro, non le parole
  voce() { let t = 0; for (let i = 0; i < 9; i++) { const d = .1 + (i * 7 % 5) * .035; this.G.after(t, () => { this.tono(118 + (i * 13 % 7) * 9, .03, d); this.soffio(.03, 700 + (i * 5 % 4) * 240, d); }); t += d + .07 + (i % 4 === 3 ? .22 : 0); } }
  // l'aria della casa: di notte si sente
  clima(notte, now) { if (notte && !this.fondo) { this.fondo = continuo('rumore', 0, 170); this.fondo.set(.055); this.prox = now + 5; } if (!notte && this.fondo) { this.fondo.via(); this.fondo = null; } if (this.fondo) { this.fondo.set(.05 + Math.sin(now * .5) * .02, 1 + Math.sin(now * .23) * .2); if (now > this.prox) { this.prox = now + 7 + Math.random() * 9; Math.random() < .5 ? rumore('porta', .1, 1.3 + Math.random() * .6, Math.random() * 1.6 - .8) : rumore('passo', .16, .5, Math.random() * 1.6 - .8); } } }
  via() { this.fondo?.via(); this.fondo = null; this.accesi?.forEach(c => c.via()); }
}
