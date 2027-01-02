/* Contrôleur : état de l’interface, navigation et actions. */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const now0 = new Date();
  const UI = {
    tab: 'today', calTab: 'annee', calFilter: 'legume', year: now0.getFullYear(), month: now0.getMonth() + 1,
    plantFilter: 'tout', q: '', careTab: 'fertiliser', grSub: 'germ', csSub: 'regles', pq: '', gardenId: null, moonAction: 'semis-feuille',
    permaTab: 'conception', relA: 'tomate', relB: 'pomme-de-terre'
  };

  /* ---------- rendu ---------- */
  function render(keepScroll) {
    const v = $('#view');
    const top = keepScroll ? v.scrollTop : 0;
    let html = '';
    try {
      if (UI.tab === 'today') html = Views.today();
      else if (UI.tab === 'calendar') html = Views.calendar(UI);
      else if (UI.tab === 'plants') html = Views.plants(UI);
      else if (UI.tab === 'garden') html = Views.garden(UI);
      else if (UI.tab === 'perma') html = Views.perma(UI);
      else html = Views.care(UI);
    } catch (e) {
      html = `<div class="card"><strong>Erreur d’affichage</strong><p class="small">${esc(e && e.message || e)}</p></div>`;
      if (window.console) console.error(e);
    }
    v.innerHTML = html;
    v.scrollTop = top;
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('active', b.dataset.v === UI.tab));
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3500);
  }

  /* ---------- couches (feuille, aperçu d’impression) + bouton retour Android ---------- */
  let layer = null;
  function hideSheetUI() { $('#sheet').hidden = true; }
  function openSheet(html) {
    if (!layer) history.pushState({ layer: 1 }, '');
    layer = 'sheet';
    $('#sheet-body').innerHTML = html;
    $('#sheet').hidden = false;
    $('.sheet-panel').scrollTop = 0;
  }
  function closeSheet() {
    hideSheetUI();
    if (layer === 'sheet') { layer = null; history.back(); }
  }
  function openPrint(html, title) {
    hideSheetUI();
    if (!layer) history.pushState({ layer: 1 }, '');
    layer = 'print';
    Print.open(html, title);
  }
  function closePrint() {
    Print.close();
    if (layer === 'print') { layer = null; history.back(); }
  }
  window.addEventListener('popstate', () => {
    if (layer === 'sheet') { hideSheetUI(); layer = null; }
    else if (layer === 'print') { Print.close(); layer = null; }
  });

  /* ---------- alertes ---------- */
  let notifTimer = null;
  function rescheduleSoon() {
    if (!Notif.isNative()) return;
    clearTimeout(notifTimer);
    notifTimer = setTimeout(async () => {
      const r = await Notif.reschedule();
      if (!r.ok && r.reason === 'permission') toast('Autorisez les notifications pour recevoir les alertes du jardin.');
    }, 1500);
  }

  /* ---------- actions ---------- */
  const H = {
    tab(el) { UI.tab = el.dataset.v; closeSheet(); render(); $('#view').scrollTop = 0; },
    settings() { openSheet(Views.settings()); },
    'sheet-close': closeSheet,
    'bed-goto'(el) {
      const id = el.dataset.bid, g = Store.get().jardins.find(x => x.id === UI.gardenId) || Store.get().jardins[0];
      const go = () => {
        const t = document.getElementById('bed-' + id), v = $('#view'); if (!t) return false;
        const y = t.getBoundingClientRect().top - v.getBoundingClientRect().top + v.scrollTop - 8; v.scrollTo ? v.scrollTo({ top: y, behavior: 'smooth' }) : (v.scrollTop = y);
        t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash'); return true;
      };
      if (go()) return;
      const m = g && (g.modules || []).find(x => x.id === id); if (!m) return;      /* structure d'un autre onglet : on l'ouvre */
      UI.gardenSub = VERGER_IDS.includes(m.mod) ? 'verger' : SERRE_IDS.includes(m.mod) ? 'serres' : 'potager'; render(true); setTimeout(go, 60);
    },
    'cal-tab'(el) { UI.calTab = el.dataset.v; render(true); },
    'cal-filter'(el) { UI.calFilter = el.dataset.v; render(true); },
    'year-prev'() { UI.year--; render(true); },
    'year-next'() { UI.year++; render(true); },
    'month-prev'() { UI.month--; if (UI.month < 1) { UI.month = 12; UI.year--; } render(true); },
    'month-next'() { UI.month++; if (UI.month > 12) { UI.month = 1; UI.year++; } render(true); },
    'goto-month'(el) { UI.tab = 'calendar'; UI.calTab = 'mois'; UI.month = Number(el.dataset.m); closeSheet(); render(); $('#view').scrollTop = 0; },
    fiche(el) { openSheet(Views.fiche(el.dataset.id, UI)); },
    pest(el) { openSheet(Views.pest(el.dataset.id)); },
    day(el) { openSheet(Views.daySheet(el.dataset.d)); },
    'plants-filter'(el) { UI.plantFilter = el.dataset.v; render(true); },
    'sub-tab'(el) { UI[el.dataset.k] = el.dataset.v; render(true); },
    'print-guide'(el) { openPrint(Views.printGuide(el.dataset.g, el.dataset.k), 'Fiche : ' + (el.dataset.g === 'graines' ? 'graines et plants' : 'conservation')); },
    'care-tab'(el) { UI.careTab = el.dataset.v; render(true); },
    'care-go'(el) { UI.tab = 'care'; UI.careTab = el.dataset.v; closeSheet(); render(); $('#view').scrollTop = 0; },

    'garden-new'() { openSheet(Views.gardenForm()); const f = $('form[data-form="garden"]'); if (f) Views.gardenFormSync(f); },
    'draw-undo'(el) { Shape.Draw.undo(el.closest('form')); Views.gardenFormSync(el.closest('form')); },
    'draw-clear'(el) { Shape.Draw.clear(el.closest('form')); Views.gardenFormSync(el.closest('form')); },
    'garden-select'(el) { UI.gardenId = el.dataset.id; render(true); },
    'garden-del'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Supprimer ce jardin et toutes ses planches ?', 'Supprimer');
      const st = Store.get(); st.jardins = st.jardins.filter(g => g.id !== el.dataset.id); Store.save(); UI.gardenId = null; render(true); rescheduleSoon();
    },
    'bed-new'(el) { openSheet(Views.bedForm(el.dataset.gid)); },
    'bed-del'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Supprimer cette planche et ses cultures ?', 'Supprimer');
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return;
      g.planches = g.planches.filter(b => b.id !== el.dataset.bid); Store.save(); render(true); rescheduleSoon();
    },
    'garden-check'(el) { const f = el.closest('form'); if (f) { f.elements.check.value = '1'; f.requestSubmit(); } },
    'fiche-cl'(el) { UI.fcl = el.dataset.v; render(true); },
    'garden-sub'(el) { UI.gardenSub = el.dataset.v; render(true); },
    'verger-new'(el) { openSheet(Views.vergerForm(el.dataset.gid)); },
    'verger-struct'(el) { openSheet(Views.moduleChooserOnly(el.dataset.gid, 'verger')); },
    'hedge-new'(el) { openSheet(Views.hedgeForm(el.dataset.gid)); },
    'serre-new'(el) { openSheet(Views.moduleChooserOnly(el.dataset.gid, 'serre')); },
    'mod-new'(el) { openSheet(Views.moduleChooser(el.dataset.gid)); },
    'mod-add'(el) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return;
      (g.modules = g.modules || []).push(...Hydro.make([el.dataset.mod], []));
      Store.save(); closeSheet(); render(true); toast('Module ajouté et placé dans le terrain.');
    },
    'mod-edit'(el) { openSheet(Views.moduleForm(el.dataset.gid, el.dataset.mid)); },
    'mod-del'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Supprimer ce module ?', 'Supprimer');
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return;
      g.modules = (g.modules || []).filter(m => m.id !== el.dataset.mid); Store.save(); render(true);
    },
    'eau-guide'() { openSheet('<div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div><h1>💧 Aquaculture et hydroculture</h1>' + Views.eauGuide()); },
    'plant-new'(el) {
      const st = Store.get();
      const gid = el.dataset.gid || UI.gardenId || (st.jardins[0] && st.jardins[0].id);
      openSheet(Views.plantingForm({ gid, bid: el.dataset.bid, crop: el.dataset.crop }));
    },
    'plant-del'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Supprimer cette culture ?', 'Supprimer');
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return;
      const b = g.planches.find(x => x.id === el.dataset.bid); if (!b) return;
      b.cultures = b.cultures.filter(p => p.id !== el.dataset.pid); Store.save(); render(true); rescheduleSoon();
    },
    'garden-year'(el) { UI.gardenYear = Number(el.dataset.v); render(true); },
    'confirm-yes'() {
      const q = pending; pending = null; closeSheet();
      if (q && H[q.act]) H[q.act]({ dataset: Object.assign({}, q.data, { confirmed: '1' }) });
    },
    'plan-type'() { openSheet(Views.planTypeForm()); },
    'garden-med'() { openSheet(Views.gardenForm({ medical: true })); const f = $('form[data-form="garden"]'); if (f) Views.gardenFormSync(f); },
    compose() { openSheet(Views.composeForm()); const f = $('form[data-form="garden"]'); if (f) Views.gardenFormSync(f); },
    async 'web-fiche'(el) {
      const form = el.closest('form'), st = form.querySelector('#web-status'), nom = String(form.elements.nom.value || '').trim(), fruit = form.dataset.form === 'customfruit';
      if (!nom) { st.textContent = 'Tapez d’abord le nom de la plante.'; return; }
      st.textContent = 'Recherche en cours…';
      try {
        const info = await WebFiche.lookup(nom, fruit ? 'fruit' : 'plante');
        if (!info) { st.textContent = 'Rien trouvé pour « ' + nom + ' ». Essayez le nom courant ou remplissez à la main.'; return; }
        WebFiche.apply(form, info, fruit);
        st.innerHTML = '✅ Fiche pré-remplie depuis Wikipédia (« ' + esc(info.nomWeb) + ' »). <b>Vérifiez les mois et les écarts</b> avant d’enregistrer.' + (!info.sa.length && !info.st.length && !info.pl.length && !info.re.length ? ' Aucun mois trouvé dans l’article : à remplir à la main.' : '');
      } catch (e) { st.textContent = 'Pas de connexion internet (ou site injoignable) : remplissez la fiche à la main.'; }
    },
    'graine-toggle'(el) { const st = Store.get(); st.settings.graines = st.settings.graines || {}; if (el.checked) st.settings.graines[el.dataset.id] = true; else delete st.settings.graines[el.dataset.id]; Store.save(); const p = $('.sheet-panel'), top = p.scrollTop, g = Planning.gid; if (g) { $('#sheet-body').innerHTML = Views.planningSheet(g); p.scrollTop = top; } },
    'outil-toggle'(el) { const st = Store.get(); st.settings.outils = st.settings.outils || {}; if (el.checked) st.settings.outils[el.dataset.id] = true; else delete st.settings.outils[el.dataset.id]; Store.save(); render(true); },
    'custom-new'() { openSheet(Views.customForm()); },
    'custom-new-fruit'() { openSheet(Views.customFruitForm()); },
    'custom-edit'(el) { openSheet(Views.customForm(el.dataset.id)); },
    'custom-del'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Supprimer cette plante et ses cultures dans vos jardins ?', 'Supprimer');
      Custom.remove(el.dataset.id); closeSheet(); render(true); rescheduleSoon(); toast('Plante supprimée.');
    },
    'update-check'() { toast('Recherche de mise à jour…'); Update.run(true, false); },
    'foyer-moins'() { const i = $('#plantype-n'); i.value = Math.max(1, (parseInt(i.value, 10) || 1) - 1); $('#plantype-info').innerHTML = Views.planTypeInfo(i.value); },
    'foyer-plus'() { const i = $('#plantype-n'); i.value = Math.min(20, (parseInt(i.value, 10) || 1) + 1); $('#plantype-info').innerHTML = Views.planTypeInfo(i.value); },
    'garden-edit'(el) { openSheet(Views.gardenEditForm(el.dataset.gid)); },
    'bed-edit'(el) { openSheet(Views.bedEditForm(el.dataset.gid, el.dataset.bid)); },
    'culture-edit'(el) { openSheet(Views.cultureForm(el.dataset.gid, el.dataset.bid, el.dataset.pid)); },
    'voisin-add'(el) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid), c = Logic.byId(el.dataset.id); if (!b || !c) return;
      const date = Views.defaultDate();
      b.cultures.push({ id: Store.uid(), cropId: c.id, mode: (c.sa || []).length ? 'semis' : 'plantation', date, qte: '', note: 'Plante voisine recommandée' });
      Store.save(); render(true); rescheduleSoon(); toast(c.nom.split(' (')[0] + ' ajouté(e) à la planche.');
    },
    'arrosage'(el) { openSheet(Views.arrosageSheet(el.dataset.gid, el.dataset.bid)); },
    'arrosage-set'(el) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return;
      if (el.dataset.v === 'auto') delete b.arrosage; else b.arrosage = el.dataset.v;
      Store.save(); render(true); $('#sheet-body').innerHTML = Views.arrosageSheet(g.id, b.id);
    },
    'print-bed'(el) { openPrint(Views.printBed(el.dataset.gid, el.dataset.bid), 'Planche'); },
    'germ-guide'() { UI.tab = 'care'; UI.careTab = 'graines'; UI.grSub = 'germ'; closeSheet(); render(); $('#view').scrollTop = 0; },
    'nb-moins'(el) { const r = Views.nbChange(el, -1); Store.save(); render(true); if (r) toast(`Planche allongée à ${r} m.`); },
    'nb-plus'(el) { const r = Views.nbChange(el, 1); Store.save(); render(true); if (r) toast(`Planche allongée à ${r} m pour tous les plants souhaités.`); },
    'ev-add'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return; if (EV.add(b, Number(el.dataset.i), Layout.getYear())) { Store.save(); render(true); toast('Engrais vert ajouté à la planche, au plan et au planning.'); } },
    'pail-add'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return; if (PAIL.add(b, el.dataset.id, Layout.getYear())) { Store.save(); render(true); toast('Paillage ajouté : il est dessiné sur la planche et dans le planning.'); } },
    'pail-del'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return; PAIL.del(b, Layout.getYear()); Store.save(); render(true); },
    'ev-del'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return; const yr = Layout.getYear(); b.engrais = (b.engrais || []).filter(x => Number(String(x.date).slice(0, 4)) !== yr); Store.save(); render(true); },
    'ev-auto'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return; const yr = Layout.getYear(); let n = 0; g.planches.forEach(b => { if (EV.videAn(b, yr) && !EV.enYear(b, yr) && EV.auto(b, yr)) n++; }); Store.save(); render(true); toast(n ? `${n} engrais vert${n > 1 ? 's' : ''} proposé${n > 1 ? 's' : ''} et placé${n > 1 ? 's' : ''} sur les planches vides.` : 'Aucune planche à semer pour le moment.'); },
    'planning'(el) { Planning.tab = 'taches'; openSheet(Views.planningSheet(el.dataset.gid)); },
    'rotation-year'(el) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return; const y = Number(el.dataset.year);
      const r = RotAuto.prevoir(g, y); Store.save(); UI.gardenYear = y; render(true); rescheduleSoon();
      toast(r.n ? `${y} généré : ${r.n} culture${r.n > 1 ? 's' : ''} dans ${r.beds} planche${r.beds > 1 ? 's' : ''} ou carré${r.beds > 1 ? 's' : ''}${r.subst ? ' (' + r.subst + ' remplacée' + (r.subst > 1 ? 's' : '') + ' pour respecter la rotation)' : ''}.${r.restes.length ? ' À vérifier : ' + r.restes.slice(0, 3).join(', ') + '.' : ''}` : 'Rien à générer pour cette année.');
    },
    'fin-ev-add'(el) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && g.planches.find(x => x.id === el.dataset.bid); if (!b) return; const y = Number(el.dataset.year), pl = FinCulture.plan(b, y);
      if (!pl || pl.choix.type !== 'engrais') return; const e = pl.choix.e;
      b.engrais = (b.engrais || []).filter(x => Number(String(x.date).slice(0, 4)) !== y); b.engrais.push({ id: e.id, nom: e.nom, emoji: e.emoji, date: pl.choix.date });
      Store.save(); render(true); rescheduleSoon(); toast('Engrais vert ajouté à la planche.');
    },
    'print-materiel'(el) { openPrint(Views.printMateriel(el.dataset.gid), 'Matériel du jardin'); },
    'print-planning-rv'(el) { openPrint(Views.printPlanningRV(el.dataset.gid), 'Planning recto-verso'); },
    'lombri-toggle'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && (g.planches || []).find(x => x.id === el.dataset.bid); if (!b) return; const op = el.dataset.op, n = b.lombri || 0, a = Logic.Lombri.nombre(b); b.lombri = op === 'off' ? 0 : op === 'on' ? Math.max(1, a) : op === 'inc' ? Math.min(9, n + 1) : Math.max(0, n - 1); if (!b.lombri) delete b.lombri; delete b.lombriPos; Store.save(); render(true); },
    'lombri-edit'(el) { openSheet(Views.lombriEdit(el.dataset.gid, el.dataset.bid)); },
    'lombri-auto'(el) { const g = Store.get().jardins.find(x => x.id === el.dataset.gid), b = g && (g.planches || []).find(x => x.id === el.dataset.bid); if (!b) return; delete b.lombriPos; Store.save(); openSheet(Views.lombriEdit(el.dataset.gid, el.dataset.bid)); render(true); },
    'etq-graines'() { openSheet(Views.grainesEtiquettes()); Views.etqToggleMode(); },
    'etq-graine-un'(el) { openPrint(Views.grainesEtiquettesHtml([el.dataset.id], 'carte', 1), 'Étiquette de graines'); },
    'etq-graines-print'() { try { const { items, L } = Views.etqCollect(); if (!items.length) { toast('Cochez au moins une plante à étiqueter.'); return; } openPrint(Views.grainesEtiquettesPages(items, L), 'Étiquettes de graines'); } catch (e) { alert('Impossible de préparer les étiquettes : ' + (e && e.message || e)); } },
    'lombri-guide'() { openSheet(Views.lombriGuide()); },
    'taille-schema'(el) { openSheet(Views.tailleSheet(el.dataset.id)); },
    'plan-tab'(el) { Planning.tab = el.dataset.tab === 'semis' ? 'semis' : 'taches'; openSheet(Views.planningSheet(el.dataset.gid)); },
    'print-previsionnel'(el) { openPrint(Views.printPrevisionnel(el.dataset.gid), 'Prévisionnel des semis'); },
    'print-planning'(el) { openPrint(Views.printPlanning(el.dataset.gid), 'Planning du jardin'); },
    'print-garden'(el) { openPrint(Views.printGarden(el.dataset.gid), 'Jardin'); },
    'plan-show'() { openSheet(Views.planDetail()); },
    'perma-tab'(el) { UI.tab = 'perma'; UI.permaTab = el.dataset.v; closeSheet(); render(); $('#view').scrollTop = 0; },
    'perma-voisin'(el) { UI.tab = 'perma'; UI.permaTab = 'voisins'; UI.relA = el.dataset.id; closeSheet(); render(); $('#view').scrollTop = 0; },
    fab(el) { openSheet(Views.fab(el.dataset.id)); },
    'print-fab'(el) { const f = FAB.find(x => x.id === el.dataset.id); if (f) openPrint(Views.printFab(f.id), 'Plan : ' + f.nom); },
    'print-garden-plan'() { openPrint(Views.printGardenPlan(), 'Plan du jardin permaculture'); },
    'print-carre'(el) { const c = CARRES.find(x => x.id === el.dataset.id); if (c) openPrint(Views.printCarre(c.id), 'Carré : ' + c.nom); },
    'print-carres'() { openPrint(Views.printCarres(), 'Carrés potagers'); },
    'carre-add'(el) {
      const c = CARRES.find(x => x.id === el.dataset.id); if (!c) return;
      const st = Store.get();
      let g = st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0];
      if (!g) { g = { id: Store.uid(), nom: 'Mon potager', largeur: 10, longueur: 10, planches: [] }; st.jardins.push(g); }
      const d = new Date(); const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const ids = [...new Set(c.grille.flat())];
      const cultures = ids.map(id => { const p = Logic.byId(id); if (!p) return null;
        const mode = (p.pl.length && !p.st.length && !p.sa.length) ? 'plantation' : (p.st.length || p.sa.length ? 'semis' : 'plantation');
        const n = c.grille.flat().filter(x => x === id).length;
        return { id: Store.uid(), cropId: id, mode, date, qte: n + ' case' + (n > 1 ? 's' : ''), note: c.nom }; }).filter(Boolean);
      g.planches.push({ id: Store.uid(), nom: c.nom, largeur: 1.2, longueur: 1.2, note: c.note, cultures });
      UI.gardenId = g.id; Store.save(); UI.tab = 'garden'; closeSheet(); render(); rescheduleSoon(); toast('Carré ajouté à votre jardin : ajustez les dates de semis si besoin.');
    },
    'print-matrix'() { openPrint(Views.printMatrix(), 'Tableau du voisinage'); },
    'plan-perma'(el) {
      const st = Store.get(); const n = st.settings.foyer;
      if (st.jardins.length && !el.dataset.confirmed) return ask(el, 'Ajouter un jardin permaculture type aux jardins existants ?', 'Ajouter');
      const grp = Logic.parGroupe(n); const tot = Logic.totaux(n);
      const sq = (area) => { const a = Math.max(2, area); const w = Math.round(Math.sqrt(a) * 10) / 10; return [w, Math.round(a / w * 10) / 10]; };
      const bed = (nom, area, note) => { const [w, l] = sq(area); return { id: Store.uid(), nom, largeur: w, longueur: l, note, cultures: [] }; };
      const notes = {
        A: 'Zone 2 · buttes de légumes-feuilles. Guilde des choux (thym, capucine, aneth, céleri-rave). Buttes lasagnes de 1,2 m. Cultures : ',
        B: 'Zone 2 · buttes des gourmands. Guildes de la tomate et des trois sœurs, courges au pied d’un tournesol. Cultures : ',
        C: 'Zone 2 · racines et bulbes sur buttes non fumées. Carotte avec poireau et oignon, ail avec fraisiers. Cultures : ',
        D: 'Zone 2 · légumineuses, rhubarbe et vivaces. Haricots sur tipi avec sarriette. Cultures : '
      };
      const planches = [
        bed('Zone 1 · Spirale aromatique', 4, 'Thym, romarin, lavande au sommet ; ciboulette, menthe en pot à la base. Voir le plan de fabrication.'),
        bed('Zone 1 · Carrés salades et aromates', 8, '2 carrés surélevés de 1,2 m pour salades, radis, persil, coriandre, cerfeuil, basilic.'),
        ...['A', 'B', 'C', 'D'].map(k => bed(`Zone 2 · ${GROUPES_NOMS[k]}`, grp[k].surface, notes[k] + grp[k].crops.map(c => c.nom.split(' (')[0]).join(', ') + '.')),
        bed('Zone 2 · Bandes fleuries et plantes de service', 20, 'Capucine, souci, œillet d’Inde, bourrache, consoude, lavande, tournesol : auxiliaires et paillis.'),
        bed('Zone 3 · Verger forêt-jardin', tot.nbArbres * 12, `${tot.nbArbres} arbres et petits fruits en étages. Guilde du pommier : ail, ciboulette, consoude, capucine, souci.`),
        bed('Zone 3 · Haie fruitière et mare', 30, 'Brise-vent, abri de la faune ; mare de 4 m² pour les amphibiens.'),
        bed('Zone technique · Compost et cuve', 12, 'Composteur 3 bacs, lombricomposteur, cuve de récupération d’eau de 1 000 L.')
      ];
      const total = planches.reduce((a, b) => a + b.largeur * b.longueur, 0);
      const side = Math.max(10, Math.ceil(Math.sqrt(total * 1.5)));
      const g = { id: Store.uid(), nom: `Jardin permaculture (${n} pers.)`, largeur: side, longueur: side, planches };
      st.jardins.push(g); Store.save(); UI.gardenId = g.id; UI.tab = 'garden'; closeSheet(); render(); toast('Jardin permaculture créé : zones 1 à 3 prêtes à planter.');
    },

    'print-crop'(el) { const c = Logic.byId(el.dataset.id); if (c) openPrint(Views.printCrop(c.id), 'Fiche ' + c.nom); },
    'print-month'() { openPrint(Views.printMonth(UI.year, UI.month), 'Fiche ' + MOIS_NOMS[UI.month - 1] + ' ' + UI.year); },
    'print-annual'() { openPrint(Views.printAnnual(UI.year), 'Calendrier ' + UI.year); },
    'print-plan'() { openPrint(Views.printPlan(), 'Plan d’autosuffisance'); },
    'print-close': closePrint,
    'print-go'(el) { Print.go(el.dataset.title); },

    async 'notif-test'() {
      if (!Notif.isNative()) {
        const w = await Web.test();
        toast(w.ok ? 'Alerte envoyée. Sur ordinateur et iPhone, l’alerte du jour s’affiche à l’ouverture de l’application.' : (w.reason === 'permission' ? 'Autorisation refusée : autorisez les notifications pour ce site dans votre navigateur.' : 'Alertes indisponibles : ' + w.reason));
        return;
      }
      const r = await Notif.test();
      toast(r.ok ? 'Alerte de test dans quelques secondes…' : (r.reason === 'permission' ? 'Autorisation refusée : activez les notifications dans les réglages Android.' : 'Erreur : ' + r.reason));
    },
    async 'data-export'() {
      const text = Store.exportJSON();
      try { await navigator.clipboard.writeText(text); toast('Données copiées dans le presse-papiers.'); }
      catch (e) { openSheet(`<h1>Sauvegarde</h1><p class="small muted">Copiez ce texte et conservez-le.</p><textarea rows="10" readonly>${esc(text)}</textarea><div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`); }
    },
    async 'data-file-save'() {
      const text = Store.exportJSON(), d = new Date(), name = `potager-sauvegarde-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
      try {
        const file = new File([text], name, { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Sauvegarde du potager' }); toast('Sauvegarde partagée.'); return; }
      } catch (e) { if (e && e.name === 'AbortError') return; }
      try {
        const url = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = document.createElement('a');
        a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast('Fichier enregistré : ' + name + ' (dossier Téléchargements).');
      } catch (e) { openSheet(`<h1>Sauvegarde</h1><p class="small muted">Copiez ce texte dans un message ou un fichier.</p><textarea rows="10" readonly>${esc(text)}</textarea><div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`); }
    },
    async 'share-app'() {
      const url = /^https?:/.test(location.href) ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://beromac.github.io/Jardin/';
      try { if (navigator.share) { await navigator.share({ title: 'Potager autonome', text: 'Mon appli de potager : chacun a son propre jardin.', url }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(url); toast('Lien copié : ' + url); } catch (e) { openSheet(`<h1>Lien de l’application</h1><p style="word-break:break-all"><b>${esc(url)}</b></p><div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`); }
    },
    'restore-backup'() { try { Store.restoreBackup(); closeSheet(); render(); toast('Copie de secours restaurée.'); } catch (e) { toast('Aucune copie de secours.'); } },
    'etq-sub'(el) { UI.etqSub = el.dataset.v; render(true); },
    'etq-del'(el) { const st = Store.get(); st.etiquettes = (st.etiquettes || []).filter(e => e.id !== el.dataset.id); Store.save(); render(true); },
    'etq-clear'() { const st = Store.get(); st.etiquettes = []; Store.save(); render(true); },
    'etq-print'() { if (!(Store.get().etiquettes || []).length) { toast('Aucune étiquette dans la liste : ajoutez-en d’abord.'); return; } openPrint(Etq.pages(Store.get().etiquettes || [], UI.etqSize || 'moyenne'), 'Étiquettes'); },
    'etq-all-plants'() {
      const st = Store.get(); st.etiquettes = st.etiquettes || []; const deja = new Set(st.etiquettes.filter(e => e.type === 'plante' && e.bed).map(e => e.bed + '|' + e.crop + '|' + e.date)); let k = 0;
      for (const g of st.jardins) for (const b of g.planches || []) for (const p of b.cultures || []) {
        const c = Logic.byId(p.cropId), key = b.id + '|' + p.cropId + '|' + p.date; if (!c || deja.has(key)) continue; deja.add(key);
        const j = isFruit(c) ? 0 : Logic.joursRecolte(c, p.mode); const d = Logic.parseYmd(p.date);
        st.etiquettes.push({ id: Store.uid(), type: 'plante', crop: c.id, bed: b.id, variete: p.variete || ((st.settings || {}).varietes || {})[c.id] || '', lieu: (st.jardins.length > 1 ? g.nom + ' · ' : '') + b.nom, titre: c.nom.split(' (')[0], emoji: c.emoji, date: p.date, mode: p.mode, recolte: j && d ? Etq.ymd(Logic.addDays(d, j)) : '', copies: 1, note: '' }); k++;
      }
      for (const g of st.jardins) for (const m of g.modules || []) for (const p of m.plants || []) {
        const c = Logic.byId(p.cropId), key = m.id + '|' + p.cropId + '|'; if (!c || deja.has(key)) continue; deja.add(key);
        const vl = String(p.variete || ((st.settings || {}).varietes || {})[c.id] || '').split(/\s*[\/;]\s*/).map(x => x.trim()).filter(Boolean);
        (vl.length ? vl : ['']).forEach(v => { st.etiquettes.push({ id: Store.uid(), type: 'plante', crop: c.id, bed: m.id, variete: v, lieu: (st.jardins.length > 1 ? g.nom + ' · ' : '') + m.nom, titre: c.nom.split(' (')[0], emoji: c.emoji, date: '', mode: 'plantation', recolte: '', copies: Math.max(1, Math.min(10, Math.ceil((Number(p.n) || 1) / (vl.length || 1)))), note: '' }); k++; });
      }
      Store.save(); render(true); toast(k ? k + ' étiquette' + (k > 1 ? 's' : '') + ' ajoutée' + (k > 1 ? 's' : '') + ' (une par plante et par planche ou carré).' : 'Rien de nouveau à ajouter : toutes les cultures ont déjà leur étiquette (ou aucune culture dans vos jardins).');
    },
    'data-import'() { openSheet(Views.importForm()); },
    'data-import-go'() {
      try { Store.importJSON($('#import-text').value); closeSheet(); render(); rescheduleSoon(); toast('Données importées.'); }
      catch (e) { toast('Import impossible : ' + (e && e.message || e)); }
    },
    'data-reset'(el) {
      if (!el.dataset.confirmed) return ask(el, 'Effacer tous vos jardins et réglages ? Cette action est définitive.', 'Tout effacer');
      try { localStorage.removeItem('potager.v1'); } catch (e) { /* ignoré */ }
      Store.load(); closeSheet(); render(); rescheduleSoon(); toast('Données effacées.');
    }
  };

  /* Confirmation dans l'application (les boîtes confirm() natives ne fonctionnent pas dans toutes les WebView Android) */
  let pending = null;
  function ask(el, message, label) {
    pending = { act: el.dataset.act, data: Object.assign({}, el.dataset) };
    openSheet(`<h1>Confirmer</h1><p>${esc(message)}</p><div class="btn-row"><button class="btn danger" data-act="confirm-yes">${esc(label)}</button><button class="btn" data-act="sheet-close">Annuler</button></div>`);
  }
  /** Modules du verger et des serres dimensionnés pour n personnes. */
  function vergerEtSerres(n, types) {
    const out = [], chunk = (list, cap) => { const res = []; let cur = [], s = 0; for (const p of list) { let k = p.n; while (k > 0) { const t = Math.min(k, cap - s); cur.push({ cropId: p.cropId, n: t }); s += t; k -= t; if (s >= cap) { res.push(cur); cur = []; s = 0; } } } if (cur.length) res.push(cur); return res; };
    const mk = (mod, plants, w, l, nom) => ({ id: Store.uid(), mod, nom: nom || HYDRO_BY[mod].nom, largeur: w, longueur: l, plants, note: '' });
    if (types.includes('verger')) {
      const need = FRUITS.filter(f => !['citronnier', 'oranger', 'mandarinier', 'kumquat', 'fraisier'].includes(f.id)).map(f => ({ f, nb: Logic.besoinFruit(f, n).nb }));
      const arbres = need.filter(x => HYDRO_BY.verger.plantes.includes(x.f.id) || x.f.id === 'noyer').map(x => ({ cropId: x.f.id, n: x.nb }));
      const petits = need.filter(x => !arbres.some(a => a.cropId === x.f.id)).map(x => ({ cropId: x.f.id, n: x.nb }));
      chunk(arbres, 8).forEach((pl, i) => { const k = pl.reduce((s, p) => s + p.n, 0); out.push(mk('verger', pl, 6, Math.max(8, Math.ceil(k * 16 / 6)), 'Verger mélangé ' + (i + 1))); });
      chunk(petits, 10).forEach((pl, i) => { const k = pl.reduce((s, p) => s + p.n, 0); out.push(mk('haie', pl, 1.2, Math.max(6, k), 'Haie fruitière ' + (i + 1))); });
    }
    if (types.includes('serres')) {
      const plants = [['tomate', 1.2], ['poivron', 1], ['aubergine', 0.5], ['concombre', 0.5], ['basilic', 0.4]].map(([c, k]) => ({ cropId: c, n: Math.max(1, Math.round(n * k)) }));
      chunk(plants, 24).forEach((pl, i) => { const k = pl.reduce((s, p) => s + p.n, 0); out.push(mk('tunnel', pl, 3, Math.max(4, Math.min(12, Math.ceil(k / 4) * 1)), 'Tunnel maraîcher ' + (i + 1))); });
      out.push(mk('chassis', Hydro.split(12, ['salade', 'radis', 'mache', 'epinard']), 1.2, 2, 'Châssis froid'));
    }
    return out;
  }
  function creerJardinType(n, saveFoyer, types, objectif) {
    const st = Store.get(); n = Math.min(20, Math.max(1, Math.round(Number(n) || 5)));
    types = (types && types.length ? types : ['potager']);
    const part = objectif === 'frais' ? 0.3 : 1, nF = part < 1 ? Math.max(1, Math.round(n * 0.4)) : n;
    const grp = Logic.parGroupe(n); if (part < 1) for (const k of ['A', 'B', 'C', 'D']) if (grp[k]) grp[k].surface *= part;
    const planches = !types.includes('potager') ? [] : ['A', 'B', 'C', 'D'].map(k => {
      const area = Math.max(2, grp[k].surface), total0 = grp.A.surface + grp.B.surface + grp.C.surface + grp.D.surface, side0 = Math.max(6, Math.ceil(Math.sqrt(total0 * 1.4)));
      const w = Math.min(side0, Math.max(1.2, Math.round(Math.sqrt(area) * 10) / 10));
      return { id: Store.uid(), nom: `Zone ${k} · ${GROUPES_NOMS[k]}`, largeur: w, longueur: Math.round(area / w * 10) / 10, zone: k, zoneAn: new Date().getFullYear(),
        note: 'Cultures de cette zone : ' + grp[k].crops.map(c => c.nom).join(', ') + '.', cultures: [] };
    });
    const modules = vergerEtSerres(nF, types);
    const total = planches.concat(modules).reduce((s, b) => s + (b.largeur + 0.5) * (b.longueur + 0.5), 0);
    const side = Math.max(6, Math.ceil(Math.sqrt(total * (modules.length ? 1.8 : 1.4))));
    const lab = types.length === 3 ? 'Jardin familial complet' : types.length === 1 ? ({ potager: 'Potager familial', verger: 'Verger familial', serres: 'Serres familiales' })[types[0]] : types.map(t => ({ potager: 'Potager', verger: 'Verger', serres: 'Serres' })[t]).join(' + ');
    const g = { id: Store.uid(), nom: `${lab} (${n} pers.)`, largeur: side, longueur: side, allee: 0.5, planches, modules };
    if (saveFoyer) st.settings.foyer = n;
    st.jardins.push(g); Store.save(); UI.gardenId = g.id; UI.tab = 'garden'; UI.gardenSub = types.length === 1 && types[0] === 'verger' ? 'verger' : types.length === 1 && types[0] === 'serres' ? 'serres' : 'potager'; closeSheet(); render();
    toast(`${lab} créé pour ${n} personne${n > 1 ? 's' : ''}${part < 1 ? ' (jardin plaisir)' : ''}.`);
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (el.tagName === 'SELECT' || (el.tagName === 'INPUT' && el.type === 'checkbox')) return;
    const h = H[el.dataset.act];
    if (h) { e.preventDefault(); h(el, e); }
  });

  document.addEventListener('change', e => {
    if (e.target.matches && e.target.matches('[data-act="etq-preset"]')) { Views.etqApplyPreset(e.target.value); return; }
    if (e.target.matches && e.target.matches('[data-act="etq-mode"]')) { Views.etqToggleMode(); return; }
    if (e.target.matches && e.target.matches('[data-act="bed-type"]')) {
      const o = e.target.selectedOptions[0], f = e.target.form, d = f.querySelector('#bed-dims'), st = ['planche', 'carre', 'medicinal'].includes(e.target.value);
      if (d) d.style.display = st ? '' : 'none';
      if (st) { f.largeur.value = o.dataset.w; f.longueur.value = o.dataset.l; f.largeur.readOnly = f.longueur.readOnly = e.target.value === 'carre'; if (/^(Planche|Carré|Planche médicinale) ?\d*$/.test(f.nom.value)) f.nom.value = e.target.value === 'carre' ? 'Carré 1' : e.target.value === 'medicinal' ? 'Planche médicinale' : 'Planche 1'; }
      return;
    }
    const el = e.target;
    if (el.matches('[data-act="arrosage-opt"]')) {
      const g = Store.get().jardins.find(x => x.id === el.dataset.gid); if (!g) return;
      if (el.dataset.k === 'pression') g.pression = el.checked; else g.eauRare = el.checked;
      Store.save(); render(true); $('#sheet-body').innerHTML = Views.arrosageSheet(el.dataset.gid, el.dataset.bid); return;
    }
    if (el.matches('[data-act="task-done"]')) {
      const st = Store.get(); if (el.checked) st.faits[el.dataset.key] = true; else delete st.faits[el.dataset.key];
      Store.save(); render(true); rescheduleSoon(); return;
    }
    if (el.id === 'import-file' && el.files && el.files[0]) {
      const f = el.files[0], rd = new FileReader();
      rd.onload = () => { try { if (!confirm('Remplacer les données de cet appareil par celles du fichier « ' + f.name + ' » ?\nUne copie de secours des données actuelles est conservée.')) return; Store.importJSON(String(rd.result)); closeSheet(); render(); rescheduleSoon(); toast('Sauvegarde chargée : ' + (Store.get().jardins || []).length + ' jardin(s).'); } catch (e) { toast('Fichier invalide : ce n’est pas une sauvegarde du potager.'); } };
      rd.onerror = () => toast('Lecture du fichier impossible.'); rd.readAsText(f); el.value = ''; return;
    }
    if (el.matches('[data-act="etq-copies"]')) { const st = Store.get(), e = (st.etiquettes || []).find(x => x.id === el.dataset.id); if (e) { e.copies = Math.min(60, Math.max(1, Math.round(Number(el.value) || 1))); Store.save(); render(true); } return; }
    if (el.matches('[data-act="etq-methode"]')) { const m = Etq.BY[el.value], u = $('#etq-usage'), d = $('#etq-dil'); if (m && u) { u.value = m.mode || ''; if (d) d.value = m.dil || ''; } return; }
    if (el.matches('[data-act="etq-size"]')) { UI.etqSize = el.value; return; }
    if (el.matches('[data-act="moon-action"]')) { UI.moonAction = el.value; render(true); return; }
    if (el.matches('[data-act="rel-a"]')) { UI.relA = el.value; render(true); return; }
    if (el.matches('[data-act="rel-b"]')) { UI.relB = el.value; render(true); return; }
    if (el.matches('[data-act="planting-garden"]')) {
      const f = el.form; openSheet(Views.plantingForm({ gid: el.value, crop: f.crop.value })); return;
    }
    const form = el.form;
    if (form && form.dataset.form === 'garden') { if (el.name === 'gtype') Views.applyGardenTypes(form, el.value); Views.gardenFormSync(form); return; }
    if (form && form.dataset.form === 'planting' && (el.name === 'bid' || el.name === 'only')) { openSheet(Views.plantingForm({ gid: form.gid.value, bid: form.bid.value, crop: form.crop.value, only: form.only ? form.only.checked : false })); return; }
    if (form && form.dataset.form === 'planting') {
      if (el.name === 'crop') {
        const c = Logic.byId(el.value);
        if (c) { if (c.cat === 'fruit' || (c.pl.length && !c.sa.length && !c.st.length)) form.mode.value = 'plantation'; else if (!c.pl.length) form.mode.value = 'semis'; }
        { const gg = Store.get().jardins.find(x => x.id === form.gid.value); if (c && gg && gg.debut) { const dt = Logic.dateDepuis(c, form.mode.value, gg.debut); if (dt) form.date.value = dt; } }
      }
      const hint = $('#plant-hint'); if (hint) hint.innerHTML = Views.plantingHint(form.crop.value, form.mode.value, form.date.value, form.gid.value, form.bid.value);
    }
  });

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset && el.dataset.bind === 'q') { UI.q = el.value; $('#plants-list').innerHTML = Views.plantsList(UI); }
    else if (el.dataset && el.dataset.bind === 'plantype-n') { $('#plantype-info').innerHTML = Views.planTypeInfo(el.value); }
    else if (el.dataset && el.dataset.bind === 'fq') { UI.fq = el.value; $('#fiches-list').innerHTML = Views.fichesList(UI); }
    else if (el.dataset && el.dataset.bind === 'pq') { UI.pq = el.value; $('#pest-list').innerHTML = Views.pestList(UI); }
  });

  document.addEventListener('submit', e => {
    const form = e.target;
    if (!form.dataset || !form.dataset.form) return;
    e.preventDefault();
    const fd = new FormData(form); const st = Store.get();
    const clampNum = (v, min, max, def) => { const n = Number(String(v).replace(',', '.')); return isFinite(n) ? Math.min(max, Math.max(min, n)) : def; };
    switch (form.dataset.form) {
      case 'garden': {
        const forme = ['rect', 'rond', 'libre'].includes(fd.get('forme')) ? fd.get('forme') : 'rect';
        const largeur = clampNum(fd.get('largeur'), 1, 500, 10), longueur = clampNum(fd.get('longueur'), 1, 500, 20);
        let poly = null;
        if (forme === 'libre') {
          try { poly = JSON.parse(fd.get('poly') || '[]'); } catch (e) { poly = []; }
          if (!Array.isArray(poly) || poly.length < 3) { toast('Dessinez au moins 3 coins du terrain.'); break; }
        }
        const nom = String(fd.get('nom')).trim() || 'Mon potager'; let ids = fd.getAll('c');
        const nbs = {}; for (const id of ids) { const v = Math.round(Number(String(fd.get('nb_' + id) || '').replace(',', '.'))); if (v > 0) nbs[id] = Math.min(500, v); }
        const dm = /^(\d{4})-(\d{1,2})$/.exec(String(fd.get('debut') || '')), debut = dm ? { year: Number(dm[1]), month: Number(dm[2]) } : null;
        const rm = /^(\d{4})-(\d{1,2})$/.exec(String(fd.get('recolte') || '')), recolte = rm ? { year: Number(rm[1]), month: Number(rm[2]) } : null;
        let g, userIds = []; const modsChosen = fd.getAll('mod').slice();
        const gts = fd.getAll('gtype'); let auto = null;
        if (gts.length && fd.get('autotype')) { auto = Auto.propose(gts, { forme, largeur, longueur, poly }, (fd.get('objectif') === 'frais' ? Math.max(1, Math.round(clampNum(fd.get('n'), 1, 20, st.settings.foyer) * 0.4)) : Math.round(clampNum(fd.get('n'), 1, 20, st.settings.foyer))), ids); userIds = ids.slice(); for (const m of ['haie', 'verger', 'treille']) { const i = modsChosen.indexOf(m); if (i >= 0) modsChosen.splice(i, 1); } }
        { const cids = ids.slice(); if (fd.get('modauto')) Hydro.suggest(cids).forEach(x => modsChosen.push(x)); if (fd.get('styleauto')) Hydro.suggestStyles(cids).forEach(x => modsChosen.push(x)); }
        if (ids.length || (auto && auto.premods.length)) {
          const n = Math.round(clampNum(fd.get('n'), 1, 20, st.settings.foyer));
          const bopts = { allee: clampNum(fd.get('allee'), 30, 200, 50) / 100, part: fd.get('objectif') === 'frais' ? 0.3 : 1, nbs, fleurs: fd.get('fleurs') === 'on', year: new Date().getFullYear(), forme, largeur, longueur, poly, nom, mode: fd.get('amenag') || 'auto', adapter: fd.get('adapter') === 'on', modules: modsChosen, debut, recolte };
          const r = auto ? (() => { const c = Auto.compose(gts, { forme, largeur, longueur, poly }, n, userIds, bopts); auto = c.a; return c.r; })() : Compose.build(ids, n, bopts);
          if (fd.get('check')) { const box = $('#compose-check'); if (box) box.innerHTML = '<div class="reco">' + Views.composeReport(r, r.alertes, '🔍 Vérification du calcul') + '</div>'; form.elements.check.value = ''; break; }
          g = r.garden; g.nom = nom; UI.report = { r, alertes: r.alertes };
          st.jardins.push(g);
          toast(`Jardin créé et planning généré (📋 dans Mon jardin) : ${g.planches.length + (g.modules || []).length} éléments, ${r.nbCultures} cultures. ${auto ? auto.texte + ' ' : ''}${auto ? '' : r.texte || ''}${r.couverture < 0.98 ? ' Quantités adaptées à votre terrain : environ ' + Math.round(r.couverture * 100) + ' % des besoins de ' + n + ' personnes.' : ''}${r.hors ? ' ⚠ ' + r.hors + ' sans place : agrandissez le terrain.' : ''}`);
        } else {
          g = { id: Store.uid(), nom, forme, largeur, longueur, allee: clampNum(fd.get('allee'), 30, 200, 50) / 100, planches: [], modules: Hydro.make([...new Set(modsChosen)], []) }; if (poly) g.poly = poly;
          if (debut) { g.debut = debut; Shape.place(g); g.setup = Planning.setup(g, debut); }
          st.jardins.push(g); toast('Terrain créé. Ajoutez une planche !');
        }
        UI.gardenId = g.id; UI.gardenYear = (() => { const cnt = {}; (g.planches || []).forEach(b => (b.cultures || []).forEach(p => { const y = Layout.yearOf(p); if (y) cnt[y] = (cnt[y] || 0) + 1; })); const ys = Object.keys(cnt).map(Number).sort(); const cur = new Date().getFullYear(); if (!ys.length || cnt[cur]) return cur; return ys.reduce((best, y) => (cnt[y] > (cnt[best] || 0) ? y : best), ys[0]); })(); UI.tab = 'garden'; Store.save(); closeSheet(); render(true); rescheduleSoon(); if (UI.report) { const rp = UI.report; UI.report = null; setTimeout(() => openSheet(Views.composeReport(rp.r, rp.alertes, '🔍 Votre jardin : résultat du calcul') + '<div class="btn-row"><button class="btn primary" data-act="sheet-close">OK</button></div>'), 50); } break;
      }
      case 'bed': {
        const g = st.jardins.find(x => x.id === fd.get('gid')); if (!g) break;
        const ty = fd.get('type') || 'planche';
        if (ty === 'autre') { closeSheet(); openSheet(Views.moduleChooser(g.id)); break; }
        if (ty !== 'planche' && ty !== 'carre') { (g.modules = g.modules || []).push(...Hydro.make([ty], [])); Store.save(); closeSheet(); render(true); toast(HYDRO_BY[ty].nom + ' ajouté(e) et placé(e) dans le terrain.'); break; }
        if (ty === 'medicinal') { g.planches.push(Logic.medicinalBed(String(fd.get('nom')).trim() || 'Planche médicinale', clampNum(fd.get('largeur'), 0.3, 100, 1.2), clampNum(fd.get('longueur'), 0.3, 200, 4))); Store.save(); closeSheet(); render(true); toast('Planche médicinale ajoutée : modifiez les plantes avec ✏️.'); break; }
        const car = ty === 'carre';
        g.planches.push({ id: Store.uid(), nom: String(fd.get('nom')).trim() || (car ? 'Carré' : 'Planche'), type: ty, largeur: car ? 1.2 : clampNum(fd.get('largeur'), 0.3, 100, 1.2), longueur: car ? 1.2 : clampNum(fd.get('longueur'), 0.3, 200, 5), note: '', cultures: [] });
        Store.save(); closeSheet(); render(true); break;
      }
      case 'lombri': {
        const g = st.jardins.find(x => x.id === fd.get('gid')), b = g && (g.planches || []).find(x => x.id === fd.get('bid')); if (!b) break;
        const W = +b.largeur || 1.2, L = +b.longueur || 4; b.lombriPos = Array.from({ length: b.lombri || 0 }, (_, i) => ({ along: clampNum(fd.get('a' + i), 0, L, L / 2), across: clampNum(fd.get('c' + i), 0, W * 100, W * 50) / 100 }));
        Store.save(); closeSheet(); render(true); toast('Positions enregistrées.'); break;
      }
      case 'mod': {
        const g = st.jardins.find(x => x.id === fd.get('gid')), m = g && (g.modules || []).find(x => x.id === fd.get('mid')); if (!m) break;
        const t = HYDRO_BY[m.mod], free = true;
        m.nom = String(fd.get('nom')).trim() || m.nom; m.note = String(fd.get('note') || '').trim();
        if (free) { m.largeur = clampNum(fd.get('largeur'), 0.5, 100, m.largeur); if (!m.cote) m.longueur = clampNum(fd.get('longueur'), 0.5, 200, m.longueur); }
        if (m.mod === 'haie') { const c = String(fd.get('cote') || ''); if (c) m.cote = c; else delete m.cote; m.fleurs = fd.getAll('fleur').filter(i => Logic.byId(i)); }
        if (t.cap) {
          const np = []; for (const [k, v] of fd.entries()) if (k.startsWith('n_')) { const n = Math.round(clampNum(v, 0, 500, 0)); if (n > 0) np.push({ cropId: k.slice(2), n }); }
          const ac = String(fd.get('addc') || ''); if (ac && Logic.byId(ac)) { const n = Math.round(clampNum(fd.get('addn'), 1, 500, 4)); const e = np.find(p => p.cropId === ac); if (e) e.n += n; else np.push({ cropId: ac, n }); }
          m.plants = np; if (m.capOver) m.capOver = Math.max(m.capOver, Hydro.places(m));
        }
        if ([...fd.keys()].some(k => k.startsWith('v_'))) (m.plants || []).forEach(p => { const v = String(fd.get('v_' + p.cropId) || '').trim(); if (v) p.variete = v; else delete p.variete; });
        const cap = m.capOver || t.cap, tot = Hydro.places(m); Shape.place(g); Store.save(); closeSheet(); render(true);
        toast(t.cap && cap && tot > cap ? `Attention : ${tot} plants pour ${cap} places.` : 'Modifié.'); break;
      }
      case 'hedge-add': {
        const g = st.jardins.find(x => x.id === fd.get('gid')); if (!g) break;
        const specs = fd.getAll('cote').map(c => ({ cote: c, ids: fd.getAll('f_' + c).filter(i => Logic.byId(i)), rangs: Number(fd.get('r_' + c)) || 1, fleurs: fd.getAll('fleur').filter(i => Logic.byId(i)) }));
        if (!specs.length) { toast('Cochez au moins un côté.'); break; }
        if (specs.some(sp => !sp.ids.length)) { toast('Choisissez au moins une espèce pour chaque côté coché.'); break; }
        const n = Hydro.makeHedges(g, specs).length; Store.save(); closeSheet(); UI.gardenSub = 'verger'; render(true); toast(n + ' haie' + (n > 1 ? 's placées' : ' placée') + ' en limite du terrain.'); break;
      }
      case 'verger-add': {
        const g = st.jardins.find(x => x.id === fd.get('gid')); const ids = fd.getAll('f').filter(i => Logic.byId(i));
        if (!g || !ids.length) { toast('Cochez au moins un arbre.'); break; }
        const struct = fd.get('struct');
        let ms = struct === 'auto' ? [] : [struct];
        if (!ms.length) { const tree = ids.filter(i => HYDRO_BY.verger.plantes.includes(i)), cord = ids.filter(i => HYDRO_BY.haie.plantes.includes(i) && !tree.includes(i)), mur = ids.filter(i => HYDRO_BY.treille.plantes.includes(i) && !tree.includes(i) && !cord.includes(i)); if (tree.length) ms.push('verger'); if (cord.length) ms.push('haie'); if (mur.length) ms.push('treille'); if (!ms.length) ms.push('verger'); }
        (g.modules = g.modules || []).push(...Hydro.make(ms, ids));
        Store.save(); closeSheet(); UI.gardenSub = 'verger'; render(true); toast('Arbres ajoutés et placés dans le verger.'); break;
      }
      case 'etq': {
        const type = fd.get('type'), copies = Math.round(clampNum(fd.get('copies'), 1, 60, 1)); st.etiquettes = st.etiquettes || [];
        if (type === 'plante') {
          const c = Logic.byId(fd.get('crop')); if (!c) break; const mode = isFruit(c) ? 'plantation' : (c.pl.length ? 'plantation' : 'semis'); const j = isFruit(c) ? 0 : Logic.joursRecolte(c, mode); const d = Logic.parseYmd(fd.get('date'));
          st.etiquettes.push({ id: Store.uid(), type, crop: c.id, titre: c.nom.split(' (')[0], emoji: c.emoji, variete: String(fd.get('variete') || '').trim(), lieu: String(fd.get('lieu') || ''), date: fd.get('date'), mode, recolte: j && d ? Etq.ymd(Logic.addDays(d, j)) : '', copies, note: '' });
        } else {
          const titre = String(fd.get('titre') || '').trim(); if (!titre) break;
          st.etiquettes.push({ id: Store.uid(), type, titre, compo: String(fd.get('compo') || '').trim(), qte: String(fd.get('qte') || '').trim(), methode: fd.get('methode'), usage: String(fd.get('usage') || '').trim(), dilution: Number(fd.get('dilution')) || 0, date: fd.get('date'), copies });
        }
        Store.save(); render(true); toast('Étiquette ajoutée à la liste.'); break;
      }
      case 'bed-edit': {
        const g = st.jardins.find(x => x.id === fd.get('gid')), b = g && g.planches.find(x => x.id === fd.get('bid')); if (!b) break;
        b.nom = String(fd.get('nom')).trim() || b.nom; b.largeur = clampNum(fd.get('largeur'), 0.3, 100, b.largeur); b.longueur = clampNum(fd.get('longueur'), 0.3, 200, b.longueur); b.note = String(fd.get('note') || '').trim();
        Store.save(); closeSheet(); render(true); toast('Planche modifiée : plan et calculs mis à jour.'); break;
      }
      case 'garden-edit': {
        const g = st.jardins.find(x => x.id === fd.get('gid')); if (!g) break;
        g.allee = clampNum(fd.get('allee'), 30, 200, (g.allee || 0.5) * 100) / 100;
        g.nom = String(fd.get('nom')).trim() || g.nom; g.largeur = clampNum(fd.get('largeur'), 1, 500, g.largeur); g.longueur = clampNum(fd.get('longueur'), 1, 500, g.longueur);
        let msg = ''; const dm = /^(\d{4})-(\d{1,2})$/.exec(String(fd.get('debut') || ''));
        if (dm) { const nd = { year: Number(dm[1]), month: Number(dm[2]) }; if (!g.debut || g.debut.year !== nd.year || g.debut.month !== nd.month || fd.get('dates') === 'recalcul') { const n = Planning.appliquerDepart(g, nd, String(fd.get('dates') || 'recalcul')); msg = n ? ` Départ du jardin : ${MOIS_NOMS[nd.month - 1]} ${nd.year}, ${n} date${n > 1 ? 's' : ''} de culture recalculée${n > 1 ? 's' : ''}.` : ` Départ du jardin : ${MOIS_NOMS[nd.month - 1]} ${nd.year}.`; } }
        Store.save(); closeSheet(); render(true); if (typeof rescheduleSoon === 'function') rescheduleSoon(); toast('Jardin modifié.' + msg); break;
      }
      case 'culture-edit': {
        const g = st.jardins.find(x => x.id === fd.get('gid')), b = g && g.planches.find(x => x.id === fd.get('bid')), p = b && b.cultures.find(x => x.id === fd.get('pid')); if (!p) break;
        const date = String(fd.get('date'));
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Date invalide.'); break; }
        p.date = date; p.mode = fd.get('mode') === 'semis' ? 'semis' : 'plantation'; p.qte = String(fd.get('qte') || '').trim(); p.note = String(fd.get('note') || '').trim(); p.variete = String(fd.get('variete') || '').trim(); if (!p.variete) delete p.variete;
        if (fd.get('reset') === 'on') { delete p.dispo; delete p.espP; delete p.espR; delete p.lg; }
        else {
          const d = String(fd.get('dispo')); if (DISPOS[d]) p.dispo = d;
          const opt = (k, min, max) => { const v = fd.get(k); if (v === null || v === '') return ''; return clampNum(v, min, max, ''); };
          { const v = fd.get('nb'); if (v === null || v === '') delete p.nb; else p.nb = Math.round(clampNum(v, 1, 2000, 1)); }
          p.espP = opt('espP', 2, 500); p.espR = opt('espR', 5, 500); p.lg = opt('lg', 0.2, Number(b.longueur));
          if (p.espP === '') delete p.espP; if (p.espR === '') delete p.espR; if (p.lg === '') delete p.lg;
        }
        { const r = Views.fitBed(g, b, Layout.yearOf(p)); Store.save(); closeSheet(); render(true); rescheduleSoon(); toast(r ? `Planche allongée à ${r} m pour tous les plants souhaités.` : 'Culture modifiée : plan et calculs mis à jour.'); break; }
      }
      case 'custom': {
        const res = Custom.save({ id: fd.get('id'), nom: fd.get('nom'), emoji: fd.get('emoji'), cat: fd.get('cat'), famille: fd.get('famille'), rot: fd.get('rot'),
          sa: fd.getAll('sa'), st: fd.getAll('st'), pl: fd.getAll('pl'), re: fd.getAll('re'), d: fd.get('d'), p: fd.get('p'), r: fd.get('r'), eau: fd.get('eau'),
          rend: fd.get('rend'), kg: fd.get('kg'), amis: fd.getAll('amis'), ennemis: fd.getAll('ennemis'), conseil: fd.get('conseil') });
        if (res.error) { toast(res.error); break; }
        closeSheet(); render(true); toast(res.crop.nom + ' ajouté(e) : fiche, calendrier et associations créés.'); break;
      }
      case 'customfruit': {
        const res = Custom.saveFruit({ id: fd.get('id'), nom: fd.get('nom'), emoji: fd.get('emoji'), port: fd.get('port'), famille: fd.get('famille'), h: fd.get('h'), l: fd.get('l'), d: fd.get('d'),
          kgPied: fd.get('kgPied'), nb: fd.get('nb'), pl: fd.getAll('pl'), ta: fd.getAll('ta'), re: fd.getAll('re'), gr: fd.getAll('gr'), prod1: fd.get('prod1'), poll: fd.get('poll'),
          porteGreffe: fd.get('porteGreffe'), vie: fd.get('vie'), taille: fd.get('taille'), conseil: fd.get('conseil') });
        if (res.error) { toast(res.error); break; }
        closeSheet(); render(true); toast(res.crop.nom + ' ajouté : fiche, taille, entretien et multiplication créés.'); break;
      }
      case 'plantype': { creerJardinType(fd.get('n'), fd.get('save') === 'on', fd.getAll('gt'), fd.get('objectif')); break; }
      case 'planting': {
        const g = st.jardins.find(x => x.id === fd.get('gid')); const b = g && g.planches.find(x => x.id === fd.get('bid')); const c = Logic.byId(fd.get('crop'));
        const date = String(fd.get('date'));
        if (!g || !b || !c || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Formulaire incomplet.'); break; }
        b.cultures.push({ id: Store.uid(), cropId: c.id, mode: c.cat === 'fruit' ? 'plantation' : String(fd.get('mode')), date, qte: String(fd.get('qte') || '').trim(), variete: String(fd.get('variete') || '').trim(), note: String(fd.get('note') || '').trim() });
        UI.gardenId = g.id; Store.save(); closeSheet(); UI.tab = 'garden'; render(); rescheduleSoon(); toast('Culture ajoutée. Vous recevrez les alertes associées.'); break;
      }
      case 'settings': {
        const s = st.settings; const t = String(fd.get('heure') || '08:00').split(':');
        s.foyer = Math.round(clampNum(fd.get('foyer'), 1, 20, 5)); s.heure = Math.min(23, Math.max(0, parseInt(t[0], 10) || 8)); s.minute = Math.min(59, Math.max(0, parseInt(t[1], 10) || 0));
        s.notifications = fd.get('notifications') === 'on'; s.alerteArrosage = fd.get('alerteArrosage') === 'on'; s.alerteLune = fd.get('alerteLune') === 'on';
        Store.save(); closeSheet(); render(true); rescheduleSoon(); toast('Réglages enregistrés.'); break;
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { if (UI.tab === 'today') render(true); rescheduleSoon(); }
  });

  /* ---------- démarrage ---------- */
  Store.load();
  Custom.loadAll();
  render();
  Web.register();
  setTimeout(() => { try { Update.run(false, true); Web.daily(); } catch (e) { /* hors ligne */ } }, 3000);
  rescheduleSoon();
  window.PotagerApp = { UI, render, H }; // utile pour les tests
})();
