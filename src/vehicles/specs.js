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
//   peak, relax slip angle of peak grip (rad) and metres rolled before side force builds: soft, lazy tyres = big numbers
//   xferK/Rate  how much, and how fast, weight moves between the axles; liftOff: rear grip lost on lift-off mid-bend
//   traffic     relative weight in ambient traffic (0 = never); water: floats, see stepBoat
//   tipHold     stiffness that keeps a three-wheeler from going over unless something trips it
//   cg          centre-of-gravity height; tipHalf: effective half track for tipping (autos)
//
// LIVE holds what changes when the player drives (spec.live): AI, police and mission drivers keep the
// calmer numbers in `list`. Extra fields there:
//   fall        slip, in units of peak, over which grip drops from its peak to `slide` (small = sudden)
//   over        extra front slip asked for when full lock is held: how far the nose washes wide
//   boot        `feather` with the wheel held hard over: low = the throttle breaks the rear loose
//   hbYaw/Bite  spin (rad/s) a handbrake turn builds to and how fast; hang: drift angle (rad) a slide settles at
const D = {
  drive: 'f', mu: 1.0, muRear: 1.04, slide: 0.8, brake: 0.95, steer: 0.62, steerRate: 4.2, grip: 1.0, roll: 0.07, rollHz: 1.7, rollDamp: 0.42,
  pitch: 0.035, cg: 0.5, yawDamp: 1.6, yawI: 1.0, engBrake: 1.1, assist: 0.55, hbrake: 0.62, hbGrip: 0.42, gears: 5, tipHalf: 0, seats: 4, wheels: 4,
  wheelVar: 1, wheelW: 0.2, twoWheeler: false, rev: 8, kerb: 1, crash: 1,
  peak: 0.15, relax: 0.8, steerLag: 0.03, xferK: 1.25, xferRate: 7, liftOff: 0.14, brakeRate: 7, pitchHz: 1.5, pitchDamp: 0.3, tipEase: 0, tipHold: 0, feather: 0.6, boot: 0.6, fall: 2.2, over: 0, hbYaw: 2.75, hbBite: 6, hang: 0.45, kx: 1, traffic: 1, water: false,
};

const list = {
  auto: { name: 'Autorickshaw', length: 2.66, width: 1.32, height: 1.74, mass: 400, topSpeed: 18.6, a0: 2.5, power: 21, zF: -1.02, zR: 0.86, trackF: 0, trackR: 1.1, wheelR: 0.2, wheelW: 0.115, wheelVar: 0, wheels: 3,
    mu: 0.93, muRear: 1.06, drive: 'r', steer: 0.78, steerRate: 6.5, grip: 1.0, brake: 0.6, roll: 0.13, rollHz: 1.35, rollDamp: 0.24, pitch: 0.075, cg: 0.6, tipHalf: 0.44, yawDamp: 1, gears: 4, seats: 4, rev: 4.5, kerb: 1.5, crash: 1.5, hbGrip: 0.7, pitchHz: 1.4, pitchDamp: 0.24, tipEase: 1.95, tipHold: 9, peak: 0.17, relax: 0.6, liftOff: 0.05, traffic: 10,
    seat: [[0, 0.66, -0.12], [0.25, 0.7, 0.8], [-0.25, 0.7, 0.8]], door: [0.98, -0.3], hasDoor: false },
  taxi: { name: 'Kaali-Peeli Taxi', length: 4.14, width: 1.5, height: 1.62, mass: 1080, topSpeed: 33.5, a0: 3.4, power: 40, zF: -1.17, zR: 1.17, trackF: 1.24, trackR: 1.24, wheelR: 0.3, wheelW: 0.16, wheelVar: 0,
    mu: 0.86, muRear: 1.0, drive: 'r', steer: 0.6, steerRate: 3.3, brake: 0.66, roll: 0.17, rollHz: 1, rollDamp: 0.21, pitch: 0.085, cg: 0.56, gears: 4, assist: 0.5, pitchHz: 1.15, pitchDamp: 0.22, peak: 0.19, relax: 1.2, yawDamp: 0.9, liftOff: 0.16, traffic: 10,
    seat: [[0.33, 0.55, 0], [-0.33, 0.55, 0.8], [0.33, 0.55, 0.8], [-0.33, 0.55, 0]], door: [1.08, -0.15], hasDoor: true },
  bus: { name: 'Double-Decker Bus', length: 9.78, width: 2.5, height: 4.38, mass: 10500, topSpeed: 20.6, a0: 1.6, power: 17, zF: -2.95, zR: 2.45, trackF: 2.1, trackR: 2.05, wheelR: 0.49, wheelW: 0.3, wheelVar: 2,
    mu: 0.74, muRear: 1.15, drive: 'r', steer: 0.72, steerRate: 1.7, brake: 0.33, roll: 0.2, rollHz: 0.55, rollDamp: 0.17, pitch: 0.06, cg: 1.3, yawDamp: 2.2, gears: 5, assist: 0.2, seats: 60, rev: 4, kerb: 0.4, crash: 0.35, hbGrip: 0.8, pitchHz: 0.7, pitchDamp: 0.2, peak: 0.2, relax: 1.6, liftOff: 0, brakeRate: 2.4, xferRate: 3, traffic: 1,
    seat: [[0.62, 1.1, -3.72], [-0.8, 1.1, -1.4], [0.8, 1.1, 0.6]], door: [1.62, -3.7], hasDoor: false },
  scooter: { name: 'Scooter', length: 1.82, width: 0.7, height: 1.2, mass: 175, topSpeed: 24, a0: 3.8, power: 36, zF: -0.68, zR: 0.62, trackF: 0, trackR: 0, wheelR: 0.235, wheelW: 0.115, wheelVar: 4, wheels: 2, twoWheeler: true,
    mu: 0.92, muRear: 1.08, drive: 'r', steer: 0.62, steerRate: 5.5, brake: 0.8, roll: 0, rollHz: 2, rollDamp: 0.8, pitch: 0.085, cg: 0.55, yawDamp: 2.4, yawI: 1.5, gears: 1, seats: 2, rev: 1.6, kerb: 1.6, crash: 2.2, assist: 0.7, hbGrip: 0.6, peak: 0.15, relax: 0.4, liftOff: 0, xferK: 0.7, brakeRate: 9, traffic: 5,
    seat: [[0, 0.8, 0.12], [0, 0.85, 0.5]], door: [-0.62, 0.05], hasDoor: false },
  bike: { name: 'Motorbike', length: 2.1, width: 0.76, height: 1.25, mass: 235, topSpeed: 41, a0: 6.6, power: 105, zF: -0.78, zR: 0.62, trackF: 0, trackR: 0, wheelR: 0.31, wheelW: 0.12, wheelVar: 3, wheels: 2, twoWheeler: true,
    mu: 1.12, muRear: 1.08, drive: 'r', steer: 0.55, steerRate: 5, brake: 1.08, roll: 0, rollHz: 2, rollDamp: 0.8, pitch: 0.09, cg: 0.58, yawDamp: 2.2, yawI: 1.5, gears: 5, seats: 2, rev: 1.6, kerb: 1.4, crash: 2, assist: 0.7, hbGrip: 0.5, pitchHz: 1.7, peak: 0.14, relax: 0.4, liftOff: 0, xferK: 0.7, brakeRate: 11, traffic: 4,
    seat: [[0, 0.84, 0.18], [0, 0.9, 0.6]], door: [-0.66, 0.1], hasDoor: false },
  hatch: { name: 'Hatchback', length: 3.82, width: 1.66, height: 1.51, mass: 940, topSpeed: 43, a0: 4.4, power: 60, zF: -1.2, zR: 1.23, trackF: 1.42, trackR: 1.42, wheelR: 0.295, wheelW: 0.175, wheelVar: 1,
    mu: 0.98, muRear: 1.05, drive: 'f', steer: 0.64, steerRate: 4.8, brake: 0.95, roll: 0.11, rollHz: 1.5, rollDamp: 0.28, yawDamp: 0.7, pitch: 0.07, pitchHz: 1.6, peak: 0.145, relax: 0.95, liftOff: 0.24, yawI: 1.2, grip: 1.05, traffic: 5,
    seat: [[0.37, 0.55, 0], [-0.37, 0.55, 0], [0.37, 0.55, 0.86], [-0.37, 0.55, 0.86]], door: [1.16, -0.15], hasDoor: true },
  sedan: { name: 'Sedan', length: 4.52, width: 1.74, height: 1.46, mass: 1280, topSpeed: 49, a0: 5.2, power: 88, zF: -1.36, zR: 1.3, trackF: 1.5, trackR: 1.5, wheelR: 0.31, wheelW: 0.2, wheelVar: 1,
    mu: 1.02, muRear: 1.05, drive: 'f', steer: 0.6, steerRate: 4.2, brake: 1, roll: 0.1, rollHz: 1.3, rollDamp: 0.29, pitch: 0.07, pitchHz: 1.4, peak: 0.15, relax: 1.1, liftOff: 0.18, yawDamp: 0.7, yawI: 1.25, grip: 1.05, traffic: 3,
    seat: [[0.38, 0.5, 0], [-0.38, 0.5, 0], [0.38, 0.5, 0.88], [-0.38, 0.5, 0.88]], door: [1.2, -0.2], hasDoor: true },
  suv: { name: 'SUV', length: 4.62, width: 1.86, height: 1.86, mass: 1850, topSpeed: 44, a0: 4.3, power: 62, zF: -1.38, zR: 1.38, trackF: 1.58, trackR: 1.58, wheelR: 0.37, wheelW: 0.235, wheelVar: 1,
    mu: 0.84, muRear: 1.06, drive: 'a', steer: 0.6, steerRate: 3.2, brake: 0.78, roll: 0.15, rollHz: 1, rollDamp: 0.23, pitch: 0.095, cg: 0.72, yawDamp: 1.3, kerb: 0.6, crash: 0.75, pitchHz: 1.1, pitchDamp: 0.24, peak: 0.18, relax: 1.2, liftOff: 0.12, traffic: 2.5,
    seat: [[0.42, 0.74, 0], [-0.42, 0.74, 0], [0.42, 0.74, 0.92], [-0.42, 0.74, 0.92]], door: [1.26, -0.2], hasDoor: true },
  sports: { name: 'Sports Car', length: 4.5, width: 1.92, height: 1.18, mass: 1380, topSpeed: 66, a0: 9.3, power: 250, zF: -1.32, zR: 1.27, trackF: 1.64, trackR: 1.64, wheelR: 0.335, wheelW: 0.27, wheelVar: 1,
    mu: 1.26, muRear: 1.04, drive: 'r', steer: 0.6, steerRate: 5.2, brake: 1.3, roll: 0.042, rollHz: 2.1, rollDamp: 0.4, pitch: 0.036, cg: 0.42, yawDamp: 0.7, slide: 0.76, gears: 6, seats: 2, assist: 0.42, hbGrip: 0.35, grip: 1.06, feather: 0.75, pitchHz: 2.2, pitchDamp: 0.4, peak: 0.115, relax: 0.45, liftOff: 0.2, xferRate: 10, steerLag: 0.022, brakeRate: 9, traffic: 0.15,
    seat: [[0.38, 0.32, 0.12], [-0.38, 0.32, 0.12]], door: [1.28, 0.0], hasDoor: true },
  police: { name: 'Police Jeep', length: 4.8, width: 1.86, height: 2.0, mass: 1800, topSpeed: 51, a0: 5.2, power: 86, zF: -1.38, zR: 1.38, trackF: 1.56, trackR: 1.56, wheelR: 0.37, wheelW: 0.235, wheelVar: 0,
    mu: 0.98, muRear: 1.06, drive: 'a', steer: 0.6, steerRate: 4.0, brake: 0.94, roll: 0.11, rollHz: 1.2, rollDamp: 0.3, pitch: 0.075, cg: 0.66, yawDamp: 1.1, kerb: 0.6, crash: 0.6, pitchHz: 1.3, peak: 0.16, relax: 1, liftOff: 0.12, traffic: 0,
    seat: [[0.42, 0.74, 0], [-0.42, 0.74, 0], [0.42, 0.74, 0.92], [-0.42, 0.74, 0.92]], door: [1.26, -0.2], hasDoor: true },
  van: { name: 'Delivery Van', length: 4.6, width: 1.72, height: 1.87, mass: 1500, topSpeed: 33, a0: 3.1, power: 40, zF: -1.55, zR: 1.35, trackF: 1.46, trackR: 1.46, wheelR: 0.31, wheelW: 0.19, wheelVar: 0,
    mu: 0.82, muRear: 1.06, drive: 'r', steer: 0.66, steerRate: 3.2, brake: 0.62, roll: 0.17, rollHz: 0.95, rollDamp: 0.2, pitch: 0.09, cg: 0.8, yawDamp: 1.2, kerb: 0.8, crash: 0.8, pitchHz: 1.05, pitchDamp: 0.22, peak: 0.19, relax: 1.3, liftOff: 0.12, traffic: 1.5,
    seat: [[0.4, 0.76, -0.72], [-0.4, 0.76, -0.72]], door: [1.18, -0.95], hasDoor: true },
  // Round 2 bodies.
  sedan2: { name: 'Executive Saloon', length: 5.0, width: 1.86, height: 1.47, mass: 1780, topSpeed: 62, a0: 6.2, power: 128, zF: -1.6, zR: 1.42, trackF: 1.6, trackR: 1.61, wheelR: 0.35, wheelW: 0.24, wheelVar: 1,
    mu: 1.06, muRear: 1.04, drive: 'r', steer: 0.62, steerRate: 3.9, brake: 1.06, roll: 0.095, rollHz: 1.1, rollDamp: 0.34, pitch: 0.075, pitchHz: 1.15, pitchDamp: 0.32, peak: 0.14, relax: 1.1, yawI: 1.25, liftOff: 0.16, yawDamp: 1.0, gears: 7, crash: 0.9, traffic: 1.2,
    seat: [[0.4, 0.5, 0.04], [-0.4, 0.5, 0.04], [0.4, 0.5, 1.0], [-0.4, 0.5, 1.0]], door: [1.27, -0.2], hasDoor: true },
  limo: { name: 'Rajmahal Sovereign', length: 5.7, width: 1.98, height: 1.65, mass: 2560, topSpeed: 64, a0: 5.4, power: 120, zF: -1.86, zR: 1.66, trackF: 1.68, trackR: 1.69, wheelR: 0.39, wheelW: 0.26, wheelVar: 1,
    mu: 0.98, muRear: 1.05, drive: 'r', steer: 0.6, steerRate: 3.2, brake: 0.98, roll: 0.12, rollHz: 0.9, rollDamp: 0.34, pitch: 0.09, pitchHz: 0.95, pitchDamp: 0.32, peak: 0.15, relax: 1.3, yawI: 1.3, liftOff: 0.12, yawDamp: 1.15, gears: 8, crash: 0.7, traffic: 0,
    seat: [[0.42, 0.62, -0.02], [-0.42, 0.62, -0.02], [0.42, 0.62, 1.12], [-0.42, 0.62, 1.12]], door: [1.33, -0.24], hasDoor: true },
  sedan3: { name: 'Boxy Saloon', length: 4.2, width: 1.62, height: 1.42, mass: 930, topSpeed: 42, a0: 4.1, power: 56, zF: -1.28, zR: 1.14, trackF: 1.38, trackR: 1.37, wheelR: 0.28, wheelW: 0.165, wheelVar: 0,
    mu: 0.9, muRear: 1.03, drive: 'f', steer: 0.64, steerRate: 3.8, brake: 0.84, roll: 0.13, rollHz: 1.2, rollDamp: 0.23, pitch: 0.09, pitchHz: 1.3, pitchDamp: 0.24, peak: 0.17, relax: 1.0, liftOff: 0.22, yawDamp: 0.95, crash: 1.15, traffic: 2.5,
    seat: [[0.35, 0.49, 0], [-0.35, 0.49, 0], [0.35, 0.49, 0.84], [-0.35, 0.49, 0.84]], door: [1.14, -0.2], hasDoor: true },
  sports2: { name: 'Grand Tourer', length: 4.78, width: 1.94, height: 1.3, mass: 1620, topSpeed: 82, a0: 5.7, power: 150, zF: -1.52, zR: 1.3, trackF: 1.66, trackR: 1.66, wheelR: 0.355, wheelW: 0.28, wheelVar: 1,
    mu: 1.17, muRear: 1.03, feather: 0.7, drive: 'r', steer: 0.6, steerRate: 4.6, steerLag: 0.024, brake: 1.2, roll: 0.055, rollHz: 1.7, rollDamp: 0.36, pitch: 0.055, pitchHz: 1.8, pitchDamp: 0.35, cg: 0.45, peak: 0.125, relax: 0.55, liftOff: 0.24, xferRate: 9, yawDamp: 0.75, slide: 0.8, gears: 7, seats: 2, assist: 0.45, hbGrip: 0.35, grip: 1.05, traffic: 0.2,
    seat: [[0.39, 0.4, 0.3], [-0.39, 0.4, 0.3]], door: [1.3, 0.1], hasDoor: true },
  sports3: { name: 'Roadster', length: 3.96, width: 1.74, height: 1.22, mass: 1010, topSpeed: 58, a0: 7.0, power: 150, zF: -1.18, zR: 1.15, trackF: 1.5, trackR: 1.51, wheelR: 0.305, wheelW: 0.21, wheelVar: 1,
    mu: 1.14, muRear: 1.03, feather: 0.7, drive: 'r', steer: 0.62, steerRate: 5.4, steerLag: 0.022, brake: 1.17, roll: 0.07, rollHz: 1.75, rollDamp: 0.32, pitch: 0.055, pitchHz: 1.9, pitchDamp: 0.33, cg: 0.43, peak: 0.13, relax: 0.5, liftOff: 0.26, xferRate: 9, yawDamp: 0.8, slide: 0.82, gears: 6, seats: 2, assist: 0.45, hbGrip: 0.36, grip: 1.05, crash: 1.2, traffic: 0.15,
    seat: [[0.35, 0.36, 0.36], [-0.35, 0.36, 0.36]], door: [1.18, 0.16], hasDoor: true },
  // Round 6: invented makers. cls ('sports' | 'super'), engine and cylinders are for the sound and traffic sides; price in rupees.
  sports4: { name: 'Varuna Kite', drive: 'r', gears: 6, seats: 2, wheels: 4, wheelVar: 1, slide: 0.78, hbGrip: 0.36, hasDoor: true, cls: 'sports', engine: 'turbo4', cylinders: 4, price: 6800000, length: 4.4, width: 1.86, height: 1.21, mass: 1290, topSpeed: 69, a0: 8.4, power: 205, zF: -1.3, zR: 1.22, trackF: 1.58, trackR: 1.58, wheelR: 0.325, wheelW: 0.25,
    mu: 1.24, muRear: 1.05, steer: 0.6, steerRate: 5.6, steerLag: 0.026, brake: 1.26, roll: 0.045, rollHz: 2, rollDamp: 0.38, pitch: 0.042, pitchHz: 2.1, pitchDamp: 0.36, cg: 0.42, peak: 0.125, relax: 0.5, liftOff: 0.2, feather: 0.74, grip: 1.06, assist: 0.45, traffic: 0.18,
    seat: [[0.37, 0.33, 0.22], [-0.37, 0.33, 0.22]], door: [1.26, 0.05] },
  sports5: { name: 'Malhar Spyder', drive: 'r', gears: 6, seats: 2, wheels: 4, wheelVar: 1, slide: 0.78, hbGrip: 0.36, hasDoor: true, cls: 'sports', engine: 'flat6', cylinders: 6, price: 9400000, length: 4.62, width: 1.9, height: 1.25, mass: 1510, topSpeed: 72, a0: 7.6, power: 185, zF: -1.42, zR: 1.3, trackF: 1.61, trackR: 1.61, wheelR: 0.34, wheelW: 0.26,
    mu: 1.16, muRear: 1.05, steer: 0.6, steerRate: 4.8, steerLag: 0.026, brake: 1.2, roll: 0.06, rollHz: 1.7, rollDamp: 0.36, pitch: 0.055, pitchHz: 1.8, pitchDamp: 0.34, cg: 0.44, peak: 0.13, relax: 0.6, liftOff: 0.2, feather: 0.72, grip: 1.04, assist: 0.45, traffic: 0.16,
    seat: [[0.38, 0.38, 0.28], [-0.38, 0.38, 0.28]], door: [1.28, 0.1] },
  sports6: { name: 'Toofan 500', drive: 'r', gears: 6, seats: 2, wheels: 4, wheelVar: 1, slide: 0.78, hbGrip: 0.36, hasDoor: true, cls: 'sports', engine: 'v8', cylinders: 8, price: 7500000, length: 4.84, width: 1.92, height: 1.36, mass: 1740, topSpeed: 70, a0: 8.2, power: 215, zF: -1.45, zR: 1.33, trackF: 1.63, trackR: 1.63, wheelR: 0.355, wheelW: 0.28,
    mu: 1.06, muRear: 1.0, steer: 0.6, steerRate: 4.2, steerLag: 0.026, brake: 1.08, roll: 0.09, rollHz: 1.4, rollDamp: 0.3, pitch: 0.085, pitchHz: 1.4, pitchDamp: 0.28, cg: 0.5, peak: 0.145, relax: 0.8, liftOff: 0.24, feather: 0.66, assist: 0.45, traffic: 0.16,
    seat: [[0.4, 0.46, 0.26], [-0.4, 0.46, 0.26], [0.36, 0.48, 1.0], [-0.36, 0.48, 1.0]], door: [1.3, 0.12] },
  super1: { name: 'Garuda V10', gears: 7, seats: 2, wheels: 4, wheelVar: 1, slide: 0.76, hbGrip: 0.34, hasDoor: true, cls: 'super', crash: 1.7, roll: 0.03, rollHz: 2.4, rollDamp: 0.45, pitch: 0.028, pitchHz: 2.5, pitchDamp: 0.4, cg: 0.36, steerRate: 5, steerLag: 0.034, peak: 0.115, relax: 0.4, xferRate: 10, traffic: 0.06, drive: 'a', engine: 'v10', cylinders: 10, price: 42000000, length: 4.52, width: 2.0, height: 1.16, mass: 1440, topSpeed: 90, a0: 12.4, power: 375, zF: -1.36, zR: 1.3, trackF: 1.7, trackR: 1.68, wheelR: 0.345, wheelW: 0.31,
    mu: 1.5, muRear: 1.07, steer: 0.58, brake: 1.52, liftOff: 0.12, feather: 0.78, grip: 1.06, assist: 0.5,
    seat: [[0.38, 0.28, -0.06], [-0.38, 0.28, -0.06]], door: [1.32, -0.2] },
  super2: { name: 'Naag Rosso', gears: 7, seats: 2, wheels: 4, wheelVar: 1, slide: 0.76, hbGrip: 0.34, hasDoor: true, cls: 'super', crash: 1.7, roll: 0.03, rollHz: 2.4, rollDamp: 0.45, pitch: 0.028, pitchHz: 2.5, pitchDamp: 0.4, cg: 0.36, steerRate: 5, steerLag: 0.034, peak: 0.115, relax: 0.4, xferRate: 10, traffic: 0.06, drive: 'r', engine: 'v8t', cylinders: 8, price: 38000000, length: 4.62, width: 1.99, height: 1.2, mass: 1390, topSpeed: 88, a0: 11.4, power: 385, zF: -1.38, zR: 1.34, trackF: 1.68, trackR: 1.68, wheelR: 0.35, wheelW: 0.31,
    mu: 1.44, muRear: 1.08, steer: 0.6, brake: 1.48, liftOff: 0.2, feather: 0.76, grip: 1.07, assist: 0.46,
    seat: [[0.37, 0.29, -0.02], [-0.37, 0.29, -0.02]], door: [1.32, -0.15] },
  super3: { name: 'Vajra Hyper', gears: 7, seats: 2, wheels: 4, wheelVar: 1, slide: 0.76, hbGrip: 0.34, hasDoor: true, cls: 'super', crash: 1.7, roll: 0.03, rollHz: 2.4, rollDamp: 0.45, pitch: 0.028, pitchHz: 2.5, pitchDamp: 0.4, cg: 0.36, steerRate: 5, steerLag: 0.034, peak: 0.115, relax: 0.4, xferRate: 10, traffic: 0.06, drive: 'a', engine: 'w12', cylinders: 12, price: 96000000, length: 4.78, width: 2.06, height: 1.15, mass: 1490, topSpeed: 104, a0: 13.6, power: 520, zF: -1.42, zR: 1.38, trackF: 1.76, trackR: 1.74, wheelR: 0.36, wheelW: 0.32,
    mu: 1.6, muRear: 1.09, steer: 0.56, brake: 1.62, liftOff: 0.1, feather: 0.8, grip: 1.05, assist: 0.52,
    seat: [[0.36, 0.26, -0.12], [-0.36, 0.26, -0.12]], door: [1.35, -0.25] },
  // Boats: y = 0 is the waterline. turn/turnLag (rad/s, 1/s), keel: how fast sideways slip dies, bow/bank/swell/rise: trim.
  boat: { name: 'Motor Launch', water: true, length: 6.4, width: 2.15, height: 1.5, mass: 1300, topSpeed: 15.5, a0: 3.4, power: 60, zF: -2, zR: 2, trackF: 1, trackR: 1, wheelR: 0.3, wheels: 0, steerRate: 2.6, spool: 1.6,
    turn: 0.85, turnLag: 1.3, keel: 0.85, bow: 0.12, bank: 0.055, swell: 1, rise: 0.22, gears: 1, seats: 5, rev: 3, crash: 0.8, traffic: 0,
    seat: [[0.36, 0.52, 0.45], [-0.36, 0.52, 0.45], [0.4, 0.5, 1.9], [-0.4, 0.5, 1.9]], door: [1.5, 0.5], hasDoor: false },
  yacht: { name: 'Motor Yacht', water: true, length: 18.5, width: 4.9, height: 5.6, mass: 30000, topSpeed: 13, a0: 1.05, power: 30, zF: -6, zR: 6, trackF: 3, trackR: 3, wheelR: 0.3, wheels: 0, steerRate: 1.2, spool: 0.7,
    turn: 0.34, turnLag: 0.45, keel: 0.4, bow: 0.05, bank: 0.035, swell: 0.35, rise: 0.2, gears: 1, seats: 10, rev: 2, crash: 0.3, traffic: 0,
    seat: [[0.7, 3.2, -0.55], [-0.7, 3.2, -0.55], [0.9, 1.45, 6.4], [-0.9, 1.45, 6.4]], door: [2.9, 5.6], hasDoor: false },
};

const LIVE_ALL = { fall: 1.6, over: 0.5, slide: 0.78 };
const LIVE = {
  sports4: { mu: 1.24, muRear: 1.0, over: 0.12, boot: 0.4, liftOff: 0.34, hbYaw: 3.0, hbBite: 8, hang: 0.42 },
  sports5: { mu: 1.13, muRear: 1.01, over: 0.25, boot: 0.35, liftOff: 0.28, hbYaw: 2.95, hang: 0.4 },
  sports6: { mu: 1.0, muRear: 0.96, over: 0.35, boot: 0, liftOff: 0.4, hbYaw: 3.0, hang: 0.5 },
  super1: { mu: 1.5, muRear: 1.04, over: 0.15, boot: 0.55, liftOff: 0.2, hbYaw: 2.9, hbBite: 8, hang: 0.35 },
  super2: { mu: 1.44, muRear: 1.01, over: 0.1, boot: 0.3, liftOff: 0.32, hbYaw: 3.0, hbBite: 8, hang: 0.42 },
  super3: { mu: 1.6, muRear: 1.06, over: 0.15, boot: 0.6, liftOff: 0.16, hbYaw: 2.8, hbBite: 8, hang: 0.32 },
  auto: { over: 0.35, slide: 0.8, hbYaw: 2.3 },
  taxi: { mu: 0.84, muRear: 0.98, over: 0.4, boot: 0.2, hbYaw: 2.8, hang: 0.4 },
  bus: { mu: 0.7, over: 0.3, slide: 0.82, hbYaw: 0.75, hbBite: 2 },
  scooter: { mu: 0.88, over: 0.2, slide: 0.85, fall: 2.2, hbYaw: 2.4 },
  bike: { mu: 1.0, over: 0.2, slide: 0.85, fall: 2.2, hbYaw: 2.5 },
  hatch: { mu: 0.91, muRear: 0.99, over: 0.35, liftOff: 0.46, hbYaw: 3.0 },
  sedan: { mu: 0.92, muRear: 1.0, over: 0.5, liftOff: 0.42, hbYaw: 3.0 },
  suv: { mu: 0.83, over: 0.65, liftOff: 0.24, hbYaw: 2.6 },
  police: { mu: 0.92, over: 0.4, boot: 0.2, liftOff: 0.24, hbYaw: 2.85 },
  van: { mu: 0.78, over: 0.5, boot: 0.2, liftOff: 0.2, hbYaw: 2.4 },
  sedan2: { mu: 1.02, muRear: 0.99, over: 0.3, boot: 0.12, liftOff: 0.24, hbYaw: 2.95, hang: 0.35 },
  limo: { mu: 0.95, muRear: 1.0, over: 0.3, boot: 0.1, liftOff: 0.2, hbYaw: 2.5 },
  sedan3: { mu: 0.86, muRear: 0.99, over: 0.6, liftOff: 0.42, hbYaw: 3.0 },
  sports: { mu: 1.36, muRear: 0.98, over: 0.12, slide: 0.76, fall: 1.4, boot: 0.2, liftOff: 0.36, hbYaw: 3.0, hbBite: 8, hang: 0.4 },
  sports2: { mu: 1.05, muRear: 1.02, over: 0.4, slide: 0.8, boot: 0, liftOff: 0.22, hbYaw: 2.95, hang: 0.45 },
  sports3: { mu: 1.1, muRear: 0.97, over: 0.12, slide: 0.82, boot: 0.35, liftOff: 0.42, hbYaw: 3.0, hbBite: 8, hang: 0.42 },
};

const G9 = 9.81;
export const SPECS = {};
for (const [id, s] of Object.entries(list)) {
  const t = SPECS[id] = derive({ ...D, ...s, id });
  // Not enumerable: whoever copies or serialises a spec sees the plain numbers.
  Object.defineProperty(t, 'live', { value: t.water ? t : derive({ ...D, ...s, id, ...LIVE_ALL, ...LIVE[id], kx: s.mu / (LIVE[id].mu ?? s.mu) }) });
}
function derive(t) {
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
  t.wheelPos = t.water ? [] : t.twoWheeler ? [[0, t.zF, 1, 0], [0, t.zR, 0, 1]]
    : t.wheels === 3 ? [[0, t.zF, 1, 0], [xr, t.zR, 0, 1], [-xr, t.zR, 0, 1]]
      : [[xf, t.zF, 1, 0], [-xf, t.zF, 1, 0], [xr, t.zR, 0, 1], [-xr, t.zR, 0, 1]];
  // Collision circles along the body.
  const n = Math.max(2, Math.ceil(t.length / t.width) + (t.twoWheeler ? 0 : 1)), r = t.hx;
  t.circles = Array.from({ length: n }, (_, i) => -t.hz + r + ((2 * (t.hz - r)) * i) / (n - 1));
  // Gear top speeds.
  t.gearTop = Array.from({ length: t.gears }, (_, i) => t.topSpeed * 1.03 * ((i + 1) / t.gears) ** (t.gears > 1 ? 1.12 : 1));
  t.g = G9;
  return t;
}
