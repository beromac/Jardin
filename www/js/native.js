/* Accès aux plugins Capacitor sans bundler (l’app est du JavaScript simple). */
const Native = (() => {
  const cache = {};
  const cap = () => (typeof window !== 'undefined' && window.Capacitor) || null;
  const isNative = () => { const c = cap(); return !!(c && typeof c.isNativePlatform === 'function' && c.isNativePlatform()); };
  function plugin(name) {
    if (name in cache) return cache[name];
    const c = cap();
    let p = null;
    if (c && isNative()) {
      if (c.Plugins && c.Plugins[name]) p = c.Plugins[name];
      else if (typeof c.registerPlugin === 'function') {
        try { p = c.registerPlugin(name); } catch (e) { p = null; }
      }
    }
    cache[name] = p;
    return p;
  }
  return { cap, isNative, plugin };
})();
