// Everything finer than the character mesh, drawn per pixel from the bind position: eyes,
// brows, lips, beard shadow, hair strands, prints, plackets, creases.
// Per-vertex alpha carries (slot × 16 + detail). Detail for skin: beard shadow 0–7, +8 made-up
// eyes and lips. For cloth: a print from PRINT, +8 a buttoned front.
export const PRINT = { plain: 0, stripe: 1, check: 2, print: 3, denim: 4, drape: 5, band: 6, leather: 7 };

const PARS = /* glsl */`#include <common>
varying vec3 vBind;
float cHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float cNoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(cHash(i), cHash(i + vec3(1,0,0)), f.x), mix(cHash(i + vec3(0,1,0)), cHash(i + vec3(1,1,0)), f.x), f.y), mix(mix(cHash(i + vec3(0,0,1)), cHash(i + vec3(1,0,1)), f.x), mix(cHash(i + vec3(0,1,1)), cHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
float cBand(float d, float w, float aa) { return (1.0 - smoothstep(w - aa, w + aa, abs(d))) * min(1.0, 1.4 * w / aa); } // fades out when thinner than a pixel
float cSm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); } // also for a > b
float cSq(float x) { return x * x; }`;
const COLOR = /* glsl */`
float cCode = floor(vColor.a * 65535.0 + 0.5), cSlot = floor(cCode / 16.0), cDet = cCode - cSlot * 16.0, cFlag = step(8.0, cDet), cPat = cDet - cFlag * 8.0;
float cH = 0.0, cRough = 0.86, cNear = 1.0 - cSm(9.0, 22.0, vViewPosition.z), ax = abs(vBind.x), aaB = max(length(vec3(length(dFdx(vBind)), length(dFdy(vBind)), 0.0)) * 0.5, 1e-5);
vec3 cCol = vColor.rgb; bool cArm = ax > 0.165 + 0.02 * cSm(1.4, 1.2, vBind.y) && vBind.y > 0.9;
if (cSlot < 0.5) {
  cRough = 0.56;
  cCol *= 0.93 + 0.14 * cNoise(vBind * vec3(60.0, 45.0, 60.0));
  if (vBind.y < 1.53) cCol *= mix(0.62, 1.0, clamp(cSm(1.535, 1.47, vBind.y), 0.0, 1.0));
  if (vBind.y > 1.49 && vBind.z < -0.02 && ax < 0.08) {
    float y = vBind.y, wm = cFlag;
    cCol *= 1.0 - 0.14 * cSm(0.02, 0.0, length(vec2(ax - 0.031, (y - 1.627) * 1.6)));
    cCol = mix(cCol, cCol * vec3(1.1, 0.9, 0.86), 0.6 * cSm(0.03, 0.0, length(vec2(ax - 0.045, y - 1.6))) + 0.4 * cSm(0.018, 0.0, length(vec2(ax, y - 1.604))));
    float hairy = step(5.5, cPat), st = max(cSm(1.592, 1.574, y - ax * 0.35), cBand(y - 1.585 + ax * 0.15, 0.007, 0.004) * cSm(0.036, 0.026, ax));
    { float mx = clamp(ax / 0.031, 0.0, 1.0), mc = 1.5855 - 0.0065 * mx * mx, mw = 0.0052 * (1.0 - 0.55 * mx * mx) - 0.0016 * cSm(0.004, 0.0, ax), stache = hairy * cBand(y - mc, mw, max(aaB, 0.0012)) * cSm(0.033, 0.029, ax), gr = cNoise(vec3(ax * 900.0, y * 260.0, 3.0));
      cCol = mix(cCol, vec3(0.017, 0.012, 0.010) * (0.6 + gr), stache * 0.94); cH += stache * (0.0012 + 0.0009 * gr) * cNear; cRough = mix(cRough, 0.6, stache); }
    cCol = mix(cCol, cCol * vec3(0.5, 0.52, 0.56), st * (hairy > 0.5 ? 3.0 : cPat) / 7.0 * 0.75 * (0.8 + 0.4 * cNoise(vBind * 900.0) * cNear));
    // Lips and the line between them.
    float lw = 0.0235 - wm * 0.0015, cx = clamp(ax / lw, 0.0, 1.0), up = 1.5706 + 0.0076 * (1.0 - cx * cx) - 0.0016 * cSm(0.004, 0.0, ax), lo = 1.5706 - (0.0092 + wm * 0.001) * sqrt(max(0.0, 1.0 - cx * cx));
    float lip = cSm(up + aaB, up - aaB - 0.0008, y) * cSm(lo - aaB, lo + aaB + 0.0008, y) * step(ax, lw);
    cCol = mix(cCol, mix(cCol * vec3(0.86, 0.6, 0.56), vec3(0.3, 0.05, 0.06), wm * 0.55), lip * 0.85); cRough = mix(cRough, 0.4, lip);
    cCol *= 1.0 - 0.72 * cBand(y - 1.5707 + 0.001 * cx, 0.0009, max(aaB, 0.0006)) * cSm(0.0255, 0.02, ax);
    cCol *= 1.0 - 0.7 * cSm(0.0042, 0.0018, length(vec2(ax - 0.0085, (y - 1.5985) * 1.6)));
    // Eyes: almond opening, iris, pupil, lid line, crease.
    vec2 e = vec2(ax - 0.031, y - 1.6397); float u = clamp(e.x / 0.0142, -1.0, 1.0), top = 0.0053 * (1.0 - u * u) + 0.0009 * u, bot = -0.0042 * (1.0 - u * u) + 0.0009 * u;
    float open = cSm(top + aaB * 0.6, top - aaB * 0.6, e.y) * cSm(bot - aaB * 0.6, bot + aaB * 0.6, e.y) * step(abs(e.x), 0.0142);
    open *= min(1.0, 0.004 / aaB); float ir = length(vec2(e.x, e.y - 0.0007));
    vec3 ball = vec3(0.60, 0.56, 0.52) * (1.0 - 0.45 * cSm(0.007, 0.0142, abs(e.x))) * (0.62 + 0.38 * cSm(top, top - 0.004, e.y));
    ball = mix(ball, mix(vec3(0.075, 0.032, 0.014), vec3(0.012, 0.008, 0.006), cSm(0.0044, 0.0056, ir)), cSm(0.0058, 0.0050, ir)); ball = mix(ball, vec3(0.004), cSm(0.0027, 0.0021, ir));
    ball += vec3(0.5) * cSm(0.0014, 0.0006, length(vec2(e.x * sign(vBind.x) - 0.0018, e.y - 0.0028)));
    ball = mix(ball, vec3(0.10, 0.065, 0.05), cSm(0.0016, 0.004, aaB)); 
    cCol = mix(cCol, ball, open); cRough = mix(cRough, 0.16, open);
    float lash = cBand(e.y - top - 0.0004, 0.0009 + wm * 0.0007, max(aaB * 0.7, 0.0004)) * cSm(0.0165, 0.0135, abs(e.x));
    cCol = mix(cCol, vec3(0.012, 0.008, 0.007), lash * 0.92); cCol *= 1.0 - (0.3 + 0.35 * wm) * cBand(e.y - bot + 0.0004, 0.0007, max(aaB * 0.7, 0.0005)) * cSm(0.0155, 0.012, abs(e.x));
    cCol *= 1.0 - 0.3 * cBand(e.y - top - 0.0042, 0.0009, 0.0011) * cSm(0.015, 0.009, abs(e.x));
    // Brows.
    float bu = clamp((ax - 0.0125) / 0.037, 0.0, 1.0), by = 1.6575 + 0.0065 * sin(bu * 2.1) - 0.0015 * bu, bw = (0.0036 - wm * 0.0013) * (1.0 - 0.65 * bu * bu);
    float brow = cBand(y - by, bw, max(aaB, 0.0011)) * cSm(0.0095, 0.0145, ax) * cSm(0.0515, 0.046, ax);
    cCol = mix(cCol, vec3(0.018, 0.013, 0.011), brow * (0.78 + 0.2 * sin((ax * 1.3 + y) * 2600.0) * cNear));
    if (wm > 0.5) cCol = mix(cCol, vec3(0.42, 0.012, 0.02), cSm(0.0034, 0.0026, length(vec2(vBind.x, y - 1.668))));
  }
} else if (cSlot > 3.5 && cSlot < 4.5) {
  float a = atan(vBind.x, -vBind.z), s = cNoise(vec3(a * 38.0, vBind.y * 16.0, vBind.x * 90.0));
  cH = (s - 0.5) * 0.0035 * cNear; cCol *= 0.72 + 0.75 * s; cRough = 0.52;
} else if (cSlot > 2.5 && cSlot < 3.5) { cRough = 0.5; }
else if (cSlot > 6.5 && cSlot < 7.5) { cRough = 0.8; }
else if (cSlot > 5.5 && cSlot < 6.5) { cRough = 0.42; }
else {
  // Creases: long soft folds, tighter at elbows, waist, knees and trouser hems.
  float y = vBind.y; vec3 q = vBind;
  float joint = cArm ? exp(-cSq((y - 1.13) / 0.055)) : exp(-cSq((y - 0.5) / 0.06)) * step(cSlot, 2.5) + 0.8 * exp(-cSq((y - 1.07) / 0.05)) + 0.9 * cSm(0.24, 0.1, y);
  float n1 = cNoise(q * vec3(17.0, 7.0, 17.0) + 40.0), n2 = cNoise(q * vec3(26.0, 58.0, 26.0) + n1 * 2.0 + 90.0);
  float fN2 = cSm(0.0045, 0.0018, aaB); n2 = mix(0.5, n2, 0.35 + 0.65 * fN2); cH = abs(n1 - 0.5) * 0.02 * cSm(0.007, 0.0028, aaB) + joint * (n2 - 0.5) * 0.0075 * fN2; cCol *= 0.84 + 0.26 * cSm(0.02, 0.3, abs(n1 - 0.5)) - 0.12 * joint * (1.0 - n2);
  float fine = cNear * cSm(0.004, 0.0012, aaB);
  float cu = cArm ? q.z + ax : atan(q.x, -q.z) * 0.13, soft = clamp(aaB * 60.0, 0.05, 0.5);
  if (cPat > 6.5) { cRough = 0.6; }
  else if (cPat > 5.5) cCol = mix(cCol, cCol * 0.42, cSm(0.5 - soft, 0.5 + soft, abs(fract(y * 11.0) - 0.5) * 2.0));
  else if (cPat > 4.5) { float a = atan(q.x, -q.z), pl = sin(a * 26.0 + 2.0 * n1) * cSm(1.02, 0.8, y) * (0.35 + 0.65 * cSm(1.1, 0.0, abs(a))); cH += pl * 0.0045; cCol *= 0.9 + 0.16 * pl; vec2 g = fract(vec2(a * 9.0, y * 20.0)) - 0.5; cCol = mix(cCol, cCol * 1.7 + 0.05, (1.0 - cSm(0.10, 0.16, length(g))) * 0.55); cRough = 0.6; }
  else if (cPat > 3.5) { cCol *= 0.86 + 0.28 * cNoise(q * vec3(9.0, 5.0, 9.0)) + 0.1 * sin((q.x + q.y + q.z) * 1900.0) * fine; cCol = mix(cCol, cCol * 1.5, 0.45 * cSm(0.055, 0.0, abs(ax - 0.1)) * cSm(0.2, 0.0, abs(y - 0.68))); }
  else if (cPat > 2.5) { vec2 g = vec2(cu * 34.0, y * 34.0); g.x += 0.5 * mod(floor(g.y), 2.0); float r = length(fract(g) - 0.5); cCol = mix(cCol, dot(cCol, vec3(0.33)) > 0.35 ? cCol * 0.35 : vec3(0.75, 0.70, 0.6), 1.0 - cSm(0.2 - soft * 0.4, 0.2 + soft * 0.4, r)); }
  else if (cPat > 1.5) { float g = max(cSm(0.72 - soft, 0.72 + soft, abs(fract(cu * 26.0) - 0.5) * 2.0), cSm(0.72 - soft, 0.72 + soft, abs(fract(y * 26.0) - 0.5) * 2.0)); cCol = mix(cCol, cCol * 0.45, g * 0.8); }
  else if (cPat > 0.5) cCol = mix(cCol, cCol * 0.5, 0.8 * cSm(0.7 - soft, 0.7 + soft, abs(fract(cu * 46.0) - 0.5) * 2.0));
  if (cFlag > 0.5 && q.z < 0.0 && y > 0.85 && !cArm) { // placket, buttons, chest pocket
    cCol *= 1.0 - 0.35 * cBand(abs(q.x - 0.002) - 0.0145, 0.0009, max(aaB, 0.0006)); vec2 bt = vec2(q.x, (fract(y * 11.5) - 0.5) / 11.5); cCol = mix(cCol, vec3(0.72, 0.7, 0.66), cSm(0.0058, 0.0044, length(bt)) * step(y, 1.46));
    vec2 pk = abs(vec2(q.x + 0.075, y - 1.335)) - vec2(0.036, 0.042); float pd = max(pk.x, pk.y); cCol *= 1.0 - 0.3 * cBand(pd, 0.0009, max(aaB, 0.0006)); cH += cSm(0.001, -0.001, pd) * 0.001;
  }
}
diffuseColor.rgb = cCol;`;
const BUMP = /* glsl */`#include <normal_fragment_maps>
{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
  normal = normalize(abs(det) * normal - sign(det) * (clamp(dFdx(cH), -0.004, 0.004) * r1 + clamp(dFdy(cH), -0.004, 0.004) * r2) + normal * 1e-9); }`;

export function characterDetail(sh) {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = position;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', PARS).replace('#include <color_fragment>', COLOR)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = cRough;').replace('#include <normal_fragment_maps>', BUMP);
}
