/* Stockage local (localStorage) : réglages, jardins virtuels, tâches faites. */
const Store = (() => {
  const KEY = 'potager.v1';
  const DEFAULT = {
    settings: { foyer: 5, heure: 8, minute: 0, notifications: true, alerteArrosage: true, alerteLune: true },
    jardins: [],
    faits: {}
  };
  let state = null;

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      state = raw ? JSON.parse(raw) : null;
      /* copie de secours : état au dernier démarrage (protège d'une mauvaise manipulation ou d'un import par erreur) */
      if (state && Array.isArray(state.jardins) && state.jardins.length) localStorage.setItem(KEY + '.bak', raw);
    } catch (e) { state = null; }
    if (!state || typeof state !== 'object') state = JSON.parse(JSON.stringify(DEFAULT));
    state.settings = Object.assign({}, DEFAULT.settings, state.settings || {});
    if (!Array.isArray(state.jardins)) state.jardins = [];
    if (!state.faits || typeof state.faits !== 'object') state.faits = {};
    if (!Array.isArray(state.custom)) state.custom = [];
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* stockage plein ou indisponible */ }
  }
  const get = () => state || load();
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function exportJSON() { return JSON.stringify(get(), null, 2); }
  function importJSON(text) {
    const obj = JSON.parse(text);
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.jardins)) throw new Error('Format de sauvegarde invalide');
    try { if (state && Array.isArray(state.jardins) && state.jardins.length) localStorage.setItem(KEY + '.bak', JSON.stringify(state)); } catch (e) { /* copie de secours facultative */ }
    state = Object.assign(JSON.parse(JSON.stringify(DEFAULT)), obj);
    state.settings = Object.assign({}, DEFAULT.settings, obj.settings || {});
    save();
  }

  const hasBackup = () => { try { const b = JSON.parse(localStorage.getItem(KEY + '.bak') || 'null'); return !!(b && Array.isArray(b.jardins) && b.jardins.length); } catch (e) { return false; } };
  function restoreBackup() { const raw = localStorage.getItem(KEY + '.bak'); if (!raw) throw new Error('Aucune copie de secours'); importJSON(raw); }
  return { get, save, load, uid, exportJSON, importJSON, hasBackup, restoreBackup };
})();
