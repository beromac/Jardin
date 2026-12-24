/* Version web (Mac, PC, iPhone, iPad) : application installable (PWA), fonctionnement hors ligne, alerte du jour à l'ouverture. */
const Web = (() => {
  const isWeb = () => !Native.isNative();
  const supported = () => typeof Notification !== 'undefined';

  async function show(title, body) {
    try {
      const reg = ('serviceWorker' in navigator) ? await navigator.serviceWorker.getRegistration() : null;
      if (reg && reg.showNotification) { await reg.showNotification(title, { body, icon: 'icons/icon-192.png', tag: 'potager-jour' }); return true; }
      new Notification(title, { body, icon: 'icons/icon-192.png' }); return true;
    } catch (e) { return false; }
  }
  /** Alerte de test (demande l'autorisation si besoin) */
  async function test() {
    if (!supported()) return { ok: false, reason: 'non pris en charge par ce navigateur' };
    let p = Notification.permission;
    if (p === 'default') { try { p = await Notification.requestPermission(); } catch (e) { p = 'denied'; } }
    if (p !== 'granted') return { ok: false, reason: 'permission' };
    const m = Notif.messageForDay(new Date(), Store.get());
    return { ok: await show(m.title, m.body.split('\n').slice(0, 3).join('\n')) };
  }
  /** Une alerte par jour, quand l'application est ouverte (les navigateurs ne permettent pas de programmer des alertes hors ligne) */
  async function daily() {
    if (!isWeb() || !supported() || Notification.permission !== 'granted') return;
    const key = 'potager.webnotif', today = new Date().toISOString().slice(0, 10);
    try { if (localStorage.getItem(key) === today) return; localStorage.setItem(key, today); } catch (e) { return; }
    const m = Notif.messageForDay(new Date(), Store.get());
    await show(m.title, m.body.split('\n').slice(0, 3).join('\n'));
  }
  function register() {
    if (!isWeb() || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne non disponible */ }); });
  }
  return { test, daily, register, isWeb };
})();
