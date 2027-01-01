/* Goutte-à-goutte par gravité (sans eau courante) et tunnel végétal (arche de plantes grimpantes). Dimensions en cm. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const LN = (a, b, s, more) => Object.assign({ t: 'line', a, b, s }, more);
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const RG = (cx, cy, r, z, s, more) => Object.assign({ t: 'ringl', cx, cy, r, z, s }, more);
  const find = id => FAB.find(f => f.id === id);
  const norm = sc => { const m = Math.min(...sc.filter(i => !i.bg && i.s != null).map(i => i.s)); if (m > 0) sc.forEach(i => { if (!i.bg && i.s != null) i.s -= m; }); return sc; };
  const ACHAT_TXT = 'Prix indicatifs, à vérifier en magasin.';

  /* ================= GOUTTE-À-GOUTTE PAR GRAVITÉ ================= */
  FAB.push({ id: 'goutte-gravite', nom: 'Goutte-à-goutte par gravité (sans eau courante)', emoji: '🛢️', niveau: 'Facile', duree: '2 à 3 h', cout: '40 à 120 €', schema: null,
    resume: 'Une cuve ou un fût surélevé alimente par la seule gravité des lignes de goutte-à-goutte basse pression : le potager s’arrose seul, sans robinet ni pompe, avec l’eau de pluie récupérée.',
    dims: 'Cuve 200 à 1 000 L · surélévation ≥ 1 m (≈ 0,1 bar par mètre de hauteur) · lignes de 10 à 15 m maximum · goutteurs autorégulants basse pression 0,2 à 0,5 bar, 2 L/h',
    materiel: ['1 cuve ou fût opaque (200 à 1 000 L) avec robinet en bas', 'Un support solide de 1 m minimum (palettes, parpaings, structure en bois) : 200 L = 200 kg', '1 filtre à tamis 120 mesh (indispensable : l’eau de pluie charrie des particules)', 'Tuyau PE Ø 16 mm (ligne principale + lignes de culture) et raccords (té, coude, bouchons de fin de ligne)', 'Goutteurs autorégulants basse pression 2 L/h tous les 30 à 50 cm, ou tuyau poreux / goutteurs intégrés « basse pression »', 'Piquets de fixation en U, minuteur à pile (facultatif, pour robinet gravitaire)', 'Perceuse, pince à emporte-pièce, cutter'],
    acheter: ['Kit goutte-à-goutte basse pression pour cuve (jardinerie, jusqu’à 25 m) : 25 à 60 €.', 'Filtre 120 mesh : 5 à 12 €.', 'Tuyau PE Ø 16 mm (25 m) + raccords : 15 à 25 €.', 'Minuteur gravitaire à pile (robinet électrique basse pression) : 25 à 50 €.', 'Cuve : voir « Récupérateur sur fût de 200 L » (30 à 80 €) ou IBC (100 à 200 €).', ACHAT_TXT],
    etapes: ['Choisir l’emplacement : la cuve doit être plus haute que les planches, le plus proche possible, et sa base à 1 m minimum au-dessus du sol cultivé.', 'Monter un support très stable, de niveau, sur sol ferme : 200 L pèsent 200 kg, un IBC plein 1 tonne.', 'Poser la cuve, installer le robinet en bas, puis le filtre 120 mesh et la ligne principale en PE Ø 16 mm.', 'Poser les lignes de culture le long des rangs (une ligne par rang, ou deux par planche de 1,2 m) avec les goutteurs au pied des plantes.', 'Fermer la fin de chaque ligne avec un bouchon, fixer avec des piquets, puis recouvrir de paillage (paille, tontes).', 'Régler : ouvrir le robinet et vérifier que tous les goutteurs coulent. Arroser 30 à 60 min deux à trois fois par semaine en été, selon l’humidité à 5 cm de profondeur.'],
    conseils: ['Pression faible : plus la hauteur est grande, plus la pression est bonne. 1 m donne ≈ 0,1 bar : ne pas dépasser 15 m de ligne et choisir des goutteurs basse pression autorégulants.', 'Nettoyer le filtre une fois par mois ; rincer les lignes au printemps en ouvrant les bouchons de fin.', 'Débit d’une ligne : nombre de goutteurs × 2 L/h. Exemple : 20 goutteurs = 40 L/h, soit 3 h pour 120 L.', 'Pour plus de 3 planches : une cuve par groupe de planches, ou une batterie de cuves en vases communicants.', 'Plus d’eau en réserve = plus d’autonomie : une batterie de 3 cuves de 1 000 L tient environ 2 à 3 semaines sans pluie sur 100 m² de potager paillé.', 'Poser les lignes sous le paillage économise encore 30 % d’eau.'] });
  const g = [GR(-40, -60, 230, 120)];
  [[10, 10], [90, 10], [10, 70], [90, 70]].forEach(([x, y]) => g.push(B(x, y, 0, 8, 8, 100, 'wood', 1)));
  g.push(B(0, 0, 100, 106, 86, 6, 'wood', 1), DM([108, 0, 0], [108, 0, 100], '≥ 100 cm', 1));
  const cy = (cx, cy0, r, z0, z1, s) => { g.push(RG(cx, cy0, r, z0, s, { c: '#2d62b8', w: 1.4 })); for (const a of [0.8, 2.3, 5.5]) g.push(LN([cx + r * Math.cos(a), cy0 + r * Math.sin(a), z0], [cx + r * Math.cos(a), cy0 + r * Math.sin(a), z1], s, { c: '#2d62b8', w: 1.4 })); for (let i = 0; i < 9; i++) { const a = 0.2 + i * 0.5; g.push(LN([cx + r * Math.cos(a), cy0 + r * Math.sin(a), z0], [cx + r * Math.cos(a), cy0 + r * Math.sin(a), z1], s, { c: '#3d78d8', w: 3.2 })); } g.push(RG(cx, cy0, r, z1, s, { c: '#2d62b8', w: 1.6, fill: '#3d78d8' })); };
  cy(53, 43, 28, 106, 194, 2); g.push(TG([53, 43, 200], 'A', 2));
  g.push(B(78, 60, 96, 8, 8, 8, 'metal', 3), TG([84, 72, 100], 'B', 3), B(88, 72, 80, 12, 10, 14, 'brick', 3), TG([96, 86, 86], 'C', 3));
  g.push(LN([92, 78, 90], [150, 78, 90], 3, { c: '#444', w: 4 }), LN([150, 78, 90], [150, 78, 4], 3, { c: '#444', w: 4 }));
  [20, 55, 90].forEach((y, i) => { g.push(B(120, y, 0, 100, 36, 12, 'earth', 4)); g.push(LN([150, 78, 4], [150, y + 18, 12], 4, { c: '#444', w: 3 })); });
  [20, 55, 90].forEach(y => { g.push(LN([124, y + 18, 13], [216, y + 18, 13], 4, { c: '#222', w: 3 })); for (let x = 130; x <= 210; x += 20) g.push(RG(x, y + 18, 2.5, 14, 4, { c: '#1565c0', w: 2, fill: '#64b5f6' })); });
  g.push(TG([170, 112, 18], 'D', 4), AR([170, 106, 16], [170, 92, 14], 4));
  [20, 55, 90].forEach(y => g.push(B(124, y + 6, 12, 92, 24, 4, 'straw', 5, { op: 0.6 })));
  g.push(TG([170, 128, 20], 'E', 5));
  g.push(AR([53, 43, 220], [53, 43, 196], 6), TG([53, 43, 228], 'F', 6));
  NOTICES['goutte-gravite'] = {
    duree: '2 à 3 heures', personnes: '1 à 2 personnes', niveau: 'Facile',
    avant: 'Aucune électricité ni eau courante nécessaire. Seule la hauteur de la cuve donne la pression : prévoyez un support très solide et de niveau, car la cuve pleine pèse 200 kg (fût) à 1 tonne (IBC).',
    pieces: [{ k: 'A', nom: 'Cuve ou fût opaque avec robinet bas', qte: 1, box: [57, 57, 88], m: 'glass' }, { k: 'B', nom: 'Robinet 3/4″ de sortie', qte: 1, box: [6, 10, 6], m: 'metal' }, { k: 'C', nom: 'Filtre à tamis 120 mesh', qte: 1, box: [12, 10, 14], m: 'brick' }, { k: 'D', nom: 'Tuyau PE Ø 16 + goutteurs basse pression', qte: 'kit', box: [100, 2, 2], m: 'dark' }, { k: 'E', nom: 'Paille ou tontes de paillage', qte: 'qs', box: [60, 30, 6], m: 'straw' }, { k: 'F', nom: 'Support de 1 m : 4 poteaux + plateau', qte: 1, box: [100, 80, 100], m: 'wood' }],
    quincaillerie: [{ ico: '🔩', nom: 'Piquets en U de fixation', qte: 20 }, { ico: '🧷', nom: 'Bouchons de fin de ligne', qte: 4 }, { ico: '🔧', nom: 'Raccords té et coude Ø 16', qte: 'lot' }],
    outils: ['🧰 Niveau', '🔩 Perceuse', '✂️ Cutter ou coupe-tube', '🔨 Pince à emporte-pièce', '📏 Mètre'],
    etapes: [
      { titre: 'Monter le support', texte: 'Plantez ou posez 4 poteaux F de 1 m sur un sol ferme, de niveau, et vissez un plateau de planches épaisses (ou 3 palettes empilées). Le dessus doit être à 1 m minimum du sol cultivé.', pieces: ['F × 1'], verif: 'Le support ne bouge pas quand on le secoue.', attention: 'La cuve pleine pèse 200 kg ou plus : jamais de support bancal.' },
      { titre: 'Poser la cuve', texte: 'Posez la cuve A au centre du plateau, robinet vers les planches, et calez-la pour qu’elle ne puisse pas glisser. Remplissez-la à l’arrosoir pour les premiers essais.', pieces: ['A × 1'], pers: 'À deux pour la monter, même vide.' },
      { titre: 'Robinet et filtre', texte: 'Vissez le robinet B en bas de la cuve, puis le filtre C juste derrière, flèche dans le sens de l’écoulement. Raccordez la ligne principale (tuyau PE Ø 16) qui descend vers les planches.', pieces: ['B × 1', 'C × 1'], verif: 'Pas de fuite quand on ouvre le robinet.' },
      { titre: 'Poser les lignes', texte: 'Raccordez une ligne de culture D par rang (té sur la ligne principale), goutteurs au pied de chaque plante (tous les 30 à 50 cm). Bouchez la fin de chaque ligne et fixez avec des piquets en U tous les mètres.', pieces: ['D × 1'], astuce: 'Gardez les lignes à 15 m maximum : au-delà, la pression de gravité ne suffit plus.' },
      { titre: 'Pailler', texte: 'Recouvrez les lignes de 5 à 8 cm de paillage E : l’eau reste au sol et l’arrosage baisse d’un tiers.', pieces: ['E × 1'], attention: 'Gardez le paillage à 5 cm des tiges.' },
      { titre: 'Régler et tester', texte: 'Ouvrez le robinet et vérifiez que chaque goutteur coule. Arrosez 30 à 60 minutes deux à trois fois par semaine en été, et contrôlez l’humidité à 5 cm de profondeur.', pieces: [], verif: 'Tous les goutteurs coulent de façon régulière, sans fuite.' }],
    scene: norm(g), fin: 'Votre potager s’arrose sans robinet ni pompe, uniquement avec l’eau de pluie et la gravité.'
  };

  /* ================= TUNNEL VÉGÉTAL ================= */
  FAB.push({ id: 'tunnel-vegetal', nom: 'Tunnel végétal (arches de plantes grimpantes)', emoji: '🌿', niveau: 'Facile', duree: '2 à 4 h', cout: '50 à 150 €', schema: null,
    resume: 'Une succession d’arches en treillis courbé qui forme un tunnel de verdure : haricots, courges, concombres, pois de senteur et capucines grimpent dessus. Ombre et fraîcheur en été, récolte à portée de main, et gain de place au potager.',
    dims: 'Tunnel de 3 m de long × 1,2 m de large × 2,1 à 2,3 m de haut · 3 à 4 arches espacées de 1 m (ou 3 panneaux de treillis soudé 2,1 × 1 m cintrés) · passage de 80 cm',
    materiel: ['3 à 4 panneaux de treillis soudé (type panneau d’élevage, maille 15 cm, Ø 4 à 5 mm), 2,1 m × 1 m, ou rond à béton Ø 8 mm', '8 piquets de fer à béton ou tubes métalliques de 60 cm à enfoncer dans le sol', '1 faîtière : tube ou lattes de bois pour solidariser les arches (facultatif)', 'Colliers de serrage ou fil de fer, serre-câbles', 'Plants ou graines (voir choix de plantes dans les conseils)', 'Paille pour pailler le pied', 'Maillet, pince coupante, gants'],
    acheter: ['Panneau treillis soudé 2,1 × 1 m (magasin de bricolage, négoce agricole) : 15 à 30 € pièce.', 'Piquets métal : 15 à 25 € le lot.', 'Colliers, fil de fer : 5 à 10 €.', 'Kit d’arche de jardin en métal, 2 m : 30 à 80 € (pour un tunnel de 3 arches, compter 100 à 200 €).', 'Plants et graines : 10 à 30 €.', ACHAT_TXT],
    etapes: ['Choisir un axe nord-sud : les deux côtés reçoivent le soleil, ou un axe est-ouest pour des cultures qui craignent la chaleur au sud.', 'Tracer au sol deux lignes parallèles espacées de 1,2 m et marquer l’emplacement des arches tous les mètres.', 'Cintrer les panneaux en arche, enfoncer chaque jambe de 25 cm dans le sol, puis les fixer aux piquets avec des colliers.', 'Solidariser les arches entre elles avec un fil de fer en haut et une barre de faîtage ; tendre un fil de chaque côté à mi-hauteur.', 'Semer ou planter au pied de chaque jambe (voir le choix de plantes) et arroser ; pailler pour garder le sol frais.', 'Guider les premières tiges vers le treillis avec un lien souple, puis laisser faire : récolter régulièrement pour prolonger la production.'],
    conseils: ['Plantes annuelles : haricot à rames (6 graines par pied, 40 cm entre pieds), pois mangetout, concombre, courge petite (butternut, potimarron, patidou), courgette grimpante, melon petit, capucine grimpante, pois de senteur, volubilis, cobée. À semer fin avril à juin, sol réchauffé.', 'Plantes vivaces ou arbustives : vigne de table, kiwi (mâle + femelle, arches très solides), houblon, chèvrefeuille, clématite, rosier grimpant, mûrier sans épines, passiflore comestible.', 'Associations bénéfiques : haricot + capucine (éloigne les pucerons) ; concombre + pois de senteur ; courge + tournesol ou bourrache à la base.', 'Pour que les courges grimpent : fruits de moins de 2 kg ; attacher chaque fruit avec un filet ou un bas.', 'Avec un tunnel de 3 m, comptez 6 à 8 pieds par côté (12 à 16 pieds au total).', 'Alterner chaque année : légumineuses (haricots, pois) puis courges ou concombres, pour respecter la rotation.', 'Sous le tunnel, on peut cultiver de la salade, des épinards ou des radis à l’ombre en été.'] });
  const t = [GR(-30, -30, 200, 330)];
  const arche = (y, s) => { const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([60 - 60 * Math.cos(a), y, 100 + 115 * Math.sin(a)]); } t.push(LN([0, y, 0], [0, y, 100], s, { c: '#37474f', w: 3 }), LN([120, y, 0], [120, y, 100], s, { c: '#37474f', w: 3 })); for (let i = 0; i < 12; i++) t.push(LN(pts[i], pts[i + 1], s, { c: '#37474f', w: 3 })); };
  [0, 100, 200, 300].forEach(y => { t.push(B(-2, y - 2, 0, 4, 4, 30, 'metal', 1), B(118, y - 2, 0, 4, 4, 30, 'metal', 1)); });
  t.push(DM([0, -14, 0], [120, -14, 0], '120 cm', 1));
  [0, 100, 200, 300].forEach(y => arche(y, 2)); t.push(TG([60, 0, 230], 'A', 2), DM([140, 0, 0], [140, 0, 215], '≈ 215 cm', 2));
  t.push(LN([60, 0, 215], [60, 300, 215], 3, { c: '#6d4c41', w: 4 }), LN([0, 0, 100], [0, 300, 100], 3, { c: '#6d4c41', w: 2 }), LN([120, 0, 100], [120, 300, 100], 3, { c: '#6d4c41', w: 2 }), TG([60, 150, 220], 'B', 3));
  [30, 90, 150, 210, 270].forEach(y => { t.push(RG(-6, y, 4, 2, 4, { c: '#2e7d32', w: 2, fill: '#66bb6a' }), RG(126, y, 4, 2, 4, { c: '#2e7d32', w: 2, fill: '#66bb6a' })); });
  t.push(TG([-30, 150, 10], 'C', 4));
  const feu = (side, y0) => { for (let i = 0; i < 6; i++) { const z = 10 + i * 36; t.push(LN([side + (side ? -1 : 1) * (4 + i * 3), y0 + (i % 2 ? 6 : -6), z], [side + (side ? -1 : 1) * (6 + i * 3), y0 + (i % 2 ? -6 : 6), z + 30], 5, { c: '#43a047', w: 3 })); } };
  [30, 150, 270].forEach(y => { feu(0, y); feu(120, y); });
  [1, 3].forEach(i => t.push(B(60, 60 + i * 70, 205, 10, 10, 10, 'straw', 6, { op: 0.8 })));
  t.push(TG([60, 130, 150], 'D', 6));
  NOTICES['tunnel-vegetal'] = {
    duree: '2 à 4 heures', personnes: '2 personnes', niveau: 'Facile',
    avant: 'Cintrer un panneau de treillis soudé demande de la force : travaillez à deux, avec des gants. Choisissez un sol non gorgé d’eau en hiver pour que les arches ne bougent pas.',
    pieces: [{ k: 'A', nom: 'Arche en treillis soudé cintré 2,1 × 1 m', qte: 4, box: [120, 100, 215], m: 'metal' }, { k: 'B', nom: 'Barre de faîtage 3,2 m (lattes ou tube)', qte: 1, box: [320, 4, 4], m: 'wood' }, { k: 'C', nom: 'Plants ou graines grimpantes', qte: 'sel', box: [10, 10, 10], m: 'earth' }, { k: 'D', nom: 'Liens souples et fil de fer', qte: 'lot', box: [20, 2, 2], m: 'dark' }, { k: 'E', nom: 'Piquets de 60 cm', qte: 8, box: [4, 4, 60], m: 'metal' }],
    quincaillerie: [{ ico: '🔩', nom: 'Colliers de serrage', qte: 16 }, { ico: '🧵', nom: 'Fil de fer', qte: '10 m' }],
    outils: ['🔨 Maillet', '✂️ Pince coupante', '📏 Mètre', '🧰 Niveau', '🧤 Gants épais'],
    etapes: [
      { titre: 'Tracer le tunnel', texte: 'Marquez deux lignes parallèles à 1,2 m l’une de l’autre sur 3 m, et un repère tous les mètres. Enfoncez un piquet E à chaque repère.', pieces: ['E × 8'], verif: 'Les deux lignes sont parallèles et les arches seront bien alignées.' },
      { titre: 'Dresser les arches', texte: 'Cintrez un panneau A en arche, enfoncez ses deux jambes de 25 cm de chaque côté des piquets, puis fixez-le avec des colliers. Répétez pour les 4 arches (une tous les mètres).', pieces: ['A × 4'], pers: 'À deux : un tient l’arche, l’autre serre les colliers.' },
      { titre: 'Solidariser', texte: 'Posez la barre de faîtage B en haut de chaque arche et attachez-la. Tendez un fil de fer de chaque côté à mi-hauteur (1 m) pour guider les tiges.', pieces: ['B × 1'], verif: 'Secouez l’ensemble : il ne doit pas bouger.' },
      { titre: 'Semer ou planter', texte: 'Au pied de chaque jambe, semez ou plantez C tous les 30 à 40 cm (haricots, concombres, capucines, courges…). Arrosez bien après semis.', pieces: ['C × 1'], astuce: 'Alternez une légumineuse (haricot) et une plante qui aime la fraîcheur (concombre).' },
      { titre: 'Guider', texte: 'Dès que les premières tiges font 20 cm, guidez-les vers le treillis avec un lien souple D, sans les serrer.', pieces: ['D × 1'] },
      { titre: 'Récolter', texte: 'Cueillez souvent pour relancer la production. Les fruits pendent à hauteur de main au-dessus du passage ; soutenez les courges avec un filet.', pieces: [], fin: 1 }],
    scene: norm(t), fin: 'Votre tunnel donne de l’ombre l’été et vous récoltez sans vous baisser.'
  };

  const reg = (id, key) => { Schemas[key] = () => Notice.scene(NOTICES[id].scene, null, 340, 230, find(id).nom); FAB_SCHEMAS[id] = [['Vue 3D', key]]; };
  reg('goutte-gravite', 'gravite3d'); reg('tunnel-vegetal', 'tunnelVeg3d');
})();
