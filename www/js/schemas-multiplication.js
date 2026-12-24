/* Schémas des méthodes de multiplication des arbres fruitiers (greffes, boutures, marcottes, drageons, stolons, stratification). */
(function () {
  const { f, open, T, EM, R, L, E, path, poly } = SV;
  const gray = '#555', BARK = '#8d6e63', WOOD = '#d7b98a', GREEN = '#66bb6a', SOIL = '#8d6e50', SKY = '#eaf4fb', RED = '#d32f2f';
  const W = 320;
  const scene = (h, label, gy) => open(W, h, label) + R(0, 0, W, gy, SKY, {}) + R(0, gy, W, h - gy, SOIL, { op: 0.6 }) + L(0, gy, W, gy, '#4e342e', 1.5);
  const arrow = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 5;
    return L(x1, y1, x2, y2, c || RED, 1.4) + poly(`${f(x2)},${f(y2)} ${f(x2 - s * Math.cos(a - 0.45))},${f(y2 - s * Math.sin(a - 0.45))} ${f(x2 - s * Math.cos(a + 0.45))},${f(y2 - s * Math.sin(a + 0.45))}`, c || RED, c || RED, 0.5);
  };
  const lab = (x, y, t, o) => T(x, y, t, Object.assign({ s: 8.5, c: '#333' }, o || {}));
  const title = t => T(6, 13, t, { s: 10.5, b: 1 });

  /* Greffe en fente : porte-greffe fendu, greffon taillé en coin, assemblage, ligature + mastic */
  Schemas.greffeFente = () => {
    let s = scene(210, 'Greffe en fente : porte-greffe, greffon, assemblage', 170); s += title('Greffe en fente');
    // 1. porte-greffe fendu
    s += R(35, 70, 20, 100, BARK) + path('M45 70 L45 108', 'none', '#3e2723', 1.6) + path('M36 70 L45 90 L54 70', WOOD, '#3e2723', 1);
    s += lab(45, 60, '1. Porte-greffe', { a: 'middle', b: 1 }) + lab(45, 190, 'recépé à 15 cm', { a: 'middle', s: 8 }) + lab(45, 201, 'fente de 3-4 cm', { a: 'middle', s: 8 });
    // 2. greffon en coin
    s += path('M130 55 L138 55 L138 110 L134 140 L130 110 Z', WOOD, '#3e2723', 1) + R(130, 55, 8, 15, '#6d4c41') + E(134, 78, 2.5, 2.5, GREEN, { st: '#2e7d32' }) + E(134, 100, 2.5, 2.5, GREEN, { st: '#2e7d32' });
    s += lab(134, 46, '2. Greffon', { a: 'middle', b: 1 }) + lab(134, 160, 'coin double de 3 cm', { a: 'middle', s: 8 }) + lab(134, 171, '2-3 yeux', { a: 'middle', s: 8 });
    // 3. assemblage
    s += R(205, 90, 20, 80, BARK) + path('M208 90 L215 140 L222 90', WOOD, '#3e2723', 1) + R(210, 40, 10, 55, WOOD, { st: '#3e2723' }) + E(215, 55, 2.5, 2.5, GREEN, { st: '#2e7d32' }) + E(215, 72, 2.5, 2.5, GREEN, { st: '#2e7d32' });
    s += R(203, 84, 24, 20, '#5d4037', { op: 0.85, r: 3 }) + L(203, 88, 227, 88, '#fdd835', 1.2) + L(203, 93, 227, 93, '#fdd835', 1.2) + L(203, 98, 227, 98, '#fdd835', 1.2);
    s += lab(215, 30, '3. Assemblage', { a: 'middle', b: 1 }) + lab(262, 80, 'mastic', { s: 8 }) + L(236, 92, 260, 80, '#888', 0.8) + lab(262, 100, 'raphia', { s: 8 }) + L(228, 93, 260, 98, '#888', 0.8);
    s += lab(236, 135, 'Les couches vertes', { s: 8 }) + lab(236, 146, 'des deux bois', { s: 8 }) + lab(236, 157, 'doivent se toucher', { s: 8 });
    s += arrow(75, 120, 105, 120, '#2e7d32') + arrow(160, 120, 188, 120, '#2e7d32');
    return s + '</svg>';
  };

  /* Greffe en écusson : incision en T, écusson, ligature */
  Schemas.greffeEcusson = () => {
    let s = scene(200, 'Greffe en écusson : incision en T, écusson, ligature', 165); s += title('Greffe en écusson (août)');
    // 1. T
    s += R(30, 40, 22, 125, BARK) + L(30, 75, 52, 75, '#3e2723', 1.6) + L(41, 75, 41, 112, '#3e2723', 1.6);
    s += lab(41, 30, '1. Incision en T', { a: 'middle', b: 1 }) + lab(41, 180, 'horizontale 1 cm', { a: 'middle', s: 8 }) + lab(41, 191, 'verticale 2,5 cm', { a: 'middle', s: 8 });
    // 2. écusson prélevé
    s += path('M110 45 L125 45 L125 125 L117.5 140 L110 125 Z', '#a1887f', '#3e2723', 0.8);
    s += E(117.5, 85, 7, 9, GREEN, { st: '#2e7d32' }) + R(116, 76, 3, 18, '#689f38');
    s += lab(117, 30, '2. Écusson', { a: 'middle', b: 1 }) + lab(117, 155, 'œil + écorce', { a: 'middle', s: 8 }) + lab(117, 166, '+ pétiole 1 cm', { a: 'middle', s: 8 });
    // 3. inséré, ligaturé
    s += R(195, 40, 22, 125, BARK) + R(198, 78, 16, 32, '#a1887f', { op: 0.9 }) + E(206, 92, 4, 5, GREEN, { st: '#2e7d32' });
    for (let i = 0; i < 5; i++) s += L(193, 70 + i * 9, 219, 66 + i * 9, '#fdd835', 1.6);
    s += L(193, 98, 219, 98, '#fdd835', 0);
    s += lab(206, 30, '3. Ligaturé', { a: 'middle', b: 1 }) + lab(235, 92, 'l’œil reste libre', { s: 8 }) + L(210, 92, 233, 90, '#888', 0.8);
    s += lab(235, 140, 'Au printemps :', { s: 8 }) + lab(235, 151, 'couper au-dessus', { s: 8 }) + lab(235, 162, 'de l’écusson (5 cm)', { s: 8 });
    s += arrow(65, 90, 98, 90, '#2e7d32') + arrow(140, 90, 180, 90, '#2e7d32');
    return s + '</svg>';
  };

  /* Greffe en couronne */
  Schemas.greffeCouronne = () => {
    let s = scene(190, 'Greffe en couronne sur branche recépée', 160); s += title('Greffe en couronne (avril-mai)');
    s += R(120, 70, 50, 90, BARK) + E(145, 70, 25, 7, WOOD, { st: '#3e2723' });
    [[-20, -12], [-8, -22], [8, -22], [20, -12]].forEach(([dx, dy], i) => { s += R(145 + dx - 3, 70 + dy * 0, 6, 0, WOOD) + path(`M${f(145 + dx)} 72 L${f(145 + dx * 1.7)} ${f(36 + Math.abs(dx) * 0.2)}`, 'none', '#6d4c41', 4) + E(145 + dx * 1.7, 36 + Math.abs(dx) * 0.2, 2.5, 3, GREEN, { st: '#2e7d32' }); });
    s += lab(195, 40, 'Greffons :', { b: 1 }) + lab(195, 51, '3 à 4 par branche', { s: 8.5 });
    s += lab(190, 92, 'Fente d’écorce de 4 cm', { s: 8.5 }) + L(168, 92, 188, 90, '#888', 0.8) + lab(190, 106, 'Greffon en biseau', { s: 8.5 }) + L(168, 106, 188, 104, '#888', 0.8) + lab(190, 120, 'Mastic sur la coupe', { s: 8.5 }) + L(168, 118, 188, 118, '#888', 0.8);
    s += lab(20, 100, 'Écorce', { s: 8.5 }) + L(50, 98, 118, 98, '#888', 0.8) + lab(20, 135, 'Bois', { s: 8.5 }) + L(40, 133, 142, 133, '#888', 0.8);
    s += lab(6, 180, 'Greffons glissés entre l’écorce et le bois, face taillée contre le bois.', { s: 8, c: gray });
    return s + '</svg>';
  };

  /* Bouture de bois dur */
  Schemas.bouture = () => {
    let s = scene(210, 'Bouture : tronçon de rameau planté', 140); s += title('Bouture de rameau (20 à 25 cm)');
    // rameau avant
    s += path('M45 20 L45 135', 'none', '#6d4c41', 6) + E(45, 41, 3, 3, GREEN, { st: '#2e7d32' }) + E(45, 70, 3, 3, GREEN, { st: '#2e7d32' }) + E(45, 100, 3, 3, GREEN, { st: '#2e7d32' });
    s += L(36, 22, 54, 22, RED, 1.5) + L(36, 138, 54, 128, RED, 1.5);
    s += lab(62, 24, 'coupe droite', { s: 8 }) + lab(62, 138, 'coupe en biais', { s: 8 }) + lab(62, 148, '(sous un œil)', { s: 8 }) + lab(62, 60, '3 à 4 yeux', { s: 8 });
    // planté
    s += R(190, 60, 80, 90, SOIL, { op: 0.9, st: '#4e342e' }) + L(190, 60, 270, 60, '#4e342e', 1.5);
    s += path('M225 30 L225 125', 'none', '#6d4c41', 6) + E(225, 36, 3, 3, GREEN, { st: '#2e7d32' }) + E(236, 48, 4, 3, GREEN, { st: '#2e7d32' }) + E(214, 46, 4, 3, GREEN, { st: '#2e7d32' });
    s += lab(232, 20, '1 œil hors de terre', { s: 8, a: 'middle' });
    for (let i = 0; i < 6; i++) { const a = -0.9 + i * 0.36; s += L(225, 124, 225 + Math.sin(a) * 18, 124 + Math.cos(a) * 14, '#efe6d2', 1.2); }
    s += lab(190, 168, 'Les 2/3 enterrés, terreau', { s: 8 }) + lab(190, 179, 'léger (sable + terreau)', { s: 8 }) + lab(190, 190, 'racines en 3 à 6 mois', { s: 8, c: '#2e7d32' });
    s += arrow(110, 100, 175, 100, '#2e7d32');
    return s + '</svg>';
  };

  /* Marcottage simple (couchage) */
  Schemas.marcotteSimple = () => {
    let s = scene(200, 'Marcottage simple : tige couchée et enterrée', 120); s += title('Marcottage simple (couchage)');
    s += R(40, 70, 12, 50, BARK) + E(46, 62, 28, 24, GREEN, { op: 0.6, st: '#2e7d32' }) + lab(46, 40, 'Plante mère', { a: 'middle', b: 1 });
    s += path('M52 100 Q100 100 130 128 Q160 140 195 128 Q220 118 240 80', 'none', '#6d4c41', 4);
    s += E(240, 74, 8, 12, GREEN, { op: 0.7, st: '#2e7d32' });
    s += L(162, 120, 162, 150, '#5d4037', 2) + L(155, 120, 169, 120, '#5d4037', 2);
    for (let i = 0; i < 5; i++) s += L(165 + i * 7, 133, 160 + i * 9, 160, '#efe6d2', 1.2);
    s += lab(140, 176, 'Racines sur la partie enterrée (10-15 cm)', { s: 8, c: '#2e7d32' });
    s += lab(172, 112, 'crochet', { s: 8 }) + lab(160, 192, 'À l’automne suivant : couper et replanter', { s: 8, c: gray });
    s += lab(240, 58, 'bout redressé', { a: 'middle', s: 8 });
    return s + '</svg>';
  };

  /* Marcottage aérien */
  Schemas.marcotteAerienne = () => {
    let s = open(W, 200, 'Marcottage aérien : manchon de sphagnum autour d’une branche') + R(0, 0, W, 200, SKY, {}); s += title('Marcottage aérien');
    s += path('M30 160 L170 110 L290 60', 'none', '#6d4c41', 9);
    s += E(100, 118, 7, 5, GREEN, { st: '#2e7d32' }) + E(250, 70, 9, 5, GREEN, { st: '#2e7d32' }) + E(280, 52, 8, 6, GREEN, { st: '#2e7d32' });
    s += E(170, 108, 32, 17, '#cfd8dc', { op: 0.7, st: '#607d8b', sw: 1.3 }) + E(170, 108, 26, 12, '#8bc34a', { op: 0.7 });
    s += L(138, 110, 202, 106, '#fdd835', 1.4);
    for (let i = 0; i < 5; i++) s += L(158 + i * 6, 112, 156 + i * 8, 134, '#efe6d2', 1.2);
    s += lab(30, 40, 'Anneau d’écorce retiré (2-3 cm)', { s: 8.5 }) + L(100, 44, 162, 100, '#888', 0.8);
    s += lab(30, 56, 'Sphagnum humide + film transparent', { s: 8.5 }) + L(100, 60, 140, 100, '#888', 0.8);
    s += lab(150, 160, 'Racines visibles à travers le film', { s: 8.5, c: '#2e7d32' }) + L(172, 130, 190, 150, '#888', 0.8);
    s += lab(8, 188, 'Sevrer en couvrant : couper sous le manchon quand la motte est pleine de racines.', { s: 7.5, c: gray });
    return s + '</svg>';
  };

  /* Marcottage en cépée (buttage) */
  Schemas.marcotteCepee = () => {
    let s = scene(200, 'Marcottage en cépée : buttage des jeunes pousses', 150); s += title('Marcottage en cépée (buttage)');
    s += E(80, 150, 45, 22, '#a47b57', { op: 0.9, st: '#5d4037' });
    [[-24, 28], [-12, 40], [0, 46], [12, 40], [24, 28]].forEach(([dx, h]) => { s += L(80 + dx * 0.5, 130, 80 + dx, 150 - 18 - h * 0.7, '#6d4c41', 3) + E(80 + dx, 150 - 22 - h * 0.7, 4, 5, GREEN, { st: '#2e7d32' }); });
    s += lab(80, 30, '1. Recéper à 5 cm,', { a: 'middle', b: 1 }) + lab(80, 42, 'puis butter à 15 cm', { a: 'middle', s: 8.5 });
    s += lab(80, 185, 'Racines sur la partie enterrée', { a: 'middle', s: 8, c: '#2e7d32' });
    for (let i = 0; i < 8; i++) s += L(60 + i * 5, 150, 58 + i * 5.4, 166, '#efe6d2', 1.2);
    s += lab(235, 30, '2. À l’automne', { a: 'middle', b: 1 }) + lab(235, 42, 'on sépare', { a: 'middle', s: 8.5 });
    [0, 1, 2].forEach(i => { const x = 195 + i * 40; s += L(x, 100, x, 150, '#6d4c41', 3) + E(x, 93, 5, 7, GREEN, { st: '#2e7d32' }); for (let j = 0; j < 4; j++) s += L(x, 150, x + (j - 1.5) * 4, 164, '#efe6d2', 1.2); });
    s += L(215, 82, 215, 168, RED, 1.2, true) + L(255, 82, 255, 168, RED, 1.2, true);
    s += lab(235, 185, 'au sécateur', { a: 'middle', s: 8 });
    return s + '</svg>';
  };

  /* Drageon */
  Schemas.drageon = () => {
    let s = scene(200, 'Drageon : séparer un rejet enraciné de la plante mère', 110); s += title('Drageons et division');
    s += R(60, 60, 14, 50, BARK) + E(67, 52, 28, 20, GREEN, { op: 0.6, st: '#2e7d32' }) + lab(67, 30, 'Plante mère', { a: 'middle', b: 1 });
    s += path('M67 120 Q120 140 190 125', 'none', '#bcaaa4', 3);
    for (let i = 0; i < 6; i++) s += L(190, 125, 184 + i * 3, 150, '#efe6d2', 1.2);
    s += L(190, 70, 190, 125, '#6d4c41', 3.5) + E(190, 64, 6, 9, GREEN, { st: '#2e7d32' });
    s += lab(205, 85, 'Drageon', { s: 8.5, b: 1 });
    // bêche
    s += R(133, 118, 4, 50, '#757575') + path('M127 168 L143 168 L140 190 L130 190 Z', '#9e9e9e', '#424242', 1) + path('M135 160 L135 170', 'none', '#424242', 1);
    s += lab(150, 180, 'Trancher net la racine,', { s: 8.5 }) + lab(150, 191, 'côté plante mère', { s: 8.5 });
    s += lab(210, 150, 'Replanter aussitôt,', { s: 8.5, c: '#2e7d32' }) + lab(210, 161, 'tige raccourcie à 20 cm', { s: 8.5, c: '#2e7d32' });
    return s + '</svg>';
  };

  /* Stolons de fraisier */
  Schemas.stolon = () => {
    let s = scene(190, 'Fraisier : stolons enracinés dans des godets', 120); s += title('Stolons de fraisier');
    s += E(50, 115, 20, 8, GREEN, { op: 0.8, st: '#2e7d32' }) + EM(48, 103, '🍓', 13) + lab(50, 80, 'Pied mère', { a: 'middle', b: 1 });
    s += path('M60 112 Q100 85 135 112', 'none', '#c62828', 1.6) + path('M135 112 Q175 85 215 112', 'none', '#c62828', 1.6);
    [135, 215].forEach(x => { s += R(x - 16, 118, 32, 36, '#6d4c41', { op: 0.85, st: '#3e2723', r: 3 }) + E(x, 113, 10, 5, GREEN, { op: 0.85, st: '#2e7d32' }); for (let i = 0; i < 4; i++) s += L(x + (i - 1.5) * 4, 118, x + (i - 1.5) * 6, 140, '#efe6d2', 1.2); s += L(x + 12, 106, x + 12, 120, '#555', 1.4); });
    s += lab(135, 168, 'Plant 1 (le meilleur)', { a: 'middle', s: 8 }) + lab(215, 168, 'Plant 2', { a: 'middle', s: 8 });
    s += lab(250, 90, 'Crochet', { s: 8 }) + L(250, 94, 227, 108, '#888', 0.8);
    s += lab(6, 184, 'Couper le stolon après enracinement (1 mois), planter en août-septembre.', { s: 8, c: gray });
    return s + '</svg>';
  };

  /* Stratification */
  Schemas.stratification = () => {
    let s = open(W, 210, 'Stratification : couches de sable et de noyaux') + R(0, 0, W, 210, '#fafafa', {}); s += title('Stratification des noyaux et des noix');
    s += path('M40 45 L40 175 L130 175 L130 45', 'none', '#546e7a', 2);
    [[0, '#e6c88f'], [1, '#c9a46a'], [2, '#e6c88f'], [3, '#c9a46a'], [4, '#e6c88f']].forEach(([i, c]) => { s += R(42, 49 + i * 25, 86, 25, c, { op: 0.9 }); });
    [1, 3].forEach(i => { for (let j = 0; j < 5; j++) s += E(52 + j * 17, 62 + i * 25, 5, 6.5, '#6d4c41', { st: '#3e2723', sw: 0.8 }); });
    s += lab(85, 38, 'Boîte aérée', { a: 'middle', s: 8.5, b: 1 });
    s += lab(138, 62, 'Sable humide', { s: 8.5 }) + lab(138, 87, 'Noyaux, noix', { s: 8.5 }) + lab(138, 112, 'Sable humide', { s: 8.5 }) + lab(138, 137, 'Noyaux, noix', { s: 8.5 }) + lab(138, 162, 'Sable humide', { s: 8.5 });
    s += E(268, 95, 26, 26, '#e3f2fd', { st: '#1976d2', sw: 1.5 }) + lab(268, 99, '3-5 °C', { a: 'middle', b: 1, c: '#1976d2' }) + lab(268, 140, '8 à 12 semaines', { a: 'middle', s: 8.5 }) + lab(268, 151, 'au frigo ou dehors', { a: 'middle', s: 8.5 }) + lab(268, 62, 'Froid humide', { a: 'middle', s: 9, b: 1 });
    s += arrow(215, 190, 275, 190, '#2e7d32') + lab(240, 200, 'radicule → semer', { a: 'middle', s: 8, c: '#2e7d32' });
    return s + '</svg>';
  };
})();
