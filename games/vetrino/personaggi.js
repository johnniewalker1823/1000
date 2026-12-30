// Chi nuota nello stesso vetrino: nome, faccia, colore e carattere. Solo dati.
// Il carattere, con numeri che testa.js capisce:
//  fame      quanto conta il cibo sparso              caccia   quanto volentieri insegue chi è più piccolo
//  paura     da quanto lontano si allontana da chi è più grande (1 = giusto)
//  scatto    0-1 quanto volentieri si divide per prendere qualcuno        fretta  0-1 si divide anche senza una preda, per mangiare di più
//  riparo    0-1 quanto resta vicino ai corpi spinosi    tana  1 = fa la guardia a un angolo
//  dispetto  0-1 quanto volentieri nutre un corpo spinoso per lanciarlo addosso a chi è grande
// tr: i tratti della faccia (js/ritratti.js, stile ritagli di carta)
const f = (id, nome, c, che, k, p) => ({ id, nome, c, che, fame: 1, caccia: .5, paura: 1, scatto: .3, fretta: 0, riparo: 0, tana: 0, dispetto: 0, ...k, p });
const t = (fem, eta, seme, sk, forma, cap, ca, oc, bo, so, na, x = {}) => ({ f: fem, eta, seme, tr: { sk, forma, cap, ca, oc, bo, so, na, le: '', ex: '', len: false, ba: '', ...x } });
export const CARATTERI = [
  f('ines', 'Ines', '#3f8fe0', 'Mangia in pace e si allontana presto da chi è grande.', { caccia: .2, paura: 1.6, scatto: .1 }, t(true, 58, 41, 1, 'tonda', 'corti', '#c3c0ba', 'tondi', 'sorriso', 'arco', 'piccolo', { le: 'tondi' })),
  f('tito', 'Tito', '#e2572b', 'Vede una preda e parte. Poi si guarda attorno.', { fame: .7, caccia: 1.3, paura: .7, scatto: .8 }, t(false, 34, 42, 2, 'quadra', 'spazzola', '#1d1714', 'stretti', 'ghigno', 'folte', 'largo')),
  f('zoe', 'Zoe', '#d63f8c', 'Si divide in fretta, anche quando non serve.', { caccia: .8, paura: .85, scatto: .7, fretta: 1 }, t(true, 19, 43, 0, 'punta', 'coda', '#b4481f', 'grandi', 'denti', 'sottili', 'piccolo', { len: true })),
  f('olmo', 'Olmo', '#6d7f1d', 'Resta vicino ai corpi spinosi: lì sotto chi è grande non lo prende.', { caccia: .4, paura: 1.2, riparo: 1 }, t(false, 63, 44, 1, 'lunga', 'corona', '#e6e4df', 'giu', 'dritta', 'folte', 'gobba', { ba: 'lunga' })),
  f('greta', 'Greta', '#7b52d6', 'Fa la guardia a un angolo e prende chi ci finisce dentro.', { caccia: .9, paura: .9, scatto: .5, tana: 1 }, t(true, 45, 45, 0, 'quadra', 'caschetto', '#e0b45c', 'stretti', 'dritta', 'dritte', 'punta')),
  f('samir', 'Samir', '#159a86', 'Paziente: si mette fra la preda e il bordo, e aspetta a scattare.', { caccia: 1, paura: 1.15, scatto: .35 }, t(false, 39, 46, 3, 'lunga', 'ricci', '#1d1714', 'tondi', 'sorriso', 'unite', 'lungo', { ba: 'pizzetto' })),
  f('lucia', 'Lucia', '#c98a12', 'Segue il cibo più fitto e non bada agli altri.', { fame: 1.6, caccia: .25, paura: .8, scatto: .1 }, t(true, 28, 47, 1, 'larga', 'ricci', '#3b2619', 'grandi', 'piena', 'arco', 'patata', { ex: 'orecchini' })),
  f('pavel', 'Pavel', '#4a5f8a', 'Nutre i corpi spinosi e li lancia contro chi è cresciuto troppo.', { caccia: .5, paura: 1.1, riparo: .5, dispetto: 1 }, t(false, 51, 48, 0, 'quadra', 'riga', '#8f8a84', 'giu', 'storta', 'dritte', 'gobba', { ba: 'baffi', le: 'quadri' })),
  f('amina', 'Amina', '#b0369e', 'Cresce con calma, poi dà la caccia ai più grandi fra i piccoli.', { fame: 1.1, caccia: .75, paura: 1.3, scatto: .5 }, t(true, 33, 49, 4, 'tonda', 'trecce', '#1d1714', 'tondi', 'sorriso', 'arco', 'largo', { ex: 'fascia' })),
  f('leo', 'Leo', '#1fa04a', 'Sempre in movimento, scappa e ritorna.', { caccia: .9, paura: .75, scatto: .55, fretta: .35 }, t(false, 17, 50, 1, 'punta', 'ciuffo', '#a9713a', 'grandi', 'denti', 'sottili', 'punta', { len: true, ex: 'cerotto' })),
  f('irma', 'Irma', '#8c5a3c', 'Non corre rischi: conta di arrivare in fondo.', { caccia: .1, paura: 1.9, riparo: .4, scatto: 0 }, t(true, 74, 51, 0, 'larga', 'chignon', '#e6e4df', 'giu', 'sorriso', 'sottili', 'patata', { le: 'mezzi' })),
  f('otto', 'Otto', '#c23a3a', 'Grosso e sicuro: tiene il centro e fa scappare tutti.', { caccia: 1.1, paura: .6, scatto: .4 }, t(false, 47, 52, 2, 'larga', 'calvo', '#3b2619', 'stretti', 'ghigno', 'folte', 'patata', { ba: 'piena' })),
  f('nadia', 'Nadia', '#2a9cc4', 'Aspetta un corpo spinoso fra sé e gli altri, poi scatta.', { caccia: .8, paura: 1, scatto: .6, riparo: .6 }, t(true, 41, 53, 3, 'lunga', 'onde', '#3b2619', 'stretti', 'piena', 'dritte', 'lungo')),
  f('elio', 'Elio', '#a06a00', 'Pensa solo a mangiare, ma quando è grande è difficile fermarlo.', { fame: 1.3, caccia: .6, paura: .7, scatto: .3, fretta: .2 }, t(false, 26, 54, 5, 'tonda', 'corti', '#1d1714', 'tondi', 'denti', 'arco', 'largo')),
  // chi va e viene: resta meno di un minuto, poi lascia il vetrino
  f('remo', 'Remo', '#5b7fa6', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 0.7, scatto: 0.4 }, t(false, 38, 61, 2, 'tonda', 'riga', '#3b2619', 'tondi', 'sorriso', 'dritte', 'largo')),
  f('vera', 'Vera', '#c4527a', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 0.3, paura: 1.4 }, t(true, 52, 62, 0, 'lunga', 'onde', '#8f8a84', 'giu', 'piena', 'arco', 'punta', { le: 'tondi' })),
  f('ugo', 'Ugo', '#7a8a2a', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, fame: 1.4, paura: 0.7 }, t(false, 66, 63, 1, 'larga', 'corona', '#c3c0ba', 'giu', 'sorriso', 'folte', 'patata', { ba: 'baffi' })),
  f('dina', 'Dina', '#d9772f', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 1.1, paura: 0.8, scatto: 0.6 }, t(true, 23, 64, 3, 'punta', 'ricci', '#1d1714', 'grandi', 'denti', 'arco', 'piccolo', { ex: 'orecchini' })),
  f('bruno', 'Bruno', '#4f6b5c', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 0.5 }, t(false, 44, 65, 4, 'quadra', 'spazzola', '#1d1714', 'stretti', 'dritta', 'folte', 'largo', { ba: 'pizzetto' })),
  f('celia', 'Celia', '#8a63b8', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, fame: 1.3, caccia: 0.4 }, t(true, 31, 66, 1, 'tonda', 'caschetto', '#b4481f', 'tondi', 'sorriso', 'sottili', 'piccolo', { len: true })),
  f('ivan', 'Ivan', '#b5483c', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 0.9, paura: 0.75 }, t(false, 29, 67, 0, 'lunga', 'ciuffo', '#e0b45c', 'grandi', 'storta', 'dritte', 'lungo')),
  f('mina', 'Mina', '#2f8f83', 'Di passaggio: resta poco, poi lascia il vetrino.', { pas: 1, caccia: 0.2, paura: 1.7, riparo: 0.6 }, t(true, 70, 68, 2, 'larga', 'chignon', '#c3c0ba', 'giu', 'sorriso', 'sottili', 'gobba', { le: 'mezzi' })),
];
