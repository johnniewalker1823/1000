import { Motore } from './motore.js'; import { servi, linea } from './filo.js';
servi(Motore); export const { chiedi, smetti } = linea(Motore, new URL('./lavoro.js', import.meta.url));
