import { Romanzo } from '../../js/romanzo.js'; import { eta } from '../../js/attori.js';
import storia, { voci } from './storia.js';
// le stesse persone nelle tre epoche: cambiano età, capelli e vestiti, non la faccia
const AT = { n: 'Attilio', nr: 'Аттилио', nz: '阿蒂', col: '#7fc4d9', h: '#33241b', oc: '#4a6f82', p: '#e6b48f' }, AG = { n: 'Agnese', nr: 'Аньезе', nz: '安妮', col: '#c9a7e0', f: 1, h: '#2a1a14', oc: '#4a3526' }, MA = { n: 'Marina', nr: 'Марина', nz: '玛丽娜', col: '#f29a8a', f: 1, h: '#5a2e1c', oc: '#4a6f82' }, NO = { n: 'Nora', nr: 'Нора', nz: '诺拉', col: '#ff8a8a', f: 1, h: '#b98242', oc: '#4f7f6a', p: '#f3cfb2' }, CO = { n: 'Corrado', nr: 'Коррадо', nz: '科拉多', col: '#d9b45a', h: '#8a5f34', oc: '#4f7f6a', p: '#efc6a6' }, ED = { n: 'Edoardo', nr: 'Эдоардо', nz: '爱德华', col: '#9ccf8a', h: '#7a5230', oc: '#4f7f6a' };
export const cast = {
  livia: { n: 'Livia', nr: 'Ливия', nz: '莉维亚', col: '#ffd166', f: 1, eta: 27, h: '#5a2e1c', t: 'mossi', a: 'maglione', c: '#c9a24a', g: '#34506b', oc: '#4a6f82' },
  agnese82: eta(AG, 82, { t: 'raccolti', a: 'cappotto', c: '#2b2f3a', c2: '#6d5a7a' }), agnese49: eta(AG, 49, { t: 'raccolti', a: 'vestito', c: '#4f5f86', c2: '#d9cdb4' }), agnese20: { ...AG, eta: 20, t: 'treccia', a: 'grembiule', c: '#5a6f86' },
  attilio53: eta(AT, 53, { t: 'corti', a: 'maglione', c: '#2f4a5e', barba: 1, cap: 'berretto' }), attilio24: { ...AT, eta: 24, t: 'spettinati', a: 'camicia', c: '#6c8a9a', g: '#4a3f36' },
  marina23: { ...MA, eta: 23, t: 'coda', a: 'vestito', c: '#e8e0d0', c2: '#c4707a' }, marina56: eta(MA, 56, { t: 'caschetto', a: 'camicia', c: '#eef0ec', g: '#3a4a56' }),
  nora21: { ...NO, eta: 21, t: 'mossi', a: 'vestito', c: '#b5343f' }, nora83: eta(NO, 83, { t: 'caschetto', a: 'cappotto', c: '#b5343f', c2: '#efe6d6' }),
  corrado25: { ...CO, eta: 25, t: 'riga', a: 'giacca', c: '#e4dac4', c2: '#f7f2e6', cr: '#33465a', g: '#cabd9f' }, corrado54: eta(CO, 54, { t: 'ordinati', a: 'giacca', c: '#3a4038', cr: '#7a2f38', baffi: 1 }), corrado87: eta(CO, 87, { t: 'stempiati', a: 'giacca', c: '#4a4038', cr: '#2b2b30', occ: 1 }),
  edoardo26: { ...ED, eta: 26, t: 'riga', a: 'giacca', c: '#38465c', cr: '#8a2f3a' }, elia: { n: 'Elia', nr: 'Элия', nz: '艾利', col: '#8fd1c0', eta: 28, h: '#4a2f1e', t: 'ricci', a: 'cappotto', c: '#5a6a50', c2: '#d9cdb4', oc: '#4f7f6a', occ: 1 } };
export default class extends Romanzo { constructor(api) { super(api, { storia, voci, cast }); } }
