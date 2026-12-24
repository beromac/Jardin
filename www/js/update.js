/* Mise à jour de l'application (APK) : au lancement (au plus toutes les 6 h) l'app compare son numéro de version
   (www/version.json, écrit par GitHub Actions) à la dernière version publiée sur GitHub (release « apk-latest »).
   Si une version plus récente existe, un bandeau propose de la télécharger. Android demande ensuite une confirmation
   d'installation : une installation totalement silencieuse n'est pas permise hors Google Play. */
const Update = (() => {
  const REPO = 'beromac/Jardin', TAG = 'apk-latest', KEY = 'potager.upd', EVERY = 6 * 3600 * 1000;

  /** Extrait { build, url, page } d'une release GitHub, ou null. */
  function parse(rel) {
    if (!rel) return null;
    const m = /build\s*(\d+)/i.exec((rel.name || '') + ' ' + (rel.body || ''));
    const a = (rel.assets || []).find(x => /\.apk$/i.test(x.name || ''));
    return m && a ? { build: Number(m[1]), url: a.browser_download_url, page: rel.html_url } : null;
  }
  const isNewer = (latest, cur) => !!(latest && cur && latest.build > cur);

  async function current() {
    try { const r = await fetch('version.json', { cache: 'no-store' }); if (!r.ok) return null; const j = await r.json(); return Number(j.build) || null; }
    catch (e) { return null; }
  }
  async function latest() {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${TAG}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return parse(await r.json());
  }
  /** Retourne { cur, latest, newer } ou null (pas de version connue). force = ignorer la limite des 6 h. */
  async function check(force) {
    const cur = await current(); if (!cur) return null;
    try {
      const last = Number(localStorage.getItem(KEY) || 0);
      if (!force && Date.now() - last < EVERY) return { cur, latest: null, newer: false, skipped: true };
      localStorage.setItem(KEY, String(Date.now()));
    } catch (e) { /* stockage indisponible */ }
    const l = await latest();
    return { cur, latest: l, newer: isNewer(l, cur) };
  }
  const banner = r => `<div class="update-banner">⬆️ <strong>Nouvelle version disponible</strong> (n° ${esc(r.latest.build)}, vous avez la n° ${esc(r.cur)}).
    <a class="btn primary" href="${esc(r.latest.url)}" target="_blank" rel="noopener">Télécharger</a>
    <span class="small muted">Android vous demandera de confirmer l’installation ; vos données sont conservées.</span></div>`;

  async function run(force, quiet) {
    const box = document.getElementById('update-banner'); if (!box) return;
    if (!Native.isNative()) {
      if (!quiet) { const t = document.getElementById('toast'); if (t) { t.textContent = 'Version web : elle se met à jour toute seule à chaque ouverture (connexion internet).'; t.hidden = false; setTimeout(() => { t.hidden = true; }, 4000); } }
      return null;
    }
    try {
      const r = await check(force);
      if (r && r.newer) { box.innerHTML = banner(r); box.hidden = false; return r; }
      if (!quiet) {
        const t = document.getElementById('toast');
        if (t) { t.textContent = !r ? 'Mise à jour automatique indisponible dans cette version (application web).' : 'Vous avez la dernière version (n° ' + r.cur + ').'; t.hidden = false; setTimeout(() => { t.hidden = true; }, 3500); }
      }
      return r;
    } catch (e) {
      if (!quiet) { const t = document.getElementById('toast'); if (t) { t.textContent = 'Vérification impossible (pas de connexion ?).'; t.hidden = false; setTimeout(() => { t.hidden = true; }, 3500); } }
      return null;
    }
  }
  return { parse, isNewer, check, run, REPO };
})();

/* Carte « Mise à jour » ajoutée aux réglages */
(() => {
  const old = Views.settings;
  Views.settings = function () {
    const html = old.call(this);
    const card = `<h2>Mise à jour</h2><p class="small muted">L’application vérifie automatiquement au lancement si une nouvelle version existe. Vous pouvez aussi la chercher maintenant.</p>
      <div class="btn-row"><button class="btn" data-act="update-check">🔄 Vérifier les mises à jour</button></div>`;
    return html.replace('<h2>À propos</h2>', card + '<h2>À propos</h2>');
  };
})();
