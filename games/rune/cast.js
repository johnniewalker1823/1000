// Le persone di Pontalto: aspetto (js/attori.js), colore del nome. Le frasi stanno in testi.js.
export const CAST = [
  { id: 'tilde', n: 'Tilde', col: '#ffb27a', p: { f: 1, p: '#eab38c', h: '#a4552a', t: 'coda', a: 'tunica', c: '#a8653a', c2: '#efe0c4', oc: '#4d6b3a' }, passo: 13 },
  { id: 'corin', n: 'Corin', col: '#8fd0e8', p: { f: 0, p: '#f3cdaa', h: '#c9a05a', t: 'spettinati', a: 'tunica', c: '#4f7f93', c2: '#e9e4d6', oc: '#3f6f8a' }, passo: 13 },
  { id: 'selva', n: 'Selva', col: '#d9b0f0', p: { f: 1, p: '#e4b591', h: '#1d1a26', t: 'lunghi', a: 'tunica', c: '#4d3f73', c2: '#e6dcec', oc: '#5a4a78' }, passo: 13 },
  { id: 'orsola', n: 'Orsola', col: '#f0d27a', p: { f: 1, eta: 63, p: '#e9bd9a', h: '#c8c4be', t: 'raccolti', a: 'tunica', c: '#6a2f3a', c2: '#e8d6a8', oc: '#4a3a2a' } },
  { id: 'falco', n: 'Falco', col: '#ff9a86', p: { f: 0, eta: 50, p: '#c98d63', h: '#2b211e', t: 'rasati', a: 'tunica', c: '#8a3a2a', c2: '#d9b98a', barba: 1, sp: 1.12, oc: '#3a2a1e' } },
  { id: 'viola', n: 'Viola', col: '#a6dc9a', p: { f: 1, eta: 44, p: '#8f5c3c', h: '#2a1a16', t: 'ricci', a: 'tunica', c: '#4a7a4f', c2: '#e4e6c8', oc: '#3a2418' } },
  { id: 'elio', n: 'Elio', col: '#cfd8ea', p: { f: 0, eta: 76, p: '#efcdb2', h: '#e8e6e2', t: 'stempiati', a: 'tunica', c: '#46587a', c2: '#dfe6f2', barba: 1, oc: '#c9d6de' } },
  { id: 'lothar', n: 'Lothar', col: '#e6e0ff', p: { f: 0, eta: 27, p: '#ead0bd', h: '#1b1822', t: 'mossi', a: 'tunica', c: '#cfd3de', c2: '#5a5480', oc: '#6a78a8' } },
];
export const PER = Object.fromEntries(CAST.map(x => [x.id, x])), AMICI = ['tilde', 'corin', 'selva'];
// nel primo anno hanno dodici anni, nell’ultimo diciannove
export const aspetto = (id, anno) => { const x = PER[id]; return x.passo ? { ...x.p, eta: 11 + anno, sp: .8 + anno * .03 } : x.p; };
