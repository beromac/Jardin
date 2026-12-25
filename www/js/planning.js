/* Planning du jardin : tâches de création (tracé, sol, construction des planches et modules) puis semis, plantations,
   suivi et premières récoltes, classés mois par mois à partir du mois de départ choisi. */
const Planning = (() => {
  const pad = n => String(n).padStart(2, '0');
  const moisAnnee = (y, m) => `${MOIS_NOMS[m - 1]} ${y}`;

  /** Tâches de création, datées dans le mois de départ (stockées dans le jardin). */
  function setup(g, d) {
    const y = d.year, m = d.month, D = day => `${y}-${pad(m)}-${pad(Math.min(28, day))}`;
    const out = []; const add = (day, titre, detail) => out.push({ key: `setup|${g.id}|${out.length}`, date: D(day), titre, detail });
    const pl = (g.planches || []).filter(b => b.type !== 'carre'), ca = (g.planches || []).filter(b => b.type === 'carre');
    const mods = g.modules || [];
    add(1, '📐 Délimiter le terrain et tracer les allées', `Piquets et cordeau d’après le plan du jardin : ${(g.planches || []).length + mods.length} éléments, allées de ${Math.round((g.allee || 0.5) * 100)} cm. Gardez les allées pour la récolte sans piétiner les planches.`);
    add(4, '🌱 Préparer le sol', 'Ôter les herbes, ameublir sans retourner (grelinette), apporter 3 à 5 kg de compost mûr par m², puis pailler les allées.');
    if (pl.length || ca.length) add(8, `🧱 Monter ${[pl.length ? pl.length + ' planche' + (pl.length > 1 ? 's' : '') : '', ca.length ? ca.length + ' carré' + (ca.length > 1 ? 's' : '') : ''].filter(Boolean).join(' et ')}`, 'Largeur 1,2 m maximum pour atteindre le milieu. Carrés surélevés : voir le plan de fabrication dans Perma.');
    mods.forEach((mo, i) => { const t = HYDRO_BY[mo.mod]; if (!t) return; const f = FAB.find(x => x.id === t.fab);
      add(10 + i, `${t.emoji.slice(0, 2)} Construire : ${mo.nom}`, `${mo.largeur} × ${mo.longueur} m${f ? ` · plan détaillé : Perma › ${f.nom}` : ''}.`); });
    add(16 + Math.min(mods.length, 4), '💧 Installer l’arrosage', 'Récupérateur d’eau de pluie, oyas ou goutte-à-goutte selon les planches (voir le bouton Arrosage de chaque planche).');
    add(22, '🛒 Préparer graines et plants', 'Faites le point sur vos graines gardées et commandez ce qui manque (variétés anciennes, non traitées).');
    mods.filter(mo => (mo.plants || []).length).forEach((mo, i) => { const t = HYDRO_BY[mo.mod];
      add(24 + Math.min(i, 3), `${t.emoji.slice(0, 2)} Mettre en culture : ${mo.nom}`, mo.plants.map(p => { const c = Logic.byId(p.cropId); return c ? `${c.emoji} ${c.nom.split(' (')[0]} ×${p.n}` : ''; }).join(', ')); });
    return out;
  }

  /** Toutes les tâches du planning (création + semis, plantation, suivi, 1re récolte) sur 12 mois. */
  function items(g, state) {
    const st = state || Store.get(), faits = st.faits || {};
    const d0 = g.debut ? new Date(g.debut.year, g.debut.month - 1, 1, 12) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    const to = new Date(d0.getFullYear() + 1, d0.getMonth(), 0, 12);
    const out = [];
    (g.setup || []).forEach(t => out.push({ date: Logic.parseYmd(t.date), kind: 'creation', key: t.key, title: t.titre, detail: t.detail, fait: !!faits[t.key] }));
    for (const b of g.planches || []) for (const p of b.cultures || []) {
      const c = Logic.byId(p.cropId); if (!c) continue;
      const start = Logic.parseYmd(p.date);
      if (start >= d0 && start <= to) { const k = `${p.id}|start`; out.push({ date: start, kind: p.mode === 'semis' ? 'semis' : 'plantation', key: k, title: `${c.emoji} ${p.mode === 'semis' ? 'Semer' : 'Planter'} : ${c.nom}`, detail: `${b.nom}${p.qte ? ' · ' + p.qte : ''}`, fait: !!faits[k] }); }
      for (const t of Logic.tachesPlanting(p, st.settings, d0, to)) {
        if (t.kind === 'arrosage') continue;
        if (t.kind === 'recolte' && !/r0$/.test(t.key)) continue;
        out.push({ date: t.date, kind: t.kind, key: t.key, title: t.title, detail: `${b.nom} · ${t.detail}`, fait: !!faits[t.key] });
      }
    }
    return out.sort((a, z) => a.date - z.date);
  }
  return { setup, items, moisAnnee };
})();

Object.assign(Views, {
  planning(g, forPrint) {
    const list = Planning.items(g); const h0 = g.debut ? `Départ du jardin : ${Planning.moisAnnee(g.debut.year, g.debut.month)}.` : 'Planning des 12 prochains mois.';
    if (!list.length) return `<p class="muted">Aucune tâche : ajoutez des cultures dans les planches pour voir le planning.</p>`;
    const total = list.length, fait = list.filter(t => t.fait).length;
    let h = `<p class="small muted">${h0} ${total} tâches, ${fait} faites. Cochez au fur et à mesure : le planning se met à jour avec le calendrier lunaire et vos dates de semis.</p>`;
    let cur = '';
    for (const t of list) {
      const k = `${t.date.getFullYear()}-${t.date.getMonth()}`;
      if (k !== cur) { if (cur) h += '</ul>'; cur = k; h += `<h2>${esc(MOIS_NOMS[t.date.getMonth()])} ${t.date.getFullYear()}</h2><ul class="list">`; }
      h += `<li class="task">${forPrint ? '☐' : `<input type="checkbox" data-act="task-done" data-key="${esc(t.key)}" ${t.fait ? 'checked' : ''} aria-label="Fait">`}<div class="grow"><div class="title" ${t.fait ? 'style="text-decoration:line-through;opacity:.6"' : ''}>${esc(t.title)}</div><div class="sub"><b>${esc(Logic.fmtShort(t.date))}</b> · ${esc(t.detail || '')}</div></div></li>`;
    }
    return h + '</ul>';
  },
  planningSheet(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '<p>Jardin introuvable.</p>';
    return `<div class="btn-row"><button class="btn primary" data-act="print-planning" data-gid="${esc(gid)}">🖨️ Imprimer</button><button class="btn" data-act="sheet-close">Fermer</button></div><h1>📋 Planning : ${esc(g.nom)}</h1>${Views.planning(g)}`;
  },
  printPlanning(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    return `<div class="sheet-page"><h1>Planning : ${esc(g.nom)}</h1>${Views.planning(g, true)}${Views.printFooter()}</div>`;
  }
});

/* Bouton « Planning » dans la fiche du jardin */
(() => {
  const old = Views.garden;
  Views.garden = function (UI) {
    const h = old.call(this, UI); const st = Store.get(); const g = st.jardins.length && (st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0]);
    if (!g) return h;
    const a = h.indexOf('<h2>🧱 Planches</h2>'); if (a < 0) return h;
    const nb = Planning.items(g).filter(t => !t.fait).length;
    return h.slice(0, a) + `<div class="card"><div class="btn-row" style="align-items:center"><div class="grow"><strong>📋 Planning du jardin</strong><div class="small muted">${g.debut ? 'Départ : ' + esc(Planning.moisAnnee(g.debut.year, g.debut.month)) + ' · ' : ''}${nb} tâches à faire sur 12 mois</div></div><button class="btn primary small" data-act="planning" data-gid="${esc(g.id)}">Voir</button></div></div>` + h.slice(a);
  };
})();
