/* Collecteurs d'eau de pluie : à fabriquer (fût 200 L, cuve IBC 1000 L, batterie de cuves) ou à acheter (kit sur gouttière,
   citerne enterrée). Plans + notices pas à pas. Dimensions en cm, prix indicatifs. */
(() => {
  const B = (x, y, z, w, d, h, m, s, more) => Object.assign({ t: 'box', x, y, z, w, d, h, m, s }, more);
  const AR = (a, b, s) => ({ t: 'arrow', a, b, s });
  const TG = (at, text, s) => ({ t: 'tag', at, text, s });
  const DM = (a, b, text, s) => ({ t: 'dim', a, b, text, s });
  const LN = (a, b, s, more) => Object.assign({ t: 'line', a, b, s }, more);
  const GR = (x0, y0, x1, y1) => ({ t: 'ground', x0, y0, x1, y1, z: 0, s: 0, bg: 1 });
  const RG = (cx, cy, r, z, s, more) => Object.assign({ t: 'ringl', cx, cy, r, z, s }, more);
  const cyl = (out, cx, cy, r, z0, z1, s, col, fill) => {
    out.push(RG(cx, cy, r, z0, s, { c: col, w: 1.4 }));
    for (const a of [Math.PI * 0.25, Math.PI * 0.75 + Math.PI * 0.5 * 0, Math.PI * 1.75]) out.push(LN([cx + r * Math.cos(a), cy + r * Math.sin(a), z0], [cx + r * Math.cos(a), cy + r * Math.sin(a), z1], s, { c: col, w: 1.4 }));
    for (let i = 0; i < 10; i++) { const a = Math.PI * 0.05 + i * Math.PI * 0.45 / 9; out.push(LN([cx + r * Math.cos(a), cy + r * Math.sin(a), z0], [cx + r * Math.cos(a), cy + r * Math.sin(a), z1], s, { c: fill, w: 3.2 })); }
    out.push(RG(cx, cy, r, z1, s, { c: col, w: 1.6, fill }));
  };
  const find = id => FAB.find(f => f.id === id);
  const CALC = 'Calcul : 1 mm de pluie sur 1 m² de toit donne 1 litre. Un toit de 40 m² avec 700 mm de pluie par an donne ≈ 22 000 L utilisables (coefficient 0,8). Un potager arrosé consomme environ 10 à 15 L par m² et par semaine en été.';
  const ACHAT_TXT = 'Prix indicatifs, à vérifier en magasin (jardinerie, magasin de bricolage ou plomberie).';

  /* ---------- schéma commun : coupe d'un récupérateur ---------- */
  Schemas.eauCoupe2d = () => {
    const { open, T, R, L, E, dim } = SV;
    let s = open(340, 240, 'Coupe d’un récupérateur d’eau de pluie') + R(0, 0, 340, 240, '#f4f9f1');
    s += T(170, 14, 'Récupérateur : le chemin de l’eau', { a: 'middle', s: 10, b: 1 });
    s += R(20, 30, 20, 160, '#bcaaa4', { st: '#6d4c41', sw: 2 }) + R(40, 28, 56, 8, '#8d6e63') + `<path d="M40 36 L96 36" stroke="#546e7a" stroke-width="4"/>`;
    s += R(50, 36, 10, 70, '#cfd8dc', { st: '#546e7a', sw: 2 }) + R(46, 104, 18, 14, '#ffe082', { st: '#8d6e63', sw: 1.5 }) + T(66, 116, 'collecteur\nfiltre', { s: 8 });
    s += `<path d="M55 118 L55 140 L140 140 L140 118" fill="none" stroke="#546e7a" stroke-width="4"/>`;
    s += R(110, 118, 90, 82, '#e3f2fd', { st: '#1565c0', sw: 2.5, r: 6 }) + R(112, 156, 86, 42, '#64b5f6', { op: 0.75 }) + R(80, 202, 150, 14, '#b0a090', { st: '#6d4c41', sw: 1.5 });
    s += R(104, 112, 102, 7, '#546e7a') + T(155, 135, 'grille anti-moustiques', { a: 'middle', s: 8, c: '#555' });
    s += `<path d="M200 130 L240 130 L240 214" fill="none" stroke="#e57373" stroke-width="4"/>` + T(246, 168, 'trop-plein\nvers noue', { s: 8.5 });
    s += R(196, 190, 16, 6, '#546e7a') + R(212, 188, 8, 12, '#ffb300', { st: '#8d6e63' }) + T(246, 200, 'robinet bas', { s: 8.5 });
    s += dim(110, 226, 200, 226, 'cuve opaque', { dy: 12 }) + T(20, 200, 'mur', { s: 8.5 }) + T(120, 84, 'couvercle fermé, ventilé', { s: 8.5 });
    s += T(235, 70, '1 mm sur 1 m² = 1 litre', { s: 8.5, b: 1 }) + T(235, 82, 'socle = 1 tonne par m³', { s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  /* ---------- 1. FÛT DE 200 L ---------- */
  FAB.push({ id: 'baril-200l', nom: 'Récupérateur sur fût de 200 L (à fabriquer)', emoji: '🪣', niveau: 'Facile', duree: '2 à 3 h', cout: '30 à 80 €', schema: null,
    resume: 'Un fût plastique alimentaire de récupération, monté sur socle et relié à la gouttière : 200 litres d’eau de pluie gratuite pour quelques dizaines d’euros.',
    dims: 'Fût Ø 57 cm × 88 cm · socle de 8 parpaings (≈ 40 cm) · robinet à 8 cm du fond · trop-plein Ø 32 à 40 mm près du haut · 200 L',
    materiel: ['1 fût plastique opaque de 200 L à ouverture totale (ex-alimentaire, jamais ayant contenu des produits chimiques)', '1 collecteur de descente de gouttière avec filtre (Ø 80 ou 100 mm)', '1 robinet laiton ou PVC 3/4″ avec 2 joints et raccord de cuve', '1 raccord de trop-plein Ø 32 à 40 mm et 1 m de tuyau', 'Grille de moustiquaire inox, quelques vis, silicone alimentaire', '8 parpaings creux de 20 × 20 × 50 cm', 'Scie cloche (Ø du robinet et du trop-plein), perceuse, niveau'],
    acheter: ['Fût 200 L de récupération (annonces, fournisseurs alimentaires, tonneaux) : 15 à 40 € · neuf 40 à 70 €.', 'Collecteur + filtre de descente : 10 à 25 €.', 'Robinet + raccords + trop-plein : 10 à 20 €.', 'Parpaings (8) : 10 à 15 €.', 'Fabriqué ≈ 30 à 80 € au total ; un récupérateur neuf de 200–300 L du commerce coûte 60 à 150 € (cuve + kit).', ACHAT_TXT],
    etapes: ['Choisir un emplacement de niveau, à moins de 1 m de la descente de gouttière, sans l’exposer plein soleil toute la journée.', 'Monter le socle de 8 parpaings en 2 couches croisées, bien de niveau : il doit supporter 200 kg.', 'Rincer le fût, le poser sur le socle puis percer le robinet à 8 cm du fond et le trop-plein 10 cm sous le bord.', 'Raccorder le collecteur-filtre sur la descente (coupée à la bonne hauteur) puis relier le tuyau au couvercle du fût.', 'Poser la grille anti-moustiques sur l’ouverture, fermer le couvercle, raccorder le trop-plein vers une noue ou un massif.', 'Tester à l’arrosoir : aucune fuite au robinet ni au trop-plein ; arroser le soir et recueillir l’eau le matin.'],
    conseils: [CALC, 'Ne jamais boire cette eau : arrosage uniquement (légumes à feuilles : arroser au pied, pas sur la plante).', 'Couvercle fermé et opaque : sans lumière, les algues et les moustiques n’apparaissent pas.', 'En hiver, vider la cuve (gel) ou laisser un espace de dilatation et ouvrir le robinet.', 'Nettoyer le filtre une fois par mois en automne (feuilles).'] });
  const ba = [GR(-30, -40, 190, 120)];
  ba.push(B(0, -10, 0, 170, 10, 250, 'stone', 0), B(30, 0, 60, 8, 8, 190, 'metal', 0), TG([34, 4, 255], 'mur', 0));
  [0, 1].forEach(i => ba.push(B(60, 6 + i * 36, 0, 66, 24, 20, 'stone', 1), B(60 + i * 40, 6, 20, 26, 66, 20, 'stone', 1)));
  ba.push(DM([135, 6, 0], [135, 6, 40], '40 cm', 1), TG([93, 30, 44], 'socle', 1));
  cyl(ba, 93, 36, 28.5, 40, 128, 2, '#2d62b8', '#3d78d8'); ba.push(AR([93, -2, 140], [93, 24, 128], 2), TG([93, 36, 134], 'A', 2));
  ba.push(B(118, 60, 48, 6, 10, 6, 'metal', 3, { o: 9000 }), TG([121, 76, 56], 'B', 3), AR([160, 90, 52], [128, 70, 52], 3));
  ba.push(B(26, 0, 140, 8, 8, 18, 'brick', 4), LN([34, 4, 150], [76, 20, 128], 4, { c: '#444', w: 5 }), TG([30, 10, 166], 'C', 4));
  ba.push({ t: 'poly', p: [[70, 12, 128.5], [116, 12, 128.5], [116, 60, 128.5], [70, 60, 128.5]], m: 'metal', s: 5, o: 9500, op: 0.5 }, TG([93, 36, 132], 'D', 5));
  ba.push(LN([121, 30, 118], [150, 30, 118], 6, { c: '#e57373', w: 5 }), LN([150, 30, 118], [150, 30, 20], 6, { c: '#e57373', w: 5 }), TG([150, 30, 70], 'E', 6), AR([150, 30, 40], [150, 30, 6], 6));
  NOTICES['baril-200l'] = {
    duree: '2 à 3 heures', personnes: '1 à 2 personnes', niveau: 'Facile',
    avant: 'Le fût plein pèse 200 kg : le socle doit être parfaitement de niveau, sur sol stable. Percez le fût plastique avec une scie cloche, jamais à la chignole sans guide : il se fendrait.',
    pieces: [{ k: 'A', nom: 'Fût plastique opaque 200 L Ø 57 cm', qte: 1, box: [57, 57, 88], m: 'glass' }, { k: 'B', nom: 'Robinet 3/4″ avec raccord de cuve', qte: 1, box: [6, 10, 6], m: 'metal' }, { k: 'C', nom: 'Collecteur-filtre de descente Ø 80/100', qte: 1, box: [8, 8, 18], m: 'brick' }, { k: 'D', nom: 'Grille moustiquaire inox', qte: 1, box: [40, 40, 0.5], m: 'metal' }, { k: 'E', nom: 'Trop-plein Ø 32–40 mm + tuyau', qte: 1, box: [4, 100, 4], m: 'dark' }, { k: 'F', nom: 'Parpaing creux 20 × 20 × 50', qte: 8, box: [50, 20, 20], m: 'stone' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis inox + silicone alimentaire', qte: 'kit' }, { ico: '🧴', nom: 'Joints', qte: 2 }],
    outils: ['🧰 Niveau', '🔩 Perceuse + scie cloche', '📏 Mètre', '🪚 Scie à métaux (descente)', '🧤 Gants'],
    etapes: [
      { titre: 'Monter le socle', texte: 'Posez 4 parpaings F à plat en un carré de 60 × 60 cm, puis 4 autres croisés par-dessus. Contrôlez le niveau dans les deux sens : un fût penché fait mal vider.', pieces: ['F × 8'], verif: 'Hauteur ≈ 40 cm, parfaitement de niveau.' },
      { titre: 'Poser le fût', texte: 'Rincez le fût A et posez-le au centre du socle, à moins d’un mètre de la descente de gouttière. Repérez l’emplacement du robinet (8 cm du fond) et du trop-plein (10 cm sous le bord).', pieces: ['A × 1'], pers: 'À deux pour le poser, même vide.' },
      { titre: 'Poser le robinet', texte: 'Percez à la scie cloche, glissez le raccord de cuve B avec ses joints, serrez à la main puis d’un quart de tour à la clé. Le robinet doit sortir de quelques centimètres du fût.', pieces: ['B × 1'], attention: 'Pas de silicone sur les filetages : utilisez le joint fourni.' },
      { titre: 'Raccorder à la descente', texte: 'Sciez la descente de gouttière à 10 cm au-dessus du couvercle, installez le collecteur-filtre C et reliez-le au fût par le tuyau.', pieces: ['C × 1'], attention: 'Faites-vous aider pour tenir la descente pendant la découpe.' },
      { titre: 'Filtrer et fermer', texte: 'Calez la grille D sous le couvercle, sur l’ouverture : elle bloque feuilles et moustiques. Le couvercle reste fermé.', pieces: ['D × 1'] },
      { titre: 'Brancher le trop-plein', texte: 'Posez le trop-plein E dans un trou de 32–40 mm, 10 cm sous le bord, et dirigez-le vers une noue, une mare ou un massif, loin des murs.', pieces: ['E × 1'], verif: 'Test à l’arrosoir : pas de fuite, l’eau excédentaire sort bien par le trop-plein.' }],
    scene: ba, fin: 'Votre fût de 200 L se remplit en une bonne pluie (10 mm sur 20 m² de toit = 200 L).'
  };

  /* ---------- 2. CUVE IBC 1000 L ---------- */
  FAB.push({ id: 'cuve-ibc-1000l', nom: 'Cuve de 1 000 L sur conteneur IBC (à fabriquer)', emoji: '🧊', niveau: 'Moyen', duree: '3 à 4 h', cout: '100 à 200 €', schema: null,
    resume: 'Un conteneur IBC (cubitainer) de récupération dans sa cage métallique, rendu opaque et raccordé à la gouttière : 1 000 litres pour l’arrosage du potager.',
    dims: 'IBC ≈ 120 × 100 × 116 cm, 1 000 L · socle de parpaings ou dalle de 130 × 110 cm, 40 à 50 cm de haut · robinet à 8 cm du fond · trop-plein Ø 50 mm',
    materiel: ['1 IBC 1 000 L en bon état, ayant contenu un produit alimentaire ou neutre (vérifier l’étiquette ; jamais d’hydrocarbures ni de produits chimiques)', 'Peinture opacifiante ou housse noire/verte (la lumière fait pousser les algues)', 'Socle : 12 à 16 parpaings pleins ou dalle béton (un IBC plein = 1 tonne)', 'Collecteur-filtre de descente, tuyau Ø 80', 'Trop-plein Ø 50 mm (raccord et tuyau), robinet à boisseau 1″ si besoin', 'Grille moustiquaire inox pour l’ouverture', 'Scie cloche, perceuse, silicone alimentaire, niveau'],
    acheter: ['IBC 1 000 L d’occasion (reconditionné ou de récupération) : 60 à 120 € · neuf 150 à 250 €.', 'Socle (parpaings) : 25 à 50 €.', 'Collecteur-filtre + tuyaux : 20 à 40 €.', 'Peinture ou housse opaque : 15 à 30 €.', 'Kit complet cuve de 1 000 L du commerce (aérienne, neuve) : 250 à 450 €.', ACHAT_TXT],
    etapes: ['Choisir un emplacement stable, près d’une descente de gouttière, avec accès pour un tuyau et un arrosoir.', 'Réaliser le socle de 40 à 50 cm de haut sur sol compacté, parfaitement de niveau.', 'Rincer l’IBC (au jet, puis 2 rinçages) et le poser à deux ou trois sur le socle.', 'Rendre l’IBC opaque : peinture spéciale plastique ou housse/bâche.', 'Percer le trop-plein et monter le collecteur-filtre sur la descente raccordée à l’ouverture.', 'Poser la grille anti-moustiques, fermer le bouchon, tester le robinet et la sortie du trop-plein.'],
    conseils: [CALC, 'À moins de 300 L de volume utile, un fût est suffisant ; à partir de 1 000 L, il faut deux surfaces de toit raccordées.', 'Dans le sud de la France, prévoyez une réserve de 1 000 L par 100 m² de potager pour un été sec.', 'L’eau n’est pas potable : pas pour la vaisselle ni le lavage des légumes crus.', 'Vérifiez que la commune ne limite pas le volume ou l’emplacement de la cuve.'] });
  const ib = [GR(-40, -40, 220, 160)];
  ib.push(B(0, -10, 0, 200, 10, 280, 'stone', 0), B(20, 0, 80, 8, 8, 200, 'metal', 0), TG([24, 4, 288], 'mur', 0));
  [0, 1, 2].forEach(r => { ib.push(B(30, 10, r * 14, 130, 110, 14, 'stone', 1, { o: r })); });
  ib.push(DM([165, 10, 0], [165, 10, 42], '≈ 45 cm', 1), TG([95, 65, 46], 'socle', 1));
  ib.push(B(35, 15, 42, 120, 100, 116, 'glass', 2, { op: 0.55 }), TG([95, 65, 162], 'A', 2), AR([95, 10, 180], [95, 40, 158], 2));
  for (const z of [62, 90, 118, 146]) ib.push(LN([35, 115, z], [155, 115, z], 2, { c: '#777', w: 0.8, o: 800 }), LN([155, 15, z], [155, 115, z], 2, { c: '#777', w: 0.8, o: 800 }));
  ib.push(B(35, 15, 42, 120, 100, 116, 'black', 3, { op: 0.8, o: 700 }), TG([95, 65, 168], 'B', 3));
  ib.push(B(18, 0, 160, 10, 10, 20, 'brick', 4), LN([24, 5, 170], [90, 40, 158], 4, { c: '#444', w: 6 }), TG([24, 8, 186], 'C', 4));
  ib.push(LN([155, 60, 150], [190, 60, 150], 5, { c: '#e57373', w: 6 }), LN([190, 60, 150], [190, 60, 20], 5, { c: '#e57373', w: 6 }), TG([190, 60, 90], 'D', 5), B(150, 70, 50, 10, 12, 8, 'metal', 5, { o: 9100 }), TG([156, 82, 60], 'E', 5));
  ib.push({ t: 'poly', p: [[70, 40, 158.5], [120, 40, 158.5], [120, 90, 158.5], [70, 90, 158.5]], m: 'metal', s: 6, o: 9500 }, TG([95, 65, 162], 'F', 6), AR([95, 65, 200], [95, 65, 170], 6));
  NOTICES['cuve-ibc-1000l'] = {
    duree: '3 à 4 heures', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'Un IBC plein pèse 1 tonne : le socle doit être sur sol compacté, en parpaings pleins posés à joints croisés (ou sur dalle). Vérifiez l’étiquette de l’IBC : il ne doit avoir contenu ni produits chimiques ni hydrocarbures.',
    pieces: [{ k: 'A', nom: 'IBC 1 000 L dans sa cage métallique', qte: 1, box: [120, 100, 116], m: 'glass' }, { k: 'B', nom: 'Peinture opacifiante ou housse noire', qte: 1, box: [60, 60, 1], m: 'black' }, { k: 'C', nom: 'Collecteur-filtre de descente', qte: 1, box: [10, 10, 20], m: 'brick' }, { k: 'D', nom: 'Trop-plein Ø 50 mm + tuyau', qte: 1, box: [5, 100, 5], m: 'dark' }, { k: 'E', nom: 'Robinet 1″', qte: 1, box: [10, 12, 8], m: 'metal' }, { k: 'F', nom: 'Grille anti-moustiques inox', qte: 1, box: [50, 50, 0.5], m: 'metal' }, { k: 'G', nom: 'Parpaing plein 20 × 20 × 50', qte: 16, box: [50, 20, 20], m: 'stone', dim: '3 couches croisées' }],
    quincaillerie: [{ ico: '🔩', nom: 'Colliers, vis inox, silicone alimentaire', qte: 'kit' }],
    outils: ['🧰 Niveau', '🔩 Perceuse + scie cloche', '🪚 Scie à métaux', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Construire le socle', texte: 'Posez 3 couches de parpaings pleins G à joints croisés : un socle de 130 × 110 cm et 45 cm de haut, parfaitement de niveau.', pieces: ['G × 16'], verif: 'Niveau dans les deux sens, sol compacté.' },
      { titre: 'Poser l’IBC', texte: 'Rincez l’IBC A deux fois à l’eau claire, puis posez-le à deux sur le socle, robinet de vidange côté jardin. Ne le déplacez plus une fois plein.', pieces: ['A × 1'], pers: 'À deux : un IBC vide pèse 50 à 60 kg.' },
      { titre: 'Le rendre opaque', texte: 'Peignez-le avec une peinture pour plastique ou enfilez la housse B : sans lumière, plus d’algues ni de moustiques.', pieces: ['B × 1'] },
      { titre: 'Raccorder la gouttière', texte: 'Sciez la descente, posez le collecteur-filtre C et reliez-le à l’ouverture de l’IBC par un tuyau Ø 80.', pieces: ['C × 1'], attention: 'Gardez 5 cm de pente minimum entre le collecteur et la cuve.' },
      { titre: 'Poser le trop-plein et le robinet', texte: 'Percez le trop-plein D (Ø 50 mm) à 10 cm sous le haut ; il part vers une noue ou un puisard. Vissez le robinet E sur la vanne de vidange du bas.', pieces: ['D × 1', 'E × 1'], verif: 'Aucun suintement après remplissage d’un tiers de cuve.' },
      { titre: 'Protéger l’ouverture', texte: 'Posez la grille F sous le bouchon d’ouverture : elle retient feuilles et insectes. Refermez le bouchon.', pieces: ['F × 1'] }],
    scene: ib, fin: 'Une pluie de 10 mm sur 100 m² de toit remplit l’IBC.'
  };

  /* ---------- 3. BATTERIE DE CUVES ---------- */
  FAB.push({ id: 'batterie-cuves', nom: 'Batterie de 3 fûts en vases communicants (à fabriquer)', emoji: '🔗', niveau: 'Moyen', duree: '4 à 5 h', cout: '90 à 200 €', schema: null,
    resume: 'Trois fûts de 200 L reliés par le bas se remplissent et se vident ensemble : 600 litres modulables, qu’on peut agrandir cuve après cuve.',
    dims: '3 fûts de 200 L (Ø 57 × 88 cm) alignés · liaisons basses Ø 32 mm à 10 cm du fond · trop-plein sur le dernier fût · robinet sur le dernier · socle 40 cm',
    materiel: ['3 fûts plastique opaques de 200 L', '2 manchons de liaison Ø 32 mm avec joints (raccords de cuve) + 1 tuyau souple de 40 cm', 'Collecteur-filtre de descente sur le premier fût', 'Robinet 3/4″ et trop-plein Ø 40 mm sur le dernier', 'Socle : 18 à 24 parpaings (un fût plein = 200 kg)', 'Grilles moustiquaires inox, silicone alimentaire', 'Scie cloche, perceuse, niveau'],
    acheter: ['3 fûts 200 L (récup.) : 45 à 120 €.', 'Raccords de liaison (2) + tuyau : 15 à 30 €.', 'Collecteur, robinet, trop-plein : 30 à 50 €.', 'Parpaings : 25 à 45 €.', 'Une batterie de 3 cuves toute faite du commerce (3 × 200–300 L) : 250 à 500 €.', ACHAT_TXT],
    etapes: ['Aligner les 3 fûts le long du mur, à moins de 1 m de la descente.', 'Monter un socle de niveau à 40 cm de haut sous les trois fûts.', 'Percer chaque fût à 10 cm du fond pour les liaisons ; poser les raccords avec joints.', 'Relier les fûts par les tuyaux, vérifier l’étanchéité à l’eau claire.', 'Raccorder le collecteur-filtre au premier fût, le trop-plein et le robinet au dernier.', 'Poser les grilles, fermer les couvercles ; tout l’ensemble se remplit à niveau égal.'],
    conseils: [CALC, 'Tous les fûts doivent être exactement au même niveau, sinon le plus bas se remplit seul.', 'Un robinet d’arrêt entre les fûts permet d’isoler une cuve pour la nettoyer.', 'En hiver, vider la batterie ou laisser les robinets ouverts pour éviter le gel.'] });
  const bat = [GR(-30, -40, 260, 120)];
  bat.push(B(0, -10, 0, 240, 10, 250, 'stone', 0), B(20, 0, 60, 8, 8, 190, 'metal', 0));
  [0, 1, 2].forEach(i => bat.push(B(10 + i * 70, 6, 0, 66, 66, 20, 'stone', 1, { o: i }), B(10 + i * 70, 6, 20, 66, 66, 20, 'stone', 1, { o: i + 3 })));
  bat.push(TG([100, 40, 44], 'socle', 1), DM([240, 6, 0], [240, 6, 40], '40 cm', 1));
  [0, 1, 2].forEach(i => { cyl(bat, 43 + i * 70, 39, 28.5, 40, 128, 2, '#2d62b8', '#3d78d8'); });
  bat.push(TG([43, 39, 134], 'A', 2), TG([113, 39, 134], 'A', 2), TG([183, 39, 134], 'A', 2));
  [0, 1].forEach(i => bat.push(LN([71 + i * 70, 60, 50], [85 + i * 70, 60, 50], 3, { c: '#444', w: 6 }), TG([78 + i * 70, 62, 56], 'B', 3)));
  bat.push(B(26, 0, 140, 8, 8, 18, 'brick', 4), LN([34, 4, 150], [43, 30, 128], 4, { c: '#444', w: 5 }), TG([30, 10, 166], 'C', 4));
  bat.push(LN([211, 39, 118], [230, 39, 118], 5, { c: '#e57373', w: 5 }), LN([230, 39, 118], [230, 39, 20], 5, { c: '#e57373', w: 5 }), TG([230, 39, 70], 'D', 5), B(205, 70, 48, 6, 10, 6, 'metal', 5, { o: 9100 }), TG([208, 84, 56], 'E', 5));
  NOTICES['batterie-cuves'] = {
    duree: '4 à 5 heures', personnes: '2 personnes', niveau: 'Moyen',
    avant: 'Les fûts communiquent par le bas : l’eau trouve son niveau dans les trois. Tous doivent donc reposer sur un socle parfaitement de niveau, à la même hauteur.',
    pieces: [{ k: 'A', nom: 'Fût plastique opaque 200 L', qte: 3, box: [57, 57, 88], m: 'glass' }, { k: 'B', nom: 'Liaison basse Ø 32 mm (2 raccords + tuyau)', qte: 2, box: [14, 3, 3], m: 'dark' }, { k: 'C', nom: 'Collecteur-filtre de descente', qte: 1, box: [8, 8, 18], m: 'brick' }, { k: 'D', nom: 'Trop-plein Ø 40 mm', qte: 1, box: [4, 100, 4], m: 'dark' }, { k: 'E', nom: 'Robinet 3/4″', qte: 1, box: [6, 10, 6], m: 'metal' }, { k: 'F', nom: 'Parpaing 20 × 20 × 50', qte: 24, box: [50, 20, 20], m: 'stone' }],
    quincaillerie: [{ ico: '🔩', nom: 'Joints, vis inox, silicone alimentaire', qte: 'kit' }],
    outils: ['🧰 Niveau', '🔩 Perceuse + scie cloche', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Monter le socle commun', texte: 'Construisez un socle de 2 couches de parpaings F sous les trois fûts, 40 cm de haut, de niveau dans les deux sens.', pieces: ['F × 24'], verif: 'Niveau contrôlé entre chaque fût.' },
      { titre: 'Poser les 3 fûts', texte: 'Posez les fûts A côte à côte, à 4 cm l’un de l’autre, ouverture vers le haut.', pieces: ['A × 3'], pers: 'À deux pour chaque fût.' },
      { titre: 'Poser les liaisons basses', texte: 'Percez chaque fût à 10 cm du fond et montez les raccords B avec joints ; reliez les fûts par le tuyau. Vérifiez à l’eau claire.', pieces: ['B × 2'], attention: 'Les trois raccords doivent être à la même hauteur.' },
      { titre: 'Raccorder la gouttière', texte: 'Montez le collecteur-filtre C sur la descente et reliez-le au premier fût par le haut.', pieces: ['C × 1'] },
      { titre: 'Trop-plein et robinet', texte: 'Sur le dernier fût, posez le trop-plein D à 10 cm sous le bord et le robinet E à 8 cm du fond.', pieces: ['D × 1', 'E × 1'] },
      { titre: 'Contrôler', texte: 'Remplissez à l’arrosoir : le niveau doit monter à la même hauteur dans les trois fûts, sans fuite aux raccords.', verif: 'Aucun suintement après 24 heures.' }],
    scene: bat, fin: 'Pour agrandir : ajoutez un fût de plus, relié en bas au dernier.'
  };

  /* ---------- 4. KIT À ACHETER SUR GOUTTIÈRE (fiche existante enrichie) ---------- */
  Object.assign(find('recup-eau'), { nom: 'Récupérateur d’eau de pluie sur gouttière (kit à acheter)', cout: '100 à 450 €', schema: null,
    dims: 'Cuve aérienne 300 à 2 000 L (plastique opaque) sur socle de 30 à 50 cm · collecteur-filtre sur descente Ø 80/100 mm · trop-plein Ø 40 à 50 mm · robinet 3/4″',
    acheter: ['Kit récupérateur de 300 à 500 L (cuve + collecteur + robinet) : 120 à 250 €.', 'Cuve aérienne de 1 000 L neuve : 250 à 450 € ; 2 000 L : 450 à 800 €.', 'Collecteur-filtre de descente seul : 10 à 30 €.', 'Pompe de surface (arrosage sous pression) : 60 à 150 €.', ACHAT_TXT], conseils: [CALC, 'Acheter plutôt qu’une cuve de récupération : garantie, couvercle ventilé, filtre intégré.'].concat(find('recup-eau').conseils || []) });
  const kit = [GR(-30, -40, 220, 140)];
  kit.push(B(0, -10, 0, 200, 10, 270, 'stone', 0), B(30, 0, 70, 8, 8, 200, 'metal', 0), TG([34, 4, 278], 'mur', 0));
  kit.push(B(70, 6, 0, 100, 60, 25, 'stone', 1), TG([120, 36, 30], 'socle', 1), DM([175, 6, 0], [175, 6, 25], '25–50 cm', 1));
  kit.push(B(75, 11, 25, 90, 50, 110, 'green', 2, { op: 0.9 }), TG([120, 36, 140], 'A', 2), AR([120, 80, 150], [120, 60, 134], 2));
  kit.push(B(27, 0, 130, 14, 14, 22, 'brick', 3), TG([34, 8, 160], 'B', 3), AR([60, 40, 160], [38, 12, 150], 3));
  kit.push(LN([40, 8, 140], [100, 24, 135], 4, { c: '#444', w: 6 }), TG([70, 16, 150], 'C', 4));
  kit.push(LN([165, 36, 120], [190, 36, 120], 5, { c: '#e57373', w: 6 }), LN([190, 36, 120], [190, 36, 20], 5, { c: '#e57373', w: 6 }), TG([190, 36, 70], 'D', 5), B(150, 70, 38, 8, 12, 8, 'metal', 6, { o: 9100 }), TG([154, 84, 50], 'E', 6));
  NOTICES['recup-eau'] = {
    duree: '3 à 4 heures', personnes: '1 à 2 personnes', niveau: 'Moyen',
    avant: 'Un kit du commerce (cuve + collecteur-filtre + robinet) simplifie tout : les perçages sont prévus et le couvercle est ventilé. Prévoyez l’emplacement avant l’achat, et comparez le prix du kit avec celui d’une cuve à fabriquer.',
    pieces: [{ k: 'A', nom: 'Cuve opaque 300 à 1 000 L avec couvercle', qte: 1, box: [90, 50, 110], m: 'green' }, { k: 'B', nom: 'Collecteur-filtre de gouttière', qte: 1, box: [14, 14, 22], m: 'brick' }, { k: 'C', nom: 'Tuyau de raccordement Ø 80', qte: 1, box: [60, 8, 8], m: 'dark' }, { k: 'D', nom: 'Trop-plein + tuyau', qte: 1, box: [5, 100, 5], m: 'dark' }, { k: 'E', nom: 'Robinet 3/4″', qte: 1, box: [8, 12, 8], m: 'metal' }, { k: 'F', nom: 'Socle (parpaings ou dalle)', qte: 1, box: [100, 60, 25], m: 'stone' }],
    quincaillerie: [{ ico: '🔩', nom: 'Vis, colliers, joints (fournis)', qte: 'kit' }],
    outils: ['🧰 Niveau', '🪚 Scie à métaux', '🔧 Clé', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Préparer le socle', texte: 'Construisez le socle F de niveau, plus large de 10 cm que la cuve, sur sol compacté : 1 m³ d’eau pèse 1 tonne.', pieces: ['F × 1'], verif: 'Niveau dans les deux sens.' },
      { titre: 'Poser la cuve', texte: 'Posez la cuve A sur le socle, à moins d’un mètre de la descente. Retirez les opercules prévus pour le robinet et le trop-plein.', pieces: ['A × 1'], pers: 'À deux : même vide, elle est encombrante.' },
      { titre: 'Poser le collecteur-filtre', texte: 'Sciez la descente à la hauteur indiquée dans la notice du collecteur B et emboîtez-le. Il filtre les feuilles et envoie l’eau vers la cuve.', pieces: ['B × 1'] },
      { titre: 'Relier à la cuve', texte: 'Raccordez le collecteur à l’entrée de la cuve par le tuyau C, avec une légère pente descendante.', pieces: ['C × 1'] },
      { titre: 'Trop-plein et robinet', texte: 'Branchez le trop-plein D vers une noue ou un puisard, loin des murs, et vissez le robinet E à 8 cm du fond.', pieces: ['D × 1', 'E × 1'], attention: 'Jamais de trop-plein vers le pied du mur.' },
      { titre: 'Tester', texte: 'Remplissez un tiers de la cuve à l’arrosoir : contrôlez les raccords et le robinet.', verif: 'Aucune fuite après 24 heures.' }],
    scene: kit, fin: 'Pour augmenter la capacité, ajoutez une seconde cuve en vases communicants (voir « Batterie de cuves »).'
  };

  /* ---------- 5. CITERNE ENTERRÉE ---------- */
  FAB.push({ id: 'citerne-enterree', nom: 'Citerne enterrée de 3 000 à 10 000 L (à acheter et faire poser)', emoji: '🕳️', niveau: 'Difficile', duree: '1 à 2 jours (pose)', cout: '1 500 à 6 000 €', schema: null,
    resume: 'Une grosse réserve enterrée, à l’abri du gel, de la lumière et de la chaleur : l’eau reste fraîche et propre. Idéale pour un grand potager ou un verger ; la pose est souvent confiée à un professionnel.',
    dims: 'Citerne PEHD 3 000 à 10 000 L (≈ Ø 1,6 m × 2 m à Ø 2 m × 3 m) · tranchée 40 cm plus large que la cuve · lit de sable de 15 à 20 cm · trop-plein vers le réseau pluvial ou une noue',
    materiel: ['Citerne enterrable PEHD, avec couvercle et regard visitable', 'Filtre de pré-filtrage (filtre à panier ou cuve de décantation)', 'Tuyau de raccordement Ø 100 mm avec pente de 2 %', 'Trop-plein siphoïde (anti-rongeurs) vers un puisard ou une noue', 'Pompe immergée ou de surface avec crépine flottante', 'Sable 0/4 (lit et remblai), gravier pour le drainage'],
    acheter: ['Citerne PEHD 3 000 L neuve : 1 000 à 2 000 € ; 5 000 L : 1 500 à 3 000 € ; 10 000 L : 2 500 à 5 000 €.', 'Filtre, trop-plein et accessoires : 200 à 500 €.', 'Pompe : 150 à 500 €.', 'Pose par un professionnel (terrassement inclus) : 800 à 2 500 €.', 'Aide : certaines communes ou agences de l’eau subventionnent les cuves de récupération (renseignez-vous).', ACHAT_TXT],
    etapes: ['Choisir l’emplacement : à plus de 3 m des fondations et des arbres, hors du passage des véhicules.', 'Terrasser une fosse de 40 cm plus large que la cuve ; tasser le fond et poser un lit de sable de 15 à 20 cm.', 'Descendre la cuve (engin de levage), la mettre de niveau et la remplir au tiers d’eau avant remblai.', 'Remblayer par couches de sable de 30 cm, en remplissant la cuve au même rythme pour équilibrer la pression.', 'Raccorder l’arrivée (avec filtre), le trop-plein à pente continue et la pompe ; poser le regard au niveau du sol.', 'Mettre en service : vérifier l’étanchéité, régler la pompe et le flotteur.'],
    conseils: [CALC, 'Interdit de boire ou de cuisiner avec cette eau sans traitement ; usage arrosage et WC selon la réglementation.', 'Faites vérifier par un professionnel si la nappe phréatique est proche : une cuve vide peut remonter (flottaison).', 'Prévoyez un regard accessible pour l’entretien et le nettoyage annuel.', 'Renseignez-vous sur la réglementation locale (déclaration, volumes, distance aux limites).'] });
  const ci = [{ t: 'ground', x0: -60, y0: -60, x1: 260, y1: 220, z: 0, s: 0, bg: 1 }];
  ci.push(B(-10, -10, -170, 240, 200, 170, 'soil', 0, { o: -100 }), DM([-20, -10, 0], [-20, -10, -170], '≈ 1,7 m', 0));
  ci.push(B(10, 20, -170, 200, 140, 15, 'insul', 1, { o: -90 }), TG([110, 90, -150], 'sable', 1), AR([110, -30, -100], [110, 15, -120], 1));
  ci.push(B(30, 30, -155, 160, 120, 110, 'green', 2, { o: -80 }), TG([110, 90, -40], 'A', 2), AR([110, 90, 40], [110, 90, -30], 2));
  ci.push(B(10, 20, -155, 20, 140, 110, 'insul', 3, { o: -70 }), B(190, 20, -155, 20, 140, 110, 'insul', 3, { o: -70 }), TG([20, 90, -90], 'B', 3));
  ci.push(B(90, 70, -45, 40, 40, 45, 'glass', 4, { o: -50 }), B(85, 65, -2, 50, 50, 2, 'metal', 4, { o: 9000 }), TG([110, 90, 4], 'C', 4));
  ci.push(LN([10, 90, -20], [-40, 90, -20], 5, { c: '#444', w: 6 }), TG([-20, 90, -4], 'D', 5), LN([210, 90, -40], [250, 90, -40], 5, { c: '#e57373', w: 6 }), TG([240, 90, -30], 'E', 5));
  NOTICES['citerne-enterree'] = {
    duree: '1 à 2 jours (pose)', personnes: 'Professionnel conseillé', niveau: 'Difficile',
    avant: 'La pose d’une citerne enterrée demande un engin de levage et un terrassement : le plus souvent, on l’achète et on la fait poser. Cette notice sert à comprendre les étapes et à contrôler le travail.',
    pieces: [{ k: 'A', nom: 'Citerne PEHD enterrable 3 000 à 10 000 L', qte: 1, box: [160, 120, 110], m: 'green' }, { k: 'B', nom: 'Sable 0/4 : lit de 15–20 cm + remblai', qte: '≈ 4 à 8 m³', box: [200, 140, 15], m: 'insul' }, { k: 'C', nom: 'Regard visitable avec tampon', qte: 1, box: [40, 40, 45], m: 'glass' }, { k: 'D', nom: 'Arrivée avec filtre Ø 100 (pente 2 %)', qte: 1, box: [50, 8, 8], m: 'dark' }, { k: 'E', nom: 'Trop-plein siphoïde', qte: 1, box: [50, 8, 8], m: 'dark' }],
    quincaillerie: [{ ico: '⚙️', nom: 'Pompe immergée ou de surface', qte: 1 }, { ico: '🌡️', nom: 'Flotteur + crépine flottante', qte: 1 }],
    outils: ['🚜 Pelleteuse (professionnel)', '🧰 Niveau laser', '📏 Mètre', '🧤 Gants'],
    etapes: [
      { titre: 'Creuser la fosse', texte: 'Terrassez une fosse plus large de 40 cm que la citerne A, à 1,70 m de profondeur environ. Évitez les racines d’arbres et la proximité des fondations.', attention: 'Étayez les parois si la fosse dépasse 1,3 m de profondeur.' },
      { titre: 'Préparer le lit de sable', texte: 'Étalez 15 à 20 cm de sable B, tassé et dressé à la règle.', pieces: ['B'], verif: 'Fond de fosse plat et horizontal.' },
      { titre: 'Poser la citerne', texte: 'Descendez la citerne A avec un engin de levage. Mettez-la de niveau, puis remplissez-la à un tiers d’eau avant le remblai.', pieces: ['A × 1'], pers: 'Ne restez jamais sous la charge.' },
      { titre: 'Remblayer par couches', texte: 'Remblayez en sable B par couches de 30 cm, en remplissant la citerne au même rythme pour équilibrer la pression.', pieces: ['B'] },
      { titre: 'Poser le regard', texte: 'Montez le regard visitable C et posez le tampon au niveau du sol : on doit pouvoir inspecter et nettoyer la cuve.', pieces: ['C × 1'] },
      { titre: 'Raccorder', texte: 'Branchez l’arrivée D avec son filtre (pente 2 %) et le trop-plein siphoïde E vers un puisard ou une noue. Installez la pompe et le flotteur.', pieces: ['D × 1', 'E × 1'], verif: 'L’eau circule sans stagner dans les tuyaux ; aucune fuite à 24 heures.' }],
    scene: ci, fin: 'Faites vérifier la pose par le professionnel qui l’a réalisée avant de la mettre en service.'
  };

  /* schémas 3D + coupe */
  const reg = (id, key) => { Schemas[key] = () => Notice.scene(NOTICES[id].scene, null, 340, 230, find(id).nom); FAB_SCHEMAS[id] = [['Vue 3D', key], ['Coupe : le chemin de l’eau', 'eauCoupe2d']]; };
  reg('baril-200l', 'baril3d'); reg('cuve-ibc-1000l', 'ibc3d'); reg('batterie-cuves', 'batterie3d'); reg('citerne-enterree', 'citerne3d');
  Schemas.kit3d = () => Notice.scene(NOTICES['recup-eau'].scene, null, 340, 230, 'Récupérateur sur gouttière');
  FAB_SCHEMAS['recup-eau'] = [['Vue 3D', 'kit3d'], ['Coupe : le chemin de l’eau', 'eauCoupe2d']];
})();
