/* Notices de montage (suite) : nichoirs et abris pour la faune, puis structures du jardin. Dimensions en cm. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const LN = (a, b, s, more) => Object.assign({ t: 'line', a, b, s }, more);
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const find = id => FAB.find(f => f.id === id);
  /* cadre en « moulinet » : 4 planches identiques de longueur L, épaisseur t, hauteur h */
  const frame = (x0, y0, z0, L, t, h, m, s) => [B(x0, y0, z0, L, t, h, m, s), B(x0, y0 + t, z0, t, L, h, m, s), B(x0 + L, y0, z0, t, L, h, m, s), B(x0 + t, y0 + L, z0, L, t, h, m, s)];
  const ring = (cx, cy, r, z, s, more) => Object.assign({ t: 'ringl', cx, cy, r, z, s }, more);
  const ground = (r, s) => GR(-r, -r, r, r);

  /* ============ NICHOIR SEMI-OUVERT ============ */
  const so = [GR(-20, -25, 40, 30)];
  so.push(B(1.8, 0, 0, 12, 12, 1.8, 'wood', 0), TG([8, 6, 5], 'A', 0));
  so.push(B(0, -1.8, 0, 15.6, 1.8, 25, 'wood', 1), TG([8, -1, 29], 'B', 1));
  so.push({ t: 'prism', x: 0, w: 1.8, pts: [[0, 0], [12, 0], [12, 18], [0, 25]], m: 'wood', s: 2 }, { t: 'prism', x: 13.8, w: 1.8, pts: [[0, 0], [12, 0], [12, 18], [0, 25]], m: 'wood', s: 2 }, TG([15.6, 6, 26], 'C', 2));
  so.push(B(0, 12, 0, 15.6, 1.8, 8, 'wood', 3), TG([8, 13.8, 11], 'D', 3), DM([-3, 13.8, 8], [-3, 13.8, 18], 'ouverture 10 cm', 3));
  so.push({ t: 'poly', p: [[-2.2, -2, 27], [17.8, -2, 27], [17.8, 17, 16.5], [-2.2, 17, 16.5]], m: 'dark', s: 4, o: 5000 }, { t: 'poly', p: [[-2.2, 17, 16.5], [17.8, 17, 16.5], [17.8, 17, 14.7], [-2.2, 17, 14.7]], m: 'dark', s: 4, o: 5001 }, TG([8, 6, 29], 'E', 4));
  so.push(AR([8, -30, 22], [8, -5, 22], 5));
  NOTICES['nichoir-semi-ouvert'] = {
    duree: '1 à 2 heures', personnes: '1 personne', niveau: 'Facile',
    avant: 'Pour rouge-gorge, troglodyte et bergeronnette : ils préfèrent une large ouverture à un trou. Le nichoir se cache dans le lierre, une haie ou un tas de branches, à 1–2 m du sol, à l’abri du soleil direct.',
    pieces: [{ k: 'A', nom: 'Fond 12 × 12 cm', qte: 1, box: [12, 12, 1.8] }, { k: 'B', nom: 'Dos 15,6 × 25 cm', qte: 1, box: [15.6, 1.8, 25] }, { k: 'C', nom: 'Côté 12 cm : 25 cm derrière, 18 cm devant', qte: 2, box: [1.8, 12, 25] }, { k: 'D', nom: 'Façade basse 15,6 × 8 cm', qte: 1, box: [15.6, 1.8, 8] }, { k: 'E', nom: 'Toit 20 × 19 cm (débord de 5 cm à l’avant)', qte: 1, box: [20, 19, 1.8], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox 4 × 35 mm', qte: 14 }, { ico: '🌿', nom: 'Lierre ou branches pour camoufler', qte: 1 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '📏 Mètre', '📐 Équerre', '🧤 Gants'],
    etapes: [
      { titre: 'Préparer le fond', texte: 'Percez 4 trous de 5 mm dans le fond A pour évacuer l’eau, ponctez les arêtes.', pieces: ['A × 1'] },
      { titre: 'Fixer le dos', texte: 'Vissez le dos B sur l’arrière du fond (2 vis).', pieces: ['B × 1', 'vis × 2'] },
      { titre: 'Monter les côtés', texte: 'Les deux côtés C se vissent de chaque côté du fond et du dos, le bord le plus haut à l’arrière : le toit s’inclinera vers l’avant.', pieces: ['C × 2', 'vis × 6'], verif: 'Les deux côtés sont identiques et de niveau.' },
      { titre: 'Poser la façade basse', texte: 'Vissez la façade D à l’avant, en bas : 8 cm de haut, pour retenir le nid et laisser 10 cm d’ouverture.', pieces: ['D × 1', 'vis × 4'] },
      { titre: 'Poser le toit', texte: 'Le toit E déborde de 5 cm à l’avant pour protéger de la pluie. Une vis à l’arrière, un crochet à l’avant pour l’ouvrir et nettoyer.', pieces: ['E × 1', 'vis × 2'] },
      { titre: 'Installer', texte: 'Fixez-le à 1 à 2 m du sol, ouverture à l’est ou au sud-est, camouflé dans le lierre, hors de portée des chats.', attention: 'Pas de perchoir ni de peinture.' }],
    scene: so, fin: 'À nettoyer en septembre-octobre.'
  };

  /* ============ NID D'HIRONDELLE ============ */
  const hi = [GR(-30, -30, 90, 60)];
  hi.push(B(0, -6, 0, 80, 6, 130, 'stone', 0), DM([85, 0, 0], [85, 0, 100], '≥ 3 m du sol', 0));
  hi.push(B(8, 0, 20, 3, 18, 3, 'dark', 1), B(69, 0, 20, 3, 18, 3, 'dark', 1), TG([9.5, 0, 28], 'C', 1), AR([40, 40, 14], [40, 10, 22], 1));
  hi.push(B(15, 0, 23, 50, 20, 2, 'wood', 2), TG([40, 18, 30], 'B', 2), DM([15, 24, 23], [65, 24, 23], '50 cm', 2));
  hi.push(B(33, 0, 70, 14, 7, 7, 'brick', 3), ring(40, 7, 6, 77, 3, { c: '#6d4c41', w: 2 }), TG([40, 5, 88], 'A', 3), DM([-4, 0, 25], [-4, 0, 70], '≈ 50 cm', 3));
  hi.push(AR([40, -30, 74], [40, -8, 74], 4));
  NOTICES['nichoir-hirondelle'] = {
    duree: '1 heure', personnes: '2 personnes (échelle)', niveau: 'Facile',
    avant: 'Les hirondelles reviennent chaque année au même nid. Choisissez un mur extérieur abrité sous un avant-toit, avec un vol d’approche dégagé, à 3 m de hauteur minimum et loin de la portée des chats.',
    pieces: [{ k: 'A', nom: 'Nid en coupelle Ø 14 cm, hauteur 7 cm (bois-ciment ou terre cuite)', qte: 1, box: [14, 14, 7], m: 'brick' }, { k: 'B', nom: 'Planchette anti-salissures 50 × 20 cm (ép. 2 cm)', qte: 1, box: [50, 20, 2] }, { k: 'C', nom: 'Équerre en bois ou métal', qte: 2, box: [3, 18, 3], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis + chevilles pour mur', qte: 8 }, { ico: '🧱', nom: 'Boue + paille (nid fait maison)', qte: 'option' }],
    outils: ['🪜 Échelle stable', '🔧 Perceuse', '📏 Mètre', '🧰 Niveau', '🧤 Gants'],
    etapes: [
      { titre: 'Choisir l’emplacement', texte: 'Un mur nord ou est, sous l’avant-toit, à 3 m de haut minimum, sans obstacle devant sur 3 m. Ne dérangez jamais un nid occupé.', attention: 'Faites-vous assister pour tenir l’échelle.' },
      { titre: 'Poser les équerres', texte: 'Repérez la hauteur de la planchette (50 cm sous le futur nid), percez, chevillez et vissez les deux équerres C à 40 cm l’une de l’autre.', pieces: ['C × 2', 'vis × 4'], verif: 'Elles sont à la même hauteur (niveau).' },
      { titre: 'Poser la planchette', texte: 'Vissez la planchette B sur les équerres : elle reçoit les fientes et protège la façade et la porte placées dessous.', pieces: ['B × 1', 'vis × 4'] },
      { titre: 'Fixer le nid', texte: 'Vissez ou chevillez la coupelle A à 50 cm au-dessus de la planchette, entrée ovale ouverte vers le haut et vers l’extérieur. Plusieurs nids rapprochés attirent la colonie.', pieces: ['A × 1', 'vis × 4'] },
      { titre: 'Attendre', texte: 'Installez-le avant mars, et un peu de boue humide à proximité aide la construction : creusez une flaque dans le jardin.' }],
    scene: hi, fin: 'Retour des hirondelles en avril.'
  };

  /* ============ GÎTE À CHAUVES-SOURIS ============ */
  const ch = [GR(-30, -20, 60, 40)];
  ch.push(B(0, 0, 0, 25, 2, 60, 'wood', 0), TG([12, 0, 64], 'A', 0));
  for (let i = 1; i < 9; i++) ch.push(LN([0.3, 2.1, i * 6.5], [24.7, 2.1, i * 6.5], 0, { c: '#7a5a2a', w: 1, o: 9000 + i }));
  ch.push(B(0, 2, 0, 2, 2.5, 58, 'dark', 1), B(23, 2, 0, 2, 2.5, 58, 'dark', 1), TG([1, 4, 62], 'B', 1), DM([27, 2, 0], [27, 4.5, 0], '2,5 cm', 1));
  ch.push(B(0, 4.5, 2, 25, 2, 58, 'wood', 2), TG([12, 6.5, 62], 'C', 2), DM([30, 4.5, 0], [30, 4.5, 2], 'fente 2 cm', 2));
  ch.push({ t: 'poly', p: [[-5, -2, 64], [30, -2, 64], [30, 12, 60], [-5, 12, 60]], m: 'dark', s: 3, o: 5000 }, B(-5, 12, 59, 35, 1, 1, 'dark', 3), TG([12, 5, 66], 'D', 3));
  ch.push(AR([12, 30, 100], [12, 8, 62], 4), DM([40, 0, 0], [40, 0, 60], '60 cm', 0));
  NOTICES['gite-chauves-souris'] = {
    duree: '2 à 3 heures', personnes: '1 personne', niveau: 'Moyen',
    avant: 'Une pipistrelle mange jusqu’à 3 000 moustiques par nuit. Les chauves-souris se glissent entre deux planches rugueuses : il faut donc des rainures sur le dos et une fente d’entrée par le bas. Bois brut uniquement, ni peinture ni produit de traitement.',
    pieces: [{ k: 'A', nom: 'Dos 25 × 60 cm, rainuré (ép. 2 cm)', qte: 1, box: [25, 2, 60] }, { k: 'B', nom: 'Tasseau d’espacement 2 × 2,5 × 58 cm', qte: 2, box: [2, 2.5, 58], m: 'dark' }, { k: 'C', nom: 'Façade 25 × 58 cm (ép. 2 cm)', qte: 1, box: [25, 2, 58] }, { k: 'D', nom: 'Toit 35 × 15 cm débordant de 5 cm', qte: 1, box: [35, 15, 2], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox 4 × 40 mm', qte: 12 }, { ico: '🪝', nom: 'Équerres de fixation', qte: 2 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '🪓 Gouge ou scie à 2 traits', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Rainurer le dos', texte: 'Sur la face avant du dos A, tracez une rainure horizontale tous les 6,5 cm et entaillez-les de 3 mm : les chauves-souris s’y agrippent.', pieces: ['A × 1'], attention: 'Pas de rabotage : la surface doit rester rugueuse.' },
      { titre: 'Fixer les tasseaux', texte: 'Vissez les tasseaux B sur les bords latéraux du dos : ils créent une cavité de 2,5 cm de profondeur.', pieces: ['B × 2', 'vis × 4'] },
      { titre: 'Poser la façade', texte: 'Vissez la façade C sur les tasseaux, en laissant une fente de 2 cm en bas : c’est l’entrée.', pieces: ['C × 1', 'vis × 4'], verif: 'La fente d’entrée fait environ 2 cm sur toute la largeur.' },
      { titre: 'Poser le toit', texte: 'Posez le toit D avec un débord de 5 cm, en le fixant par l’arrière. Il protège de la pluie et garde la chaleur.', pieces: ['D × 1', 'vis × 2'] },
      { titre: 'Installer', texte: 'Fixez-le à 3 à 6 m du sol sur un mur ou un tronc, orienté sud ou sud-est, avec un vol d’accès dégagé et sans éclairage de nuit.', pers: 'Deux personnes : une tient l’échelle.' }],
    scene: ch, fin: 'Soyez patient : l’occupation peut prendre 1 à 2 ans. Ne l’ouvrez jamais.'
  };

  /* ============ ABRI À HÉRISSON ============ */
  const he = [GR(-20, -20, 90, 90)];
  he.push(B(0, 0, 5, 40, 30, 1.8, 'wood', 0), B(0, 0, 0, 4, 4, 5, 'dark', 0), B(36, 0, 0, 4, 4, 5, 'dark', 0), B(0, 26, 0, 4, 4, 5, 'dark', 0), B(36, 26, 0, 4, 4, 5, 'dark', 0), TG([20, 15, 10], 'A', 0), DM([44, 0, 0], [44, 0, 5], '5 cm', 0));
  he.push(B(0, 0, 6.8, 40, 1.8, 25, 'wood', 1), B(0, 1.8, 6.8, 1.8, 26.4, 25, 'wood', 1), TG([20, 0, 34], 'B', 1));
  he.push(B(38.2, 0, 6.8, 1.8, 28.2, 25, 'wood', 2), B(1.8, 28.2, 6.8, 38.2, 1.8, 25, 'wood', 2), TG([38.2, 14, 34], 'C', 2));
  he.push(B(5, 30, 6.8, 13, 15, 13, 'dark', 3, { op: 0.9 }), B(5, 45, 6.8, 20, 13, 13, 'dark', 3, { op: 0.9 }), TG([11, 38, 22], 'D', 3), AR([11, 70, 14], [11, 60, 14], 3));
  he.push({ t: 'poly', p: [[-3, -3, 34], [43, -3, 34], [43, 33, 34], [-3, 33, 34]], m: 'carton', s: 4, o: 5000 }, TG([20, 15, 38], 'E', 4));
  he.push(B(-3, -3, 34, 46, 36, 1, 'dark', 4, { o: 5001 }), B(-10, -10, 33, 14, 14, 10, 'branch', 5, { o: 5100 }), B(34, 40, 6, 18, 22, 10, 'green', 5, { o: 5101 }));
  NOTICES['abri-herisson'] = {
    duree: '2 à 3 heures', personnes: '1 personne', niveau: 'Facile',
    avant: 'Le hérisson dort 5 mois par an et cherche un abri sec, calme et abrité des courants d’air. Son tunnel coudé empêche renards et chats d’y entrer. Choisissez un coin tranquille du jardin, au pied d’une haie.',
    pieces: [{ k: 'A', nom: 'Fond surélevé 40 × 30 cm', qte: 1, box: [40, 30, 1.8] }, { k: 'B', nom: 'Face avant et arrière 40 × 25 cm', qte: 2, box: [40, 1.8, 25] }, { k: 'C', nom: 'Côtés 26,4 × 25 cm', qte: 2, box: [1.8, 26.4, 25] }, { k: 'D', nom: 'Tunnel coudé 13 × 13 cm, 30 cm au total', qte: 2, box: [13, 15, 13], m: 'dark', dim: '2 tronçons de 15 cm' }, { k: 'E', nom: 'Toit amovible débordant + bâche', qte: 1, box: [46, 36, 1], m: 'carton' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis 4 × 40 mm', qte: 20 }, { ico: '🍂', nom: 'Feuilles mortes et paille sèches', qte: '10 L' }, { ico: '🌿', nom: 'Branches pour camoufler', qte: 'plusieurs' }],
    outils: ['🪚 Scie', '🔧 Visseuse', '📏 Mètre', '📐 Équerre', '🧤 Gants'],
    etapes: [
      { titre: 'Poser le fond surélevé', texte: 'Fixez le fond A sur 4 cales de 5 cm : le sol reste sec. Percez 4 trous de drainage.', pieces: ['A × 1', 'cales × 4'], verif: 'Fond 40 × 30 cm de niveau.' },
      { titre: 'Monter l’avant et l’arrière', texte: 'Vissez les faces B, chacune sur le chant du fond.', pieces: ['B × 2', 'vis × 4'] },
      { titre: 'Fermer les côtés', texte: 'Montez les côtés C entre les faces B : la caisse est maintenant fermée sur 4 côtés.', pieces: ['C × 2', 'vis × 8'] },
      { titre: 'Ajouter le tunnel', texte: 'Percez une ouverture de 13 × 13 cm dans la face avant, côté gauche. Fixez le premier tronçon droit, puis le second à angle droit : le coude empêche le vent et les prédateurs de pénétrer.', pieces: ['D × 2'], attention: 'Surface intérieure lisse, sans clou ni vis qui dépasse.' },
      { titre: 'Poser le toit', texte: 'Posez le toit amovible E recouvert d’une bâche ou de carton goudronné : il se soulève pour contrôler l’abri en fin d’hiver. Garnissez la caisse de feuilles et de paille sèches.', pieces: ['E × 1'] },
      { titre: 'Camoufler et installer', texte: 'Couvrez de branches, de feuilles et de bûches. Placez l’entrée à l’abri du vent dominant, au nord ou à l’est.', attention: 'Ne le déplacez pas pendant l’hiver. Laissez de l’eau (pas de lait) à proximité.' }],
    scene: he, fin: 'Ne regardez pas à l’intérieur avant mars.'
  };

  /* ============ GÎTE À COCCINELLES ============ */
  const co = [GR(-20, -20, 50, 40)];
  co.push(B(0, 0, 0, 15, 1.5, 25, 'wood', 0), B(1.5, 1.5, 0, 12, 12, 1.5, 'wood', 0), TG([8, 1, 29], 'A', 0));
  co.push(B(0, 1.5, 0, 1.5, 12, 25, 'wood', 1), B(13.5, 1.5, 0, 1.5, 12, 25, 'wood', 1), TG([14, 8, 29], 'B', 1));
  for (let i = 0; i < 5; i++) co.push(B(3 + i * 1.8, 2, 2, 0.5, 11, 21, 'carton', 2, { o: 400 + i }));
  co.push(TG([8, 7, 25], 'C', 2));
  co.push(B(0, 13.5, 0, 15, 1.5, 25, 'wood', 3), TG([8, 15, 29], 'D', 3));
  [8, 14, 20].forEach((z, i) => co.push(B(3, 15.1, z, 9, 0.1, 0.5, 'black', 3, { o: 800 + i })));
  co.push({ t: 'poly', p: [[-1.5, -1.5, 27], [16.5, -1.5, 27], [16.5, 16.5, 25.5], [-1.5, 16.5, 25.5]], m: 'dark', s: 4, o: 5000 }, TG([8, 8, 31], 'E', 4), AR([8, 35, 20], [8, 17, 20], 5));
  NOTICES['gite-coccinelles'] = {
    duree: '1 heure', personnes: '1 personne', niveau: 'Facile',
    avant: 'Une coccinelle et ses larves mangent des centaines de pucerons. Ce gîte leur offre un abri sec pour hiverner : des fentes étroites, un intérieur cloisonné et un toit.',
    pieces: [{ k: 'A', nom: 'Dos 15 × 25 cm (ép. 15 mm) + fond 12 × 12 cm', qte: 2, box: [15, 1.5, 25], dim: 'dos 15 × 25 ; fond 12 × 12' }, { k: 'B', nom: 'Côté 12 × 25 cm', qte: 2, box: [1.5, 12, 25] }, { k: 'C', nom: 'Planchette intérieure 11 × 21 cm (ép. 5 mm) ou carton ondulé', qte: 5, box: [0.5, 11, 21], m: 'carton' }, { k: 'D', nom: 'Façade 15 × 25 cm avec 3 fentes de 5 mm', qte: 1, box: [15, 1.5, 25] }, { k: 'E', nom: 'Toit 18 × 18 cm', qte: 1, box: [18, 18, 1.5], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis 3,5 × 30 mm', qte: 12 }, { ico: '🌾', nom: 'Paille, pommes de pin', qte: '1 poignée' }, { ico: '🪢', nom: 'Ficelle ou vis de fixation', qte: 1 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '📏 Mètre', '🔩 Perceuse', '🧤 Gants'],
    etapes: [
      { titre: 'Assembler dos et fond', texte: 'Vissez le fond sur le bas du dos : 2 vis.', pieces: ['A × 2', 'vis × 2'] },
      { titre: 'Fixer les côtés', texte: 'Les côtés B se vissent de part et d’autre : 2 vis chacun.', pieces: ['B × 2', 'vis × 4'] },
      { titre: 'Garnir l’intérieur', texte: 'Glissez 5 planchettes verticales (ou du carton ondulé) espacées de 5 mm, avec un peu de paille et de pommes de pin : les coccinelles s’y serrent à plusieurs.', pieces: ['C × 5'] },
      { titre: 'Poser la façade fendue', texte: 'Vissez la façade D après avoir percé ou scié 3 fentes horizontales de 5 mm de haut et 9 cm de large.', pieces: ['D × 1', 'vis × 4'], verif: 'Les fentes mesurent 5 mm : assez fines pour les prédateurs.' },
      { titre: 'Poser le toit', texte: 'Fixez le toit E avec un léger débord. Une vis suffit à l’arrière.', pieces: ['E × 1'] },
      { titre: 'Installer', texte: 'Accrochez-le à 1 à 1,5 m du sol, près des rosiers ou des fèves, orienté sud ou sud-est, avant septembre.' }],
    scene: co, fin: 'Les coccinelles s’installent à l’automne et repartent au printemps.'
  };

  /* ============ ABRI À CRAPAUD ============ */
  const cr = [ground(70, 0), { t: 'ringl', cx: 0, cy: 0, r: 20, z: 0, s: 0, dash: 1, c: '#c62828', w: 1.5 }];
  const potVert = (z0, z1, r, s, c) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; cr.push({ t: 'line', a: [r * Math.cos(a), r * Math.sin(a), z0], b: [r * Math.cos(a), r * Math.sin(a), z1], s, c, w: 1.2 }); } };
  cr.push(B(-18, -18, -2, 36, 36, 2, 'soil', 1, { o: -10 }), AR([40, 40, 30], [22, 22, 2], 1));
  potVert(0, 14, 14, 2, '#d17a3f'); cr.push(ring(0, 0, 14, 0, 2, { c: '#d17a3f', w: 2 }), ring(0, 0, 14, 14, 2, { c: '#d17a3f', w: 3, fill: '#e08a4a' }), TG([0, 0, 22], 'A', 2));
  cr.push({ t: 'poly', p: [[10, 10, 0], [14, 5, 0], [14, 5, 9], [10, 10, 9]], m: 'black', s: 3, o: 9000 }, TG([12, 12, 14], '10 × 10', 3));
  [[-24, 0], [0, 24], [24, 0], [0, -24], [17, 17], [-17, -17]].forEach(([x, y], i) => cr.push(B(x - 6, y - 5, 0, 12, 10, 4, 'stone', 4, { o: 100 + i })));
  cr.push(B(-9, -9, 14.2, 18, 18, 2, 'stone', 5, { o: 7000 }), B(-30, -26, 0, 14, 12, 10, 'branch', 5, { o: 7001 }), TG([0, 0, 22], 'C', 5));
  NOTICES['abri-crapaud'] = {
    duree: '30 minutes', personnes: '1 personne', niveau: 'Très facile',
    avant: 'Le crapaud avale limaces, escargots et cloportes. Il lui faut un abri frais, humide et sombre, à 2 à 10 m d’une mare ou d’un coin humide, jamais en plein soleil.',
    pieces: [{ k: 'A', nom: 'Pot en terre cuite Ø 25–30 cm', qte: 1, box: [26, 26, 28], m: 'brick' }, { k: 'B', nom: 'Pierres plates', qte: 6, box: [12, 10, 4], m: 'stone' }, { k: 'C', nom: 'Grande pierre ou tuile pour le couvercle', qte: 1, box: [20, 20, 2], m: 'stone' }],
    quincaillerie: [{ ico: '🍂', nom: 'Feuilles mortes humides', qte: '1 seau' }, { ico: '🌿', nom: 'Branches, bûches', qte: 'quelques-unes' }],
    outils: ['⛏ Pelle', '🔨 Marteau + burin (entrée)', '🧤 Gants', '🥽 Lunettes'],
    etapes: [
      { titre: 'Repérer le coin', texte: 'Choisissez un endroit ombragé, frais, abrité de la tonte et du passage, pas trop loin d’un point d’eau.' },
      { titre: 'Creuser le trou', texte: 'Creusez un trou d’un diamètre de 30 cm et d’une profondeur de 15 cm : le pot sera à moitié enterré.', verif: 'Le fond est plat.' },
      { titre: 'Ébrécher et poser le pot', texte: 'Avec un burin, ébréchez le bord du pot en créant une entrée de 10 × 10 cm. Posez-le sur le côté ou à l’envers, entrée tournée vers l’ombre.', pieces: ['A × 1'], attention: 'Portez des lunettes : la terre cuite éclate.' },
      { titre: 'Caler avec des pierres', texte: 'Entourez le pot de pierres plates B, en laissant un chemin d’accès dégagé jusqu’à l’entrée.', pieces: ['B × 6'] },
      { titre: 'Couvrir et camoufler', texte: 'Posez une pierre plate C sur le dessus, puis amoncelez feuilles et branches. L’intérieur reste frais et humide.', pieces: ['C × 1'] }],
    scene: cr, fin: 'Ne le déplacez pas, et n’utilisez pas de granulés anti-limaces à proximité.'
  };

  /* ============ TUNNEL MARAÎCHER ============ */
  const tu = [GR(-60, -60, 660, 360)];
  const arc = y => 180 * Math.sin(Math.PI * y / 300);
  const hoop = (x, s) => { const o = []; for (let i = 0; i < 10; i++) o.push(LN([x, i * 30, arc(i * 30)], [x, (i + 1) * 30, arc((i + 1) * 30)], s, { c: '#546e7a', w: 2 })); return o; };
  tu.push(LN([0, 0, 0], [600, 0, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([0, 300, 0], [600, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([0, 0, 0], [0, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([600, 0, 0], [600, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), DM([0, 320, 0], [600, 320, 0], '6 m', 0), DM([620, 0, 0], [620, 300, 0], '3 m', 0));
  for (let k = 0; k < 7; k++) tu.push(...hoop(k * 100, 1));
  tu.push(TG([0, 150, 192], 'A', 1), AR([-60, 150, 100], [-8, 150, 100], 1));
  tu.push(LN([0, 150, 180], [600, 150, 180], 2, { c: '#6d4c41', w: 3 }), LN([0, 50, 100], [600, 50, 100], 2, { c: '#6d4c41', w: 3 }), LN([0, 250, 100], [600, 250, 100], 2, { c: '#6d4c41', w: 3 }), TG([300, 150, 190], 'B', 2));
  tu.push(B(-3, 120, 0, 3, 60, 130, 'wood', 3), B(600, 120, 0, 3, 60, 130, 'wood', 3), TG([600, 150, 138], 'D', 3));
  const pts = [[0, 0], [300, 0]]; for (let i = 10; i >= 0; i--) pts.push([i * 30, arc(i * 30) + 2]);
  tu.push({ t: 'prism', x: 0, w: 600, pts, m: 'glass', s: 4, op: 0.35, o: 6000 }, TG([300, 300, 20], 'C', 4), AR([300, 340, 100], [300, 310, 70], 4));
  tu.push(AR([0, 150, 200], [0, 150, 240], 5), { t: 'text', at: [300, 150, 215], text: 'Aération : portes + côtés relevables', s: 5, size: 10, a: 'middle', c: '#c62828', bold: 1 });
  NOTICES['tunnel-maraicher'] = {
    duree: '1 à 2 jours', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'Surface plane, plein soleil, grand axe nord-sud, loin des grands arbres. Choisissez un jour sans vent pour poser la bâche. Vérifiez l’urbanisme : déclaration préalable au-delà de 5 m².',
    pieces: [{ k: 'A', nom: 'Arceau acier galvanisé Ø 25–32 mm, 4 m', qte: 7, box: [4, 4, 400], m: 'metal' }, { k: 'B', nom: 'Lisse de 6 m (faîtage + côtés)', qte: 3, box: [600, 3, 3], m: 'dark', dim: '3 lisses de 6 m (plus 4 lisses latérales selon option)' }, { k: 'C', nom: 'Bâche polyéthylène stabilisée UV 5 × 7,5 m', qte: 1, box: [750, 500, 0.5], m: 'glass' }, { k: 'D', nom: 'Porte en bois 1,8 m, avec cadre', qte: 2, box: [3, 60, 180] }],
    quincaillerie: [{ ico: '🔩', nom: 'Colliers de fixation', qte: 28 }, { ico: '🪵', nom: 'Planches 2,5 × 20 cm pour tendre la bâche', qte: 4 }, { ico: '📍', nom: 'Piquets d’ancrage', qte: 8 }],
    outils: ['📏 Mètre 20 m', '🔨 Maillet', '🔧 Clé à cliquet', '✂️ Cutter', '🧤 Gants', '🪜 Escabeau'],
    etapes: [
      { titre: 'Tracer le rectangle', texte: 'Matérialisez 3 × 6 m avec des piquets et de la ficelle. Contrôlez que les diagonales sont égales.', verif: 'Les deux diagonales mesurent 6,71 m.' },
      { titre: 'Planter les arceaux', texte: 'Enfoncez les 7 arceaux A tous les mètres, sur 40 cm de profondeur, avec 3 m entre pieds de chaque arceau.', pieces: ['A × 7'], pers: 'Une personne enfonce, l’autre tient et contrôle la verticalité.' },
      { titre: 'Poser les lisses', texte: 'Fixez la lisse de faîtage au sommet des arceaux, puis les lisses latérales à environ 1 m du sol, avec des colliers.', pieces: ['B × 3', 'colliers × 21'] },
      { titre: 'Monter les portes', texte: 'À chaque extrémité, fixez un cadre en bois de 1,8 m de haut, sur lequel se montent les portes D.', pieces: ['D × 2'] },
      { titre: 'Tendre la bâche', texte: 'Déroulez la bâche C par temps calme. Tendez-la sur les arceaux, puis enterrez les bords latéraux sur 30 cm ou fixez-les avec des planches.', pieces: ['C × 1'], attention: 'Évitez de poser la bâche par grand vent : elle devient une voile.', pers: 'À deux minimum.' },
      { titre: 'Prévoir l’aération', texte: 'Les portes s’ouvrent dès que la température dépasse 25 °C. Prévoyez des côtés relevables et un pare-vent côté ouest.' }],
    scene: tu, fin: 'Surveillez un thermomètre mini-maxi : une serre froide chauffe vite dès février.'
  };

  /* ============ ESPALIER ============ */
  const es = [GR(-50, -60, 380, 80)];
  es.push(B(0, -12, 0, 330, 12, 210, 'stone', 0), TG([165, -12, 218], 'mur', 0));
  [10, 150, 290].forEach(x => es.push(B(x, 13, -20, 4, 4, 240, 'dark', 1), TG([x + 2, 13, 226], 'A', 1)));
  [40, 80, 120, 160].forEach((z, i) => es.push(LN([2, 15, z], [292, 15, z], 2, { c: '#455a64', w: 1.6 }), { t: 'text', at: [-14, 15, z], text: z + ' cm', s: 2, size: 8, a: 'end', keep: 1 }));
  es.push(B(0, 14, 0, 0, 0, 0, 'wood', 2), TG([150, 14, 175], 'B', 2));
  es.push(B(145, 10, 0, 10, 10, 8, 'soil', 3), LN([150, 15, 8], [150, 15, 150], 3, { c: '#795548', w: 4 }), TG([150, 15, 158], 'C', 3));
  [[40, 60], [80, 100], [120, 100], [160, 70]].forEach(([z, l], i) => es.push(LN([150, 15, z], [150 - l, 15, z], 4, { c: '#795548', w: 2.5 }), LN([150, 15, z], [150 + l, 15, z], 4, { c: '#795548', w: 2.5 }), B(150 - l - 4, 14, z, 5, 5, 5, 'green', 4, { o: 8000 + i }), B(150 + l, 14, z, 5, 5, 5, 'green', 4, { o: 8100 + i })));
  es.push(AR([150, 50, 180], [150, 20, 150], 5));
  NOTICES.espalier = {
    duree: '3 à 4 heures', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'L’espalier cultive un arbre fruitier à plat contre un mur (sud ou ouest) ou sur fils : il gagne de la chaleur et de la place, et les fruits sont à portée de main. Plantez en automne ou en fin d’hiver, hors gel.',
    pieces: [{ k: 'A', nom: 'Poteau bois traité ou acacia 2,2 m (ou vis à œil dans le mur)', qte: 3, box: [4, 4, 220], m: 'dark', dim: 'tous les 2,5 à 3 m' }, { k: 'B', nom: 'Fil de fer galvanisé 2,5–3 mm, ≈ 3 m', qte: 4, box: [300, 0.4, 0.4], m: 'metal' }, { k: 'C', nom: 'Arbre fruitier de 2 ans (palmette)', qte: 1, box: [10, 10, 150], m: 'green' }],
    quincaillerie: [{ ico: '⚙️', nom: 'Tendeurs de fil', qte: 8 }, { ico: '🧵', nom: 'Raphia ou liens souples', qte: '1 pelote' }, { ico: '🌱', nom: 'Compost et paillage', qte: 'une brouette' }],
    outils: ['🔨 Maillet', '🔧 Pince et clé', '📏 Mètre', '🧰 Niveau', '✂️ Sécateur', '⛏ Bêche'],
    etapes: [
      { titre: 'Choisir le mur', texte: 'Mur sud, sud-est ou ouest, sans gouttière qui déborde. Laissez 15 cm entre le fil et le mur pour la circulation de l’air.', verif: 'Au moins 6 h de soleil par jour.' },
      { titre: 'Planter les poteaux', texte: 'Enfoncez les poteaux A à 15 cm du mur, tous les 2,5 à 3 m, sur 60 cm de profondeur. Mesurez à l’équerre.', pieces: ['A × 3'], pers: 'Une personne enfonce, l’autre vérifie l’aplomb.' },
      { titre: 'Tendre les 4 fils', texte: 'Fixez les fils B à 40, 80, 120 et 160 cm du sol, avec des tendeurs à chaque extrémité. Tendez fermement pour éviter qu’ils ne s’affaissent.', pieces: ['B × 4', 'tendeurs × 8'] },
      { titre: 'Planter l’arbre', texte: 'Creusez un trou de 50 cm, mélangez un peu de compost à la terre. Plantez l’arbre C à 25–30 cm du mur, point de greffe 10 cm au-dessus du sol.', pieces: ['C × 1'], attention: 'Ne jamais enterrer le point de greffe.' },
      { titre: 'Palisser', texte: 'Attachez les branches latérales à l’horizontale sur chaque fil avec du raphia, en laissant 2 cm de jeu pour la croissance.', pieces: ['raphia'] },
      { titre: 'Pailler et arroser', texte: 'Arrosez abondamment, couvrez de paillis, puis taillez chaque été : pincez les pousses à 3 feuilles et gardez le tronc dégagé.' }],
    scene: es, fin: 'Formation de l’espalier : 3 à 4 ans.'
  };

  /* ============ BUTTE EN LASAGNE ============ */
  const bu = [GR(-50, -40, 190, 360)];
  const layers = [['carton', 0, 1, 0, 'Carton'], ['branch', 1, 14, 6, 'Branches'], ['straw', 15, 14, 12, 'Feuilles / tontes'], ['soil', 29, 16, 18, 'Compost'], ['green', 45, 16, 24, 'Terre et paillage']];
  bu.push(ring(0, 0, 1, 0, 0, {}), LN([0, 0, 0], [120, 0, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([0, 300, 0], [120, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([0, 0, 0], [0, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), LN([120, 0, 0], [120, 300, 0], 0, { c: '#c62828', w: 1.5, dash: 1 }), DM([0, -15, 0], [120, -15, 0], '1,2 m', 0), DM([135, 0, 0], [135, 300, 0], '3 m', 0));
  layers.forEach(([m, z, h, inset], i) => bu.push(B(inset, inset, z, 120 - 2 * inset, 300 - 2 * inset, h, m, i + 1, { o: i * 10 })));
  bu.push(TG([60, 150, 4], 'A', 1), TG([60, 150, 18], 'B', 2), TG([60, 150, 34], 'C', 3), TG([60, 150, 50], 'D', 4), TG([60, 150, 66], 'E', 5));
  NOTICES['butte-lasagne'] = {
    duree: '1/2 journée à 1 journée', personnes: '1 à 2 personnes', niveau: 'Facile',
    avant: 'La butte se monte à l’automne : les couches se décomposent, chauffent le sol et nourrissent les plantes dès la première année. Orientez-la nord-sud, en plein soleil. Elle perd la moitié de sa hauteur en un an.',
    pieces: [{ k: 'A', nom: 'Carton brut sans scotch ni encre colorée', qte: '≈ 4 m²', box: [120, 300, 1], m: 'carton', dim: '1,2 × 3 m' }, { k: 'B', nom: 'Branches et bois mort Ø 2–10 cm', qte: '15 cm', box: [100, 280, 14], m: 'branch' }, { k: 'C', nom: 'Feuilles mortes, tontes, paille', qte: '15 cm', box: [90, 260, 14], m: 'straw' }, { k: 'D', nom: 'Compost mûr ou fumier décomposé', qte: '15–20 cm', box: [80, 240, 16], m: 'soil' }, { k: 'E', nom: 'Terre végétale + compost (couche de semis)', qte: '10–15 cm', box: [70, 220, 16], m: 'green' }],
    quincaillerie: [{ ico: '🧺', nom: 'Fourche, brouette, arrosoir', qte: 1 }, { ico: '🌾', nom: 'Paille pour le paillage', qte: '1 botte' }],
    outils: ['⛏ Fourche', '🛒 Brouette', '🚿 Arrosoir', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Délimiter', texte: 'Tracez un rectangle de 1,20 × 3 m. Tondez ras sans retirer le gazon : il sera étouffé par le carton.', verif: 'Diagonales égales, bords nets.' },
      { titre: 'Poser le carton', texte: 'Couvrez tout le rectangle de carton brut, en chevauchant de 10 cm, puis mouillez abondamment.', pieces: ['A'] },
      { titre: 'Couche de branches', texte: 'Étalez 15 cm de branches et de bois mort : elles aèrent le cœur de la butte et retiennent l’eau.', pieces: ['B'] },
      { titre: 'Feuilles et tontes', texte: 'Ajoutez 15 cm de feuilles, de tontes séchées et de paille, en tassant légèrement. Arrosez.', pieces: ['C'] },
      { titre: 'Compost', texte: 'Étalez 15 à 20 cm de compost mûr ou de fumier décomposé : c’est la couche nourricière.', pieces: ['D'] },
      { titre: 'Terre et paillage', texte: 'Terminez par 10 à 15 cm de terre mêlée de compost, puis une couche de paille. Plantez ou semez : courges, courgettes, tomates.', pieces: ['E'], verif: 'Hauteur finale 60 à 80 cm.' }],
    scene: bu, fin: 'Complétez en compost chaque année : la butte se tasse.'
  };

  /* ============ PYRAMIDE À FRAISIERS ============ */
  const py = [GR(-30, -30, 160, 160)];
  const ts = (x0, y0, L, z0, s, tag) => [B(x0 + 1, y0 + 1, z0, 4, 4, 25, 'dark', s), B(x0 + L - 3, y0 + 1, z0, 4, 4, 25, 'dark', s), B(x0 + 1, y0 + L - 3, z0, 4, 4, 25, 'dark', s), B(x0 + L - 3, y0 + L - 3, z0, 4, 4, 25, 'dark', s)];
  py.push(...ts(1, 1, 120, 0, 0), ...frame(0, 0, 0, 120, 2.7, 25, 'wood', 0), TG([60, 0, 30], 'A', 0));
  py.push(B(3, 3, 0.1, 114, 114, 15, 'soil', 1, { o: 20 }));
  py.push(...ts(21, 21, 80, 25, 2), ...frame(20, 20, 25, 80, 2.7, 25, 'wood', 2), TG([60, 20, 55], 'B', 2));
  py.push(B(23, 23, 25.1, 74, 74, 15, 'soil', 3, { o: 700 }));
  py.push(...ts(41, 41, 40, 50, 4), ...frame(40, 40, 50, 40, 2.7, 25, 'wood', 4), TG([60, 40, 80], 'C', 4));
  py.push(B(43, 43, 50.1, 34, 34, 20, 'soil', 4, { o: 1400 }));
  [[10, 10], [60, 6], [110, 12], [10, 100], [110, 108], [30, 38], [88, 36], [28, 84], [92, 86], [52, 52], [66, 64]].forEach(([x, y], i) => py.push(B(x, y, i < 5 ? 40 : (i < 9 ? 65 : 70), 6, 6, 7, 'green', 5, { o: 9000 + i })));
  py.push(DM([140, 0, 0], [140, 0, 75], '75 cm', 5));
  NOTICES['pyramide-fraisiers'] = {
    duree: '3 à 4 heures', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'Trois cadres de 120, 80 et 40 cm s’empilent en pyramide : 3 gradins de plantation, soleil sur toutes les faces, récolte à hauteur de main. Bois non traité (mélèze, douglas, châtaignier). Environ 560 L de terreau mélangé à du compost.',
    pieces: [{ k: 'A', nom: 'Planche 120 × 25 cm, ép. 2,7 cm', qte: 4, box: [120, 2.7, 25] }, { k: 'B', nom: 'Planche 80 × 25 cm, ép. 2,7 cm', qte: 4, box: [80, 2.7, 25] }, { k: 'C', nom: 'Planche 40 × 25 cm, ép. 2,7 cm', qte: 4, box: [40, 2.7, 25] }, { k: 'D', nom: 'Tasseau d’angle 4 × 4 × 25 cm', qte: 12, box: [4, 4, 25], m: 'dark' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox 4 × 50 mm', qte: 48 }, { ico: '📦', nom: 'Carton brun + branchages', qte: 1 }, { ico: '🪴', nom: 'Terreau + compost', qte: '≈ 560 L' }, { ico: '🍓', nom: 'Fraisiers', qte: '16 à 20' }],
    outils: ['🔧 Visseuse', '🪚 Scie', '📏 Mètre', '📐 Équerre', '🧰 Niveau', '🛒 Brouette'],
    etapes: [
      { titre: 'Monter le grand cadre', texte: 'Assemblez les 4 planches A en moulinet, avec un tasseau D dans chaque angle intérieur (2 vis par planche et par tasseau). Contrôlez le niveau et l’équerrage.', pieces: ['A × 4', 'D × 4', 'vis × 16'], verif: 'Diagonales égales.' },
      { titre: 'Remplir le cadre 1', texte: 'Posez du carton au fond, puis des branchages et enfin du terreau mélangé au compost jusqu’à 5 cm sous le bord.', pieces: ['carton', 'branchages', 'terreau'] },
      { titre: 'Monter le cadre moyen', texte: 'Centrez le cadre B (80 cm) sur le premier : il laisse un gradin de 20 cm sur le pourtour. Même assemblage que le premier cadre.', pieces: ['B × 4', 'D × 4', 'vis × 16'], pers: 'Une seconde personne aide à centrer.' },
      { titre: 'Remplir le cadre 2', texte: 'Remplissez de terreau mélangé au compost jusqu’au bord, en tassant légèrement.', pieces: ['terreau'] },
      { titre: 'Monter le cadre du sommet', texte: 'Posez le petit cadre C (40 cm) au centre et remplissez-le : le gradin supérieur sera le plus sec.', pieces: ['C × 4', 'D × 4', 'vis × 16'] },
      { titre: 'Planter les fraisiers', texte: 'Plantez 16 à 20 fraisiers sur les gradins, collets au niveau du sol, à 25 cm les uns des autres. Paillez à la paille et arrosez.', pieces: ['fraisiers'] }],
    scene: py, fin: 'Renouvelez les fraisiers tous les 3 ans.'
  };

  /* ============ TOTEM À FRAISIERS ============ */
  const to = [GR(-60, -60, 60, 60)];
  const cyl = (r, z0, z1, s, n, c, w) => { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; to.push(LN([r * Math.cos(a), r * Math.sin(a), z0], [r * Math.cos(a), r * Math.sin(a), z1], s, { c, w })); } };
  cyl(20, 0, 120, 0, 16, '#78909c', 1);
  [0, 20, 40, 60, 80, 100, 120].forEach(z => to.push(ring(0, 0, 20, z, 0, { c: '#546e7a', w: 1.4 })));
  to.push(TG([20, 0, 128], 'A', 0), DM([-20, 0, -4], [20, 0, -4], 'Ø 40 cm', 0), DM([30, 0, 0], [30, 0, 120], '1,2 m', 0));
  cyl(21, 0, 120, 1, 36, '#d7c49e', 2.2); to.push(ring(0, 0, 21, 120, 1, { c: '#b9a272', w: 2 }), TG([22, 0, 100], 'B', 1));
  to.push(B(-4, -4, 0, 8, 8, 120, 'metal', 2, { op: 0.8 }), B(-18, -18, 0, 36, 36, 6, 'stone', 2, { o: -5 }), TG([0, 0, 126], 'C', 2), TG([14, 14, 3], 'D', 2));
  to.push(B(-18, -18, 6, 36, 36, 30, 'soil', 3, { o: -4 }), B(-18, -18, 36, 36, 36, 40, 'soil', 3, { o: -3 }), B(-18, -18, 76, 36, 36, 40, 'soil', 3, { o: -2 }), AR([40, 40, 130], [10, 10, 118], 3));
  [[20, 0, 25], [-20, 0, 45], [0, 20, 65], [0, -20, 85], [14, 14, 105], [-14, -14, 15]].forEach(([x, y, z], i) => to.push(B(x - 4, y - 4, z, 8, 8, 8, 'green', 4, { o: 6000 + i })));
  to.push(B(-8, -8, 122, 16, 16, 8, 'green', 5, { o: 7000 }), AR([40, 0, 150], [10, 0, 130], 5));
  NOTICES['totem-fraisiers'] = {
    duree: '2 à 3 heures', personnes: '1 à 2 personnes', niveau: 'Moyen',
    avant: 'Une tour de culture verticale : 24 fraisiers sur 40 cm de diamètre seulement. Le tube central permet d’arroser tout le volume. Placez-la en plein soleil, sur un sol plat.',
    pieces: [{ k: 'A', nom: 'Grillage rigide galvanisé 130 × 125 cm, maille 5 × 5 cm', qte: 1, box: [130, 0.4, 125], m: 'metal' }, { k: 'B', nom: 'Toile de jute, géotextile ou paille serrée (≈ 1 m²)', qte: 1, box: [100, 0.5, 100], m: 'carton' }, { k: 'C', nom: 'Tube PVC Ø 8 cm, 1,2 m, percé de trous de 6 mm', qte: 1, box: [8, 8, 120], m: 'metal' }, { k: 'D', nom: 'Gravier ou billes d’argile (20 L)', qte: 1, box: [30, 30, 6], m: 'stone' }],
    quincaillerie: [{ ico: '🧵', nom: 'Fil de fer ou colliers', qte: '4 m' }, { ico: '🪴', nom: 'Terreau + compost', qte: '80 à 100 L' }, { ico: '🍓', nom: 'Fraisiers', qte: 24 }],
    outils: ['✂️ Pince coupante', '📏 Mètre', '🧤 Gants épais', '🥄 Pelle', '🚿 Arrosoir'],
    etapes: [
      { titre: 'Rouler le grillage', texte: 'Roulez la bande de grillage A en cylindre de 40 cm de diamètre et fermez-le avec du fil de fer tous les 20 cm.', pieces: ['A × 1'], attention: 'Gants épais : les bords du grillage piquent.', verif: 'Cylindre régulier de 1,2 m de haut.' },
      { titre: 'Doubler de toile', texte: 'Doublez l’intérieur de jute ou de géotextile B, pour retenir la terre tout en laissant passer l’eau.', pieces: ['B × 1'] },
      { titre: 'Placer le tube central', texte: 'Posez le cylindre sur un lit de gravier D de 5 cm, puis plantez le tube percé C au centre. Il servira à arroser.', pieces: ['C × 1', 'D'], verif: 'Le tube est vertical.' },
      { titre: 'Remplir de terreau', texte: 'Versez le terreau mélangé à du compost autour du tube, par couches de 30 cm, en tassant doucement.', pieces: ['terreau'] },
      { titre: 'Planter par les fentes', texte: 'Découpez des fentes de 8 cm tous les 20 cm en quinconce dans la toile, et glissez-y un fraisier. Les fraisiers du haut vont sur le dessus.', pieces: ['fraisiers × 24'] },
      { titre: 'Arroser', texte: 'Remplissez le tube central à chaque arrosage : l’eau descend à toutes les hauteurs. Paillez le dessus.' }],
    scene: to, fin: 'Pivotez le totem d’un quart de tour toutes les semaines pour une maturation égale.'
  };

  /* ============ LOMBRICOMPOSTEUR ============ */
  const lo = [GR(-30, -30, 90, 100)];
  const bac = (z0, s, m, perf) => { const r = [B(0, 0, z0, 40, 60, 1.5, m, s), B(0, 0, z0, 40, 1.5, 25, m, s), B(0, 1.5, z0, 1.5, 58.5, 25, m, s), B(38.5, 1.5, z0, 1.5, 58.5, 25, m, s), B(1.5, 58.5, z0, 37, 1.5, 25, m, s)]; if (perf) for (let i = 0; i < 5; i++) r.push({ t: 'disc', pl: 'xy', cx: 8 + i * 6, cy: 20 + (i % 2) * 20, r: 1, at: z0 + 1.6, fill: '#000', s, o: 8000 + z0 + i }); return r; };
  lo.push(...bac(0, 0, 'dark'), B(18, 60, 4, 4, 5, 3, 'metal', 0, { o: 9000 }), TG([20, 62, 9], 'robinet', 0));
  lo.push(...bac(25, 1, 'green', 1), TG([20, 0, 20], 'B', 1), { t: 'text', at: [20, 0, 20], text: '', s: 1 });
  lo.push(...bac(50, 2, 'dark', 1), TG([20, 0, 70], 'C', 2));
  lo.push(B(2, 2, 51.6, 36, 56, 4, 'carton', 3, { o: 9500 }), B(2, 2, 55.6, 36, 56, 5, 'soil', 4, { o: 9501 }), B(8, 8, 60.6, 10, 10, 4, 'green', 4, { o: 9502 }), TG([20, 30, 66], 'vers', 4));
  lo.push(B(-1, -1, 75, 42, 62, 3, 'black', 5, { o: 9600 }), TG([20, 30, 82], 'D', 5));
  NOTICES.lombricompost = {
    duree: '1 heure', personnes: '1 personne', niveau: 'Très facile',
    avant: 'Un lombricomposteur à 3 bacs transforme les déchets de cuisine en compost et en « thé de compost » (jus dilué), sans odeur, même en appartement. À placer à l’abri du gel et des fortes chaleurs (10 à 25 °C).',
    pieces: [{ k: 'A', nom: 'Bac du bas (récupère le jus) 40 × 60 × 25 cm', qte: 1, box: [40, 60, 25], m: 'dark' }, { k: 'B', nom: 'Bac du milieu, fond percé de trous Ø 6 mm', qte: 1, box: [40, 60, 25], m: 'green' }, { k: 'C', nom: 'Bac du haut, fond percé', qte: 1, box: [40, 60, 25], m: 'dark' }, { k: 'D', nom: 'Couvercle', qte: 1, box: [42, 62, 3], m: 'black' }],
    quincaillerie: [{ ico: '🚰', nom: 'Robinet pour le jus', qte: 1 }, { ico: '🪱', nom: 'Vers Eisenia fetida', qte: '500 g à 1 kg' }, { ico: '📰', nom: 'Carton et papier journal humide', qte: 1 }],
    outils: ['🔩 Perceuse + foret Ø 6 mm', '🔧 Foret cloche (robinet)', '🧤 Gants'],
    etapes: [
      { titre: 'Préparer le bac du bas', texte: 'Percez le bac A sur le côté, au ras du fond, et vissez le robinet : il laissera s’écouler le jus.', pieces: ['A × 1', 'robinet × 1'], verif: 'Le robinet est étanche.' },
      { titre: 'Percer le bac du milieu', texte: 'Percez le fond de B d’une quinzaine de trous de 6 mm : le jus s’égoutte vers le bac du bas et les vers montent d’un étage à l’autre.', pieces: ['B × 1'] },
      { titre: 'Empiler', texte: 'Empilez C percé de la même façon, sur B, sur A. Le robinet est côté accès.', pieces: ['C × 1'] },
      { titre: 'Poser la litière', texte: 'Dans le bac du haut, étalez une couche de carton déchiré et de papier journal humide (essoré comme une éponge).', pieces: ['carton'] },
      { titre: 'Installer les vers et nourrir', texte: 'Déposez les vers sur la litière, avec de petites quantités d’épluchures (pas d’agrumes, d’oignons, de viande ni de produits laitiers). Doublez le volume peu à peu.', pieces: ['vers'], attention: 'Ne dépassez pas la moitié du poids des vers par jour.' },
      { titre: 'Fermer', texte: 'Posez le couvercle D. Videz le robinet chaque semaine, diluez le jus à 10 % (1 volume pour 10 d’eau) pour arroser plantes et semis.', pieces: ['D × 1'] }],
    scene: lo, fin: 'Premier compost au bout de 3 à 4 mois.'
  };

  /* ============ SPIRALE AROMATIQUE ============ */
  const sp = [GR(-130, -130, 130, 130)];
  const spiral = (turns, rMax, rMin, zMax, stepsN, s, upto) => { const o = []; for (let i = 0; i < stepsN; i++) { const f = i / stepsN, a = f * turns * 2 * Math.PI, r = rMax - (rMax - rMin) * f, z = zMax * f; if (upto != null && f > upto) break; o.push([r * Math.cos(a), r * Math.sin(a), z]); } return o; };
  sp.push(ring(0, 0, 90, 0, 0, { c: '#c62828', w: 1.5, dash: 1 }), DM([-90, 0, 0], [90, 0, 0], '1,8 m', 0), TG([0, 0, 4], 'A', 0));
  sp.push(B(-90, -90, -1, 0, 0, 0, 'wood', 0));
  const base = spiral(1.75, 90, 15, 80, 40, 1);
  base.forEach((p, i) => { sp.push(B(p[0] - 7, p[1] - 7, p[2] * 0.7, 14, 14, 12, 'stone', 1 + Math.min(4, Math.floor(i / 8)), { o: 100 + i })); });
  sp.push(TG([60, 0, 8], 'B', 1));
  sp.push(B(-50, -50, 0.2, 100, 100, 1, 'carton', 1, { o: -50, op: 0.8 }));
  sp.push(B(-6, -6, 70, 12, 12, 4, 'soil', 6, { o: 9000 }), B(-46, 20, 2, 20, 20, 5, 'green', 5, { o: 8000 }), B(28, -52, 2, 22, 18, 5, 'green', 5, { o: 8001 }), B(-12, -12, 76, 8, 8, 8, 'green', 5, { o: 8002 }));
  NOTICES.spirale = {
    duree: '1/2 journée', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'La spirale réunit tous les microclimats sur 2,5 m² : sec et chaud en haut (thym, romarin, sauge), frais et humide en bas (menthe, persil, ciboulette). Placez-la en plein soleil, près de la cuisine, la pente la plus haute au nord.',
    pieces: [{ k: 'A', nom: 'Carton brut', qte: '2 m²', box: [100, 100, 1], m: 'carton' }, { k: 'B', nom: 'Pierres sèches ou briques (40 à 60)', qte: '40–60', box: [14, 14, 12], m: 'stone' }, { k: 'C', nom: 'Gravier 10 à 20 L (drainage) + sable 100 L (zone sèche)', qte: 2, box: [30, 30, 8], m: 'stone', dim: 'zone haute' }, { k: 'D', nom: 'Terre végétale et compost 200 L', qte: '200 L', box: [40, 40, 20], m: 'soil' }],
    quincaillerie: [{ ico: '🪨', nom: 'Grande pierre ou seau pour mini-mare', qte: 'option' }, { ico: '🌿', nom: 'Aromates (persil, thym, menthe…)', qte: '8 à 12' }],
    outils: ['⛏ Pelle', '🛒 Brouette', '📏 Mètre + ficelle', '🧤 Gants'],
    etapes: [
      { titre: 'Tracer la spirale', texte: 'Marquez un cercle de 1,8 m de diamètre. Dessinez une spirale à deux tours, de l’extérieur vers le centre : l’entrée est au sud.', pieces: ['ficelle'] },
      { titre: 'Poser les premières pierres', texte: 'Sur le carton A, posez les premières pierres sèches B suivant le tracé, sur 12 cm de hauteur. Imbriquez-les comme un mur sec.', pieces: ['A × 1', 'B × 15'] },
      { titre: 'Monter la murette', texte: 'Montez en tournant : à la fin de la spirale le mur atteint 80 cm. Chaque pierre est calée, sans mortier, joints décalés.', pieces: ['B × 25'], attention: 'Les pierres du haut doivent être posées avec un léger recul vers l’intérieur.' },
      { titre: 'Drainer et remplir', texte: 'Au centre, étalez 10 cm de gravier puis le sable : zone sèche. Plus bas, remplissez de terre et de compost : zone humide.', pieces: ['C', 'D'] },
      { titre: 'Planter par zone', texte: 'Haut : thym, romarin, sauge. Milieu : origan, sarriette, persil. Bas : menthe (en pot enterré), ciboulette, cerfeuil.', pieces: ['aromates'] },
      { titre: 'Mini-mare (option)', texte: 'Au pied, enterrez un seau ou une bassine : un point d’eau attire grenouilles et insectes utiles.', attention: 'Arrosez surtout la partie basse.' }],
    scene: sp, fin: 'Taillez les vivaces au printemps, coupez la menthe en automne.'
  };

  /* ============ SÉCHOIR SOLAIRE ============ */
  const se = [GR(-30, -30, 100, 200)];
  [[2, 2], [54, 2], [2, 54], [54, 54]].forEach(([x, y]) => se.push(B(x, y, 0, 4, 4, 60, 'dark', 0)));
  se.push(TG([4, 4, 66], 'A', 0), DM([68, 0, 0], [68, 0, 60], '60 cm', 0));
  se.push(B(0, 0, 60, 60, 60, 2, 'wood', 1), B(0, 0, 62, 2, 60, 80, 'wood', 1), B(58, 0, 62, 2, 60, 80, 'wood', 1), B(2, 0, 62, 56, 2, 80, 'wood', 1), B(0, 0, 140, 60, 60, 2, 'wood', 1, { o: 3000 }), TG([30, 0, 146], 'B', 1));
  for (let i = 0; i < 6; i++) se.push(B(4, 6, 66 + i * 12, 50, 50, 1.5, 'carton', 2, { o: 2000 + i }));
  se.push(TG([30, 30, 70], 'C', 2), DM([66, 60, 66], [66, 60, 78], '12 cm', 2));
  se.push({ t: 'poly', p: [[0, 60, 60], [60, 60, 60], [60, 150, 0], [0, 150, 0]], m: 'black', s: 3, o: 500 }, LN([0, 60, 60], [0, 150, 0], 3, { c: '#6d4c41', w: 3, o: 900 }), LN([60, 60, 60], [60, 150, 0], 3, { c: '#6d4c41', w: 3, o: 900 }), TG([30, 105, 33], 'D', 3), DM([75, 60, 60], [75, 150, 0], '35°', 3));
  se.push({ t: 'poly', p: [[0, 60, 60.2], [60, 60, 60.2], [60, 150, 0.2], [0, 150, 0.2]], m: 'glass', s: 3, o: 501, op: 0.35 });
  se.push(B(0, 60, 62, 60, 2, 80, 'wood', 4, { o: 4000, op: 0.9 }), TG([30, 62, 146], 'E', 4));
  se.push(B(2, 56, 140, 56, 2, 3, 'black', 5, { o: 5000 }), AR([30, 190, 20], [30, 160, 20], 5), { t: 'text', at: [30, 195, 20], text: 'PLEIN SUD ☀️', s: 5, size: 11, bold: 1, a: 'middle', c: '#c62828' });
  NOTICES['sechoir-solaire'] = {
    duree: '1 journée', personnes: '1 à 2 personnes', niveau: 'Moyen',
    avant: 'L’air chauffé par le capteur monte à travers 6 clayettes et sort par le haut : un tirage naturel qui sèche fruits, légumes et herbes en 1 à 3 jours. Bois brut ou contreplaqué extérieur uniquement : jamais de bois traité ni d’aggloméré.',
    pieces: [{ k: 'A', nom: 'Pieds 4 × 4 cm (arrière 60 cm)', qte: 4, box: [4, 4, 60], m: 'dark' }, { k: 'B', nom: 'Panneaux 15 mm : 2 côtés 60 × 80 cm, fond et dessus 60 × 60 cm', qte: 4, box: [60, 60, 2], dim: '2 côtés 60 × 80 + 2 de 60 × 60' }, { k: 'C', nom: 'Clayette 50 × 50 cm, cadre 2,5 × 2,5 + treillis inox', qte: 6, box: [50, 50, 1.5], m: 'carton' }, { k: 'D', nom: 'Capteur incliné 60 × 108 cm : cadre, isolant, tôle noire, polycarbonate', qte: 1, box: [60, 90, 6], m: 'black' }, { k: 'E', nom: 'Porte 60 × 80 cm sur charnières', qte: 1, box: [60, 2, 80] }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis, charnières, loquet', qte: 'jeu' }, { ico: '🕸️', nom: 'Moustiquaire inox', qte: '1 m²' }, { ico: '🎨', nom: 'Peinture noire mate', qte: 1 }],
    outils: ['🪚 Scie', '🔧 Visseuse', '📏 Mètre', '✂️ Cisaille à tôle', '🧤 Gants'],
    etapes: [
      { titre: 'Monter la base', texte: 'Fixez les 4 pieds A sur un cadre de 60 × 60 cm : les pieds avant sont de la hauteur du capteur, les pieds arrière de 60 cm. Le séchoir doit être de niveau.', pieces: ['A × 4'] },
      { titre: 'Assembler le caisson', texte: 'Vissez les deux côtés, le fond et le dessus pour former un caisson de 60 × 60 × 80 cm. Ménagez une entrée d’air de 5 × 50 cm en bas et une sortie de 6 × 50 cm en haut, derrière, avec un rabat contre la pluie.', pieces: ['B × 4', 'vis × 24'] },
      { titre: 'Poser les clayettes', texte: 'Fixez 6 paires de taquets de 2 × 2 cm tous les 12 cm. Glissez les 6 clayettes C (cadre + treillis inox ou toile de coton).', pieces: ['C × 6'], verif: 'Chaque clayette coulisse librement.' },
      { titre: 'Monter le capteur', texte: 'Construisez le capteur D : cadre de 60 × 108 cm, isolant au fond, tôle peinte en noir mat, polycarbonate calfeutré. Raccordez-le sous le caisson avec une pente de 35° (0,9 m de long, 0,6 m de dénivelé).', pieces: ['D × 1'], attention: 'Étanchéité : toute fuite d’air froid réduit le tirage.' },
      { titre: 'Poser la porte', texte: 'Montez la porte E sur charnières avec un loquet : elle doit fermer sans jour pour éviter les mouches. Posez la moustiquaire sur l’entrée et la sortie d’air.', pieces: ['E × 1'] },
      { titre: 'Orienter et charger', texte: 'Orientez plein sud, sans ombre de 10 h à 17 h. Chargez les clayettes en couche unique ; tournez-les une fois par jour (celles du bas sèchent plus vite).', verif: 'Fruits souples sans jus apparent = bien séchés.' }],
    scene: se, fin: 'Conservez les produits secs en bocaux hermétiques, à l’abri de la lumière.'
  };
})();
