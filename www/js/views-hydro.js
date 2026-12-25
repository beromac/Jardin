/* Aquaculture et hydroculture : modules du jardin, guide et plans de fabrication. */
const Hydro = (() => {
  const nom = c => c.nom.split(' (')[0];
  /** Répartit les places d'un module entre les plantes (entier, le reste va aux premières). */
  function split(cap, ids) {
    const k = ids.length; if (!k || !cap) return [];
    const base = Math.floor(cap / k); let rest = cap - base * k;
    return ids.map(id => ({ cropId: id, n: base + (rest-- > 0 ? 1 : 0) }));
  }
  /** Crée les modules demandés ; chaque plante choisie n'est placée que dans un seul module. */
  function make(modIds, cropIds) {
    const used = new Set(), out = [];
    (modIds || []).forEach(id => {
      const t = HYDRO_BY[id]; if (!t) return;
      let ids = (cropIds || []).filter(c => !used.has(c) && t.plantes.includes(c)).slice(0, 4);
      if (t.cap && !ids.length) ids = t.plantes.filter(c => !used.has(c)).slice(0, 3);
      ids.forEach(c => used.add(c));
      out.push({ id: Store.uid(), mod: t.id, nom: t.nom, largeur: t.w, longueur: t.l, plants: split(t.cap, ids), note: '' });
    });
    return out;
  }
  /** Modules conseillés d'après les plantes cochées. */
  function suggest(ids) {
    const feuilles = ids.filter(i => ['salade', 'epinard', 'blette', 'mache'].includes(i)).length;
    const herbes = ids.filter(i => ['basilic', 'persil', 'ciboulette', 'menthe', 'coriandre', 'aneth'].includes(i)).length;
    const o = [];
    if (herbes >= 2) o.push('tour');
    if (feuilles >= 3) o.push('nft'); else if (feuilles >= 1) o.push('dwc');
    return o;
  }
  /** Styles de culture proposés d'après les plantes cochées. */
  function suggestStyles(ids) {
    const has = a => ids.filter(i => a.includes(i)).length;
    const o = [];
    if (has(['persil', 'ciboulette', 'basilic', 'menthe', 'coriandre', 'aneth', 'aromatiques-vivaces', 'origan', 'cerfeuil', 'estragon', 'sarriette']) >= 2) o.push('spirale');
    if (has(['haricot-vert', 'petit-pois', 'concombre']) >= 1) o.push('tipi');
    if (has(['courge', 'courgette', 'tomate']) >= 2) o.push('butte');
    return o;
  }
  const places = m => (m.plants || []).reduce((s, p) => s + (Number(p.n) || 0), 0);
  return { make, suggest, suggestStyles, split, places, nom };
})();

Object.assign(Views, {
  moduleCard(g, m) {
    const t = HYDRO_BY[m.mod]; if (!t) return '';
    const gid = esc(g.id), mid = esc(m.id);
    const pl = (m.plants || []).map(p => { const c = Logic.byId(p.cropId); return c ? `<li class="item" style="cursor:default"><div class="emoji">${c.emoji}</div><div class="grow"><div class="title">${esc(Hydro.nom(c))} · ${esc(p.n)} plants</div></div></li>` : ''; }).join('');
    return `<div class="card"><div class="item" style="cursor:default"><div class="emoji">${t.emoji.slice(0, 2)}</div><div class="grow"><strong>${esc(m.nom)}</strong>
      <div class="sub">${esc(HYDRO_KINDS[t.kind])} · ${num(m.largeur)} × ${num(m.longueur)} m${t.cap ? ` · ${Hydro.places(m)} / ${t.cap} places` : ''}${t.eau ? ` · eau ${esc(t.eau)}` : ''}</div></div>
      <button class="btn small" data-act="mod-edit" data-gid="${gid}" data-mid="${mid}" aria-label="Modifier le module">✏️</button>
      <button class="btn small danger" data-act="mod-del" data-gid="${gid}" data-mid="${mid}" aria-label="Supprimer le module">🗑️</button></div>
      <p class="small">${t.resume}</p>${m.note ? `<p class="small muted">${esc(m.note)}</p>` : ''}
      <figure class="schema">${Views.moduleSchema(t)}<figcaption>Schéma de principe.</figcaption></figure>
      ${pl ? `<ul class="list">${pl}</ul>` : ''}
      <p class="small">${t.kind === 'perma' ? '' : `<b>Énergie :</b> ${esc(t.energie)} · `}<b>Coût :</b> ${esc(t.cout)}</p>
      <details><summary>Entretien, atouts et limites</summary><ul class="tip-list">${t.entretien.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="small"><b>Atouts</b></p><ul class="tip-list">${t.avantages.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="small"><b>Limites</b></p><ul class="tip-list">${t.limites.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
      <div class="btn-row"><button class="btn small" data-act="fab" data-id="${esc(t.fab)}">📐 Plan de fabrication</button></div></div>`;
  },
  moduleSchema(t) {
    if (t.schema) return Schemas[t.schema]();
    const k = (FAB_SCHEMAS[t.fab] || [])[0]; return k ? Schemas[k[1]](CARRES[0].grille) : '';
  },
  modulesSection(g) {
    const ms = g.modules || [];
    return `<h2>💧 Styles de culture et eau</h2>${ms.length ? ms.map(m => Views.moduleCard(g, m)).join('') : '<div class="card"><p class="muted small">Aucun module. Panachez : spirale d’aromates, butte, tipi, totem, pyramide, mare, bassin à poissons, aquaponie, gouttières NFT, bac à radeau, Kratky, tour verticale.</p></div>'}
      <div class="btn-row"><button class="btn primary small" data-act="mod-new" data-gid="${esc(g.id)}">➕ Ajouter un style ou un module eau</button><button class="btn small" data-act="eau-guide">📖 Guide aquaculture et hydroculture</button></div>`;
  },
  moduleChooser(gid) {
    return `<h1>➕ Ajouter un style ou un module</h1><p class="muted small">Permaculture (spirale, butte, tipi…) ou eau (poissons, hydroponie). Il est placé automatiquement dans le terrain, à côté de vos planches et carrés.</p>
      <ul class="list">${HYDRO.concat(STYLES).map(m => `<li class="item" data-act="mod-add" data-gid="${esc(gid)}" data-mod="${m.id}"><div class="emoji">${m.emoji.slice(0, 2)}</div><div class="grow"><div class="title">${esc(m.nom)}</div><div class="sub">${esc(HYDRO_KINDS[m.kind])} · ${m.w} × ${m.l} m${m.cap ? ' · ' + m.cap + ' places' : ''} · ${esc(m.cout)}</div></div></li>`).join('')}</ul>
      <div class="btn-row"><button class="btn" data-act="sheet-close">Annuler</button></div>`;
  },
  moduleForm(gid, mid) {
    const g = Store.get().jardins.find(x => x.id === gid), m = g && (g.modules || []).find(x => x.id === mid); if (!m) return '<p>Module introuvable.</p>';
    const t = HYDRO_BY[m.mod], cur = Object.fromEntries((m.plants || []).map(p => [p.cropId, p.n]));
    return `<h1>Modifier le module</h1><form data-form="mod"><input type="hidden" name="gid" value="${esc(gid)}"><input type="hidden" name="mid" value="${esc(mid)}">
      <label>Nom</label><input name="nom" value="${esc(m.nom)}" maxlength="40" required>
      ${t.cap ? `<label>Plantes (nombre de plants, 0 pour retirer) — ${t.cap} places au total</label>${t.plantes.map(id => { const c = Logic.byId(id); return c ? `<div class="btn-row" style="flex-wrap:nowrap;align-items:center"><span style="flex:1">${c.emoji} ${esc(Hydro.nom(c))}</span><input style="width:90px" type="number" min="0" max="200" name="n_${esc(id)}" value="${esc(cur[id] || 0)}"></div>` : ''; }).join('')}` : ''}
      <label>Note</label><input name="note" value="${esc(m.note || '')}" maxlength="200">
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },
  eauGuide() {
    const G = EAU_GUIDE, li = a => a.map(x => `<li>${typeof x === 'string' ? x : esc(x)}</li>`).join('');
    const tbl = (head, rows) => `<div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr>${head.map(h => `<th style="text-align:left">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td style="text-align:left">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `<p class="small">${G.intro}</p>
      <h2>Les méthodes en un coup d’œil</h2>${tbl(['Méthode', 'Contenu', 'Difficulté', 'Produit'], G.methodes)}
      <figure class="schema"><figcaption>Jardin panaché : terre et eau</figcaption>${Schemas.mixte2d()}</figure>
      <h2>Les modules</h2>${HYDRO.map(m => `<details><summary>${m.emoji} ${esc(m.nom)}</summary><p class="small">${m.resume}</p><figure class="schema">${Schemas[m.schema]()}</figure><p class="small"><b>Eau :</b> ${esc(m.eau)} · <b>Énergie :</b> ${esc(m.energie)} · <b>Coût :</b> ${esc(m.cout)}</p>
        <p class="small"><b>Atouts</b></p><ul class="tip-list">${li(m.avantages.map(esc))}</ul><p class="small"><b>Limites</b></p><ul class="tip-list">${li(m.limites.map(esc))}</ul><p class="small"><b>Entretien</b></p><ul class="tip-list">${li(m.entretien.map(esc))}</ul>
        <div class="btn-row"><button class="btn small" data-act="fab" data-id="${esc(m.fab)}">📐 Plan de fabrication</button></div></details>`).join('')}
      <h2>Le cycle de l’azote</h2><figure class="schema">${Schemas.cycleAzote2d()}</figure><ol class="tip-list">${li(G.azote.map(esc))}</ol>
      <h2>Paramètres à surveiller</h2>${tbl(['Paramètre', 'Valeur cible', 'Action'], G.params)}
      <h2>Quel poisson ?</h2>${tbl(['Espèce', 'Température', 'À savoir'], G.poissons)}
      <h2>Quelles plantes ?</h2>${tbl(['Catégorie', 'Plantes'], G.plantes)}
      <h2>Panacher les méthodes</h2><ul class="tip-list">${li(G.mixte.map(esc))}</ul>
      <h2>Saison par saison</h2>${tbl(['Saison', 'À faire'], G.saisons)}
      <h2>Sécurité et réglementation</h2><ul class="tip-list">${li(G.regles.map(esc))}</ul>`;
  }
});

/* Schémas des plans de fabrication */
Object.assign(FAB_SCHEMAS, {
  'bassin-poissons': [['Coupe du bassin', 'bassinCoupe2d']],
  'aquaponie-media': [['Vue 3D', 'aquaMedia3d'], ['Trajet de l’eau', 'aquaMedia2d'], ['Cycle de l’azote', 'cycleAzote2d']],
  'hydro-nft': [['Vue 3D', 'nft3d'], ['Coupes et cotes', 'nft2d']],
  'hydro-dwc': [['Vue 3D', 'dwc3d'], ['Coupe cotée', 'dwc2d']],
  'hydro-kratky': [['Principe', 'kratky2d']],
  'hydro-tour': [['Vue 3D', 'tour3d'], ['Coupe et vue de dessus', 'tour2d']]
});

/* Jardin : section « Eau » après les planches, bouton d'ajout */
(() => {
  const oldGarden = Views.garden;
  Views.garden = function (UI) {
    let h = oldGarden.call(this, UI);
    const st = Store.get(); const g = st.jardins.length && (st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0]);
    if (!g) return h;
    const i = h.indexOf('<h2>🏡 Autosuffisance');
    const sec = Views.modulesSection(g);
    return i < 0 ? h + sec : h.slice(0, i) + sec + h.slice(i);
  };
  const oldPG = Views.printGarden;
  Views.printGarden = function (gid) {
    const h = oldPG.call(this, gid); const g = Store.get().jardins.find(x => x.id === gid);
    if (!g || !(g.modules || []).length) return h;
    const li = (g.modules || []).map(m => `<li><b>${esc(m.nom)}</b> : ${num(m.largeur)} × ${num(m.longueur)} m${(m.plants || []).length ? ' · ' + m.plants.map(p => { const c = Logic.byId(p.cropId); return c ? c.emoji + ' ' + esc(Hydro.nom(c)) + ' ×' + p.n : ''; }).join(', ') : ''}</li>`).join('');
    return h.replace('<p class="small muted">Besoin du foyer', `<h2>Modules eau</h2><ul>${li}</ul><p class="small muted">Besoin du foyer`);
  };
})();

/* Soins › Graines › Eau */
(() => {
  SAVOIR.SUBS_G.push(['eau', '💧 Aquaculture et hydroculture']);
  SAVOIR.TITLES.eau = 'Aquaculture et hydroculture';
  SAVOIR.BODY_G.eau = function () { return Views.eauGuide(); };
})();
