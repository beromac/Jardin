/* Lombricompost : fabrication (bacs gigognes, lombricomposteur enterré dans la planche), guide d'entretien,
   option « lombricompost » par planche (oui / non, nombre de postes) et rappels d'entretien. Dimensions en cm. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const find = id => FAB.find(f => f.id === id);

  /* ---------- Guide d'entretien ---------- */
  const LOMBRI = {
    especes: 'Vers de compost Eisenia fetida ou Eisenia andrei (vers « tigrés » ou rouges). Ce ne sont pas les vers de terre du jardin : ils vivent dans la matière organique fraîche, pas dans le sol. Comptez 500 g à 1 kg de vers (≈ 1 000 à 2 000 vers) pour démarrer un bac de famille de 5 ; ils doublent environ tous les 2 à 3 mois. Se trouvent en jardinerie, auprès d’éleveurs, ou dans un tas de fumier ou de compost vieux de 1 an qu’un voisin vous cède.',
    donner: ['Épluchures de légumes et de fruits (par petites quantités pour les agrumes et l’ail/oignon)', 'Marc de café et filtres, sachets de thé sans agrafe', 'Carton brun, papier journal, cartons d’œufs déchirés (à chaque apport de déchets humides)', 'Feuilles mortes, tontes séchées en couche fine, coquilles d’œufs broyées (calcaire)', 'Crottin ou fumier de cheval ou de lapin (déjà vieux de 2 à 3 semaines)'],
    eviter: ['Viande, poisson, produits laitiers, restes cuisinés gras ou salés', 'Agrumes, oignons, ail, piment et vinaigre en grande quantité (acides, ils fuient)', 'Pain et pâtes en quantité (moisissures, moucherons)', 'Litière de chat ou crottes de chien (parasites), plantes malades', 'Cendres, bois traité, papier glacé, tonte fraîche en couche épaisse (échauffement)'],
    entretien: [
      ['Nourrir', 'Un apport toutes les 1 à 2 semaines : au départ 250 g par semaine, puis jusqu’à 1 kg quand la colonie est installée. Toujours en petite quantité, à un seul endroit, enfouie sous la litière ; changez de coin à chaque fois.'],
      ['Humidité', 'La litière doit être humide comme une éponge essorée : quelques gouttes quand on serre une poignée. Trop sec : brumisez. Trop humide : ajoutez du carton déchiré sec et entrouvrez le couvercle.'],
      ['Température', 'Idéal 15 à 25 °C. Au-dessous de 5 °C les vers s’engourdissent ; au-dessus de 30 °C ils meurent. Été : à l’ombre, sous un paillage épais. Hiver : à l’abri, isolé de paille ou dans un local hors gel.'],
      ['Aération', 'Le bac doit sentir la terre de sous-bois. Une odeur d’œuf pourri ou d’ammoniaque signale trop d’humidité ou trop de matières azotées : ajoutez du carton sec et réduisez les apports.'],
      ['Récolte', 'Au bout de 3 à 6 mois, le bac du dessus est plein de lombricompost noir et friable. Posez un nouveau bac garni d’épluchures au-dessus : les vers montent dedans, attendez 2 à 3 semaines, retirez le bac plein. Le jus (lixiviat) recueilli au robinet se dilue 1 volume pour 10 à 20 d’eau avant d’arroser.'],
      ['Utilisation', 'Lombricompost : 1 à 2 poignées par plant au repiquage, ou 1 à 2 L par m² en surface, à incorporer légèrement (il est concentré : ne pas dépasser 1/3 du terreau des pots). À placer jamais en couche pure sur les graines.']],
    problemes: [
      ['Moucherons (drosophiles)', 'Enfouissez bien les déchets, couvrez d’une feuille de papier journal humide, arrêtez les fruits très mûrs quelques semaines.'],
      ['Fourmis', 'Bac trop sec : humidifiez. Placez les pieds du bac dans des soucoupes d’eau.'],
      ['Vers qui s’échappent', 'Trop humide, trop acide ou sans air : ajoutez du carton sec et de la coquille d’œuf broyée, laissez une lampe allumée une nuit.'],
      ['Acariens blancs', 'Signe d’un excès d’humidité ou de déchets : saupoudrez de carton sec et réduisez les apports.'],
      ['Mort des vers', 'Chaleur excessive, manque d’eau ou gel : protégez, humidifiez, et redémarrez avec quelques vers en réserve.']],
    planche: ['Un poste de lombricompost dans la planche (seau perforé ou tube enterré) nourrit le sol sur environ 1 m de rayon : les vers sortent par les trous, travaillent la terre et laissent leurs turricules au pied des cultures.', 'Un poste pour 2 à 4 m² de planche. Placez-le entre deux cultures gourmandes (tomates, courges, choux), jamais au milieu des semis fins.', 'On y verse les épluchures de la cuisine directement sur place : pas de transport de compost.', 'Vidange du poste au printemps et à l’automne : videz le compost mûr en surface de la planche et recommencez. En hiver, fermez et paillez.']
  };

  /* ---------- Fiches de fabrication ---------- */
  FAB.push({ id: 'lombri-bacs', nom: 'Lombricomposteur à bacs gigognes', emoji: '🪱', niveau: 'Facile', duree: '1 à 2 h', cout: '0 à 40 €', schema: null,
    resume: 'Trois bacs empilés : en bas le récupérateur de jus, au-dessus les bacs garnis de vers qui transforment les déchets de cuisine en compost noir et en engrais liquide.',
    dims: '3 bacs de 60 × 40 cm, hauteur 25 cm (plastique opaque ou bois) · trous de 6 mm tous les 5 cm dans le fond des bacs du haut · robinet en bas à 2 cm du fond',
    materiel: ['3 bacs opaques identiques et empilables (caisses de 60 × 40 × 25 cm) ou 3 cagettes bois doublées de toile', '1 couvercle (un 4e bac retourné ou une planche)', 'Perceuse et forêt de 6 mm (aération et passage du jus)', '1 robinet de 20 mm (facultatif) pour le jus', 'Carton brun, feuilles mortes ou paillage de coco pour la litière', '500 g à 1 kg de vers Eisenia', '4 cales ou briques pour surélever le bac du bas'],
    acheter: ['Bacs de récupération : 5 à 10 € pièce (souvent gratuits : caisses de marché).', 'Vers de compost : 20 à 35 € le demi-kilo (jardinerie ou éleveur), ou gratuits auprès d’un voisin.', 'Kit complet du commerce : 60 à 120 €, si vous ne souhaitez pas fabriquer.'],
    etapes: ['Percer le fond des bacs 2 et 3 de trous de 6 mm, tous les 5 cm, et quelques trous de 6 mm sous le rebord pour l’aération. Le bac 1 (bas) reste étanche.', 'Poser le bac 1 sur 4 cales, installer éventuellement le robinet à 2 cm du fond, légèrement incliné vers la sortie.', 'Poser le bac 2 dans le bac 1 et remplir de 10 cm de litière humide : carton déchiré, feuilles mortes et un peu de terreau ou de compost mûr.', 'Ajouter les vers, attendre 1 jour qu’ils s’enfoncent, puis verser 250 g d’épluchures et recouvrir de carton.', 'Fermer avec le couvercle et placer à l’ombre, à l’abri du gel et du soleil direct.', 'Nourrir toutes les 1 à 2 semaines. Quand le bac 2 est plein, poser le bac 3 garni de litière et d’épluchures : les vers monteront dedans en 2 à 3 semaines.'],
    conseils: ['Comptez 1 bac de 0,25 m² pour 1 à 2 personnes : pour 5 personnes, prévoyez 2 bacs de 3 étages.', 'Le jus doit être dilué (1 volume pour 10 à 20 d’eau) avant d’arroser ; ne le laissez pas stagner.', 'Jamais de viande, laitages, agrumes en excès : voir le guide d’entretien dans votre planche.'] });
  FAB.push({ id: 'lombri-planche', nom: 'Poste de lombricompost dans la planche', emoji: '🪱', niveau: 'Facile', duree: '30 min', cout: '0 à 10 €', schema: null,
    resume: 'Un seau ou un tube de 25 cm de diamètre perforé et enterré au milieu de la planche : on y verse les épluchures, les vers nourrissent le sol tout autour.',
    dims: 'Seau alimentaire de 10 à 15 L ou tube PVC Ø 150 à 200 mm, h 35 cm · trous de 10 mm sur toute la moitié basse · enterré sur 25 cm, 10 cm dépassent',
    materiel: ['1 seau de 10 à 15 L ou 1 tube PVC Ø 150 à 200 mm', 'Perceuse et forêt de 10 mm', 'Couvercle avec une pierre ou une planche pour le lester', 'Carton brun et feuilles mortes', 'Quelques poignées de vers (ou 250 à 500 g de vers Eisenia)', 'Pelle'],
    acheter: ['Rien d’indispensable : seau de récupération et pelle suffisent.', 'Vers de compost : 20 à 35 € le demi-kilo (jardinerie ou éleveur).'],
    etapes: ['Percer le seau de trous de 10 mm tous les 5 cm, sur tout le fond et la moitié basse des parois.', 'Creuser un trou de 25 cm de profondeur au milieu de la planche, entre deux cultures gourmandes.', 'Enterrer le seau en laissant dépasser 10 cm et tasser la terre autour.', 'Garnir le fond de 5 cm de carton et de feuilles mortes, ajouter les vers, puis 250 g d’épluchures et recouvrir de carton.', 'Fermer le couvercle et lester d’une pierre. Pailler autour sans boucher les trous.', 'Ajouter des épluchures toutes les 1 à 2 semaines. Au printemps et à l’automne, videz le compost mûr sur la planche.'],
    conseils: ['Un poste pour 2 à 4 m² de planche ; un rayon d’action d’environ 1 m.', 'Ne mettez pas de restes cuits, de viande ou d’agrumes en excès.', 'En hiver, fermez, paillez de 10 cm et ne nourrissez plus qu’une fois par mois.'] });

  const norm = sc => sc;
  const g1 = [GR(-40, -40, 130, 100)];
  g1.push(B(4, 4, 0, 6, 6, 10, 'wood', 0), B(50, 4, 0, 6, 6, 10, 'wood', 0), B(4, 30, 0, 6, 6, 10, 'wood', 0), B(50, 30, 0, 6, 6, 10, 'wood', 0));
  g1.push(B(0, 0, 10, 60, 40, 25, 'metal', 0));
  g1.push(B(0, 0, 35, 60, 40, 25, 'metal', 1));
  g1.push(B(2, 2, 40, 56, 36, 14, 'straw', 2), B(10, 10, 50, 30, 20, 8, 'earth', 2));
  g1.push(B(-2, -2, 60, 64, 44, 4, 'wood', 3));
  g1.push(TG([30, 20, 72], 'C', 3), TG([75, 20, 52], 'B', 2), TG([-14, 20, 47], 'A', 1), TG([-14, 20, 22], 'A', 0));
  g1.push(DM([0, -8, 0], [60, -8, 0], '60 cm', 0));
  NOTICES['lombri-bacs'] = {
    duree: '1 à 2 h', personnes: '1 personne', niveau: 'Facile',
    avant: 'Choisissez un endroit à l’ombre et hors gel, près de la cuisine. Les bacs doivent être opaques : les vers fuient la lumière.',
    pieces: [{ k: 'A', nom: 'Bac opaque 60 × 40 × 25 cm', qte: 3, box: [60, 40, 25], m: 'metal' }, { k: 'B', nom: 'Litière : carton, feuilles, compost mûr', qte: 1, box: [56, 36, 14], m: 'straw' }, { k: 'C', nom: 'Couvercle', qte: 1, box: [64, 44, 4], m: 'wood' }],
    quincaillerie: [{ ico: '🚰', nom: 'Robinet 20 mm (facultatif)', qte: 1 }, { ico: '🪱', nom: 'Vers Eisenia (500 g à 1 kg)', qte: 1 }],
    outils: ['🔩 Perceuse', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Percer et poser le bac du bas', texte: 'Percez les bacs du haut de trous de 6 mm tous les 5 cm. Le bac du bas reste étanche : posez-le sur 4 cales, robinet côté sortie.', pieces: ['A × 1'], verif: 'Le bac du bas ne fuit pas.' },
      { titre: 'Poser le bac percé', texte: 'Posez le deuxième bac percé dans le premier : le jus s’écoulera en bas.', pieces: ['A × 1'], astuce: 'Un bac bien droit : les vers montent mieux à l’étage suivant.' },
      { titre: 'Garnir de litière et de vers', texte: 'Versez 10 cm de litière humide B, ajoutez les vers puis 250 g d’épluchures et couvrez de carton.', pieces: ['B × 1'], attention: 'Jamais de viande, laitage ou agrumes en excès.' },
      { titre: 'Fermer et placer à l’ombre', texte: 'Posez le couvercle C, ajoutez le troisième bac quand le deuxième est plein et nourrissez toutes les 1 à 2 semaines.', pieces: ['C × 1'], fin: 1 }],
    scene: norm(g1), fin: 'Vos déchets de cuisine deviennent du compost noir et un engrais liquide.'
  };
  const g2 = [GR(-40, -40, 150, 100)];
  g2.push(B(0, 0, 0, 120, 60, 20, 'earth', 0));
  g2.push(B(45, 15, 0, 30, 30, 35, 'metal', 1));
  g2.push(B(47, 17, 30, 26, 26, 4, 'straw', 2), B(55, 25, 28, 10, 10, 4, 'earth', 2));
  g2.push(B(43, 13, 35, 34, 34, 3, 'wood', 3), B(55, 25, 38, 10, 10, 6, 'brick', 3));
  g2.push(TG([60, 30, 50], 'C', 3), TG([95, 30, 32], 'B', 2), TG([95, 30, 12], 'A', 1), TG([10, 10, 22], 'D', 0));
  g2.push(DM([0, 70, 0], [120, 70, 0], 'planche 1,2 m', 0));
  NOTICES['lombri-planche'] = {
    duree: '30 minutes', personnes: '1 personne', niveau: 'Facile',
    avant: 'Choisissez un emplacement au milieu de la planche, entre deux cultures gourmandes, à l’ombre légère en été.',
    pieces: [{ k: 'A', nom: 'Seau perforé de 10 à 15 L', qte: 1, box: [30, 30, 35], m: 'metal' }, { k: 'B', nom: 'Litière : carton et feuilles, vers', qte: 1, box: [26, 26, 4], m: 'straw' }, { k: 'C', nom: 'Couvercle lesté d’une pierre', qte: 1, box: [34, 34, 3], m: 'wood' }, { k: 'D', nom: 'Planche de culture', qte: 1, box: [120, 60, 20], m: 'earth' }],
    quincaillerie: [{ ico: '🪱', nom: 'Vers Eisenia (250 à 500 g)', qte: 1 }],
    outils: ['🪏 Pelle', '🔩 Perceuse', '🧤 Gants'],
    etapes: [
      { titre: 'Percer le seau', texte: 'Percez le fond et la moitié basse du seau A de trous de 10 mm tous les 5 cm.', pieces: ['A × 1'], verif: 'Les vers peuvent sortir, mais pas les déchets.' },
      { titre: 'Enterrer le seau', texte: 'Creusez dans la planche D un trou de 25 cm et enterrez le seau, 10 cm dépassent. Tassez la terre autour.', pieces: ['D × 1'], astuce: 'Entre deux tomates ou deux courges.' },
      { titre: 'Garnir', texte: 'Ajoutez 5 cm de carton et de feuilles B, les vers et 250 g d’épluchures, puis recouvrez de carton.', pieces: ['B × 1'], attention: 'Pas de viande, laitage ni agrumes en excès.' },
      { titre: 'Fermer et pailler', texte: 'Posez le couvercle C, lestez-le d’une pierre et paillez autour sans boucher les trous.', pieces: ['C × 1'], fin: 1 }],
    scene: norm(g2), fin: 'Les vers nourrissent la terre de la planche autour du poste.'
  };
  Schemas.lombriBacs3d = () => Notice.scene(NOTICES['lombri-bacs'].scene, null, 340, 230, find('lombri-bacs').nom);
  Schemas.lombriPlanche3d = () => Notice.scene(NOTICES['lombri-planche'].scene, null, 340, 230, find('lombri-planche').nom);
  FAB_SCHEMAS['lombri-bacs'] = [['Vue 3D', 'lombriBacs3d']];
  FAB_SCHEMAS['lombri-planche'] = [['Vue 3D', 'lombriPlanche3d']];

  /* ---------- Schémas de construction détaillés ---------- */
  const H = () => Schemas.h;
  Schemas.lombriPosteCoupe = function () {
    const { svg, tx, ln, cH, cV } = H(), g = 90;
    let s = `<rect x="0" y="${g}" width="340" height="110" fill="#a1887f" fill-opacity=".55"/><rect x="0" y="${g}" width="340" height="5" fill="#6d4c41" fill-opacity=".6"/>`;
    s += `<rect x="120" y="${g - 30}" width="100" height="135" fill="#cfd8dc" fill-opacity=".85" stroke="#455a64" stroke-width="2"/>`;
    for (let y = g + 20; y < g + 100; y += 14) for (const x of [120, 220]) s += `<circle cx="${x}" cy="${y}" r="3" fill="#a1887f" stroke="#455a64"/>`;
    for (let x = 135; x <= 205; x += 17) s += `<circle cx="${x}" cy="${g + 105}" r="3" fill="#a1887f" stroke="#455a64"/>`;
    s += `<rect x="122" y="${g + 72}" width="96" height="31" fill="#8d6e63" fill-opacity=".55"/><rect x="122" y="${g + 42}" width="96" height="30" fill="#4e342e" fill-opacity=".65"/><rect x="122" y="${g + 16}" width="96" height="26" fill="#d4b06a" fill-opacity=".8"/><rect x="122" y="${g - 6}" width="96" height="22" fill="#fff" fill-opacity=".0"/>`;
    s += `<rect x="114" y="${g - 38}" width="112" height="8" fill="#8d6e63" stroke="#4e342e"/><rect x="156" y="${g - 50}" width="28" height="12" fill="#9e9e9e" stroke="#555"/>`;
    s += `<text x="170" y="${g + 32}" font-size="12" text-anchor="middle">🪱</text><text x="150" y="${g + 58}" font-size="12">🪱</text><text x="185" y="${g + 88}" font-size="12">🪱</text>`;
    s += tx(238, g - 26, 'Couvercle + pierre', { s: 8.5, c: '#455a64' }) + tx(238, g - 6, 'Paillage autour', { s: 8.5, c: '#8d6e63' });
    s += tx(238, g + 26, 'Carton + feuilles (5 cm)', { s: 8.5, c: '#8d6e63' }) + tx(238, g + 52, 'Épluchures enfouies', { s: 8.5, c: '#4e342e' }) + tx(238, g + 84, 'Compost mûr des vers', { s: 8.5, c: '#4e342e' });
    s += tx(238, g + 108, 'Trous Ø 10 mm', { s: 8.5, c: '#1565c0' }) + ln(236, g + 105, 223, g + 100, '#1565c0', 1);
    s += cV(104, g - 30, g, '10 cm dépassent', '#1565c0', true) + cV(104, g, g + 105, '25 cm enterrés', '#1565c0', true) + cH(120, 220, g + 124, 'Ø 25 à 30 cm');
    s += tx(170, 14, 'Poste de lombricompost : coupe', { a: 'middle', s: 10, b: 1 }) + tx(170, 27, 'Les vers sortent par les trous et nourrissent le sol sur ≈ 1 m de rayon', { a: 'middle', s: 8, c: '#555' });
    return svg(340, 226, 'Coupe du poste de lombricompost enterré', s);
  };
  Schemas.lombriPercage = function () {
    const { svg, tx, ln, cH, cV } = H(), x0 = 30, y0 = 40, w = 280, hh = 90, cols = 14, rows = 5;
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="#eceff1" stroke="#455a64" stroke-width="1.5"/>`;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<circle cx="${x0 + 10 + c * ((w - 20) / (cols - 1)) + (r % 2 ? 0 : 0)}" cy="${y0 + 10 + r * ((hh - 20) / (rows - 1))}" r="3.4" fill="#fff" stroke="#455a64"/>`;
    s += ln(x0, y0 + 2, x0 + w, y0 + 2, '#c62828', 1, '4 3') + tx(x0 + 2, y0 - 4, 'haut du seau : rien (10 cm non percés)', { s: 7.5, c: '#c62828' });
    s += cH(x0 + 10, x0 + 10 + (w - 20) / (cols - 1), y0 + hh + 16, '≈ 5 cm') + cV(x0 - 8, y0 + 10, y0 + 10 + (hh - 20) / (rows - 1), '5 cm') + cH(x0, x0 + w, y0 + hh + 34, 'tour du seau ≈ 80 à 95 cm (déroulé)');
    s += tx(170, 14, 'Perçage du seau (paroi déroulée à plat)', { a: 'middle', s: 10, b: 1 });
    s += tx(10, y0 + hh + 52, 'Forêt de 10 mm · une rangée tous les 5 cm sur la moitié basse · percer aussi le fond (6 à 8 trous).', { s: 7.8, c: '#555' });
    s += tx(10, y0 + hh + 63, 'Limer les bavures. Un seau alimentaire propre (jamais de produits chimiques) suffit.', { s: 7.8, c: '#555' });
    return svg(340, y0 + hh + 72, 'Plan de perçage du seau', s);
  };
  Schemas.lombriBacsCoupe = function () {
    const { svg, tx, ln, cH, cV } = H(), x0 = 60, w = 140, g = 200;
    let s = `<rect x="0" y="${g}" width="340" height="16" fill="#a1887f" fill-opacity=".5"/>`;
    const y1 = g - 8 - 36, y2 = y1 - 40, y3 = y2 - 40;
    [[x0 + 4, g - 8], [x0 + w - 10, g - 8]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="6" height="8" fill="#8d6e63" stroke="#4e342e"/>`; });
    s += `<rect x="${x0}" y="${y1}" width="${w}" height="36" fill="#cfd8dc" stroke="#455a64" stroke-width="1.6"/><rect x="${x0 + 2}" y="${y1 + 20}" width="${w - 4}" height="14" fill="#1565c0" fill-opacity=".35"/>`;
    s += `<rect x="${x0 + 3}" y="${y2}" width="${w - 6}" height="42" fill="#b0bec5" stroke="#455a64" stroke-width="1.6"/><rect x="${x0 + 6}" y="${y2 + 10}" width="${w - 12}" height="30" fill="#4e342e" fill-opacity=".6"/>`;
    s += `<rect x="${x0 + 6}" y="${y3}" width="${w - 12}" height="42" fill="#b0bec5" stroke="#455a64" stroke-width="1.6"/><rect x="${x0 + 9}" y="${y3 + 8}" width="${w - 18}" height="32" fill="#d4b06a" fill-opacity=".7"/>`;
    for (let x = x0 + 12; x < x0 + w - 8; x += 14) s += `<circle cx="${x}" cy="${y2 + 42}" r="2.4" fill="#fff" stroke="#455a64"/><circle cx="${x}" cy="${y3 + 42}" r="2.4" fill="#fff" stroke="#455a64"/>`;
    s += `<text x="${x0 + 40}" y="${y3 + 30}" font-size="11">🪱</text><text x="${x0 + 90}" y="${y2 + 30}" font-size="11">🪱</text>`;
    s += `<rect x="${x0 - 4}" y="${y3 - 8}" width="${w + 8}" height="8" fill="#8d6e63" stroke="#4e342e"/>`;
    s += `<rect x="${x0 + w}" y="${y1 + 24}" width="20" height="6" fill="#455a64"/><rect x="${x0 + w + 14}" y="${y1 + 30}" width="7" height="10" fill="#1565c0" fill-opacity=".6"/>`;
    s += tx(x0 + w + 10, y3 - 2, 'Couvercle', { s: 8.3, c: '#4e342e' }) + tx(x0 + w + 10, y3 + 24, 'Bac 3 : déchets frais', { s: 8.3, c: '#37474f' }) + tx(x0 + w + 10, y3 + 35, '(les vers y montent)', { s: 7.6, c: '#555' });
    s += tx(x0 + w + 10, y2 + 24, 'Bac 2 : vers + compost', { s: 8.3, c: '#37474f' }) + tx(x0 + w + 10, y1 + 16, 'Bac 1 : jus (étanche)', { s: 8.3, c: '#37474f' }) + tx(x0 + w + 26, y1 + 44, 'Robinet', { s: 8.3, c: '#1565c0' });
    s += cV(x0 - 12, y3, g - 8, '3 × 25 cm', '#1565c0', true) + cH(x0, x0 + w, g + 13, '60 cm');
    s += tx(170, 14, 'Lombricomposteur à bacs : coupe', { a: 'middle', s: 10, b: 1 }) + tx(170, 27, 'Le jus traverse les trous de 6 mm puis sort au robinet', { a: 'middle', s: 7.8, c: '#555' });
    return svg(340, 226, 'Coupe du lombricomposteur à bacs', s);
  };
  Schemas.lombriBacsPercage = function () {
    const { svg, tx, ln, cH, cV } = H(), x0 = 30, y0 = 36, w = 240, hh = 130;
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="#eceff1" stroke="#455a64" stroke-width="1.5"/>`;
    for (let x = x0 + 12; x < x0 + w - 6; x += 20) for (let y = y0 + 12; y < y0 + hh - 6; y += 20) s += `<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="#455a64"/>`;
    s += cH(x0 + 12, x0 + 32, y0 + hh + 16, '5 cm').replace('5 cm', '5 cm') + cH(x0, x0 + w, y0 + hh + 32, '60 cm') + cV(x0 + w + 12, y0, y0 + hh, '40 cm', '#1565c0', false);
    s += tx(170, 14, 'Perçage du fond des bacs 2 et 3 (vue de dessous)', { a: 'middle', s: 10, b: 1 });
    s += tx(10, y0 + hh + 50, 'Trous de 6 mm tous les 5 cm (≈ 100 trous) · + 8 trous d’aération de 6 mm sous le rebord.', { s: 7.8, c: '#555' });
    s += tx(10, y0 + hh + 61, 'Le bac du bas reste étanche : il recueille le jus.', { s: 7.8, c: '#555' });
    return svg(340, y0 + hh + 70, 'Plan de perçage des bacs', s);
  };
  FAB_SCHEMAS['lombri-bacs'] = [['Vue 3D', 'lombriBacs3d'], ['Coupe et circulation du jus', 'lombriBacsCoupe'], ['Perçage des bacs', 'lombriBacsPercage']];
  FAB_SCHEMAS['lombri-planche'] = [['Vue 3D', 'lombriPlanche3d'], ['Coupe dans la planche', 'lombriPosteCoupe'], ['Perçage du seau', 'lombriPercage']];

  /* ---------- Guide d'entretien ---------- */
  const li = a => '<ul class="tip-list small">' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
  Views.lombriGuide = function () {
    const L = LOMBRI;
    return `<h2>🪱 Lombricompost : guide d’entretien</h2>
      <p class="small">${esc(L.especes)}</p>
      <h3>✅ Ce qu’on leur donne</h3>${li(L.donner)}
      <h3>⛔ À éviter</h3>${li(L.eviter)}
      <h3>🛠️ Entretien</h3>${L.entretien.map(([t, x]) => `<p class="small"><b>${esc(t)}</b> : ${esc(x)}</p>`).join('')}
      <h3>🔧 Problèmes courants</h3>${L.problemes.map(([t, x]) => `<p class="small"><b>${esc(t)}</b> : ${esc(x)}</p>`).join('')}
      <h3>🌱 Dans la planche</h3>${li(L.planche)}
      <div class="btn-row"><button class="btn" data-act="fab" data-id="lombri-planche">🔨 Fabriquer un poste dans la planche</button><button class="btn" data-act="fab" data-id="lombri-bacs">🔨 Fabriquer un lombricomposteur à bacs</button></div>
      <div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  };

  /* ---------- Calcul automatique : nombre et position des postes ---------- */
  const GOURMANDES = ['tomate', 'courge', 'courgette', 'chou-pomme', 'brocoli', 'chou-fleur', 'chou-kale', 'poireau', 'celeri-rave', 'mais-doux', 'aubergine', 'poivron', 'concombre', 'rhubarbe', 'potiron'];
  const r2 = x => Math.round(x * 100) / 100;
  const Lombri = {
    nombre(b) { const W = +b.largeur || 1.2, L = +b.longueur || 4, aire = W * L; if (aire < 1.2) return 0; return Math.max(1, Math.min(Math.round(aire / 3), Math.floor(L / 1.6) || 1, 9)); },
    auto(b, n) {
      n = n == null ? this.nombre(b) : n; if (!n) return [];
      const W = +b.largeur || 1.2, L = +b.longueur || 4, segs = (Layout.compute(b).segs) || [], out = [];
      const cost = x => { let c = 0; for (const sg of segs) { if (x >= sg.a0 && x <= sg.a0 + sg.len) { if (sg.sp.d === 'volee' || (sg.sp.p || 30) <= 12) c += 3; if (GOURMANDES.includes(sg.c.id)) c -= 0.5; if (sg.sp.d === 'tipi' || sg.sp.d === 'palissade') c += 1; } if (Math.abs(x - sg.a0) < 0.12 || Math.abs(x - (sg.a0 + sg.len)) < 0.12) c -= 0.4; } return c; };
      for (let i = 0; i < n; i++) {
        const ideal = (i + .5) * L / n; let best = ideal, bc = 1e9;
        for (let d = -0.8; d <= 0.8; d += 0.05) { const x = ideal + d; if (x < 0.3 || x > L - 0.3) continue; const c = cost(x) + Math.abs(d) * 1.2; if (c < bc) { bc = c; best = x; } }
        out.push({ along: r2(best), across: r2(W / 2 + (W >= 1.6 && i % 2 ? W * 0.18 : 0)) });
      }
      return out;
    },
    pos(b) { const n = b.lombri || 0; return Array.isArray(b.lombriPos) && b.lombriPos.length === n ? b.lombriPos : this.auto(b, n); }
  };
  Logic.Lombri = Lombri;

  Schemas.lombriPlan = function (g, b) {
    const { svg, tx, cH, cV } = Schemas.h;
    const W = +b.largeur || 1.2, L = +b.longueur || 4, k = Math.min(270 / L, 110 / W), ox = 36, oy = 58, segs = Layout.compute(b).segs || [], P = Lombri.pos(b);
    let s = `<rect x="${ox}" y="${oy}" width="${L * k}" height="${W * k}" fill="#d7b98c" fill-opacity=".6" stroke="#6d4c41" stroke-width="1.5"/>`;
    segs.forEach((sg, i) => { s += `<rect x="${ox + sg.a0 * k}" y="${oy}" width="${sg.len * k}" height="${W * k}" fill="${['#a5d6a7', '#ffe082', '#ce93d8', '#90caf9', '#ffab91'][i % 5]}" fill-opacity=".3" stroke="#777" stroke-dasharray="3 2"/><text x="${ox + (sg.a0 + sg.len / 2) * k}" y="${oy + 11}" font-size="10" text-anchor="middle">${sg.c.emoji}</text>`; });
    P.forEach((p, i) => { const cx = ox + p.along * k, cy = oy + p.across * k; s += `<circle cx="${cx}" cy="${cy}" r="${1 * k}" fill="#8e24aa" fill-opacity=".10" stroke="#8e24aa" stroke-dasharray="4 3" clip-path="url(#lc)"/><circle cx="${cx}" cy="${cy}" r="${Math.max(6, 0.15 * k)}" fill="#6a1b9a"/><text x="${cx}" y="${cy + 3.5}" font-size="9" fill="#fff" text-anchor="middle">${i + 1}</text>` + cH(ox + (i ? P[i - 1].along : 0) * k, cx, oy + W * k + 16 + (i % 2) * 14, r2(p.along - (i ? P[i - 1].along : 0)) + ' m'); });
    s = s.replace('<rect', `<defs><clipPath id="lc"><rect x="${ox}" y="${oy}" width="${L * k}" height="${W * k}"/></clipPath></defs><rect`);
    s += cH(ox, ox + L * k, oy - 6, 'longueur ' + L + ' m') + cV(ox + L * k + 8, oy, oy + W * k, W + ' m', '#1565c0', false);
    s += tx(170, 14, `${b.nom} : position des postes de lombricompost`, { a: 'middle', s: 10, b: 1 });
    s += tx(10, 28, 'Violet plein = poste · pointillé = zone d’action (rayon 1 m) · cotes : distance au poste précédent', { s: 7.5, c: '#555' });
    return svg(340, oy + W * k + 62, 'Position des postes de lombricompost dans la planche', s);
  };

  Views.lombriEdit = function (gid, bid) {
    const g = Store.get().jardins.find(x => x.id === gid), b = g && (g.planches || []).find(x => x.id === bid); if (!b) return '';
    const P = Lombri.pos(b), L = +b.longueur || 4, W = +b.largeur || 1.2, cust = Array.isArray(b.lombriPos) && b.lombriPos.length === (b.lombri || 0);
    return `<h2>🪱 Lombricompost : ${esc(b.nom)}</h2>
      <p class="small">${P.length} poste${P.length > 1 ? 's' : ''} pour ${r2(L * W)} m² (1 poste pour 2 à 4 m²). ${cust ? 'Positions modifiées par vous.' : 'Positions calculées automatiquement d’après vos cultures : entre deux zones et près des plantes gourmandes, jamais au milieu des semis fins.'}</p>
      <figure class="schema">${Schemas.lombriPlan(g, b)}</figure>
      <form data-form="lombri"><input type="hidden" name="gid" value="${esc(gid)}"><input type="hidden" name="bid" value="${esc(bid)}">
      ${P.map((p, i) => `<div class="small"><b>Poste ${i + 1}</b> · distance depuis le début (m) <input name="a${i}" type="number" step="0.05" min="0" max="${L}" value="${p.along}" style="width:5em"> · depuis le bord gauche (cm) <input name="c${i}" type="number" step="5" min="0" max="${Math.round(W * 100)}" value="${Math.round(p.across * 100)}" style="width:5em"></div>`).join('')}
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer les positions</button><button class="btn" type="button" data-act="lombri-auto" data-gid="${esc(gid)}" data-bid="${esc(bid)}">🔄 Recalculer automatiquement</button><button class="btn" type="button" data-act="sheet-close">Fermer</button></div></form>`;
  };

  /* ---------- Option sur la carte de planche ---------- */
  const oldCard = Views.bedCard;
  Views.bedCard = function (g, b, UI) {
    const h = oldCard.call(this, g, b, UI); const gid = esc(g.id), bid = esc(b.id), n = b.lombri || 0;
    const auto = Lombri.nombre(b), btn = (op, t, a) => `<button class="btn small" data-act="lombri-toggle" data-gid="${gid}" data-bid="${bid}" data-op="${op}"${a || ''}>${t}</button>`;
    const blk = `<div class="small" style="margin-top:6px">🪱 <b>Lombricompost</b> : ${n ? `${n} poste${n > 1 ? 's' : ''} (${Array.isArray(b.lombriPos) ? 'positions modifiées' : 'calcul automatique'}) · à ${Lombri.pos(b).map(p => r2(p.along).toString().replace('.', ',')).join(' · ')} m du début` : `non${auto ? ` (conseillé : ${auto} poste${auto > 1 ? 's' : ''} pour cette planche)` : ' (planche trop petite : préférez un composteur à part)'}`}
      ${n ? btn('off', 'Retirer') + btn('dec', '−') + btn('inc', '+') + `<button class="btn small" data-act="lombri-edit" data-gid="${gid}" data-bid="${bid}">📍 Positions</button>` : (auto ? btn('on', `Ajouter (${auto})`) : '')}
      <button class="btn small" data-act="lombri-guide">📖 Guide et fabrication</button></div>`;
    const i = h.lastIndexOf('</div>');
    return i < 0 ? h + blk : h.slice(0, i) + blk + h.slice(i);
  };

  /* ---------- Rappels d'entretien ---------- */
  const oldT = Logic.tachesJardin;
  Logic.tachesJardin = function (state, from, to, includeDone) {
    const res = oldT.call(this, state, from, to, includeDone);
    const faits = state.faits || {};
    for (const g of state.jardins || []) for (const b of g.planches || []) {
      if (!b.lombri) continue;
      const add = (date, key, title, detail) => { if (date < from || date > to) return; const k = `lombri|${b.id}|${key}`, fait = !!faits[k]; if (includeDone || !fait) res.push({ date, kind: 'lombri', key: k, title, detail, jardin: g.nom, planche: b.nom, fait }); };
      for (let d = new Date(from.getFullYear(), from.getMonth(), 1, 12); d <= to; d = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12)) {
        const mo = d.getMonth() + 1, y = d.getFullYear();
        for (const day of mo >= 11 || mo <= 2 ? [1] : [1, 15]) add(new Date(y, mo - 1, day, 12), `nourrir${y}-${mo}-${day}`, '🪱 Nourrir les vers', `${b.nom} · 250 à 500 g d’épluchures enfouies sous un carton, en changeant de coin ; vérifier l’humidité (éponge essorée).`);
        if (mo === 4 || mo === 10) add(new Date(y, mo - 1, 20, 12), `vidange${y}-${mo}`, '🪱 Vider le compost mûr du poste', `${b.nom} · étalez le lombricompost en surface autour des plants (1 à 2 L/m²) et recommencez avec une litière fraîche.`);
        if (mo === 6) add(new Date(y, 5, 10, 12), `ombre${y}`, '🪱 Ombrager les vers avant l’été', `${b.nom} · paillez autour et ombragez le poste ; arrosez si la litière sèche. Au-dessus de 30 °C les vers meurent.`);
        if (mo === 11) add(new Date(y, 10, 10, 12), `hiver${y}`, '🪱 Préparer les vers pour l’hiver', `${b.nom} · ajoutez 10 cm de paille ou de feuilles sur le couvercle et nourrissez seulement une fois par mois.`);
      }
    }
    res.sort((a, b) => a.date - b.date); return res;
  };
})();
