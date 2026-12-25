import { Sentire } from '../../js/sentire.js';
import { PROVE } from './prove.js';
// quando entra ogni prova nel «po' di tutto» (i posti nello spazio no: servono le cuffie)
const DA = { ritmi: 1, file: 1, melodie: 1, curve: 1, silenzio: 1, accordi: 4, scalini: 5, strati: 6, intreccio: 8 };
export default class extends Sentire {
  get via() { return 3; } get quante() { return 12; }
  prova(l) { const r = this.r; if (PROVE[this.modo]) return PROVE[this.modo](r, l); if (!this.giro?.length) this.giro = r.shuffle(Object.keys(DA).filter(k => l >= DA[k])); return PROVE[this.giro.pop()](r, l); }
  pag_fig(c, e) { const h = super.pag_fig(c, e); return e ? h.replace(/<p style="margin:0">([^<]*)<\/p>(?=<div class="fondo giu">)/, () => this.dopoSuoni(c)) : h; }
}
