// Le sedici piste montate in casa: ognuna una fila di pezzi veri («=1.3» è un rettilineo su misura). d: quanto è difficile, da 1 a 3.
export const STANZE = { salotto: 'Salotto', cucina: 'Cucina', cameretta: 'Cameretta', corridoio: 'Corridoio', garage: 'Garage', soffitta: 'Soffitta', terrazzo: 'Terrazzo', giardino: 'Giardino' };
export const PISTE = [
  { id: 'tappeto', nome: 'Giro del tappeto', stanza: 'salotto', d: 1, l: 'd8 dosso S45m S45m d8 S90s =1.3000 S90l =0.6000 S90s' },
  { id: 'poltrona', nome: 'La poltrona', stanza: 'salotto', d: 1, l: 'd8 scA S90m scB S90l S90m D90m D90m S90s S90s =0.8000 S90l =0.0800' },
  { id: 'piastrelle', nome: 'Bianche e nere', stanza: 'cucina', d: 1, l: 'd8 scB D90p d2 scA D90p D90m D90s S90s =0.1200 S90s =1.2000 D90m D90s' },
  { id: 'sgabelli', nome: 'Fra gli sgabelli', stanza: 'cucina', d: 2, l: 'd8 D90m scB scA D90s D90s d2 S90s D90m S90s S90s dosso D90s D90s =1.0600 D90l =0.7200' },
  { id: 'castello', nome: 'Il castello di cubi', stanza: 'cameretta', d: 2, l: 'd8 stretta S90s d8 giroD d8 S90m S90m d2 D90s d4 D90m S90s S90s =2.1000 S90s' },
  { id: 'trenino', nome: 'Il ponte alto', stanza: 'cameretta', d: 2, l: 'd8 S90m S90m su D90m giu D90m scB scA D90m D45m D90m d4 S90s =0.7985 S45m =1.1228 S90s' },
  { id: 'corsa', nome: 'Porta a porta', stanza: 'corridoio', d: 1, l: 'd8 scB dosso S45s D90s d4 S90s S90s scA S45s =2.7223 S90m =0.0828 S90s' },
  { id: 'chiavi', nome: 'Il mazzo di chiavi', stanza: 'corridoio', d: 3, l: 'd8 D90s scB D90m D45m stretta S90s doppio D45m d4 D90s scA D90m =1.2263 D45s S90s D45m' },
  { id: 'officina', nome: 'Officina', stanza: 'garage', d: 2, l: 'd8 scA S90s d4 stretta S90p d8 scB S90s S90m d8 D90s D90s d4 S90m =0.1200 S90s' },
  { id: 'banco', nome: 'Sotto il banco', stanza: 'garage', d: 3, l: 'd8 S90s S90s scA scB S45s D90s D45s d4 stretta D45s D45s D90s S90s d8 doppio D90s =1.4525 D90l =0.8875 D90s D90s' },
  { id: 'bauli', nome: 'Bauli e valigie', stanza: 'soffitta', d: 2, l: 'd8 S90s d8 dosso S90s d8 D90m D90s scA scB D90m d4 =0.7000 D90m =1.2000 S90m S90s' },
  { id: 'lucernario', nome: 'Il lucernario', stanza: 'soffitta', d: 3, l: 'd8 S90s stretta S90s S90m su d4 giu S90s S90s D90s doppio D45m D90s d4 D45m =1.6572 D90l =0.7600 D90s' },
  { id: 'gerani', nome: 'I gerani', stanza: 'terrazzo', d: 2, l: 'd8 scA D90p S45s d2 D90m scB D90m D90s d4 S90s S45m S90p d8 D90s =0.1292 D90s =2.2485 D90s' },
  { id: 'tramonto', nome: 'Ultimo sole', stanza: 'terrazzo', d: 3, l: 'd8 D90m d4 S90m S90l scA scB S90l S45l D45s stretta S90m d2 d8 giroS d8 D90s d4 D90s =1.2046 D90s =0.6754' },
  { id: 'prato', nome: 'Pista sul prato', stanza: 'giardino', d: 2, l: 'd8 S90m dosso S90m doppio scA S90m d2 scB S45l d8 D90m D90s D90m =0.9935 D45m =0.2258' },
  { id: 'grande', nome: 'La grande', stanza: 'giardino', d: 3, l: 'd8 D90s d2 d8 giroD d8 scB D90l d8 doppio D90m d2 su d4 giu D90p D90m scA D90m stretta D45l D90l =1.3556 D45m =1.9428' } ];
