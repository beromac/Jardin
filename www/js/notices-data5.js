/* Biochar en fosse conique (amendement du sol). Dimensions en cm. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const find = id => FAB.find(f => f.id === id);
  const norm = sc => { const m = Math.min(...sc.filter(i => !i.bg && i.s != null).map(i => i.s)); if (m > 0) sc.forEach(i => { if (!i.bg && i.s != null) i.s -= m; }); return sc; };

  FAB.push({ id: 'biochar-fosse', nom: 'Biochar en fosse conique (amender la terre)', emoji: '⚫', niveau: 'Moyen', duree: '2 h de feu + 1 à 2 semaines de chargement', cout: '0 à 20 €', schema: null,
    resume: 'Transformer des branches et tailles non traitées en charbon végétal (biochar) dans une fosse en cône : on brûle le bois par le haut, donc avec très peu de fumée, puis on éteint à l’eau. Chargé de compost, il améliore durablement la terre.',
    dims: 'Fosse de 80 cm de diamètre en haut, 30 cm au fond, profondeur 40 cm · bois sec de 2 à 5 cm de diamètre, longueur 50 cm · rendement : environ 1 seau de biochar pour 4 seaux de bois',
    materiel: ['Bois sec non traité (branches, tailles, sarments) : jamais de bois peint, traité ou aggloméré', 'Quelques brindilles et papier pour allumer', 'Un arrosoir ou tuyau d’eau à portée de main', 'Un seau métallique ou un bidon pour stocker', 'Un masque anti-poussière et des gants'],
    acheter: ['Rien d’indispensable : une pelle suffit. Four « Kon-Tiki » conique métallique du commerce (facultatif) : 80 à 250 €.', 'Biochar prêt à l’emploi en sac (jardinerie) : 10 à 20 € les 10 L, si vous ne voulez pas le fabriquer.'],
    etapes: ['Vérifier les règles locales : les feux de jardin sont parfois interdits (préfecture ou mairie). Choisir un jour sans vent, loin des haies et bâtiments.', 'Creuser une fosse conique de 40 cm de profondeur, 80 cm de large en haut et 30 cm au fond. Mettre la terre de côté.', 'Allumer un petit feu de brindilles au fond, puis ajouter du bois par couches, les plus grosses branches en bas, toutes dans le même sens.', 'Continuer à ajouter du bois tant que le charbon couvre le dessus : le feu brûle par le dessus et la flamme « mange » la fumée.', 'Quand la fosse est pleine de braises, que les flammes disparaissent et que le dessus est noir, éteindre abondamment à l’eau, puis retourner à la pelle.', 'Laisser égoutter et sécher une nuit, puis concasser en morceaux de 2 à 10 mm avec un maillet (masque !).', 'Charger : mélanger avec 1 à 2 fois son volume de compost mûr, ou arroser de purin dilué ou d’urine diluée, et laisser reposer 1 à 2 semaines à l’abri de la pluie.', 'Épandre 0,5 à 1 L/m² et incorporer dans les 5 à 10 cm de surface.'],
    conseils: ['Un biochar non chargé appauvrit le sol en azote la première année : ne sautez jamais l’étape du chargement.', 'Un bon biochar est léger, noir mat, il « tinte » quand on le casse et ne salit presque pas les doigts.', 'Stocker dans un sac fermé : on peut aussi l’ajouter directement au tas de compost (5 à 10 %).', 'Évitez de l’utiliser en grande quantité près des plantes de terre acide.']
  });

  const g = [GR(-60, -60, 220, 150)];
  // bords de la fosse (anneau de terre) et lit de braises
  g.push(B(0, 0, 0, 20, 100, 10, 'earth', 1), B(100, 0, 0, 20, 100, 10, 'earth', 1), B(20, 0, 0, 80, 20, 10, 'earth', 1), B(20, 80, 0, 80, 20, 10, 'earth', 1));
  g.push(B(32, 32, 0, 56, 36, 8, 'brick', 2));
  g.push(B(24, 26, 8, 72, 8, 8, 'wood', 3), B(24, 46, 8, 72, 8, 8, 'wood', 3), B(24, 66, 8, 72, 8, 8, 'wood', 3));
  g.push(B(28, 36, 16, 64, 8, 8, 'wood', 3), B(28, 56, 16, 64, 8, 8, 'wood', 3));
  g.push(B(160, 10, 0, 40, 30, 22, 'metal', 5), B(160, 60, 0, 40, 30, 14, 'straw', 6), AR([60, 50, 60], [60, 50, 30], 4), TG([60, 50, 68], 'eau', 4));
  g.push(TG([60, 50, 26], 'A', 3), TG([60, 50, -2], 'B', 2), TG([180, 25, 26], 'C', 5), TG([180, 75, 18], 'D', 6));
  g.push(DM([0, -8, 0], [120, -8, 0], '≈ 80 cm', 1), AR([60, 50, 50], [60, 50, 30], 3));
  NOTICES['biochar-fosse'] = {
    duree: '2 h de feu, puis chargement 1 à 2 semaines', personnes: '1 à 2 personnes', niveau: 'Moyen',
    avant: 'Vérifiez que les feux de jardin sont autorisés chez vous et choisissez un jour sans vent. Gardez de l’eau à portée de main. Utilisez uniquement du bois non traité.',
    pieces: [{ k: 'A', nom: 'Bois sec non traité en couches', qte: 1, box: [64, 40, 24], m: 'wood' }, { k: 'B', nom: 'Fosse conique et lit de braises', qte: 1, box: [56, 36, 8], m: 'brick' }, { k: 'C', nom: 'Seau métallique (stockage)', qte: 1, box: [40, 30, 22], m: 'metal' }, { k: 'D', nom: 'Compost mûr pour charger', qte: 1, box: [40, 30, 14], m: 'straw' }],
    quincaillerie: [{ ico: '🧤', nom: 'Gants et masque', qte: 1 }, { ico: '💧', nom: 'Arrosoir ou tuyau', qte: 1 }],
    outils: ['🪏 Pelle', '🔨 Maillet', '🪣 Seau', '🧤 Gants'],
    etapes: [
      { titre: 'Creuser la fosse', texte: 'Creusez un cône de 40 cm de profondeur, 80 cm en haut et 30 cm au fond. Mettez la terre de côté pour étouffer le feu si besoin.', pieces: ['B × 1'], verif: 'La fosse est stable et les parois ne s’effondrent pas.' },
      { titre: 'Allumer par le fond', texte: 'Allumez de petites branches au fond, puis posez les branches A en couches, les plus grosses en bas, toutes dans le même sens.', pieces: ['A × 1'], attention: 'Gardez de l’eau à portée de main et ne laissez jamais le feu sans surveillance.' },
      { titre: 'Alimenter par le dessus', texte: 'Ajoutez du bois dès que le dessus noircit : le feu brûle par le haut et la flamme consomme la fumée. Arrêtez quand la fosse est pleine de braises noires.', pieces: ['A × 1'], astuce: 'Peu de fumée = bon feu. Si ça fume beaucoup, ajoutez moins de bois à la fois.' },
      { titre: 'Éteindre à l’eau', texte: 'Quand les flammes ont disparu et que le dessus est noir, arrosez abondamment, retournez à la pelle et arrosez encore jusqu’à ce que plus rien ne fume.', pieces: [], attention: 'Vapeur brûlante : reculez au premier jet.' },
      { titre: 'Sécher et concasser', texte: 'Laissez égoutter une nuit puis concassez en morceaux de 2 à 10 mm avec un maillet dans un sac solide. Portez le masque : la poussière de charbon est irritante.', pieces: ['C × 1'], verif: 'Les morceaux sont noirs, légers et sonores.' },
      { titre: 'Charger le biochar', texte: 'Mélangez-le avec 1 à 2 fois son volume de compost mûr D (ou arrosez de purin dilué) et laissez reposer 1 à 2 semaines à l’abri de la pluie.', pieces: ['D × 1'], attention: 'Sans chargement, le biochar absorbe l’azote du sol la première année.' },
      { titre: 'Épandre', texte: 'Étalez 0,5 à 1 L/m² et incorporez dans les 5 à 10 cm de surface (ou 5 à 10 % du terreau des carrés surélevés).', pieces: [], fin: 1 }],
    scene: norm(g), fin: 'Votre sol retient mieux l’eau et les nutriments, pour des dizaines d’années.'
  };
  Schemas.biochar3d = () => Notice.scene(NOTICES['biochar-fosse'].scene, null, 340, 230, find('biochar-fosse').nom);
  FAB_SCHEMAS['biochar-fosse'] = [['Vue 3D', 'biochar3d']];
})();
