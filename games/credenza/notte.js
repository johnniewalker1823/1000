// Le due notti da ricostruire: segni da mettere in fila, ore, casa di ognuno. Niente disegno qui: si prova tutto con node.
export const NOTTI = {
  // la notte di Oreste
  n1: { chi: 'oreste', ore: [21, 22, 1, 3], da: 'macina', segni: { porta: 'macina', fumo: 'seccatoio', suole: 'vasche', gelo: 'vasche' } },
  // la notte di Ines
  n2: { chi: 'ines', ore: [20, 21, 22, 23, 0], da: 'casa', segni: { forbici: 'spaccio', telefono: 'spaccio', stetoscopio: 'visite', chiave: 'seccatoio', orologio: 'macina' } }
};
export const OLIO = 3;
// chi smentisce la fila po alla tappa k, con quello che si è saputo di giorno (f)? Nome della riga da leggere, o null
export function intoppo(n, po, k, f) {
  const t = po[k];
  if (n === 'n1') { if (k === 0) return t === 'porta' ? null : 'i_porta'; if (t === 'gelo' && k < 3) return 'i_gelo'; if (k === 1 && t !== 'fumo') return 'i_fumo'; return null; }
  if (f.cd && (k === 0) !== (t === 'forbici')) return 'i_forbici';
  if ((k === 3) !== (t === 'telefono')) return 'i_telefono';
  if ((k === 2) !== (t === 'chiave')) return 'i_chiave';
  // Bruno ha visto lo stetoscopio al collo del dottore, quando Oreste è caduto
  if (f.collo && k === 2 && !po.slice(0, 2).includes('stetoscopio')) return 'i_stetoscopio';
  if (f.buio && (k === 4) !== (t === 'orologio')) return 'i_orologio';
  return null;
}
// prima tappa che non regge: { k, i } oppure null se la notte sta in piedi
export function regge(n, po, f) { for (let k = 0; k < po.length; k++) { const i = intoppo(n, po, k, f); if (i) return { k, i }; } return null; }
// quale delle scelte scritte nella storia: per Oreste 0 in fila; per Ines 0 lo stetoscopio prima della caduta, 1 dopo
export const esito = (n, po) => n === 'n1' ? 0 : po.indexOf('stetoscopio') < 2 ? 0 : 1;
