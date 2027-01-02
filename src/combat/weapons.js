// Weapon data. Damage is per pellet; intervals in seconds; angles in radians. Owner: PLAY.
//   class   what kind of thing it is: melee | pistol | shotgun | smg | rifle | sniper | thrown (sound falls back on it)
//   slot    number key that reaches it (1-4); several weapons share a key and it steps through them
//   hands   how it is held: 1 or 2.  swing: the melee clip.  push: speed given to the body, m/s
//   noise   severity of the report; hear: metres at which people hear it
export const WEAPONS = {
  fist: {
    id: 'fist', name: 'Bare Hands', class: 'melee', slot: 1, hands: 1, melee: true, swing: 'punch', dmg: 16, vdmg: 6, interval: 0.42, windup: 0.14, range: 1.9, arc: 1.05, push: 1, hear: 6,
  },
  bat: {
    id: 'bat', name: 'Gully Bat', class: 'melee', slot: 1, hands: 2, melee: true, swing: 'swing', dmg: 46, vdmg: 38, interval: 0.72, windup: 0.32, range: 2.4, arc: 1.15, push: 3.4, hear: 12,
  },
  lathi: {
    id: 'lathi', name: 'Lathi', class: 'melee', slot: 1, hands: 2, melee: true, swing: 'swing', dmg: 30, vdmg: 16, interval: 0.66, windup: 0.32, range: 2.7, arc: 1.2, push: 2.4, hear: 10,
  },
  knife: {
    id: 'knife', name: 'Koyta Chopper', class: 'melee', slot: 1, hands: 1, melee: true, swing: 'stab', dmg: 40, vdmg: 5, interval: 0.46, windup: 0.2, range: 1.95, arc: 0.9, push: 0.8, hear: 5,
  },
  pistol: {
    id: 'pistol', name: 'Kolaba 9', class: 'pistol', slot: 2, hands: 1, dmg: 26, vdmg: 34, interval: 0.24, range: 75, falloff: 30, clip: 12, reload: 1.35,
    spread: 0.008, bloom: 0.008, bloomMax: 0.028, recoil: 21, shake: 0.14, pellets: 1, reserve: 240, carSpread: 1.8, noise: 1, hear: 48, push: 1.8,
  },
  katta: {
    id: 'katta', name: 'Katta', class: 'pistol', slot: 2, hands: 1, dmg: 44, vdmg: 40, interval: 0.4, range: 38, falloff: 12, clip: 1, reload: 2.4,
    spread: 0.034, bloom: 0.01, bloomMax: 0.03, recoil: 40, shake: 0.3, pellets: 1, reserve: 40, carSpread: 1.8, noise: 1.2, hear: 48, push: 2.6,
  },
  revolver: {
    id: 'revolver', name: 'Bandobast .38', class: 'pistol', slot: 2, hands: 1, dmg: 42, vdmg: 46, interval: 0.46, range: 70, falloff: 28, clip: 6, reload: 2.1,
    spread: 0.007, bloom: 0.014, bloomMax: 0.036, recoil: 34, shake: 0.22, pellets: 1, reserve: 90, carSpread: 1.8, noise: 1.2, hear: 48, push: 2.4,
  },
  shotgun: {
    id: 'shotgun', name: 'Dockyard Pump', class: 'shotgun', slot: 3, hands: 2, dmg: 15, vdmg: 16, interval: 0.86, range: 34, falloff: 9, clip: 6, reload: 2.5,
    spread: 0.055, bloom: 0.02, bloomMax: 0.05, recoil: 42, shake: 0.42, pellets: 8, reserve: 72, carSpread: 1.4, noise: 1.6, hear: 48, push: 5,
  },
  petrol: {
    id: 'petrol', name: 'Petrol Bomb', class: 'thrown', slot: 3, hands: 1, thrown: true, dmg: 14, vdmg: 45, interval: 1.0, windup: 0.36, range: 30, falloff: 30, clip: 1, reload: 0.7,
    spread: 0, bloom: 0, bloomMax: 0, recoil: 0, shake: 0, pellets: 1, reserve: 12, carSpread: 1, noise: 1.5, hear: 30, push: 0, speed: 15, burn: 8, burnR: 2.3,
  },
  rifle: {
    id: 'rifle', name: 'Bandar Carbine', class: 'rifle', slot: 4, hands: 2, dmg: 31, vdmg: 40, interval: 0.105, range: 150, falloff: 60, clip: 30, reload: 2.0,
    spread: 0.005, bloom: 0.0032, bloomMax: 0.024, recoil: 19, shake: 0.17, pellets: 1, reserve: 360, carSpread: 2.4, noise: 1.4, hear: 48, push: 2.2,
  },
  smg: {
    id: 'smg', name: 'Mazgaon SMG', class: 'smg', slot: 4, hands: 2, dmg: 17, vdmg: 20, interval: 0.075, range: 60, falloff: 20, clip: 32, reload: 1.7,
    spread: 0.014, bloom: 0.004, bloomMax: 0.034, recoil: 12, shake: 0.12, pellets: 1, reserve: 320, carSpread: 1.5, noise: 1.1, hear: 48, push: 1.4,
  },
  sniper: {
    id: 'sniper', name: 'Lighthouse .303', class: 'sniper', slot: 4, hands: 2, scope: 12, dmg: 125, vdmg: 120, interval: 1.35, range: 260, falloff: 200, clip: 5, reload: 2.6,
    spread: 0.012, bloom: 0.02, bloomMax: 0.04, recoil: 46, shake: 0.4, pellets: 1, reserve: 40, carSpread: 4, noise: 1.8, hear: 48, push: 3.6,
  },
};
// The wheel steps through them in this order; within a slot the first is what the number key brings up.
export const ORDER = ['fist', 'bat', 'lathi', 'knife', 'pistol', 'katta', 'revolver', 'shotgun', 'petrol', 'rifle', 'smg', 'sniper'];
export const LONG = Object.fromEntries(ORDER.filter((id) => !WEAPONS[id].melee && WEAPONS[id].hands === 2).map((id) => [id, 1]));
