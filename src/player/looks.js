// Colours shared by the full characters (characters.js) and the instanced crowd
// (ai/crowd.js), so that a person keeps the same skin, clothes and hair when they switch.
export const SKIN = [0xa26f4e, 0x8a5a3c, 0xb98560, 0x75492f, 0xc9976f, 0x633d28, 0xad7a56];
export const HAIR = [0x120e0c, 0x17110d, 0x1e1510, 0x0e0c0b, 0x2a1d15, 0x77716c];
export const TOPS = [0xf2efe6, 0xdcd8cc, 0x9db7d6, 0x46628e, 0x9a3038, 0xd98a2b, 0x3c7a5a, 0x7a5c94, 0xc9b27c, 0x565b64, 0xb85a74, 0x2f8f98, 0xd9b84e, 0xa8b8a0, 0xe2c4b0];
export const BOTTOMS = [0x2b2f38, 0x34466a, 0x564d41, 0x24242a, 0x75706a, 0x434c57, 0x8a7d66];
export const SAREE = [0xb3202f, 0xd9822a, 0x1c7a5a, 0x7a2f78, 0xcf4a78, 0x2a5aa4, 0xdcb23a, 0x127f8c];
export const lin = (hex) => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255].map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
const byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
const packed = (c) => (byte(c[0]) << 16) | (byte(c[1]) << 8) | byte(c[2]);
// LIFE hands a crowd look to characters.create() as the hex of its *linear* values; this maps
// those back to the original sRGB swatch (anything else is taken as ordinary sRGB hex).
const back = new Map();
for (const h of [...TOPS, ...BOTTOMS, ...SAREE]) back.set(packed(lin(h)), h);
export const swatch = (hex) => back.get(hex) ?? hex;
// What the two garment colours decide about a person: the same on both sides of the switch.
export function traits(topHex, bottomHex) {
  let h = Math.imul(topHex ^ 0x9e3779b9, 2654435761) ^ Math.imul(bottomHex + 77, 1597334677);
  h ^= h >>> 15; h = Math.imul(h, 2246822519); h = (h ^ (h >>> 13)) >>> 0;
  const hair = ((h >>> 8) % 11) % HAIR.length, gait = hair === 5 ? 3 : [0, 0, 0, 1, 1, 1, 1, 2, 2, 3][(h >>> 20) % 10];
  return { skin: h % SKIN.length, hair, kurta: ((h >>> 16) & 7) < 2, gait };
}
// Ways of walking and the build that goes with each: 0 brisk, 1 stroll, 2 heavy, 3 elderly.
export const BUILD = [{ w: 0.96, h: 1.01 }, { w: 1.0, h: 1.0 }, { w: 1.13, h: 0.99 }, { w: 0.97, h: 0.965 }];
export const traitsOf = (look) => look._traits || (look._traits = traits(swatch(packed(look.top)), swatch(packed(look.bottom))));
