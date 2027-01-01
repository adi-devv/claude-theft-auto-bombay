// Everything finer than the character mesh, drawn per pixel from the bind position: eyes and
// lids, brows, lips, hairline and strands, knuckles, folds, seams, prints, plackets, zips.
// Per-vertex alpha carries (slot × 16 + detail) and, in its fraction, one smooth value (beard
// density; "has real eyes" on the face). Detail for skin: beard shadow 0–7, +8 made-up eyes and
// lips. For hair: how far it has receded 0–3, +8 a woman's hairline. For cloth: a print from
// PRINT, +8 a buttoned front. The matrix of the 'aux' bone carries, per person: x how far they
// are faded out of the camera's way, y how far the eyes are shut, z where they look.
import { ShaderChunk } from 'three';
// The renderer turns its shadow taps by a per-pixel noise, which reads as a dotted lattice on a
// face at 1 m: people take them unturned, softened by the depth texture's own filtering. A head
// takes none from itself (cSelf, 10 cm of depth): a texel is 2 cm, and its steps drew contour lines over cheeks and brows.
const SHADOWS = () => 'float cSelf = 0.0;\n' + ShaderChunk.shadowmap_pars_fragment.replace(/interleavedGradientNoise\(\s*gl_FragCoord\.xy\s*\)/g, '0.13').replace('float z = c.z - bias;', 'float z = c.z - bias + cSelf;').replace('float z = c.z + bias;', 'float z = c.z + bias - cSelf;');
export const PRINT = { plain: 0, stripe: 1, check: 2, print: 3, denim: 4, drape: 5, band: 6, leather: 7 };

const PARS = /* glsl */`#include <common>
varying vec3 vBind; varying vec3 vAux; varying float vFill; varying float vMouth; varying vec4 vFace; varying vec2 vLook;
float cHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec4 cNd(vec3 p) { // value noise and its gradient
  vec3 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = cHash(i), b = cHash(i + vec3(1,0,0)), c = cHash(i + vec3(0,1,0)), d = cHash(i + vec3(1,1,0)), e = cHash(i + vec3(0,0,1)), g = cHash(i + vec3(1,0,1)), h = cHash(i + vec3(0,1,1)), k = cHash(i + vec3(1,1,1));
  float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + h, k6 = a - b - e + g, k7 = -a + b + c - d + e - g - h + k;
  return vec4(a + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z,
    du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y));
}
float cNoise(vec3 p) { return cNd(p).x; }
float cBand(float d, float w, float aa) { return (1.0 - smoothstep(w - aa, w + aa, abs(d))) * min(1.0, 1.4 * w / aa); } // fades out when thinner than a pixel
float cSm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); } // also for a > b
float cSq(float x) { return x * x; }
float cLine(float p, float w, float r) { // hairline height by azimuth: the same line as shape.js, as a sum of steps (no branches: nothing for HLSL to call uninitialised)
  float a = 1.706 + r * 0.03, b = 1.708 + r * 0.035, c = 1.678 + r * 0.02;
  float hw = 1.7 - 0.01 * cSm(0.0, 0.7, p) - 0.04 * cSm(0.7, 1.1, p) - 0.038 * cSm(1.1, 1.45, p) - 0.022 * cSm(1.45, 2.1, p) - 0.035 * cSm(2.1, 3.1416, p);
  float hm = a + (b - a) * cSm(0.0, 0.5, p) + (c - b) * cSm(0.5, 0.95, p) + (1.655 - c) * cSm(0.95, 1.2, p) - 0.027 * cSm(1.2, 1.35, p) + 0.027 * cSm(1.35, 1.62, p) - 0.055 * cSm(1.62, 2.1, p) - 0.035 * cSm(2.1, 3.1416, p);
  return mix(hm, hw, step(0.5, w));
}`;
const COLOR = /* glsl */`
float cA = vColor.a * 65535.0 / 256.0, cCode = floor(cA), cFrac = clamp((cA - cCode - 0.1) / 0.8, 0.0, 1.0), cSlot = floor(cCode / 16.0), cDet = cCode - cSlot * 16.0, cFlag = step(8.0, cDet), cPat = cDet - cFlag * 8.0;
diffuseColor.a = 1.0 - vAux.x; if (diffuseColor.a < 0.06) discard; // gone: no depth either, or occlusion shades its outline
vec3 cG = vec3(0.0); // slope of the surface detail, in bind space
float cRough = 0.86, cNear = 1.0 - cSm(9.0, 22.0, vViewPosition.z), ax = abs(vBind.x), aaB = max(length(vec3(length(dFdx(vBind)), length(dFdy(vBind)), 0.0)) * 0.5, 1e-5);
cSelf = vBind.y > 1.5 || (cSlot < 0.5 && vBind.y > 1.4) ? 0.00022 : 0.0; vec3 cCol = vColor.rgb; bool cArm = cFrac > 0.5 && ((cSlot > 0.5 && cSlot < 1.5) || (cSlot > 7.5 && cSlot < 8.5));
if (cSlot < 0.5) {
  cRough = 0.6;
  vec4 mottle = cNd(vBind * 34.0), pore = cNd((vBind + vBind.yzx * 0.71 - vBind.zxy * 0.43) * 430.0); float fp = cSm(0.00042, 0.0002, aaB); // off-axis, and gone before its cells near a pixel: a lattice in step with the screen is moire
  cCol *= 0.95 + 0.10 * mottle.x; cCol = mix(cCol, cCol * vec3(1.06, 0.95, 0.91), 0.3 * mottle.x); cCol *= 1.0 + 0.10 * (pore.x - 0.5) * fp; cG += pore.yzw * 0.05 * fp;
  cCol *= 1.0 - 0.26 * cSm(1.475, 1.512, vBind.y) * cSm(1.552, 1.522, vBind.y);
  if (vBind.y < 0.91 && ax > 0.16) { // hands: paler palm, creases over the knuckles
    float t = (0.803 - vBind.y) / 0.07, back = cSm(0.219, 0.228, ax - 0.012 * clamp(t, 0.0, 1.0) * 0.0);
    cCol = mix(mix(cCol, vec3(0.42, 0.22, 0.15), 0.35), cCol, back);
    float kn = cBand(t - 0.02, 0.10, 0.08) * 0.8 + cBand(t - 0.48, 0.07, 0.06) + cBand(t - 0.76, 0.05, 0.05);
    cCol *= 1.0 - 0.09 * kn * back; cG.y += kn * back * 0.12 * cos(vBind.y * 1900.0) * cSm(0.0005, 0.00025, aaB) * step(0.35, t);
  }
  if (vBind.y > 1.49) { float sc = cSm(0.02, 0.5, (cFrac > 0.5 ? cFrac - 0.58 : cFrac) / 0.42); cCol = mix(cCol, cCol * 0.11, min(1.0, sc * (0.85 + 0.3 * mix(0.5, pore.x, fp)))); cRough = mix(cRough, 0.7, sc); } // roots under hair and beard: their edges end on dark skin
  if (vBind.y > 1.49 && vBind.z < -0.02 && ax < 0.08) {
    float y = vBind.y, wm = cFlag;
    cCol *= 1.0 - 0.10 * cSm(0.021, 0.0, length(vec2(ax - 0.029, (y - 1.6305) * 1.5))) - 0.08 * cSm(0.012, 0.0, length(vec2(ax - 0.014, (y - 1.647) * 0.8)));
    cCol = mix(cCol, cCol * vec3(1.07, 0.92, 0.89), 0.55 * cSm(0.034, 0.0, length(vec2(ax - 0.045, y - 1.6))) + 0.45 * cSm(0.018, 0.0, length(vec2(ax, y - 1.604))));
    { // where little light gets to: the eye sockets, beside and under the nose, under the lower lip and the jaw. It gives a face its form in flat street light.
      float so = cSm(0.0165, 0.004, length(vec2((ax - 0.0265) * 0.72, y - 1.6475))) * cSm(1.6405, 1.6465, y), sn = cSm(0.0105, 0.002, length(vec2(ax - 0.0165, (y - 1.606) * 0.55))), su = cSm(0.011, 0.002, length(vec2(ax * 0.62, (y - 1.5925) * 1.5))), sl = cSm(0.0135, 0.003, length(vec2(ax * 0.7, (y - 1.5565) * 1.9)));
      cCol *= mix(vec3(1.0), vec3(0.66, 0.56, 0.52), 0.52 * so) * mix(vec3(1.0), vec3(0.72, 0.60, 0.55), 0.42 * sn) * mix(vec3(1.0), vec3(0.62, 0.52, 0.48), 0.5 * su) * mix(vec3(1.0), vec3(0.72, 0.62, 0.58), 0.45 * sl);
      cCol *= 1.0 - 0.13 * cSm(0.05, 0.068, ax) * cSm(1.60, 1.655, y) - 0.10 * cSm(1.545, 1.524, y);
      float an = max(0.0, -vFace.z), up = clamp(max(vLook.y, vFace.z), 0.0, 1.0), ffx = max(aaB, 0.0009), fv = cBand(ax - 0.0058, 0.0011, ffx) * cSm(1.645, 1.651, y) * cSm(1.672, 1.664, y); // knitted brows; a raised forehead
      cCol *= 1.0 - 0.34 * an * fv; float rl = abs(fract((y - 1.6725 - 0.002 * cos(ax * 70.0)) / 0.0078) - 0.5); cCol *= 1.0 - 0.17 * up * (1.0 - cSm(0.06, 0.06 + max(0.13, aaB * 190.0), rl)) * step(1.6725, y) * step(y, 1.6959) * cSm(0.045, 0.02, ax);
    }
    { // the folds of a face: nose wing to mouth corner, under the eye, across the forehead and beside the eyes of older men
      float old = step(4.5, cPat) * (1.0 - wm), wr = 0.34 + 0.5 * old - 0.16 * wm + 0.9 * clamp(vFace.y, 0.0, 1.0), t = clamp((1.603 - y) / 0.034, 0.0, 1.0), nl = ax - (0.0175 + 0.0165 * t + 0.003 * sin(t * 3.14)), fw = max(aaB, 0.0013), fine2 = cSm(0.0011, 0.0005, aaB); // further off, lines round the eyes read as spectacles
      float f1 = cBand(nl, 0.0012, fw) * cSm(0.0, 0.18, t) * cSm(1.0, 0.75, t); cCol *= 1.0 - 0.2 * wr * f1; cG.x += sign(vBind.x) * wr * 0.15 * cBand(nl, 0.004, 0.003) * sign(nl) * cSm(0.0, 0.2, t) * cSm(1.0, 0.7, t);
      float eb = y - (1.6275 - 0.0035 * (1.0 - cSq((ax - 0.031) / 0.017))), f2 = cBand(eb, 0.0009, fw) * cSm(0.018, 0.010, abs(ax - 0.031)); cCol *= 1.0 - 0.16 * wr * f2 * fine2; cG.y += 0.25 * wr * fine2 * cBand(eb, 0.0028, 0.002) * sign(eb) * cSm(0.018, 0.01, abs(ax - 0.031));
      float fy = (y - 1.674 - 0.0025 * cos(ax * 60.0)) / 0.0085, fl = abs(fract(fy) - 0.5), f3 = old * (1.0 - cSm(0.05, 0.05 + max(0.12, aaB * 200.0), fl)) * step(0.0, fy) * step(fy, 3.0) * cSm(0.05, 0.03, ax); cCol *= 1.0 - 0.14 * f3;
      cCol *= 1.0 + 0.10 * cSm(0.007, 0.001, ax) * step(1.6, y) * step(y, 1.655);
    }
    float hairy = step(5.5, cPat), st = max(cSm(1.592, 1.574, y - ax * 0.35), cBand(y - 1.585 + ax * 0.15, 0.007, 0.004) * cSm(0.036, 0.026, ax)) * cSm(0.078, 0.045, ax) * cSm(-0.02, -0.06, vBind.z);
    { float mx = clamp(ax / 0.031, 0.0, 1.0), mc = 1.5862 - 0.0075 * mx * mx, mw = 0.0056 * (1.0 - 0.6 * mx * mx) - 0.0016 * cSm(0.004, 0.0, ax), fm = cSm(0.0005, 0.0002, aaB);
      vec4 gr = cNd(vec3(vBind.x * 700.0 + (y - 1.58) * 500.0 * sign(vBind.x), y * 130.0, 3.0));
      float stache = hairy * cSm(mw + 0.0012, mw - 0.0022, abs(y - mc) + (gr.x - 0.5) * 0.0035 * fm) * cSm(0.034, 0.028, ax);
      cCol = mix(cCol, vec3(0.022, 0.016, 0.013) * (0.6 + gr.x), stache * 0.93); cG.x += stache * (gr.x - 0.5) * 0.8 * fm; cRough = mix(cRough, 0.62, stache); }
    cCol = mix(cCol, cCol * vec3(0.55, 0.57, 0.6), st * (hairy > 0.5 ? 3.0 : cPat * (1.0 - wm)) / 7.0 * 0.7 * (0.75 + 0.5 * mix(0.5, pore.x, fp)));
    // Lips and the line between them.
    float lw = 0.0246, gape = cSm(0.0006, 0.0022, vFace.w), cx = clamp(ax / lw, 0.0, 1.0), up = 1.5706 + 0.0074 * (1.0 - cx * cx) - 0.0014 * cSm(0.004, 0.0, ax), lo = 1.5706 - (0.0092 + wm * 0.001) * sqrt(max(0.0, 1.0 - cx * cx));
    float soft = max(aaB, 0.0011), lip = cSm(up + soft, up - soft, y) * cSm(lo - soft, lo + soft, y) * cSm(lw + 0.001, lw - 0.004, ax);
    cCol = mix(cCol, mix(cCol * vec3(0.92, 0.62, 0.58), vec3(0.27, 0.05, 0.05), wm * 0.32), lip * 0.8); cRough = mix(cRough, 0.36, lip); cRough += 0.14 * lip * gape; cG.x += lip * 0.12 * sin(vBind.x * 3800.0) * cSm(0.00036, 0.00018, aaB);
    cCol *= 1.0 - 0.6 * (1.0 - 0.7 * gape) * cBand(y - 1.5707 + 0.001 * cx * (1.0 - gape), 0.0009, max(aaB, 0.0007)) * cSm(0.0275, 0.019, ax);
    if (vFace.w > 0.0006) { // an open mouth: between the two rows of the mesh along the lips (shape.js), teeth and tongue in the dark
      float q = (y - 1.5700) / 0.0014, gp = vFace.w * (1.0 - 0.45 * cx * cx), fy = max(fwidth(q), 0.02), in1 = cSm(-fy, fy * 0.4, q) * cSm(1.0 + fy, 1.0 - fy * 0.4, q) * cSm(0.0242, 0.0222, ax), dn = (1.0 - q) * gp, up = q * gp, ed = max(fy * gp, 0.0004);
      vec3 tooth = vec3(0.56, 0.51, 0.43) * (1.0 - 0.72 * cSm(0.006, 0.021, ax)) * (0.84 + 0.16 * cSm(0.0, 0.25, abs(fract(ax / 0.0072 + 0.5) - 0.5)));
      vec3 ins = mix(vec3(0.030, 0.008, 0.008), vec3(0.19, 0.045, 0.042), cSm(0.0055, 0.0015, up) * cSm(0.006, 0.010, gp) * cSm(0.017, 0.006, ax));
      ins = mix(ins, tooth, cSm(0.0056 + ed, 0.0056 - ed, dn) * cSm(0.0008, 0.0026, gp)); ins = mix(ins, tooth * 0.8, cSm(0.0026 + ed, 0.0026 - ed, up) * cSm(0.004, 0.007, gp));
      cCol = mix(cCol, ins, in1); cRough = mix(cRough, 0.45, in1); cG *= 1.0 - in1;
    }
    // Speaking: the lips part on the dark of the mouth, with a line of teeth at the top.
    if (vMouth > 0.01) { float mh = 0.0062 * vMouth * sqrt(max(0.0, 1.0 - ax * ax / 0.00027)), mo = cSm(mh + 0.0008, mh - 0.0008, abs(y - 1.5695)) * step(0.0005, mh) * cSm(0.0165, 0.014, ax); cCol = mix(cCol, mix(vec3(0.05, 0.012, 0.012), vec3(0.62, 0.58, 0.5), cSm(1.5695 + mh * 0.25, 1.5695 + mh * 0.5, y) * cSm(0.0135, 0.0105, ax)), mo); }
    cCol *= 1.0 - 0.65 * cSm(0.0044, 0.0014, length(vec2(ax - 0.0085, (y - 1.5985) * 1.6)));
    // Eye opening: an almond between the lids. Close-up heads have eyeballs behind it.
    vec2 e = vec2(ax - 0.031, y - 1.6397); float u = clamp(e.x / 0.0148, -1.0, 1.0), k = 1.0 - u * u, lidW = clamp(vFace.x, -1.0, 1.0), bot = -0.0038 * (1.0 + 0.45 * min(lidW, 0.0) + 0.18 * max(lidW, 0.0) - 0.2 * clamp(vFace.y, 0.0, 1.0)) * k * (1.0 + 0.1 * u) + 0.0009 * u, top = mix((0.0047 + 0.0004 * wm) * (1.0 + 0.36 * min(lidW, 0.0) + 0.34 * max(lidW, 0.0)) * k * (1.0 - 0.12 * u) + 0.0009 * u - 0.0010 * max(0.0, -vFace.z) * (0.5 - 0.5 * u), bot + 0.0002, vAux.y);
    float open = cSm(top + aaB * 0.6, top - aaB * 0.6, e.y) * cSm(bot - aaB * 0.6, bot + aaB * 0.6, e.y) * step(abs(e.x), 0.0148);
    if (cFrac > 0.5) { if (open > 0.5) discard; }
    else {
      open *= min(1.0, 0.006 / aaB); float ir = length(vec2(e.x - vAux.z * 0.0035 * sign(vBind.x), e.y - 0.0003));
      vec3 ball = vec3(0.29, 0.26, 0.23) * (1.0 - 0.45 * cSm(0.007, 0.0142, abs(e.x)));
      ball = mix(ball, vec3(0.022, 0.012, 0.008), cSm(0.0076, 0.0060, ir)); ball *= mix(0.45, 1.0, cSm(0.0058, 0.0022, e.y)); ball += 0.35 * cSm(0.0013, 0.0006, length(vec2(e.x * sign(vBind.x) - 0.0018, e.y - 0.0016))) * cSm(0.0016, 0.0008, aaB); ball = mix(ball, vec3(0.035, 0.022, 0.017), cSm(0.0012, 0.0024, aaB));
      cCol = mix(cCol, ball, open); cRough = mix(cRough, 0.2, open);
    }
    float edge = cSm(0.0172, 0.0125, abs(e.x)), lash = cBand(e.y - top - 0.0005, 0.0006 + wm * 0.0006, max(aaB * 0.6, 0.0006)) * edge;
    cCol = mix(cCol, vec3(0.02, 0.013, 0.011), lash * 0.85); cCol = mix(cCol, cCol * vec3(0.72, 0.56, 0.52), cBand(e.y - bot + 0.0005, 0.0008, max(aaB * 0.7, 0.0005)) * edge * (0.7 + wm * 0.3));
    float cr = e.y - top - 0.0038 - 0.0012 * k; float lidF = cSm(0.0011, 0.0005, aaB); cCol *= 1.0 - 0.28 * lidF * cBand(cr, 0.0008, 0.0012) * edge; cG.y += 0.5 * lidF * cBand(cr, 0.0014, 0.0012) * sign(cr) * -edge;
    cCol *= 1.0 - 0.10 * cBand(y - 1.6510, 0.0035, 0.0045) * cSm(0.008, 0.017, ax) * cSm(0.052, 0.04, ax); // the brow's soft shade on the upper lid
    // Brows: short hairs leaning outwards, thinner towards the temple, with soft edges.
    float bu = clamp((ax - 0.0125) / 0.037, 0.0, 1.0), by = 1.6578 + 0.0062 * sin(bu * 2.1) - 0.0015 * bu, bw = (0.0040 - wm * 0.0015) * (1.0 - 0.6 * bu * bu), fb = cSm(0.0006, 0.00025, aaB);
    float bh = cNoise(vec3((ax - (y - by) * 1.3) * 900.0, y * 90.0, 7.0)), brow = cSm(bw + 0.0018, bw - 0.0016, abs(y - by) + (bh - 0.5) * 0.003 * fb) * cSm(0.0085, 0.0165, ax) * cSm(0.0525, 0.044, ax);
    cCol = mix(cCol, vec3(0.022, 0.016, 0.013), brow *  mix(0.72, 0.5 + 0.55 * bh, fb));
    if (wm > 0.5 && cPat < 0.5) cCol = mix(cCol, vec3(0.42, 0.012, 0.02), cSm(0.0034, 0.0026, length(vec2(vBind.x, y - 1.668))));
  }
} else if (cSlot > 10.5 && cSlot < 11.5) { // eyeball
  vec2 e = vec2(ax - 0.031, vBind.y - 1.6397); float sg = sign(vBind.x), r = length(vec2(e.x - vAux.z * 0.0036 * sg, e.y - 0.0003 - 0.0020 * vLook.x)), an = atan(e.y, e.x);
  cCol = vec3(0.40, 0.365, 0.33) * mix(vec3(1.0), vec3(0.95, 0.72, 0.66), cSm(0.006, 0.013, abs(e.x)));
  float ir = cSm(0.0070, 0.0062, r); cCol = mix(cCol, mix(vec3(0.09, 0.037, 0.014), vec3(0.05, 0.02, 0.008), 0.5 + 0.5 * sin(an * 23.0)) * (0.6 + 0.8 * cSm(0.0060, 0.0032, r)), ir); cCol = mix(cCol, vec3(0.008), max(cBand(r - 0.0064, 0.0005, 0.0005) * 0.7, cSm(0.0030, 0.0025, r)));
  cCol *= mix(0.45, 1.0, cSm(0.0056, 0.0022, e.y)) * mix(0.6, 1.0, cSm(0.0150, 0.0095, abs(e.x))) * mix(0.75, 1.0, cSm(-0.005, -0.002, e.y)); // the lids' shadow
  cCol += vec3(0.6) * cSm(0.0013, 0.0007, length(vec2(e.x * sg - 0.0019, e.y - 0.0016))) + vec3(0.12) * cSm(0.0014, 0.0005, length(vec2(e.x * sg + 0.0021, e.y + 0.0020))); cRough = 0.12;
  cCol = mix(cCol, vec3(0.045, 0.028, 0.022), 0.8 * cSm(0.0006, 0.0016, aaB)); // a few pixels across: an eye is dark, with a hint of white
} else if (cSlot > 12.5) { cCol = mix(cCol * 1.25, vec3(0.5, 0.3, 0.25), 0.35); cRough = 0.32; // nails
} else if ((cSlot > 3.5 && cSlot < 4.5) || (cSlot > 9.5 && cSlot < 10.5)) {
  bool beard = cSlot > 9.0;
  // Strands: combed back from the forehead, falling at the back and in anything that hangs.
  float th = beard || cFrac > 0.5 ? 1.45 : mix(0.3, 1.5, cSm(-0.015, 0.07, vBind.z)); vec3 dir = vec3(0.0, -sin(th), cos(th)), per = vec3(0.0, cos(th), sin(th)), p = vBind - vec3(0.0, 1.63, 0.0);
  float s1 = dot(p, per), s2 = dot(p, dir), wv = 0.004 * sin(s2 * 60.0 + s1 * 20.0);
  vec4 n1 = cNd(vec3((p.x + wv) * 150.0, (s1 + wv) * 150.0, s2 * 8.0)), n0 = cNd(vec3((p.x + wv) * 52.0, (s1 + wv) * 52.0, s2 * 5.0 + 3.0)), n2 = cNd(vec3((p.x + wv) * 620.0, (s1 + wv) * 620.0, s2 * 30.0 + 9.0));
  float f1 = cSm(0.0028, 0.0012, aaB), f2 = cSm(0.0006, 0.00025, aaB), h1 = mix(0.5, n1.x, f1), h2 = mix(0.5, n2.x, f2);
  if (beard) { if (cFrac < 0.42 + 0.34 * f2 * (n2.x - 0.5) + 0.12 * f1 * (n1.x - 0.5)) discard; cCol = mix(vec3(0.05, 0.03, 0.022), cCol, cSm(0.3, 0.85, cFrac)); }
  else if (cFrac < 0.5) { float hh = vBind.y - cLine(abs(atan(vBind.x, -vBind.z - 0.004)), cFlag, cPat / 3.0); if (hh < (mix(0.5, n2.x * 0.55 + n1.x * 0.45, max(f2, 0.35 * f1)) - 0.62) * 0.012) discard; }
  cG += ((n0.y * vec3(1, 0, 0) + n0.z * per) * mix(0.13, 0.05, cFlag) + (n1.y * vec3(1, 0, 0) + n1.z * per) * mix(0.5, 0.3, cFlag) * f1 + (n2.y * vec3(1, 0, 0) + n2.z * per) * 0.22 * f2);
  cCol = (cCol + 0.006) * (0.74 + 0.5 * n0.x) * (0.25 + 1.5 * h1) * (0.5 + 1.0 * h2) + vec3(0.03, 0.021, 0.015) * cSm(0.58, 0.85, h1) * f1; cRough = 0.66;
} else if (cSlot > 2.5 && cSlot < 3.5) { cRough = 0.5; if (vBind.y > 0.045) cCol *= 1.0 - 0.35 * cBand(vBind.z + 0.112, 0.0012, max(aaB, 0.0008)); }
else if (cSlot > 6.5 && cSlot < 7.5) { cRough = 0.8; }
else if (cSlot > 5.5 && cSlot < 6.5) { cRough = 0.42; }
else {
  // Cloth. Long hanging folds, drag lines at the armpit, bunching at elbows, waist, knees and hems.
  float y = vBind.y; vec3 q = vBind; bool torso = !cArm && y > 0.84, legs = cSlot > 1.5 && cSlot < 2.5 && cPat < 4.5; float back = step(0.0, q.z);
  float az = atan(ax, -q.z), jacket = cSlot < 1.5 && cPat > 6.5 ? 1.0 : 0.0, stiff = jacket > 0.5 ? 0.75 : 1.0;
  float joint = cArm ? exp(-cSq((y - 1.13) / 0.06)) + 0.5 * exp(-cSq((y - 0.95) / 0.05)) : legs ? 0.8 * exp(-cSq((y - 0.5) / 0.06)) + 0.9 * cSm(0.26, 0.1, y) + 0.5 * cSm(0.8, 0.9, y) : 0.7 * exp(-cSq((y - 1.075) / 0.05));
  vec4 w1 = cNd(q * vec3(13.0, 6.0, 13.0) + 40.0), w2 = cNd(q * vec3(23.0, 9.0, 23.0) + 11.0);
  float fA = cSm(0.011, 0.004, aaB), fB = cSm(0.006, 0.0022, aaB);
  vec3 kA = cArm ? vec3(16.0, 30.0, 26.0) : legs ? vec3(30.0, 7.0, 34.0) : vec3(34.0, mix(5.0, 24.0, cSm(1.18, 1.36, y)), 30.0), kB = vec3(18.0, 118.0, 34.0);
  float pA = dot(vec3(ax, q.yz), kA) + 5.0 * w1.x, pB = dot(vec3(ax, q.yz), kB) + 6.0 * w2.x, lA = cos(pA), lB = cos(pB); vec3 sgx = vec3(sign(q.x), 1.0, 1.0);
  float aA = (cSlot > 11.5 ? 0.3 : 0.29) * stiff * cSm(0.2, 0.7, w2.x) * fA, aB = 0.52 * stiff * joint * cSm(0.1, 0.55, w1.x) * fB;
  cG += aA * lA * (kA * sgx + 5.0 * w1.yzw * vec3(13.0, 6.0, 13.0)) / length(kA) + aB * lB * (kB * sgx + 6.0 * w2.yzw * vec3(23.0, 9.0, 23.0)) / length(kB);
  { vec4 soft3 = cNd(q * 6.5 + 21.0); cG += soft3.yzw * 0.09; cCol *= 0.9 + 0.2 * soft3.x; } // broad, soft undulation: cloth is never one flat tone
  cCol *= 1.0 - 0.95 * aA * (0.5 - 0.5 * sin(pA)) - 0.6 * aB * (0.5 - 0.5 * sin(pB)); cRough = 0.9;
  if (torso) cCol *= 1.0 - 0.38 * cSm(0.115, 0.165, ax) * cSm(1.41, 1.3, y) * cSm(0.95, 1.06, y); else if (cArm) cCol *= 1.0 - 0.3 * cSm(0.205, 0.17, ax) * cSm(1.42, 1.34, y); // shade where the arm hangs against the body
  if (legs) cCol *= 1.0 - 0.4 * cSm(0.05, 0.01, ax) * cSm(0.92, 0.84, y);
  float fine = cSm(0.00046, 0.0002, aaB), cu = cArm ? q.z + ax : 0.15 * asin(clamp(q.x / 0.19, -1.0, 1.0)) * 1.15 + step(0.0, q.z) * 0.012, soft = clamp(aaB * 60.0, 0.05, 0.5), seam = max(aaB, 0.0007);
  // Weave, up close.
  { float wa = (q.x + q.z) * 2900.0, wb = y * 2900.0; cCol *= 1.0 + 0.09 * fine * sin(wa) * sin(wb); cG += 0.05 * fine * vec3(cos(wa), cos(wb), cos(wa)); }
  if (cSlot > 11.5) { // a sari's end: trimmed to its band, with a woven border
    float t = clamp((y - 1.0) / 0.47, 0.0, 1.0), fr = mix(0.1, 0.055, t) - abs((q.x - 0.135) * 0.894 + (y - 1.0) * 0.447), bk = 0.066 - abs(q.x + 0.098), d = cFrac > 0.5 ? min(bk, q.z * 2.0) : mix(fr, bk, cSm(-0.02, 0.04, q.z)); if (cFrac > 0.5) d = min(d, y - 0.64);
    if (d < 0.0) discard;
    vec3 gold = vec3(0.62, 0.40, 0.10), cloth = cCol; float bd = cSm(0.017 + aaB, 0.017 - aaB, d), m = 0.7 + 0.3 * sin((q.x + y + q.z) * 900.0) * cSm(0.003, 0.001, aaB);
    float pl = sin((d + 0.004 * w1.x) * 210.0) * fB; cG += vec3(0.894, 0.447, 0.0) * 0.28 * pl; cloth *= 0.92 + 0.12 * pl;
    cCol = mix(cloth, gold * m, bd * (1.0 - 0.8 * cBand(d - 0.0115, 0.0012, max(aaB, 0.0008)))); cRough = mix(0.62, 0.4, bd);
  } else if (jacket > 0.5) { // zipped track top: tee in the opening, ribbed hem and cuffs, stripes
    vec3 cream = vec3(0.80, 0.74, 0.62), rib = cCol * 0.5; cRough = 0.62;
    float w = y < 1.1 ? mix(0.012, 0.02, cSm(0.93, 1.1, y)) : y < 1.3 ? mix(0.02, 0.034, cSm(1.1, 1.3, y)) : mix(0.034, 0.056, cSm(1.3, 1.47, y)), d = ax - w;
    bool front = q.z < 0.0 && !cArm;
    if (cArm) { cCol = mix(cCol, cream, (cBand(q.z - 0.003, 0.0055, max(aaB, 0.0006)) + cBand(q.z - 0.021, 0.0055, max(aaB, 0.0006))) * step(0.2, ax) * step(0.925, y)); if (y > 1.3) cCol *= 1.0 - 0.45 * cBand(ax - 0.187, 0.0010, seam); }
    else { cCol = mix(cCol, cream, cBand(y - 1.318 - 0.25 * max(0.0, 0.1 - ax) * (1.0 - back), 0.011, max(aaB, 0.0007))); cCol *= 1.0 - 0.4 * cBand(y - 1.405, 0.0010, seam) * back; cCol *= 1.0 - 0.35 * cBand(ax - 0.128 - 0.02 * back, 0.0009, seam) * step(0.94, y) * step(y, 1.29); }
    float r = cArm ? cSm(0.9265, 0.9255, y) : cSm(0.9455, 0.9445, y); float ru = (cArm ? atan(q.z, ax - 0.224) * 0.03 : atan(q.x, -q.z) * 0.15) * 1500.0; cCol = mix(cCol, rib * (0.75 + 0.35 * sin(ru) * cSm(0.0028, 0.001, aaB)), r); cG += r * 0.45 * cos(ru) * vec3(1.0, 0.0, 0.5) * cSm(0.0028, 0.001, aaB);
    if (front) {
      vec3 tee = vec3(0.70, 0.67, 0.61) * (1.0 - 0.10 * (0.5 - 0.5 * sin(pA))) * mix(0.42, 1.0, cSm(0.0, 0.014, -d)); tee *= 1.0 - 0.35 * cBand(length(vec2(q.x, (y - 1.53) * 0.95)) - 0.075, 0.0012, seam);
      cCol = mix(cCol, vec3(0.42, 0.41, 0.39) * (0.6 + 0.6 * step(0.5, fract(y * 260.0)) * cSm(0.002, 0.0008, aaB) + 0.2), cBand(d - 0.0028, 0.0024, max(aaB, 0.0005)));
      cCol = mix(cCol, tee, cSm(aaB, -aaB, d)); cG.x += sign(q.x) * 0.9 * cBand(d - 0.0005, 0.003, 0.003); cRough = mix(cRough, 0.9, step(d, 0.0)); cCol *= 1.0 - 0.35 * cBand(d - 0.008, 0.0008, seam);
    }
  }
  else if (cPat > 5.5) cCol = mix(cCol, cCol * 0.42, cSm(0.5 - soft, 0.5 + soft, abs(fract(y * 11.0) - 0.5) * 2.0));
  else if (cPat > 4.5) { float a = atan(q.x, -q.z), pl = sin(a * 26.0 + 2.0 * w1.x) * cSm(1.02, 0.8, y) * (0.35 + 0.65 * cSm(1.1, 0.0, abs(a))), dl = cos(a * 26.0 + 2.0 * w1.x) * cSm(1.02, 0.8, y) * (0.35 + 0.65 * cSm(1.1, 0.0, abs(a))); cG += 0.4 * dl * fB * vec3(cos(a), 0.0, sin(a)); cCol *= 0.9 + 0.16 * pl; vec2 g = fract(vec2(a * 9.0, y * 20.0)) - 0.5; cCol = mix(cCol, cCol * 1.7 + 0.05, (1.0 - cSm(0.10, 0.16, length(g))) * 0.55); cRough = 0.6; }
  else if (cPat > 3.5) { // denim: faded thighs and knees, seams, pockets, fly
    cCol *= 0.84 + 0.3 * cNoise(q * vec3(9.0, 5.0, 9.0)) + 0.16 * sin((q.x + q.y + q.z) * 2400.0) * fine; cCol = mix(cCol, cCol * 1.55 + 0.01, 0.5 * cSm(0.06, 0.0, abs(ax - 0.1)) * cSm(0.24, 0.0, abs(y - 0.68)) * (1.0 - back * 0.6)); cCol *= 1.0 + 0.5 * aB * lB;
    float sd = cBand(q.z - 0.006, 0.0011, seam) * step(0.13, ax), hemL = cBand(y - 0.115, 0.0009, seam); cCol = mix(cCol, cCol * 0.45, sd); cCol = mix(cCol, vec3(0.42, 0.25, 0.09), 0.6 * max(cBand(q.z - 0.0105, 0.0006, seam) * step(0.13, ax), hemL));
    vec2 pk = abs(vec2(ax - 0.082, y - 0.885)) - vec2(0.05, 0.055); float pd = max(pk.x, pk.y + 0.25 * abs(ax - 0.082)); if (back > 0.5) cCol = mix(cCol, vec3(0.36, 0.22, 0.09), 0.55 * cBand(pd, 0.0008, seam)); else cCol *= 1.0 - 0.45 * cBand(length(vec2(ax - 0.17, y - 0.99)) - 0.075, 0.0012, seam) * step(0.85, y);
  }
  else if (cPat > 2.5) { vec2 g = vec2(cu * 34.0, y * 34.0); g.x += 0.5 * mod(floor(g.y), 2.0); float r = length(fract(g) - 0.5); cCol = mix(cCol, dot(cCol, vec3(0.33)) > 0.35 ? cCol * 0.35 : vec3(0.75, 0.70, 0.6), 1.0 - cSm(0.2 - soft * 0.4, 0.2 + soft * 0.4, r)); }
  else if (cPat > 1.5) { float g1 = cSm(0.72 - soft, 0.72 + soft, abs(fract(cu * 26.0) - 0.5) * 2.0), g2 = cSm(0.72 - soft, 0.72 + soft, abs(fract(y * 26.0) - 0.5) * 2.0), g3 = cSm(0.94 - soft, 0.94 + soft, abs(fract(cu * 26.0 + 0.5) - 0.5) * 2.0); cCol = mix(cCol, cCol * 0.42, 0.45 * (g1 + g2)); cCol = mix(cCol, vec3(0.75, 0.7, 0.62), 0.35 * g3); }
  else if (cPat > 0.5) cCol = mix(cCol, cCol * 0.5, 0.8 * cSm(0.7 - soft, 0.7 + soft, abs(fract(cu * 46.0) - 0.5) * 2.0));
  else if (legs) { // pressed trousers: a crease down the front, slant pockets, side seam
    float cd = ax - 0.1; cG.x += sign(q.x) * 0.35 * cBand(cd, 0.006, 0.006) * sign(cd) * (1.0 - back) * cSm(0.88, 0.75, y) * fB; cCol *= 1.0 - 0.4 * cBand(q.z - 0.006, 0.0009, seam) * step(0.13, ax);
    cCol *= 1.0 - 0.45 * cBand((ax - 0.135) * 0.9 - (y - 0.93) * -0.35, 0.0010, seam) * step(0.86, y) * step(y, 1.0) * (1.0 - back); cCol *= 1.0 - 0.45 * cBand(y - 0.955, 0.0011, seam) * step(abs(ax - 0.075), 0.05) * back;
  }
  if (cSlot > 0.5 && cSlot < 1.5 && jacket < 0.5) { // armhole and yoke seams, sleeve hem
    if (y > 1.28) cCol *= 1.0 - 0.32 * cBand(ax - 0.178 + 0.03 * cSm(1.36, 1.46, y), 0.0010, seam); if (cFlag > 0.5) cCol *= 1.0 - 0.25 * cBand(y - 1.41, 0.0009, seam) * back;
  }
  if (cFlag > 0.5 && q.z < 0.0 && y > 0.85 && !cArm) { // placket, buttons, chest pocket
    float pe = abs(q.x - 0.002) - 0.0145; cCol *= 1.0 - 0.38 * cBand(pe, 0.0009, seam) - 0.1 * cSm(0.006, 0.0, pe) * step(0.0, pe); cG.x += 0.35 * sign(q.x) * cBand(pe, 0.0016, 0.0012);
    vec2 bt = vec2(q.x, (fract(y * 11.5) - 0.5) / 11.5); float br = length(bt); cCol = mix(cCol, cCol * 0.6, cSm(0.0075, 0.005, br) * step(y, 1.46)); cCol = mix(cCol, vec3(0.62, 0.6, 0.56) * (1.0 - 0.6 * cSm(0.0014, 0.0006, abs(br - 0.0014))), cSm(0.0052, 0.0044, br) * step(y, 1.46));
    vec2 pk = abs(vec2(q.x + 0.075, y - 1.335)) - vec2(0.036, 0.042); float pd = max(pk.x, pk.y); cCol *= 1.0 - 0.35 * cBand(pd, 0.0009, seam) - 0.3 * cBand(y - 1.365, 0.0009, seam) * step(pk.x, 0.0); cG.y -= 0.5 * cBand(pd, 0.0016, 0.0012);
  }
}
diffuseColor.rgb = cCol;`;
const BUMP = /* glsl */`#include <normal_fragment_maps>
{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection, lim = 0.7 * max(length(sx), length(sy));
  normal = normalize(abs(det) * normal - sign(det) * (clamp(dot(cG, dFdx(vBind)), -lim, lim) * r1 + clamp(dot(cG, dFdy(vBind)), -lim, lim) * r2) + normal * 1e-9);
  if (cSlot < 0.5) normal = normalize(normal + viewMatrix[1].xyz * 0.16 - normalize(-vViewPosition) * 0.06); } // light bleeds round skin`;

// One set of meshes, many people: the aux bone also carries how this person's features and build
// differ, and the bind position is moved by it. vBind stays put, so what is drawn follows.
const MORPH = /* glsl */`#include <common>
varying vec3 vBind; varying vec3 vAux; varying float vFill; varying float vMouth; varying vec4 vFace; varying vec2 vLook;
float mG(float x, float c, float r) { x = (x - c) / r; return exp(-x * x); }
// Moves the bind position. A: jaw, nose width, nose length, brow. C: cheeks, lips, eyes, chin. D: belly, girth, shoulders. All about -1..1.
// F, near people only (mood.js): [0] smile, corners down, grimace, sneer; [1] inner brow (− angry), outer brow, lids (+ wide), jaw; [2] look up; [3].w near.
// under: 1 below the line of the lips, taken once per vertex so that the edge of an open mouth keeps the lips' own normals.
vec3 cMorph(vec3 p, vec4 A, vec4 C, vec3 D, mat4 F, float under, float open) {
  float a = abs(p.x), s = p.x < 0.0 ? -1.0 : 1.0; vec3 q = p;
  if (p.y > 1.5) {
    float f = 1.0 - smoothstep(-0.06, -0.02, p.z), up = smoothstep(1.5, 1.54, p.y);
    q.x *= 1.0 + 0.15 * A.x * up * (1.0 - smoothstep(1.565, 1.625, p.y));
    q.y -= 0.0085 * C.w * up * (1.0 - smoothstep(1.538, 1.585, p.y)) * f; q.z -= 0.005 * C.w * mG(p.y, 1.535, 0.016) * f;
    float n = mG(p.x, 0.0, 0.021) * (1.0 - smoothstep(-0.084, -0.066, p.z)), nb = mG(p.y, 1.604, 0.017), nr = mG(p.y, 1.628, 0.017);
    q.x *= 1.0 + 0.32 * A.y * n * nb; q.z -= n * (0.0065 * A.z * nb + 0.0045 * (A.z * 0.6 + A.w * 0.5) * nr); q.y -= 0.004 * A.z * n * nb;
    q.z -= 0.0042 * A.w * mG(p.y, 1.661, 0.0085) * f * (1.0 - smoothstep(0.045, 0.062, a)); q.y -= 0.0022 * A.w * mG(p.y, 1.659, 0.008) * f;
    float k = mG(a, 0.047, 0.02) * mG(p.y, 1.607, 0.022) * f; q.x += s * 0.0052 * C.x * k; q.z -= 0.005 * C.x * k;
    float l = mG(a, 0.0, 0.022) * mG(p.y, 1.5705, 0.0095) * f; q.z -= 0.0032 * C.y * l; q.y += (p.y - 1.5707) * 0.5 * C.y * l; q.x *= 1.0 + 0.12 * C.y * l;
    float e = mG(a, 0.031, 0.02) * mG(p.y, 1.6395, 0.014) * f; q.x += s * (a - 0.031) * 0.16 * C.z * e; q.y += (p.y - 1.6395) * 0.2 * C.z * e + (a - 0.031) * 0.13 * A.y * e;
    if (F[3].w > 0.5 && f > 0.0) {
      vec4 M = F[0], Q = F[1]; float cn = mG(a, 0.0245, 0.0115) * mG(p.y, 1.5707, 0.0125) * f, lipm = (1.0 - smoothstep(0.014, 0.026, a)) * f;
      q.x += s * cn * (0.0052 * M.x + 0.0050 * M.z - 0.0012 * M.y); q.y += cn * (0.0068 * M.x - 0.0062 * M.y); q.z += cn * (0.0028 * M.x + 0.0022 * M.z);
      float ck = mG(a, 0.041, 0.017) * mG(p.y, 1.6065, 0.014) * f; q.y += ck * (0.0032 * M.x + 0.0022 * M.w); q.z -= ck * (0.0042 * M.x + 0.0018 * M.w);
      q.y += lipm * (1.0 - under) * mG(p.y, 1.5745, 0.0095) * (0.0034 * M.z + 0.0030 * M.w + 0.0016 * open) + mG(a, 0.011, 0.008) * mG(p.y, 1.603, 0.008) * f * 0.0022 * M.w;
      q.z -= 0.0030 * M.y * mG(p.y, 1.560, 0.007) * lipm;
      float jw = mix(under * (1.0 - 0.30 * (a * a) / 0.00055), 1.0 - smoothstep(1.546, 1.600, p.y), smoothstep(0.013, 0.0265, a)) * (1.0 - smoothstep(-0.035, 0.022, p.z));
      q.y -= jw * 0.0135 * open + under * lipm * mG(p.y, 1.566, 0.010) * 0.0040 * M.z; q.z += jw * 0.0045 * open; q.x *= 1.0 - 0.05 * open * lipm * mG(p.y, 1.5707, 0.016);
      float by = smoothstep(1.6475, 1.6570, p.y) * (1.0 - smoothstep(1.6680, 1.6960, p.y)) * f, bi = mG(a, 0.0155, 0.0135), bo = mG(a, 0.043, 0.0155), an = max(0.0, -Q.x);
      q.y += by * (bi * 0.0062 * Q.x + bo * 0.0056 * Q.y); q.x -= s * by * bi * 0.0036 * an; q.z -= by * bi * 0.0026 * an;
      float lo = mG(a, 0.031, 0.017) * mG(p.y, 1.6300, 0.0065) * f * (max(0.0, -Q.z) + 0.5 * M.x); q.y += 0.0020 * lo; q.z -= 0.0014 * lo;
    }
    float w = smoothstep(1.5, 1.58, p.y); q.x *= 1.0 + 0.055 * D.y * w; q.y += (q.y - 1.56) * 0.06 * C.w * w;
  } else {
    float b = mG(p.y, 1.09, 0.13) * (1.0 - smoothstep(0.16, 0.185, a)); q.z -= 0.075 * D.x * b * (1.0 - smoothstep(-0.07, 0.03, p.z)); q.x *= 1.0 + 0.14 * D.x * b;
    float arm = smoothstep(0.16, 0.178, a) * smoothstep(0.9, 1.0, p.y); q.x += s * (a - 0.205) * 0.2 * D.y * arm; q.z += (p.z - 0.008) * 0.2 * D.y * arm;
    q.x += s * 0.02 * D.z * max(arm * smoothstep(0.9, 1.2, p.y), smoothstep(1.24, 1.4, p.y) * smoothstep(0.05, 0.16, a)) * (1.0 - smoothstep(1.44, 1.5, p.y));
    float leg = (1.0 - smoothstep(0.8, 0.9, p.y)) * smoothstep(0.1, 0.2, p.y); q.x += s * (a - 0.095) * 0.16 * D.y * leg; q.z += p.z * 0.14 * D.y * leg;
  }
  return q;
}`;
const NORMAL = /* glsl */`#include <beginnormal_vertex>
mat4 mX = getBoneMatrix(21.0); vec4 mA = mX[0], mC = mX[1]; vec3 mD = mX[2].yzw; mat4 mF = position.y > 1.5 ? getBoneMatrix(24.0) : mat4(0.0); float mU = 1.0 - step(1.5707, position.y), mO = max(0.0, mX[3].w - 1.0);
if (mF[3].w > 0.5) { mC.w -= 1.1 * mO; mC.y -= 0.5 * mO; } // scenes.js lengthens the chin as it opens the mouth: near by, the jaw really turns
mO = mO * 0.85 + mF[1].w; vec3 mP = cMorph(position, mA, mC, mD, mF, mU, mO);
{ vec3 mT = normalize(abs(objectNormal.y) < 0.9 ? cross(objectNormal, vec3(0.0, 1.0, 0.0)) : cross(objectNormal, vec3(1.0, 0.0, 0.0))), mB = cross(objectNormal, mT); vec3 mN = cross(cMorph(position + mT * 0.0015, mA, mC, mD, mF, mU, mO) - mP, cMorph(position + mB * 0.0015, mA, mC, mD, mF, mU, mO) - mP); float mL = length(mN); if (mL > 1e-9) objectNormal = mN / mL * (dot(mN, objectNormal) < 0.0 ? -1.0 : 1.0); }`;

export function characterDetail(sh) {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', MORPH).replace('#include <beginnormal_vertex>', NORMAL).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mP; vBind = position; vAux = getBoneMatrix(21.0)[3].xyz; vFill = getBoneMatrix(21.0)[2].x; vMouth = mF[3].w > 0.5 ? 0.0 : mX[3].w - 1.0; vFace = vec4(mF[1].z, mF[0].x, mF[1].x, mF[3].w > 0.5 ? 0.0151 * mO + 0.0070 * mF[0].z + 0.0026 * mF[0].w : 0.0); vLook = vec2(mF[2].x, mF[1].y);');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', PARS).replace('#include <shadowmap_pars_fragment>', SHADOWS()).replace('#include <color_fragment>', COLOR)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = cRough;').replace('#include <normal_fragment_maps>', BUMP)
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float cRim = 1.0 - abs(dot(normal, normalize(vViewPosition))); totalEmissiveRadiance += vFill * (cCol * (0.12 + 1.25 * cSm(-0.25, 1.0, dot(normal, normalize(normalize(vViewPosition) + vec3(-0.75, 0.55, 0.0))))) + (cCol + 0.03) * cRim * cRim * 1.6); }'); // the player's own fill and rim light at night
}
