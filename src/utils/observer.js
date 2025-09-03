let io = null;

export function setObserve(el, {
  onEnter = null,
  onLeave = null,
  options = { root: null, rootMargin: '-20% 0px -10%', threshold: 0 },
} = {}) {
  if (!io) {
    io = new IntersectionObserver((entries, ob) => {
      entries.forEach(entry => {
        const t = entry.target;
        const now = entry.isIntersecting;
        const prev = t._visible ?? false;

        if(!prev && now) {
          t._visible = true;
          if (typeof t._onEnter === 'function') t._onEnter();
          console.log('options is ' + options.rootMargin)
          return;
        }

        if (prev && !now) {
          t._visible = false;
          if (typeof t._onLeave === 'function') t._onLeave();
          return;
        }

        if (t._visible === undefined) t._visible = now;
      });
    }, options);
  }
  el._onEnter = onEnter;
  el._onLeave = onLeave;
  el._io = io;
  io.observe(el);
}

export function unSetObserve(el) {
  if (io) io.unobserve(el);
}
