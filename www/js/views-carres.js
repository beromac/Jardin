/* Vues : schémas des plans de fabrication, plan général du jardin et carrés potagers illustrés. */
const FAB_SCHEMAS = {
  composteur: [['Vue 3D', 'composteur3d'], ['Vue du dessus', 'composteur2d']],
  'butte-lasagne': [['Vue 3D', 'butte3d'], ['Coupe des couches', 'butte2d']],
  spirale: [['Vue 3D', 'spirale3d'], ['Vue du dessus', 'spirale2d']],
  'carre-sureleve': [['Vue 3D', 'carre3d'], ['Plan de plantation, case par case', 'carre2d'], ['Construction : face, pièces à débiter, remplissage', 'carreDetail2d']],
  oya: [['Coupe', 'oya2d']],
  'recup-eau': [['Coupe', 'eau2d']],
  'hotel-insectes': [['Vue de face', 'hotel2d']],
  nichoir: [['Vues de face et de côté', 'nichoir2d']],
  tipi: [['Vue 3D', 'tipi3d'], ['Vue du dessus et élévation', 'tipi2d']],
  chassis: [['Vue 3D', 'chassis3d'], ['Coupe latérale', 'chassis2d']],
  lombricompost: [['Vue 3D', 'lombri3d']],
  mare: [['Coupe', 'mare2d'], ['Vue du dessus', 'mareTop']],
  haie: [['Vue du dessus', 'haie2d'], ['Hauteurs des espèces', 'haieElev']],
  'pyramide-fraisiers': [['Vue 3D', 'pyramide3d'], ['Plan et coupe cotés', 'pyramide2d']],
  'totem-fraisiers': [['Vue 3D', 'totem3d'], ['Dessus et coupe cotés', 'totem2d']],
  espalier: [['Élévation cotée', 'espalier2d']],
  allees: [['Plan des allées', 'alleePlan2d']],
  'sechoir-solaire': [['Vue 3D', 'sechoir3d'], ['Coupe latérale cotée', 'sechoir2d'], ['Clayettes : dimensions et coupe', 'sechoirClayette2d']]
};

Object.assign(Views, {
  /* Schémas d'un plan de fabrication (2D et 3D) */
  fabSchemas(id) {
    const list = FAB_SCHEMAS[id]; if (!list) return '';
    const demo = CARRES[0].grille;
    return list.map(([titre, key]) => {
      const svg = Schemas[key](demo);
      return `<figure class="schema"><figcaption>${esc(titre)}</figcaption>${svg}</figure>`;
    }).join('');
  },

  /* Plan général du jardin permaculture (2D + 3D) */
  permaPlanGeneral() {
    return `<h2>🗺️ Plan type d’un jardin permaculture (20 m × 20 m)</h2>
      <figure class="schema"><figcaption>Vue du dessus</figcaption>${Schemas.jardin2d()}</figure>
      <figure class="schema"><figcaption>Vue 3D</figcaption>${Schemas.jardin3d()}</figure>
      <p class="small muted">Zone 0 : maison, cuve et compost. Zone 1 : spirale d’aromates et carrés à la porte de la cuisine. Zone 2 : buttes de production (A feuilles, B fruits, C racines, D légumineuses) et bande fleurie. Zone 3 : verger en étages. Haie brise-vent au nord et à l’ouest du verger, mare à l’abri. Adaptez les emplacements au soleil, au vent et à l’eau de votre terrain.</p>
      <div class="btn-row"><button class="btn" data-act="print-garden-plan">🖨️ Imprimer le plan</button></div>`;
  },

  printGardenPlan() {
    return `<div class="sheet-page"><h1>🗺️ Plan type du jardin permaculture</h1>${Schemas.jardin2d()}${Schemas.jardin3d()}
      <p style="font-size:10px">Zone 0 : maison, cuve et compost · Zone 1 : spirale et carrés · Zone 2 : buttes A à D et bande fleurie · Zone 3 : verger en étages · haie brise-vent · mare.</p>${Views.printFooter()}</div>`;
  },

  /* Légende d'un carré : plantes, nombre de cases, périodes */
  carreLegend(c) {
    const count = {}; c.grille.forEach(r => r.forEach(id => { count[id] = (count[id] || 0) + 1; }));
    const rows = Object.keys(count).map(id => {
      const p = Logic.byId(id); if (!p) return '';
      const per = (p.sa || []).concat(p.st || [], p.pl || []);
      return `<li><span class="chip" data-act="fiche" data-id="${esc(p.id)}">${p.emoji} ${esc(p.nom.split(' (')[0])}</span> × ${count[id]} case${count[id] > 1 ? 's' : ''}${per.length ? ` <span class="muted small">· ${esc(rangeText([...new Set(per)].sort((a, b) => a - b)))}</span>` : ''}</li>`;
    }).join('');
    return `<ul class="tip-list nodot">${rows}</ul>`;
  },

  carreCard(c) {
    return `<div class="card"><h3 style="margin-top:0">${c.emoji} ${esc(c.nom)}</h3>
      <p class="small muted">${esc(c.zone)} · ${esc(c.saison)}</p>
      <figure class="schema"><figcaption>Vue 3D</figcaption>${Schemas.carre3d(c.grille)}</figure>
      <figure class="schema"><figcaption>Plan de plantation (16 cases de 30 cm)</figcaption>${Schemas.carre2d(c.grille)}</figure>
      ${Views.carreLegend(c)}<p class="small">${esc(c.note)}</p>
      <div class="btn-row"><button class="btn primary" data-act="carre-add" data-id="${esc(c.id)}">➕ Créer ce carré dans mon jardin</button>
      <button class="btn" data-act="print-carre" data-id="${esc(c.id)}">🖨️ Imprimer</button></div></div>`;
  },

  carres() {
    return `<p class="muted small">Six carrés de 1,2 m × 1,2 m prêts à planter, avec des voisinages vérifiés : aucune plante de ces carrés n’est à éviter près d’une autre. Touchez une plante pour sa fiche.</p>
      ${CARRES.map(c => Views.carreCard(c)).join('')}
      <div class="btn-row"><button class="btn" data-act="print-carres">🖨️ Imprimer les 6 carrés</button></div>`;
  },

  printCarre(id) {
    const c = CARRES.find(x => x.id === id);
    const count = {}; c.grille.forEach(r => r.forEach(i => { count[i] = (count[i] || 0) + 1; }));
    const lis = Object.keys(count).map(i => { const p = Logic.byId(i); return p ? `<li>${p.emoji} ${esc(p.nom.split(' (')[0])} × ${count[i]}</li>` : ''; }).join('');
    return `<div class="sheet-page"><h1>${c.emoji} ${esc(c.nom)}</h1><p>${esc(c.zone)} · ${esc(c.saison)}</p>${Schemas.carre3d(c.grille)}${Schemas.carre2d(c.grille)}<ul>${lis}</ul><p>${esc(c.note)}</p>${Views.printFooter()}</div>`;
  },

  printCarres() { return CARRES.map(c => Views.printCarre(c.id)).join(''); },

  /* Mosaïque d'images de plantes d'une planche (jardin virtuel) */
  bedMosaic(b) {
    const ids = [...new Set((b.cultures || []).map(p => p.cropId))];
    if (!ids.length) return '';
    return `<div class="mosaic" aria-hidden="true">${ids.map(id => { const c = Logic.byId(id); return c ? `<span title="${esc(c.nom)}">${c.emoji}</span>` : ''; }).join('')}</div>`;
  }
});

/* Les plans de fabrication utilisent désormais les schémas 2D et 3D */
Views.fabBody = function (f, forPrint) {
  const li = arr => arr.map(x => `<li>${esc(x)}</li>`).join('');
  return `<p class="muted">${esc(f.resume)}</p>
    <p><span class="tag">Niveau : ${esc(f.niveau)}</span> <span class="tag">Durée : ${esc(f.duree)}</span> <span class="tag">Coût : ${esc(f.cout)}</span></p>
    ${Views.fabSchemas(f.id)}
    <h2>Dimensions</h2><p>${esc(f.dims)}</p>
    <h2>Matériel</h2><ul class="${forPrint ? '' : 'tip-list'}">${li(f.materiel)}</ul>
    <h2>Étapes</h2><ol class="${forPrint ? '' : 'tip-list'}">${li(f.etapes)}</ol>
    <h2>Conseils</h2><ul class="${forPrint ? '' : 'tip-list'}">${li(f.conseils)}</ul>
    ${f.id === 'carre-sureleve' ? '<p class="small muted">Six carrés prêts à planter, illustrés avec leurs plantes, dans l’onglet Perma, rubrique Carrés.</p>' : ''}`;
};

/* Onglet Perma : ajout de la rubrique Carrés et du plan général */
(function () {
  const baseConception = Views.permaConception;
  Views.permaConception = function () {
    const html = baseConception.call(Views);
    const i = html.indexOf('<h2>Éthique</h2>');
    return i < 0 ? html + Views.permaPlanGeneral() : html.slice(0, i) + Views.permaPlanGeneral() + html.slice(i);
  };
  Views.perma = function (UI) {
    const tabs = [['conception', '🧭 Concevoir'], ['guildes', '🌳 Guildes'], ['carres', '🟫 Carrés'], ['voisins', '🤝 Voisinage'], ['plans', '🔨 Plans'], ['calendrier', '📅 Ce mois']];
    const h = `<h1>Permaculture</h1><div class="chips">${tabs.map(([v, l]) => `<span class="chip ${UI.permaTab === v ? 'active' : ''}" data-act="perma-tab" data-v="${v}">${l}</span>`).join('')}</div>`;
    if (UI.permaTab === 'guildes') return h + Views.permaGuildes();
    if (UI.permaTab === 'carres') return h + Views.carres();
    if (UI.permaTab === 'voisins') return h + Views.permaVoisins(UI);
    if (UI.permaTab === 'plans') return h + Views.permaPlans();
    if (UI.permaTab === 'calendrier') return h + Views.permaMois();
    return h + Views.permaConception();
  };
})();
