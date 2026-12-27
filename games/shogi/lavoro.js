// Il filo dei calcoli degli scacchi giapponesi: lo stesso dei cinesi, con altre regole.
import { Motore } from './motore.js';
import { servi, linea } from '../xiangqi/filo.js';
servi(Motore); export const { chiedi, smetti } = linea(Motore, new URL('./lavoro.js', import.meta.url));
