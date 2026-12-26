// La strada più corta, un traguardo per volta: [fatto?, luogo, mossa, voci da scegliere]. Serve alle prove e al gioco che si gioca da solo.
import { Storia } from '../../js/avventura.js';
const copia = s => new Storia(s.G, structuredClone(s.s));
const f = k => s => s.h(k), p = (k, dove, mossa, ...voci) => [typeof k === 'string' ? f(k) : k, dove, mossa, voci];
export const soluzione = [
  p('canzone', 'taverna', ['parla', 'marinaio'], 'marinaio.canzone'), p('scambio', 'taverna', ['parla', 'marinaio'], 'marinaio.lampada'),
  p('martello', 'bottega', ['parla', 'tarr'], 'tarr.martelletto'), p('suono', 'torre', ['con', 'campana', 'martelletto']), p('cliente', 'vicolo', ['con', 'ismene', 'grimaldelli']), p('registro', 'vicolo', ['usa', 'registro'], 'registro.manca', 'registro.campana'),
  p('campana_tua', 'torre', ['parla', 'quill'], 'quill.copia', 'quill.ob1.canzone', 'quill.ob2.suono', 'quill.ob3.registro'),
  p('vuole', 'lowe', ['parla', 'hesper'], 'hesper.parete'), p('paralume_preso', 'lowe', ['usa', 'paralume']), p('tela_avuta', 'taverna', ['parla', 'perpetua'], 'perpetua.ritratto'), p('lampada_nuova', 'taverna', ['con', 'lampada', 'paralume']),
  p('lista', 'vicolo', ['parla', 'barnaby'], 'barnaby.lowe'), p('cozze_prese', 'molo', ['usa', 'cozze']), p(s => s.ha('azzurro') || s.h('q_azzurro'), 'vicolo', ['con', 'mortaio', 'cozze']),
  p('q_tela', 'vicolo', ['con', 'barnaby', 'tela']), p('q_cappello', 'vicolo', ['con', 'barnaby', 'cappello']), p('q_azzurro', 'vicolo', ['con', 'barnaby', 'azzurro']),
  p('chiodo', 'guardia', ['guarda', 'capitani']), p('posa', 'guardia', ['parla', 'grole'], 'grole.posa', 'grole.posa.albo'), p('appeso', 'lowe', ['con', 'hesper', 'ritratto']), p('denuncia', 'taverna', ['parla', 'perpetua'], 'perpetua.strillo'),
  p('salutare', 'giardino', ['parla', 'postino'], 'postino.oca'), p('convocare', 'giardino', ['parla', 'crane'], 'crane.dare'), p('dentro', 'giardino', ['usa', 'cancello'], 'cancello.saluto'), p('nome', 'giardino', ['guarda', 'clotilde']), p('penna_presa', 'giardino', ['usa', 'penna']),
  p('pane_preso', 'taverna', ['usa', 'pane']), p('voltato', 'guardia', ['parla', 'grole'], 'grole.timbro'), p('mollica_fatta', 'guardia', ['con', 'timbro', 'pane']), p('seppie', 'molo', ['parla', 'pescatore'], 'pescatore.seppie'), p(s => s.ha('inchiostro') || s.h('oca'), 'molo', ['usa', 'secchio']), p(s => s.ha('timbro') || s.h('oca'), '', ['unisci', 'mollica', 'inchiostro']),
  p(s => s.ha('modulo') || s.ha('citazione') || s.h('oca'), 'guardia', ['usa', 'moduli']), p(s => s.h('m_nome') || s.ha('citazione') || s.h('oca'), '', ['unisci', 'modulo', 'penna']), p(s => s.ha('citazione') || s.h('oca'), '', ['unisci', 'modulo', 'timbro']), p('oca', 'giardino', ['con', 'crane', 'citazione']),
  p(s => s.s.atto > 1, 'gilda', ['parla', 'ottoline'], 'cucchiaio.manica', 'cucchiaio.distrai', 'cucchiaio.oca', 'cucchiaio.chiedi'),
  p('polvere', 'tesoro', ['guarda', 'scaffali']), p('sabbia_presa', 'tesoro', ['usa', 'sacchi']), p('sabbia_sai', 'molo', ['con', 'pescatore', 'sabbia']), p('uovo_sai', 'molo', ['parla', 'pescatore'], 'pescatore2.barca'),
  p('uovo_fatto', 'molo', ['unisci', 'campana', 'martelletto'], 'colpi.sei'), p('barca', 'molo', ['con', 'pescatore', 'uovo']), p('lampada_sai', 'molo', ['usa', 'barca']), p('faro_spento', 'faro', ['unisci', 'campana', 'martelletto'], 'colpi.sei_faro'), p('brindisi', 'faro', ['parla', 'guardiano'], 'guardiano.visto'), p('bicchiere_preso', 'faro', ['usa', 'bicchiere']), p('barca_vista', 'faro', ['guarda', 'barca_finch']),
  p('osric', 'taverna', ['parla', 'maestro1'], 'osric.polvere'), p('cornelia', 'mercato', ['parla', 'maestro2'], 'cornelia.candelieri'), p('dunstan', 'molo', ['parla', 'maestro3'], 'dunstan.vetro'), p('agatha', 'gilda', ['parla', 'maestro4'], 'agatha.bottoni'),
  p('forme', 'giardino', ['parla', 'crane_g'], 'crane2.forme', 'crane2.capra'), p(s => s.ha('modulo') || s.ha('citazione') || s.h('crane_ok'), 'guardia', ['usa', 'moduli']), p(s => s.h('m_nome') || s.ha('citazione') || s.h('crane_ok'), '', ['unisci', 'modulo', 'penna']), p(s => s.ha('citazione') || s.h('crane_ok'), '', ['unisci', 'modulo', 'timbro']), p('crane_ok', 'giardino', ['con', 'crane_g', 'citazione']),
  p('hesper_ok', 'lowe', ['con', 'hesper', 'lettera_crane']), p('grole_ok', 'guardia', ['con', 'grole', 'lettera_lowe']), p('carta', 'vicolo', ['con', 'ismene', 'lettera_lowe']), p('colpevole', 'gilda', ['parla', 'ottoline'], 'ottoline2.accusa', 'accusa.finch'), p('serratura_sai', 'bottega', ['parla', 'tarr'], 'tarr2.studio'), p(s => s.s.atto > 2, 'mercato', ['vai', 'a_piazza']),
  p('oca_dorme', 'piazza', ['con', 'compagna', 'cappello']), p('dentro_palazzo', 'piazza', ['usa', 'servizio'], 'servizio.dorme'), p('vassoio', 'finch_cucina', ['usa', 'vassoi']), p(s => s.volte('barnaby3.ismene') || s.volte('barnaby2.ismene'), 'finch_sala', ['parla', 'barnaby'], 'barnaby3.ismene'), p('coppia_ismene', 'finch_sala', ['parla', 'ismene'], 'ismene3.barnaby'), p('coppia_hesper', 'finch_sala', ['parla', 'hesper'], 'hesper3.balla'), p('decreto', 'finch_sala', ['usa', 'decreto']), p('coppia_crane', 'finch_sala', ['parla', 'crane'], 'crane3.decreto'),
  p('studio', 'finch_galleria', ['usa', 'studio'], '*serratura'), p('in_cella', 'finch_studio', ['usa', 'forziere'], '*forziere'),
  p(s => s.h('notato') || !s.segreto, 'cella', ['guarda', 'giacca']), p(s => s.h('alla_finestra') || !s.segreto, 'cella', ['parla', 'perpetua'], 'perpetua5.finestra'), p(s => s.ha('chiave') || !s.segreto, 'cella', ['usa', 'giacca']),
  p('libero', 'cella', ['parla', 'grole'], 'grole5.ob1.chi', 'grole5.ob2.minestra', 'grole5.ob3.parlo'),
  p('crepata', 'piazza', ['parla', 'perpetua']), p('trenta', 'piazza', ['parla', 'ottoline'], 'ottoline4.trenta'), ...[['hesper', 'sotto'], ['grole', 'accanto'], ['crane', 'grole'], ['ismene', 'crane'], ['barnaby', 'ismene']].map(([a, b]) => p('c_' + a, 'piazza', ['parla', a], `conv.${a}.${b}`)),
  p('finita', 'piazza', ['unisci', 'campana', 'martelletto'], 'colpi.mezzogiorno', 'duello1.studio', 'duello2.lode', 'duello3.minestra', 'duello4.scuse', 'duello5.insieme', 'duello6.pagina', 'duello7.crepata'),
  p(s => !!s.s.finito, 'gilda', ['parla', 'ottoline'], 'finale.scelto'),
];
// la prossima voce da scegliere in un dialogo aperto; la prossima mossa se non ce n'è uno
export function voce(s, finale = 'resta') {
  const L = s.voci(), g = soluzione.find(x => !x[0](s)), M = s.s.menu; if (M === 'serratura') return 'serratura.' + ({ l: 'lungo', c: 'corto' })['llcccl'[(s.s.k || '').length]]; if (M === 'forziere') return 'forziere.' + ['campana', 'ritratto', 'oca'][(s.s.k || []).length]; if (M === 'finale') return 'finale.' + (L.some(x => x.b === 'finale.' + finale) ? finale : 'resta');
  for (const v of g?.[3] || []) { const o = L.find(x => x.b === v); if (o) return o.b; } return L.at(-1)?.b;
}
export const prossima = s => { const g = soluzione.find(x => !x[0](s)); return g && { dove: g[1], mossa: g[2] }; };
// la strada verso un luogo, uscita per uscita, e la prossima mossa
function strada(s, a) { const Q = [[s.s.scena]], V = new Set(Q[0]); while (Q.length) { const p = Q.shift(), t = copia(s); t.s.scena = p.at(-1); for (const [id, v] of Object.entries(t.uscite())) if (!V.has(v)) { V.add(v); const q = [...p, v]; if (v === a) return Object.entries((() => { const z = copia(s); return z.uscite(); })()).find(([, w]) => w === q[1])[0]; Q.push(q); } } if (a === 'tesoro' || a === 'faro') return null; }
export function guidata(s, finale) {
  if (s.s.menu) return ['voce', voce(s, finale)]; const g = prossima(s); if (!g) return null; if (g.dove && g.dove !== s.s.scena) { if (g.dove === 'tesoro' && s.s.scena === 'gilda') return ['usa', 'porta_tesoro']; if (g.dove === 'faro' && s.s.scena === 'molo') return ['usa', 'barca']; if (s.s.scena === 'finch_galleria' && g.dove === 'finch_studio') return ['usa', 'studio']; const u = strada(s, g.dove === 'tesoro' ? 'gilda' : g.dove === 'faro' ? 'molo' : g.dove); return u ? ['vai', u] : null; }
  return g.mossa[0] === 'unisci' ? ['unisci', g.mossa[1], g.mossa[2]] : g.mossa;
}
