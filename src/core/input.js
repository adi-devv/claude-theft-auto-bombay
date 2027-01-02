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
// How far the view turns for a movement of the hand: `mouse` is the player's setting, `view` is set by the camera
// (third person turns slower than one's own eyes). Movement put in by injectLook is not scaled.
const speed = { mouse: 1, view: 0.5 };

export function createInput(target = null) {
  const live = new Set(); // actions held right now (async, from DOM events)
  const taps = new Set(); // pressed since the last sample: a tap shorter than a slow frame still counts once
  let now = new Set(), prev = new Set();
  let mdx = 0, mdy = 0, wheel = 0;
  const look = { dx: 0, dy: 0, wheel: 0 };
  let locked = false, skip = 0, usual = 0;
  // Play wants the mouse. After Escape the browser refuses it for about a second, and then until a click or a
  // key: ask again on a timer and on both, and meanwhile steer with the free pointer over the picture.
  let want = false, spared = false, timer = 0;
  const ask = () => { if (!want || locked || !target) return; try { target.requestPointerLock?.()?.catch?.(() => {}); } catch { /* not now */ } };
  const again = (n) => { clearTimeout(timer); if (want && !locked && n < 6) timer = setTimeout(() => { ask(); again(n + 1); }, n ? 500 : 250); };
  const pending = { get dx() { return mdx; }, get dy() { return mdy; } }; // moved since the last sample: the camera shows it at once

  const set = (action, down) => {
    for (const a of [action, ...(ALIAS[action] || [])]) down ? live.add(a) : live.delete(a);
  };

  const press = (a) => { set(a, true); taps.add(a); for (const b of ALIAS[a] || []) taps.add(b); };
  const drop = () => { live.clear(); taps.clear(); };

  if (target && typeof window !== 'undefined') {
    window.addEventListener('keydown', (e) => {
      const a = KEYS[e.code];
      if (!a) return;
      if (e.code !== 'Escape') e.preventDefault();
      if (!e.repeat) press(a);
      if (want && !locked && !e.repeat && e.code !== 'Escape') ask();
    });
    window.addEventListener('keyup', (e) => { const a = KEYS[e.code]; if (a) set(a, false); });
    window.addEventListener('blur', drop);
    target.addEventListener('mousedown', (e) => {
      if (want && !locked) { ask(); if (!spared) { spared = true; return; } } // the click that takes the mouse back is not a blow
      const a = MOUSE[e.button]; if (a) press(a);
    });
    window.addEventListener('mouseup', (e) => { const a = MOUSE[e.button]; if (a) set(a, false); });
    target.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (!locked && !(want && e.target === target)) return;
      // The browser reports the jump to where it holds the pointer as movement, on taking the mouse and, on Windows, now and then after.
      const m = Math.hypot(e.movementX, e.movementY); if (skip > 0) { skip--; if (m > 40) return; } if (m > 220 && m > usual * 8 + 80) { usual += 20; return; } usual += (m - usual) * 0.3;
      const k = speed.mouse * speed.view; mdx += e.movementX * k; mdy += e.movementY * k;
    });
    target.addEventListener('wheel', (e) => { wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === target; skip = 2; usual = 0; mdx = mdy = 0; if (locked) clearTimeout(timer); });
    document.addEventListener('pointerlockerror', () => {}); // refused: asked again above
  }

  return {
    look, pending, speed,
    get locked() { return locked; }, get wanted() { return want; },
    requestLock() { want = true; spared = false; ask(); again(0); },
    releaseLock() { want = false; clearTimeout(timer); if (typeof document !== 'undefined') document.exitPointerLock?.(); },
    // Called by the loop exactly once per simulation step.
    sample() {
      prev = now;
      now = new Set(live); for (const a of taps) now.add(a); taps.clear();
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
    clear: drop,
    held: () => [...now],
  };
}
