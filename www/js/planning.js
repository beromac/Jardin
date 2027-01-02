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
    mods.filter(mo => (mo.plants || []).length).forEach((mo, i) => { const t = HYDRO_BY[mo.mod]; if (!t) return;
      add(24 + Math.min(i, 3), `${t.emoji.slice(0, 2)} Mettre en culture : ${mo.nom}`, mo.plants.map(p => { const c = Logic.byId(p.cropId); return c ? `${c.emoji} ${c.nom.split(' (')[0]} ×${p.n}` : ''; }).join(', ')); });
    return out;
  }

  /** Tâches à faire AVANT la plantation : semis sous abri, levée, repiquage, endurcissement, pré-germination. */
  function avant(p, c, b, faits, today) {
    const out = [], plant = Logic.parseYmd(p.date); if (p.mode !== 'plantation') return out;
    const tab = (typeof GRAINES !== 'undefined' && GRAINES.germination.table.find(r => r.id === c.id)) || null;
    const temp = tab ? tab.t : '18 à 22 °C', levee = tab ? Math.max(3, parseInt(String(tab.j).replace(/[^\d]/g, ''), 10) || 8) : 8;
    const nom = `${c.emoji} ${c.nom}`, lieu = b.nom;
    const push = (date, kind, k, title, detail) => { let d = date, d2 = detail; if (d < today) { d = today; d2 += ' (date idéale dépassée : faites-le dès que possible, ou achetez des plants)'; } out.push({ date: d, kind, key: `${p.id}|${k}`, title, detail: d2, fait: !!faits[`${p.id}|${k}`] }); return d; };
    if (Planning.maison(c)) {
      const sem = push(Logic.addDays(plant, -7 * (SEM_AVANT[c.id] || 6)), 'germination', 'sem', `🌱 Semer sous abri : ${nom}`, `${lieu} · ${(c.sa && c.sa.length) ? '' : 'à faire germer vous-même (sinon acheter des plants) · '}${temp}, terreau fin, ${GERM_METHODES[1].etapes[2].toLowerCase()} Lumière dès la levée.`);
      push(Logic.addDays(sem, levee), 'germination', 'lev', `👀 Vérifier la levée : ${nom}`, `Mettre en pleine lumière, aérer, arroser en brumisant. Levée en ${tab ? tab.j : '5 à 10 jours'}.`);
      if (REPIQUE.test(c.id)) { const rep = Logic.addDays(sem, 21); if (rep < Logic.addDays(plant, -12)) push(rep, 'germination', 'rep', `🪴 Repiquer en godet : ${nom}`, 'Quand 2 vraies feuilles sont sorties : soulever à la cuillère, tenir par une feuille, enterrer jusqu’aux premières feuilles dans un godet de 8 à 10 cm.'); }
      push(Logic.addDays(plant, -10), 'germination', 'end', `🌤️ Endurcir (acclimater) : ${nom}`, 'Sortir les plants 2 h à l’ombre, allonger chaque jour jusqu’à laisser dehors la nuit : 7 à 10 jours avant la plantation.');
    } else if (c.id === 'pomme-de-terre') {
      push(Logic.addDays(plant, -35), 'germination', 'pre', `🥔 Pré-germer : ${nom}`, 'Poser les plants en une couche dans des caisses claires, 10–15 °C, hors gel : germes courts et violets au bout de 4 à 5 semaines.');
    } else if (c.id === 'patate-douce') {
      push(Logic.addDays(plant, -56), 'germination', 'pre', `🍠 Faire germer les slips : ${nom}`, 'Poser les tubercules à moitié enterrés dans du sable humide à 25 °C ; détacher les pousses (slips) de 15 cm et les mettre à racines dans l’eau.');
    }
    return out;
  }

  /** Toutes les tâches du planning (création + semis, plantation, suivi, 1re récolte) sur 12 mois. */
  function items(g, state) {
    const st = state || Store.get(), faits = st.faits || {};
    const d0 = g.debut ? new Date(g.debut.year, g.debut.month - 1, 1, 12) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    const to = new Date(d0.getFullYear() + 1, d0.getMonth(), 0, 12);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    const out = [];
    (g.setup || []).forEach(t => out.push({ date: Logic.parseYmd(t.date), kind: 'creation', key: t.key, title: t.titre, detail: t.detail, fait: !!faits[t.key] }));
    for (const b of g.planches || []) for (const p of b.cultures || []) {
      const c0 = Logic.byId(p.cropId); if (!c0) continue;
      const c = p.variete ? Object.assign({}, c0, { nom: c0.nom + ' « ' + p.variete + ' »' }) : c0;
      const start = Logic.parseYmd(p.date);
      if (start >= d0 && start <= to) avant(p, c, b, faits, today).forEach(t => out.push(t));
      if (start >= d0 && start <= to) { const k = `${p.id}|start`; out.push({ date: start, kind: p.mode === 'semis' ? 'semis' : 'plantation', key: k, title: `${c.emoji} ${p.mode === 'semis' ? 'Semer' : 'Planter'} : ${c.nom}`, detail: `${b.nom}${p.qte ? ' · ' + p.qte : ''}`, fait: !!faits[k] }); }
      for (const t of Logic.tachesPlanting(p, st.settings, d0, to)) {
        if (t.kind === 'arrosage') continue;
        if (t.kind === 'recolte' && !/r0$/.test(t.key)) continue;
        out.push({ date: t.date, kind: t.kind, key: t.key, title: p.variete ? String(t.title).replace(c0.nom, c.nom) : t.title, detail: `${b.nom} · ${t.detail}`, fait: !!faits[t.key] });
      }
    }
    for (const b of g.planches || []) for (const ev of b.engrais || []) {
      const e = ENGRAIS_VERTS.find(x => x.id === ev.id); if (!e) continue; const d = Logic.parseYmd(ev.date), f = EV.fin(e, ev.date), nom = `${ev.emoji} ${ev.nom}`;
      const mk = (date, k, title, detail) => { const key = `ev|${b.id}|${ev.date}|${k}`; if (date >= d0 && date <= to) out.push({ date, kind: 'engrais', key, title, detail: `${b.nom} · ${detail}`, fait: !!faits[key] }); };
      mk(d, 's', `🌱 Semer l’engrais vert : ${nom}`, `${e.dose}, ${e.prof}. Griffer, semer à la volée, tasser et arroser si sec.`);
      mk(Logic.addDays(d, 14), 'l', `👀 Contrôler la levée : ${nom}`, 'Ressemer les zones nues ; garder le sol légèrement humide.');
      mk(f, 'f', `✂️ Faucher l’engrais vert : ${nom}`, e.fauche);
    }
    /* semis et plantations des serres, haies et autres structures (dates idéales), à cocher comme les autres tâches */
    if (Planning.previsionnel) Planning.previsionnel(g).filter(r => r.mod).forEach(r => {
      if (r.date < d0 || r.date > to) return; const key = `prev|${r.mod}|${r.c.id}|${r.kind}`;
      const T = { abri: ['germination', '🌱 Semer sous abri'], place: ['semis', '🌾 Semer en place'], plant: ['plantation', '🪴 Planter'] }[r.kind];
      out.push({ date: r.date < today && r.kind !== 'plant' ? today : r.date, kind: T[0], key, title: `${T[1]} : ${r.c.emoji} ${r.c.nom}`, detail: `${r.lieu} · ${r.n} plant${r.n > 1 ? 's' : ''}${r.graines ? ' · ≈ ' + r.graines + ' graines' : ''}${r.kind === 'abri' && !(r.c.sa || []).length ? ' · à faire germer vous-même' : ''}`, fait: !!faits[key] });
    });
    (g.setup || []).filter(t => /Mettre en culture/.test(t.titre)).forEach((t, i) => {
      const k = `${t.key}|sem`, d = Logic.addDays(Logic.parseYmd(t.date), -21);
      out.push({ date: d < today ? today : d, kind: 'germination', key: k, title: '🧊 Semer en cubes de laine de roche ou de coco', detail: `Pour ${t.titre.replace('Mettre en culture : ', '')} : ${t.detail}. Repiquer dans les paniers quand les racines sortent du cube.`, fait: !!faits[k] });
    });
    return out.sort((a, z) => a.date - z.date);
  }
  /** Plante qu'on peut faire germer soi-même avant la plantation (semis sous abri) */
  const maison = c => !!c && c.id !== 'pomme-de-terre' && c.id !== 'patate-douce' && c.cat !== 'fruit' && !(typeof isFruit === 'function' && isFruit(c)) && (((c.sa || []).length > 0) || ((c.st || []).length > 0));
  return { setup, items, avant, moisAnnee, maison };
})();

Object.assign(Views, {
  planning(g, forPrint) {
    const list = Planning.items(g); const h0 = g.debut ? `Départ du jardin : ${Planning.moisAnnee(g.debut.year, g.debut.month)}.` : 'Planning des 12 prochains mois.';
    if (!list.length) return `<p class="muted">Aucune tâche : ajoutez des cultures dans les planches pour voir le planning.</p>`;
    const total = list.length, fait = list.filter(t => t.fait).length;
    let h = `<p class="small muted">${h0} ${total} tâches, ${fait} faites. Cochez au fur et à mesure : le planning se met à jour avec le calendrier lunaire et vos dates de semis.</p>`;
    let cur = ''; let shown = 0;
    for (const t of list) {
      const k = `${t.date.getFullYear()}-${t.date.getMonth()}`;
      if (k !== cur) { if (cur) h += '</ul>'; cur = k; const av = g.debut && (t.date.getFullYear() * 12 + t.date.getMonth()) < (g.debut.year * 12 + g.debut.month - 1); h += `<h2>${esc(MOIS_NOMS[t.date.getMonth()])} ${t.date.getFullYear()}${av ? ' · 🪴 avant le départ du jardin' : ''}</h2>${av && !shown++ ? '<p class="small muted">Préparation des plants : semis sous abri, levée, repiquage et endurcissement pour que tout soit prêt à planter dès le départ.</p>' : ''}<ul class="list">`; }
      h += `<li class="task">${forPrint ? '☐' : `<input type="checkbox" data-act="task-done" data-key="${esc(t.key)}" ${t.fait ? 'checked' : ''} aria-label="Fait">`}<div class="grow"><div class="title" ${t.fait ? 'style="text-decoration:line-through;opacity:.6"' : ''}>${esc(t.title)}</div><div class="sub"><b>${esc(Logic.fmtShort(t.date))}</b> · ${esc(t.detail || '')}</div></div></li>`;
    }
    return h + '</ul>';
  },
  planningSheet(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '<p>Jardin introuvable.</p>';
    return `<div class="btn-row"><button class="btn primary" data-act="print-planning" data-gid="${esc(gid)}">🖨️ Imprimer</button><button class="btn primary" data-act="print-planning-rv" data-gid="${esc(gid)}">📄 Recto-verso A4</button><button class="btn" data-act="germ-guide">🌱 Guide germination</button><button class="btn" data-act="sheet-close">Fermer</button></div><h1>📋 Planning : ${esc(g.nom)}</h1>${Views.planning(g)}`;
  },
  /** Planning A4 recto-verso : recto = fabrication du jardin + semis, verso = plantations + récoltes (une page par face, plusieurs feuilles si besoin). */
  printPlanningRV(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    const all = Planning.items(g);
    const RECTO = ['creation', 'germination', 'semis', 'engrais'], VERSO = ['plantation', 'recolte'], MAXR = 44;
    const lieu = t => { const d = String(t.detail || '').split(' · ')[0]; return d.length <= 26 && !/[.:;]/.test(d) ? d : ''; };
    const fmt = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    /* découpe en pages : un titre de mois compte pour une ligne */
    const pagesOf = list => {
      const pages = []; let cur = [], n = 0, mois = '';
      for (const t of list) {
        const k = `${t.date.getFullYear()}-${t.date.getMonth()}`; const head = k !== mois ? 1 : 0;
        if (n + 1 + head > MAXR) { pages.push(cur); cur = []; n = 0; mois = ''; }
        const h2 = k !== mois ? 1 : 0; if (h2) { cur.push({ head: `${MOIS_NOMS[t.date.getMonth()]} ${t.date.getFullYear()}` }); n++; mois = k; }
        cur.push(t); n++;
      }
      if (cur.length) pages.push(cur); return pages;
    };
    const rows = page => `<table class="plrv"><tbody>${page.map(t => t.head ? `<tr class="pm"><td colspan="4">${esc(t.head)}</td></tr>` : `<tr><td class="c">☐</td><td class="d">${fmt(t.date)}</td><td>${esc(t.title)}</td><td class="l">${esc(lieu(t))}</td></tr>`).join('')}</tbody></table>`;
    const R = pagesOf(all.filter(t => RECTO.includes(t.kind))), V = pagesOf(all.filter(t => VERSO.includes(t.kind)));
    const nb = Math.max(1, R.length, V.length);
    const pl = (g.planches || []).filter(b => b.type !== 'carre').length, ca = (g.planches || []).filter(b => b.type === 'carre').length, mo = (g.modules || []).length;
    const resume = `${g.largeur || '?'} × ${g.longueur || '?'} m · ${[pl ? pl + ' planche' + (pl > 1 ? 's' : '') : '', ca ? ca + ' carré' + (ca > 1 ? 's' : '') : '', mo ? mo + ' structure' + (mo > 1 ? 's' : '') : ''].filter(Boolean).join(', ') || 'aucune planche'} · allées ${Math.round((g.allee || 0.5) * 100)} cm${g.debut ? ' · départ ' + Planning.moisAnnee(g.debut.year, g.debut.month) : ''}`;
    let out = '';
    for (let i = 0; i < nb; i++) {
      const tag = nb > 1 ? ` (feuille ${i + 1}/${nb})` : '';
      out += `<div class="sheet-page pl-page"><h1>🧱 Planning : ${esc(g.nom)}</h1><p class="small muted">${esc(resume)}</p><h2>RECTO · Fabrication du jardin et semis${tag}</h2>${R[i] ? rows(R[i]) : '<p class="muted small">Rien à noter sur cette face.</p>'}<p class="small muted pl-foot">Imprimer en recto-verso (retournement sur le bord long). Au dos : plantations et récoltes.</p></div>`;
      out += `<div class="sheet-page pl-page"><h1>🌿 Planning : ${esc(g.nom)}</h1><p class="small muted">${esc(resume)}</p><h2>VERSO · Plantations et récoltes${tag}</h2>${V[i] ? rows(V[i]) : '<p class="muted small">Rien à noter sur cette face.</p>'}<p class="small muted pl-foot">Récolte : date de première récolte estimée.</p></div>`;
    }
    return out;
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
