// Synchronous event bus. Event names and payloads are listed in ARCHITECTURE.md section 5.
export function createEvents() {
  const map = new Map();
  const log = [];
  return {
    on(type, fn) {
      let set = map.get(type);
      if (!set) map.set(type, (set = new Set()));
      set.add(fn);
      return () => set.delete(fn);
    },
    once(type, fn) {
      const off = this.on(type, (p) => { off(); fn(p); });
      return off;
    },
    emit(type, payload = {}) {
      log.push(type);
      if (log.length > 200) log.shift();
      const set = map.get(type);
      if (!set) return;
      for (const fn of [...set]) {
        try { fn(payload); } catch (err) { console.error(`[events] listener for "${type}" threw`, err); }
      }
    },
    recent: () => log.slice(-40),
  };
}
