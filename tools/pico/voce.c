#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "picoapi.h"
#include "picoapid.h"
#define EX(n) __attribute__((export_name(#n)))
static unsigned char *D[2]; static int N[2]; static void *mem; static pico_System sy; static pico_Resource ra, rs; static pico_Engine en;
FILE *apri_mem(const char *n) { int i = strstr(n, "sg") ? 1 : 0; return D[i] ? fmemopen(D[i], N[i], "rb") : 0; }
EX(prendi) void *prendi(int n) { return malloc(n); }
EX(lascia) void lascia(void *p) { free(p); }
EX(dati) void dati(int i, unsigned char *p, int n) { D[i] = p; N[i] = n; }
EX(avvia) int avvia(void) { pico_Char ta[200], sg[200]; int r; mem = malloc(2500000); if ((r = pico_initialize(mem, 2500000, &sy))) return r; if ((r = pico_loadResource(sy, (pico_Char *)"ta.bin", &ra))) return r; if ((r = pico_loadResource(sy, (pico_Char *)"sg.bin", &rs))) return r; pico_getResourceName(sy, ra, (char *)ta); pico_getResourceName(sy, rs, (char *)sg); pico_createVoiceDefinition(sy, (pico_Char *)"V"); pico_addResourceToVoiceDefinition(sy, (pico_Char *)"V", ta); pico_addResourceToVoiceDefinition(sy, (pico_Char *)"V", sg); return pico_newEngine(sy, (pico_Char *)"V", &en); }
/* sintetizza t (utf8, con 0 finale) in out; restituisce i campioni a 16 kHz */
EX(dici) int dici(const char *t, short *out, int maxn) { int rem = strlen(t) + 1, n = 0; short b[64]; pico_Int16 pu, ge, ty; pico_resetEngine(en, PICO_RESET_SOFT); while (rem) { if (pico_putTextUtf8(en, (pico_Char *)t, rem, &pu)) return -1; rem -= pu; t += pu; int st; do { st = pico_getData(en, b, 128, &ge, &ty); if (st != PICO_STEP_BUSY && st != PICO_STEP_IDLE) return -2; if (ge && n + ge / 2 < maxn) { memcpy(out + n, b, ge); n += ge / 2; } } while (st == PICO_STEP_BUSY); } return n; }
