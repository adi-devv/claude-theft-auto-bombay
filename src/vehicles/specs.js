// Vehicle types: dimensions and handling numbers. Pure data (no three.js) so the physics can
// also be tuned from Node.
//
// Handling fields
//   zF, zR      axle positions (−Z forward); weight split follows from them
//   a0, power   launch acceleration (m/s²) and power per kg (W/kg); topSpeed closes the drag term
//   mu, slide   tyre friction and the fraction left when fully sliding; muRear biases balance
//   brake       peak braking in g; drive 'f'|'r'|'a'
//   steer       max wheel angle (rad), steerRate (1/s), grip: share of the tyre limit that full
//               lock asks for at speed (>1 lets the front push into the slide)
//   roll/pitch  body angle per g, hz and damping of that motion (low damping = wallow)
//   cg          centre-of-gravity height; tipHalf: effective half track for tipping (autos)
const D = {
  drive: 'f', mu: 1.0, muRear: 1.04, slide: 0.8, brake: 0.95, steer: 0.62, steerRate: 4.2, grip: 1.0, roll: 0.07, rollHz: 1.7, rollDamp: 0.42,
  pitch: 0.035, cg: 0.5, yawDamp: 1.6, yawI: 1.0, engBrake: 1.1, assist: 0.55, hbrake: 0.62, hbGrip: 0.42, gears: 5, tipHalf: 0, seats: 4, wheels: 4,
  wheelVar: 1, wheelW: 0.2, twoWheeler: false, rev: 8, kerb: 1, crash: 1,
};

const list = {
  auto: { name: 'Autorickshaw', length: 2.66, width: 1.32, height: 1.74, mass: 400, topSpeed: 18.6, a0: 2.5, power: 21, zF: -1.02, zR: 0.86, trackF: 0, trackR: 1.1, wheelR: 0.2, wheelW: 0.115, wheelVar: 0, wheels: 3,
    mu: 0.95, muRear: 1.06, drive: 'r', steer: 0.78, steerRate: 6.5, grip: 1.0, brake: 0.68, roll: 0.1, rollHz: 1.5, rollDamp: 0.28, pitch: 0.06, cg: 0.6, tipHalf: 0.44, yawDamp: 1.2, gears: 4, seats: 4, rev: 4.5, kerb: 1.5, crash: 1.5, hbGrip: 0.7,
    seat: [[0, 0.66, -0.12], [0.25, 0.7, 0.8], [-0.25, 0.7, 0.8]], door: [0.98, -0.3], hasDoor: false },
  taxi: { name: 'Kaali-Peeli Taxi', length: 4.14, width: 1.5, height: 1.62, mass: 1080, topSpeed: 33.5, a0: 3.4, power: 40, zF: -1.17, zR: 1.17, trackF: 1.24, trackR: 1.24, wheelR: 0.3, wheelW: 0.16, wheelVar: 0,
    mu: 0.86, muRear: 1.0, drive: 'r', steer: 0.6, steerRate: 3.6, brake: 0.74, roll: 0.125, rollHz: 1.25, rollDamp: 0.25, pitch: 0.06, cg: 0.56, gears: 4, assist: 0.5,
    seat: [[0.33, 0.55, 0], [-0.33, 0.55, 0.8], [0.33, 0.55, 0.8], [-0.33, 0.55, 0]], door: [1.08, -0.15], hasDoor: true },
  bus: { name: 'Double-Decker Bus', length: 9.78, width: 2.5, height: 4.38, mass: 10500, topSpeed: 21.5, a0: 1.5, power: 11.5, zF: -2.95, zR: 2.45, trackF: 2.1, trackR: 2.05, wheelR: 0.49, wheelW: 0.3, wheelVar: 2,
    mu: 0.74, muRear: 1.15, drive: 'r', steer: 0.72, steerRate: 1.7, brake: 0.52, roll: 0.17, rollHz: 0.62, rollDamp: 0.16, pitch: 0.028, cg: 1.3, yawDamp: 2.2, gears: 5, assist: 0.2, seats: 60, rev: 4, kerb: 0.4, crash: 0.35, hbGrip: 0.8,
    seat: [[0.62, 1.1, -3.72], [-0.8, 1.1, -1.4], [0.8, 1.1, 0.6]], door: [1.62, -3.7], hasDoor: false },
  scooter: { name: 'Scooter', length: 1.82, width: 0.7, height: 1.2, mass: 175, topSpeed: 24, a0: 3.8, power: 36, zF: -0.68, zR: 0.62, trackF: 0, trackR: 0, wheelR: 0.235, wheelW: 0.1, wheelVar: 3, wheels: 2, twoWheeler: true,
    mu: 0.92, muRear: 1.08, drive: 'r', steer: 0.62, steerRate: 5.5, brake: 0.72, roll: 0, rollHz: 2, rollDamp: 0.8, pitch: 0.06, cg: 0.55, yawDamp: 2.4, yawI: 1.5, gears: 1, seats: 2, rev: 1.6, kerb: 1.6, crash: 2.2, assist: 0.7, hbGrip: 0.6,
    seat: [[0, 0.8, 0.12], [0, 0.85, 0.5]], door: [-0.62, 0.05], hasDoor: false },
  bike: { name: 'Motorbike', length: 2.1, width: 0.76, height: 1.25, mass: 235, topSpeed: 41, a0: 6.6, power: 105, zF: -0.78, zR: 0.62, trackF: 0, trackR: 0, wheelR: 0.31, wheelW: 0.12, wheelVar: 3, wheels: 2, twoWheeler: true,
    mu: 1.05, muRear: 1.08, drive: 'r', steer: 0.55, steerRate: 5, brake: 0.86, roll: 0, rollHz: 2, rollDamp: 0.8, pitch: 0.075, cg: 0.58, yawDamp: 2.2, yawI: 1.5, gears: 5, seats: 2, rev: 1.6, kerb: 1.4, crash: 2, assist: 0.7, hbGrip: 0.5,
    seat: [[0, 0.84, 0.18], [0, 0.9, 0.6]], door: [-0.66, 0.1], hasDoor: false },
  hatch: { name: 'Hatchback', length: 3.82, width: 1.66, height: 1.51, mass: 940, topSpeed: 43, a0: 4.6, power: 68, zF: -1.2, zR: 1.23, trackF: 1.42, trackR: 1.42, wheelR: 0.295, wheelW: 0.175, wheelVar: 1,
    mu: 0.98, muRear: 1.05, drive: 'f', steer: 0.64, steerRate: 4.8, brake: 0.92, roll: 0.075, rollHz: 1.9, rollDamp: 0.4, yawDamp: 1.4,
    seat: [[0.37, 0.55, 0], [-0.37, 0.55, 0], [0.37, 0.55, 0.86], [-0.37, 0.55, 0.86]], door: [1.16, -0.15], hasDoor: true },
  sedan: { name: 'Sedan', length: 4.52, width: 1.74, height: 1.46, mass: 1280, topSpeed: 49, a0: 5.2, power: 84, zF: -1.36, zR: 1.3, trackF: 1.5, trackR: 1.5, wheelR: 0.31, wheelW: 0.2, wheelVar: 1,
    mu: 1.02, muRear: 1.05, drive: 'f', steer: 0.6, steerRate: 4.2, brake: 0.97, roll: 0.06, rollHz: 1.6, rollDamp: 0.42,
    seat: [[0.38, 0.5, 0], [-0.38, 0.5, 0], [0.38, 0.5, 0.88], [-0.38, 0.5, 0.88]], door: [1.2, -0.2], hasDoor: true },
  suv: { name: 'SUV', length: 4.62, width: 1.86, height: 1.86, mass: 1850, topSpeed: 46, a0: 4.8, power: 78, zF: -1.38, zR: 1.38, trackF: 1.58, trackR: 1.58, wheelR: 0.37, wheelW: 0.235, wheelVar: 1,
    mu: 0.96, muRear: 1.06, drive: 'a', steer: 0.6, steerRate: 3.5, brake: 0.9, roll: 0.1, rollHz: 1.2, rollDamp: 0.3, pitch: 0.05, cg: 0.72, yawDamp: 1.8, kerb: 0.6, crash: 0.75,
    seat: [[0.42, 0.74, 0], [-0.42, 0.74, 0], [0.42, 0.74, 0.92], [-0.42, 0.74, 0.92]], door: [1.26, -0.2], hasDoor: true },
  sports: { name: 'Sports Car', length: 4.5, width: 1.92, height: 1.18, mass: 1380, topSpeed: 69, a0: 8.8, power: 235, zF: -1.32, zR: 1.27, trackF: 1.64, trackR: 1.64, wheelR: 0.335, wheelW: 0.27, wheelVar: 1,
    mu: 1.22, muRear: 0.985, drive: 'r', steer: 0.6, steerRate: 5.2, brake: 1.15, roll: 0.025, rollHz: 2.6, rollDamp: 0.6, pitch: 0.018, cg: 0.42, yawDamp: 0.7, slide: 0.76, gears: 6, seats: 2, assist: 0.42, hbGrip: 0.35, grip: 1.06,
    seat: [[0.38, 0.32, 0.12], [-0.38, 0.32, 0.12]], door: [1.28, 0.0], hasDoor: true },
  police: { name: 'Police Jeep', length: 4.7, width: 1.84, height: 1.96, mass: 1800, topSpeed: 51, a0: 5.6, power: 96, zF: -1.38, zR: 1.38, trackF: 1.56, trackR: 1.56, wheelR: 0.37, wheelW: 0.235, wheelVar: 0,
    mu: 1.02, muRear: 1.06, drive: 'a', steer: 0.6, steerRate: 4.0, brake: 0.95, roll: 0.075, rollHz: 1.5, rollDamp: 0.4, pitch: 0.04, cg: 0.66, yawDamp: 1.6, kerb: 0.6, crash: 0.6,
    seat: [[0.42, 0.74, 0], [-0.42, 0.74, 0], [0.42, 0.74, 0.92], [-0.42, 0.74, 0.92]], door: [1.26, -0.2], hasDoor: true },
  van: { name: 'Delivery Van', length: 4.6, width: 1.72, height: 1.87, mass: 1500, topSpeed: 33, a0: 3.1, power: 40, zF: -1.55, zR: 1.35, trackF: 1.46, trackR: 1.46, wheelR: 0.31, wheelW: 0.19, wheelVar: 0,
    mu: 0.86, muRear: 1.06, drive: 'r', steer: 0.66, steerRate: 3.2, brake: 0.78, roll: 0.13, rollHz: 1.1, rollDamp: 0.22, pitch: 0.05, cg: 0.8, yawDamp: 1.9, kerb: 0.8, crash: 0.8,
    seat: [[0.4, 0.76, -0.72], [-0.4, 0.76, -0.72]], door: [1.18, -0.95], hasDoor: true },
};

const G9 = 9.81;
export const SPECS = {};
for (const [id, s] of Object.entries(list)) {
  const t = { ...D, ...s, id };
  t.wheelbase = t.zR - t.zF;
  t.hx = t.width / 2; t.hz = t.length / 2;
  t.radius = Math.hypot(t.hx, t.hz);
  // Drag closes the power curve at topSpeed: P/v = roll + c v² (all per kg).
  t.rollRes = 0.14;
  t.dragC = Math.max(1e-5, (t.power / t.topSpeed - t.rollRes) / (t.topSpeed * t.topSpeed));
  t.inertia = ((t.length ** 2 + t.width ** 2) / 12) * t.mass * t.yawI;
  t.fShare = t.zR / t.wheelbase; // static load on the front axle
  t.tipG = t.tipHalf ? t.tipHalf / t.cg : 0; // lateral g at which a wheel lifts
  // Wheel centres: [x, z, steers, isRear]
  const xf = t.trackF / 2, xr = t.trackR / 2;
  t.wheelPos = t.twoWheeler ? [[0, t.zF, 1, 0], [0, t.zR, 0, 1]]
    : t.wheels === 3 ? [[0, t.zF, 1, 0], [xr, t.zR, 0, 1], [-xr, t.zR, 0, 1]]
      : [[xf, t.zF, 1, 0], [-xf, t.zF, 1, 0], [xr, t.zR, 0, 1], [-xr, t.zR, 0, 1]];
  // Collision circles along the body.
  const n = Math.max(2, Math.ceil(t.length / t.width) + (t.twoWheeler ? 0 : 1)), r = t.hx;
  t.circles = Array.from({ length: n }, (_, i) => -t.hz + r + ((2 * (t.hz - r)) * i) / (n - 1));
  // Gear top speeds.
  t.gearTop = Array.from({ length: t.gears }, (_, i) => t.topSpeed * 1.03 * ((i + 1) / t.gears) ** (t.gears > 1 ? 1.12 : 1));
  t.g = G9;
  SPECS[id] = t;
}
