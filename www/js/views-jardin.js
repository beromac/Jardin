/* Vues du jardin virtuel : carte de planche avec plan d'implantation, édition des planches et des cultures,
   plantes voisines recommandées, arrosage (classique, goutte-à-goutte, oyas), fiches imprimables. Étend l'objet Views. */
Object.assign(Views, {
  /* ---------- textes de calcul ---------- */
  segText(sg) {
    const d = sg.sp.d, n = sg.count;
    if (d === 'tipi') return `${sg.extra.tipis.length} tipi${sg.extra.tipis.length > 1 ? 's' : ''} de ${sg.sp.n} plants (${n} plants)`;
    if (d === 'poquet') return `${n} poquet${n > 1 ? 's' : ''} (${sg.rows} × ${sg.perRow})`;
    if (d === 'volee') return `environ ${n} graines (1 tous les ${sg.sp.p} cm)`;
    if (d === 'bordure') return `${n} plants le long du bord`;
    if (d === 'inter') return `${n} plants intercalés entre les pieds de ${sg.hote ? sg.hote.nom.split(' (')[0] : 'la culture voisine'}`;
    if (d === 'centre') return sg.sp.auto ? 'au centre de la zone (trop petite pour plusieurs poquets)' : 'au centre de la zone';
    if (d === 'palissade') return `${n} plants sur ${sg.rows} palissade${sg.rows > 1 ? 's' : ''} (${sg.perRow} par palissade${sg.sp.f2 ? ', de chaque côté' : ''})`;
    return `${n} plants (${sg.rows} rang${sg.rows > 1 ? 's' : ''} × ${sg.perRow})`;
  },
  spacingText(sg) {
    const d = sg.sp.d, p = sg.sp.p, r = sg.sp.r;
    if (d === 'tipi') return `1 tipi tous les ${p} cm`;
    if (d === 'volee') return `environ ${p} cm entre plants`;
    if (d === 'bordure' || d === 'inter') return `${p} cm entre plants`;
    if (d === 'centre') return 'une seule plante, centrée';
    if (d === 'poquet') return `${p} cm × ${r} cm`;
    if (d === 'palissade') return `${p} cm entre plants${sg.rows > 1 ? `, ${r} cm entre palissades` : ''}`;
    return `${p} cm sur le rang${sg.rows > 1 ? `, ${r} cm entre rangs` : ''}`;
  },
  harvestText(sg, p) {
    const c = sg.c; let t = '';
    if (isFruit(c)) return c.prod1 || '';
    const start = Logic.parseYmd(p.date); const j = Logic.joursRecolte(c, p.mode);
    if (j) t = `récolte vers le ${Logic.fmtShort(Logic.addDays(start, j))}`;
    if (c.rend && sg.aire) t += `${t ? ' · ' : ''}≈ ${Math.max(0.1, Math.round(c.rend * sg.aire * 10) / 10)} kg`.replace('.', ',');
    return t;
  },

  defaultDate() { const y = Layout.getYear(); return y === new Date().getFullYear() ? Logic.ymd(new Date()) : `${y}-04-15`; },
  yearChips(g, UI) {
    const cur = new Date().getFullYear(), ys = new Set([cur, cur + 1]);
    (g.planches || []).forEach(b => (b.cultures || []).forEach(p => { const y = Layout.yearOf(p); if (y) ys.add(y); }));
    const mx = Math.max(...ys); ys.add(mx + 1); ys.add(mx + 2); /* années à venir : rotation des cultures */
    const act = Layout.getYear(); ys.add(act);
    const cnt = {}; (g.planches || []).forEach(b => (b.cultures || []).forEach(p => { const y = Layout.yearOf(p); if (y) cnt[y] = (cnt[y] || 0) + 1; }));
    const autre = !cnt[act] && Object.keys(cnt).map(Number).sort()[0];
    const hint = autre ? `<p class="small" style="background:#fff3e0;border-radius:8px;padding:8px">Aucune culture n’est prévue en ${act} dans ce jardin : vos cultures sont en ${autre}. <button class="btn small" data-act="garden-year" data-v="${autre}">Voir ${autre}</button></p>` : '';
    return hint + `<div class="chips"><span class="small muted" style="align-self:center">Année :</span>${[...ys].sort().map(y => `<span class="chip ${y === act ? 'active' : ''}" data-act="garden-year" data-v="${y}">${y}</span>`).join('')}</div>`;
  },
  rotationBlock(g, b, forPrint) {
    const yr = Layout.getYear(), bi = Rotation.bilan(b, yr), hist = Rotation.historique(b).filter(x => x.annee < yr).slice(-3);
    const nm = c => esc(c.nom.split(' (')[0]);
    if (!bi && !hist.length) return forPrint ? '' : `<div class="reco"><div class="small"><strong>🔄 Rotation ${yr}</strong></div><p class="small muted">Première année de cette planche : notez ce que vous y cultivez et l’application proposera la suite des années suivantes (une famille ne revient pas avant 3 ans au même endroit).</p></div>`;
    let h = `<div class="reco"><div class="small"><strong>🔄 Rotation ${yr}</strong></div>`;
    if (hist.length) h += `<p class="small">Avant : ${hist.map(x => `${x.annee} ${x.cultures.map(c => c.emoji).join('')}`).join(' · ')}</p>`;
    if (bi) {
      h += `<p class="small">Groupe prévu : <b>${esc(bi.nom)}</b>${bi.source === 'zone' ? ` (zone ${esc(b.zone)} du jardin type : les zones tournent chaque année)` : bi.apres ? ` (après « ${esc(GROUPES_NOMS[bi.apres])} » en ${bi.annee})` : ''}.</p>`;
      if (bi.hors.length) h += `<p class="small">⚠️ Hors rotation conseillée cette année : ${bi.hors.map(c => c.emoji + ' ' + nm(c)).join(', ')}.</p>`;
      if (bi.propositions.length) h += forPrint ? `<p class="small">À cultiver : ${bi.propositions.slice(0, 10).map(c => c.emoji + ' ' + nm(c)).join(', ')}.</p>`
        : `<div class="chips">${bi.propositions.slice(0, 8).map(c => `<span class="chip" data-act="voisin-add" data-gid="${esc(g.id)}" data-bid="${esc(b.id)}" data-id="${esc(c.id)}">${c.emoji} ${nm(c)} ➕</span>`).join('')}</div>`;
    }
    return h + '</div>';
  },
  autresAnnees(g, b) {
    const yr = Layout.getYear(), others = (b.cultures || []).filter(p => Layout.yearOf(p) !== yr).sort((a, z) => String(a.date).localeCompare(String(z.date)));
    if (!others.length) return '';
    return `<details><summary>📅 Autres années (${others.length})</summary><ul class="list">${others.map(p => { const c = Logic.byId(p.cropId); return c ? `<li class="item" data-act="culture-edit" data-gid="${esc(g.id)}" data-bid="${esc(b.id)}" data-pid="${esc(p.id)}"><div class="emoji">${c.emoji}</div><div class="grow"><div class="title">${esc(c.nom)}</div><div class="sub">${p.mode === 'semis' ? 'Semé' : 'Planté'} le ${esc(Logic.fmtShort(Logic.parseYmd(p.date)))} ${Layout.yearOf(p)}</div></div>
      <button class="btn small" data-act="culture-edit" data-gid="${esc(g.id)}" data-bid="${esc(b.id)}" data-pid="${esc(p.id)}" aria-label="Modifier">✏️</button><button class="btn small danger" data-act="plant-del" data-gid="${esc(g.id)}" data-bid="${esc(b.id)}" data-pid="${esc(p.id)}" aria-label="Supprimer">✕</button></li>` : ''; }).join('')}</ul></details>`;
  },

  /* ---------- carte d'une planche ---------- */
  bedCard(g, b, UI) {
    const lay = Layout.compute(b);
    const explicit = (b.arrosage === 'oya' || b.arrosage === 'goutte') ? b.arrosage : null;
    const gid = esc(g.id), bid = esc(b.id);
    const mode = Irrig.modeOf(b, g), lab = b.arrosage && Irrig.MODES[b.arrosage] ? Irrig.MODES[b.arrosage].court : `Auto : ${Irrig.MODES[mode].court}`;
    let h = `<div class="card"><div class="item" style="cursor:default"><div class="grow"><strong>${esc(b.nom)}</strong><div class="sub">${num(b.largeur)} × ${num(b.longueur)} m (${num(Math.round(b.largeur * b.longueur * 10) / 10)} m²)${lay.total ? ` · ${lay.total} plants` : ''}</div></div>
      <button class="btn small" data-act="bed-edit" data-gid="${gid}" data-bid="${bid}" aria-label="Modifier la planche">✏️</button>
      <button class="btn small" data-act="print-bed" data-gid="${gid}" data-bid="${bid}" aria-label="Imprimer la planche">🖨️</button>
      <button class="btn small danger" data-act="bed-del" data-gid="${gid}" data-bid="${bid}" aria-label="Supprimer la planche">🗑️</button></div>`;
    if (b.note) h += `<p class="small muted">${esc(b.note)}</p>`;
    h += `<figure class="schema">${Schemas.planche(b, { mode: explicit, g })}<figcaption>Plan de la planche vu du dessus : les cadres pointillés sont les zones d’espace prévues autour de chaque plant${explicit ? ` ; l’arrosage (${Irrig.MODES[explicit].court.toLowerCase()}) est dessiné en bleu` : ''}.</figcaption></figure>`;
    lay.warn.forEach(w => { h += `<div class="warn small">⚠️ ${esc(w)}</div>`; });
    if (lay.segs.length || lay.bords.length) {
      h += '<ul class="list">' + lay.segs.concat(lay.bords).map(sg => {
        const p = sg.p, c = sg.c;
        return `<li class="item" data-act="culture-edit" data-gid="${gid}" data-bid="${bid}" data-pid="${esc(p.id)}"><div class="emoji">${c.emoji}</div><div class="grow"><div class="title">${esc(c.nom)}${p.variete ? " « " + esc(p.variete) + " »" : ""}${p.qte ? ' · ' + esc(p.qte) : ''}</div>
          <div class="sub"><b>${esc(Views.segText(sg))}</b></div>
          <div class="sub">${esc(DISPOS[sg.sp.d].nom)} · ${esc(Views.spacingText(sg))}${(sg.sp.d === 'bordure' || sg.sp.d === 'inter') ? '' : ` · zone de ${num(Math.round(sg.len * 100) / 100)} m`}</div>
          <div class="sub">${p.mode === 'semis' ? 'Semé' : 'Planté'} le ${esc(Logic.fmtShort(Logic.parseYmd(p.date)))}${Views.harvestText(sg, p) ? ' · ' + esc(Views.harvestText(sg, p)) : ''}</div>${p.note ? `<div class="sub">${esc(p.note)}</div>` : ''}</div>
          ${`<button class="btn small" data-act="nb-moins" data-gid="${gid}" data-bid="${bid}" data-pid="${esc(p.id)}" aria-label="Un plant de moins">−</button><button class="btn small" data-act="nb-plus" data-gid="${gid}" data-bid="${bid}" data-pid="${esc(p.id)}" aria-label="Un plant de plus">＋</button>`}
          <button class="btn small" data-act="culture-edit" data-gid="${gid}" data-bid="${bid}" data-pid="${esc(p.id)}" aria-label="Modifier la culture">✏️</button>
          <button class="btn small danger" data-act="plant-del" data-gid="${gid}" data-bid="${bid}" data-pid="${esc(p.id)}" aria-label="Supprimer la culture">✕</button></li>`;
      }).join('') + '</ul>';
      if (lay.libre > 0.05 && lay.segs.length) h += `<p class="small muted">Il reste ${num(lay.libre)} m de planche sans culture (les zones saisies ne remplissent pas toute la longueur).</p>`;
    }
    h += Views.rotationBlock(g, b) + Views.voisinsBlock(g, b) + Views.autresAnnees(g, b);
    h += `<div class="btn-row"><button class="btn small" data-act="plant-new" data-gid="${gid}" data-bid="${bid}">➕ Ajouter une culture</button>
      <button class="btn small" data-act="arrosage" data-gid="${gid}" data-bid="${bid}">💧 Arrosage : ${esc(lab)}</button></div></div>`;
    return h;
  },

  /* Plantes à ajouter pour favoriser la planche */
  voisinsBlock(g, b, forPrint) {
    const v = Layout.voisins(b, 5); if (!v.length) return '';
    const name = c => esc(c.nom.split(' (')[0]);
    return `<div class="reco"><div class="small"><strong>🤝 Plantes qui favorisent cette planche</strong></div><ul class="list">` + v.map(x =>
      `<li class="item" style="cursor:default"><div class="emoji">${x.c.emoji}</div><div class="grow"><div class="title">${name(x.c)} <span class="muted small">· ${esc(x.place)}</span></div>
        <div class="sub">S’entend bien avec ${x.bons.map(c => c.emoji + ' ' + name(c)).join(', ')}. ${esc(x.why)}</div></div>` +
      (forPrint ? '' : `<button class="btn small" data-act="voisin-add" data-gid="${esc(g.id)}" data-bid="${esc(b.id)}" data-id="${esc(x.c.id)}" aria-label="Ajouter">➕</button>`) + '</li>').join('') + '</ul></div>';
  },

  /* ---------- formulaires ---------- */
  bedEditForm(gid, bid) {
    const g = Store.get().jardins.find(x => x.id === gid), b = g && g.planches.find(x => x.id === bid); if (!b) return '';
    return `<h1>Modifier la planche</h1><form data-form="bed-edit"><input type="hidden" name="gid" value="${esc(gid)}"><input type="hidden" name="bid" value="${esc(bid)}">
      <label>Nom</label><input name="nom" value="${esc(b.nom)}" required maxlength="40">
      <label>Largeur (m)</label><input name="largeur" type="number" step="0.05" min="0.3" max="100" value="${esc(b.largeur)}" required>
      <label>Longueur (m)</label><input name="longueur" type="number" step="0.1" min="0.3" max="200" value="${esc(b.longueur)}" required>
      <label>Note</label><input name="note" value="${esc(b.note || '')}" maxlength="200">
      <p class="small muted">Le nombre de plants, le dessin et l’arrosage sont recalculés automatiquement avec les nouvelles dimensions.</p>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  gardenEditForm(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    return `<h1>Modifier le jardin</h1><form data-form="garden-edit"><input type="hidden" name="gid" value="${esc(gid)}">
      <label>Nom</label><input name="nom" value="${esc(g.nom)}" required maxlength="40">
      ${g.forme === 'libre' ? `<p class="small muted">Terrain dessiné : ${num(Shape.surface(g))} m² (le contour ne se modifie pas ; créez un nouveau jardin pour le redessiner).</p><input type="hidden" name="largeur" value="${esc(g.largeur)}"><input type="hidden" name="longueur" value="${esc(g.longueur)}">` : `<label>${g.forme === 'rond' ? 'Diamètre est-ouest (m)' : 'Largeur du terrain (m)'}</label><input name="largeur" type="number" step="0.5" min="1" max="500" value="${esc(g.largeur)}" required>
      <label>${g.forme === 'rond' ? 'Diamètre nord-sud (m)' : 'Longueur du terrain (m)'}</label><input name="longueur" type="number" step="0.5" min="1" max="500" value="${esc(g.longueur)}" required>`}
      <label>Largeur des allées entre planches (cm)</label><input name="allee" type="number" min="30" max="200" step="5" value="${Math.round((g.allee == null ? 0.5 : g.allee) * 100)}">
      <p class="small muted">30 cm minimum pour passer à pied, 50 cm confortable, 80 à 100 cm si vous utilisez une brouette. Les allées sont dessinées sur le plan.</p>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  cultureForm(gid, bid, pid) {
    const g = Store.get().jardins.find(x => x.id === gid), b = g && g.planches.find(x => x.id === bid), p = b && b.cultures.find(x => x.id === pid);
    const c = p && Logic.byId(p.cropId); if (!c) return '';
    const sp = Layout.spec(p), lay = Layout.compute(b, Layout.yearOf(p)), sg = lay.segs.concat(lay.bords).find(x => x.p.id === pid);
    const opt = Object.entries(DISPOS).map(([k, d]) => `<option value="${k}" ${sp.d === k ? 'selected' : ''}>${d.emoji} ${esc(d.nom)}${k === sp.defaut.d ? ' (conseillé)' : ''}</option>`).join('');
    const D = DISPOS[sp.d];
    return `<h1>${c.emoji} ${esc(c.nom)}${p.variete ? " « " + esc(p.variete) + " »" : ""}</h1><p class="muted small">Planche « ${esc(b.nom)} » · ${num(b.largeur)} × ${num(b.longueur)} m${sg ? ` · ${esc(Views.segText(sg))}` : ''}</p>
      <form data-form="culture-edit"><input type="hidden" name="gid" value="${esc(gid)}"><input type="hidden" name="bid" value="${esc(bid)}"><input type="hidden" name="pid" value="${esc(pid)}">
      <label>Disposition sur la planche</label><select name="dispo">${opt}</select>
      <p class="small muted">${esc(D.desc)}</p>
      <label>${esc(D.p)}</label><input name="espP" type="number" min="2" max="500" step="1" value="${p.espP ? esc(p.espP) : ''}" placeholder="${sp.defaut.p} (conseillé)">
      ${D.r ? `<label>${esc(D.r)}</label><input name="espR" type="number" min="5" max="500" step="1" value="${p.espR ? esc(p.espR) : ''}" placeholder="${sp.defaut.r || '—'} (conseillé)">` : ''}
      ${(sp.d === 'bordure' || sp.d === 'inter') ? `<label>Nombre de ${c.cat === 'aromatique' ? 'aromates' : 'fleurs / plants'} dans cette planche (vide = automatique)</label><input name="nb" type="number" min="1" max="200" step="1" value="${p.nb ? esc(p.nb) : ''}" placeholder="${sg ? sg.count : ''} (proposé)">` : `<label>Nombre de plants souhaité (vide = calcul automatique)</label><input name="nb" type="number" min="1" max="2000" step="1" value="${p.nb ? esc(p.nb) : ''}" placeholder="${sg ? sg.count : ''} (proposé)">
      <p class="small muted">Vous choisissez le nombre de plants selon vos goûts : la zone de la plante est recalculée et la planche allongée si besoin.</p>`}
      ${(sp.d === 'bordure' || sp.d === 'inter') ? '' : `<label>Longueur de la zone (m), vide = partage automatique</label><input name="lg" type="number" min="0.2" max="${esc(b.longueur)}" step="0.1" value="${p.lg ? esc(p.lg) : ''}" placeholder="auto">`}
      <label>${c.cat === 'fruit' ? 'Plantation' : 'Semis ou plantation'}</label><div class="row2"><select name="mode"><option value="semis" ${p.mode === 'semis' ? 'selected' : ''}>Semé</option><option value="plantation" ${p.mode !== 'semis' ? 'selected' : ''}>Planté</option></select><input name="date" type="date" value="${esc(p.date)}" required></div>
      <label>Variété (facultatif)</label><input name="variete" value="${esc(p.variete || '')}" placeholder="ex. Coeur de bœuf, Charlotte…" maxlength="40">
      <label>Quantité (facultatif)</label><input name="qte" value="${esc(p.qte || '')}" maxlength="40">
      <label>Note</label><input name="note" value="${esc(p.note || '')}" maxlength="200">
      <label class="check"><input type="checkbox" name="reset"> Rétablir la disposition et les espacements conseillés</label>
      <p class="small muted">Si la disposition ou les distances changent, la planche est redessinée et le nombre de plants recalculé.</p>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  planTypeForm() {
    const n = Store.get().settings.foyer;
    return `<h1>📐 Jardin type</h1><p class="muted">Le jardin est dimensionné pour couvrir l’essentiel des besoins en légumes et en fruits des personnes qui le mangent. Choisissez le nombre de personnes :</p>
      <form data-form="plantype"><label>Nombre de personnes</label>
      <div class="row2"><button class="btn" type="button" data-act="foyer-moins" aria-label="Moins">−</button><input name="n" id="plantype-n" type="number" min="1" max="20" step="1" value="${n}" data-bind="plantype-n" inputmode="numeric"><button class="btn" type="button" data-act="foyer-plus" aria-label="Plus">+</button></div>
      <label class="pick"><input type="radio" name="objectif" value="autonome" checked> 🌾 Autonome : nourrir la famille toute l’année</label><label class="pick"><input type="radio" name="objectif" value="frais"> 🥗 Plaisir : frais au quotidien (≈ 30 % des besoins)</label>
      <label>Que voulez-vous générer ? (cochez un ou plusieurs)</label>
      <div class="pick-grid"><label class="pick"><input type="checkbox" name="gt" value="potager" checked>🥕 Potager</label><label class="pick"><input type="checkbox" name="gt" value="verger">🍎 Verger</label><label class="pick"><input type="checkbox" name="gt" value="serres">🏠 Serres</label></div>
      <p class="small muted">Potager seul, verger seul, serres seules, ou n’importe quelle combinaison : tout est placé dans le même terrain.</p>
      <div class="card" id="plantype-info">${Views.planTypeInfo(n)}</div>
      <label class="check"><input type="checkbox" name="save" checked> Enregistrer ce nombre dans mes réglages</label>
      <div class="btn-row"><button class="btn primary" type="submit">Créer le jardin</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  planTypeInfo(n) {
    n = Math.min(20, Math.max(1, Math.round(Number(n) || 1)));
    const t = Logic.totaux(n);
    return `<p><strong>${n} personne${n > 1 ? 's' : ''}</strong> : environ <strong>${t.surfaceLegumes} m²</strong> de potager (≈ ${Math.round(t.surfaceLegumes * 1.4)} m² avec les allées), <strong>${t.nbArbres}</strong> arbres et petits fruitiers, soit ≈ ${t.kgLegumes} kg de légumes et ≈ ${t.kgFruits} kg de fruits par an.</p>`;
  },

  /* ---------- arrosage ---------- */
  arrosageNumbers(p, forPrint) {
    const li = a => `<ul class="${forPrint ? '' : 'tip-list'}">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
    const u = n => String(n).replace('.', ',');
    if (p.mode === 'oya') return li([
      `<b>${p.n} ${p.oya.nom}${p.n > 1 ? 's' : ''}</b> au total (${p.rangs} rang${p.rangs > 1 ? 's' : ''} de ${p.parRang}), espacés d’environ ${Math.round(p.espReel * 100)} cm, enterrés dans l’axe de chaque rang.`,
      `Chaque oya arrose un cercle d’environ ${Math.round(p.rayon * 200)} cm de diamètre (cercles bleus sur le plan).`,
      `Volume à remplir : ${u(p.volume)} L pour toute la planche. À remplir environ <b>tous les ${p.remplir} jour${p.remplir > 1 ? 's' : ''}</b> en été, tous les 7 à 15 jours au printemps.`,
      `Enterrer le pot jusqu’au col, bouchon dépassant du sol (couvrir d’une pierre ou d’un couvercle contre les moustiques), à 15-20 cm des racines des plantes.`,
      `Eau consommée : environ ${u(p.semaine)} L par semaine contre ${u(p.classiqueSemaine)} L en arrosage classique (≈ ${p.economie} L économisés).`,
      `En hiver : vider les oyas ou les retirer (le gel les fait éclater).`]);
    if (p.mode === 'goutte') return li([
      `<b>${p.lignes} ligne${p.lignes > 1 ? 's' : ''}</b> de goutte-à-goutte dans le sens de la longueur, écartées de ${Math.round(p.ecart * 100)} cm.`,
      `Goutteurs de ${p.debit} L/h tous les ${Math.round(p.esp * 100)} cm : <b>${p.goutteurs} goutteurs</b> au total (${p.parLigne} par ligne).`,
      `Environ <b>${u(p.tuyau)} m de tuyau</b> (diamètre 16 mm) avec un raccord au bout, et un tuyau collecteur sur le côté de l’arrivée d’eau (trait noir).`,
      `Arroser <b>${p.seances} fois par semaine pendant ${p.minutes} min</b> en été (≈ ${u(p.semaine)} L par semaine contre ${u(p.classiqueSemaine)} L en arrosage classique, ≈ ${p.economie} L économisés).`,
      `Matériel : filtre, réducteur de pression (1 bar environ), programmateur. Poser le tuyau puis pailler par-dessus.`]);
    return li([
      `Apporter environ <b>${p.parArrosage} L tous les ${p.interval} jours</b> en été sans pluie, soit ${u(p.arrosoirs)} arrosoir${p.arrosoirs > 1 ? 's' : ''} de 10 L (${u(p.litresM2)} L/m² par arrosage).`,
      `Consommation : environ ${u(p.semaine)} L par semaine.`,
      `Arroser au pied, jamais sur les feuilles, tôt le matin ou le soir. Un arrosage copieux et espacé vaut mieux que de petits arrosages fréquents (les racines descendent).`,
      `Pailler (5 cm de paille ou de tontes séchées) : on réduit l’arrosage de moitié. Un binage vaut deux arrosages.`]);
  },
  arrosageSheet(gid, bid) {
    const g = Store.get().jardins.find(x => x.id === gid), b = g && g.planches.find(x => x.id === bid); if (!b) return '';
    const rec = Irrig.recommend(b, g), cur = b.arrosage && Irrig.MODES[b.arrosage] ? b.arrosage : 'auto', eff = Irrig.modeOf(b, g);
    const opt = (v, titre, desc) => `<div class="card opt ${cur === v ? 'sel' : ''}" data-act="arrosage-set" data-gid="${esc(gid)}" data-bid="${esc(bid)}" data-v="${v}" role="checkbox" aria-checked="${cur === v}" tabindex="0">
      <div><strong>${cur === v ? '☑' : '☐'} ${titre}</strong>${v === rec.mode ? ' <span class="tag good">recommandé</span>' : ''}</div><div class="small muted">${desc}</div></div>`;
    const p = Irrig.plan(b, g, eff);
    const w = Irrig.plan(b, g, 'oya'), d = Irrig.plan(b, g, 'goutte'), c = Irrig.plan(b, g, 'classique');
    return `<h1>💧 Arrosage · ${esc(b.nom)}</h1><p class="muted small">${num(b.largeur)} × ${num(b.longueur)} m · besoin estimé ≈ ${p.besoin} L/m² par semaine en été sans pluie.</p>
      <div class="card"><div class="small"><strong>Conditions du jardin</strong></div>
        <label class="check"><input type="checkbox" data-act="arrosage-opt" data-gid="${esc(gid)}" data-bid="${esc(bid)}" data-k="pression" ${g.pression === false ? '' : 'checked'}> Eau sous pression disponible (robinet, pompe)</label>
        <label class="check"><input type="checkbox" data-act="arrosage-opt" data-gid="${esc(gid)}" data-bid="${esc(bid)}" data-k="eauRare" ${g.eauRare ? 'checked' : ''}> Eau rare ou chère (cuve de récupération, sécheresses)</label></div>
      <h2>🌾 Pailler : quoi, quand, combien</h2>
      ${Irrig.paillage(b).map(x => `<div class="card"><strong>${x.c.emoji} ${esc(x.c.nom.split(' (')[0])}</strong>${x.gourmande ? ' <span class="tag">gourmande en eau</span>' : ''}<div class="small">${esc(x.matiere)} · <strong>${esc(x.ep)}</strong></div><div class="small muted">${esc(x.quand)}. ${esc(x.note)}</div></div>`).join('') || '<p class="muted small">Ajoutez des cultures à la planche pour obtenir des conseils de paillage.</p>'}
      <h2>💧 Autres économies d’eau</h2>
      <ul class="tip-list">${Irrig.economies(b).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      ${g.pression === false ? `<div class="card"><strong>🛢️ Goutte-à-goutte par gravité (sans eau courante)</strong><div class="small">Pour cette planche : ≈ ${Irrig.gravite(b).semaine} L par semaine, soit une cuve d’au moins ${Irrig.gravite(b).litresCuve} L. ${esc(Irrig.gravite(b).note)}</div><div class="small muted">Plan et notice pas à pas : onglet Plans › « Goutte-à-goutte par gravité ».</div></div>` : ''}
      <h2>Mode recommandé : ${Irrig.MODES[rec.mode].emoji} ${esc(Irrig.MODES[rec.mode].nom)}</h2>
      <ul class="tip-list">${rec.raisons.map(r => `<li>${esc(r)}</li>`).join('') || '<li>Aucune contrainte particulière : les trois modes conviennent.</li>'}</ul>
      <h2>Cocher le mode choisi</h2>
      ${opt('auto', '🔄 Automatique', 'Suivre la recommandation (' + esc(Irrig.MODES[rec.mode].court) + ') et la mettre à jour quand les cultures ou les dimensions changent.')}
      ${opt('oya', '🏺 Utiliser des oyas', 'Pots en terre cuite poreuse enterrés. Nombre, taille et emplacements calculés et dessinés sur le plan.')}
      ${opt('goutte', '💧 Goutte-à-goutte', 'Lignes et goutteurs calculés, durée d’arrosage et matériel.')}
      ${opt('classique', '🚿 Arrosage classique', 'Arrosoir ou tuyau : quantité et rythme conseillés.')}
      <h2>${Irrig.MODES[eff].emoji} ${esc(Irrig.MODES[eff].nom)} pour cette planche</h2>
      <figure class="schema">${Schemas.planche(b, { mode: eff, g })}<figcaption>${eff === 'oya' ? 'Les oyas (points bruns) et leur zone d’action (cercles bleus) sont placés automatiquement.' : eff === 'goutte' ? 'Lignes bleues et goutteurs (points) ; le trait noir est le collecteur côté arrivée d’eau.' : 'Arrosage manuel au pied des plantes : pas de matériel à poser.'}</figcaption></figure>
      ${Views.arrosageNumbers(p)}
      <h2>Comparaison par semaine</h2>
      <div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr><th style="text-align:left">Mode</th><th>Eau</th><th>Économie</th></tr></thead><tbody>
        <tr><td style="text-align:left">🚿 Classique</td><td>${c.semaine} L</td><td>—</td></tr>
        <tr><td style="text-align:left">💧 Goutte-à-goutte</td><td>${d.semaine} L</td><td>${d.economie} L</td></tr>
        <tr><td style="text-align:left">🏺 Oyas (${w.n})</td><td>${w.semaine} L</td><td>${w.economie} L</td></tr></tbody></table></div>
      <p class="small muted">Ce sont des repères pour un sol moyen en été tempéré, à ajuster : on vérifie toujours l’humidité en enfonçant un doigt à 5 cm.</p>
      <div class="btn-row"><button class="btn" data-act="print-bed" data-gid="${esc(gid)}" data-bid="${esc(bid)}">🖨️ Imprimer la planche</button><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  },
  arrosageResume(g) {
    if (!(g.planches || []).length) return '';
    const t = Irrig.totaux(g);
    const rows = t.beds.map(({ b, p }) => `<tr><td style="text-align:left">${esc(b.nom)}</td><td style="text-align:left">${Irrig.MODES[p.mode].emoji} ${esc(Irrig.MODES[p.mode].court)}${b.arrosage && Irrig.MODES[b.arrosage] ? '' : ' (auto)'}</td><td style="text-align:left">${p.mode === 'oya' ? p.n + ' oya' + (p.n > 1 ? 's' : '') : p.mode === 'goutte' ? p.goutteurs + ' goutteurs · ' + String(p.tuyau).replace('.', ',') + ' m' : p.parArrosage + ' L / ' + p.interval + ' j'}</td></tr>`).join('');
    const mat = [];
    if (t.nbOyas) mat.push(`${t.nbOyas} oya${t.nbOyas > 1 ? 's' : ''} (${['petit', 'moyen', 'grand'].filter(k => t.oyas[k]).map(k => t.oyas[k] + ' × ' + Irrig.OYAS[k].litres + ' L').join(', ')})`);
    if (t.tuyau) mat.push(`${t.tuyau} m de tuyau goutte-à-goutte et ${t.goutteurs} goutteurs, filtre, réducteur de pression, programmateur`);
    return `<div class="card"><strong>💧 Arrosage du jardin</strong>
      <div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr><th style="text-align:left">Planche</th><th style="text-align:left">Mode</th><th style="text-align:left">À prévoir</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="small">${mat.length ? '<b>Matériel :</b> ' + esc(mat.join(' ; ')) + '.<br>' : ''}<b>Eau :</b> environ ${t.semaine} L par semaine en été${t.economie ? ` au lieu de ${t.classiqueSemaine} L en arrosage classique (≈ ${t.economie} L économisés)` : ''}.</p></div>`;
  },

  /* ---------- impression ---------- */
  bedPrintBody(g, b) {
    const lay = Layout.compute(b), mode = Irrig.modeOf(b, g), p = Irrig.plan(b, g, mode);
    const explicit = (b.arrosage === 'oya' || b.arrosage === 'goutte') ? b.arrosage : null;
    const rows = lay.segs.concat(lay.bords).map(sg => `<tr><td>${sg.c.emoji} ${esc(sg.c.nom)}</td><td>${esc(DISPOS[sg.sp.d].nom)}<br>${esc(Views.spacingText(sg))}${(sg.sp.d === 'bordure' || sg.sp.d === 'inter') ? '' : '<br>zone de ' + num(Math.round(sg.len * 100) / 100) + ' m'}</td><td><b>${esc(Views.segText(sg))}</b></td><td>${sg.p.mode === 'semis' ? 'Semé' : 'Planté'} le ${esc(Logic.fmtShort(Logic.parseYmd(sg.p.date)))}${Views.harvestText(sg, sg.p) ? '<br>' + esc(Views.harvestText(sg, sg.p)) : ''}</td></tr>`).join('');
    const rot = Views.rotationBlock(g, b, true);
    return `<p class="small">${num(b.largeur)} × ${num(b.longueur)} m, soit ${num(Math.round(b.largeur * b.longueur * 10) / 10)} m² · ${lay.total} plants au total${b.note ? ' · ' + esc(b.note) : ''}</p>
      <h2>Plan d’implantation</h2>${Schemas.planche(b, { mode: explicit, g })}
      <p class="small muted">Cadres pointillés : zone d’espace prévue autour de chaque plant. Cotes : distance sur le rang et entre rangs.</p>
      ${rows ? `<h2>Récapitulatif des cultures</h2><table class="cal" style="min-width:0;width:100%"><thead><tr><th>Culture</th><th>Disposition et espacement</th><th>Nombre</th><th>Dates et récolte</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="muted">Aucune culture dans cette planche.</p>'}
      ${lay.warn.length ? `<h2>À vérifier</h2><ul>${lay.warn.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
      ${Views.voisinsBlock(g, b, true) ? `<h2>Recommandations de voisinage</h2>${Views.voisinsBlock(g, b, true)}` : ''}
      ${rot ? '<h2>Rotation des cultures</h2>' + rot : ''}
      <h2>Arrosage : ${Irrig.MODES[mode].emoji} ${esc(Irrig.MODES[mode].nom)}</h2>${Views.arrosageNumbers(p, true)}`;
  },
  printBed(gid, bid) {
    const g = Store.get().jardins.find(x => x.id === gid), b = g && g.planches.find(x => x.id === bid); if (!b) return '';
    return `<div class="sheet-page"><h1>Planche : ${esc(b.nom)}</h1><p class="small muted">Jardin : ${esc(g.nom)} · année ${Layout.getYear()}</p>${Views.bedPrintBody(g, b)}${Views.printFooter()}</div>`;
  },
  printGarden(gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    const t = Logic.totaux(Store.get().settings.foyer);
    let h = `<div class="sheet-page"><h1>Jardin : ${esc(g.nom)}</h1><p class="small">${num(g.largeur)} × ${num(g.longueur)} m (${num(Math.round(g.largeur * g.longueur))} m²) · ${(g.planches || []).length} planche${(g.planches || []).length > 1 ? 's' : ''} · pour ${Store.get().settings.foyer} personnes</p>
      ${Views.planSVG(g)}
      ${Views.arrosageResume(g)}
      <h2>Planches</h2><ul>${(g.planches || []).map(b => { const l = Layout.compute(b); return `<li><b>${esc(b.nom)}</b> : ${num(b.largeur)} × ${num(b.longueur)} m, ${l.total} plants${l.segs.length ? ' (' + esc(l.segs.map(s => s.c.nom.split(' (')[0]).join(', ')) + ')' : ''}</li>`; }).join('')}</ul>
      <p class="small muted">Besoin du foyer : environ ${t.surfaceLegumes} m² de potager et ${t.nbArbres} arbres et petits fruitiers.</p>${Views.printFooter()}</div>`;
    for (const b of g.planches || []) h += `<div class="sheet-page"><h1>Planche : ${esc(b.nom)}</h1><p class="small muted">Jardin : ${esc(g.nom)} · année ${Layout.getYear()}</p>${Views.bedPrintBody(g, b)}${Views.printFooter()}</div>`;
    return h;
  }
});
