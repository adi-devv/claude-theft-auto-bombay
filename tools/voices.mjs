// Records the game's dialogue once, with Sarvam's Indian-English voices, into voice/*.mp3 and
// voice/index.json. The game only plays the files: no key is ever in the page.
//
//   node tools/voices.mjs --list      how many lines, how many characters, what it costs; sends nothing
//   node tools/voices.mjs --sample    a dozen lines, to hear the voices first
//   node tools/voices.mjs             everything not recorded yet (stop and start as you like)
//
// Needs the key in the environment: SARVAM_API_KEY. Uses ffmpeg, if there is one, to trim and shrink.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as LINES from '../src/ai/lines.js';
import { CAST, CHATTER } from '../src/missions/cast.js';
import { hash, slug, womanly, spoken, hindiShare } from '../src/audio/voice.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), OUT = process.env.VOICE_OUT || join(ROOT, 'voice');
const MODEL = 'bulbul:v4-flash', RUPEES_PER_10K = 20, AT_ONCE = 4, GAP_MS = 480; // the plan allows 150 requests a minute

// Who speaks with which voice. Change a name here, delete that person's files and run again.
const VOICE = {
  kabir: 'dev_en_conversational', firoza: 'zarina_en_conversation', bosco: 'deven_en_conversation', nalini: 'roopa_en_conversational', khemka: 'varun_en_suspense',
  professordmello: 'shubh_en_audiobook', savitri: 'shalini_enhi_companion', shroff: 'rustom_en_suspense', inspectorkamat: 'simran_en_conversation', pinky: 'ishita_enhi_customer_expressive',
  dadi: 'chandrika_en_stories', maheshuncle: 'sunny_enhi_customer', sparrow: 'ojas_en_social', colonel: 'sarang_en_narration', ira: 'neha_en_latenight', rajvansh: 'girish_en_documentary',
};
const STREET = { m: ['shubh_enhi_companion', 'sunny_en_social', 'rohan_en_recovery', 'shubh_enhi_ads'], f: ['simran_enhi_companion', 'sanchita_enhi_companion', 'ishita_enhi_companion', 'shalini_enhi_companion'] };

// ---------- what is said, and by whom ----------
const jobs = new Map();
const isLine = (t) => / /.test(t) || /[!?.]$/.test(t);
function want(text, slot) { if (!text || !isLine(text) || text.includes('${')) return; const id = `${hash(text).toString(36)}-${slot}`; if (!jobs.has(id)) jobs.set(id, { id, text, slot }); }
const both = (t) => { want(t, 'm'); want(t, 'f'); };
function by(who, text) { const s = slug(who); if (VOICE[s]) want(text, s); else if (womanly(who)) want(text, 'f'); else both(text); }
const walk = (v, fn) => { if (typeof v === 'string') fn(v); else if (Array.isArray(v)) v.forEach((q) => walk(q, fn)); else if (v && typeof v === 'object') for (const [k, q] of Object.entries(v)) if (k !== 'mood' && k !== 'act') walk(q, fn); };
for (const k of ['REACT', 'WARES', 'MUTTER', 'PLACE', 'HOUR', 'SKY', 'PHONE', 'TALKS']) walk(LINES[k], both);
for (const at of Object.values(CHATTER)) for (const [who, lines] of Object.entries(at)) walk(lines, (t) => by(who, t));

const STR = String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|` + '`(?:[^`\\\\]|\\\\.)*`';
const plain = (q) => (q[0] === '`' && q.includes('${') ? '' : Function(`return ${q}`)()); // only ever a string literal
const names = new Set(CAST.map((c) => c.id));
for (const f of readdirSync(join(ROOT, 'src/missions')).filter((n) => n.endsWith('.js') && n !== 'cast.js')) {
  const src = readFileSync(join(ROOT, 'src/missions', f), 'utf8'), named = {};
  for (const m of src.matchAll(/\b([A-Z]\w*)\s*=\s*('(?:[^'\\\n]|\\.)*')/g)) named[m[1]] = plain(m[2]);
  const who = (q) => (/^['"]/.test(q) ? plain(q) : named[q]);
  const pair = (re) => { for (const m of src.matchAll(re)) { const w = who(m[1]); if (w && w.length < 26 && /^[A-Z]/.test(w)) by(w, plain(m[2])); } };
  pair(new RegExp(String.raw`\[\s*('(?:[^'\\\n]|\\.)*'|[A-Z]\w*)\s*,\s*(${STR})`, 'g'));
  pair(new RegExp(String.raw`\bsay\(\s*('(?:[^'\\\n]|\\.)*'|[A-Z]\w*)\s*,\s*(${STR})`, 'g'));
}
{ // small talk in the street: what follows me( is Kabir's, what follows them( is theirs
  const src = readFileSync(join(ROOT, 'src/ai/talk.js'), 'utf8'), pools = {};
  for (const m of src.matchAll(/\b([A-Z]{4,})\s*=\s*(\[[^\]]*\])/g)) pools[m[1]] = [...m[2].matchAll(new RegExp(STR, 'g'))].map((q) => plain(q[0]));
  for (const m of src.matchAll(new RegExp(String.raw`\b(me|them)\((?:pick\((\w+)\)|([^;]*?))\)[;,}]`, 'g'))) {
    const give = (t) => (m[1] === 'me' ? by('Kabir', t) : both(t));
    for (const t of pools[m[2]] || []) give(t);
    for (const q of (m[3] || '').matchAll(new RegExp(STR, 'g'))) if (/[ !?.]/.test(plain(q[0]))) give(plain(q[0]));
  }
  const pool = src.match(/const LINES = \{[\s\S]*?\n\};/); for (const q of (pool?.[0] || '').matchAll(new RegExp(STR, 'g'))) both(plain(q[0]));
  for (const t of pools.SULK || []) both(t); for (const t of pools.HURT || []) both(t);
}

// ---------- recording ----------
const speakerOf = (j) => VOICE[j.slot] || STREET[j.slot][hash(j.text) % STREET[j.slot].length];
const wordsOf = (j) => spoken(j.text, true); // Hindi and Marathi words in Devanagari: that is how they come out right
const file = (j) => join(OUT, `${j.id}.mp3`);
function index() { const lines = {}; for (const n of readdirSync(OUT)) { const m = n.match(/^(\w+)-(\w+)\.mp3$/); if (m) (lines[m[1]] ||= []).push(m[2]); } writeFileSync(join(OUT, 'index.json'), `${JSON.stringify({ lines })}\n`); return Object.keys(lines).length; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const arg = process.argv[2] || '';
let list = [...jobs.values()];
if (arg === '--sample') { const seen = new Set(); list = list.filter((j) => { const s = speakerOf(j); return j.text.length > 30 && !seen.has(s) && seen.add(s); }); }
mkdirSync(OUT, { recursive: true });
const todo = list.filter((j) => !existsSync(file(j))), chars = todo.reduce((n, j) => n + wordsOf(j).length, 0);
console.log(`${list.length} recordings wanted, ${list.length - todo.length} done, ${todo.length} to make: ${chars.toLocaleString('en-IN')} characters, about ₹${Math.ceil(chars / 10000 * RUPEES_PER_10K)} with ${MODEL}.`);
if (arg === '--list') { const n = {}; for (const j of list) n[j.slot] = (n[j.slot] || 0) + 1; console.log(n); process.exit(0); }
const KEY = process.env.SARVAM_API_KEY;
if (!KEY) { console.error('SARVAM_API_KEY is not set. Get a key from the Sarvam dashboard and set it in this terminal first.'); process.exit(1); }
const ff = spawnSync('ffmpeg', ['-version']).status === 0;
if (!ff) console.log('No ffmpeg: files are kept as they come.');
const shrink = (buf) => new Promise((ok, no) => { const p = spawn('ffmpeg', ['-v', 'error', '-i', 'pipe:0', '-af', 'silenceremove=start_periods=1:start_threshold=-48dB,loudnorm=I=-18:TP=-2', '-ac', '1', '-ar', '24000', '-b:a', '40k', '-f', 'mp3', 'pipe:1']), out = []; p.stdout.on('data', (d) => out.push(d)); p.on('error', no); p.on('close', (c) => (c ? no(new Error(`ffmpeg ${c}`)) : ok(Buffer.concat(out)))); p.stdin.on('error', () => {}); p.stdin.end(buf); });

let made = 0, bad = 0, stop = '', at = 0;
async function one(j) {
  for (let go = 0; go < 5 && !stop; go++) {
    const wait = Math.max(0, at - Date.now()); at = Math.max(at, Date.now()) + GAP_MS; if (wait) await sleep(wait);
    let r; try {
      r = await fetch(process.env.SARVAM_URL || 'https://api.sarvam.ai/text-to-speech', { method: 'POST', headers: { 'Content-Type': 'application/json', 'api-subscription-key': KEY }, signal: AbortSignal.timeout(40000),
        body: JSON.stringify({ text: wordsOf(j), language_code: hindiShare(j.text) >= 0.5 ? 'hi-IN' : 'en-IN', speaker: speakerOf(j), model: MODEL, output_audio_codec: 'mp3', speech_sample_rate: 24000 }) });
    } catch { await sleep(1500 * (go + 1)); continue; }
    if (r.status === 429 || r.status >= 500) { await sleep((+r.headers.get('retry-after') || 3 * (go + 1)) * 1000); continue; }
    if (!r.ok) { const why = (await r.text()).slice(0, 300); if ([401, 402, 403].includes(r.status)) stop = `${r.status} ${why}`; else console.error(`${j.id} (${speakerOf(j)}): ${r.status} ${why}`); break; }
    const raw = Buffer.from(((await r.json()).audios || []).join(''), 'base64'); if (!raw.length) break;
    writeFileSync(file(j), ff ? await shrink(raw) : raw); made++; if (made % 50 === 0) { index(); console.log(`${made}/${todo.length}`); } return;
  }
  bad++;
}
const queue = [...todo]; await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length && !stop) await one(queue.shift()).catch((e) => { bad++; console.error(e.message); }); }));
console.log(`${made} made, ${bad} failed; ${index()} lines in voice/index.json.${stop ? ` Stopped: ${stop}` : ''}`);
process.exit(bad || stop ? 1 : 0);
