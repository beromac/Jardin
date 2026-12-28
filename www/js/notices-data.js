/* Notices de montage (pas à pas, façon notice de meuble) pour les plans de fabrication principaux.
   Dimensions en cm. Voir notices.js pour le moteur de dessin. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const LN = (a, b, s, more) => Object.assign({ t: 'line', a, b, s }, more);
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const find = id => FAB.find(f => f.id === id);
  const OUT = { wood: 'Scie', vis: 'Visseuse', metre: 'Mètre', crayon: 'Crayon', equerre: 'Équerre', niveau: 'Niveau', gants: 'Gants', lunettes: 'Lunettes', marteau: 'Marteau', pelle: 'Bêche', cutter: 'Cutter', pince: 'Pince', pinceau: 'Pinceau' };
  void OUT;

  /* ============ 1. CARRÉ SURÉLEVÉ ============ */
  const carre = [GR(-20, -20, 145, 145)];
  [[2.5, 2.5], [116, 2.5], [2.5, 116], [116, 116]].forEach(([x, y]) => carre.push(B(x, y, -10, 4, 4, 40, 'dark', 0)));
  carre.push(TG([4, 4, 44], 'B', 0), TG([118, 118, 44], 'B', 0), AR([118, 118, 80], [118, 118, 36], 0));
  carre.push(B(0, 0, 0, 120, 2.5, 30, 'wood', 1), B(0, 2.5, 0, 2.5, 120, 30, 'wood', 1), TG([60, 0, 38], 'A', 1), TG([0, 60, 38], 'A', 1), AR([60, -25, 15], [60, -3, 15], 1));
  carre.push(B(120, 0, 0, 2.5, 120, 30, 'wood', 2), B(2.5, 120, 0, 120, 2.5, 30, 'wood', 2), TG([121, 60, 38], 'A', 2), TG([60, 121, 38], 'A', 2), AR([150, 60, 15], [126, 60, 15], 2));
  carre.push(DM([0, 0, 34], [122.5, 122.5, 34], '= même longueur', 3), DM([122.5, 0, 34], [0, 122.5, 34], '= même longueur', 3));
  carre.push(B(2.5, 2.5, 0, 117.5, 117.5, 0.6, 'carton', 4));
  carre.push(B(2.5, 2.5, 0.6, 117.5, 117.5, 8, 'branch', 5), B(2.5, 2.5, 8.6, 117.5, 117.5, 7, 'straw', 5, { o: 1000 }), B(2.5, 2.5, 15.6, 117.5, 117.5, 11, 'soil', 5, { o: 1001 }));
  [30, 60, 90].forEach(v => carre.push(LN([v + 2.5, 2.5, 31], [v + 2.5, 120, 31], 6, { o: 3000, c: '#6d4c41', w: 1.6 }), LN([2.5, v + 2.5, 31], [120, v + 2.5, 31], 6, { o: 3000, c: '#6d4c41', w: 1.6 })));
  [[15, 15], [45, 15], [75, 75], [105, 45], [15, 105]].forEach(([x, y], i) => carre.push(B(x + 2.5, y + 2.5, 26, 7, 7, 8, 'green', 7, { o: 4000 + i })));
  NOTICES['carre-sureleve'] = {
    duree: '2 à 3 heures', personnes: '1 personne (2 pour retourner le cadre)', niveau: 'Facile',
    avant: 'Choisissez un endroit plat et ensoleillé (6 h de soleil minimum), à portée du tuyau d’arrosage. Les planches sont assemblées « en moulinet » : chaque planche dépasse d’une épaisseur, donc les 4 planches sont identiques.',
    pieces: [{ k: 'A', nom: 'Planche de 120 cm, bois brut non traité (ép. 25 mm)', qte: 4, box: [120, 2.5, 30] }, { k: 'B', nom: 'Tasseau d’angle 4 × 4 cm', qte: 4, box: [4, 4, 40], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox 5 × 50 mm', qte: 16 }, { ico: '📦', nom: 'Carton brut (sans scotch)', qte: 1 }, { ico: '🪢', nom: 'Cordelette', qte: '4 m' }, { ico: '🌿', nom: 'Branches, feuilles, compost, terreau', qte: '≈ 0,4 m³' }],
    outils: ['📏 Mètre', '🪚 Scie', '🔧 Visseuse + foret Ø3', '📐 Équerre', '🧰 Niveau', '⛏ Maillet', '🧤 Gants'],
    etapes: [
      { titre: 'Planter les 4 tasseaux', texte: 'Marquez un carré de 120 cm. Enfoncez un tasseau B à chaque angle intérieur, sur 10 cm de profondeur, à l’aide d’un maillet. Les tasseaux doivent rester verticaux : contrôlez au niveau.', pieces: ['B × 4'], verif: 'Les 4 tasseaux dépassent de 30 cm au-dessus du sol.' },
      { titre: 'Fixer les 2 premières planches', texte: 'Percez (Ø 3 mm) puis vissez une planche A sur l’extérieur de deux tasseaux voisins, à raison de 2 vis par tasseau. Montez la 2ᵉ planche A sur le côté perpendiculaire.', pieces: ['A × 2', 'vis × 8'], attention: 'Pré-percez toujours à 2 cm du bord pour éviter que le bois ne fende.' },
      { titre: 'Fermer le cadre', texte: 'Vissez les deux dernières planches de la même façon : chacune recouvre le bout de la précédente (assemblage en moulinet).', pieces: ['A × 2', 'vis × 8'], pers: 'Une seconde personne tient les planches pendant le vissage.' },
      { titre: 'Vérifier l’équerrage', texte: 'Mesurez les deux diagonales : elles doivent être égales. Sinon, poussez doucement sur l’angle le plus long avant de visser définitivement.', verif: 'Écart de diagonales inférieur à 1 cm.' },
      { titre: 'Poser le carton', texte: 'Posez du carton brut sur toute la surface, bien mouillé, en le faisant remonter sur 5 cm contre les planches : il étouffe l’herbe sans produire de déchets.', pieces: ['carton'] },
      { titre: 'Remplir en couches', texte: 'De bas en haut : 8 cm de branches et brindilles, 7 cm de feuilles ou de paille, puis 11 cm de mélange compost + terreau. Arrosez chaque couche. Le niveau finit à 3 cm sous le bord.', pieces: ['branches', 'feuilles', 'compost'] },
      { titre: 'Tracer les 16 cases', texte: 'Tendez la cordelette tous les 30 cm dans les deux sens (3 fils dans chaque sens) : vous obtenez 16 cases de 30 cm, une plante ou un groupe par case.', pieces: ['cordelette'] },
      { titre: 'Planter et pailler', texte: 'Plantez ou semez case par case selon le plan de plantation du carré. Couvrez de 5 cm de paille ou de tontes séchées, et arrosez en pluie fine.' }],
    scene: carre, fin: 'Votre carré est prêt. Renouvelez 3 à 4 cm de compost chaque printemps : le niveau baisse de lui-même.'
  };

  /* ============ 2. COMPOSTEUR 3 BACS ============ */
  Object.assign(find('composteur'), { dims: '3 bacs de ≈ 1,05 m de large × 0,8 m de profondeur × 0,8 m de haut (ensemble ≈ 3,6 × 0,95 m)', materiel: ['7 palettes bois marquées HT (traitées à chaleur) de 120 × 80 cm, jamais « MB » : 3 pour le fond, 4 pour les séparations et les côtés', '6 planches de 100 × 20 cm (ép. 2 cm) pour la face avant amovible', '8 tasseaux de 3 × 3 × 80 cm pour les rainures de la face avant', '48 vis à bois de 60 mm', 'Grillage ou bâche de couverture', 'Visseuse, scie, mètre, niveau'] });
  const comp = [GR(-20, -20, 380, 120)];
  [0, 120, 240].forEach((x, i) => comp.push(B(x, 0, 0, 120, 14, 80, 'wood', 1)));
  [0, 113, 233, 346].forEach((x, i) => comp.push(B(x, 14, 0, 14, 80, 80, 'dark', 2 + (i > 1 ? 1 : 0))));
  [0, 120, 240, 360].forEach(x => { comp.push(B(Math.max(0, x - 5), 94, 0, 3, 3, 80, 'wood', 4), B(Math.min(357, x + 2), 94, 0, 3, 3, 80, 'wood', 4)); });
  [20, 40, 0, 20, 40, 0].forEach((z, i) => comp.push(B(Math.floor(i / 2) * 120 + 6, 94, z + 0, 100, 2, 20, 'carton', 5, { o: 900 + i })));
  comp.push(TG([60, 7, 86], 'A', 1), TG([7, 54, 86], 'B', 2), TG([60, 98, 86], 'C', 4), AR([60, -30, 40], [60, -2, 40], 1), AR([-30, 54, 40], [-2, 54, 40], 2));
  comp.push(DM([0, 0, 85], [360, 0, 85], '≈ 3,6 m', 5), DM([370, 14, 0], [370, 94, 0], '80 cm', 5));
  { const mp = { 1: 0, 2: 2, 3: 2, 4: 3, 5: 4 }; comp.forEach(it => { if (it.s >= 1) it.s = mp[it.s]; }); }
  NOTICES.composteur = {
    duree: '3 à 4 heures', personnes: '2 personnes (les palettes sont lourdes)', niveau: 'Facile',
    avant: 'Installez le composteur à mi-ombre, sur la terre nue (les vers et micro-organismes doivent pouvoir monter), de plain-pied, accessible en brouette. Vérifiez que les palettes portent le marquage HT et non MB (traitement chimique).',
    pieces: [{ k: 'A', nom: 'Palette 120 × 80 cm debout : fond des 3 bacs', qte: 3, box: [120, 14, 80] }, { k: 'B', nom: 'Palette 80 cm debout : séparations et côtés', qte: 4, box: [14, 80, 80], m: 'dark' }, { k: 'C', nom: 'Planche de face 100 × 20 cm (ép. 2 cm)', qte: 6, box: [100, 2, 20], m: 'carton' }, { k: 'D', nom: 'Tasseau de rainure 3 × 3 cm', qte: 8, box: [3, 3, 80] }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis à bois 60 mm', qte: 48 }, { ico: '🕸️', nom: 'Grillage (option)', qte: '4 m' }],
    outils: ['🔧 Visseuse', '🪚 Scie', '📏 Mètre', '🧰 Niveau', '🧤 Gants', '🥽 Lunettes'],
    etapes: [
      { titre: 'Préparer l’emplacement', texte: 'Désherbez et nivelez une bande de 3,8 × 1 m. Posez les 3 palettes A debout côte à côte, face lisse vers l’intérieur, en les alignant sur une ficelle tendue.', pieces: ['A × 3'], verif: 'Les 3 palettes forment un mur de 3,6 m, bien droit et de niveau.', pers: 'Deux personnes pour redresser chaque palette.' },
      { titre: 'Relier les palettes du fond', texte: 'Vissez les palettes A entre elles par 4 vis de 60 mm, de haut en bas, aux jonctions.', pieces: ['A × 3', 'vis × 12'] },
      { titre: 'Poser les séparations', texte: 'Placez une palette B perpendiculaire à chaque jonction (2 séparations) et une à chaque extrémité (2 côtés). Vissez-les au mur du fond par 4 vis chacune.', pieces: ['B × 4', 'vis × 16'], attention: 'Contrôlez l’équerre à chaque palette : un composteur de travers fait coincer les planches de face.' },
      { titre: 'Visser les rainures de la face avant', texte: 'À l’avant de chaque séparation et de chaque extrémité, vissez deux tasseaux D à 2,5 cm d’écart pour former une rainure verticale.', pieces: ['D × 8', 'vis × 16'] },
      { titre: 'Glisser les planches de face', texte: 'Glissez les planches C dans les rainures, de haut en bas, deux par bac. Le bac se remplit par le haut et se vide en retirant les planches une à une.', pieces: ['C × 6'], verif: 'Les planches coulissent sans forcer.' },
      { titre: 'Couvrir et utiliser', texte: 'Posez une bâche ou un couvercle en planches. Remplissez le bac 1 en alternant matières vertes et brunes. Quand il est plein, retournez-le dans le bac 2 : il mûrit pendant que vous remplissez le bac 1 puis le bac 3.' }],
    scene: comp, fin: 'Compost mûr en 6 à 9 mois : brun foncé, sentant la forêt.'
  };

  /* ============ 3. FOUR SOLAIRE ============ */
  FAB.push({ id: 'four-solaire', nom: 'Four solaire (caisse à réflecteur)', emoji: '🔆', niveau: 'Moyen', duree: '1 journée', cout: '40 à 120 €', schema: null,
    resume: 'Cuire riz, gratins, pain, gâteaux ou légumes avec le seul soleil : une caisse isolée, une boîte noire sous double vitrage et un réflecteur qui renvoie la lumière. 100 à 150 °C par beau temps, sans électricité ni gaz.',
    dims: 'Caisse extérieure 52 × 52 × 27 cm · boîte noire intérieure 42 × 42 × 18 cm · isolant 5 cm au fond et 4 cm sur les côtés · vitrage double ≈ 49 × 49 cm · réflecteur 52 × 60 cm',
    materiel: ['Contreplaqué extérieur de 10 mm : 1 fond de 52 × 52 cm, 2 côtés de 52 × 26 cm, 2 côtés de 50 × 26 cm', 'Isolant naturel : fibre de bois, liège ou laine de roche, 5 cm au fond et 4 cm sur les côtés (jamais de polystyrène : il fond et dégaze)', 'Tôle d’aluminium ou d’acier de 0,5 à 1 mm, ≈ 80 × 80 cm, pliée en bac de 42 × 42 × 18 cm, peinte en noir mat haute température', 'Double vitrage de récupération ≈ 49 × 49 cm (ou 2 verres de 4 mm espacés de 1 cm)', 'Plaque de contreplaqué de 5 mm de 52 × 60 cm recouverte de papier aluminium collé (ou film miroir)', '1 baguette de 50 cm pour la béquille, 2 charnières', 'Silicone haute température (+250 °C), vis à bois 4 × 30, peinture noire mate haute température', 'Thermomètre de four, casseroles noires mates à couvercle'],
    etapes: ['Découper et assembler la caisse en contreplaqué (fond, 4 côtés), collée et vissée.', 'Garnir le fond et les parois d’isolant naturel (5 cm / 4 cm).', 'Plier la tôle en bac, la peindre en noir mat et la poser au centre, sur l’isolant.', 'Poser le double vitrage sur l’isolant avec un joint de silicone haute température : l’étanchéité à l’air fait toute la performance.', 'Fixer le réflecteur au dos avec 2 charnières et le caler avec la béquille à environ 100–110° du vitrage.', 'Orienter plein sud (hémisphère nord), régler le réflecteur pour que la lumière tombe sur le vitrage, poser casseroles noires et thermomètre.', 'Préchauffer 30 min : l’intérieur doit dépasser 100 °C avant d’enfourner. Tourner le four vers le soleil toutes les 30 à 45 minutes.'],
    conseils: ['Fonctionne de 10 h à 16 h, de mars à octobre, avec un ciel dégagé. Les nuages passagers allongent simplement la cuisson.', 'Cuire en casseroles basses noires mates, couvercle fermé : le riz demande ≈ 1 h 30, un gratin ≈ 2 h, un gâteau ≈ 1 h 30 à 2 h.', 'Les aliments doivent atteindre une température de sécurité : 74 °C à cœur pour la volaille et les restes (thermomètre à sonde).', 'Sécurité : le vitrage et la tôle brûlent, et le faisceau réfléchi est éblouissant. Portez des lunettes de soleil et des gants, gardez les enfants éloignés, ne regardez jamais le réflecteur de face.', 'Les températures annoncées (100 à 150 °C) sont indicatives : elles dépendent du soleil, de l’isolation et de l’étanchéité. Testez à vide avant de cuisiner.'] });
  Schemas.fourSolaire2d = () => {
    const { open, T, R, L, dim } = SV;
    let s = open(340, 230, 'Four solaire en coupe') + R(0, 0, 340, 230, '#f4f9f1');
    s += T(170, 14, 'Four solaire : coupe', { a: 'middle', s: 10, b: 1 });
    s += R(80, 120, 190, 80, '#d4b077', { st: '#6d4c41', sw: 2 }) + R(90, 130, 170, 60, '#f6e9b0', { st: '#bfa95a' }) + R(104, 138, 142, 44, '#37474f') + R(88, 108, 174, 8, '#bddff0', { st: '#4a90b8', op: 0.8 });
    s += `<path d="M80 120 L60 40 L66 40 L86 120Z" fill="#eceff1" stroke="#555" stroke-width="2"/>`;
    s += `<path d="M20 20 L90 100" stroke="#f9a825" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M60 18 L100 106" stroke="#f9a825" stroke-width="2.5" stroke-dasharray="5 4"/>` + T(14, 14, '☀️', { s: 16 });
    s += T(172, 164, 'boîte noire', { a: 'middle', s: 9, c: '#fff' }) + T(172, 156, '🍲', { a: 'middle', s: 12 });
    s += dim(80, 214, 270, 214, '52 cm', { dy: 12 }) + dim(284, 120, 284, 200, '27 cm', { v: 1, dx: 8, dy: 3 }) + T(300, 112, 'double vitrage', { a: 'end', s: 8.5 }) + T(40, 62, 'réflecteur', { s: 8.5, a: 'end' });
    return s + T(172, 226, 'isolant 5 cm (fond) et 4 cm (côtés)', { a: 'middle', s: 8.5, c: '#555' }) + '</svg>';
  };
  Schemas.fourSolaire3d = () => Notice.scene(NOTICES['four-solaire'].scene, null, 340, 230, 'Four solaire en 3D');
  FAB_SCHEMAS['four-solaire'] = [['Vue 3D', 'fourSolaire3d'], ['Coupe', 'fourSolaire2d']];
  const four = [GR(-25, -40, 80, 75)];
  four.push(B(0, 0, 0, 52, 52, 1, 'wood', 0), B(0, 0, 1, 52, 1, 26, 'wood', 0), B(0, 1, 1, 1, 50, 26, 'wood', 0), B(51, 1, 1, 1, 50, 26, 'wood', 1), B(0, 51, 1, 52, 1, 26, 'wood', 1), TG([26, 0, 32], 'A', 0), TG([51.5, 26, 32], 'B', 0), TG([26, 26, 4], 'C', 0));
  four.push(B(1, 1, 1, 50, 50, 5, 'insul', 2), B(1, 1, 6, 50, 4, 18, 'insul', 2), B(1, 1, 6, 4, 50, 18, 'insul', 2), B(47, 5, 6, 4, 42, 18, 'insul', 2), B(1, 47, 6, 50, 4, 18, 'insul', 2), TG([26, 3, 26], 'D', 2));
  four.push(B(5, 5, 6, 42, 42, 0.6, 'black', 3), B(5, 5, 6, 42, 1, 18, 'black', 3), B(5, 5, 6, 1, 42, 18, 'black', 3), B(46, 6, 6, 1, 41, 18, 'black', 3), B(5, 46, 6, 42, 1, 18, 'black', 3), TG([26, 26, 22], 'F', 3), AR([26, 26, 60], [26, 26, 26], 3));
  four.push(B(1.5, 1.5, 24, 49, 49, 2.4, 'glass', 4, { op: 0.45 }), TG([40, 40, 30], 'G', 4));
  four.push({ t: 'poly', p: [[0, 0, 27], [52, 0, 27], [52, -14, 85], [0, -14, 85]], m: 'foil', s: 5, o: -50 }, TG([26, -8, 60], 'H', 5), AR([26, -45, 60], [26, -22, 60], 5));
  four.push(LN([49, 4, 27], [49, -8, 60], 6, { c: '#6d4c41', w: 2.4 }), LN([3, 4, 27], [3, -8, 60], 6, { c: '#6d4c41', w: 2.4 }), TG([49, 4, 62], 'I', 6));
  four.push(AR([26, 90, 12], [26, 60, 12], 7), { t: 'text', at: [26, 95, 12], text: 'VERS LE SUD ☀️', s: 7, bold: 1, a: 'middle', c: '#c62828', size: 11 });
  four.forEach(it => { if (it.s >= 2) it.s -= 1; });
  NOTICES['four-solaire'] = {
    duree: '1 journée', personnes: '1 personne', niveau: 'Moyen',
    avant: 'Un four solaire atteint 100 à 150 °C par beau temps (valeurs indicatives). Il cuit lentement, comme une mijoteuse. Utilisez un isolant naturel (fibre de bois, liège, laine de roche) : jamais de polystyrène, qui ramollit et dégaze.',
    pieces: [{ k: 'A', nom: 'Côté 52 × 26 cm, contreplaqué 10 mm', qte: 2, box: [52, 1, 26] }, { k: 'B', nom: 'Côté 50 × 26 cm, contreplaqué 10 mm', qte: 2, box: [50, 1, 26] }, { k: 'C', nom: 'Fond 52 × 52 cm, contreplaqué 10 mm', qte: 1, box: [52, 52, 1] }, { k: 'D', nom: 'Isolant : fond 50 × 50 × 5 et 4 côtés de 4 cm', qte: 5, box: [50, 50, 5], m: 'insul', dim: 'fond 50 × 50 × 5 cm + 4 bandes' }, { k: 'F', nom: 'Bac en tôle peint en noir mat', qte: 1, box: [42, 42, 18], m: 'black' }, { k: 'G', nom: 'Double vitrage ≈ 49 × 49 cm', qte: 1, box: [49, 49, 2.4], m: 'glass' }, { k: 'H', nom: 'Réflecteur contreplaqué 5 mm + alu', qte: 1, box: [52, 0.5, 60], m: 'foil' }, { k: 'I', nom: 'Béquille (baguette) 1,5 × 1,5 × 50 cm', qte: 1, box: [1.5, 1.5, 50] }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis à bois 4 × 30 mm', qte: 24 }, { ico: '🧴', nom: 'Colle à bois + silicone haute température', qte: '1 + 1' }, { ico: '🎨', nom: 'Peinture noire mate haute température', qte: '1 pot' }, { ico: '🪟', nom: 'Charnières', qte: 2 }, { ico: '🌡️', nom: 'Thermomètre de four', qte: 1 }],
    outils: ['📏 Mètre', '🪚 Scie', '🔧 Visseuse', '✂️ Cisaille à tôle', '🖌 Pinceau', '🧤 Gants', '🥽 Lunettes de soleil'],
    etapes: [
      { titre: 'Monter la caisse extérieure', texte: 'Posez le fond C. Collez et vissez les deux côtés A (52 cm) sur les bords avant et arrière, puis les deux côtés B (50 cm) entre eux. Vérifiez l’équerrage : une caisse rectangulaire fermera mal.', pieces: ['A × 2', 'B × 2', 'C × 1'], verif: 'Caisse carrée de 52 × 52 cm, 27 cm de haut.' },
      { titre: 'Isoler', texte: 'Posez 5 cm d’isolant au fond (D), puis 4 cm sur chaque paroi, jusqu’à 24 cm de hauteur. Laissez un espace carré de 42 × 42 cm au centre.', pieces: ['D × 5'], attention: 'Pas de polystyrène : il fond dès 80–100 °C.' },
      { titre: 'Fabriquer et poser le bac noir', texte: 'Dans une tôle de 80 × 80 cm, découpez les 4 coins (18 × 18 cm), pliez les 4 rabats à angle droit pour obtenir un bac de 42 × 42 × 18 cm. Peignez-le en noir mat (peinture haute température), laissez sécher puis posez-le au fond de l’espace isolé.', pieces: ['F × 1'], attention: 'Gants : les bords de la tôle coupent.' },
      { titre: 'Poser le double vitrage', texte: 'Déposez un cordon de silicone haute température sur l’isolant, puis le vitrage G : il doit reposer bien à plat sur le pourtour, sans jour. L’étanchéité à l’air conditionne la température atteinte.', pieces: ['G × 1'], verif: 'Aucun passage d’air visible tout autour du verre.', pers: 'Une seconde personne évite de casser le verre.' },
      { titre: 'Fixer le réflecteur', texte: 'Collez du papier aluminium bien tendu (face brillante visible) sur la plaque H. Fixez-la sur le bord arrière avec 2 charnières : elle se relève au-dessus du vitrage.', pieces: ['H × 1', 'charnières × 2'] },
      { titre: 'Régler avec la béquille', texte: 'Fixez la béquille I par une vis pivotante sur le côté de la caisse. Elle bloque le réflecteur à environ 100–110° du vitrage. Ajustez-le pour que le soleil se reflète sur toute la vitre.', pieces: ['I × 1'] },
      { titre: 'Orienter et cuire', texte: 'Placez le four plein sud, vitre face au ciel. Préchauffez 30 minutes à vide, puis enfournez vos casseroles noires mates avec couvercle et une sonde. Réorientez vers le soleil toutes les 30 à 45 minutes.', attention: 'Le verre, la tôle et le faisceau réfléchi peuvent brûler ou éblouir : gants, lunettes de soleil, enfants à distance.' }],
    scene: four, fin: 'Testez à vide : relevez la température après 45 min, puis ajustez le réflecteur et l’étanchéité.'
  };

  /* ============ 4. HÔTEL À INSECTES ============ */
  const hot = [GR(-25, -20, 80, 50)];
  hot.push(B(0, 0, 0, 2, 20, 60, 'wood', 0), B(48, 0, 0, 2, 20, 60, 'wood', 0), B(2, 0, 0, 46, 20, 2, 'wood', 0), B(2, 0, 58, 46, 20, 2, 'wood', 0), TG([1, 10, 64], 'A', 0), TG([25, 10, 64], 'B', 0), B(2, 0, 2, 46, 0.5, 56, 'dark', 1, { o: -1 }), TG([25, 0, 30], 'C', 1));
  hot.push(B(2, 0.5, 21, 46, 19.5, 1.5, 'wood', 2), B(2, 0.5, 41, 46, 19.5, 1.5, 'wood', 2), TG([25, 20, 23], 'D', 2));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) hot.push({ t: 'disc', pl: 'xz', cx: 7 + i * 7.2, cz: 5.5 + j * 3.8, r: 1.4, at: 19, fill: '#c5a24a', s: 3, o: 800 + i + j });
  for (let i = 0; i < 5; i++) hot.push({ t: 'disc', pl: 'xz', cx: 7 + i * 8, cz: 31, r: 3, at: 19, fill: '#6d4c41', s: 4, o: 810 + i });
  hot.push(B(4, 2, 44, 18, 17, 12, 'brick', 5, { o: 700 }), B(26, 2, 44, 20, 17, 12, 'straw', 5, { o: 701 }), TG([13, 20, 58], 'E', 5));
  hot.push({ t: 'poly', p: [[-4, 24, 62], [54, 24, 62], [54, -6, 70], [-4, -6, 70]], m: 'dark', s: 6, o: 5000 }, AR([25, 40, 90], [25, 24, 66], 6));
  hot.forEach(it => { if (it.s >= 5) it.s -= 1; });
  NOTICES['hotel-insectes'] = {
    duree: '2 à 3 heures', personnes: '1 personne', niveau: 'Facile',
    avant: 'Un hôtel à insectes accueille abeilles solitaires, coccinelles, chrysopes et perce-oreilles : de précieux auxiliaires. Utilisez uniquement du bois non traité et des matériaux de récupération secs.',
    pieces: [{ k: 'A', nom: 'Montant de cadre 60 × 20 cm (ép. 2 cm)', qte: 2, box: [2, 20, 60] }, { k: 'B', nom: 'Traverse haut/bas 46 × 20 cm (ép. 2 cm)', qte: 2, box: [46, 20, 2] }, { k: 'C', nom: 'Fond en contreplaqué 50 × 60 cm (ép. 5 mm)', qte: 1, box: [50, 0.5, 60], m: 'dark' }, { k: 'D', nom: 'Étagère 46 × 18 cm (ép. 1,5 cm)', qte: 2, box: [46, 18, 1.5] }, { k: 'E', nom: 'Remplissages : bambous, bûches percées, briques, paille, pommes de pin', qte: '5', box: [12, 12, 12], m: 'brick', dim: 'selon réserves' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis 4 × 40 mm', qte: 24 }, { ico: '📎', nom: 'Grillage à poule (devant)', qte: '1 m' }, { ico: '🪵', nom: 'Planche de toit 60 × 30 cm, ép. 1,8 cm', qte: 1 }],
    outils: ['🔧 Visseuse', '🪚 Scie', '📏 Mètre', '🔩 Perceuse (Ø 3 à 10 mm)', '🧤 Gants'],
    etapes: [
      { titre: 'Monter le cadre', texte: 'Vissez les 2 traverses B entre les 2 montants A pour former un cadre de 50 × 60 cm. Chaque assemblage reçoit 2 vis.', pieces: ['A × 2', 'B × 2'], verif: 'Le cadre est d’équerre.' },
      { titre: 'Poser le fond', texte: 'Clouez ou vissez le fond C sur l’arrière du cadre : il protège du vent et empêche les matériaux de tomber.', pieces: ['C × 1'] },
      { titre: 'Créer 3 niveaux', texte: 'Vissez 2 étagères D aux hauteurs de 20 et 40 cm. Chaque niveau accueille un type d’insecte.', pieces: ['D × 2'] },
      { titre: 'Garnir le bas : abeilles solitaires', texte: 'Entassez des tiges creuses (bambous, roseaux) coupées à 18 cm, serrées, ouvertes vers l’avant. Percez aussi des trous de 4 à 10 mm de diamètre, profonds de 10 cm, dans une bûche non traitée.', pieces: ['bambous', 'bûche percée'] },
      { titre: 'Garnir le haut', texte: 'Au milieu : bûche percée. En haut : briques creuses (insectes), paille et pommes de pin (coccinelles, perce-oreilles). Tassez sans écraser.', pieces: ['E'] },
      { titre: 'Poser le toit et installer', texte: 'Fixez la planche de toit avec un débord de 5 cm en l’inclinant vers l’avant. Fixez du grillage devant (oiseaux). Placez l’ensemble au sud ou sud-est, à 1 m du sol minimum, à l’abri du vent.', attention: 'Orientez toujours les ouvertures vers l’extérieur, jamais vers le sol.' }],
    scene: hot, fin: 'Les premières occupantes arrivent au printemps. Ne le déplacez pas pendant l’hiver.'
  };

  /* ============ 5. NICHOIR MÉSANGE ============ */
  Object.assign(find('nichoir'), { dims: 'Fond 12 × 12 cm · façade 15,6 × 25 cm avec trou Ø 28 mm (mésange charbonnière ; 26 mm pour la mésange bleue) · côtés de 12 cm de profondeur (hauteur 25 cm devant, 28 cm derrière) · dos 15,6 × 36 cm · toit 18 × 18 cm · planches de 18 mm' });
  const nic = [GR(-20, -25, 40, 30)];
  nic.push(B(1.8, 0, 0, 12, 12, 1.8, 'wood', 0), TG([8, 6, 5], 'A', 0));
  nic.push(B(0, -1.8, 0, 15.6, 1.8, 36, 'wood', 1), TG([8, -1, 40], 'D', 1));
  nic.push({ t: 'prism', x: 0, w: 1.8, pts: [[0, 0], [12, 0], [12, 25], [0, 28]], m: 'wood', s: 2 }, { t: 'prism', x: 13.8, w: 1.8, pts: [[0, 0], [12, 0], [12, 25], [0, 28]], m: 'wood', s: 2 }, TG([15.6, 6, 32], 'C', 2));
  nic.push(B(0, 12, 0, 15.6, 1.8, 25, 'wood', 3), { t: 'disc', pl: 'xz', cx: 7.8, cz: 17, r: 1.4, at: 13.8, fill: '#3e2723', s: 3, o: 500 }, TG([7.8, 13.8, 29], 'B', 3), DM([14, 13.8, 17], [17, 13.8, 17], 'Ø 28 mm', 3));
  nic.push({ t: 'poly', p: [[-1.2, -3, 29.8], [16.8, -3, 29.8], [16.8, 15, 25.3], [-1.2, 15, 25.3]], m: 'dark', s: 4, o: 5000 }, { t: 'poly', p: [[-1.2, 15, 25.3], [16.8, 15, 25.3], [16.8, 15, 23.5], [-1.2, 15, 23.5]], m: 'dark', s: 4, o: 5001 }, TG([8, 6, 33], 'E', 4));
  nic.push(AR([8, -30, 30], [8, -4, 30], 5), { t: 'text', at: [8, 20, 5], text: '', s: 5 });
  NOTICES.nichoir = {
    duree: '1 à 2 heures', personnes: '1 personne', niveau: 'Facile',
    avant: 'Utilisez du bois brut (sapin, mélèze, chêne) d’épaisseur 18 mm, jamais de bois traité ni de peinture à l’intérieur. Le toit s’incline vers l’avant pour évacuer l’eau, et se démonte pour le nettoyage annuel.',
    pieces: [{ k: 'A', nom: 'Fond 12 × 12 cm', qte: 1, box: [12, 12, 1.8] }, { k: 'B', nom: 'Façade 15,6 × 25 cm, trou Ø 28 mm', qte: 1, box: [15.6, 1.8, 25] }, { k: 'C', nom: 'Côté 12 cm : 25 cm devant, 28 cm derrière', qte: 2, box: [1.8, 12, 28] }, { k: 'D', nom: 'Dos 15,6 × 36 cm (8 cm de plus pour accrocher)', qte: 1, box: [15.6, 1.8, 36] }, { k: 'E', nom: 'Toit 18 × 18 cm', qte: 1, box: [18, 18, 1.8], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox 4 × 35 mm', qte: 14 }, { ico: '🪝', nom: 'Crochet ou fil de fer gainé', qte: 1 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '🔩 Scie cloche Ø 28 mm', '📏 Mètre', '📐 Équerre', '🧤 Gants'],
    etapes: [
      { titre: 'Poser le fond', texte: 'Percez 4 trous de 5 mm dans le fond A (drainage). Posez-le à plat : c’est la base du nichoir.', pieces: ['A × 1'] },
      { titre: 'Fixer le dos', texte: 'Vissez le dos D sur l’arrière du fond (2 vis). La partie de 8 cm qui dépasse en haut servira à accrocher.', pieces: ['D × 1', 'vis × 2'] },
      { titre: 'Monter les côtés', texte: 'Fixez les 2 côtés C : le côté le plus haut vers l’arrière, pour que le toit s’incline vers l’avant. 3 vis par côté.', pieces: ['C × 2', 'vis × 6'], verif: 'Le dessus des côtés descend bien vers l’avant.' },
      { titre: 'Poser la façade percée', texte: 'Percez le trou de Ø 28 mm à 17 cm du bas de la façade B (6 à 8 cm au-dessus du niveau du nid). Poncez les bords. Vissez la façade (2 vis par côté).', pieces: ['B × 1', 'vis × 4'], attention: 'Pas de perchoir : il aide les prédateurs.' },
      { titre: 'Poser le toit', texte: 'Posez le toit E, débord de 2 cm. Une seule vis sur l’arrière (charnière souple) et un crochet devant, pour l’ouvrir en fin d’hiver pour nettoyage.', pieces: ['E × 1', 'vis × 1'] },
      { titre: 'Accrocher', texte: 'Fixez à 2 à 4 m de hauteur sur un tronc, trou orienté à l’est ou sud-est, légèrement incliné vers l’avant, à l’abri des vents dominants. Installez-le avant février.' }],
    scene: nic, fin: 'Nettoyez-le chaque année en septembre-octobre. Une mésange mange jusqu’à 500 chenilles par couvée.'
  };

  /* ============ 6. CHÂSSIS FROID ============ */
  const cha = [GR(-20, -20, 140, 100)];
  cha.push({ t: 'prism', x: 0, w: 2.5, pts: [[0, 0], [80, 0], [80, 25], [0, 40]], m: 'wood', s: 0 }, { t: 'prism', x: 117.5, w: 2.5, pts: [[0, 0], [80, 0], [80, 25], [0, 40]], m: 'wood', s: 0 }, TG([121, 40, 30], 'A', 0));
  cha.push(B(2.5, 0, 0, 115, 2.5, 40, 'wood', 1), TG([60, 0, 44], 'B', 1), B(2.5, 77.5, 0, 115, 2.5, 25, 'wood', 2), TG([60, 80, 29], 'C', 2));
  cha.push({ t: 'poly', p: [[0, 0, 41], [120, 0, 41], [120, 80, 26], [0, 80, 26]], m: 'glass', s: 3, o: 5000 }, TG([60, 40, 38], 'D', 3), AR([60, 40, 70], [60, 40, 44], 3));
  cha.push({ t: 'poly', p: [[0, 0, 41], [120, 0, 41], [120, -14, 121], [0, -14, 121]], m: 'glass', s: 4, o: 5001 }, LN([2, 80, 30], [2, 0, 0], 4, { c: '#000' }));
  cha.push(B(2.5, 2.5, 0, 115, 75, 8, 'soil', 5, { o: 100 }), AR([60, -40, 50], [60, -16, 50], 4));
  NOTICES.chassis = {
    duree: '2 à 3 heures', personnes: '1 à 2 personnes', niveau: 'Facile',
    avant: 'Le châssis froid prolonge la saison : il protège semis et jeunes plants du froid grâce à une fenêtre inclinée vers le sud. Une vieille fenêtre de récupération en fait un excellent couvercle.',
    pieces: [{ k: 'A', nom: 'Côté trapèze 80 cm : hauteur 40 cm derrière, 25 cm devant', qte: 2, box: [2.5, 80, 40] }, { k: 'B', nom: 'Planche arrière 120 × 40 cm', qte: 1, box: [115, 2.5, 40] }, { k: 'C', nom: 'Planche avant 120 × 25 cm', qte: 1, box: [115, 2.5, 25] }, { k: 'D', nom: 'Fenêtre de récupération ≈ 120 × 80 cm', qte: 1, box: [120, 80, 3], m: 'glass' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis à bois 5 × 50 mm', qte: 16 }, { ico: '🚪', nom: 'Charnières', qte: 2 }, { ico: '🪵', nom: 'Cale d’aération (tasseau cranté)', qte: 1 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '📏 Mètre', '📐 Équerre', '🧰 Niveau'],
    etapes: [
      { titre: 'Préparer les côtés', texte: 'Tracez sur deux planches un trapèze de 80 cm de long : hauteur 40 cm à l’arrière, 25 cm à l’avant, puis sciez la pente.', pieces: ['A × 2'], verif: 'Les deux côtés sont identiques.' },
      { titre: 'Monter l’arrière', texte: 'Vissez la planche arrière B entre les deux côtés, côté le plus haut. 4 vis par assemblage.', pieces: ['B × 1', 'vis × 8'] },
      { titre: 'Monter l’avant', texte: 'Vissez la planche avant C côté le plus bas : la pente de 15 cm sur 80 cm oriente le vitrage vers le soleil.', pieces: ['C × 1', 'vis × 8'], attention: 'Pour le sud de la France, la pente peut rester plus faible ; au nord, augmentez-la.' },
      { titre: 'Poser la fenêtre', texte: 'Posez le vitrage D sur la caisse. Il doit couvrir sans trou tout le cadre. Fixez-le à l’arrière avec 2 charnières.', pieces: ['D × 1', 'charnières × 2'] },
      { titre: 'Prévoir l’aération', texte: 'Fixez une cale crantée pour maintenir le vitrage ouvert de 10, 20 ou 30 cm. Ouvrez dès que la température dépasse 20 °C.', pieces: ['cale'], attention: 'Un châssis fermé en plein soleil dépasse vite 35 °C et grille les plants.' },
      { titre: 'Installer sur le sol', texte: 'Placez le châssis orienté sud, sur une terre bien ameublie et enrichie de compost. Semez ou repiquez salades, radis, jeunes plants, dès février.' }],
    scene: cha, fin: 'Ouvrir chaque matin dès février, fermer le soir. Arroser le matin.'
  };

  /* ============ 7. TIPI ============ */
  const tip = [{ t: 'ground', x0: -90, y0: -90, x1: 90, y1: 90, z: 0, s: 0, bg: 1 }, { t: 'ringl', cx: 0, cy: 0, r: 60, z: 0, s: 0, dash: 1, c: '#c62828', w: 1.5 }];
  const ang = [0, 60, 120, 180, 240, 300].map(a => a * Math.PI / 180);
  ang.slice(0, 5).forEach((a, i) => tip.push({ t: 'line', a: [60 * Math.cos(a), 60 * Math.sin(a), 0], b: [0, 0, 225], s: 1, c: '#6d4c41', w: 3 }));
  tip.push(DM([60, 0, 0], [-60, 0, 0], 'Ø 120 cm', 0));
  ang.slice(5).forEach(a => tip.push({ t: 'line', a: [60 * Math.cos(a), 60 * Math.sin(a), 0], b: [0, 0, 225], s: 1, c: '#6d4c41', w: 3 }));
  tip.push(TG([0, 0, 235], 'B', 2), { t: 'ringl', cx: 0, cy: 0, r: 60 * (1 - 215 / 225), z: 215, s: 2, c: '#2e7d32', w: 3 }, { t: 'ringl', cx: 0, cy: 0, r: 40, z: 75, s: 3, c: '#2e7d32', w: 2, n: 24 }, { t: 'ringl', cx: 0, cy: 0, r: 20, z: 150, s: 3, c: '#2e7d32', w: 2, n: 24 });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; tip.push(B(75 * Math.cos(a) * 0.8 - 3, 75 * Math.sin(a) * 0.8 - 3, 0, 6, 6, 10, 'green', 4, { o: 6000 + i }), LN([62 * Math.cos(a), 62 * Math.sin(a), 0], [58 * Math.cos(a) * 0.1, 58 * Math.sin(a) * 0.1, 140], 5, { c: '#66bb6a', w: 1.4, o: 6100 + i })); }
  NOTICES.tipi = {
    duree: '1 à 2 heures', personnes: '1 personne', niveau: 'Facile',
    avant: 'Le tipi à haricots grimpants, pois ou capucines occupe très peu de place et donne de l’ombre au centre pour des salades d’été. Les perches doivent être solides : une plante chargée prend beaucoup de prise au vent.',
    pieces: [{ k: 'A', nom: 'Perche (noisetier, bambou, châtaignier) de 2,4 m', qte: 6, box: [4, 4, 240], m: 'dark' }, { k: 'B', nom: 'Ficelle de jute (ligature)', qte: '10 m', box: [4, 4, 4], m: 'carton', dim: '10 m' }],
    quincaillerie: [{ ico: '🪢', nom: 'Ficelle de jute ou raphia', qte: '10 m' }, { ico: '📍', nom: 'Piquet + ficelle de 60 cm (compas)', qte: 1 }],
    outils: ['📏 Mètre', '🪓 Sécateur', '⛏ Bêche', '🧤 Gants'],
    etapes: [
      { titre: 'Tracer le cercle', texte: 'Plantez un piquet au centre. Avec une ficelle de 60 cm, tracez un cercle de 1,20 m de diamètre. Marquez 6 points à égale distance (tous les 60 cm environ), en laissant un passage pour entrer.', verif: 'Le cercle est lisible et plat.' },
      { titre: 'Planter les perches', texte: 'Enfoncez chaque perche de 25 cm dans le sol sur un repère, en l’inclinant vers le centre. Les 6 sommets doivent se croiser à environ 2,2 m de haut.', pieces: ['A × 6'], pers: 'Une seconde personne tient les perches pendant que vous les rapprochez.' },
      { titre: 'Lier au sommet', texte: 'Liez les perches en haut, 20 cm sous le croisement, par 6 à 8 tours de ficelle serrés, puis un double nœud.', pieces: ['B'], attention: 'Une ligature qui glisse fait pencher tout le tipi : serrez fort.' },
      { titre: 'Entretoiser', texte: 'Enroulez de la ficelle autour des perches à 75 cm et à 150 cm du sol, en passant derrière chaque perche pour former des anneaux : les plantes grimpantes s’y accrochent.', pieces: ['ficelle'] },
      { titre: 'Semer au pied', texte: 'Semez 2 à 3 graines de haricot à rames au pied de chaque perche, à 3 cm de profondeur (après les gelées). Arrosez et paillez.' }],
    scene: tip, fin: 'Récolte en 8 à 10 semaines. Salades d’été à l’ombre au centre.'
  };
})();
