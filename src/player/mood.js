// Expressions: numbers the vertex shader moves a near face by (detail.js cMorph), eased from one to
// the next: [smile, corners down, grimace, sneer, inner brow (− knits), outer brow, lids (+ wide), jaw, look up].
const MOODS = {
  neutral: [0, 0, 0, 0, 0, 0, 0, 0, 0],
  smile: [1, 0, 0.3, 0, 0.1, 0.25, -0.35, 0.06, 0],
  anger: [0, 0.65, 0.5, 0.75, -1.15, 0.15, -0.3, 0, 0],
  fear: [0, 0.35, 0.75, 0, 1.0, 0.55, 1.0, 0.55, 0],
  pain: [0, 0.3, 1.25, 0.9, -0.75, -0.35, -1.0, 0.35, 0],
  sad: [0, 0.8, 0, 0, 0.85, -0.25, -0.25, 0, -0.25],
  ask: [0.3, 0, 0, 0, 0.3, 0.75, 0.1, 0, 0], // waiting for an answer
  surprise: [0, 0, 0, 0, 0.9, 1.0, 0.85, 0.75, 0],
};
export const MOOD_NAMES = Object.keys(MOODS);
// What the body is doing shows on the face.
export const MOOD_OF_CLIP = {
  hit: 'pain', batHit: 'pain', fall: 'pain', clutch: 'pain', crawl: 'pain', limp: 'pain', dieFlat: 'pain', dieDrop: 'pain', dieSpin: 'pain', dieThrown: 'pain',
  cower: 'fear', flee: 'fear', handsUp: 'fear', pulledOut: 'fear', punch: 'anger', bat: 'anger', stab: 'anger', arrest: 'sad',
};
export const MOOD_OF_ACT = { laugh: 'smile', wave: 'smile', namaste: 'smile', shake: 'smile', selfie: 'smile', photo: 'smile', scold: 'anger', startle: 'surprise', stumble: 'surprise', shield: 'sad', shrug: 'surprise' };
// What a line of dialogue does to the face that says it; '' for plain talk.
const WORDS = [
  ['fear', /\b(help|run|hide|please|don't shoot|careful|scared|afraid|oh no|arre baap)\b/i],
  ['anger', /\b(shut|fool|idiot|liar|cheat|thief|enough|get out|get lost|damn|late|spite|dare|never|nonsense|warn|revenge|keep walking|manners|nothing to say)\b|!!/i],
  ['sad', /\b(sorry|dead|died|lost|gone|alone|funeral|miss him|miss her|hospital|poor)\b/i],
  ['smile', /\b(good|thank|thanks|friend|welcome|beautiful|congratulations|well done|ha|haha|sweet|lovely|shabash|happy|love|deal|my word|best|lucky|free|namaste|hello)\b/i],
];
export const moodOfLine = (text) => { const s = String(text || ''); for (const [m, r] of WORDS) if (r.test(s)) return m; return ''; };
// One step towards the wanted expression; at rest a face still shifts a little, each in its own time.
export function moodStep(now, want, k, dt, o, t) {
  const W = MOODS[want] || MOODS.neutral, u = Math.min(1, dt * (want ? 9 : 4) + (dt === 0 ? 1 : 0)), rest = !want;
  for (let i = 0; i < 9; i++) {
    let w = W[i] * k;
    if (rest) { if (i === 0) w = 0.12 + 0.1 * Math.sin(t * 0.31 + o); else if (i === 4) w = 0.1 * Math.sin(t * 0.47 + o * 2); else if (i === 5) w = 0.14 * Math.max(0, Math.sin(t * 0.37 + o * 3)); }
    if (rest && i === 6) w = -0.14; // at rest the lids hang a little
    now[i] += (w - now[i]) * u;
  }
}
