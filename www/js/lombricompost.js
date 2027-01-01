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

  /* ---------- Option sur la carte de planche ---------- */
  const oldCard = Views.bedCard;
  Views.bedCard = function (g, b, UI) {
    const h = oldCard.call(this, g, b, UI); const gid = esc(g.id), bid = esc(b.id), n = b.lombri || 0;
    const blk = `<div class="small" style="margin-top:6px">🪱 <b>Lombricompost</b> : ${n ? `${n} poste${n > 1 ? 's' : ''} dans cette planche` : 'non'}
      <button class="btn small" data-act="lombri-toggle" data-gid="${gid}" data-bid="${bid}" data-op="${n ? 'off' : 'on'}">${n ? 'Retirer' : 'Ajouter'}</button>${n ? `<button class="btn small" data-act="lombri-toggle" data-gid="${gid}" data-bid="${bid}" data-op="dec" aria-label="Moins">−</button><button class="btn small" data-act="lombri-toggle" data-gid="${gid}" data-bid="${bid}" data-op="inc" aria-label="Plus">+</button>` : ''}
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
