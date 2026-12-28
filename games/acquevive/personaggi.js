// Chi nuota nelle stesse acque: nome, faccia, colore e carattere. Solo dati.
// fame quanto conta il cibo sparso · caccia quanto volentieri attacca · paura da quanto lontano si allontana da chi è più forte (1 = giusto)
// nasco 0-1 quanto cerca le piante · casa il luogo preferito, dove torna e per cui sceglie come evolvere
const f = (id, nome, c, che, k, p) => ({ id, nome, c, che, fame: 1, caccia: .7, paura: 1, nasco: .3, casa: null, ...k, p });
const t = (fem, eta, seme, sk, forma, cap, ca, oc, bo, so, na, x = {}) => ({ f: fem, eta, seme, tr: { sk, forma, cap, ca, oc, bo, so, na, le: '', ex: '', len: false, ba: '', ...x } });
export const CARATTERI = [
  f('dora', 'Dora', '#e2683c', 'Resta sulla barriera e si nasconde fra le piante.', { caccia: .5, nasco: .9, casa: 'barriera' }, t(true, 36, 141, 1, 'tonda', 'ricci', '#3b2619', 'tondi', 'sorriso', 'arco', 'piccolo')),
  f('bruno', 'Bruno', '#3f7fd0', 'Attacca chiunque gli sembri alla portata.', { fame: .7, caccia: 1.4, paura: .7, casa: 'mare' }, t(false, 41, 142, 2, 'quadra', 'spazzola', '#1d1714', 'stretti', 'ghigno', 'folte', 'largo', { ba: 'pizzetto' })),
  f('viola', 'Viola', '#a24fd0', 'Scende nell’abisso appena può.', { caccia: .8, casa: 'abisso' }, t(true, 24, 143, 0, 'punta', 'caschetto', '#5a2a6b', 'grandi', 'dritta', 'sottili', 'punta')),
  f('ettore', 'Ettore', '#2b9a62', 'Vive nel fiume: conosce ogni canna.', { caccia: .6, paura: 1.2, nasco: .7, casa: 'dolce' }, t(false, 66, 144, 1, 'lunga', 'corona', '#e6e4df', 'giu', 'dritta', 'folte', 'gobba', { ba: 'baffi' })),
  f('sana', 'Sana', '#d69a1a', 'Mangia tanto, combatte poco.', { fame: 1.5, caccia: .3, paura: 1.4 }, t(true, 31, 145, 3, 'larga', 'trecce', '#1d1714', 'tondi', 'piena', 'arco', 'largo', { ex: 'orecchini' })),
  f('igor', 'Igor', '#5b7fa6', 'Il freddo gli piace: aspetta fra i ghiacci.', { caccia: 1, casa: 'ghiaccio' }, t(false, 52, 146, 0, 'quadra', 'riga', '#c3c0ba', 'stretti', 'dritta', 'unite', 'gobba', { ba: 'piena' })),
  f('chiara', 'Chiara', '#df4d86', 'Colpisce chi è già ferito.', { caccia: 1.1, paura: 1.1 }, t(true, 27, 147, 1, 'tonda', 'coda', '#b4481f', 'grandi', 'ghigno', 'dritte', 'piccolo', { len: true })),
  f('rocco', 'Rocco', '#a8622e', 'Non scappa quasi mai.', { caccia: 1.1, paura: .55 }, t(false, 45, 148, 2, 'larga', 'calvo', '#3b2619', 'giu', 'denti', 'folte', 'patata', { ba: 'piena' })),
  f('mei', 'Mei', '#1f9aa8', 'Prudente: guarda, aspetta, poi parte.', { caccia: .8, paura: 1.35, nasco: .6 }, t(true, 39, 149, 1, 'punta', 'corti', '#1d1714', 'stretti', 'sorriso', 'sottili', 'piccolo', { le: 'tondi' })),
  f('aldo', 'Aldo', '#7f8a1e', 'Ama la costa e le ali.', { caccia: .7, casa: 'costa' }, t(false, 58, 150, 0, 'lunga', 'corti', '#8f8a84', 'tondi', 'storta', 'arco', 'lungo', { le: 'quadri' })),
  f('luna', 'Luna', '#4a5fd6', 'Gira per il mare aperto e segue i branchi.', { fame: 1.2, caccia: .8, casa: 'mare' }, t(true, 19, 151, 4, 'tonda', 'onde', '#1d1714', 'grandi', 'denti', 'arco', 'largo', { len: true })),
  f('nico', 'Nico', '#c9483f', 'Rincorre anche quando non conviene.', { caccia: 1.5, paura: .8 }, t(false, 16, 152, 1, 'punta', 'ciuffo', '#a9713a', 'grandi', 'denti', 'sottili', 'punta', { ex: 'cerotto' })),
  f('teresa', 'Teresa', '#8a5a9c', 'Difende il suo angolo di abisso.', { caccia: .9, paura: .9, casa: 'abisso', nasco: .5 }, t(true, 71, 153, 0, 'larga', 'chignon', '#e6e4df', 'giu', 'sorriso', 'dritte', 'patata', { le: 'mezzi' })),
  f('omar', 'Omar', '#2f8f7a', 'Cambia acqua di continuo.', { fame: 1.1, caccia: .9 }, t(false, 33, 154, 3, 'lunga', 'ricci', '#1d1714', 'tondi', 'sorriso', 'unite', 'lungo')),
  f('frida', 'Frida', '#c07a12', 'Sceglie sempre l’animale più svelto.', { caccia: 1, paura: 1, casa: 'mare' }, t(true, 48, 155, 0, 'quadra', 'riga', '#e0b45c', 'stretti', 'piena', 'dritte', 'punta')),
  f('pino', 'Pino', '#4f9a3a', 'Sta fermo fra le piante e salta fuori all’ultimo.', { fame: .8, caccia: 1, nasco: 1, casa: 'dolce' }, t(false, 29, 156, 1, 'larga', 'spazzola', '#7a4a22', 'tondi', 'storta', 'folte', 'patata', { len: true })),
];
