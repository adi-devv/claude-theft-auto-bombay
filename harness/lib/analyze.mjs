// Turns a play trace (telemetry samples over time) into handling numbers, so driving and
// on-foot feel are judged from measurements rather than screenshots.
// Each sample: { t, x, z, heading, speed (m/s), speedKmh, mode, vehicle: { steer, roll, ... } }

const round = (v, d = 2) => (v === null || v === undefined || !isFinite(v) ? null : +v.toFixed(d));
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

function common(s) {
  let dist = 0, top = 0;
  for (let i = 1; i < s.length; i++) dist += Math.hypot(s[i].x - s[i - 1].x, s[i].z - s[i - 1].z);
  for (const p of s) top = Math.max(top, Math.abs(p.speed));
  return { seconds: round(s[s.length - 1].t - s[0].t, 1), distanceM: round(dist, 1), topKmh: round(top * 3.6, 1), moved: dist > 1 };
}

// Time for speed to first cross `kmh`, interpolated between samples.
function timeTo(s, kmh) {
  const v = kmh / 3.6;
  for (let i = 1; i < s.length; i++) {
    if (Math.abs(s[i].speed) >= v) {
      const a = Math.abs(s[i - 1].speed), b = Math.abs(s[i].speed);
      const f = b > a ? (v - a) / (b - a) : 0;
      return s[i - 1].t + (s[i].t - s[i - 1].t) * f - s[0].t;
    }
  }
  return null;
}

const KINDS = {
  // Full throttle from rest.
  accel(s) {
    return { zeroTo40s: round(timeTo(s, 40)), zeroTo60s: round(timeTo(s, 60)), zeroTo100s: round(timeTo(s, 100)) };
  },
  // Brakes applied at the first sample.
  brake(s) {
    let dist = 0, stopT = null;
    for (let i = 1; i < s.length; i++) {
      dist += Math.hypot(s[i].x - s[i - 1].x, s[i].z - s[i - 1].z);
      if (Math.abs(s[i].speed) < 0.5) { stopT = s[i].t - s[0].t; break; }
    }
    return { fromKmh: round(Math.abs(s[0].speed) * 3.6, 1), stopDistanceM: stopT === null ? null : round(dist, 1), stopSeconds: round(stopT) };
  },
  // Steering held to one side: turning radius = speed / yaw rate, from the steady second half.
  turn(s) {
    const half = s.slice(Math.floor(s.length / 2));
    let yaw = 0, time = 0, speed = 0, roll = 0;
    for (let i = 1; i < half.length; i++) {
      yaw += wrap(half[i].heading - half[i - 1].heading);
      time += half[i].t - half[i - 1].t;
      speed += Math.abs(half[i].speed);
      roll = Math.max(roll, Math.abs(half[i].vehicle?.roll || 0));
    }
    const rate = time > 0 ? yaw / time : 0, mean = speed / Math.max(1, half.length - 1);
    return { yawRateDegS: round((rate * 180) / Math.PI, 1), meanKmh: round(mean * 3.6, 1), radiusM: Math.abs(rate) > 1e-3 ? round(mean / Math.abs(rate), 1) : null, maxRollDeg: round((roll * 180) / Math.PI, 1) };
  },
  // Alternating steering: how much the body leans and whether it stays upright.
  slalom(s) {
    let roll = 0, swing = 0;
    for (let i = 1; i < s.length; i++) {
      roll = Math.max(roll, Math.abs(s[i].vehicle?.roll || 0));
      swing = Math.max(swing, Math.abs(wrap(s[i].heading - s[0].heading)));
    }
    return { maxRollDeg: round((roll * 180) / Math.PI, 1), headingSwingDeg: round((swing * 180) / Math.PI, 1), endKmh: round(Math.abs(s[s.length - 1].speed) * 3.6, 1) };
  },
  // On foot.
  walk(s) {
    const c = common(s);
    return { meanSpeedMs: round(c.distanceM / Math.max(0.1, c.seconds)) };
  },
};

export function analyzeTrace(samples, kind) {
  if (!samples || samples.length < 2) return { error: 'too few samples' };
  const out = common(samples);
  const modes = [...new Set(samples.map((p) => p.mode))];
  out.modes = modes.join('>');
  if (kind && KINDS[kind]) Object.assign(out, KINDS[kind](samples));
  return out;
}
