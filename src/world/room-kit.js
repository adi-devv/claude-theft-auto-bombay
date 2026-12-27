// Kit for the walk-in rooms: a small geometry builder and one shader that lights a room by itself
// (lamps, window light, corner shading, box reflections), so a room looks the same whatever the
// street outside is doing. Room space: +X right, +Y up, −Z away from the door.
import * as THREE from 'three';

// Surface patterns, chosen per vertex.
export const M = { plain: 0, wood: 1, checker: 2, marble: 3, books: 4, sign: 5, mirror: 6, window: 7, lamp: 8, plaster: 9, metal: 10, water: 11, fish: 12, stone: 13, parquet: 14, cloth: 15, glass: 16, sand: 17, wet: 18 };

const c = new THREE.Color();
export class Room {
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.k = []; this.ix = []; this.ox = this.oy = this.oz = 0; this.cs = 1; this.sn = 0; this.h = 0; this.col = [1, 1, 1]; this.m = 0; this.e = 0; this.solids = []; this.seats = []; }
  at(x = 0, y = 0, z = 0, h = 0) { this.ox = x; this.oy = y; this.oz = z; this.cs = Math.cos(h); this.sn = Math.sin(h); this.h = h; return this; }
  mat(m, hex, extra = 0) { this.m = M[m]; if (hex !== undefined) { c.set(hex); this.col = [c.r, c.g, c.b]; } this.e = extra; return this; } // extra: seed, or glow of a sign
  v(x, y, z, nx, ny, nz, u = 0, w = 0) {
    this.p.push(this.ox + x * this.cs - z * this.sn, this.oy + y, this.oz + x * this.sn + z * this.cs);
    this.n.push(nx * this.cs - nz * this.sn, ny, nx * this.sn + nz * this.cs); this.t.push(u, w); this.c.push(...this.col); this.k.push(this.m, this.e); return this.p.length / 3 - 1;
  }
  // Four corners anticlockwise seen from the front; uv runs a→b, a→d in metres unless given.
  quad(a, b, d, e, uv) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - a[0], vy = e[1] - a[1], vz = e[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const q = uv || [0, 0, Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz)];
    const i = this.v(...a, nx, ny, nz, q[0], q[1]); this.v(...b, nx, ny, nz, q[2], q[1]); this.v(...d, nx, ny, nz, q[2], q[3]); this.v(...e, nx, ny, nz, q[0], q[3]);
    this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3); return this;
  }
  // Upright panel facing `h` (0 = towards −Z), centre of its base at x, y, z.
  panel(x, y, z, w, ht, h, uv) {
    const s = Math.cos(h) * w / 2, t = Math.sin(h) * w / 2; // left end seen from the front is on the panel's own right
    return this.quad([x + s, y, z + t], [x - s, y, z - t], [x - s, y + ht, z - t], [x + s, y + ht, z + t], uv);
  }
  // Box by centre of its base. skip: letters of faces left out (f front +z, b back, l, r, t, u under)
  box(x, y, z, w, h, d, skip = 'u') {
    const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2, s = (k) => !skip.includes(k);
    if (s('f')) this.quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]);
    if (s('b')) this.quad([x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0]);
    if (s('l')) this.quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0]);
    if (s('r')) this.quad([x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1]);
    if (s('t')) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (s('u')) this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
    return this;
  }
  // Turned shape: [radius, height] pairs, bottom to top.
  lathe(x, y, z, prof, seg = 14, squash = 1) {
    for (let j = 0; j + 1 < prof.length; j++) {
      const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], l = Math.hypot(h1 - h0, r0 - r1) || 1, nr = (h1 - h0) / l, ny = (r0 - r1) / l, b = this.p.length / 3;
      for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2, s = Math.sin(a), q = Math.cos(a); this.v(x + s * r0, y + h0, z + q * r0 * squash, s * nr, ny, q * nr, i / seg, h0); this.v(x + s * r1, y + h1, z + q * r1 * squash, s * nr, ny, q * nr, i / seg, h1); }
      for (let i = 0; i < seg; i++) { const q = b + i * 2; this.ix.push(q, q + 2, q + 3, q, q + 3, q + 1); }
    }
    return this;
  }
  cyl(x, y, z, r, h, seg = 12) { return this.lathe(x, y, z, [[r, 0], [r, h], [0, h]], seg); }
  // Round bar through a list of points.
  tube(pts, r, seg = 6) {
    const A = new THREE.Vector3(), U = new THREE.Vector3(), V = new THREE.Vector3(), b = this.p.length / 3, n = pts.length;
    for (let j = 0; j < n; j++) {
      const a = pts[Math.max(0, j - 1)], d = pts[Math.min(n - 1, j + 1)]; A.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]).normalize(); U.set(0, 1, 0); if (Math.abs(A.y) > 0.9) U.set(1, 0, 0); U.cross(A).normalize(); V.crossVectors(A, U);
      for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2, s = Math.sin(t), q = Math.cos(t), nx = U.x * q + V.x * s, ny = U.y * q + V.y * s, nz = U.z * q + V.z * s; this.v(pts[j][0] + nx * r, pts[j][1] + ny * r, pts[j][2] + nz * r, nx, ny, nz, i / seg, j * 0.2); }
    }
    for (let j = 0; j + 1 < n; j++) for (let i = 0; i < seg; i++) { const q = b + j * (seg + 1) + i, w = q + seg + 1; this.ix.push(q, q + 1, w + 1, q, w + 1, w); }
    return this;
  }
  // Collider in room space, turned with the current transform.
  solid(x, z, w, d, y1 = 1, o = {}) { this.solids.push({ x: this.ox + x * this.cs - z * this.sn, z: this.oz + x * this.sn + z * this.cs, hx: w / 2, hz: d / 2, rot: this.h, y1, ...o }); return this; }
  build() {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('uv', f(this.t, 2)); g.setAttribute('aCol', f(this.c, 3)); g.setAttribute('aKind', f(this.k, 2)); g.setIndex(this.ix); return g;
  }
}

const vert = /* glsl */`
attribute vec3 aCol; attribute vec2 aKind;
uniform float uTime; uniform vec3 uOrg;
varying vec3 vP, vN, vC; varying vec2 vT; varying float vS, vG, vK;
void main() {
  vec3 p = position; mat4 im = mat4( 1.0 );
  #ifdef USE_INSTANCING
    im = instanceMatrix;
  #endif
  vK = aKind.x; vS = 0.0; vG = aKind.y;
  if ( abs( aKind.x - ${M.fish}.0 ) < 0.5 ) { float ph = im[3].x * 3.1 + im[3].z * 1.7; p.x += sin( uTime * 7.0 + ph - p.z * 7.0 ) * 0.09 * smoothstep( -0.35, 0.6, p.z ); vS = p.y; }
  vec4 w = modelMatrix * im * vec4( p, 1.0 );
  vP = w.xyz - uOrg; vN = normalize( mat3( modelMatrix ) * mat3( im ) * normal ); vC = aCol;
  #ifdef USE_INSTANCING_COLOR
    vC *= instanceColor.rgb;
  #endif
  vT = uv; gl_Position = projectionMatrix * viewMatrix * w;
}`;

const frag = /* glsl */`
uniform float uTime, uInv, uDay, uGrey; uniform vec3 uOrg, uMin, uMax, uAmb, uWall, uLow; uniform vec4 uLampP[8]; uniform vec3 uLampC[8]; uniform vec4 uWinP[4]; uniform sampler2D uSign;
varying vec3 vP, vN, vC; varying vec2 vT; varying float vS, vG, vK;
float h1( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float ns( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h1( i ), h1( i + vec2( 1, 0 ) ), f.x ), mix( h1( i + vec2( 0, 1 ) ), h1( i + vec2( 1, 1 ) ), f.x ), f.y ); }
float fb( vec2 p ) { return ns( p ) * 0.5 + ns( p * 2.1 + 7.0 ) * 0.3 + ns( p * 4.3 + 3.0 ) * 0.2; }
vec3 day() { return mix( mix( vec3( 0.03, 0.045, 0.09 ), vec3( 1.5, 1.42, 1.25 ), uDay ), mix( vec3( 0.03, 0.04, 0.07 ), vec3( 0.62, 0.68, 0.75 ), uDay ), uGrey ); }
// What a polished surface shows: the room as a plain box with its lamps and windows.
vec3 room( vec3 p, vec3 r ) {
  vec3 q = ( mix( uMin, uMax, step( vec3( 0.0 ), r ) ) - p ) / ( r + vec3( 1e-5 ) ); float t = min( q.x, min( q.y, q.z ) ); vec3 h = p + r * t;
  vec3 c = q.y <= t + 1e-4 ? ( r.y > 0.0 ? uWall * 0.8 : uLow * 0.5 ) : mix( uLow * 0.55, uWall * 0.75, smoothstep( 1.35, 1.45, h.y ) );
  for ( int i = 0; i < 8; i++ ) { vec3 d = uLampP[i].xyz - p; float l = length( d ), k = dot( d / l, r ); c += uLampC[i] * smoothstep( 1.0 - 0.022 / ( l * l ), 1.0 - 0.012 / ( l * l ), k ) * 2.2; }
  for ( int i = 0; i < 4; i++ ) { vec4 w = uWinP[i]; if ( w.w <= 0.0 ) continue; float d = length( h - w.xyz ); c += day() * smoothstep( w.w, w.w * 0.5, d ) * 0.7; }
  return c;
}
void main() {
  int K = int( vK + 0.5 );
  vec3 N = normalize( vN ), V = normalize( cameraPosition - uOrg - vP ), alb = vC, emi = vec3( 0.0 ); float gloss = 0.0, spec = 0.04;
  if ( K == ${M.wood} ) { vec2 u = abs( N.y ) > 0.7 ? vP.xz : vec2( vP.x + vP.z, vP.y ); float g = fb( vec2( u.x * 2.0, u.y * 22.0 ) + vG ); alb *= 0.68 + 0.5 * g; gloss = 0.35; }
  else if ( K == ${M.checker} ) { vec2 u = vP.xz / 0.45, f = fwidth( u ); vec2 s = clamp( ( abs( fract( u * 0.5 ) - 0.5 ) - 0.25 ) / max( f * 0.5, vec2( 1e-4 ) ), -1.0, 1.0 ); float k = s.x * s.y * 0.5 + 0.5; alb = mix( vC, vec3( 0.035, 0.04, 0.045 ), k ); alb *= 0.8 + 0.35 * fb( vP.xz * 3.0 ); vec2 e = abs( fract( u ) - 0.5 ); alb *= 1.0 - 0.45 * smoothstep( 0.475, 0.495, max( e.x, e.y ) ) * ( 1.0 - smoothstep( 0.1, 0.4, f.x + f.y ) ); gloss = 0.7; spec = 0.05; }
  else if ( K == ${M.marble} ) { vec2 u = ( abs( N.y ) > 0.6 ? vP.xz : vec2( vP.x + vP.z, vP.y ) ) * 2.2; float w = fb( u * 1.5 + fb( u * 3.0 ) * 2.0 ); alb *= 0.84 + 0.16 * smoothstep( 0.0, 0.09, abs( w - 0.5 ) ) + 0.08 * ( w - 0.5 ); gloss = 0.7; spec = 0.05; }
  else if ( K == ${M.books} ) { // uv in metres: rows of spines between shelves
    float row = floor( vT.y / 0.36 ), y = fract( vT.y / 0.36 ) * 0.36, x = vT.x + h1( vec2( row, vG ) ) * 3.0, b = floor( x / 0.052 ), fx = fract( x / 0.052 ), r = h1( vec2( b, row + vG * 7.0 ) ), q = h1( vec2( b + 31.0, row ) ), ht = 0.2 + 0.09 * r;
    vec3 sp = q < 0.3 ? vec3( 0.16, 0.035, 0.03 ) : q < 0.5 ? vec3( 0.05, 0.09, 0.06 ) : q < 0.68 ? vec3( 0.05, 0.06, 0.12 ) : q < 0.85 ? vec3( 0.2, 0.12, 0.05 ) : vec3( 0.36, 0.3, 0.2 );
    sp *= 0.6 + 0.8 * r; sp *= 0.45 + 0.9 * smoothstep( 0.0, 0.35, fx ) * smoothstep( 1.0, 0.65, fx ); float gd = step( abs( y - ht * 0.78 ), 0.006 ) + step( abs( y - ht * 0.2 ), 0.005 ); sp = mix( sp, vec3( 0.5, 0.36, 0.12 ), clamp( gd, 0.0, 1.0 ) * 0.7 );
    alb = y > 0.335 ? vC : y > ht || r > 0.95 ? vec3( 0.012, 0.009, 0.007 ) : sp; gloss = 0.1; }
  else if ( K == ${M.sign} ) { vec4 s = texture2D( uSign, vT ); alb = s.rgb; emi = s.rgb * vG; }
  else if ( K == ${M.mirror} ) { vec3 r = reflect( -V, N ); r += ( vec3( ns( vP.zy * 3.0 ), ns( vP.xy * 3.0 + 9.0 ), 0.5 ) - 0.5 ) * 0.004; float e = min( min( vT.x, 1.0 - vT.x ) * 1.4, min( vT.y, 1.0 - vT.y ) ); emi = room( vP + N * 0.02, r ) * vec3( 0.8, 0.84, 0.82 ) * ( 0.6 + 0.4 * smoothstep( 0.0, 0.05, e ) ) * ( 0.8 + 0.25 * fb( vP.yz * 2.0 + vP.xy ) ); alb = vec3( 0.0 ); spec = 0.0; }
  else if ( K == ${M.window} ) { float g = 0.75 + 0.3 * fb( vP.xy * 1.3 + vP.z ); emi = day() * vC * g; alb = vec3( 0.02 ); gloss = 1.0; }
  else if ( K == ${M.lamp} ) { emi = vC * ( 1.0 + 1.6 * pow( max( dot( N, V ), 0.0 ), 2.0 ) ); alb = vec3( 0.0 ); spec = 0.0; }
  else if ( K == ${M.plaster} ) { vec2 u = abs( N.x ) > 0.5 ? vP.zy : abs( N.y ) > 0.5 ? vP.xz : vP.xy; alb *= 0.88 + 0.18 * fb( u * 0.9 ) + 0.05 * ( ns( u * 40.0 ) - 0.5 ); }
  else if ( K == ${M.metal} ) { gloss = 0.85; spec = 0.5; alb *= 0.45; }
  else if ( K == ${M.stone} ) { vec2 u = abs( N.x ) > 0.5 ? vP.zy : abs( N.y ) > 0.5 ? vP.xz : vP.xy; alb *= 0.72 + 0.4 * fb( u * 5.0 ) + 0.12 * ( ns( u * 60.0 ) - 0.5 ); gloss = 0.08; }
  else if ( K == ${M.parquet} ) { vec2 u = vP.xz / 0.6, i = floor( u ), f = fract( u ); if ( mod( i.x + i.y, 2.0 ) > 0.5 ) f = f.yx; float s = floor( f.x * 5.0 ); alb *= ( 0.72 + 0.4 * h1( i * 7.0 + s ) ) * ( 0.75 + 0.4 * ns( vec2( f.x * 60.0, f.y * 4.0 ) + i * 9.0 ) ); gloss = 0.55; }
  else if ( K == ${M.cloth} ) { alb *= 0.85 + 0.25 * ns( ( vP.xz + vP.y ) * 90.0 ); }
  else if ( K == ${M.glass} ) { gloss = 1.0; spec = 0.08; }
  else if ( K == ${M.sand} ) { alb *= 0.7 + 0.5 * fb( vP.xz * 9.0 + vP.y ); }
  else if ( K == ${M.wet} ) { alb *= 0.75 + 0.4 * fb( vP.xz * 1.6 ); vec2 e = abs( fract( vP.xz / 1.2 ) - 0.5 ); alb *= 1.0 - 0.4 * smoothstep( 0.488, 0.496, max( e.x, e.y ) ); gloss = 0.55; }
  // Light: sky-to-floor fill, lamps, windows, and darker corners.
  vec3 dd = max( min( vP - uMin, uMax - vP ) + abs( N ) * 9.0, vec3( 0.0 ) );
  float ao = mix( 0.55, 1.0, smoothstep( 0.0, 0.9, dd.x ) ) * mix( 0.55, 1.0, smoothstep( 0.0, 0.9, dd.z ) ) * mix( 0.6, 1.0, smoothstep( 0.0, 0.7, dd.y ) );
  vec3 L = uAmb * ( 0.72 + 0.28 * N.y ) * ao, S = vec3( 0.0 );
  for ( int i = 0; i < 8; i++ ) { vec3 d = uLampP[i].xyz - vP; float l2 = dot( d, d ); d /= sqrt( l2 ); float a = 1.0 / ( 1.0 + l2 * uLampP[i].w ), n = max( 0.0, dot( N, d ) * 0.8 + 0.2 ); L += uLampC[i] * a * n * mix( ao, 1.0, 0.5 ); S += uLampC[i] * a * pow( max( dot( N, normalize( d + V ) ), 0.0 ), 20.0 + 200.0 * gloss ) * ( 0.2 + 3.0 * gloss ); }
  for ( int i = 0; i < 4; i++ ) { vec4 w = uWinP[i]; if ( w.w <= 0.0 ) continue; vec3 d = w.xyz - vP; float l = length( d ); L += day() * w.w * max( 0.0, dot( N, d / l ) * 0.7 + 0.3 ) * 1.1 / ( 1.0 + l * l * 0.12 ) * ao; }
  if ( K == ${M.water} || K == ${M.fish} || K == ${M.sand} || K == ${M.wet} ) { // lit from the top of the tank, with moving ripples of light
    vec2 u = vP.xz * 2.4 + vP.y * 0.8 + vP.xy; float a = sin( u.x * 2.1 + uTime * 1.1 + sin( u.y * 1.7 + uTime * 0.7 ) * 1.4 ), b = sin( u.y * 2.6 - uTime * 0.9 + sin( u.x * 1.9 - uTime ) * 1.3 ), k = pow( 1.0 - abs( a + b ) * 0.5, 4.0 );
    float up = clamp( ( vP.y - 0.8 ) / 2.2, 0.0, 1.0 ); vec3 W = mix( vec3( 0.16, 0.42, 0.55 ), vec3( 0.6, 1.0, 1.05 ), up );
    if ( K == ${M.wet} ) L *= 0.85 + 0.9 * k; // a floor under the light of the tanks
    else if ( K == ${M.water} ) { emi = vC * W * ( 0.42 + 0.55 * up + 0.35 * k * up ) * ( 0.85 + 0.2 * fb( vP.xy * 2.0 + vP.z ) ); alb = vec3( 0.0 ); spec = 0.0; }
    else { if ( K == ${M.fish} ) { alb = mix( alb, vec3( 0.75 ), smoothstep( 0.02, -0.12, vS ) * 0.6 ); if ( vG > 0.5 ) alb *= mix( 1.0, 0.25, step( 0.62, fract( vT.y * vG ) ) ); gloss = 0.25; } L = W * ( 0.75 + 0.3 * N.y + 0.7 * k ) * 1.15; S *= 0.2; }
  }
  vec3 c = alb * L + S * spec + emi;
  if ( gloss > 0.3 && spec > 0.0 ) { float F = spec + ( 0.9 - spec ) * pow( 1.0 - max( dot( N, V ), 0.0 ), 5.0 ) * gloss; c += room( vP + N * 0.02, reflect( -V, N ) ) * F * gloss * ( K == ${M.metal} ? vC : vec3( 1.0 ) ); }
  gl_FragColor = vec4( c * uInv, 1.0 );
}`;

const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
export function roomMaterial() {
  const v3 = () => new THREE.Vector3();
  return new THREE.ShaderMaterial({ name: 'room', vertexShader: vert, fragmentShader: frag, fog: false, uniforms: {
    uTime: { value: 0 }, uInv: { value: 1 }, uDay: { value: 1 }, uGrey: { value: 0 }, uOrg: { value: v3() }, uMin: { value: v3() }, uMax: { value: v3() }, uAmb: { value: new THREE.Color() }, uWall: { value: new THREE.Color() }, uLow: { value: new THREE.Color() },
    uLampP: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 50, 0, 1)) }, uLampC: { value: Array.from({ length: 8 }, () => new THREE.Color(0, 0, 0)) }, uWinP: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uSign: { value: blank },
  } });
}

// Lettering and pictures of a room on one canvas: cells are [id, w, h, draw(ctx, w, h)].
export function signSheet(size, cells) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const x = cv.getContext('2d'), uv = {}; let px = 0, py = 0, row = 0; x.fillStyle = '#777'; x.fillRect(0, 0, size, size);
  for (const [id, w, h, draw] of cells) {
    if (px + w > size) { px = 0; py += row; row = 0; } if (py + h > size) throw new Error(`room signs: no space for ${id}`);
    x.save(); x.beginPath(); x.rect(px, py, w, h); x.clip(); x.translate(px, py); draw(x, w, h); x.restore();
    uv[id] = [(px + 1) / size, 1 - (py + h - 1) / size, (px + w - 1) / size, 1 - (py + 1) / size]; px += w; row = Math.max(row, h);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { tex: t, uv };
}
// Lines of text on a board: [text, height share, font, align]; "a|b" sets a left and b right.
export function board(bg, fg, lines, o = {}) {
  return (x, w, h) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h); if (o.rim !== false) { x.strokeStyle = o.rim || fg; x.lineWidth = Math.max(2, h * 0.015); x.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08); }
    x.fillStyle = fg; x.textBaseline = 'middle'; let y = 0.5 - (lines.reduce((s, l) => s + l[1], 0) * 1.25) / 2;
    for (const [t, s, f = 'Georgia, serif', al = 'center'] of lines) {
      const parts = String(t).split('|'); let px = s * h; x.font = `${px}px ${f}`; const wd = parts.reduce((q, p) => q + x.measureText(p).width, 0) * (parts.length > 1 ? 1.15 : 1); if (wd > w * 0.86) { px *= (w * 0.86) / wd; x.font = `${px}px ${f}`; }
      y += s * 0.625; if (parts.length > 1) { x.textAlign = 'left'; x.fillText(parts[0], w * 0.07, y * h); x.textAlign = 'right'; x.fillText(parts[1], w * 0.93, y * h); } else { x.textAlign = al; x.fillText(t, al === 'left' ? w * 0.07 : w / 2, y * h); } y += s * 0.625;
    }
  };
}
