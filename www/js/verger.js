/* Jardin verger : haies fruitières (pommiers et poiriers en cordon, vigne, petits fruits), espaliers et treilles,
   verger mélangé avec plantes compagnes et médicinales ; types de jardin cumulables à la création. */
STYLES.push(
  { id: 'haie', nom: 'Haie fruitière (cordons et arbustes)', emoji: '🌳', kind: 'perma', w: 1.2, l: 10, cap: 10, maxp: 6, fab: 'haie',
    plantes: ['pommier', 'poirier', 'vigne', 'prunier', 'noisetier', 'framboisier', 'groseillier', 'cassissier', 'myrtillier'],
    resume: 'Une haie de 10 m qui nourrit : pommiers et poiriers conduits en cordon sur fils, vigne palissée, petits fruits et noisetier. Brise-vent, abri pour les oiseaux et récolte à hauteur de main. Placez-la en limite du jardin.',
    eau: '', energie: 'Aucune', cout: '3 à 25 € le plant',
    avantages: ['Brise-vent et clôture comestible', 'Beaucoup de fruits sur peu de largeur', 'Abri et nourriture pour oiseaux et auxiliaires'],
    limites: ['Taille annuelle indispensable pour les cordons', 'Les premières récoltes demandent 3 à 4 ans', 'Prévoir des poteaux et des fils tendus'],
    entretien: ['Hiver : planter et tailler les cordons (décembre à février, hors gel)', 'Printemps : pailler en bande de 1 m et palisser', 'Été : pincer les pousses, récolter les petits fruits', 'Automne : récolter pommes, poires, raisin, noisettes'] },
  { id: 'treille', nom: 'Espalier et treille (mur ou clôture)', emoji: '🍇', kind: 'perma', w: 0.8, l: 6, cap: 4, maxp: 4, fab: 'espalier',
    plantes: ['pommier', 'poirier', 'vigne', 'kiwi', 'figuier', 'pecher', 'abricotier'],
    resume: 'Des arbres palissés sur fils contre un mur ou un grillage : pêcher et abricotier au sud, poirier et pommier en espalier, vigne ou kiwi en treille. On gagne de la place et de la chaleur.',
    eau: '', energie: 'Aucune', cout: '20 à 120 €',
    avantages: ['Prend très peu de place au sol', 'Le mur réchauffe et protège de la gelée', 'Récolte facile'],
    limites: ['Taille et palissage réguliers', 'Mur chaud : arroser en été', 'Fils solides à prévoir pour vigne et kiwi'],
    entretien: ['Hiver : tailler et tendre les fils', 'Printemps : palisser les jeunes pousses', 'Été : pincer et arroser', 'Automne : récolter et pailler'] },
  { id: 'verger', nom: 'Verger mélangé (arbres, compagnes, médicinales)', emoji: '🍎', kind: 'perma', w: 6, l: 8, cap: 8, maxp: 8, schema: 'vergerMixte2d', fab: 'verger-mixte',
    plantes: ['pommier', 'poirier', 'prunier', 'cerisier', 'figuier', 'abricotier', 'pecher', 'noisetier', 'consoude', 'ciboulette', 'souci', 'lavande', 'capucine'],
    resume: 'Un petit verger de 6 × 8 m : arbres fruitiers espacés, et au pied de chacun une guilde de plantes utiles : consoude qui nourrit le sol, ciboulette et capucine qui éloignent les pucerons, souci et lavande qui attirent les pollinisateurs et se récoltent.',
    eau: '', energie: 'Aucune', cout: '100 à 400 €',
    avantages: ['Les plantes compagnes protègent les arbres et se récoltent', 'Sol couvert toute l’année, peu d’arrosage', 'Plusieurs étages de production sur la même surface'],
    limites: ['Plantation à prévoir à l’automne ou en hiver', 'Respecter les distances pour la lumière', 'Choisir au moins 2 variétés pour la pollinisation'],
    entretien: ['Hiver : planter et tailler les arbres', 'Printemps : semer les plantes compagnes au pied', 'Été : faucher la consoude et pailler avec', 'Automne : récolter, ramasser les fruits tombés'] }
);
STYLES.forEach(m => { HYDRO_BY[m.id] = m; });

FAB.push({ id: 'verger-mixte', nom: 'Verger mélangé avec plantes compagnes', emoji: '🍎', niveau: 'Moyen', duree: '1 à 2 jours', cout: '100 à 400 €', schema: null,
  resume: 'Quatre à huit arbres fruitiers espacés de 4 m, chacun entouré de plantes compagnes en cercle (guilde) : consoude, ciboulette, souci, lavande, capucine.',
  dims: 'Arbres tous les 4 m (demi-tige) · cercle de 1,2 m de diamètre paillé autour de chaque tronc · plantes compagnes à 40 à 60 cm du tronc',
  materiel: ['Arbres fruitiers de 2 variétés compatibles au moins', 'Tuteurs et protections contre lapins et chevreuils', 'Paillis (paille, BRF) et compost', 'Plants de consoude, ciboulette, souci, lavande', 'Pioche, bêche, arrosoir'],
  etapes: ['Choisir l’emplacement ensoleillé et marquer les arbres tous les 4 m.', 'Creuser des trous de 60 cm de large, planter à racines nues de novembre à mars, tuteurer et pailler.', 'Au printemps, planter autour de chaque arbre : consoude (côté nord), ciboulette, capucine, souci, lavande.', 'Faucher la consoude 3 à 4 fois par an et l’étaler en paillage au pied.', 'Tailler les arbres en hiver, récolter fruits et plantes utiles selon la saison.'],
  conseils: ['Ne pas laisser l’herbe pousser contre le tronc la première année.', 'Laisser quelques fleurs pour les pollinisateurs.'] });
Object.assign(FAB_SCHEMAS, { 'verger-mixte': [['Vue du dessus', 'vergerMixte2d']] });

Schemas.vergerMixte2d = () => {
  const { open, T, R } = SV;
  let s = open(340, 230, 'Verger mélangé vu du dessus : arbres et guildes de plantes compagnes') + R(0, 0, 340, 230, '#e8f5e9');
  const arbres = [[70, 60, '🍎'], [170, 60, '🍐'], [270, 60, '🍒'], [70, 140, '🍑'], [170, 140, '🌰'], [270, 140, '🍎']];
  for (const [x, y, e] of arbres) {
    s += `<circle cx="${x}" cy="${y}" r="34" fill="#c8e6c9" stroke="#558b2f" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="13" fill="#8bc34a" stroke="#33691e"/><text x="${x}" y="${y + 5}" font-size="14" text-anchor="middle">${e}</text>`;
    ['💜', '🌼', '🌿', '🌸'].forEach((c, i) => { const a = i * Math.PI / 2 + Math.PI / 4; s += `<text x="${(x + Math.cos(a) * 25).toFixed(1)}" y="${(y + Math.sin(a) * 25 + 4).toFixed(1)}" font-size="10" text-anchor="middle">${c}</text>`; });
  }
  s += T(170, 14, 'Verger mélangé 6 × 8 m', { a: 'middle', s: 10, b: 1 });
  s += T(170, 200, 'Arbres tous les 4 m · 💜 consoude · 🌼 souci · 🌿 ciboulette · 🌸 lavande', { a: 'middle', s: 8.5 });
  s += T(170, 214, 'Cercle paillé de 1,2 m autour de chaque tronc', { a: 'middle', s: 8.5, c: '#555' });
  return s + '</svg>';
};

/* Les modules à arbres : tri par ordre de priorité, nombre de plantes différentes limité par `maxp` */
(() => {
  const oldMake = Hydro.make;
  Hydro.make = function (modIds, cropIds) {
    if (!(modIds || []).some(id => HYDRO_BY[id] && HYDRO_BY[id].maxp)) return oldMake.call(this, modIds, cropIds);
    const used = new Set(), out = [];
    (modIds || []).forEach(id => {
      const t = HYDRO_BY[id]; if (!t) return;
      let ids = (cropIds || []).filter(c => !used.has(c) && t.plantes.includes(c));
      if (t.maxp) ids.sort((a, b) => t.plantes.indexOf(a) - t.plantes.indexOf(b));
      ids = ids.slice(0, t.maxp || 4);
      if (t.cap && !ids.length) ids = t.plantes.filter(c => !used.has(c)).slice(0, t.maxp ? Math.min(t.maxp, 4) : 3);
      ids.forEach(c => used.add(c));
      out.push({ id: Store.uid(), mod: t.id, nom: t.nom, largeur: t.w, longueur: t.l, plants: Hydro.split(t.cap, ids), note: '' });
    });
    return out;
  };
  const oldSug = Hydro.suggestStyles;
  Hydro.suggestStyles = function (ids) {
    const o = oldSug.call(this, ids), has = a => ids.filter(i => a.includes(i)).length;
    if (has(['pommier', 'poirier', 'vigne', 'framboisier', 'groseillier', 'cassissier', 'noisetier', 'myrtillier']) >= 2) o.push('haie');
    if (has(['pommier', 'poirier', 'prunier', 'cerisier', 'figuier', 'abricotier', 'pecher']) >= 2) o.push('verger');
    if (has(['pecher', 'abricotier', 'kiwi']) >= 1) o.push('treille');
    return o;
  };
})();

/* Types de jardin cumulables : chaque type coche ses plantes et ses structures */
const GTYPES = {
  potager: { crops: ['pomme-de-terre', 'carotte', 'poireau', 'oignon', 'ail', 'tomate', 'courgette', 'haricot-vert', 'petit-pois', 'salade', 'radis', 'betterave', 'epinard', 'endive', 'chou-kale', 'persil', 'basilic', 'ciboulette'], mods: [] },
  medical: { crops: MED_PRIO.slice(0, 18), mods: [] },
  verger: { crops: ['pommier', 'poirier', 'vigne', 'framboisier', 'groseillier', 'cassissier', 'noisetier', 'consoude', 'ciboulette', 'souci'], mods: ['haie', 'verger'] }
};
Object.assign(Views, {
  gardenTypesBlock(sel) {
    const row = (v, l) => `<label class="pick"><input type="checkbox" name="gtype" value="${v}" ${sel.includes(v) ? 'checked' : ''}>${l}</label>`;
    return `<h2>Type de jardin (cochez-en plusieurs)</h2>
      <div class="pick-grid">${row('potager', '🥕 Potager')}${row('medical', '🩺 Jardin médicinal')}${row('verger', '🍎 Jardin verger')}${row('serres', '🏠 Sous serres')}</div>
      <label class="pick" style="margin-top:8px !important"><input type="checkbox" name="autotype" checked>✨ Proposer automatiquement un jardin adapté aux dimensions de mon terrain</label>
      <p class="small muted">Chaque type coche pour vous des plantes (que vous pouvez modifier plus bas). Les serres ajoutent un tunnel pour tomates, poivrons et aubergines. Le jardin verger ajoute des arbres fruitiers, avec une haie fruitière (pommiers et poiriers en cordon, vigne, petits fruits) et un verger mélangé où les plantes compagnes et médicinales poussent au pied des arbres.</p>`;
  },
  fruitGroup(checked) {
    return `<h2>🍎 Arbres fruitiers et petits fruits (haies, vergers)</h2><div class="pick-grid">${FRUITS.map(c => `<label class="pick"><input type="checkbox" name="c" value="${esc(c.id)}" ${checked.includes(c.id) ? 'checked' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</label>`).join('')}</div>
      <p class="small muted">Les arbres cochés sont placés en haie, en espalier ou en verger mélangé selon les structures choisies à l’étape 2 (ou proposées par l’appli).</p>`;
  },
  applyGardenTypes(form, changed) {
    const types = [...form.querySelectorAll('input[name="gtype"]')];
    const want = { c: new Set(), mod: new Set() }, all = { c: new Set(), mod: new Set() };
    for (const t of types) { const p = GTYPES[t.value]; if (!p) continue; p.crops.forEach(c => { all.c.add(c); if (t.checked) want.c.add(c); }); p.mods.forEach(m => { all.mod.add(m); if (t.checked) want.mod.add(m); }); }
    /* Seules les plantes du type qui vient d'être (dé)coché changent : les choix manuels des autres plantes sont conservés. */
    const ch = GTYPES[changed], on = types.some(t => t.value === changed && t.checked);
    form.querySelectorAll('input[name="c"]').forEach(i => { if (!ch || !ch.crops.includes(i.value)) return; if (on) i.checked = true; else if (!want.c.has(i.value)) i.checked = false; });
    form.querySelectorAll('input[name="mod"]').forEach(i => { if (all.mod.has(i.value)) i.checked = want.mod.has(i.value); });
  }
});
(() => {
  const old = Views.gardenForm;
  Views.gardenForm = function (opts) {
    opts = opts || {};
    let h = old.call(this, opts);
    const sel = opts.medical ? ['medical'] : opts.compose ? ['potager'] : [];
    h = h.replace('<h2>1. Le terrain</h2>', Views.gardenTypesBlock(sel) + '<h2>1. Le terrain</h2>');
    h = h.replace('<p class="small muted">Une plante manque ?', Views.fruitGroup([]) + '<p class="small muted">Une plante manque ?');
    return h;
  };
})();
