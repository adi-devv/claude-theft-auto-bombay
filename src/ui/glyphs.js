// The game's icon set: SVG path strings on a 24×24 grid (weapons on 64×24), shared by the
// minimap, the HUD, the menus and the world markers. Owner: PLAY.
export const GLYPH = {
  tiffin: 'M8 4.5h8V3H8z M6.5 6h11v4h-11z M5.500 11h13v4h-13z M6.500 16h11v4.500h-11z',
  target: 'M12 2.500l9.500 9.500-9.500 9.500-9.500-9.500z M12 8l-4 4 4 4 4-4z',
  cup: 'M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z M16.800 9h1.200a3 3 0 0 1 0 6h-1.500l.300-1.700h1.200a1.300 1.300 0 0 0 0-2.600h-1.200z M4 19.500h12V21H4z M7 3h1.400v3.400H7z M11 3h1.400v3.400H11z',
  umbrella: 'M12 2.500c5.500 0 9.500 4 9.500 9.500h-19c0-5.500 4-9.500 9.500-9.500z M11.100 12.500h1.800v5.700a2.900 2.900 0 0 1-5.800 0h1.800a1.100 1.100 0 0 0 2.200 0z',
  wrench: 'M21 6.500a5 5 0 0 1-6.700 4.700L7 18.500a2.100 2.100 0 0 1-3-3l7.300-7.300A5 5 0 0 1 17.500 3l-3 3 .600 2.900 2.900.600z',
  flag: 'M5 2.500h1.800V21.500H5z M7.500 4h11l-2.500 4 2.500 4h-11z',
  person: 'M12 3.200a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400z M5.500 20.500c0-5.500 2.500-9 6.500-9s6.500 3.500 6.500 9z',
  cross: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  shield: 'M12 2.500l8 3v6c0 5-3.400 8.500-8 10-4.600-1.500-8-5-8-10v-6z',
  dome: 'M12 1.500l1 3.500c4 .800 6.500 3.500 6.500 8h-15c0-4.500 2.500-7.200 6.500-8z M3.500 14.500h17V21h-4v-3.500h-3V21h-3v-3.500h-3V21h-4z',
  arch: 'M3 21V4h18v17h-4.500v-8a4.500 4.500 0 0 0-9 0v8z',
  tower: 'M12 1.500l2.500 5.500v11h-5V7z M6.500 19h11v2.500h-11z',
  film: 'M3 5h18v14H3z M5 7h2v2H5z M5 11h2v2H5z M5 15h2v2H5z M17 7h2v2h-2z M17 11h2v2h-2z M17 15h2v2h-2z',
  pav: 'M3 11c0-4.500 4-7 9-7s9 2.500 9 7z M2 12.500h20v2.500H2z M3.500 16.500h17c0 2.500-2 4-4 4h-9c-2 0-4-1.500-4-4z',
  boat: 'M11 2h2v10h-2z M14 4l6 8h-6z M10 5v7H5z M2 14h20l-3 6H5z',
  train: 'M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3l2 3h-2.500l-2-3h-5l-2 3H5l2-3a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2z M6.500 6v5h11V6z M7 13.200h2.200v2H7z M14.800 13.200H17v2h-2.200z',
  stadium: 'M12 5c5.500 0 10 3 10 7s-4.500 7-10 7-10-3-10-7 4.500-7 10-7z M12 8.500c-3.600 0-6.500 1.500-6.500 3.500s2.900 3.500 6.500 3.500 6.500-1.500 6.500-3.500-2.900-3.500-6.500-3.500z',
  pin: 'M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z M12 6.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  car: 'M5.500 9l1.800-4.500h9.400L18.500 9 21 10.500V17h-2v2h-2.500v-2h-9v2H5v-2H3v-6.500z M5.500 12v2H8v-2z M16 12v2h2.500v-2z',
  cash: 'M2.500 6h19v12h-19z M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',
  block: 'M4 21V8h7V3h9v18z',
  home: 'M12 2.500l10 9h-3v9.500h-5v-6h-4v6H5v-9.500H2z',
  door: 'M5 2.500h14V21.500H5z M7.500 5v14h9V5z M8.500 6l6 2v11l-6 1.500z',
};
export const WEAPON_GLYPH = {
  fist: 'M20 7c0-2.200 4.300-2.200 4.600 0 .200-2.200 4.600-2.200 4.900 0 .300-2.200 4.600-2.200 4.900 0 .600-1.800 4.600-1.500 4.600 1v7c0 4.500-3 7-7 7h-4.500c-5 0-9.500-3-9.500-8 0-3 2-4 2-4z',
  pistol: 'M12 4h36v6H31l-1.200 3h-6L20 21h-9.500l4-11H12z',
  shotgun: 'M1 12l15-6h46v2.600H46V12H29v-1.500h-9L6 18.500H2z',
  rifle: 'M1 8l13-1.500V5h30V2.800h3V5h16v2.500H47V10H37l2.300 8.500h-5L31 10h-4l-2.800 6.500h-4L21.500 10h-7L4 15H1z',
};
const cache = new Map();
export function path2d(name) {
  let p = cache.get(name);
  if (!p) cache.set(name, (p = new Path2D(GLYPH[name] || WEAPON_GLYPH[name] || GLYPH.target)));
  return p;
}
// Draws a glyph centred on (x, y), `s` pixels wide, in the current fill style.
export function drawGlyph(ctx, name, x, y, s) {
  ctx.save();
  ctx.translate(x - s / 2, y - s / 2);
  ctx.scale(s / 24, s / 24);
  ctx.fill(path2d(name), 'evenodd');
  ctx.restore();
}
export const svg = (name, cls = '') => {
  const w = WEAPON_GLYPH[name] ? 64 : 24;
  return `<svg class="${cls}" viewBox="0 0 ${w} 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${GLYPH[name] || WEAPON_GLYPH[name] || ''}"/></svg>`;
};

// Palette: Marine Drive lamps, enamel street plates, hibiscus, harbour water, wet ink.
export const C = {
  ink: '#17121f', ink2: '#241b30', cream: '#f7ecd6', dim: '#b9ab98', lamp: '#ffb547', hibiscus: '#ff5a4e', sea: '#35c4b5',
  plate: '#1c4fa0', leaf: '#7bd07f', orchid: '#c79bff',
};
// How each marker kind looks everywhere.
export const KIND = {
  // `shape` is the outline on the maps, so a kind is known by its form as well as its colour.
  mission: { glyph: 'tiffin', color: C.lamp, shape: 'circle' }, objective: { glyph: 'target', color: C.hibiscus, shape: 'diamond' }, target: { glyph: 'car', color: C.hibiscus, shape: 'diamond' },
  arms: { glyph: 'umbrella', color: C.orchid }, food: { glyph: 'cup', color: C.leaf }, garage: { glyph: 'wrench', color: C.sea },
  vadapav: { glyph: 'pav', color: '#ff9d3c' }, boat: { glyph: 'boat', color: C.sea },
  race: { glyph: 'flag', color: '#ff8fc0', shape: 'circle' }, checkpoint: { glyph: 'flag', color: '#ff8fc0', shape: 'diamond' }, fare: { glyph: 'person', color: '#ffe06a', shape: 'diamond' },
  dabba: { glyph: 'tiffin', color: '#ff9d3c', shape: 'diamond' }, sights: { glyph: 'arch', color: '#ffe06a' }, ferry: { glyph: 'boat', color: '#9fe8c5', shape: 'circle' },
  station: { glyph: 'train', color: '#e7c6ff' },
  stash: { glyph: 'target', color: '#ffb36b', shape: 'diamond' },
  chase: { glyph: 'car', color: '#ff5a4e', shape: 'hex' }, door: { glyph: 'door', color: '#e8d4b0' }, cab: { glyph: 'car', color: '#ffe06a', shape: 'circle' },
  hospital: { glyph: 'cross', color: '#ffffff', shape: 'cross' }, police: { glyph: 'shield', color: '#6ea6ff', shape: 'shield' }, waypoint: { glyph: 'pin', color: '#4b9bff', shape: 'pin' },
  home: { glyph: 'home', color: '#6fcf8a' }, tower: { glyph: 'tower', color: '#e8d4b0' },
};

// Round 6 weapons (combat/weapons.js): bat, lathi, chopper, katta, Bandobast .38, petrol bomb, SMG, .303.
Object.assign(WEAPON_GLYPH, {
  bat: 'M3 9.500h13l3-3h40c2.500 0 3 2 3 5s-.500 5-3 5H19l-3-3H3z',
  lathi: 'M2 10.500h60v3H2z M2 9.500h4v5H2z M58 9.500h4v5h-4z',
  knife: 'M4 10h15v5H4z M20 9h30c5 0 9 2 10 5-1 3-5 5-10 5-12 0-22-2-30-4.500z',
  katta: 'M20 6h32v4H34l-1 3h-5L25 21h-9l3-11z',
  revolver: 'M14 6h12V4.500h10V6h18v3.500H36V12H29l-1 2h-4L20.500 21H11l4-9z',
  petrol: 'M10 8h22l8 2.500h9v3h-9L32 16H10z M50 8.500c4-3 5 1 9-1-1 4 1 5-2 7-3 1.500-6 .500-7-2z',
  smg: 'M2 8h4v2h12V7h28v2h12v3H46v1h-9l2 9h-6l-2-9h-4l-2.500 6h-5l1.500-6H6v5H2z',
  sniper: 'M1 9l13-1h6V6h3V4H20V1.500h17V4H33v2h4v1.500h26v2H37V11H27l-2 3h-4L18 12 6 17H1z',
});
