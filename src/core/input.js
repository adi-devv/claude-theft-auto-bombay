// Keyboard + mouse input, sampled once per simulation step. See ARCHITECTURE.md section 6.
const KEYS = {
  KeyW: 'forward', ArrowUp: 'forward', KeyS: 'back', ArrowDown: 'back',
  KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'sprint', ShiftRight: 'sprint', Space: 'jump',
  KeyF: 'enterExit', KeyE: 'interact', KeyT: 'sideJob', KeyR: 'reload', KeyQ: 'cover',
  KeyH: 'horn', KeyC: 'camera', KeyB: 'lookBack', KeyM: 'map', KeyL: 'headlights',
  Escape: 'pause', KeyP: 'pause', ControlLeft: 'fire', ControlRight: 'fire',
  Digit1: 'weapon1', Digit2: 'weapon2', Digit3: 'weapon3', Digit4: 'weapon4',
};
// Same physical key, different meaning by context — consumers read the one they need.
const ALIAS = { jump: ['handbrake'], reload: ['radio'] };
const MOUSE = { 0: 'fire', 2: 'aim' };

export function createInput(target = null) {
  const live = new Set(); // actions held right now (async, from DOM events)
  let now = new Set(), prev = new Set();
  let mdx = 0, mdy = 0, wheel = 0;
  const look = { dx: 0, dy: 0, wheel: 0 };
  let locked = false;

  const set = (action, down) => {
    for (const a of [action, ...(ALIAS[action] || [])]) down ? live.add(a) : live.delete(a);
  };

  if (target && typeof window !== 'undefined') {
    window.addEventListener('keydown', (e) => {
      const a = KEYS[e.code];
      if (!a) return;
      if (e.code !== 'Escape') e.preventDefault();
      if (!e.repeat) set(a, true);
    });
    window.addEventListener('keyup', (e) => { const a = KEYS[e.code]; if (a) set(a, false); });
    window.addEventListener('blur', () => live.clear());
    target.addEventListener('mousedown', (e) => { const a = MOUSE[e.button]; if (a) set(a, true); });
    window.addEventListener('mouseup', (e) => { const a = MOUSE[e.button]; if (a) set(a, false); });
    target.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => { if (locked) { mdx += e.movementX; mdy += e.movementY; } });
    target.addEventListener('wheel', (e) => { wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === target; });
  }

  return {
    look,
    get locked() { return locked; },
    requestLock() { target?.requestPointerLock?.(); },
    releaseLock() { if (typeof document !== 'undefined') document.exitPointerLock?.(); },
    // Called by the loop exactly once per simulation step.
    sample() {
      prev = now;
      now = new Set(live);
      look.dx = mdx; look.dy = mdy; look.wheel = wheel;
      mdx = mdy = wheel = 0;
    },
    down: (a) => now.has(a),
    pressed: (a) => now.has(a) && !prev.has(a),
    released: (a) => !now.has(a) && prev.has(a),
    axis(name) {
      const d = (a) => (now.has(a) ? 1 : 0);
      if (name === 'moveX' || name === 'steer') return d('right') - d('left');
      if (name === 'moveY' || name === 'throttle') return d('forward') - d('back');
      return 0;
    },
    inject: (action, isDown) => set(action, isDown),
    injectLook: (dx, dy) => { mdx += dx; mdy += dy; },
    clear: () => live.clear(),
    held: () => [...now],
  };
}
