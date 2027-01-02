// The eight songs of the radio, written out: chords, tunes, bass lines and drum parts. All original. Owner: PLAY.
//
// chords  one symbol a bar, or two with a comma between them
// tunes   note.length (in sixteenths), `-` a rest, `/` after a note slides into it from the one before; | marks the bars
// drums   sixteen steps a bar: x hit, o soft
// bass    R root, 5 fifth, 3 third, 8 octave, 7 a step into the next chord, r soft root
// comp    x chord, o soft chord, 0-7 single notes of it going up
// form    [chords, the parts that play]; the song goes round
export const SONGS = [
  { id: 'necklace', name: 'Queen’s Necklace', style: 'night-drive disco', bpm: 112, level: 1,
    chords: { A: 'Am F C G Am F C G', B: 'F G Am C F G Am Am', C: 'Dm Am F G Dm Am E7 E7' },
    drums: {
      beat: { kick: 'x...x...x...x...', clap: '....x.......x...', hatOpen: '..x...x...x...x.', hat: 'o.o.o.o.o.o.o.oo' }, soft: { hat: 'x.o.x.o.x.o.x.oo', rim: '......x.......x.' }, fill: { crash: 'x...............' }, },
    bass: { bass: ['synbass', 'R.8.R.8.R.8.R.87', 0.6, 33] },
    comp: { arp: ['pluck', '0213243121324354', 0.2, 64, 0.35, 0.4], pad: ['pad', 'x...............', 0.24, 60, 0.3, 0], stab: ['epiano', '...x..x....x..x.', 0.2, 62, 0.3, -0.25] },
    tunes: {
      verse: ['santoor', 0.34, 'e5.2 -.2 e5.2 d5.2 c5.4 a4.4 | c5.2 -.2 c5.2 d5.2 c5.8 | e5.2 -.2 g5.2 e5.2 d5.4 c5.4 | b4.2 c5.2 d5.4 b4.8 | e5.2 -.2 e5.2 d5.2 c5.4 a4.4 | c5.2 -.2 c5.2 d5.2 a5.8 | g5.2 -.2 g5.2 e5.2 d5.4 c5.4 | d5.2 e5.2 d5.4 b4.8'],
      hook: ['lead', 0.3, 'a5.3 g5.3 e5.2 c5.4 -.2 d5.2 | d5.3 e5.3 g5.2 b5.4 a5.2 g5.2 | e5.6 c5.2 a4.4 -.2 c5.2 | e5.3 d5.3 c5.2 g4.6 -.2 | a5.3 g5.3 e5.2 c5.4 -.2 d5.2 | d5.3 e5.3 g5.2 d6.4 b5.2 g5.2 | a5.8/ e5.4 g5.4 | a5.12 -.4'],
      bridge: ['strings', 0.3, 'f5.8 a5.8 | e5.12 c5.4 | a5.8 c6.8 | b5.12 g5.4 | f5.8 a5.8 | c6.8 a5.8 | b5.8 g#5.8 | e5.8 g#5.8'] },
    form: [['A', 'soft arp pad'], ['A', 'beat bass arp pad verse'], ['B', 'fill beat bass pad stab hook'], ['A', 'beat bass arp stab verse'], ['B', 'fill beat bass pad arp hook'], ['C', 'soft bass pad bridge'], ['B', 'fill beat bass pad stab hook'], ['B', 'beat bass pad arp stab hook']] },

  { id: 'gully', name: 'Gully Dhamaal', style: 'dhol hip-hop', bpm: 96, level: 1, swing16: 0.14,
    chords: { A: 'Dm Dm Bb C Dm Dm Gm A', B: 'Dm Dm Bb C Dm Dm Gm A' },
    drums: {
      dhol: { dholLo: 'x..x..x.x.....x.', dholHi: '..xx.x.x..xx.xox' }, beat: { kick: 'x......x..x.....', clap: '....x.......x...', hat: 'x.x.x.xxx.x.x.x.' }, tali: { clap: 'x...x...x...x...', tamb: '..x...x...x...x.' }, fill: { crash: 'x...............' } },
    bass: { bass: ['sub', 'R......R..R...5.', 0.75, 31] },
    comp: { hits: ['brass', 'x.....x.........', 0.2, 62, 0.3, 0.2], pad: ['strings', 'x...............', 0.13, 62, 0.35, 0] },
    tunes: {
      tumbi: ['tumbi', 0.42, 'd5.2 d5.1 a5.1 d5.2 f5.2 e5.2 d5.2 c5.2 d5.2 | d5.2 d5.1 a5.1 d5.2 f5.2 g5.2 f5.2 e5.2 c5.2 | d5.2 d5.1 bb5.1 d5.2 f5.2 g5.2 f5.2 d5.2 f5.2 | e5.2 e5.1 c6.1 e5.2 g5.2 f5.2 e5.2 c5.2 e5.2 | d5.2 d5.1 a5.1 d5.2 f5.2 e5.2 d5.2 c5.2 d5.2 | d5.2 d5.1 a5.1 d5.2 f5.2 a5.2 g5.2 f5.2 e5.2 | g5.2 g5.1 d6.1 g5.2 bb5.2 a5.2 g5.2 f5.2 g5.2 | e5.2 e5.1 a5.1 e5.2 g5.2 f5.2 e5.2 c#5.2 e5.2'],
      hook: ['harmonium', 0.34, 'a5.4 g5.2 f5.2 g5.2 a5.6 | a5.2 bb5.2 a5.2 g5.2 f5.4 d5.4 | f5.4 g5.2 a5.2 g5.4 f5.4 | e5.6 g5.2 e5.4 c5.4 | d5.4 f5.2 a5.2 d6.8 | c6.2 bb5.2 a5.4 f5.8 | g5.4 bb5.2 a5.2 g5.4 f5.4 | e5.6 f5.2 e5.4 c#5.4'],
      answer: ['choir', 0.3, 'd5.8 f5.8 | a5.12 -.4 | f5.8 d5.8 | e5.12 -.4 | d5.8 f5.8 | a5.12 -.4 | bb5.8 g5.8 | a5.12 -.4'] },
    form: [['A', 'dhol tumbi'], ['A', 'fill dhol beat bass tumbi'], ['B', 'dhol beat bass hits hook'], ['A', 'beat bass tumbi pad'], ['B', 'fill dhol beat bass hits hook'], ['B', 'dhol tali answer pad'], ['B', 'fill dhol beat bass hits hook tali'], ['A', 'dhol beat bass tumbi answer']] },

  { id: 'irani', name: 'Two Cutting Chai', style: 'café swing', bpm: 126, level: 1, swing: 0.62,
    chords: { A: 'F6 D7 Gm7 C7 F6 D7 Gm7,C7 F6', B: 'Bbmaj7 Bdim F6 D7 G7 G7 C7 C7' },
    drums: { brush: { brush: 'x...x.o.x...x.o.', rim: '....o.......o...' }, ride: { hat: 'x...x.x.x...x.x.', brush: '....x.......x...', kickSoft: 'x.......o.......' } },
    bass: { bass: ['upright', 'R...3...5...7...', 0.8, 36] },
    comp: { guitar: ['nylon', 'o...x...o...x...', 0.24, 60, 0.15, -0.3, 0.16], piano: ['piano', '......x.......x.', 0.15, 64, 0.2, 0.3, 0.2] },
    tunes: {
      clar: ['clarinet', 0.38, 'c5.4 a4.2 c5.2 d5.4 f5.4 | f#5.4 e5.2 d5.2 a4.8 | bb4.4 d5.2 f5.2 a5.4 g5.4 | e5.2 g5.2 bb5.4 a5.2 g5.2 e5.4 | f5.4 d5.2 c5.2 a4.4 c5.4 | d5.2 eb5.2 f#5.4 a5.8 | g5.4 f5.2 d5.2 e5.4 g4.4 | f5.10 -.6'],
      keys: ['piano', 0.34, 'd5.4 f5.4 a5.6 g5.2 | g#5.4 f5.4 d5.6 b4.2 | c5.4 f5.4 a5.6 g5.2 | f#5.8 a5.8 | g5.2 a5.2 b5.4 d6.4 b5.4 | a5.4 g5.2 f5.2 d5.8 | e5.4 g5.2 bb5.2 d6.4 c6.4 | bb5.4 g5.4 e5.4 c5.4'],
      solo: ['nylon', 0.5, 'a5.2 f5.2 d5.2 c5.2 a4.2 c5.2 d5.2 f5.2 | f#5.2 a5.2 c6.2 a5.2 f#5.2 d5.2 c5.2 a4.2 | bb4.2 d5.2 g5.2 bb5.2 a5.2 g5.2 f5.2 d5.2 | e5.2 g5.2 bb5.2 c6.2 bb5.2 g5.2 e5.2 c5.2 | f5.4 a5.2 c6.2 d6.4 c6.4 | c6.2 a5.2 f#5.2 eb5.2 d5.4 a5.4 | bb5.2 a5.2 g5.2 f5.2 e5.2 d5.2 c5.2 e5.2 | f5.8 -.8'] },
    form: [['A', 'brush guitar bass'], ['A', 'brush guitar bass clar'], ['A', 'ride guitar bass piano clar'], ['B', 'ride guitar bass keys'], ['A', 'brush guitar bass piano clar'], ['A', 'ride bass piano solo'], ['B', 'ride guitar bass keys'], ['A', 'ride guitar bass piano clar']] },

  { id: 'monsoon', name: 'Pehli Baarish', style: 'monsoon lo-fi', bpm: 76, level: 1, swing16: 0.2, bed: 0.05,
    chords: { A: 'Dmaj7 Bm7 Gmaj7 A7sus4 Dmaj7 Bm7 Gmaj7 A7sus4', B: 'Gmaj7 F#m7 Em9 A7sus4 Gmaj7 F#m7 Em9 A7sus4' },
    drums: { beat: { kickSoft: 'x.....x...x.....', snareSoft: '....x.......x...', hat: 'o.x.o.x.o.x.o.xo' }, tabla: { ge: 'x.....x...x.....', na: '....x..o....x.o.', te: '..o...o.o.....o.' } },
    bass: { bass: ['upright', 'R.....5.R...5.7.', 0.7, 36] },
    comp: { keys: ['epiano', 'x.....o...x.....', 0.3, 62, 0.3, -0.1], drift: ['epiano', '0...1...2...3...', 0.24, 64, 0.4, 0.2], pad: ['strings', 'x...............', 0.1, 62, 0.5, 0] },
    tunes: {
      flute: ['flute', 0.4, '-.4 a5.4 b5.2/ a5.2 f#5.4 | e5.2 f#5.6/ d5.8 | -.4 b4.4 d5.2 e5.2 f#5.4/ | e5.12 -.4 | -.4 a5.4 b5.2/ d6.2 c#6.4 | b5.2 a5.6/ f#5.8 | g5.4 f#5.2 e5.2 d5.4 e5.4/ | e5.6 d5.10/'],
      santoor: ['santoor', 0.3, 'b5.2 a5.2 b5.2 d6.6 b5.4 | a5.2 f#5.2 a5.2 c#6.6 a5.4 | g5.2 f#5.2 g5.2 b5.6 g5.4 | e5.4 f#5.4 g5.4 a5.4 | b5.2 a5.2 b5.2 d6.6 b5.4 | c#6.2 a5.2 f#5.2 a5.6 f#5.4 | g5.2 b5.2 d6.4 b5.2 a5.2 g5.4 | a5.12 -.4'] },
    form: [['A', 'drift pad'], ['A', 'beat bass keys'], ['A', 'beat bass keys flute'], ['B', 'beat bass drift pad santoor'], ['A', 'beat tabla bass keys flute'], ['B', 'tabla drift pad santoor'], ['A', 'beat tabla bass keys pad flute'], ['B', 'beat bass keys santoor']] },

  { id: 'local', name: 'Last Local Home', style: 'liquid drum and bass', bpm: 170, level: 1,
    chords: { A: 'Fm9 Fm9 Dbmaj7 Dbmaj7 Abmaj7 Abmaj7 Eb Eb', B: 'Dbmaj7 Eb Fm7 Fm7 Dbmaj7 Eb Abmaj7 C7' },
    drums: { beat: { kick: 'x.........x.....', snare: '....x.......x...', hat: 'x.x.x.xxx.x.x.x.', shaker: 'ooxoooxoooxoooxo', snareSoft: '.......o.o......' }, ticks: { hat: 'x.o.x.o.x.o.x.o.', rim: '............x...' }, fill: { crash: 'x...............' } },
    bass: { bass: ['reese', 'R.....R...R.....', 0.55, 29] },
    comp: { keys: ['epiano', 'x...............', 0.34, 62, 0.4, 0], arp: ['pluck', '0.1.2.3.2.4.3.1.', 0.16, 68, 0.45, 0.35], pad: ['strings', 'x...............', 0.13, 64, 0.5, 0] },
    tunes: {
      flute: ['flute', 0.36, 'c5.6 eb5.6 g5.4 | ab5.12/ g5.4 | f5.6 ab5.6 c6.4 | bb5.8/ ab5.8 | eb5.6 c5.6 eb5.4 | ab5.8 bb5.8 | g5.16/ | bb5.8 g5.8'],
      hook: ['lead', 0.24, 'ab5.6 f5.6 ab5.4 | bb5.6 g5.6 bb5.4 | c6.12 ab5.4 | g5.8 f5.8 | ab5.6 f5.6 ab5.4 | bb5.6 c6.6 eb6.4 | c6.12 bb5.4 | g5.8 e5.8'] },
    form: [['A', 'keys ticks'], ['A', 'keys arp ticks flute'], ['A', 'fill beat bass keys flute'], ['B', 'beat bass keys arp hook'], ['A', 'fill beat bass keys arp'], ['B', 'beat bass pad keys hook'], ['A', 'keys pad flute'], ['B', 'fill beat bass keys pad arp hook']] },

  { id: 'baraat', name: 'Baraat Express', style: 'filmi brass disco', bpm: 124, level: 1,
    chords: { A: 'G C D G Em C D D', B: 'C D Bm Em C D G G' },
    drums: { beat: { kick: 'x...x...x...x...', snare: '....x.......x...', hatOpen: '..x...x...x...x.', tamb: 'x.xxx.xxx.xxx.xx' }, dhol: { dholLo: 'x.....x.x.......', dholHi: '..x.x..x..x.x.xx' }, fill: { crash: 'x...............' } },
    bass: { bass: ['synbass', 'R.8.R.8.R.8.5.7.', 0.6, 31] },
    comp: { guitar: ['clean', '..x...x...x...x.', 0.16, 64, 0.15, 0.35, 0.09], pad: ['strings', 'x...............', 0.17, 62, 0.35, 0], stabs: ['brass', 'x..x..x.........', 0.16, 64, 0.25, -0.2, 0.14] },
    tunes: {
      brass: ['brass', 0.36, 'd5.2 d5.2 g5.4 g5.2 a5.2 b5.4 | c6.2 b5.2 a5.2 g5.2 e5.8 | f#5.2 a5.2 d6.4 c6.2 b5.2 a5.4 | b5.6 a5.2 g5.8 | e5.2 g5.2 b5.4 b5.2 a5.2 g5.4 | e5.2 g5.2 c6.4 b5.4 g5.4 | a5.4 f#5.2 a5.2 c6.4 b5.2 a5.2 | a5.12 -.4'],
      strings: ['strings', 0.36, 'e6.6 d6.2 c6.4 g5.4 | a5.6 b5.2 c6.4 a5.4 | b5.6 a5.2 f#5.4 d5.4 | g5.12 -.4 | e6.6 d6.2 c6.4 e6.4 | d6.6 c6.2 a5.4 f#5.4 | g5.4 b5.4 d6.8 | g6.12 -.4'],
      reply: ['santoor', 0.22, '-.8 e5.2 g5.2 c6.4 | -.8 f#5.2 a5.2 d6.4 | -.8 f#5.2 b5.2 d6.4 | -.8 g5.2 b5.2 e6.4 | -.8 g5.2 c6.2 e6.4 | -.8 a5.2 d6.2 f#6.4 | -.8 b5.2 d6.2 g6.4 | -.4 d6.2 b5.2 g5.8'] },
    form: [['A', 'dhol bass stabs'], ['A', 'fill beat dhol bass guitar brass'], ['B', 'beat bass pad guitar strings'], ['A', 'beat dhol bass guitar stabs'], ['A', 'fill beat dhol bass guitar brass'], ['B', 'beat bass pad guitar strings reply'], ['B', 'dhol pad strings'], ['A', 'fill beat dhol bass guitar pad brass']] },

  { id: 'mehfil', name: 'Mehfil at Midnight', style: 'slow ghazal', bpm: 82, level: 1,
    chords: { A: 'Cm Ab Fm G Cm Bb Ab G', B: 'Fm Bb Eb Ab Fm G Cm Cm' },
    drums: { tabla: { ge: 'x.....x.x.......', na: '..x...x...x.x...', tin: '....x.......x.x.', te: '...o.......o...o' }, light: { ge: 'x.......x.......', tin: '....x.......x...' } },
    bass: { bass: ['upright', 'R.......5...R...', 0.6, 36] },
    comp: { drone: ['tanpura', '0...2...2...0...', 0.12, 50, 0.4, 0, 1.4], pad: ['strings', 'x...............', 0.14, 60, 0.5, 0], guitar: ['nylon', '0.1.2.1.3.1.2.1.', 0.24, 58, 0.25, 0.25] },
    tunes: {
      reed: ['harmonium', 0.36, 'g4.6 ab4.2 g4.4 eb4.4 | c5.6 bb4.2 ab4.8 | ab4.4 bb4.2 c5.2 bb4.4/ ab4.4 | g4.12 -.4 | c5.6 d5.2 eb5.4/ d5.4 | d5.4 c5.2 bb4.2 f5.8 | eb5.4/ d5.2 c5.2 bb4.4 c5.4 | b4.4 c5.2 b4.2 g4.8'],
      sitar: ['sitar', 0.4, 'c5.4 f5.4/ ab5.6 g5.2 | f5.4 d5.4 bb4.8 | g5.4 bb5.2/ ab5.2 g5.4 f5.4 | eb5.12/ c5.4 | f5.4 g5.2 ab5.2 c6.6/ bb5.2 | ab5.2 g5.2 f5.2 g5.2 d5.4 b4.4 | c5.8/ eb5.2 d5.2 c5.4 | g4.4 c5.12'] },
    form: [['A', 'drone guitar'], ['A', 'light bass guitar reed'], ['B', 'tabla bass guitar pad sitar'], ['A', 'tabla bass guitar pad reed'], ['B', 'tabla bass pad sitar'], ['A', 'light drone pad reed'], ['B', 'tabla bass guitar pad sitar'], ['A', 'tabla bass guitar pad reed']] },

  { id: 'surf', name: 'Chowpatty Sunset', style: 'seaside guitar pop', bpm: 104, level: 1,
    chords: { A: 'E B C#m A E B C#m A', B: 'A B E C#m A B E E' },
    drums: { beat: { kick: 'x.......x.x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', shaker: 'o.oxo.oxo.oxo.ox' }, claps: { clap: '....x.......x...', kickSoft: 'x...x...x...x...', shaker: 'o.oxo.oxo.oxo.ox' }, fill: { crash: 'x...............' } },
    bass: { bass: ['upright', 'R..R..R.5...R.7.', 0.75, 33] },
    comp: { strum: ['steel', 'x..ox.o.x..oxoo.', 0.17, 62, 0.2, -0.3, 0.3], pick: ['clean', '0.2.1.3.2.4.3.2.', 0.24, 64, 0.3, 0.3], pad: ['pad', 'x...............', 0.16, 60, 0.3, 0] },
    tunes: {
      verse: ['clean', 0.42, 'e5.2 -.2 g#5.2 f#5.2 e5.4 b4.4 | d#5.2 -.2 f#5.2 e5.2 d#5.4 b4.4 | e5.2 -.2 g#5.2 b5.2 g#5.8/ | a5.2 g#5.2 e5.4 c#5.8 | e5.2 -.2 g#5.2 f#5.2 e5.4 g#5.4 | f#5.2 -.2 f#5.2 e5.2 d#5.4 f#5.4 | e5.2 -.2 g#5.2 b5.2 c#6.8/ | b5.2 a5.2 g#5.4 e5.8'],
      hook: ['lead', 0.24, 'c#6.4 b5.2 a5.2 b5.4 c#6.4 | b5.6 f#5.2 f#5.8 | g#5.4 b5.2 e6.6 d#6.4 | c#6.6 b5.2 g#5.8 | c#6.4 b5.2 a5.2 e6.4 c#6.4 | d#6.4 c#6.2 b5.2 f#5.8 | e5.2 f#5.2 g#5.4 b5.8 | e6.12 -.4'],
      oohs: ['choir', 0.26, 'c#5.16 | d#5.16 | e5.16 | e5.8 g#5.8 | c#5.16 | d#5.8 f#5.8 | g#5.16 | e5.16'] },
    form: [['A', 'strum'], ['A', 'strum claps bass verse'], ['B', 'fill beat strum bass pad hook'], ['A', 'beat pick bass verse'], ['B', 'fill beat strum bass pad hook oohs'], ['A', 'claps pick oohs'], ['B', 'fill beat strum bass pad hook oohs'], ['A', 'beat strum pick bass verse']] },
];

// ---------- reading them ----------
const PITCH = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, LETTER = (s) => PITCH[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
const KINDS = { '': [0, 4, 7], m: [0, 3, 7], 6: [0, 4, 7, 9], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], m9: [0, 3, 7, 10, 14], em9: [0, 3, 7, 10, 14], dim: [0, 3, 6, 9], '7sus4': [0, 5, 7, 10], sus4: [0, 5, 7] };
export function chord(s) { const r = s[1] === '#' || (s[1] === 'b') ? 2 : 1, kind = KINDS[s.slice(r)]; if (!kind) throw new Error(`no such chord: ${s}`); return { root: (LETTER(s) + 12) % 12, kind }; }
export function tune(text) { // → { notes: [{ at, m, len, slide }], steps }
  let at = 0; const notes = [];
  for (const q of text.split(/[\s|]+/).filter(Boolean)) {
    const m = q.match(/^(-|[a-g](?:#|b(?=\d))?)(\d)?\.(\d+)(\/)?$/); if (!m) throw new Error(`cannot read ${q}`);
    if (m[1] !== '-') notes.push({ at, m: 12 * (+m[2] + 1) + LETTER(m[1]), len: +m[3], slide: !!m[4] }); at += +m[3];
  }
  return { notes, steps: at };
}
