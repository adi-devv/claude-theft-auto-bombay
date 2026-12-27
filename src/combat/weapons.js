// Weapon data. Damage is per pellet; intervals in seconds; angles in radians. Owner: PLAY.
export const WEAPONS = {
  fist: {
    id: 'fist', name: 'Bare Hands', melee: true, dmg: 16, vdmg: 6, interval: 0.42, windup: 0.14, range: 1.9, arc: 1.05,
  },
  pistol: {
    id: 'pistol', name: 'Kolaba 9', dmg: 26, vdmg: 34, interval: 0.24, range: 75, falloff: 30, clip: 12, reload: 1.35,
    spread: 0.008, bloom: 0.008, bloomMax: 0.028, recoil: 21, shake: 0.14, pellets: 1, reserve: 240, carSpread: 1.8, noise: 1,
  },
  shotgun: {
    id: 'shotgun', name: 'Dockyard Pump', dmg: 15, vdmg: 16, interval: 0.86, range: 34, falloff: 9, clip: 6, reload: 2.5,
    spread: 0.055, bloom: 0.02, bloomMax: 0.05, recoil: 42, shake: 0.42, pellets: 8, reserve: 72, carSpread: 1.4, noise: 1.6,
  },
  rifle: {
    id: 'rifle', name: 'Bandar Carbine', dmg: 31, vdmg: 40, interval: 0.105, range: 150, falloff: 60, clip: 30, reload: 2.0,
    spread: 0.005, bloom: 0.0032, bloomMax: 0.024, recoil: 19, shake: 0.17, pellets: 1, reserve: 360, carSpread: 2.4, noise: 1.4,
  },
};
export const ORDER = ['fist', 'pistol', 'shotgun', 'rifle'];
