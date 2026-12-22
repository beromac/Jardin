/* Impression : aperçu plein écran puis impression système (Android : PrintManager via PrintPlugin,
   navigateur : window.print). L’aperçu reste affiché tant que l’utilisateur ne le ferme pas. */
const Print = (() => {
  function open(html, title) {
    const root = document.getElementById('print-root');
    root.innerHTML = `
      <div class="print-toolbar no-print">
        <button class="btn" data-act="print-close">← Retour</button>
        <span class="print-title">${title ? title.replace(/</g, '&lt;') : 'Aperçu'}</span>
        <button class="btn primary" data-act="print-go" data-title="${(title || 'Fiche potager').replace(/"/g, '&quot;')}">🖨️ Imprimer / PDF</button>
      </div>
      <div class="print-pages">${html}</div>`;
    document.body.classList.add('has-print');
    root.scrollTop = 0;
  }
  function close() {
    document.body.classList.remove('has-print');
    document.getElementById('print-root').innerHTML = '';
  }
  async function go(title) {
    const P = Native.plugin('PrintPlugin');
    try {
      if (P && P.print) await P.print({ name: title || 'Fiche potager' });
      else window.print();
    } catch (e) {
      alert('Impossible de lancer l’impression : ' + (e && e.message || e));
    }
  }
  return { open, close, go };
})();
