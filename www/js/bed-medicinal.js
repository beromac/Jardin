/* Type de culture « Jardin médicinal » pour une planche : une planche préremplie de plantes médicinales faciles,
   réparties le long de la planche avec dates de semis ou de plantation. */
(() => {
  const mkDate = c => {
    const now = new Date(), cm = now.getMonth() + 1, ms = (c.pl && c.pl.length ? c.pl : (c.sa && c.sa.length ? c.sa : (c.st && c.st.length ? c.st : [4])));
    let best = ms.map(m => ({ m, d: (m - cm + 12) % 12 })).sort((a, b) => a.d - b.d)[0], y = now.getFullYear() + (best.m < cm ? 1 : 0);
    return `${y}-${String(best.m).padStart(2, '0')}-15`;
  };
  Logic.medicinalBed = function (nom, W, L, n) {
    const ids = MED_PRIO.filter(id => id !== 'aromatiques-vivaces' && Logic.byId(id)).slice(0, n || 6);
    return { id: Store.uid(), nom: nom || 'Planche médicinale', type: 'planche', largeur: W || 1.2, longueur: L || 4, medicinal: true,
      note: 'Planche de plantes médicinales faciles : tisanes, soins et auxiliaires. Vivaces au fond, annuelles devant ; touchez une plante pour sa fiche (récolte, conservation, précautions).',
      cultures: ids.map(id => { const c = Logic.byId(id); return { id: Store.uid(), cropId: id, mode: (c.pl && c.pl.length) ? 'plantation' : 'semis', date: mkDate(c) }; }) };
  };
  const oldForm = Views.bedForm;
  Views.bedForm = function (gid) {
    const h = oldForm.call(this, gid);
    return h.replace('<option value="autre"', '<option value="medicinal" data-w="1.2" data-l="4">🩺 Jardin médicinal (planche de plantes médicinales)</option><option value="autre"');
  };
})();
