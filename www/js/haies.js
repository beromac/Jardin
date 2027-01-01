/* Modification des serres et structures (taille, plantes ⭐ adaptées / 🤝 compatibles) + haies fruitières en limite du terrain. */
(() => {
  const nm = c => c.nom.split(' (')[0];
  const names = a => a.slice(0, 3).map(c => nm(c).toLowerCase()).join(', ');
  const FREE = new Set(['serre', 'perma']);     // structures dont on peut changer la taille et choisir toutes les plantes

  /* Remarque de voisinage d'une plante avec celles déjà présentes */
  function voisinage(id, present) {
    const bon = [], mal = [];
    for (const k of present) { if (k === id) continue; const c = Logic.byId(k); if (!c) continue; const r = Rel.relation(id, k); if (r === '+') bon.push(c); else if (r === '-') mal.push(c); }
    return { bon, mal, txt: mal.length ? `⛔ à éviter avec ${names(mal)}` : bon.length ? `🤝 s’associe bien avec ${names(bon)}` : '' };
  }
  Hydro.voisinage = voisinage;

  Views.moduleForm = function (gid, mid) {
    const g = Store.get().jardins.find(x => x.id === gid), m = g && (g.modules || []).find(x => x.id === mid); if (!m) return '<p>Module introuvable.</p>';
    const t = HYDRO_BY[m.mod], cur = Object.fromEntries((m.plants || []).map(p => [p.cropId, p.n]));
    const present = Object.keys(cur).filter(k => cur[k] > 0), free = true, cap = m.capOver || t.cap;
    const adapt = new Set(t.plantes);
    const rows = present.map(id => { const c = Logic.byId(id); if (!c) return ''; const v = voisinage(id, present);
      return `<div class="btn-row" style="flex-wrap:nowrap;align-items:center"><span style="flex:1">${adapt.has(id) ? '⭐ ' : ''}${c.emoji} ${esc(nm(c))}${v.txt ? `<div class="small muted">${esc(v.txt)}</div>` : ''}</span><input style="width:90px" type="number" min="0" max="500" name="n_${esc(id)}" value="${esc(cur[id])}"></div>`; }).join('');
    const opt = id => { const c = Logic.byId(id); if (!c || present.includes(id)) return ''; const v = voisinage(id, present); return `<option value="${esc(id)}">${adapt.has(id) ? '⭐ ' : ''}${v.mal.length ? '⛔ ' : v.bon.length ? '🤝 ' : ''}${c.emoji} ${esc(nm(c))}</option>`; };
    const others = t.cap ? CROPS.filter(c => !adapt.has(c.id) && !c.soin && !c.deco).map(c => c.id) : [];
    const selAdd = t.cap ? `<label>➕ Ajouter une plante</label><div class="btn-row" style="flex-wrap:nowrap"><select name="addc" style="flex:1"><option value="">— choisir —</option>
        <optgroup label="⭐ Adaptées à ${esc(t.nom.split(' (')[0])}">${t.plantes.map(opt).join('')}</optgroup>
        ${others.length ? `<optgroup label="Autres plantes (possibles, moins adaptées à ce style)">${others.map(opt).join('')}</optgroup>` : ''}</select>
        <input style="width:80px" type="number" min="1" max="500" name="addn" value="4" aria-label="Nombre de plants"></div>
      <p class="small muted">⭐ convient à ce style · 🤝 s’associe bien avec ce qui est déjà planté · ⛔ à éviter à côté.</p>` : '';
    return `<h1>Modifier : ${esc(m.nom)}</h1><form data-form="mod"><input type="hidden" name="gid" value="${esc(gid)}"><input type="hidden" name="mid" value="${esc(mid)}">
      <label>Nom</label><input name="nom" value="${esc(m.nom)}" maxlength="40" required>
      ${free ? `<div class="btn-row" style="flex-wrap:nowrap"><div style="flex:1"><label>Largeur (m)</label><input name="largeur" type="number" step="0.1" min="0.5" max="100" value="${esc(m.largeur)}"></div><div style="flex:1"><label>Longueur (m)</label><input name="longueur" type="number" step="0.1" min="0.5" max="200" value="${esc(m.longueur)}" ${m.cote ? 'readonly' : ''}></div></div>${m.cote ? '<p class="small muted">Longueur ajustée automatiquement au côté du terrain.</p>' : ''}` : ''}
      ${m.mod === 'haie' ? `<label>Placement</label><select name="cote">${[['', 'Libre (dans le terrain)'], ['N', 'En limite nord'], ['E', 'En limite est'], ['S', 'En limite sud'], ['O', 'En limite ouest']].map(([v, l]) => `<option value="${v}" ${(m.cote || '') === v ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}
      ${t.cap ? `<label>Plantes (nombre de plants, 0 pour retirer)${cap ? ` — ${cap} places` : ''}</label>${rows || '<p class="small muted">Aucune plante pour l’instant.</p>'}${selAdd}` : ''}
      <label>Note</label><input name="note" value="${esc(m.note || '')}" maxlength="200">
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  };

  /* ====== Haie fruitière en limite du terrain ====== */
  const ESP = { framboisier: 0.5, cassissier: 1.2, groseillier: 1.0, myrtillier: 1.0, noisetier: 3, pommier: 1.5, poirier: 1.5, prunier: 2, vigne: 1.2, cerisier: 3, figuier: 3, kiwi: 3 };
  const CHOIX = ['framboisier', 'cassissier', 'groseillier', 'myrtillier', 'noisetier', 'pommier', 'poirier', 'prunier', 'vigne', 'figuier'];
  /** Répartit les plants le long de L mètres en alternant les espèces choisies. */
  Hydro.fillHedge = function (ids, L) {
    const cnt = {}; let pos = 0, i = 0; if (!ids.length) return [];
    while (i < 500) { const id = ids[i % ids.length], sp = ESP[id] || 1.5; if (pos + sp > L + 0.01) break; cnt[id] = (cnt[id] || 0) + 1; pos += sp; i++; }
    return ids.filter(id => cnt[id]).map(id => ({ cropId: id, n: cnt[id] }));
  };
  const COTES = { N: 'Nord', E: 'Est', S: 'Sud', O: 'Ouest' };
  /** specs : [{ cote, ids, rangs }] (ou, ancienne forme : makeHedges(g, ['N', 'O'], ids)). */
  Hydro.makeHedges = function (g, cotes, ids) {
    const specs = cotes.map(c => typeof c === 'string' ? { cote: c, ids, rangs: 1 } : c), bb = Shape.bbox(Shape.poly(g)), out = [];
    for (const sp of specs) for (let r = 1; r <= Math.max(1, Math.min(3, sp.rangs || 1)); r++) {
      const L = Math.round(((sp.cote === 'N' || sp.cote === 'S') ? bb.x1 - bb.x0 : bb.y1 - bb.y0) * 10) / 10;
      out.push({ id: Store.uid(), mod: 'haie', nom: 'Haie fruitière ' + COTES[sp.cote].toLowerCase() + (sp.rangs > 1 ? ' (rang ' + r + ')' : ''), cote: sp.cote, largeur: 1.0, longueur: L, plants: [], note: '', fleurs: (sp.fleurs || []).slice(), _ids: sp.ids.slice(r - 1).concat(sp.ids.slice(0, r - 1)) });
    }
    Shape.place(Object.assign(g, { modules: (g.modules || []).concat(out) }));
    for (const m of out) { m.plants = Hydro.fillHedge(m._ids, m.longueur); m.capOver = Hydro.places(m); delete m._ids; }
    return out;
  };
  Views.hedgeForm = function (gid) {
    const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
    const ok = (g.forme || 'rect') === 'rect';
    const defs = ['framboisier', 'cassissier', 'groseillier'];
    return `<h1>🌿 Haies fruitières en limite du potager</h1>
      <p class="muted small">Cochez un ou plusieurs côtés du terrain. Pour chacun, choisissez les espèces (alternées le long de la haie) et le nombre de rangs (1 à 3 haies parallèles). Les planches se placent à l’intérieur. Vous pouvez en ajouter d’autres plus tard, et modifier chaque haie ensuite.</p>
      ${ok ? '' : '<div class="reco"><p class="small">Votre terrain n’est pas rectangulaire : la haie suivra le cadre du terrain, certains tronçons peuvent dépasser. Pour un placement précis, modifiez la haie ensuite (Placement : libre).</p></div>'}
      <form data-form="hedge-add"><input type="hidden" name="gid" value="${esc(gid)}">
      ${Object.entries(COTES).map(([k, l]) => `<div class="card"><label class="pick"><input type="checkbox" name="cote" value="${k}" ${k === 'N' ? 'checked' : ''}> <b>Côté ${l}</b></label>
        <label>Nombre de haies parallèles</label><select name="r_${k}"><option value="1">1 haie</option><option value="2">2 haies</option><option value="3">3 haies</option></select>
        <div class="pick-grid">${CHOIX.map(id => { const c = Logic.byId(id); return c ? `<label class="pick"><input type="checkbox" name="f_${k}" value="${id}" ${defs.includes(id) ? 'checked' : ''}> ${c.emoji} ${esc(nm(c))}</label>` : ''; }).join('')}</div></div>`).join('')}
      <p class="small muted">Espacement : framboisier 50 cm, cassissier 1,2 m, groseillier 1 m, myrtillier 1 m, noisetier 3 m, pommier et poirier en cordon 1,5 m.</p>
      <div class="btn-row"><button class="btn primary" type="submit">Placer les haies</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  };
  /* Bouton dans l'onglet Mon verger */
  const oldV = Views.vergerTab;
  Views.vergerTab = function (g) {
    const h = oldV.call(this, g);
    return h.replace('<button class="btn small" data-act="verger-struct"', `<button class="btn small" data-act="hedge-new" data-gid="${esc(g.id)}">🌿 Haie en limite du potager</button><button class="btn small" data-act="verger-struct"`);
  };
})();
