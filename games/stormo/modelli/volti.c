// I volti. Il cranio, la mandibola e i capelli sono scolpiti; occhi, sopracciglia, rughe e bocca sono dipinti sulla pelle, così si leggono anche a pochi punti.
// Uso: volti nome espressione(0-5, -1 = tutte le pose in fila) bocca(0 chiusa, 1 socchiusa, 2 aperta, 3 occhi chiusi) modo(0 dialogo 132x154, 1 casco 52x42, 2 mensa 84x100, 3 dietro il banco 64x76)
// espressioni: 0 serio, 1 ironico, 2 duro, 3 preoccupato, 4 arrabbiato, 5 commosso
#include "base.h"
typedef struct { const char *k; int pelle, cap, tuta, iride, fem, stile, barba; float lar, mas, men, zig, gua, naso, nl, occ, tilt, lab, sop, eta, collo, spa, ang; } Viso;
// lar cranio, mas mandibola, men mento, zig zigomi, gua guance, naso grandezza, nl larghezza del naso, occ occhi, tilt taglio, lab labbra, sop sopracciglia, spa spalle, ang da che parte guarda
enum { RASATO, CHIGNON, SPAZZOLA, CIUFFO, VELO, CALVO, RICCI, INDIETRO, AFRO, RIGA, BERRETTO, OCCHIALONI };
static Viso G[] = {
  {"bussola", PELLE1, LEGNO, BLU, VERDE, 1, CHIGNON, 0, .95, .80, .98, 1.0, .90, .88, .9, 1.06, .012, 1.0, .85, .15, .84, .90, .36},
  {"martello", PELLE1, NOTTE, ROSSO, BLU, 0, SPAZZOLA, 1, 1.06, 1.14, 1.03, .95, 1.06, 1.16, 1.2, .90, -.004, .82, 1.45, .3, 1.36, 1.26, -.34},
  {"quiete", PELLE3, NOTTE, VERDE, LEGNO, 1, RASATO, 0, .90, .80, 1.0, 1.2, .72, .96, 1.2, 1.04, .02, 1.35, .8, .35, .80, .92, .40},
  {"scintilla", PELLE1, SABBIA, RAME, BLU, 0, CIUFFO, 0, .92, .84, .93, .85, .88, .86, .95, 1.14, 0, .95, .95, 0, .80, .84, -.30},
  {"ventaglio", PELLE2, VIOLA, VIOLA, LEGNO, 1, VELO, 0, .93, .80, .95, 1.1, .95, 1.0, .95, 1.14, .022, 1.15, 1.15, .1, .85, .92, .34},
  {"zolla", PELLE1, FERRO, BRONZO, BLU, 0, CALVO, 2, 1.10, 1.16, 1.0, .95, 1.22, 1.28, 1.3, .86, -.016, .85, 1.4, .95, 1.4, 1.30, -.36},
  {"contralto", PELLE2, NOTTE, ROSSO, LEGNO, 1, RICCI, 0, .96, .88, .98, 1.08, 1.05, 1.02, 1.05, 1.08, .008, 1.25, 1.05, .4, .90, .98, .34},
  {"gesso", PELLE2, NOTTE, FERRO, BRONZO, 0, INDIETRO, 3, .88, .92, 1.12, 1.06, .72, 1.18, .92, .92, .006, .9, 1.2, .3, .90, 1.0, -.40},
  {"adeyemi", PELLE3, FERRO, NOTTE, LEGNO, 1, AFRO, 0, .98, .90, .97, 1.12, 1.06, 1.02, 1.25, 1.0, .0, 1.2, .95, .8, .95, 1.02, .32},
  {"brandt", PELLE1, FERRO, NOTTE, FERRO, 0, RIGA, 4, .96, 1.04, 1.08, 1.12, .70, 1.16, .95, .86, -.006, .75, 1.25, .9, 1.0, 1.08, -.32},
  {"osvaldo", PELLE1, LEGNO, SABBIA, LEGNO, 0, BERRETTO, 5, 1.12, 1.08, .92, .9, 1.38, 1.24, 1.4, .92, -.012, .9, 1.35, .75, 1.35, 1.22, .34},
  {"mila", PELLE1, RAME, RAME, VERDE, 1, OCCHIALONI, 0, 1.0, .96, .96, 1.06, 1.02, .98, 1.05, 1.0, .004, .95, 1.05, .5, 1.0, 1.0, -.34} };
static Viso *K; static int es, bo, modo, casco; static float apre;
static int SK, HA, TU, CO, SH, ME, EX, EX2, BE, VI;
// ---- che cosa fa ogni espressione: sopracciglia (dentro, fuori, arco, destra in più), palpebre (sopra, sotto), pendenza, angoli della bocca (sinistro, destro), larghezza, labbra strette, grinta
typedef struct { float bi, bo, ba, bd, ap, su, pe, cs, cd, la, st, gr; } Es;
static const Es ES[6] = { {0, 0, .035, 0, .92, 0, 0, .0, .0, 1, 1, 0}, {-.008, .018, .045, .045, .82, .35, 0, .045, .115, 1.12, .95, 0}, {-.05, .006, .022, 0, .72, .15, -.16, -.03, -.03, .94, .72, .6}, {.075, -.022, .012, 0, 1.12, 0, .16, -.045, -.045, .90, .95, 0}, {-.082, .035, .02, 0, .90, .25, -.34, -.055, -.055, 1.08, .8, 1}, {.085, -.03, .012, 0, .72, .22, .22, .025, .025, .96, .9, 0} };
static const Es *X;

static float testa(v3 p) {
  float s = fabsf(p.x), L = K->lar, M = K->mas, ab = apre * .42f; v3 q = V(s, p.y, p.z); float my = -.86f * K->men - ab;
  float d = ell(q, V(0, .40f, -.16f), V(.755f * L, .80f, .90f)); d = smin(d, ell(q, V(0, .02f, .12f), V(.60f * L, .80f, .70f)), .16f);
  d = smin(d, cap(q, V(.47f * M * L, -.40f - ab * .3f, -.02f), V(.15f * M, my + .02f, .46f), .15f, .13f), .20f); d = smin(d, ell(q, V(0, my, .50f), V(.17f * M, .13f, .15f)), .14f); d = smin(d, ell(q, V(0, -.45f, .32f), V(.38f * L, .42f, .44f)), .16f);
  d = smin(d, ell(q, V(.40f * L, -.10f, .47f), V(.20f, .12f, .19f * K->zig)), .16f); d = smin(d, sph(q, V(.31f * L, -.38f, .42f), .25f * K->gua), .18f); if (K->gua < .8f) d = smax(d, -ell(q, V(.52f * L, -.40f, .56f), V(.12f, .2f, .12f)), .16f);
  d = smin(d, cap(q, V(.05f, .235f, .80f), V(.42f * L, .245f, .60f), K->fem ? .055f : .078f, .06f), .14f); d = smax(d, -ell(q, V(.285f, .055f, .965f), V(.17f, .105f, .165f)), .11f); d = smin(d, ell(q, V(.285f, .045f, .665f), V(.155f, .125f, .155f)), .05f);
  if (K->gua > 1.2f) d = smin(d, ell(q, V(0, -.98f, .18f), V(.44f, .2f, .42f)), .16f); return d;
}
static float volto(v3 p) {
  float s = fabsf(p.x), n = K->naso, w = K->nl; v3 q = V(s, p.y, p.z); float d = testa(p); float off = !strcmp(K->k, "martello") ? .035f : 0; // naso rotto una volta
  d = smin(d, cap(V(p.x - off * ss(.2f, -.05f, p.y), p.y, p.z), V(0, .19f, .80f), V(0, -.17f, .90f + .10f * n), .042f, .072f * n), .10f); d = smin(d, ell(q, V(.088f * w * n, -.215f, .88f + .03f * n), V(.055f * n, .05f, .075f)), .05f);
  d = smin(d, ell(q, V(0, -.50f - apre * .2f, .745f), V(.24f, .15f, .13f)), .12f); float pro = .035f * (K->lab - .5f); d = smin(d, ell(q, V(0, -.465f + apre * .1f, .835f), V(.13f, .034f, .04f + pro)), .06f); d = smin(d, ell(q, V(0, -.545f - apre * .75f, .825f), V(.12f, .036f, .042f + pro)), .06f);
  float or = !strcmp(K->k, "scintilla") ? .1f : 0; if (K->stile != VELO) { v3 e = sub(q, V(.755f * K->lar + or * .5f, .0f, -.08f)); e = ry(e, .35f + or * 2); float o = ell(e, V(0, 0, 0), V(.05f, .19f + or * .3f, .115f)); o = smax(o, -ell(e, V(.05f, .02f, .02f), V(.035f, .11f, .06f)), .03f); d = smin(d, o, .04f); }
  d = smin(d, cap(p, V(0, -.62f, -.16f), V(0, -1.75f, -.30f), .355f * K->collo, .41f * K->collo), .10f); if (!K->fem) d = smin(d, ell(p, V(0, -1.12f, .20f), V(.05f, .09f, .06f)), .08f); return d;
}
// zona dei capelli: positiva dentro. yf fronte, base sulla nuca, basette
static float zona(v3 p, float yf, float tem, float yn, float bas) { float s = fabsf(p.x), n = (noise(V(p.x * 15, p.y * 5, p.z * 12)) - .5f) * .09f; float fr0 = p.y - (yf - tem * ss(.18f, .56f, s) * -1 - .9f * fmaxf(0, s - .42f)); float zf = p.y > .1f ? mixf(.12f, .5f, ss(.1f, .75f, p.y)) : mixf(.02f, .12f, ss(bas, .1f, p.y)); float lato = fminf(zf - p.z, p.y - (p.z < -.18f ? yn : bas)); return fmaxf(fr0, lato) + n; }
static float ciocche(v3 p) { return noise(V(p.x * 24, p.y * 5, p.z * 24)) * .6f + noise(V(p.x * 9, p.y * 2.5f, p.z * 9)) * .4f - .5f; }
static void capelli(v3 p, float base) {
  float s = fabsf(p.x), c = ciocche(p), t = 1e9, z, L = K->lar;
  switch (K->stile) {
    case RASATO: z = zona(p, .66f, .0f, -.42f, -.06f); t = base - mixf(-.03f, .014f, ss(-.02f, .10f, z)); break;
    case CHIGNON: z = zona(p, .70f, -.02f, -.52f, -.10f); t = base - mixf(-.05f, .062f + c * .02f, ss(-.02f, .13f, z)); t = smin(t, sph(p, V(-.10f, 1.28f, -.52f), .315f) - c * .05f, .06f); U(cap(p, V(-.36f, 1.05f, -.46f), V(.16f, 1.07f, -.40f), .05f, .05f), EX); t = fminf(t, cap(p, V(.60f * L, .44f, .40f), V(.68f * L, -.26f, .32f), .032f, .010f)); break;
    case SPAZZOLA: z = zona(p, .70f, .03f, -.35f, -.02f); { float al = .02f + .19f * ss(.62f, .98f, p.y); t = base - mixf(-.05f, al, ss(-.02f, .08f, z)); t = smax(t, p.y - 1.27f - p.z * .04f + c * .05f, .03f); } break;
    case CIUFFO: z = zona(p, .66f, .02f, -.40f, -.10f); t = base - mixf(-.05f, .075f + c * .10f + .06f * ss(.7f, 1.1f, p.y), ss(-.02f, .12f, z)); for (int i = 0; i < 9; i++) { float a = i * .42f - 1.7f, r = .42f + .12f * h1(i * 3.1f); v3 o = V(sinf(a) * .44f, .98f + .10f * cosf(a), .28f - .10f * i * .5f), e = add(o, V(sinf(a) * r * .9f + .10f, .26f + .20f * h1(i * 7.7f), .16f - i * .05f)); t = smin(t, cap(p, o, e, .13f, .012f), .06f); } t = smin(t, cap(p, V(.02f, .88f, .60f), V(.38f, .66f, .84f), .11f, .015f), .05f); break;
    case VELO: { float v = ell(p, V(0, .33f, -.14f), V(.90f * L, .98f, 1.02f)); v = smin(v, ell(p, V(0, -.72f, -.02f), V(.70f, .62f, .66f)), .34f); v = smin(v, cap(p, V(.0f, -1.2f, .10f), V(-.50f, -1.95f, .36f), .36f, .40f), .25f); float ap = ell(p, V(0, -.09f, .92f), V(.545f * L, .82f, .52f)); v = smax(v, -ap, .05f); float pi = sinf(p.y * 13 + p.x * 11 + sinf(p.x * 5) * 2 + p.z * 4); v += pi * .014f; t = v; float b = ell(p, V(0, .36f, -.10f), V(.80f * L, .87f, .97f)); b = smax(b, -ell(p, V(0, -.12f, .95f), V(.50f * L, .82f, .6f)), .03f); U(b, EX); break; }
    case CALVO: { z = fminf(.16f - p.z, fminf(p.y + .45f, .52f - p.y + fmaxf(0, -.2f - p.z) * .4f)) + (noise(V(p.x * 12, p.y * 6, p.z * 12)) - .5f) * .1f; t = base - mixf(-.05f, .10f + c * .07f, ss(-.02f, .16f, z)); break; }
    case RICCI: { z = zona(p, .69f, .01f, -.8f, -.2f); float r = noise(V(p.x * 6.5f, p.y * 6.5f, p.z * 6.5f)) - .5f + .4f * (noise(V(p.x * 14, p.y * 14, p.z * 14)) - .5f); t = base - mixf(-.06f, .20f + r * .16f, ss(-.02f, .22f, z)); float m = ell(V(s, p.y, p.z), V(.72f * L, -.28f, -.22f), V(.44f, .92f, .52f)); m = smax(m, p.z - .26f - (p.y > .2f ? .2f : 0), .1f); t = smin(t, m - r * .20f, .18f); t = smin(t, sph(p, V(-.34f, .92f, .22f), .36f) - r * .16f, .2f); break; }
    case INDIETRO: { z = zona(p, .76f, .03f, -.62f, -.08f); t = base - mixf(-.05f, .05f + .13f * ss(.55f, 1.05f, p.y) + sinf(p.x * 34) * .010f + c * .02f, ss(-.02f, .10f, z)); t = smin(t, cap(p, V(0, .30f, -.92f), V(0, -.70f, -.86f), .30f, .13f) - c * .06f, .14f); break; }
    case AFRO: { z = zona(p, .60f, .03f, -.40f, -.05f); float r = noise(V(p.x * 17, p.y * 17, p.z * 17)) - .5f; t = base - mixf(-.05f, .25f + r * .07f, ss(-.02f, .26f, z)); break; }
    case RIGA: { z = zona(p, .74f, .07f, -.36f, -.10f); float lato = p.x > .26f ? .06f : .15f; t = base - mixf(-.05f, lato * ss(.2f, .9f, p.y) + .035f + c * .035f - .04f * expf(-powf((p.x - .27f) / .03f, 2)), ss(-.02f, .11f, z)); break; }
    case BERRETTO: { z = zona(p, .5f, 0, -.45f, -.16f); t = base - mixf(-.05f, .07f + c * .06f, ss(-.02f, .12f, z)); t = smax(t, p.y - .52f, .03f); float b = ell(p, V(0, .50f, -.12f), V(.86f * L, .82f, 1.0f)); b = smax(b, .50f - p.y + p.z * .10f, .04f); U(b, EX); float o = fabsf(ell(p, V(0, .50f, -.12f), V(.88f * L, .84f, 1.02f))) - .035f; o = smax(o, fabsf(p.y - .60f - p.z * .10f) - .11f, .04f); U(o, EX2); break; }
    case OCCHIALONI: { z = zona(p, .66f, .0f, -.5f, -.1f); t = base - mixf(-.05f, .09f + c * .06f, ss(-.02f, .13f, z)); float m = ell(V(s, p.y, p.z), V(.70f * L, -.10f, -.10f), V(.20f, .56f, .42f)); t = smin(t, m - c * .08f, .16f); t = smin(t, cap(p, V(-.1f, .80f, .62f), V(-.50f, .46f, .66f), .09f, .05f) - c * .04f, .08f); v3 g = rx(sub(V(s, p.y, p.z), V(.27f, .83f, .72f)), -.62f); U(cilz(g, V(0, 0, 0), .235f, .10f, .05f), EX); U(cilz(g, V(0, 0, .045f), .175f, .075f, .03f), EX2); float f = fabsf(base - .13f) - .03f; f = smax(f, fabsf(p.y - .80f + (.6f - p.z) * .16f) - .07f, .03f); U(f, EX); break; }
  }
  if (t < 1e8f) U(t, HA);
}
static void barba(v3 p, float base) {
  float s = fabsf(p.x), c = ciocche(p); if (!K->barba || K->barba == 1) return; float boc = ell(V(p.x, p.y, 0), V(0, -.505f - apre * .35f, 0), V(.185f, .062f + apre * .7f, 1)); float z = -9, sp = .1f;
  if (K->barba == 2) { z = fminf(-.36f - p.y + 1.15f * fmaxf(0, s - .34f), p.z + .12f); z = fminf(z, .10f - p.y); z = fmaxf(z, fminf(.27f - s, fminf(-.31f - p.y, p.y + .46f))); sp = .075f + .13f * ss(-.5f, -1.0f, p.y); }
  if (K->barba == 3) { z = fminf(.24f - s, -.64f - p.y); z = fmaxf(z, fminf(.21f - s, fminf(-.335f - p.y + s * -.3f, p.y + .44f))); sp = .045f + .07f * ss(-.75f, -1.05f, p.y); }
  if (K->barba == 4) { z = fminf(.24f - s, fminf(-.325f - p.y - s * .35f, p.y + .455f + s * .35f)); sp = .065f; }
  if (K->barba == 5) { z = fminf(.36f - s, fminf(-.315f - p.y - s * .28f, p.y + .50f + s * .55f)); sp = .13f; }
  z = fminf(z, fminf(p.y + 1.16f, p.z - .02f + .5f * fmaxf(0, p.y + .75f))); if (z < -.2f) return; z += (noise(V(p.x * 18, p.y * 6, p.z * 14)) - .5f) * .05f; float t = base - mixf(-.05f, sp + c * .05f, ss(-.02f, .09f, z)); if (K->barba != 5) t = smax(t, -boc * .5f, .03f); U(t, BE);
}
static void corpo(v3 p) {
  float s = fabsf(p.x), S = K->spa; v3 q = V(s, p.y, p.z); float d = ell(p, V(0, -2.45f, -.28f), V(1.12f * S, 1.0f, .68f)); d = smin(d, cap(q, V(.30f, -1.62f, -.30f), V(1.02f * S, -1.94f, -.30f), .20f + .05f * S, .27f * S), .26f); d = smin(d, cap(q, V(1.10f * S, -2.0f, -.26f), V(1.25f * S, -2.9f, -.1f), .28f * S, .26f), .12f); float vg = fmaxf(s * .9f + p.y + 1.42f + .12f * 0, .0f); float scollo = s - .30f * ss(-2.1f, -1.42f, p.y); 
  float pet = d; if (p.z > .0f && scollo < .0f && K->stile != VELO) pet = d + .07f; U(pet, p.z > .0f && scollo < .0f && K->stile != VELO ? SH : TU); (void)vg;
  if (K->stile != VELO) { float R = .43f * K->collo + .05f, z0 = p.z + .20f, rr = sqrtf(p.x * p.x + z0 * z0), hy = -1.36f - .22f * p.z; float co = smax(fabsf(rr - R - (p.y - hy) * -.35f) - .035f, fabsf(p.y - hy) - .15f, .05f); co = smax(co, (.20f - s) * (p.z > 0 ? 1 : -1), .05f); v3 l = sub(q, V(.31f + .03f * S, -1.80f, .385f)); l = rx(rz(l, -.52f), .42f); float la = smax(smax(fabsf(l.x) - .15f + (l.y < 0 ? -l.y * .30f : 0), fabsf(l.y) - .34f, .03f), fabsf(l.z) - .028f, .03f); co = smin(co, la, .05f); U(co, CO); }
  if (!strcmp(K->k, "gesso")) { float r = fabsf(sqrtf(p.x * p.x + (p.z + .18f) * (p.z + .18f)) - .47f) - .10f; r = smax(r, fabsf(p.y + 1.27f - p.z * .15f) - .17f, .09f); r += sinf(p.y * 30 + p.x * 7) * .012f; U(r, EX); U(cap(p, V(.22f, -1.38f, .40f), V(.40f, -2.05f, .52f), .13f, .15f), EX); }
  U(box(q, V(.92f * S, -1.665f, -.24f), V(.19f, .035f, .15f), .03f), ME); U(box(p, V(K->ang > 0 ? -.62f : .62f, -2.02f, .40f), V(.16f, .10f, .06f), .02f), ME);
}
static float mv(v3 p) {
  corpo(p); float base = p.y > -1.25f ? testa(p) : 9, v = volto(p); U(v, SK);
  if (casco) {
    float c = ell(p, V(0, .30f, -.12f), V(1.0f, 1.06f, 1.12f)), g = c; c = smin(c, ell(p, V(0, -.42f, -.18f), V(.96f, .62f, .86f)), .2f); float ap = ell(p, V(0, -.16f, 1.05f), V(.70f * fmaxf(.95f, K->lar), .84f, .80f)); c = smax(c, -(c + .12f), .02f); c = smax(c, -ap, .05f); c = smax(c, -p.y - .98f, .06f); U(c, HA); float bd = smax(fabsf(ap) - .05f, fabsf(g) - .07f, .02f); U(bd, ME); float vis = ell(p, V(0, .80f, .30f), V(.86f, .44f, .86f)); vis = smax(vis, .60f - p.y - p.z * .10f, .04f); U(vis, VI); U(cilx(V(fabsf(p.x), p.y, p.z), V(1.0f, -.08f, -.05f), .30f, .10f, .05f), EX);
    U(cap(p, V(.86f, -.42f, .40f), V(.34f, -.70f, .98f), .028f, .03f), ME); U(ell(p, V(.27f, -.70f, 1.0f), V(.085f, .06f, .06f)), ME); if (K->barba) barba(p, v); return cd;
  }
  capelli(p, base); barba(p, v); if (!strcmp(K->k, "quiete") || !strcmp(K->k, "contralto")) U(sph(V(fabsf(p.x), p.y, p.z), V(.80f * K->lar, -.26f, -.02f), .05f), EX); return cd;
}
// ---- pittura: riceve rampa e luce del punto, le cambia
static float gx, gy; static float riga(float d, float w) { return cl(1 - fabsf(d) / w, 0, 1); }
static void dipingi(v3 p, v3 n, int m, int *r, float *l) {
  float s = fabsf(p.x), L = *l; int sg = p.x > 0 ? 1 : -1;
  if (m == HA && !casco) { float c = ciocche(p); if (K->stile == RASATO) { *l = L * .55f + (noise(mul(p, 40)) - .5f) * .08f; if (*r == FERRO) *l *= .75f; } else if (K->stile == VELO) *l = L; else *l = L + c * .42f * (.25f + L); return; }
  if (m == HA && casco) { int st = 0; const char *k = K->k; float a = fabsf(p.x); if (!strcmp(k, "bussola")) st = a < .14f; else if (!strcmp(k, "martello")) st = fr((p.x + p.y) * 2.2f) < .5f && p.y > .35f; else if (!strcmp(k, "quiete")) st = a > .22f && a < .34f; else if (!strcmp(k, "scintilla")) st = p.x > .1f && p.x - p.y * .4f < .1f; else if (!strcmp(k, "ventaglio")) st = p.y < .4f; else if (!strcmp(k, "zolla")) st = fabsf(p.y - .5f) < .12f; else if (!strcmp(k, "contralto")) st = p.x < 0; else st = fr(p.x * 4) < .28f && p.y > .5f; if (st) { *r = SABBIA; *l = L * 1.15f + .04f; } return; }
  if (m == BE) { *l = L + ciocche(p) * .4f * (.3f + L); return; }
  if (m == TU) { float S = K->spa; if (fabsf(p.x) < .035f) *l = L * .5f; if (fabsf(fabsf(p.x) - .78f * S) < .018f) *l = L * .62f; *l += (noise(V(p.x * 5, p.y * 7, p.z * 5)) - .5f) * .14f; if (K->stile == BERRETTO && fabsf(p.x) < .55f && p.y < -1.75f) { *r = FERRO; *l = L * 1.1f + .1f; } return; }
  if (m == SH) { *l = L * .9f + (fr(p.y * 9) < .3f ? -.07f : 0); return; }
  if (m == EX2 && K->stile == BERRETTO) { *l = L * (fr(p.x * 7) < .3f ? .7f : 1); return; }
  if (m != SK || p.y < -1.05f || p.z < .1f) { if (m == SK && p.y < -.9f) *l = L * .92f; return; }
  float k = 1, eta = K->eta; const float ex = .285f, ey = .055f; float hw = .142f * K->occ, x = s, u = (x - ex) / hw, v = p.y - ey - K->tilt * u;
  // guance, naso, barba rasata, lentiggini
  float ros = expf(-powf((s - .40f) / .14f, 2) - powf((p.y + .20f) / .11f, 2)); if (K->barba == 1) k -= .17f * ss(-.22f, -.40f, p.y) * (.7f + .6f * noise(mul(p, 45))) * (p.z > .1f); if (K->barba == 3 || K->barba == 4) k -= .07f * ss(-.3f, -.5f, p.y); if ((!strcmp(K->k, "bussola") || !strcmp(K->k, "scintilla")) && s < .5f && p.y < .0f && p.y > -.25f && noise(mul(p, 30)) > .80f) k -= .17f; k += ros * .04f;
  // rughe: quelle dell'età e quelle dell'espressione
  float na = riga(s - (.155f + (-.22f - p.y) * .52f * X->la), .030f) * (p.y < -.20f && p.y > -.50f), sor = fmaxf(0, fmaxf(X->cs, X->cd)) * 5; k -= na * (.10f + .20f * eta + .20f * sor + .16f * X->gr); float fr1 = fmaxf(0, X->bi) * 7; if (p.y > .36f && p.y < .66f && s < .42f) k -= riga(fr((p.y + s * s * .15f) * 9.5f) - .5f, .22f) * (.24f * fmaxf(0, eta - .45f) + .17f * fr1); if (p.y > .16f && p.y < .36f) k -= riga(s - .052f, .020f) * (.34f * X->gr + .15f * eta); if (X->gr > .8f && fabsf(p.y - .10f) < .06f && s < .08f) k -= .2f * riga(fr(p.y * 18) - .5f, .3f); if (s > .44f && s < .58f && fabsf(p.y - .05f) < .10f) k -= riga(fr((p.y + (s - .44f) * (p.y - .05f) * 6) * 14) - .5f, .24f) * (.20f * fmaxf(0, eta - .3f) + .12f * sor); if (fabsf(u) < .9f) k -= riga(v + .115f + .02f * u * u, .022f) * (.08f + .22f * eta);
  L *= cl(k, .3f, 1.3f);
  // narici
  if (p.y < -.215f && p.y > -.275f && s > .02f && s < .10f * K->nl * K->naso && p.z > .86f) L *= .6f;
  if (!strcmp(K->k, "martello") && p.x > .28f && p.x < .40f && fabsf(p.x - .34f - (p.y - .2f) * .3f) < .014f && p.y > .10f && p.y < .44f && fabsf(p.y - .1f) > .02f) L = L * 1.25f + .05f;
  // sopracciglia
  { float t = (s - .095f) / .385f, su = X->bd * (sg > 0) * (K->ang > 0 ? 1 : 1); if (t > 0 && t < 1) { float yc = .232f + X->bi * (1 - t) * (1 - t * .3f) + X->bo * t + (X->ba + su) * sinf(3.1416f * powf(t, .8f)) - .028f * t + (K->fem ? .012f : -.004f) + K->tilt; float th = .031f * K->sop * (1 - .62f * t * t) * ss(0, .10f, t); float mc = !strcmp(K->k, "martello") && fabsf(p.x - .36f) < .018f; if (fabsf(p.y - yc) < th && !mc) { int nero = K->cap == NOTTE || K->stile == VELO; *r = K->cap == FERRO ? FERRO : nero ? FERRO : K->cap == SABBIA ? LEGNO : K->cap; *l = K->cap == FERRO ? L * .62f + .06f : nero ? .05f + L * .10f : .06f + L * .34f; return; } } }
  // occhi
  if (fabsf(u) < 1.14f && fabsf(v) < .24f) {
    float ap = bo == 3 ? 0 : X->ap, cur = powf(fmaxf(0, 1 - u * u), .62f), pe = X->pe * .055f * u * -1 * -1; float yu = .078f * K->occ * ap * cur + pe * (u < 0 ? -1.0f : -1.0f) * -1 + .0f, yl = -.050f * K->occ * (1 - .55f * X->su) * powf(fmaxf(0, 1 - u * u), .8f); if (X->pe < 0) yu = fminf(yu, .078f * K->occ * ap * cur + X->pe * .16f * fmaxf(0, .35f - u) * K->occ * .9f + .012f); if (bo == 3) yu = yl = -.026f * cur; float lash = (K->fem ? .026f : .017f) * (1 - .3f * u * u) + (K->fem && u > .55f ? .010f : 0);
    if (fabsf(u) < 1 && v < yu && v > yl) {
      float ix = ex + sg * gx, dx = s - ix, dy = v - gy, R = .073f * K->occ, d = sqrtf(dx * dx + dy * dy), om = ss(0, .05f, yu - v); float wx = p.x - sg * ex - gx, gl = sqrtf(powf(wx + .026f, 2) + powf(dy - .026f, 2));
      if (gl < .0215f) { *r = FERRO; *l = 1; return; } if (es == 5 && sqrtf(powf(wx - .03f, 2) + powf(v - yl - .014f, 2)) < .016f) { *r = FERRO; *l = .95f; return; }
      if (d < .034f) { *r = FERRO; *l = .03f; return; } if (d < R) { *r = K->iride; *l = d > R * .82f ? .14f : .34f + (dy < 0 ? .20f : .02f) * 1 - .12f * (1 - om); return; }
      *r = K->pelle == PELLE3 ? SABBIA : FERRO; *l = (.50f + .36f * cl(*l, 0, 1)) * (.62f + .38f * om) * (u < -.86f ? .8f : 1); return;
    }
    if (fabsf(u) < 1.10f && v >= yu - .003f && v < yu + lash) { *r = FERRO; *l = .045f; return; }
    if (fabsf(u) < .92f && v <= yl && v > yl - .013f) L *= K->fem ? .60f : .70f; else if (es == 5 && fabsf(u) < .8f && v < yl - .013f && v > yl - .03f) L = L * 1.2f + .06f;
    if (fabsf(u) < .98f) { float cr = v - yu - lash - .030f * ap - .006f; L *= 1 - .36f * riga(cr, .014f); if (v > yu + lash && cr < 0) L *= 1.08f; }
  }
  // bocca
  { float wi = .205f * X->la * (K->fem ? .96f : 1.04f) * (.92f + .08f * K->mas), t = p.x / wi, a = fabsf(t); if (a < 1.16f && p.z > .45f && p.y < -.34f && p.y > -.86f) { float c = p.x > 0 ? X->cd : X->cs, ym = -.503f + c * t * t - .010f * (1 - fabsf(1 - 2 * a > 0 ? 1 - 2 * a : 0)) * 0, f = fmaxf(0, 1 - t * t), g = powf(f, .6f), yu = ym + apre * .16f * g, yl = ym - apre * .95f * g, lb = K->lab * X->st, tu = .042f * lb * powf(f, .7f) * (1 - .22f * expf(-t * t * 60)), tl = .056f * lb * powf(f, .75f); if (es == 4 && bo > 0) { yu += .016f * g; tu *= .8f; }
      int rl = K->pelle == PELLE3 ? PELLE2 : RAME; if (a < 1 && p.y < yu && p.y > yl && yu - yl > .010f) { float den = .036f + (es == 4 ? .014f : 0); if (p.y > yu - den && a < .82f && bo > 0) { *r = SABBIA; *l = (.62f + .22f * L) * (1 - .3f * a); } else if (es == 4 && p.y < yl + .024f && a < .7f) { *r = SABBIA; *l = .55f; } else { *r = ROSSO; *l = p.y < yl + .05f && bo == 2 ? .27f : .10f; } return; }
      if (a < 1.08f && yu - yl <= .010f && fabsf(p.y - ym) < .0125f) { *l = L * .28f; return; } if (a < 1 && p.y >= yu && p.y < yu + tu) { if (K->fem) { *r = rl; *l = L * (K->pelle == PELLE3 ? .85f : .66f); } else *l = L * .72f; return; } if (a < 1 && p.y <= yl && p.y > yl - tl) { if (K->fem) { *r = rl; *l = L * (K->pelle == PELLE3 ? 1.05f : .84f); } else *l = L * .86f; return; }
      L *= 1 - .22f * riga(p.y - yl + tl + .022f, .024f) * f - .30f * riga(sqrtf(powf(a - 1.05f, 2) * .04f + powf(p.y - ym - c * .12f, 2)), .026f); } }
  *l = L;
}
int main(int c, char **a) {
  for (int i = 0; i < 12; i++) if (!strcmp(G[i].k, a[1])) K = &G[i]; int tutte = atoi(a[2]) < 0; es = tutte ? 0 : atoi(a[2]); bo = atoi(a[3]); modo = c > 4 ? atoi(a[4]) : 0; casco = modo == 1;
  const int WW[] = {132, 52, 84, 64}, HH[] = {154, 42, 100, 76}; int W = WW[modo], H = HH[modo]; float an = K->ang; gx = sinf(an) * .060f; gy = .004f;
  SK = mat(K->pelle, K->pelle == PELLE3 ? .10f : 0, .13f, 16, 0); int cc = K->cap; HA = casco ? mat(K->tuta == NOTTE ? BLU : K->tuta, .05f, .45f, 26, 0) : cc == NOTTE ? mat(FERRO, -.70f, .30f, 20, 0) : cc == VIOLA ? mat(VIOLA, -.05f, .08f, 8, 0) : mat(cc, cc == FERRO ? .06f : cc == SABBIA ? -.10f : -.18f, .24f, 16, 0); BE = cc == NOTTE ? mat(FERRO, -.72f, .12f, 10, 0) : mat(cc, cc == FERRO ? -.06f : -.25f, .12f, 10, 0);
  TU = mat(K->tuta, K->tuta == NOTTE ? .25f : -.22f, .10f, 10, 0); CO = mat(K->tuta, K->tuta == NOTTE ? .42f : -.30f, .10f, 10, 0); SH = mat(!strcmp(K->k, "adeyemi") || !strcmp(K->k, "brandt") ? SABBIA : FERRO, -.28f, .04f, 8, 0); ME = mat(casco ? FERRO : SABBIA, casco ? -.35f : 0, .5f, 24, 0);
  EX = casco ? mat(FERRO, -.3f, .4f, 20, 0) : K->stile == VELO ? mat(VIOLA, -.55f, .05f, 8, 0) : K->stile == BERRETTO ? mat(ROSSO, -.30f, .05f, 8, 0) : K->stile == OCCHIALONI ? mat(FERRO, -.45f, .4f, 20, 0) : !strcmp(K->k, "gesso") ? mat(SABBIA, .18f, .05f, 8, 0) : mat(SABBIA, .1f, .8f, 30, 0); EX2 = K->stile == OCCHIALONI ? mat(BLU, -.1f, 1.0f, 40, 0) : mat(ROSSO, -.15f, .05f, 8, 0); VI = mat(BLU, -.5f, 1.0f, 30, 0);
  mappa = mv; scala = 1; ambi = K->pelle == PELLE3 ? .27f : .21f; float sx = an > 0 ? 1 : -1; LU[nl++] = (Luce){nrm(V(sx * -.20f + sinf(an) * .6f, .62f, .80f)), .72f, 0, 1}; LU[nl++] = (Luce){nrm(V(-sx * .95f, .30f, -.30f)), .55f, 0, 1}; LU[nl++] = (Luce){nrm(V(sx * .8f, -.1f, .7f)), .14f, 0, 1};
  v3 o = V(sinf(an) * 9, .10f, cosf(an) * 9), mi = casco ? V(.0f, -.13f, .2f) : V(0, -.27f, .0f); float fo = casco ? 208 : 372.f * W / 132; float cx = W * .5f, cy = casco ? H * .5f : H * .50f; const int SS = casco ? 5 : 4; unsigned char *b = calloc(W * H, 1);
  v3 f = nrm(sub(mi, o)), rr = nrm(cross(V(0, 1, 0), f)), up = cross(f, rr); const float pre = .0014f;
  // la prima posa per intero; le altre solo dove il viso cambia. In mensa bastano serio, occhi chiusi, ironico
  int nf = !tutte ? 1 : modo > 1 ? 3 : 24; for (int fa = 0; fa < nf; fa++) { if (tutte) { es = modo > 1 ? fa == 2 : fa / 4; bo = modo > 1 ? (fa == 1 ? 3 : 0) : fa % 4; } X = &ES[es]; apre = bo == 1 ? .055f : bo == 2 ? .14f : 0; if (es == 2 || es == 5) apre *= .8f; float kk = fo / 8.1f; int x0 = 0, x1 = W, y0 = 0, y1 = H; if (fa) { x0 = fmaxf(0, cx - .86f * kk); x1 = fminf(W, cx + .86f * kk); y0 = fmaxf(0, cy - (.80f - mi.y) * kk); y1 = fminf(H, cy + (1.42f + mi.y) * kk); }
  for (int y = y0; y < y1; y++) for (int x = x0; x < x1; x++) { float Lr[14] = {0}; int n = 0, cn[14] = {0}; for (int j = 0; j < SS; j++) for (int i = 0; i < SS; i++) { float px = x + (i + .5f) / SS, py = y + (j + .5f) / SS; v3 d = nrm(add(add(mul(rr, (px - cx) / fo), mul(up, -(py - cy) / fo)), f)); float t = 6.4f; int ok = 0; for (int q = 0; q < 170 && t < 12; q++) { float h = D(add(o, mul(d, t))); if (h < pre) { ok = 1; break; } t += h * .62f; } if (!ok) continue; v3 p = add(o, mul(d, t)); D(p); int m = cm; v3 N = norm(p, .004f); float l = luce(p, d, m, N); int r = MA[m].r; dipingi(p, N, m, &r, &l); Lr[r] += cl(l, 0, 1); cn[r]++; n++; }
      b[y * W + x] = 0; if (n * 2 < SS * SS) continue; int m = 0; for (int i = 1; i < 14; i++) if (cn[i] > cn[m]) m = i; float l = Lr[m] / cn[m] * 15 + BAY[(y & 3) * 4 + (x & 3)] / 16 * .8f; b[y * W + x] = 16 + m * 16 + (int)cl(l, 1, 15); }
  fwrite(b, 1, W * H, stdout); }
  return 0;
}
