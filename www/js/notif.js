/* Alertes quotidiennes (notifications locales Capacitor).
   Les notifications des 60 prochains jours sont programmées à chaque ouverture de l’application. */
const Notif = (() => {
  const plugin = () => Native.plugin('LocalNotifications');
  const isNative = () => Native.isNative();

  function conseilSaison(date) {
    const mois = MONTHS[date.getMonth()];
    const all = mois.potager.concat(mois.verger);
    const idx = (date.getDate() + date.getMonth()) % all.length;
    return all[idx];
  }

  function messageForDay(day, state) {
    const inf = Moon.info(day);
    const taches = Logic.tachesJardin(state, day, day, false);
    const lune = `${inf.emoji} ${inf.phase}, lune ${inf.montante ? 'montante' : 'descendante'} · ${inf.typeLabel}${inf.noeud ? ' · nœud lunaire (éviter semis/plantation)' : ''}`;
    const lines = [];
    if (taches.length) {
      taches.slice(0, 4).forEach(t => lines.push('• ' + t.title.replace(/^[^\s]+\s/, '') + ' : ' + t.detail));
      if (taches.length > 4) lines.push(`… et ${taches.length - 4} autre(s) tâche(s)`);
    } else {
      lines.push('• ' + conseilSaison(day));
    }
    if (state.settings.alerteLune) lines.push(lune);
    const n = taches.length;
    return { title: n ? `🌱 Potager : ${n} chose${n > 1 ? 's' : ''} à faire` : '🌱 Potager : conseil du jour', body: lines.join('\n') };
  }

  async function ensurePermission(p) {
    let perm = await p.checkPermissions();
    if (perm.display !== 'granted') perm = await p.requestPermissions();
    return perm.display === 'granted';
  }

  async function reschedule() {
    const p = plugin();
    if (!p) return { ok: false, reason: 'web' };
    const state = Store.get();
    const s = state.settings;
    try {
      const pending = await p.getPending();
      if (pending.notifications && pending.notifications.length) {
        await p.cancel({ notifications: pending.notifications.map(n => ({ id: n.id })) });
      }
      if (!s.notifications) return { ok: true, count: 0 };
      if (!(await ensurePermission(p))) return { ok: false, reason: 'permission' };
      try { await p.createChannel({ id: 'potager', name: 'Alertes du potager', description: 'Actions quotidiennes au jardin', importance: 3, visibility: 1 }); } catch (e) { /* canal déjà créé */ }
      const now = new Date();
      const list = [];
      for (let i = 0; i < 60; i++) {
        const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12, 0, 0);
        const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), s.heure, s.minute, 0);
        if (at <= now) continue;
        const msg = messageForDay(day, state);
        list.push({
          id: Number(Logic.ymd(day).replace(/-/g, '')),
          title: msg.title, body: msg.body.split('\n')[0], largeBody: msg.body, summaryText: 'Mon Potager Familial',
          schedule: { at, allowWhileIdle: true }, channelId: 'potager'
        });
      }
      if (list.length) await p.schedule({ notifications: list });
      return { ok: true, count: list.length };
    } catch (e) {
      return { ok: false, reason: String(e && e.message || e) };
    }
  }

  async function test() {
    const p = plugin();
    if (!p) return { ok: false, reason: 'web' };
    try {
      if (!(await ensurePermission(p))) return { ok: false, reason: 'permission' };
      try { await p.createChannel({ id: 'potager', name: 'Alertes du potager', description: 'Actions quotidiennes au jardin', importance: 3, visibility: 1 }); } catch (e) { /* ignoré */ }
      const msg = messageForDay(new Date(), Store.get());
      await p.schedule({ notifications: [{ id: 99, title: msg.title, body: msg.body.split('\n')[0], largeBody: msg.body, schedule: { at: new Date(Date.now() + 8000), allowWhileIdle: true }, channelId: 'potager' }] });
      return { ok: true };
    } catch (e) { return { ok: false, reason: String(e && e.message || e) }; }
  }

  return { reschedule, test, isNative, messageForDay };
})();
