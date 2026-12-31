/* Outils de culture, d'entretien et de taille : catalogue illustré (schémas SVG) + besoins par plante, arbre et style de culture. */
const Outils = (() => {
  const W = (x1, y1, x2, y2, w = 4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8d6e63" stroke-width="${w}" stroke-linecap="round"/>`;
  const M = d => `<path d="${d}" fill="#cfd8dc" stroke="#546e7a" stroke-width="1.8" stroke-linejoin="round"/>`;
  const S = (x1, y1, x2, y2, w = 2.5, c = '#546e7a') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const C = (cx, cy, r, f = 'none', st = '#546e7a', sw = 2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
  const R = (x, y, w, h, f = '#cfd8dc', st = '#546e7a', rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.8"/>`;
  const P = (d, f = 'none', st = '#546e7a', sw = 2) => `<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const teeth = (x0, x1, y0, y1, n) => Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * i / (n - 1); return S(x, y0, x, y1, 2); }).join('');
  const O = {
    beche: ['Bêche', '⛏️', 'Retourner et ameublir la terre, ouvrir les tranchées de plantation.', '20 à 40 €', W(32, 4, 32, 34) + W(25, 4, 39, 4, 4) + M('M21 34h22v9q0 13-11 17q-11-4-11-17z')],
    fourche: ['Fourche-bêche', '🔱', 'Aérer le sol sans le retourner (grelinette), arracher pommes de terre, carottes, poireaux.', '25 à 45 €', W(32, 4, 32, 32) + W(25, 4, 39, 4, 4) + M('M20 32h24v6H20z') + [22, 29, 35, 42].map(x => S(x, 38, x, 60, 3)).join('')],
    rateau: ['Râteau', '🧹', 'Niveler et affiner la planche avant semis, ramasser cailloux et pailles.', '10 à 25 €', W(32, 4, 32, 38) + S(12, 40, 52, 40, 5) + teeth(14, 50, 41, 56, 9)],
    binette: ['Binette', '🪓', 'Désherber et biner : « un binage vaut deux arrosages ».', '10 à 25 €', W(18, 6, 38, 46) + M('M34 44l16-4 3 8-17 6z')],
    serfouette: ['Serfouette', '⚒️', 'Biner d’un côté, griffer ou butter de l’autre (pommes de terre, haricots).', '12 à 25 €', W(14, 8, 38, 46) + M('M34 44l16-5 2 7-16 6z') + S(34, 46, 44, 58, 3) + S(40, 44, 50, 56, 3)],
    griffe: ['Griffe / croc', '🖐️', 'Ameublir la surface et préparer le lit de semence en planche étroite.', '10 à 25 €', W(32, 4, 32, 30) + M('M22 30h20v6H22z') + P('M24 36q-6 12 2 22') + P('M32 36v22') + P('M40 36q6 12-2 22', 'none', '#546e7a', 3)],
    plantoir: ['Plantoir', '📍', 'Faire des trous réguliers pour planter ail, oignons, poireaux, plants et bulbes.', '5 à 15 €', R(24, 6, 16, 8, '#a1887f', '#6d4c41', 4) + P('M27 14h10l-3 38-2 8-2-8z', '#d7ccc8', '#6d4c41') + S(26, 30, 38, 30, 1.5, '#6d4c41')],
    arrosoir: ['Arrosoir à pomme', '🚿', 'Arroser au pied sans tasser le sol ; pomme fine pour les semis.', '10 à 25 €', P('M12 28h28l-2 24H14z', '#90caf9', '#1565c0') + S(40, 36, 58, 20, 3.5, '#1565c0') + R(54, 12, 8, 10, '#bbdefb', '#1565c0') + P('M14 30q-12-18 10-22', 'none', '#1565c0', 3)],
    brouette: ['Brouette', '🛒', 'Transporter terreau, compost, paille et récoltes.', '50 à 150 €', P('M10 24h34l-6 18H18z', '#a5d6a7', '#2e7d32') + C(48, 50, 7, '#eceff1', '#37474f', 3) + S(44, 42, 48, 50, 2.5) + S(8, 18, 24, 42, 3.5, '#8d6e63') + S(18, 44, 14, 58, 3.5, '#8d6e63')],
    secateur: ['Sécateur', '✂️', 'Tailler les branches jusqu’à 2 cm, récolter, égourmander. À désinfecter à l’alcool entre deux plantes.', '15 à 40 €', S(12, 56, 34, 32, 4.5, '#e53935') + S(22, 59, 42, 35, 4.5, '#e53935') + P('M34 32q10-16 20-16-2 12-12 20', '#cfd8dc', '#546e7a') + P('M38 34q12-4 18 4', 'none', '#546e7a', 2.5)],
    ebrancheur: ['Ébrancheur', '🌿', 'Couper les branches de 2 à 4 cm de diamètre sans effort (longs manches).', '30 à 70 €', S(6, 60, 30, 30, 4.5, '#e53935') + S(14, 62, 36, 36, 4.5, '#e53935') + P('M30 30q12-18 24-14-2 12-14 22', '#cfd8dc', '#546e7a')],
    scie: ['Scie d’élagage', '🪚', 'Couper les branches de plus de 4 cm, au ras du tronc, en trois coupes.', '15 à 40 €', P('M6 40l44-14 3 9-44 14z', '#cfd8dc', '#546e7a') + P('M10 46l2-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3', 'none', '#546e7a', 1.5) + R(48, 20, 12, 18, '#ff8a65', '#bf360c', 3)],
    cisaille: ['Cisaille à haie', '✂️', 'Tailler la haie fruitière (framboisiers, petits fruits en limite) et les bordures.', '20 à 50 €', S(8, 8, 36, 40, 3.5, '#8d6e63') + S(24, 8, 8, 28, 3, '#8d6e63') + M('M30 34l22 22-6 2-22-18z') + M('M10 30l26 20-4 6-26-22z')],
    echenilloir: ['Échenilloir / scie sur perche', '🎋', 'Tailler et couper en hauteur sans échelle ; enlever nids de chenilles.', '40 à 120 €', W(8, 60, 52, 12, 3.5) + M('M50 12l8-4-2 10z') + P('M50 12q-8-6-14 2', 'none', '#546e7a', 2.5)],
    greffoir: ['Greffoir', '🔪', 'Faire les fentes et coupes nettes pour greffer les arbres fruitiers.', '15 à 35 €', R(8, 36, 24, 12, '#a1887f', '#6d4c41', 6) + P('M30 38q20-14 26-10-4 12-26 20z', '#eceff1', '#546e7a')],
    tuteurs: ['Tuteurs et rames', '🥢', 'Soutenir tomates, haricots, pois, dahlias, concombres.', '5 à 20 €', W(16, 6, 16, 58, 3.5) + W(32, 6, 32, 58, 3.5) + W(48, 6, 48, 58, 3.5) + P('M16 40c6-4 10-4 16 0M32 28c6-4 10-4 16 0', 'none', '#e65100', 2) + P('M20 18c-6-6 0-12 6-8-2 6-6 10-6 8z', '#81c784', '#2e7d32', 1.5)],
    cordeau: ['Cordeau et piquets', '📏', 'Tracer des lignes droites pour semer et aligner les plants.', '5 à 12 €', W(10, 22, 10, 58, 3.5) + W(54, 22, 54, 58, 3.5) + S(10, 26, 54, 26, 2.5, '#e53935') + R(24, 6, 16, 10, '#ffcc80', '#e65100', 5)],
    thermometre: ['Thermomètre mini-maxi', '🌡️', 'Surveiller la température sous serre ou tunnel : aérer ou couvrir à temps.', '8 à 25 €', R(26, 4, 12, 40, '#fff', '#546e7a', 6) + C(32, 50, 9, '#e53935', '#b71c1c', 2) + S(32, 14, 32, 44, 4, '#e53935') + [10, 18, 26, 34].map(y => S(40, y, 46, y, 1.5)).join('')],
    pulverisateur: ['Pulvérisateur', '💦', 'Appliquer purin, bouillie bordelaise, savon noir et traitements naturels.', '15 à 40 €', R(16, 22, 24, 34, '#bbdefb', '#1565c0', 6) + R(22, 12, 12, 10, '#546e7a', '#37474f', 3) + S(34, 14, 54, 14, 3, '#37474f') + S(54, 14, 54, 22, 3, '#37474f') + S(46, 10, 56, 12, 2) + P('M58 20l4-2M58 24l5 0M58 28l4 2', 'none', '#1565c0', 1.5)],
    gants: ['Gants de jardin', '🧤', 'Protéger les mains (taille des ronces, des rosiers, compost).', '5 à 20 €', P('M18 58V34l-4-14 4-2 6 14V8h5v22V6h5v24V8h5v24l5-10 4 3-8 24v8z', '#ffcc80', '#e65100', 2)],
    cueille: ['Cueille-fruits', '🍎', 'Cueillir les fruits en hauteur sans abîmer ni monter à l’échelle.', '15 à 40 €', W(10, 60, 40, 22, 3.5) + P('M34 24q-4-14 6-18h14q8 6 4 18z', '#fff3e0', '#e65100') + [40, 46, 52].map(x => S(x, 8, x, 22, 1.5, '#e65100')).join('') + C(48, 28, 4, '#e53935', '#b71c1c', 1.5)],
    tamis: ['Tamis à compost', '⭕', 'Affiner le compost mûr et le terreau de semis.', '10 à 30 €', C(32, 32, 24, '#efebe9', '#6d4c41', 3.5) + [14, 22, 30, 38, 46].map(y => S(10, y, 54, y, 1, '#8d6e63')).join('') + [14, 22, 30, 38, 46].map(x => S(x, 10, x, 54, 1, '#8d6e63')).join('')],
    truelle: ['Transplantoir / truelle', '🥄', 'Planter les plants en motte, déplacer des petites plantes.', '5 à 15 €', R(26, 6, 12, 22, '#ff8a65', '#bf360c', 6) + P('M24 28h16q4 10-8 30-12-20-8-30z', '#cfd8dc', '#546e7a')],
    filet: ['Filet anti-insectes / oiseaux', '🕸️', 'Protéger choux, carottes, fraises, cerises et petits fruits.', '10 à 40 €', P('M6 20h52v34H6z', '#e8f5e9', '#2e7d32', 2) + [18, 30, 42].map(y => S(6, y + 4, 58, y + 4, 1.2, '#2e7d32')).join('') + [16, 26, 36, 46].map(x => S(x, 20, x, 54, 1.2, '#2e7d32')).join('')],
    voile: ['Voile d’hivernage / P17', '🧣', 'Protéger du gel, avancer les semis, empêcher la mouche de la carotte.', '8 à 30 €', P('M4 56q28-60 56 0z', '#f1f8e9', '#7cb342', 2.5) + S(4, 56, 60, 56, 3, '#558b2f') + P('M14 50q18-34 36 0', 'none', '#7cb342', 1.5)],
    ph: ['pH-mètre / kit de test', '🧪', 'Contrôler pH, nitrates et nitrites (hydroponie, aquaponie, sol).', '15 à 60 €', R(26, 4, 12, 40, '#eceff1', '#546e7a', 4) + R(22, 22, 20, 12, '#c8e6c9', '#2e7d32', 2) + P('M32 44v12', 'none', '#546e7a', 3) + C(32, 58, 3, '#546e7a')],
    semoir: ['Semoir à main', '🌱', 'Semer régulièrement les petites graines (carottes, radis, salades).', '8 à 25 €', R(16, 14, 32, 22, '#ffe082', '#f57f17', 8) + S(32, 38, 32, 54, 3) + C(26, 26, 2, '#6d4c41', '#6d4c41', 1) + C(34, 22, 2, '#6d4c41', '#6d4c41', 1) + C(38, 30, 2, '#6d4c41', '#6d4c41', 1)],
    godets: ['Godets et terreau de semis', '🪴', 'Semer sous abri et repiquer : godets biodégradables, plaques alvéolées, terreau fin.', '5 à 20 €', [8, 24, 40].map(x => P(`M${x} 34h14l-2 20H${x + 2}z`, '#d7ccc8', '#6d4c41', 2) + S(x + 7, 34, x + 7, 24, 2, '#2e7d32') + P(`M${x + 7} 26q-6-6-4-10 6 0 4 10zM${x + 7} 26q6-6 4-10-6 0-4 10z`, '#81c784', '#2e7d32', 1.2)).join('')],
    etiquettes: ['Étiquettes de jardin', '🏷️', 'Repérer variétés et dates de semis (voir le module Étiquettes de l’appli).', '3 à 10 €', [10, 26, 42].map((x, i) => S(x + 6, 24 + i * 3, x + 6, 58, 3, '#8d6e63') + R(x, 8 + i * 3, 12, 16, '#fff', '#546e7a', 2)).join('')],
    mastic: ['Mastic cicatrisant', '🩹', 'Protéger les grosses plaies de taille (> 3 cm) contre maladies et champignons.', '8 à 20 €', R(12, 30, 28, 26, '#a5d6a7', '#2e7d32', 4) + R(14, 24, 24, 6, '#546e7a', '#37474f', 2) + W(46, 8, 54, 40, 3) + P('M50 40l-6 10 12 0z', '#8d6e63', '#6d4c41', 1.5)],
    couteau: ['Couteau de récolte', '🔪', 'Couper choux, salades, courges, poireaux sans arracher la plante.', '8 à 20 €', R(6, 34, 20, 10, '#a1887f', '#6d4c41', 5) + P('M26 36q22-18 32-12-8 18-32 20z', '#eceff1', '#546e7a')],
    panier: ['Panier et cagettes', '🧺', 'Récolter sans abîmer et aérer les légumes.', '8 à 30 €', P('M10 28h44l-6 28H16z', '#ffcc80', '#e65100', 2.5) + [36, 44, 52].map(y => S(12, y, 52, y, 1.2, '#e65100')).join('') + P('M16 28q16-30 32 0', 'none', '#e65100', 3)],
    attaches: ['Raphia, liens et colliers', '🧵', 'Attacher branches, tiges et palissages sans les étrangler.', '3 à 10 €', P('M10 20q22-16 44 0M12 28q20-12 40 0M14 36q18-10 36 0M16 44q16-8 32 0', 'none', '#c0a060', 3) + S(32, 44, 32, 58, 2.5, '#c0a060')],
    maillet: ['Maillet', '🔨', 'Enfoncer piquets de haie, tuteurs et poteaux.', '10 à 25 €', R(12, 8, 40, 18, '#bcaaa4', '#6d4c41', 4) + W(32, 26, 32, 58, 5)],
    echelle: ['Échelle / escabeau', '🪜', 'Cueillir et tailler en hauteur en sécurité (3 points d’appui).', '40 à 120 €', S(18, 4, 12, 60, 3.5, '#8d6e63') + S(46, 4, 52, 60, 3.5, '#8d6e63') + [14, 24, 34, 44, 54].map((y, i) => S(17 - i * 1.2, y, 47 + i * 1.2, y, 2.5, '#8d6e63')).join('')],
    fil: ['Fil de fer et tendeurs', '〰️', 'Palisser framboisiers, vigne, arbres en cordon sur poteaux.', '10 à 30 €', S(4, 20, 60, 20, 2) + S(4, 36, 60, 36, 2) + R(24, 28, 16, 16, '#cfd8dc', '#546e7a', 3) + C(32, 36, 3, '#546e7a', '#546e7a', 1) + W(6, 8, 6, 58, 3) + W(58, 8, 58, 58, 3)],
    aerateur: ['Ouvre-fenêtre automatique', '🪟', 'Aérer la serre tout seul à la chaleur (cire thermosensible, sans électricité).', '25 à 60 €', R(10, 36, 44, 20, '#e8f5e9', '#546e7a', 2) + S(10, 36, 40, 16, 3) + R(24, 38, 6, 12, '#ffb74d', '#e65100', 2) + S(30, 44, 42, 28, 2.5)],
    pompe: ['Pompe / aérateur', '⚙️', 'Faire circuler l’eau et l’oxygène (aquaponie, hydroponie).', '15 à 80 €', R(8, 26, 30, 26, '#cfd8dc', '#546e7a', 4) + P('M38 36h16v-14', 'none', '#546e7a', 4) + C(23, 39, 7, '#eceff1', '#546e7a') + P('M23 33v12M17 39h12', 'none', '#546e7a', 1.5)],
    couvert: ['Chaussures et tablier', '👢', 'Travailler au sec et à l’aise, protéger des épines.', '20 à 60 €', P('M14 8v34l-8 6v8h32v-8l-8-4V8z', '#a1887f', '#6d4c41', 2.5) + S(14, 40, 30, 40, 2)],
    brouetteCompost: ['Fourche à compost', '🔱', 'Retourner le compost tous les mois pour l’aérer.', '20 à 40 €', W(32, 4, 32, 36) + P('M18 36h28', 'none', '#546e7a', 5) + [20, 27, 34, 41, 46].map(x => S(x, 36, x, 60, 2.5)).join('')]
  };
  /* ---------- Règles : quels outils pour quelle plante ---------- */
  const has = (a, id) => a.includes(id);
  const GRIMP = ['tomate', 'concombre', 'haricot-vert', 'haricot-sec', 'petit-pois', 'pois-de-senteur', 'aubergine', 'poivron', 'dahlia', 'delphinium', 'lentille', 'melon', 'courgette'];
  const FINES = ['carotte', 'radis', 'navet', 'betterave', 'panais', 'salade', 'mache', 'epinard', 'persil'];
  const CHOUX = ['chou-pomme', 'brocoli', 'chou-fleur', 'chou-kale', 'chou-rave'];
  const SMALL = ['framboisier', 'cassissier', 'groseillier', 'myrtillier', 'vigne', 'kiwi', 'mure', 'figuier'];
  const AGRUMES = ['citronnier', 'oranger', 'mandarinier', 'kumquat'];
  function pourCulture(c) {
    const o = [], add = (id, why) => { if (O[id] && !o.find(x => x.id === id)) o.push({ id, why }); };
    if (!c) return o;
    if (c.cat === 'fruit') {
      add('secateur', 'taille de formation et d’entretien (rameaux jusqu’à 2 cm)');
      if (!has(SMALL, c.id) || c.id === 'figuier') { add('ebrancheur', 'branches de 2 à 4 cm'); add('scie', 'grosses branches (plus de 4 cm)'); add('mastic', 'plaies de taille de plus de 3 cm'); add('echelle', 'taille et cueillette en hauteur'); add('cueille', 'cueillette en hauteur'); add('echenilloir', 'tailler en hauteur sans échelle'); }
      if (has(SMALL, c.id)) { add('fil', 'palissage sur fils tendus'); add('attaches', 'attacher les tiges au palissage'); add('filet', 'protéger les fruits des oiseaux'); if (c.id !== 'vigne' && c.id !== 'kiwi') add('cisaille', 'tailler la haie fruitière'); }
      if (!has(SMALL, c.id)) { add('attaches', 'tuteurage des jeunes arbres'); add('filet', 'protéger cerises et fruits des oiseaux'); }
      if ((c.gr || []).length) add('greffoir', 'greffe (fente, couronne ou écusson)');
      if (has(AGRUMES, c.id)) { add('voile', 'protéger du gel en hiver'); add('thermometre', 'surveiller la température d’hivernage'); }
      add('pulverisateur', 'traitements naturels (purin, bouillie)'); add('maillet', 'enfoncer tuteurs et piquets'); add('panier', 'récolte'); add('gants', 'protéger les mains à la taille');
      return o;
    }
    add('arrosoir', 'arrosage au pied'); add('binette', 'désherbage et binage'); add('gants', 'protéger les mains');
    if (c.sa && c.sa.length) { add('godets', 'semis sous abri'); add('etiquettes', 'repérer variétés et dates'); add('truelle', 'repiquer en motte'); }
    if (c.st && c.st.length && has(FINES, c.id)) { add('semoir', 'semer régulièrement de fines graines'); add('cordeau', 'tracer des rangs droits'); add('rateau', 'affiner le lit de semence'); }
    if (c.pl && c.pl.length) { add('plantoir', 'trous de plantation réguliers'); add('truelle', 'planter les plants en motte'); }
    if (has(GRIMP, c.id)) { add('tuteurs', 'soutenir la plante (rames, tuteurs, grillage)'); add('attaches', 'attacher les tiges'); }
    if (has(['tomate', 'aubergine', 'poivron', 'concombre', 'courgette', 'courge'], c.id)) add('secateur', 'égourmandage, effeuillage, coupe des fruits');
    if (has(['pomme-de-terre', 'mais-doux', 'poireau', 'haricot-vert'], c.id)) add('serfouette', 'butter ou biner les rangs');
    if (has(['pomme-de-terre', 'carotte', 'topinambour', 'poireau', 'celeri-rave', 'betterave', 'panais'], c.id)) add('fourche', 'arracher sans abîmer les racines');
    if (has(CHOUX, c.id)) { add('filet', 'protéger des papillons de la piéride'); add('couteau', 'couper les têtes'); }
    if (has(['carotte', 'poireau', 'oignon'], c.id)) add('voile', 'protéger de la mouche de la carotte, du poireau, de l’oignon');
    if (has(['fraisier'], c.id)) { add('filet', 'protéger les fraises des oiseaux'); add('voile', 'avancer la récolte'); }
    if (has(['ail', 'oignon', 'echalote'], c.id)) add('plantoir', 'bulbes bien espacés et à bonne profondeur');
    if (c.cat === 'aromatique' || c.cat === 'compagne') add('secateur', 'récolter et tailler les tiges');
    if (c.deco) { add('secateur', 'couper les fleurs fanées et les fleurs à bouquet'); if (!c.sa.length && !c.st.length) add('plantoir', 'planter les bulbes à bonne profondeur'); }
    if (c.cat === 'legume') { add('panier', 'récolte'); if (!o.find(x => x.id === 'couteau') && has(['salade', 'courge', 'courgette', 'poireau', 'celeri-rave', 'fenouil'], c.id)) add('couteau', 'récolte propre'); }
    return o;
  }
  /* Outils d'une structure (serre, haie, module d'eau, butte…) */
  function pourModule(m) {
    const t = HYDRO_BY[m.mod], o = [], add = (id, why) => { if (O[id] && !o.find(x => x.id === id)) o.push({ id, why }); };
    if (!t) return o;
    if (t.kind === 'serre') { add('thermometre', 'température mini-maxi : aérer ou couvrir'); add('aerateur', 'aération automatique sans électricité'); add('voile', 'protection supplémentaire par gel fort'); add('arrosoir', 'arrosage au pied le matin'); add('godets', 'semis et repiquage sous abri'); add('secateur', 'palisser et tailler les légumes-fruits'); add('attaches', 'palissage des tomates et concombres'); }
    else if (t.kind === 'perma' && m.mod === 'haie') { add('secateur', 'taille annuelle des cordons et petits fruits'); add('cisaille', 'refaire la ligne de la haie'); add('fil', 'palissage sur fils'); add('maillet', 'poteaux et piquets'); add('attaches', 'attacher les rameaux'); add('filet', 'protéger les fruits'); add('gants', 'ronces et épines'); }
    else if (t.kind === 'perma' && (m.mod === 'verger' || m.mod === 'treille')) { add('secateur', 'taille'); add('ebrancheur', 'branches moyennes'); add('scie', 'grosses branches'); add('echelle', 'cueillette et taille en hauteur'); add('mastic', 'plaies de taille'); add('cueille', 'cueillette'); add('fil', m.mod === 'treille' ? 'palissage contre le mur' : 'tuteurage'); }
    else if (t.kind === 'perma') { add('beche', 'préparer le sol et creuser'); add('rateau', 'niveler'); add('cordeau', 'tracer la forme'); add('brouette', 'apporter terre et compost'); add('gants', 'protéger les mains'); }
    else { add('ph', 'contrôler pH, nitrates et nitrites'); add('thermometre', 'température de l’eau'); add('pompe', 'circulation de l’eau et oxygénation'); add('couteau', 'récolter sans arracher'); }
    return o;
  }
  /** Tous les outils d'un jardin avec la raison de chacun. */
  function pourJardin(g) {
    const map = {}, put = (arr, src) => arr.forEach(x => { (map[x.id] = map[x.id] || { id: x.id, pour: new Set(), why: x.why }).pour.add(src); });
    const base = ['beche', 'rateau', 'binette', 'arrosoir', 'brouette', 'gants', 'cordeau', 'tamis', 'brouetteCompost', 'couvert'].map(id => ({ id, why: 'travail courant du jardin et du compost' }));
    put(base, 'le jardin');
    for (const b of g.planches || []) for (const p of b.cultures || []) { const c = Logic.byId(p.cropId); if (c) put(pourCulture(c), c.nom.split(' (')[0]); }
    for (const m of g.modules || []) { put(pourModule(m), m.nom.split(' (')[0]); for (const p of m.plants || []) { const c = Logic.byId(p.cropId); if (c) put(pourCulture(c), c.nom.split(' (')[0]); } }
    return Object.values(map).map(x => ({ id: x.id, why: x.why, pour: [...x.pour] }));
  }
  const svg = (id, size = 56) => { const o = O[id]; return o ? `<svg viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="${esc(o[0])}" xmlns="http://www.w3.org/2000/svg">${o[4]}</svg>` : ''; };
  const TIPS = ['Après chaque usage : brosser la terre, sécher, puis huiler légèrement les parties métalliques (huile de lin).', 'Affûter bêche, binette et sécateur en début de saison : une lame qui coupe net cicatrise mieux et fatigue moins.', 'Désinfecter sécateur et scie à l’alcool à 70° entre deux arbres malades pour ne pas propager les maladies.', 'Huiler le manche en bois une fois par an ; ranger les outils au sec et suspendus.'];
  return { O, svg, pourCulture, pourModule, pourJardin, TIPS };
})();

/* ---------- Affichage ---------- */
Views.outilsGrille = (list, opts) => `<div class="outils-grid">${list.map(x => { const o = Outils.O[x.id]; if (!o) return ''; return `<div class="outil"><div class="outil-ico">${Outils.svg(x.id, 58)}</div><div class="outil-t"><strong>${esc(o[0])}</strong><div class="small">${esc(x.why || o[2])}</div><div class="small muted">${esc(o[3])}${x.pour && x.pour.length ? ' · pour : ' + esc(x.pour.slice(0, 4).join(', ')) + (x.pour.length > 4 ? '…' : '') : ''}</div></div>${opts && opts.check ? `<label class="outil-ok"><input type="checkbox" data-act="outil-toggle" data-id="${esc(x.id)}" ${(Store.get().settings.outils || {})[x.id] ? 'checked' : ''}> je l’ai</label>` : ''}</div>`; }).join('')}</div>`;
Views.outilsBlock = (c) => { const l = Outils.pourCulture(c); return l.length ? `<h2>🧰 Outils à utiliser</h2>${Views.outilsGrille(l)}` : ''; };
(() => {
  const oldB = Views.ficheBody;
  Views.ficheBody = function (c, forPrint) { return oldB.call(this, c, forPrint) + (forPrint ? '' : Views.outilsBlock(c)); };
  const oldM = Views.moduleCard;
  Views.moduleCard = function (g, m) {
    const h = oldM.call(this, g, m), l = Outils.pourModule(m); if (!l.length) return h;
    const blk = `<details><summary>🧰 Outils pour ce style</summary>${Views.outilsGrille(l)}</details>`;
    return h.replace(/<\/div>\s*$/, blk + '</div>');
  };
  const oldT = Views.materielTab;
  Views.materielTab = function (g) {
    let h = oldT.call(this, g); const l = Outils.pourJardin(g); if (!l.length) return h;
    const have = Store.get().settings.outils || {}, manque = l.filter(x => !have[x.id]).length;
    return h + `<h2>🛠️ Outils de culture, d’entretien et de taille</h2><p class="small muted">Déduits de vos plantes, de vos arbres et de vos styles de culture. Cochez ceux que vous avez déjà : <b>${manque}</b> à prévoir sur ${l.length}.</p>${Views.outilsGrille(l, { check: true })}
      <h3>Entretien des outils</h3><ul class="tip-list">${Outils.TIPS.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  };
})();
