// Le frasi: conduttore asciutto, concorrenti ognuno con il suo modo di cominciare.
import { GENTE, nome, colore } from './gente.js';
import { PROVE } from './prove.js';
export const COND = { n: 'Ruggero Alba', a: { eta: 57, h: '#8d8680', t: 'ordinati', a: 'cappotto', c: '#2f3b4a', c2: '#e9e2d2' } };
export const N = id => `<b style="color:${colore(id)}">${nome(id)}</b>`;
const pick = (L, k) => L[Math.abs(k | 0) % L.length], vo = (i, k) => pick(GENTE[i].vo, k);
export const ARRIVO = [
  'Porto. Qui comincia il viaggio. Uno di questi viaggiatori è pagato per farlo andare male.', 'Valle del Douro. Bel panorama, brutte notizie: stasera qualcuno torna a casa.', 'Serra da Estrela. Millenovecento metri di quota. Portate la giacca e tenete gli occhi aperti.', 'Coimbra. Città di studenti. Stasera si studia una persona sola.',
  'Nazaré. Le onde qui fanno paura. La talpa meno, e infatti è ancora qui.', 'Évora. Muri bianchi, gente sospetta.', 'Alentejo, le miniere. Siete rimasti in pochi. Una persona finge da tre settimane.', 'Capo San Vincenzo. La strada finisce. Anche le scuse.'];
export const PRESE = { casse: ['La cassa arriva intera.', 'La cassa è persa.'], voce: ['Le due lavagne sono uguali.', 'Le due lavagne sono diverse. Chi ha sbagliato, chi parlava o chi ascoltava?'], bivio: ['Strada giusta.', 'Strada chiusa: si torna indietro.'], ponte: ['L’asse è a posto? Lo dirà il collaudo.', 'L’asse è a posto? Lo dirà il collaudo.'], codice: ['Il cassetto si apre.', 'La cifra è sbagliata: il cassetto resta chiuso.'], mercato: ['Spesa giusta.', 'Così la spesa non vale.'], stanza: ['L’oggetto è sullo scaffale. Al posto giusto?', 'L’oggetto è sullo scaffale. Al posto giusto?'], buio: ['Due pietre nel carrello.', 'Nel carrello non c’è solo roba buona.'], secchi: ['L’acqua è passata.', 'Se n’è persa troppa.'], buste: ['Esce, e non dice niente.', 'Esce, e non dice niente.'], stadera: ['Peso esatto.', 'Il peso non torna.'], cieca: ['Un passo buono.', 'Così non va. Ha sbagliato chi parlava o chi camminava?'] };
const NEUTRE = ['ho sbagliato e basta. Capita.', 'non ho una scusa. Mi dispiace.', 'credevo di aver fatto bene, giuro.', 'ero nel pallone, non c’è altro.'];
export function frase(s, d) {
  const i = d.i, k = d.t * 7 + (d.mi || 0) + i.length * 3, v = vo(i, k);
  if (d.k === 'sosp' || d.k === 'alleato') return d.x === 'tu' ? `${v} se devo dirla tutta, tengo d’occhio te.` : pick([`${v} per me è ${N(d.x)}. Non mi torna.`, `${v} guardate ${N(d.x)}. Io non dico altro.`, `${v} se dovessi scrivere un nome stasera, scriverei ${N(d.x)}.`], k + d.x.length);
  if (d.k === 'visto') { if (!d.x) return `${v} oggi non ho visto niente di strano. O non stavo guardando.`; const a = PROVE[s.prove[d.pi].k].arg; return d.e ? pick([`${v} nella prova ${a} ha sbagliato ${N(d.x)}. Ero lì.`, `${v} tieni d’occhio ${N(d.x)}: nella prova ${a} ha fatto perdere soldi, l’ho visto io.`], k) : `${v} nella prova ${a} ho guardato ${N(d.x)}. Tutto regolare.`; }
  if (d.k === 'conto') return `${v} ${d.x.startsWith('W:') ? `chiedi a ${N(d.x.slice(2))}: mi stava guardando.` : /^N\d$/.test(d.x) ? NEUTRE[+d.x[1]] : d.x}`;
  if (d.k === 'patto') return d.ok ? pick([`${v} va bene. Io ti dico quello che penso, tu fai lo stesso.`, `${v} ci sto. Ma se menti me ne accorgo.`], k) : pick([`${v} no, grazie. Gioco per conto mio.`, `${v} non ti conosco abbastanza.`], k);
  if (d.k === 'seme') return d.x === i ? `${v} stai accusando me? Buono a sapersi.` : d.ok ? pick([`${v} ${N(d.x)}? Ci avevo pensato anch’io.`, `${v} adesso che me lo fai notare…`], k) : pick([`${v} ${N(d.x)}? Non mi convince.`, `${v} e perché lo dici proprio a me?`], k);
  return '';
}
export const TRUFFA = { ombra: 'Aspettava di non avere nessuno addosso con gli occhi.', scudo: 'Sbagliava vicino a qualcun altro, o dove sbagliano tutti.', colpo: 'Rovinava poco, ma dove costava di più.' };
