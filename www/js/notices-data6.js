/* Notices illustrées pour les autres styles de culture : planche en pleine terre (avec liste de bois), haie, verger mixte,
   serre adossée, mare, oya, allées, bassin à poissons, aquaponie, hydroponie (NFT, DWC, Kratky, tour). Dimensions en cm.
   Le texte de chaque étape reprend celui de la fiche de fabrication (FAB) pour rester cohérent. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const LN = (a, b, s, more) => Object.assign({ t: 'line', a, b, s }, more);
  const PO = (p, m, s, more) => Object.assign({ t: 'poly', p, m, s }, more);
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const find = id => FAB.find(f => f.id === id);
  const rect = (x, y, w, d, s, c) => [LN([x, y, 0], [x + w, y, 0], s, { c: c || '#555', w: 1.4, dash: 1 }), LN([x + w, y, 0], [x + w, y + d, 0], s, { c: c || '#555', w: 1.4, dash: 1 }), LN([x + w, y + d, 0], [x, y + d, 0], s, { c: c || '#555', w: 1.4, dash: 1 }), LN([x, y + d, 0], [x, y, 0], s, { c: c || '#555', w: 1.4, dash: 1 })];

  /* Construit la notice : steps = [titre, [index d'étapes de la fiche], options] */
  function mk(id, meta, steps, scene, fin) {
    const f = find(id);
    NOTICES[id] = Object.assign({}, meta, {
      etapes: steps.map(([titre, idx, o]) => Object.assign({ titre, texte: idx.map(i => f.etapes[i]).join(' ') }, o || {})),
      scene, fin
    });
    const key = id.replace(/[^a-z0-9]/gi, '') + '3d';
    Schemas[key] = () => Notice.scene(scene, null, 340, 230, f.nom);
    FAB_SCHEMAS[id] = (FAB_SCHEMAS[id] || []).filter(x => x[1] !== key).concat([['Vue 3D', key]]);
  }

  /* ============ PLANCHE DE CULTURE EN PLEINE TERRE (bordure en bois) ============ */
  FAB.push({ id: 'planche-culture', nom: 'Planche de culture en pleine terre (bordure en bois)', emoji: '🟩', niveau: 'Facile', duree: '3 à 4 h', cout: '30 à 80 €', schema: null,
    resume: 'Une planche permanente de 1,20 m de large : on ne marche jamais dessus, le sol reste souple. Ici avec une bordure en planches qui retient le paillage et les plants (facultative).',
    dims: 'Planche de 120 cm de large × 300 cm (adaptable) · bordure en planches de 20 cm de haut, épaisseur 25 mm · piquets de 35 cm tous les 1 m',
    materiel: ['2 planches de 300 cm (ép. 25 mm, haut. 20 cm), bois brut non traité : mélèze, douglas ou châtaignier', '2 planches de 120 cm (mêmes dimensions)', '6 piquets de 5 × 5 × 35 cm (un à chaque angle et un au milieu des longs côtés)', '24 vis inox 5 × 50 mm', '4 piquets et cordeau pour tracer', 'Carton brut, compost mûr (≈ 4 kg/m²), paillage de 5 cm', 'Grelinette ou fourche-bêche, râteau, niveau, visseuse'],
    etapes: ['Tracer le rectangle avec 4 piquets et un cordeau : 120 cm de large pour atteindre le milieu depuis l’allée (60 cm de portée).', 'Ameublir le sol à la grelinette sans le retourner, retirer les racines et les pierres.', 'Fixer les planches de bordure sur des piquets de 35 cm enfoncés aux angles et tous les 1 m, en les mettant de niveau.', 'Couvrir le sol de carton brun mouillé (recouvrement de 10 cm) pour étouffer les herbes.', 'Étaler 5 à 8 cm de compost mûr, puis griffer légèrement.', 'Pailler de 5 cm (paille, foin, tonte séchée) en laissant le sol nu là où on sème.', 'Semer ou planter. Ne plus jamais marcher sur la planche : tout se fait depuis les allées.'],
    conseils: ['Sans bordure, la planche fonctionne aussi : redressez simplement les bords à la râteau.', 'Pour une planche plus longue, ajoutez un piquet tous les 1 m.', 'Le bois non traité dure 8 à 12 ans ; évitez le bois traité autoclave.', 'Liste de bois pour une autre longueur : 2 planches de la longueur, 2 planches de 120 cm, 1 piquet par mètre et par côté.'] });
  { const g = [GR(-40, -40, 340, 160)];
    [[-3, -3], [297, -3], [-3, 123], [297, 123]].forEach(([x, y]) => g.push(B(x, y, 0, 5, 5, 35, 'dark', 0)));
    g.push(...rect(0, 0, 300, 120, 0), DM([0, -15, 0], [300, -15, 0], '300 cm', 0), DM([-15, 0, 0], [-15, 120, 0], '120 cm', 0));
    g.push(B(0, 0, 0, 300, 120, 6, 'soil', 1, { o: 10 }), AR([150, -30, 20], [150, 10, 10], 1));
    g.push(B(0, -2.5, 0, 300, 2.5, 20, 'wood', 2), B(0, 120, 0, 300, 2.5, 20, 'wood', 2), B(-2.5, -2.5, 0, 2.5, 125, 20, 'wood', 2), B(300, -2.5, 0, 2.5, 125, 20, 'wood', 2), TG([150, -2, 26], 'A', 2), TG([-3, 60, 26], 'B', 2));
    [100, 200].forEach(x => g.push(B(x, -6, 0, 5, 3.5, 35, 'dark', 2), B(x, 122.5, 0, 5, 3.5, 35, 'dark', 2)));
    g.push(TG([100, -8, 40], 'C', 2), B(0, 0, 6, 300, 120, 0.8, 'carton', 3, { o: 11 }));
    g.push(B(0, 0, 6.8, 300, 120, 7, 'dark', 4, { o: 12 }), B(0, 0, 13.8, 300, 120, 4, 'straw', 5, { o: 13 }));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) g.push(B(30 + i * 60, 22 + j * 38, 17.8, 8, 8, 12, 'green', 6, { o: 3000 + i * 5 + j }));
    mk('planche-culture', { duree: '3 à 4 heures', personnes: '1 à 2 personnes', niveau: 'Facile', avant: 'Liste de bois pour une planche de 120 × 300 cm : 2 planches de 300 cm et 2 de 120 cm (ép. 25 mm, haut. 20 cm) + 6 piquets de 35 cm. Pour une autre longueur, gardez 2 planches de 120 cm, 2 de la longueur voulue et 1 piquet par mètre et par côté.',
      pieces: [{ k: 'A', nom: 'Planche longue, bois brut non traité (ép. 25 mm)', qte: 2, box: [300, 2.5, 20] }, { k: 'B', nom: 'Planche courte, bois brut non traité (ép. 25 mm)', qte: 2, box: [120, 2.5, 20] }, { k: 'C', nom: 'Piquet 5 × 5 cm', qte: 6, box: [5, 5, 35], m: 'dark' }],
      quincaillerie: [{ ico: '🔩', nom: 'Vis inox 5 × 50', qte: 24 }, { ico: '📏', nom: 'Piquets et cordeau de traçage', qte: 4 }],
      outils: ['📏 Mètre et cordeau', '🔩 Visseuse', '🔨 Maillet', '🧰 Niveau', '🪏 Grelinette', '🧹 Râteau'] },
      [['Tracer', [0], { pieces: [] }], ['Ameublir le sol', [1], { pieces: [] }], ['Poser la bordure', [2], { pieces: ['A × 2', 'B × 2', 'C × 6'], verif: 'La bordure est de niveau et les angles sont d’équerre.' }], ['Poser le carton', [3], { pieces: [] }], ['Ajouter le compost', [4], { pieces: [] }], ['Pailler', [5], { pieces: [] }], ['Semer ou planter', [6], { pieces: [] }]], g,
      'Votre planche est prête : on cultive depuis les allées, sans jamais marcher sur la terre.'); }

  /* ============ HAIE CHAMPÊTRE FRUITIÈRE ============ */
  { const g = [GR(-40, -40, 560, 140)];
    [0, 250, 500].forEach(x => { g.push(B(x, 22, 0, 4, 4, 30, 'dark', 0), B(x, 72, 0, 4, 4, 30, 'dark', 0)); });
    g.push(LN([0, 25, 0], [500, 25, 0], 0, { c: '#555', w: 1.4, dash: 1 }), LN([0, 75, 0], [500, 75, 0], 0, { c: '#555', w: 1.4, dash: 1 }), DM([0, 120, 0], [500, 120, 0], '5 m (plants tous les 1 m)', 0), DM([-15, 25, 0], [-15, 75, 0], '50 cm', 0));
    g.push(B(0, -5, 0, 505, 110, 0.8, 'carton', 1, { o: 10 }));
    for (let i = 0; i < 5; i++) { g.push(B(45 + i * 100, 22, 0, 10, 10, 50, 'green', 2, { o: 3000 + i * 2 }), B(95 + i * 100, 72, 0, 10, 10, 50, 'green', 2, { o: 3000 + i * 2 + 1 })); }
    g.push(TG([50, 15, 58], 'A', 2), B(0, -5, 0.8, 505, 110, 3, 'straw', 3, { o: 20, op: 0.5 }), TG([250, 110, 8], 'B', 3), B(25, 40, 0, 3, 3, 90, 'dark', 3, { o: 3100 }), B(475, 40, 0, 3, 3, 90, 'dark', 3, { o: 3100 }), TG([25, 40, 96], 'C', 3));
    g.push(DM([45, 27, 0], [45, 27, 30], '30 cm', 4), AR([250, 50, 70], [250, 50, 40], 4));
    g.push(B(150, 22, 0, 12, 12, 200, 'green', 5, { o: 3500, op: 0.55 }), DM([160, 20, 0], [160, 20, 200], '≤ 2 m', 5));
    mk('haie', { duree: '1 journée pour 10 m', personnes: '1 à 2 personnes', niveau: 'Moyen', avant: 'Plantez de novembre à mars, hors gel. Deux rangs décalés espacés de 50 cm, un plant tous les 1 m (60 cm pour les arbustes) : en quinconce, ils font une haie dense qui abrite la faune.',
      pieces: [{ k: 'A', nom: 'Plant à racines nues (noisetier, cassis, sureau…)', qte: '1 par mètre et par rang', box: [10, 10, 50], m: 'green' }, { k: 'B', nom: 'Paillage (paille, BRF) sur carton', qte: 1, box: [100, 100, 3], m: 'straw' }, { k: 'C', nom: 'Piquet de protection (chevreuils)', qte: 2, box: [4, 4, 90], m: 'dark' }],
      quincaillerie: [{ ico: '🧵', nom: 'Toile ou gaine de protection', qte: 'lot' }, { ico: '💧', nom: 'Arrosoir', qte: 1 }],
      outils: ['🪏 Bêche', '⛏️ Pioche', '✂️ Sécateur', '📏 Cordeau', '🪣 Arrosoir'] },
      [['Tracer les deux lignes', [0], { pieces: [] }], ['Poser le carton', [1], { pieces: [] }], ['Planter en quinconce', [2], { pieces: ['A × 10'], astuce: 'Mélangez les espèces : une maladie ou un ravageur ne touchera pas toute la haie.' }], ['Arroser et pailler', [3], { pieces: ['B × 1', 'C × 2'] }], ['Tailler la 1re année', [4], { pieces: [] }], ['Entretenir', [5], { pieces: [] }]], g,
      'Votre haie se densifie en 3 ans et nourrit oiseaux, insectes et famille.'); }

  /* ============ VERGER MIXTE ============ */
  { const g = [GR(-60, -60, 900, 500)];
    const P = []; [0, 400, 800].forEach(x => [0, 400].forEach(y => P.push([x, y])));
    P.forEach(([x, y]) => g.push(B(x - 2, y - 2, 0, 4, 4, 14, 'dark', 0)));
    g.push(DM([0, -30, 0], [400, -30, 0], '4 m', 0), DM([-30, 0, 0], [-30, 400, 0], '4 m', 0), TG([0, 0, 22], 'A', 0));
    P.forEach(([x, y], i) => { g.push(B(x - 60, y - 60, 0, 120, 120, 2, 'straw', 1, { o: i * 10 }), B(x - 4, y - 4, 2, 8, 8, 130, 'dark', 1, { o: 1000 + i * 10 }), B(x + 12, y - 3, 2, 3, 3, 150, 'wood', 1, { o: 1001 + i * 10 }), B(x - 35, y - 35, 110, 70, 70, 60, 'green', 1, { o: 2000 + i * 10, op: 0.85 })); });
    g.push(TG([0, 70, 6], 'B', 1), TG([60, -60, 6], 'C', 1));
    P.forEach(([x, y], i) => [[-45, 20], [40, -30], [30, 45]].forEach(([dx, dy], j) => g.push(B(x + dx - 6, y + dy - 6, 2, 12, 12, 22, 'green', 2, { o: 2500 + i * 10 + j }))));
    g.push(TG([-45, 20, 30], 'D', 2), B(-35, -95, 2, 30, 30, 50, 'green', 3, { o: 2600, m: 'green' }), AR([-20, -95, 70], [-20, -95, 50], 3), TG([-20, -95, 78], 'faucher', 3));
    g.push(DM([810, 0, 0], [810, 0, 180], '≈ 2 m', 4), AR([860, 60, 160], [860, 60, 130], 4));
    mk('verger-mixte', { duree: '1 journée pour 6 arbres', personnes: '2 personnes', niveau: 'Moyen', avant: 'Plantez de novembre à mars hors gel. Choisissez au moins 2 variétés compatibles pour la pollinisation, et orientez les arbres les plus hauts au nord.',
      pieces: [{ k: 'A', nom: 'Arbre fruitier demi-tige (racines nues)', qte: 6, box: [8, 8, 130], m: 'dark' }, { k: 'B', nom: 'Tuteur et protection', qte: 6, box: [3, 3, 150] }, { k: 'C', nom: 'Disque de paillis de 1,2 m', qte: 6, box: [120, 120, 2], m: 'straw' }, { k: 'D', nom: 'Plantes compagnes (consoude, ciboulette, souci, lavande)', qte: 18, box: [12, 12, 22], m: 'green' }],
      quincaillerie: [{ ico: '🧵', nom: 'Lien souple pour tuteurs', qte: 6 }, { ico: '🥕', nom: 'Protections contre lapins', qte: 6 }],
      outils: ['🪏 Bêche', '⛏️ Pioche', '🔨 Maillet', '✂️ Sécateur', '🪣 Arrosoir'] },
      [['Marquer les arbres', [0], { pieces: ['A × 6'] }], ['Planter, tuteurer, pailler', [1], { pieces: ['A × 6', 'B × 6', 'C × 6'] }], ['Planter les compagnes', [2], { pieces: ['D × 18'] }], ['Faucher la consoude', [3], { pieces: [] }], ['Tailler en hiver', [4], { pieces: [] }]], g,
      'Votre verger associe arbres, aromatiques et fleurs qui protègent et nourrissent le sol.'); }

  /* ============ SERRE ADOSSÉE ============ */
  { const g = [GR(-40, -60, 460, 260)];
    g.push(B(0, -15, 0, 400, 15, 240, 'stone', 0, { o: -500 }), TG([200, -16, 248], 'Mur sud', 0));
    g.push(B(0, 0, 0, 400, 5, 8, 'wood', 1), B(0, 195, 0, 400, 5, 8, 'wood', 1), B(0, 0, 0, 5, 200, 8, 'wood', 1), B(395, 0, 0, 5, 200, 8, 'wood', 1), TG([200, 198, 14], 'E', 1));
    [0, 133, 267, 395].forEach(x => g.push(B(x, 193, 8, 5, 5, 112, 'wood', 2, { o: 900 + x }), LN([x + 2, 1, 236], [x + 2, 195, 122], 2, { c: '#8d6e63', w: 3 })));
    g.push(B(0, 0, 236, 400, 5, 8, 'dark', 2, { o: -400 }), TG([0, 5, 250], 'D', 2), TG([0, 195, 125], 'B', 2), TG([70, 100, 190], 'C', 2));
    g.push(PO([[0, 1, 240], [400, 1, 240], [400, 195, 120], [0, 195, 120]], 'glass', 3, { op: 0.4 }), PO([[0, 198, 8], [400, 198, 8], [400, 198, 120], [0, 198, 120]], 'glass', 3, { op: 0.4 }), PO([[400, 0, 8], [400, 198, 8], [400, 198, 120], [400, 0, 240]], 'glass', 3, { op: 0.4 }), PO([[0, 0, 8], [0, 198, 8], [0, 198, 120], [0, 0, 240]], 'glass', 3, { op: 0.35 }), TG([300, 100, 190], 'F', 3));
    g.push(B(150, 199, 8, 100, 3, 105, 'wood', 4, { o: 1500, op: 0.7 }), TG([200, 203, 116], 'porte', 4), B(60, 100, 228, 80, 60, 5, 'metal', 4, { o: 1600 }), TG([100, 130, 240], 'ouvrant', 4), B(330, 199, 8, 50, 3, 25, 'metal', 4, { o: 1501 }), TG([355, 203, 40], 'aération basse', 4));
    g.push(B(0, -1, 0, 400, 1, 240, 'foil', 5, { o: -300 }), TG([200, -2, 120], 'Mur blanc', 5));
    mk('serre-adossee', { duree: '3 à 5 jours', personnes: '2 personnes', niveau: 'Difficile', avant: 'Le mur doit être sain, porteur et orienté sud ou sud-est. Prévoyez des aérations haute et basse (10 % de la surface) : une serre mal ventilée brûle les plants en été.',
      pieces: [{ k: 'A', nom: 'Poteau avant 6 × 6 cm (1,2 m)', qte: 4, box: [6, 6, 120] }, { k: 'B', nom: 'Chevron 5 × 8 cm (2,4 m)', qte: 5, box: [5, 8, 240] }, { k: 'C', nom: 'Panneau polycarbonate alvéolaire 10 mm', qte: 5, box: [100, 1, 200], m: 'glass' }, { k: 'D', nom: 'Lisse murale (4 m)', qte: 1, box: [400, 5, 8], m: 'dark' }, { k: 'E', nom: 'Lisse basse d’assise (4 m)', qte: 2, box: [400, 5, 8] }, { k: 'F', nom: 'Vitrage de côté', qte: 2, box: [200, 1, 150], m: 'glass' }],
      quincaillerie: [{ ico: '🔩', nom: 'Vis inox et chevilles pour le mur', qte: 'lot' }, { ico: '🧷', nom: 'Joints et capuchons d’étanchéité', qte: 'lot' }, { ico: '🚪', nom: 'Porte vitrée et ouvrant de toit', qte: 1 }],
      outils: ['🔩 Visseuse', '🧰 Niveau', '📏 Mètre', '🪜 Escabeau', '🔨 Marteau', '🪚 Scie'] },
      [['Contrôler le mur', [0], { pieces: [] }], ['Faire l’assise', [1], { pieces: ['E × 2'] }], ['Monter la structure', [2], { pieces: ['A × 4', 'B × 5', 'D × 1'], pers: 'À deux pour poser les chevrons.' }], ['Poser le vitrage', [3], { pieces: ['C × 5', 'F × 2'] }], ['Porte et aérations', [4], { pieces: [] }], ['Peindre le mur', [5], { pieces: [] }]], g,
      'Votre serre adossée prolonge la saison et protège du gel les cultures fragiles.'); }

  /* ============ MARE NATURELLE ============ */
  { const g = [GR(-100, -100, 400, 300)];
    g.push(...rect(0, 0, 300, 200, 0, '#2d62b8'), TG([150, -6, 6], 'Mare', 0), DM([0, 215, 0], [300, 215, 0], '3 m', 0));
    g.push(B(-40, -30, 0, 40, 260, 10, 'soil', 1, { o: 1 }), B(300, -30, 0, 40, 260, 10, 'soil', 1, { o: 1 }), B(0, 200, 0, 300, 30, 10, 'soil', 1, { o: 2 }), B(0, -30, 0, 300, 30, 10, 'soil', 1, { o: 0 }));
    g.push(B(0, 0, 0, 300, 200, 0.6, 'green', 1, { o: 20 }), B(0, 70, 0.6, 300, 130, 0.6, 'soil', 1, { o: 21 }), B(60, 90, 1.2, 180, 90, 0.6, 'black', 1, { o: 22 }), TG([20, 20, 4], 'marais 10 cm', 1), TG([20, 120, 4], '30 cm', 1), TG([150, 135, 6], 'profond 60–80 cm', 1));
    g.push(B(0, 0, 1.8, 300, 200, 2, 'straw', 2, { o: 30 }), B(0, 0, 3.8, 300, 200, 0.6, 'foil', 2, { o: 31 }), TG([150, 100, 10], 'sable + feutre', 2));
    g.push(B(-20, -20, 4.4, 340, 240, 0.8, 'black', 3, { o: 32 }), B(0, 0, 4.6, 300, 200, 0.8, 'black', 3, { o: 33 }), TG([-10, 110, 10], 'bâche EPDM', 3), DM([-20, 230, 0], [0, 230, 0], '30 cm', 3));
    g.push(B(0, 0, 5.4, 300, 200, 1.5, 'glass', 4, { o: 34, op: 0.6 }));
    for (let i = 0; i < 9; i++) g.push(B(4 + i * 32, -8, 0, 18, 12, 9, 'stone', 4, { o: 3500 + i }), B(4 + i * 32, 196, 0, 18, 12, 9, 'stone', 4, { o: 3600 + i }));
    [[40, 30], [220, 40], [250, 150], [60, 160], [120, 20]].forEach(([x, y], i) => g.push(B(x, y, 5.5, 10, 10, 30, 'green', 5, { o: 3700 + i })));
    g.push(TG([150, 100, 16], 'pas de poissons', 5));
    mk('mare', { duree: '1 à 2 jours', personnes: '2 personnes', niveau: 'Avancé', avant: 'Choisissez un endroit semi-ombragé, loin des arbres à feuilles tombantes. Les berges en pente douce (1/3) permettent aux animaux d’entrer et de sortir : prévoyez une zone très peu profonde.',
      pieces: [{ k: 'A', nom: 'Bâche EPDM 1 mm (taille du trou + 1 m)', qte: 1, box: [450, 350, 1], m: 'black' }, { k: 'B', nom: 'Feutre géotextile', qte: 1, box: [450, 350, 0.5], m: 'foil' }, { k: 'C', nom: 'Sable fin (100 L)', qte: 1, box: [300, 200, 5], m: 'straw' }, { k: 'D', nom: 'Pierres de bordure', qte: 18, box: [18, 12, 9], m: 'stone' }, { k: 'E', nom: 'Plantes aquatiques locales', qte: 5, box: [10, 10, 30], m: 'green' }],
      quincaillerie: [{ ico: '📏', nom: 'Cordeau et piquets', qte: 'lot' }, { ico: '🧰', nom: 'Niveau à bulle', qte: 1 }],
      outils: ['🪏 Pelle', '⛏️ Pioche', '🧰 Niveau', '🧤 Gants', '🛒 Brouette'] },
      [['Choisir et tracer', [0], { pieces: [] }], ['Creuser les paliers', [1], { pieces: [] }], ['Sable et feutre', [2], { pieces: ['C × 1', 'B × 1'] }], ['Poser la bâche', [3], { pieces: ['A × 1'] }], ['Remplir et border', [4], { pieces: ['D × 18'] }], ['Planter et attendre', [5], { pieces: ['E × 5'] }]], g,
      'Votre mare attire grenouilles, libellules et auxiliaires, sans aucun poisson.'); }

  /* ============ OYA ============ */
  { const g = [GR(-40, -40, 160, 160)];
    g.push(B(0, 0, 0, 120, 120, 1, 'soil', 0, { o: -10 }), B(140, 20, 0, 16, 16, 20, 'brick', 0, { o: 50 }), TG([148, 28, 26], 'A', 0), B(140, 60, 0, 6, 6, 1, 'stone', 0, { o: 51 }), TG([143, 63, 6], 'trou bouché', 0));
    g.push(B(140, 20, 20, 16, 16, 20, 'brick', 1, { o: 52 }), B(142, 38, 0, 12, 4, 2, 'black', 1, { o: 53 }), TG([148, 46, 6], 'silicone', 1));
    g.push(B(50, 50, 0, 20, 20, 1.6, 'black', 2, { o: 60 }), TG([60, 60, 8], 'trou', 2), AR([60, 60, 40], [60, 60, 6], 2));
    g.push(B(50, 50, 0, 20, 20, 42, 'brick', 3, { o: 61 }), TG([60, 60, 48], 'dépasse de 2 cm', 3));
    g.push(B(55, 55, 42, 10, 10, 3, 'stone', 4, { o: 62 }), B(20, 20, 1, 80, 80, 3, 'straw', 4, { o: 40, op: 0.55 }), AR([60, 25, 60], [60, 45, 50], 4), TG([60, 20, 66], 'eau', 4));
    [[20, 20], [90, 20], [20, 90], [90, 90], [60, 100], [60, 15]].forEach(([x, y], i) => g.push(B(x, y, 1, 9, 9, 14, 'green', 5, { o: 3000 + i })));
    mk('oya', { duree: '30 minutes', personnes: '1 personne', niveau: 'Facile', avant: 'Prenez de la terre cuite non vernie, poreuse : l’eau suinte lentement vers les racines. Une oya de 2 à 4 L arrose environ 1 m² et divise la consommation d’eau par 3.',
      pieces: [{ k: 'A', nom: 'Pot en terre cuite non verni (2 à 4 L)', qte: 2, box: [16, 16, 20], m: 'brick' }, { k: 'B', nom: 'Bouchon ou soucoupe de couverture', qte: 1, box: [10, 10, 3], m: 'stone' }],
      quincaillerie: [{ ico: '🧴', nom: 'Silicone ou colle étanche', qte: 1 }],
      outils: ['🪏 Pelle', '🪣 Arrosoir'] },
      [['Boucher le fond', [0], { pieces: ['A × 1'] }], ['Assembler les deux pots', [1], { pieces: ['A × 2'] }], ['Creuser le trou', [2], { pieces: [] }], ['Enterrer l’oya', [3], { pieces: ['A × 2'] }], ['Remplir, couvrir et pailler', [4], { pieces: ['B × 1'] }], ['Recharger', [5], { pieces: [] }]], g,
      'Votre oya arrose les racines à la demande, avec très peu d’eau.'); }

  /* ============ ALLÉES ET CHEMINS ============ */
  { const g = [GR(-60, -40, 560, 460)];
    const beds = [0, 170, 340];
    beds.forEach(x => g.push(B(x, 0, 0, 120, 400, 6, 'soil', 0, { o: x })));
    beds.forEach(x => g.push(...rect(x, 0, 120, 400, 0, '#444')));
    [[-5, -5], [485, -5], [-5, 405], [485, 405]].forEach(([x, y]) => g.push(B(x, y, 0, 5, 5, 30, 'dark', 0, { o: 9000 })));
    g.push(DM([0, -20, 0], [120, -20, 0], '120 cm', 0), DM([120, -20, 0], [170, -20, 0], '50 cm', 1), DM([0, 415, 0], [460, 415, 0], 'allée principale 80 à 100 cm', 1));
    g.push(DM([520, 0, 0], [520, 400, 0], '5 à 6 m maxi', 2), B(0, 190, 0, 460, 20, 0.5, 'carton', 2, { o: 5, op: 0.6 }), TG([230, 200, 8], 'passage', 2));
    g.push(AR([530, 440, 0], [530, 340, 0], 3), TG([530, 455, 6], 'N', 3), TG([530, 330, 6], 'Nord', 3));
    [120, 290].forEach((x, i) => g.push(B(x, 0, 0, 50, 400, 0.8, 'carton', 4, { o: 100 + i }), B(x, 0, 0.8, 50, 400, 8, 'straw', 4, { o: 200 + i })));
    g.push(AR([145, 200, 40], [145, 200, 10], 4), TG([145, 200, 48], 'A', 4), TG([315, 200, 48], 'B', 4));
    g.push(TG([60, 200, 20], '🚫 ne pas marcher', 5), TG([145, 100, 28], 'marcher ici', 5));
    g.push(B(120, 0, 8.8, 50, 400, 3, 'straw', 6, { o: 300 }), B(290, 0, 8.8, 50, 400, 3, 'straw', 6, { o: 301 }), TG([145, 300, 40], 'chaque année', 6));
    mk('allees', { duree: '1 à 3 heures', personnes: '1 à 2 personnes', niveau: 'Facile', avant: 'Les allées se tracent avant les planches : 40 à 50 cm entre planches, 80 à 100 cm pour l’allée principale où passe la brouette.',
      pieces: [{ k: 'A', nom: 'Carton brun sans impression', qte: '1 m² par m² d’allée', box: [120, 100, 1], m: 'carton' }, { k: 'B', nom: 'Copeaux, paille ou broyat (8 à 10 cm)', qte: '0,1 m³ par m²', box: [100, 100, 8], m: 'straw' }],
      quincaillerie: [{ ico: '📏', nom: 'Piquets et cordeau', qte: 'lot' }, { ico: '🧱', nom: 'Bordures en planches, pierres ou briques (facultatif)', qte: 'lot' }],
      outils: ['📏 Cordeau', '🧹 Râteau', '🛒 Brouette', '✂️ Cutter'] },
      [['Tracer les planches', [0], { pieces: [] }], ['Prévoir les allées', [1], { pieces: [] }], ['Limiter la longueur', [2], { pieces: [] }], ['Orienter nord-sud', [3], { pieces: [] }], ['Carton et copeaux', [4], { pieces: ['A × 1', 'B × 1'] }], ['Ne plus marcher sur les planches', [5], { pieces: [] }], ['Renouveler chaque année', [6], { pieces: [] }]], g,
      'Vos allées restent propres, sans mauvaises herbes, et nourrissent vos planches.'); }

  /* ============ BASSIN À POISSONS ============ */
  { const g = [GR(-100, -100, 400, 300)];
    g.push(...rect(0, 0, 300, 200, 0, '#2d62b8'), TG([150, -6, 6], 'Mi-ombre · 30 mA', 0), AR([-60, 100, 60], [-10, 100, 10], 0));
    g.push(B(0, 0, 0, 300, 200, 0.6, 'green', 1, { o: 20 }), B(0, 0, 0.6, 300, 60, 0.6, 'soil', 1, { o: 21 }), B(80, 70, 1.2, 100, 100, 0.6, 'black', 1, { o: 22 }), TG([20, 20, 4], 'étagère 20 cm', 1), TG([20, 120, 4], 'palier 50 cm', 1), TG([130, 120, 6], '0,9 m', 1));
    g.push(LN([0, 0, 25], [300, 0, 25], 2, { c: '#d32f2f', w: 2 }), LN([0, 200, 25], [300, 200, 25], 2, { c: '#d32f2f', w: 2 }), TG([150, 0, 32], 'niveau', 2));
    g.push(B(0, 0, 1.2, 300, 200, 3, 'straw', 3, { o: 30 }), B(-20, -20, 4.2, 340, 240, 0.8, 'black', 3, { o: 31 }), TG([-10, 110, 10], 'bâche EPDM', 3));
    g.push(B(0, 0, 5, 300, 200, 1.5, 'glass', 4, { o: 32, op: 0.6 }));
    for (let i = 0; i < 9; i++) g.push(B(4 + i * 32, -8, 0, 18, 12, 9, 'stone', 4, { o: 3500 + i }), B(4 + i * 32, 196, 0, 18, 12, 9, 'stone', 4, { o: 3600 + i }));
    g.push(B(120, 90, 6, 16, 16, 12, 'black', 5, { o: 3700 }), B(150, 100, 6, 8, 8, 6, 'metal', 5, { o: 3701 }), LN([128, 98, 18], [128, 98, 60], 5, { c: '#222', w: 3 }), TG([128, 98, 66], 'pompe', 5), TG([154, 104, 16], 'air', 5));
    g.push(B(0, 0, 6.6, 300, 200, 0.8, 'metal', 6, { o: 3800, op: 0.35 }), TG([150, 100, 14], 'grille', 6));
    [[40, 30], [230, 30], [250, 150]].forEach(([x, y], i) => g.push(B(x, y, 6.5, 10, 10, 30, 'green', 7, { o: 3900 + i })));
    [[100, 100], [140, 120], [110, 130]].forEach(([x, y], i) => g.push(B(x, y, 7, 18, 6, 5, 'red', 8, { o: 4000 + i })));
    mk('bassin-poissons', { duree: '2 à 3 jours', personnes: '2 personnes', niveau: 'Avancé', avant: 'Branchez la pompe sur une prise protégée par un disjoncteur différentiel 30 mA. Le bassin doit avoir une zone profonde de 0,9 m et une sortie en pente pour les animaux, sinon l’eau gèle jusqu’au fond.',
      pieces: [{ k: 'A', nom: 'Bâche EPDM 1,0 à 1,2 mm', qte: 1, box: [450, 350, 1], m: 'black' }, { k: 'B', nom: 'Sable de lit 5 cm', qte: 1, box: [300, 200, 5], m: 'straw' }, { k: 'C', nom: 'Pierres plates de bordure', qte: 18, box: [18, 12, 9], m: 'stone' }, { k: 'D', nom: 'Pompe immergée avec préfiltre', qte: 1, box: [16, 16, 12], m: 'black' }, { k: 'E', nom: 'Diffuseur d’air', qte: 1, box: [8, 8, 6], m: 'metal' }, { k: 'F', nom: 'Grille de sécurité', qte: 1, box: [300, 200, 1], m: 'metal' }],
      quincaillerie: [{ ico: '🔌', nom: 'Câble extérieur + disjoncteur 30 mA', qte: 1 }, { ico: '🧪', nom: 'Test pH et ammoniaque', qte: 1 }],
      outils: ['🪏 Pelle', '🧰 Niveau', '📏 Cordeau', '🧤 Gants', '🛒 Brouette'] },
      [['Choisir l’emplacement', [0], { pieces: [] }], ['Creuser en étages', [1], { pieces: [] }], ['Mettre de niveau', [2], { pieces: [] }], ['Sable, feutre et bâche', [3], { pieces: ['B × 1', 'A × 1'] }], ['Remplir et border', [4], { pieces: ['C × 18'] }], ['Pompe et air', [5], { pieces: ['D × 1', 'E × 1'] }], ['Sécuriser', [6], { pieces: ['F × 1'] }], ['Planter', [7], { pieces: [] }], ['Introduire les poissons', [8], { pieces: [], attention: 'Un poisson introduit trop vite dans une eau instable meurt souvent.' }]], g,
      'Votre bassin est prêt à accueillir poissons et plantes d’eau.'); }

  /* ============ AQUAPONIE À MÉDIA ============ */
  { const g = [GR(-60, -60, 400, 300)];
    g.push(B(0, 0, 0, 100, 120, 100, 'glass', 0, { o: 100 }), TG([50, 60, 108], 'Cuve 1 000 L', 0));
    const lits = [[160, 0], [160, 120]];
    lits.forEach(([x, y]) => [[x + 2, y + 2], [x + 112, y + 2], [x + 2, y + 92], [x + 112, y + 92]].forEach(([px, py]) => g.push(B(px, py, 0, 6, 6, 100, 'wood', 1, { o: 500 + px + py }))));
    lits.forEach(([x, y], i) => g.push(B(x, y, 100, 120, 100, 6, 'wood', 1, { o: 800 + i })));
    lits.forEach(([x, y], i) => g.push(B(x, y, 106, 120, 100, 30, 'stone', 2, { o: 900 + i, op: 0.9 }), B(x + 6, y + 6, 136, 108, 88, 0.4, 'straw', 5, { o: 1700 + i })));
    lits.forEach(([x, y], i) => g.push(B(x + 100, y + 80, 106, 8, 8, 32, 'metal', 2, { o: 1000 + i })));
    g.push(TG([164, 50, 112], 'lit 30 cm', 2), TG([212, 88, 150], 'siphon', 2));
    g.push(B(100, 90, 0, 12, 12, 8, 'black', 3, { o: 1100 }), LN([106, 96, 8], [106, 96, 100], 3, { c: '#1565c0', w: 3 }), LN([106, 96, 100], [220, 96, 110], 3, { c: '#1565c0', w: 3 }), TG([106, 96, 106], 'pompe', 3));
    g.push(LN([280, 190, 100], [280, 190, 40], 4, { c: '#444', w: 4 }), LN([280, 190, 40], [50, 130, 40], 4, { c: '#444', w: 4 }), LN([50, 130, 40], [50, 120, 40], 4, { c: '#444', w: 4 }), TG([200, 160, 48], 'retour', 4));
    g.push(B(166, 6, 106, 108, 88, 30, 'brick', 5, { o: 1200, op: 0.5 }), B(166, 126, 106, 108, 88, 30, 'brick', 5, { o: 1201, op: 0.5 }), B(2, 2, 2, 96, 116, 60, 'glass', 5, { o: 101, op: 0.35 }), TG([50, 60, 70], 'eau déchlorée', 5));
    g.push(TG([60, 60, 40], '4 à 6 semaines', 6), AR([60, 60, 96], [60, 60, 70], 6));
    [[20, 20], [60, 40], [90, 70], [30, 70]].forEach(([x, y], i) => [0, 1].forEach(j => g.push(B(lits[j][0] + x, lits[j][1] + y, 136, 10, 10, 16, 'green', 7, { o: 5000 + i * 2 + j }))));
    [[20, 30], [50, 60], [30, 80]].forEach(([x, y], i) => g.push(B(x, y, 70, 16, 6, 5, 'red', 8, { o: 6000 + i })));
    mk('aquaponie-media', { duree: '2 à 3 jours + 6 semaines de cyclage', personnes: '2 personnes', niveau: 'Avancé', avant: 'L’aquaponie associe poissons et plantes en circuit fermé : les déjections des poissons nourrissent les plantes, qui purifient l’eau. Les lits de culture pèsent environ 400 kg chacun : la structure doit être très solide.',
      pieces: [{ k: 'A', nom: 'Cuve IBC de 1 000 L propre', qte: 1, box: [100, 120, 100], m: 'glass' }, { k: 'B', nom: 'Poteau 6 × 6 cm (1 m)', qte: 8, box: [6, 6, 100] }, { k: 'C', nom: 'Lit de culture (IBC coupé, 30 cm)', qte: 2, box: [120, 100, 30], m: 'stone' }, { k: 'D', nom: 'Siphon à cloche', qte: 2, box: [8, 8, 32], m: 'metal' }, { k: 'E', nom: 'Pompe immergée 800 à 1 200 L/h', qte: 1, box: [12, 12, 8], m: 'black' }],
      quincaillerie: [{ ico: '🔩', nom: 'Tuyaux et raccords 40 mm', qte: 'lot' }, { ico: '⚪', nom: 'Billes d’argile 8–16 mm (0,7 m³)', qte: 1 }, { ico: '🧪', nom: 'Tests pH, ammoniaque, nitrites, nitrates', qte: 1 }],
      outils: ['🔩 Visseuse', '🧰 Niveau', '🪚 Scie', '🔧 Clé plate', '🧤 Gants'] },
      [['Poser la cuve', [0], { pieces: ['A × 1'] }], ['Construire la structure', [1], { pieces: ['B × 8'], attention: 'Chaque lit plein pèse ≈ 400 kg.' }], ['Poser les lits et siphons', [2], { pieces: ['C × 2', 'D × 2'] }], ['Relier la pompe', [3], { pieces: ['E × 1'] }], ['Brancher le retour', [4], { pieces: [] }], ['Remplir billes et eau', [5], { pieces: [] }], ['Cycler', [6], { pieces: [] }], ['Planter', [7], { pieces: [] }], ['Introduire les poissons', [8], { pieces: [] }]], g,
      'Votre système aquaponique produit poissons et légumes avec très peu d’eau.'); }

  /* ============ HYDROPONIE : NFT ============ */
  { const g = [GR(-60, -60, 380, 200)];
    [[0, 0], [290, 0], [0, 100], [290, 100]].forEach(([x, y]) => g.push(B(x, y, 0, 6, 6, 90, 'wood', 0, { o: 100 + x + y })));
    g.push(B(0, 0, 90, 300, 6, 4, 'wood', 0, { o: 800 }), B(0, 100, 90, 300, 6, 4, 'wood', 0, { o: 801 }), B(0, 0, 90, 6, 106, 4, 'wood', 0, { o: 802 }), B(294, 0, 90, 6, 106, 4, 'wood', 0, { o: 803 }), DM([-20, 0, 0], [-20, 0, 90], '90 cm', 0), TG([150, 53, 98], 'pente 1–2 %', 0));
    [0, 1, 2, 3].forEach(i => g.push(B(-5, 12 + i * 25, 94, 310, 10, 7, 'metal', 0, { o: 1000 + i })));
    [0, 1, 2, 3].forEach(i => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(j => g.push(B(20 + j * 23, 14 + i * 25, 101, 5, 5, 0.6, 'black', 1, { o: 2000 + i * 20 + j }))));
    g.push(TG([150, 5, 108], 'trous de 5 cm', 1));
    [0, 1, 2, 3].forEach(i => g.push(LN([5, 17 + i * 25, 102], [5, 60, 102], 2, { c: '#1565c0', w: 2 })));
    g.push(LN([5, 60, 102], [5, 110, 102], 2, { c: '#1565c0', w: 3 }), TG([5, 115, 108], 'arrivée 16 mm', 2), B(295, 40, 90, 10, 60, 4, 'metal', 2, { o: 2600 }));
    g.push(B(255, 120, 0, 60, 40, 30, 'black', 3, { o: 3000 }), B(270, 130, 0, 12, 12, 8, 'metal', 3, { o: 3001 }), LN([276, 136, 8], [276, 136, 20], 3, { c: '#1565c0', w: 3 }), TG([285, 140, 36], 'bac + pompe', 3));
    g.push(B(257, 122, 20, 56, 36, 6, 'glass', 4, { o: 3002, op: 0.6 }), AR([20, 20, 120], [60, 20, 104], 4), TG([290, 170, 6], 'EC 1,2 · pH 6', 4));
    [0, 1, 2, 3].forEach(i => [0, 3, 6, 9].forEach(j => g.push(B(20 + j * 23 - 1, 14 + i * 25 - 1, 101, 7, 7, 14, 'green', 5, { o: 4000 + i * 20 + j }))));
    g.push(TG([150, 60, 125], '1 à 2 L/min', 6), TG([150, 80, 125], 'contrôle quotidien', 7));
    mk('hydro-nft', { duree: '1 à 2 jours', personnes: '2 personnes', niveau: 'Moyen', avant: 'Le NFT fait couler un film d’eau nutritive dans des gouttières légèrement inclinées. Une panne de pompe de plus de 2 heures en été peut faire sécher les plants : prévoyez une alarme ou un minuteur.',
      pieces: [{ k: 'A', nom: 'Poteau de structure 6 × 6 cm (90 cm)', qte: 4, box: [6, 6, 90] }, { k: 'B', nom: 'Gouttière PVC Ø 100 ou NFT (3 m)', qte: 4, box: [300, 10, 7], m: 'metal' }, { k: 'C', nom: 'Bac opaque de 40 L', qte: 1, box: [60, 40, 30], m: 'black' }, { k: 'D', nom: 'Pompe 600 à 1 000 L/h', qte: 1, box: [12, 12, 8], m: 'metal' }],
      quincaillerie: [{ ico: '🔧', nom: 'Tuyau 16 mm, raccords et robinets', qte: 'lot' }, { ico: '🧪', nom: 'Testeur EC et pH', qte: 1 }, { ico: '🧊', nom: 'Cubes de laine de roche ou de coco', qte: 'lot' }],
      outils: ['🔩 Perceuse', '⭕ Scie cloche Ø 50 mm', '🧰 Niveau', '📏 Mètre', '✂️ Coupe-tube'] },
      [['Construire le support', [0], { pieces: ['A × 4'] }], ['Percer les gouttières', [1], { pieces: ['B × 4'] }], ['Bouchons et arrivées', [2], { pieces: [] }], ['Bac et pompe', [3], { pieces: ['C × 1', 'D × 1'] }], ['Solution et débit', [4], { pieces: [] }], ['Repiquer', [5], { pieces: [] }], ['Régler le film d’eau', [6], { pieces: [] }], ['Contrôler', [7], { pieces: [] }]], g,
      'Votre système NFT produit des salades et des herbes toute l’année sous abri.'); }

  /* ============ HYDROPONIE : DWC ============ */
  { const g = [GR(-60, -60, 200, 200)];
    g.push(TG([60, -10, 6], 'Ombre l’après-midi', 0), AR([-30, 60, 40], [0, 60, 10], 0));
    g.push(B(0, 0, 0, 120, 4, 28, 'wood', 1, { o: 100 }), B(0, 116, 0, 120, 4, 28, 'wood', 1, { o: 101 }), B(0, 4, 0, 4, 112, 28, 'wood', 1, { o: 102 }), B(116, 4, 0, 4, 112, 28, 'wood', 1, { o: 103 }), B(4, 4, 0, 112, 112, 1, 'black', 1, { o: 104 }), TG([60, 120, 34], 'cadre + bâche', 1));
    g.push(B(4, 4, 1, 112, 112, 20, 'glass', 2, { o: 105, op: 0.55 }), DM([125, 0, 0], [125, 0, 20], '20 cm', 2));
    g.push(B(5, 5, 21, 110, 110, 3, 'foil', 3, { o: 200 }));
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) g.push(B(13 + i * 19, 13 + j * 19, 24, 6, 6, 0.5, 'black', 3, { o: 300 + i * 6 + j }));
    g.push(TG([60, 60, 30], '36 trous de 5 cm', 3));
    g.push(B(130, 40, 0, 16, 16, 12, 'black', 4, { o: 1100 }), LN([138, 48, 12], [138, 48, 24], 4, { c: '#222', w: 2 }), LN([138, 48, 24], [60, 60, 24], 4, { c: '#222', w: 2, dash: 1 }), TG([138, 48, 30], 'pompe à air', 4));
    g.push(TG([60, 60, 46], 'EC 1,2 à 1,6 · pH 5,8 à 6,3', 5));
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) g.push(B(12 + i * 19, 12 + j * 19, 24, 8, 8, 10, 'green', 6, { o: 4000 + i * 6 + j }));
    g.push(TG([60, 60, 60], 'contrôle hebdomadaire', 7));
    mk('hydro-dwc', { duree: '1 journée', personnes: '1 à 2 personnes', niveau: 'Moyen', avant: 'Le DWC (culture en eau profonde) fait flotter les plantes sur un radeau dont les racines baignent dans une solution oxygénée par un bulleur. Couvrez toujours l’eau : la lumière fait pousser des algues.',
      pieces: [{ k: 'A', nom: 'Cadre en bois 1,2 × 1,2 m, haut. 28 cm', qte: 4, box: [120, 4, 28] }, { k: 'B', nom: 'Bâche étanche EPDM', qte: 1, box: [112, 112, 1], m: 'black' }, { k: 'C', nom: 'Radeau polystyrène extrudé 3 cm', qte: 1, box: [110, 110, 3], m: 'foil' }, { k: 'D', nom: 'Pompe à air 5 à 10 W + 2 diffuseurs', qte: 1, box: [16, 16, 12], m: 'black' }, { k: 'E', nom: 'Panier de culture 50 mm', qte: 36, box: [5, 5, 6], m: 'green' }],
      quincaillerie: [{ ico: '🧪', nom: 'Engrais hydroponique + testeur EC et pH', qte: 1 }, { ico: '🧊', nom: 'Cubes de laine de roche ou de coco', qte: 'lot' }],
      outils: ['🔩 Visseuse', '⭕ Scie cloche Ø 50 mm', '🧰 Niveau', '✂️ Cutter'] },
      [['Choisir l’emplacement', [0], { pieces: [] }], ['Cadre et bâche', [1], { pieces: ['A × 4', 'B × 1'] }], ['Remplir d’eau', [2], { pieces: [] }], ['Découper le radeau', [3], { pieces: ['C × 1', 'E × 36'] }], ['Installer l’aération', [4], { pieces: ['D × 1'] }], ['Ajouter la solution', [5], { pieces: [] }], ['Repiquer', [6], { pieces: [] }], ['Contrôler', [7], { pieces: [] }]], g,
      'Votre DWC produit des salades et des aromates en 4 à 6 semaines.'); }

  /* ============ HYDROPONIE : KRATKY ============ */
  { const g = [GR(-40, -40, 120, 100)];
    g.push(B(0, 0, 0, 60, 40, 20, 'stone', 0, { o: 100 }), B(0, 0, 20, 60, 40, 2, 'dark', 0, { o: 101 }));
    [0, 1, 2].forEach(i => [0, 1].forEach(j => g.push(B(10 + i * 18, 10 + j * 18, 22, 5, 5, 0.5, 'black', 0, { o: 200 + i * 2 + j }))));
    g.push(TG([30, 20, 30], '6 trous de 5 cm', 0), DM([5, -10, 22], [50, -10, 22], '15 cm', 0));
    g.push(B(-0.4, -0.4, -0.4, 60.8, 40.8, 20.8, 'black', 1, { o: 100, op: 0.9 }), TG([30, 44, 10], 'opaque', 1));
    g.push(B(4, 4, 0.5, 52, 32, 18, 'glass', 2, { o: 102, op: 0.25 }), TG([30, 20, 6], 'EC 1,0 à 1,4 · pH 6', 2));
    [0, 1, 2].forEach(i => [0, 1].forEach(j => g.push(B(9 + i * 18, 9 + j * 18, 22, 7, 7, 14, 'green', 3, { o: 1000 + i * 2 + j }))));
    g.push(TG([30, 20, 50], '15 à 22 °C · lumineux', 4));
    g.push(LN([5, 20, 12], [55, 20, 12], 5, { c: '#1565c0', w: 1.4, dash: 1 }), TG([30, 20, 14], 'lame d’air', 5), TG([30, 30, 58], 'Récolte à 5–6 sem.', 6));
    mk('hydro-kratky', { duree: '1 heure', personnes: '1 personne', niveau: 'Facile', avant: 'La méthode Kratky ne demande ni pompe ni électricité : le niveau d’eau descend peu à peu et laisse une lame d’air aux racines. Idéale pour commencer avec des salades et des herbes.',
      pieces: [{ k: 'A', nom: 'Bac opaque avec couvercle (60 × 40 × 20)', qte: 3, box: [60, 40, 20], m: 'stone' }, { k: 'B', nom: 'Panier de culture 50 mm', qte: 18, box: [5, 5, 6], m: 'green' }],
      quincaillerie: [{ ico: '🧪', nom: 'Solution nutritive + bandelettes pH', qte: 1 }, { ico: '🎨', nom: 'Peinture ou ruban noir opaque', qte: 1 }],
      outils: ['⭕ Scie cloche Ø 50 mm', '🎨 Pinceau', '📏 Mètre'] },
      [['Percer le couvercle', [0], { pieces: ['A × 3'] }], ['Rendre le bac opaque', [1], { pieces: [] }], ['Préparer la solution', [2], { pieces: [] }], ['Installer les plants', [3], { pieces: ['B × 18'] }], ['Choisir l’endroit', [4], { pieces: [] }], ['Ne plus remplir', [5], { pieces: [] }], ['Récolter', [6], { pieces: [] }]], g,
      'Votre Kratky fonctionne tout seul, sans pompe ni électricité.'); }

  /* ============ HYDROPONIE : TOUR VERTICALE ============ */
  { const g = [GR(-60, -60, 140, 140)];
    g.push(B(22, 22, 8, 16, 16, 160, 'foil', 0, { o: 1000 }), TG([30, 22, 176], '6 étages tous les 22 cm', 0), DM([50, 30, 8], [50, 30, 30], '22 cm', 0));
    for (let e = 0; e < 6; e++) for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180 + e * 0.4, cx = 30 + Math.cos(a) * 8.5, cy = 30 + Math.sin(a) * 8.5; g.push(B(cx - 3, cy - 3, 22 + e * 22, 6, 6, 5, 'black', 1, { o: 2000 + e * 10 + k })); }
    g.push(TG([30, 22, 0], 'trous inclinés de 20°', 1));
    g.push(B(0, 0, 0, 60, 60, 8, 'black', 2, { o: 10 }), B(22, 22, 8, 16, 16, 0.5, 'black', 2, { o: 11 }), TG([0, 62, 10], 'bac 40 L', 2));
    g.push(B(8, 8, 1, 10, 10, 6, 'metal', 3, { o: 12 }), LN([13, 13, 7], [13, 13, 176], 3, { c: '#1565c0', w: 3 }), LN([13, 13, 176], [30, 30, 176], 3, { c: '#1565c0', w: 3 }), TG([13, 13, 186], 'pompe + tube', 3));
    g.push(B(52, 28, 0, 4, 4, 190, 'dark', 4, { o: 9000 }), LN([54, 30, 150], [38, 30, 150], 4, { c: '#6d4c41', w: 3 }), TG([54, 30, 196], 'poteau', 4));
    g.push(B(1, 1, 2, 58, 58, 5, 'glass', 5, { o: 13, op: 0.6 }), TG([30, 64, 10], 'pH 5,8 à 6,3 · EC 1,2', 5));
    for (let e = 0; e < 6; e++) for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180 + e * 0.4, cx = 30 + Math.cos(a) * 10, cy = 30 + Math.sin(a) * 10; g.push(B(cx - 3, cy - 3, 26 + e * 22, 6, 6, 12, 'green', 6, { o: 3000 + e * 10 + k })); }
    g.push(TG([30, 22, 206], '15 min / heure', 7));
    mk('hydro-tour', { duree: '1 journée', personnes: '1 à 2 personnes', niveau: 'Moyen', avant: 'La tour verticale produit 30 plants sur moins de 0,4 m² au sol. Fixez-la solidement : pleine et garnie, elle prend le vent comme une voile.',
      pieces: [{ k: 'A', nom: 'Tuyau PVC Ø 125 à 160, longueur 1,6 m', qte: 1, box: [16, 16, 160], m: 'foil' }, { k: 'B', nom: 'Bac opaque 40 L avec couvercle', qte: 1, box: [60, 60, 8], m: 'black' }, { k: 'C', nom: 'Pompe 600 à 1 000 L/h avec réducteur', qte: 1, box: [10, 10, 6], m: 'metal' }, { k: 'D', nom: 'Panier de culture 50 mm', qte: 30, box: [5, 5, 6], m: 'green' }, { k: 'E', nom: 'Poteau de soutien', qte: 1, box: [4, 4, 190], m: 'dark' }],
      quincaillerie: [{ ico: '🔧', nom: 'Tube 16 mm et pommeau de distribution', qte: 1 }, { ico: '⏱️', nom: 'Minuteur programmable', qte: 1 }, { ico: '🧪', nom: 'Engrais hydroponique + testeur EC et pH', qte: 1 }],
      outils: ['🔩 Perceuse', '⭕ Scie cloche Ø 50 mm', '📏 Mètre', '✏️ Crayon'] },
      [['Tracer les étages', [0], { pieces: ['A × 1'] }], ['Percer les trous', [1], { pieces: ['D × 30'] }], ['Poser dans le bac', [2], { pieces: ['B × 1'] }], ['Pompe et tube', [3], { pieces: ['C × 1'] }], ['Fixer au support', [4], { pieces: ['E × 1'] }], ['Remplir et tester', [5], { pieces: [] }], ['Repiquer', [6], { pieces: [] }], ['Programmer la pompe', [7], { pieces: [] }]], g,
      'Votre tour verticale produit herbes, salades et fraises dans un tout petit espace.'); }
})();
