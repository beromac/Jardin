/* Schémas de l'aquaculture et de l'hydroculture (2D, 3D). Mêmes conventions que schemas.js. */
(function () {
  const { f, open, T, EM, R, L, E, poly, path, iso, pts, box, cyl, PLAST, WOOD, SOIL, dim, arrowDefs } = SV;
  const gray = '#555', WATER = '#9ad0ec', WATER2 = '#6fb3da', DARK = '#33474f';
  const mid = { a: 'middle' };
  const arrow = (x1, y1, x2, y2, id, c) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c || '#2e7d32'}" stroke-width="2" marker-end="url(#${id})"/>`;
  const dots = (x, y, w, h, n, c) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f(x + 4 + ((i * 37) % (w - 8)))}" cy="${f(y + 4 + ((i * 53) % (h - 8)))}" r="3" fill="${c}" opacity=".8"/>`; return s; };

  /* ---- Bassin : coupe ---- */
  Schemas.bassinCoupe2d = () => {
    let s = open(320, 236, 'Coupe d’un bassin à poissons : zones, profondeur et sécurité') + arrowDefs('ba');
    s += T(160, 14, 'Coupe du bassin (3 m de large, 0,9 m de profondeur)', { a: 'middle', s: 10, b: 1 });
    s += R(10, 60, 300, 130, '#8d6e63', { op: 0.55 });
    s += poly('30,60 91,95 110,123 200,123 212,74 240,74 240,60', WATER, '#33474f', 2.5);
    s += L(30, 62, 240, 62, WATER2, 2);
    s += L(30, 67, 240, 67, '#c62828', 2, 1) + T(248, 70, 'Grille de sécurité', { s: 8, c: '#c62828' }) + T(248, 80, 'à 5 cm sous l’eau', { s: 8, c: '#c62828' });
    s += EM(110, 108, '🐟', 16) + EM(150, 100, '🐟', 14) + EM(175, 112, '🐟', 15);
    s += EM(224, 66, '🌿', 14) + EM(232, 66, '🌿', 12);
    s += R(142, 114, 24, 9, '#5d4037', { st: '#333' }) + T(154, 111, '', {}) + E(190, 119, 5, 3, '#fff', { op: 0.9, st: '#555' });
    s += T(37, 50, 'Pente douce 30°', { s: 8, c: gray }) + T(37, 41, '(sortie des animaux)', { s: 8, c: gray });
    s += T(222, 54, 'Étagère plantée 20 cm', { a: 'middle', s: 8, c: gray });
    s += T(155, 156, 'Fosse profonde 0,9 m', { a: 'middle', s: 9, c: '#14340f' });
    s += T(205, 138, 'diffuseur d’air', { s: 8, c: gray });
    s += T(100, 138, 'pompe + préfiltre', { s: 8, c: gray });
    s += dim(30, 176, 240, 176, '3 m en surface') + dim(262, 60, 262, 123, '0,9 m', { v: 1, dx: 6, a: 'start', dy: 3 });
    s += T(160, 206, 'Bâche EPDM sur feutre et lit de sable 5 cm', { a: 'middle', s: 9, c: gray });
    s += T(160, 220, 'Poissons : 3 à 5 kg par m³ au départ · jamais plus de 10 kg/m³', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  /* ---- Aquaponie à média : 3D ---- */
  Schemas.aquaMedia3d = () => {
    const P = iso(48, 78, 40); let s = open(320, 220, 'Aquaponie à bac média en 3D : cuve à poissons et deux lits de culture') + arrowDefs('aq');
    s += box(P, 0, 0, 0, 1, 1.2, 1, PLAST);
    s += poly(pts(P, [[0.05, 0.05, 1], [0.95, 0.05, 1], [0.95, 1.15, 1], [0.05, 1.15, 1]]), WATER, '#33474f', 0.5);
    const bed = x0 => {
      let b = '';
      [[0.05, 0.05], [x0 + 1.1, 0.05], [0.05, 1.05], [x0 + 1.1, 1.05]].slice(0, 4).forEach(([lx, ly]) => { /* pieds */ });
      for (const [lx, ly] of [[x0 + 0.05, 0.05], [x0 + 1.05, 0.05], [x0 + 0.05, 1.1], [x0 + 1.05, 1.1]]) b += box(P, lx, ly, 0, 0.06, 0.06, 0.7, WOOD);
      b += box(P, x0, 0, 0.7, 1.15, 1.2, 0.3, PLAST);
      b += poly(pts(P, [[x0 + 0.04, 0.04, 1], [x0 + 1.11, 0.04, 1], [x0 + 1.11, 1.16, 1], [x0 + 0.04, 1.16, 1]]), '#c9a56a', '#8d6e63', 0.5);
      return b;
    };
    s += bed(1.3) + bed(2.5);
    for (const [x, y, e] of [[1.5, 0.3, '🥬'], [1.9, 0.5, '🌿'], [1.6, 0.9, '🥬'], [2.1, 0.9, '🍅'], [2.7, 0.3, '🌿'], [3.1, 0.5, '🍅'], [2.8, 0.9, '🥬'], [3.2, 0.9, '🫑']]) { const p = P(x, y, 1.15); s += EM(p[0], p[1] - 4, e, 14); }
    const fp = P(0.5, 0.6, 1); s += EM(fp[0] - 10, fp[1], '🐟', 13) + EM(fp[0] + 8, fp[1] + 3, '🐟', 11);
    const a = P(0.95, 0.3, 0.9), b = P(1.3, 0.3, 1.1); s += arrow(a[0], a[1], b[0], b[1] - 12, 'aq');
    s += T(30, 28, 'Cuve IBC 1 000 L', { s: 9, b: 1 }) + T(30, 39, 'poissons', { s: 9, c: gray });
    s += T(168, 30, '2 lits de culture 30 cm', { s: 9, b: 1 }) + T(168, 41, 'billes d’argile + plantes', { s: 9, c: gray });
    s += T(160, 192, 'Emprise 1,2 × 3,4 m · lits à 1,0 m du sol · pompe 1 000 L/h', { a: 'middle', s: 9, c: gray });
    s += T(160, 206, 'Flèche verte : l’eau monte aux lits, puis retourne par gravité', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  /* ---- Aquaponie : coupe avec siphon ---- */
  Schemas.aquaMedia2d = () => {
    let s = open(320, 252, 'Coupe d’une aquaponie à bac média : pompe, siphon, retour') + arrowDefs('am');
    s += T(160, 14, 'Le trajet de l’eau', { a: 'middle', s: 10, b: 1 });
    s += R(14, 140, 88, 80, WATER, { st: DARK, sw: 3 }) + EM(44, 190, '🐟', 16) + EM(74, 170, '🐟', 14);
    s += T(58, 232, 'Cuve poissons 1 000 L', { a: 'middle', s: 9, c: gray });
    s += R(150, 70, 140, 50, '#e8d8b2', { st: DARK, sw: 3 }); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) s += `<circle cx="${156 + i * 11.5 + (j % 2) * 5}" cy="${80 + j * 11}" r="4" fill="#d9a45b" stroke="#a9732f" stroke-width=".6"/>`;
    s += L(150, 66, 150, 120, '#222', 3) + L(290, 66, 290, 120, '#222', 3);
    s += EM(185, 56, '🥬', 16) + EM(225, 54, '🍅', 16) + EM(262, 56, '🌿', 16);
    s += L(190, 120, 190, 132, '#555', 6) + R(184, 132, 12, 6, '#555');
    s += L(255, 82, 255, 128, '#c62828', 6, 0) + E(255, 82, 10, 7, 'none', { st: '#c62828', sw: 2 });
    s += T(262, 144, 'siphon à cloche', { s: 8, c: '#c62828' });
    s += L(150, 73, 290, 73, WATER2, 1.5, 1) + T(220, 32, '- - - niveau max : 5 cm sous le média', { a: 'middle', s: 8, c: gray });
    s += L(70, 170, 70, 100, '#2e7d32', 2) + L(70, 100, 160, 100, '#2e7d32', 2);
    s += arrow(120, 100, 148, 100, 'am') + T(44, 120, 'pompe', { a: 'end', s: 9, b: 1 }) + T(44, 131, '↑ 1 000 L/h', { a: 'end', s: 8, c: gray });
    s += L(190, 138, 190, 178, '#1976d2', 2) + L(190, 178, 102, 178, '#1976d2', 2) + arrow(150, 178, 104, 178, 'am', '#1976d2');
    s += T(210, 164, 'retour par gravité', { s: 9, c: '#1976d2' }) + T(210, 175, 'tuyau 40 mm', { s: 8, c: gray });
    s += dim(300, 70, 300, 120, '30', { v: 1, dx: 4, a: 'start', dy: 3 });
    s += T(190, 244, 'Flux et reflux : le lit se remplit, puis se vide d’un coup (oxygénation)', { a: 'middle', s: 8, c: gray });
    return s + '</svg>';
  };

  /* ---- Cycle de l'azote ---- */
  Schemas.cycleAzote2d = () => {
    let s = open(320, 226, 'Le cycle de l’azote en aquaponie') + arrowDefs('cz');
    const node = (x, y, w, h, t1, t2, fill) => R(x, y, w, h, fill, { st: '#546e7a', sw: 1.5, r: 8 }) + T(x + w / 2, y + 15, t1, { a: 'middle', s: 10, b: 1 }) + T(x + w / 2, y + 28, t2, { a: 'middle', s: 8, c: gray });
    s += node(10, 20, 88, 38, '🐟 Poissons', 'déjections', '#b3e5fc') + node(116, 20, 88, 38, 'Ammoniac NH₃', 'toxique', '#ffcdd2');
    s += node(222, 20, 88, 38, 'Nitrites NO₂⁻', 'toxiques', '#ffe0b2') + node(222, 100, 88, 38, 'Nitrates NO₃⁻', 'engrais', '#dcedc8');
    s += node(116, 100, 88, 38, '🌱 Plantes', 'absorbent', '#c8e6c9') + node(10, 100, 88, 38, 'Eau propre', 'retour aux poissons', '#e1f5fe');
    s += arrow(98, 39, 114, 39, 'cz') + arrow(204, 39, 220, 39, 'cz') + arrow(266, 58, 266, 98, 'cz') + arrow(220, 119, 206, 119, 'cz') + arrow(114, 119, 100, 119, 'cz') + arrow(54, 98, 54, 60, 'cz');
    s += T(210, 78, 'Nitrosomonas', { a: 'end', s: 8, c: '#bf360c' }) + T(272, 80, 'Nitrobacter', { s: 8, c: '#bf360c' });
    s += T(160, 168, '1. Les bactéries transforment l’ammoniac en nitrites puis en nitrates.', { a: 'middle', s: 9, c: gray });
    s += T(160, 182, '2. Les plantes absorbent les nitrates : l’eau est épurée.', { a: 'middle', s: 9, c: gray });
    s += T(160, 196, '3. Cyclage de démarrage : 4 à 6 semaines.', { a: 'middle', s: 9, c: gray });
    s += T(160, 212, 'Cibles : NH₃ 0 · NO₂ 0 · NO₃ 5 à 150 mg/L · pH 6,5 à 7,0', { a: 'middle', s: 9, b: 1 });
    return s + '</svg>';
  };

  /* ---- NFT ---- */
  Schemas.nft3d = () => {
    const P = iso(240, 44, 34); let s = open(320, 206, 'Table hydroponique NFT en 3D : 4 gouttières inclinées et bac de récupération') + arrowDefs('nf');
    const zh = 1.1, zl = 0.98;
    for (const x of [0.02, 0.98]) s += box(P, x, 0.0, 0, 0.05, 0.05, zh, WOOD) + box(P, x, 3.0, 0, 0.05, 0.05, zl, WOOD);
    for (let i = 0; i < 4; i++) {
      const x = 0.1 + i * 0.25;
      s += poly(pts(P, [[x, 0, zh], [x + 0.1, 0, zh], [x + 0.1, 3, zl], [x, 3, zl]]), '#eceff1', '#78909c', 0.8);
      s += poly(pts(P, [[x + 0.1, 0, zh], [x + 0.1, 3, zl], [x + 0.1, 3, zl - 0.07], [x + 0.1, 0, zh - 0.07]]), '#b0bec5', '#78909c', 0.5);
      for (let j = 0; j < 4; j++) { const p = P(x + 0.05, 0.35 + j * 0.78, zh - (zh - zl) * (0.35 + j * 0.78) / 3 + 0.02); s += EM(p[0], p[1] - 5, j % 2 ? '🌿' : '🥬', 12); }
    }
    s += box(P, 0.1, 3.1, 0, 0.9, 0.6, 0.5, PLAST);
    const a = P(0.1, 3.3, 0.35), b = P(-0.2, 0.1, 1.15); s += L(a[0], a[1], b[0], b[1], '#2e7d32', 2, 1) + arrow(b[0] + 3, b[1] + 8, b[0], b[1] - 4, 'nf');
    s += T(10, 14, 'Tuyau d’alimentation (flèche = sens du flux)', { s: 9, c: gray }) + T(10, 26, '1–2 L/min par gouttière', { s: 8, c: gray });
    s += T(215, 150, 'Bac 40 L + pompe', { s: 9, c: gray }) + T(215, 162, 'solution nutritive', { s: 8, c: gray });
    s += T(160, 178, 'Gouttières de 3 m espacées de 25 cm · pente 1 à 2 % (dessin exagéré)', { a: 'middle', s: 9, c: gray });
    s += T(160, 192, 'Hauteur de travail 90 cm · 12 plants par gouttière = 48', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };
  Schemas.nft2d = () => {
    let s = open(320, 290, 'Table NFT : coupe latérale, coupe d’une gouttière et plan des trous') + arrowDefs('n2');
    s += T(110, 14, 'Coupe latérale', { a: 'middle', s: 10, b: 1 }) + T(262, 14, 'Une gouttière', { a: 'middle', s: 10, b: 1 });
    s += L(40, 60, 200, 72, '#546e7a', 6) + L(50, 60, 50, 150, '#8d6e63', 4) + L(190, 72, 190, 150, '#8d6e63', 4);
    for (const x of [60, 85, 110, 135, 160, 185]) { const y = 60 + (x - 40) * 12 / 160; s += L(x, y, x, y - 8, '#2e7d32', 2) + EM(x, y - 14, '🌿', 12); }
    s += R(120, 124, 100, 28, WATER, { st: DARK, sw: 2 }) + T(170, 142, 'bac 40 L', { a: 'middle', s: 9 });
    s += arrow(48, 44, 84, 52, 'n2') + T(40, 34, 'flux', { s: 9, c: '#2e7d32' });
    s += dim(60, 106, 200, 106, '3 m') + T(110, 88, 'pente 1–2 % (3 à 6 cm)', { a: 'middle', s: 8, c: '#c62828' });
    s += dim(24, 60, 24, 150, '90 cm', { v: 1, dx: 4, a: 'start', dy: 3 });
    s += R(235, 46, 54, 36, '#eceff1', { st: '#546e7a', sw: 2 }) + R(237, 76, 50, 4, WATER2) + R(256, 28, 14, 24, '#e6ee9c', { st: '#8d6e63' }) + EM(263, 32, '🥬', 14);
    s += L(263, 52, 263, 78, '#bf8a4a', 1.5) + L(258, 52, 255, 74, '#bf8a4a', 1) + L(268, 52, 272, 74, '#bf8a4a', 1);
    s += T(262, 98, 'largeur 10 cm', { a: 'middle', s: 8, c: gray }) + T(262, 109, 'film d’eau 1 cm', { a: 'middle', s: 8, c: gray });
    s += T(160, 184, 'Vue du dessus d’une gouttière', { a: 'middle', s: 10, b: 1 });
    s += R(20, 194, 270, 18, '#eceff1', { st: '#546e7a', sw: 1.5 });
    for (let i = 0; i < 12; i++) s += E(36 + i * 22, 203, 6, 6, '#e6ee9c', { st: '#8d6e63' });
    s += dim(36, 224, 58, 224, '25 cm');
    s += T(160, 246, '12 trous de 5 cm tous les 25 cm = 12 plants par gouttière', { a: 'middle', s: 9, c: gray });
    s += T(160, 260, '4 gouttières × 12 = 48 plants', { a: 'middle', s: 9, b: 1 });
    s += T(160, 276, 'EC : herbes 0,8–1,2 · salades 1,2–1,8 mS/cm · pH 5,8 à 6,3', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  /* ---- Radeau (DWC) ---- */
  Schemas.dwc3d = () => {
    const P = iso(160, 54, 90); let s = open(320, 232, 'Bac à radeau en 3D : bac, radeau percé et diffuseur d’air');
    s += box(P, 0, 0, 0, 1.2, 1.2, 0.25, WOOD);
    s += poly(pts(P, [[0.04, 0.04, 0.25], [1.16, 0.04, 0.25], [1.16, 1.16, 0.25], [0.04, 1.16, 0.25]]), WATER, '#33474f', 0.5);
    s += poly(pts(P, [[0.06, 0.06, 0.27], [1.14, 0.06, 0.27], [1.14, 1.14, 0.27], [0.06, 1.14, 0.27]]), '#f5f5f5', '#9e9e9e', 0.8);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const p = P(0.2 + i * 0.27, 0.2 + j * 0.27, 0.27); s += E(p[0], p[1], 4, 2, '#78909c') + EM(p[0], p[1] - 5, (i + j) % 2 ? '🥬' : '🌿', 12); }
    const a = P(1.2, 1.1, 0.1);
    s += box(P, 1.35, 1.0, 0, 0.2, 0.2, 0.15, PLAST) + L(a[0], a[1], a[0] + 12, a[1] + 6, '#555', 2);
    s += T(160, 188, 'Bac 1,2 × 1,2 m, hauteur 25 cm (eau : 20 cm ≈ 290 L)', { a: 'middle', s: 9, c: gray });
    s += T(160, 202, 'Radeau de polystyrène 3 cm : 36 trous de 5 cm à 20 cm', { a: 'middle', s: 9, c: gray });
    s += T(160, 216, 'Diffuseur d’air au fond · pompe à air 5–10 W', { a: 'middle', s: 9, c: gray });
    s += T(240, 70, 'Pompe', { s: 9, b: 1 }) + T(240, 81, 'à air', { s: 9, c: gray });
    return s + '</svg>';
  };
  Schemas.dwc2d = () => {
    let s = open(320, 236, 'Coupe d’un bac à radeau : radeau, paniers, racines et bulles');
    s += T(160, 14, 'Coupe du bac', { a: 'middle', s: 10, b: 1 });
    s += R(30, 60, 240, 100, WATER, { st: DARK, sw: 4 }) + R(30, 60, 240, 20, '#fff', { op: 0.001 });
    s += R(30, 54, 240, 12, '#f5f5f5', { st: '#9e9e9e', sw: 1.5 });
    for (const x of [60, 110, 160, 210]) { s += R(x - 8, 50, 16, 20, '#bf8a4a', { st: '#6d4c41' }) + EM(x, 38, '🥬', 16); for (const d of [-6, 0, 6]) s += L(x + d, 70, x + d * 1.6, 112, '#fafafa', 1.2); }
    for (const x of [150, 170]) s += `<circle cx="${x}" cy="150" r="2.5" fill="#fff" stroke="#546e7a"/><circle cx="${x + 5}" cy="132" r="3" fill="#fff" stroke="#546e7a"/><circle cx="${x - 4}" cy="118" r="2" fill="#fff" stroke="#546e7a"/>`;
    s += R(150, 154, 30, 6, '#78909c') + L(215, 150, 258, 150, '#555', 3) + T(150, 174, 'diffuseur d’air', { s: 8, c: gray });
    s += R(258, 140, 28, 20, '#78909c', { st: '#37474f' }) + T(272, 174, 'pompe à air', { a: 'middle', s: 8, c: gray });
    s += dim(30, 192, 270, 192, '1,2 m') + dim(286, 60, 286, 160, '25 cm', { v: 1, dx: 5, a: 'start', dy: 3 });
    s += dim(60, 208, 110, 208, '20 cm');
    s += T(160, 228, 'Racines blanches dans l’eau aérée · le bas du cube touche l’eau', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  /* ---- Kratky ---- */
  Schemas.kratky2d = () => {
    let s = open(320, 236, 'Hydroponie Kratky : le niveau baisse et laisse une lame d’air aux racines');
    s += T(160, 14, 'Une plante sur 5 semaines, sans pompe', { a: 'middle', s: 10, b: 1 });
    const etats = [[20, 'Semaine 0', 22, 0.85], [115, 'Semaine 3', 40, 0.55], [210, 'Semaine 5', 58, 0.35]];
    for (const [x0, t, lame, niv] of etats) {
      s += R(x0, 70, 90, 100, '#cfd8dc', { st: DARK, sw: 3 });
      s += R(x0 + 3, 70 + 100 * (1 - niv), 84, 100 * niv - 3, WATER);
      s += R(x0 - 4, 62, 98, 8, '#eceff1', { st: '#78909c', sw: 1.5 }) + R(x0 + 36, 56, 18, 16, '#bf8a4a', { st: '#6d4c41' }) + EM(x0 + 45, 44, '🥬', 20 + (x0 - 20) / 20);
      for (const d of [-6, 0, 6]) s += L(x0 + 45 + d, 72, x0 + 45 + d * 1.5, 72 + 100 * (1 - niv) + 30 * niv, '#fafafa', 1.2);
      s += T(x0 + 45, 190, t, { a: 'middle', s: 9, b: 1 });
      s += T(x0 + 45, 202, 'niveau ' + Math.round(niv * 100) + ' %', { a: 'middle', s: 8, c: gray });
    }
    s += T(160, 222, 'Lame d’air = racines hautes respirent · racines basses boivent', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  /* ---- Tour verticale ---- */
  Schemas.tour3d = () => {
    const P = iso(160, 150, 62); let s = open(320, 236, 'Tour hydroponique verticale en 3D') + arrowDefs('t3');
    s += box(P, -0.3, -0.3, 0, 0.6, 0.6, 0.25, PLAST);
    s += cyl(P, 0, 0, 0.25, 1.85, 0.16, ['#f5f5f5', '#cfd8dc', '#b0bec5']);
    for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) {
      const z = 0.5 + i * 0.22, a = Math.PI / 4 + (k + (i % 2) * 0.5) * (2 * Math.PI / 5) * 0.8;
      const p = P(0.16 * Math.cos(a), 0.16 * Math.sin(a), z);
      s += EM(p[0], p[1] - 5, ['🌿', '🥬', '🌱'][(i + k) % 3], 12);
    }
    const top = P(0, 0, 1.95); s += arrow(top[0] - 36, top[1] - 4, top[0] - 4, top[1] + 4, 't3') + T(top[0] - 40, top[1] - 8, 'solution (pompe)', { a: 'end', s: 9, c: gray });
    s += T(200, 168, 'Bac 40 L + pompe', { s: 9, c: gray });
    s += T(160, 222, '6 étages × 5 pots · 30 plants sur 0,36 m² · hauteur 1,6 m', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };
  Schemas.tour2d = () => {
    let s = open(320, 260, 'Tour hydroponique : coupe, étages et vue de dessus') + arrowDefs('t2');
    s += T(90, 14, 'Coupe', { a: 'middle', s: 10, b: 1 }) + T(250, 14, 'Vue de dessus', { a: 'middle', s: 10, b: 1 });
    s += R(72, 30, 36, 170, '#eceff1', { st: '#546e7a', sw: 2 });
    for (let i = 0; i < 6; i++) { const y = 46 + i * 24; s += R(60, y, 12, 8, '#bf8a4a', { st: '#6d4c41' }) + R(108, y, 12, 8, '#bf8a4a', { st: '#6d4c41' }) + EM(54, y - 4, '🌿', 11) + EM(126, y - 4, '🥬', 11); }
    s += L(90, 210, 90, 34, '#1976d2', 2, 1) + arrow(90, 70, 90, 100, 't2', '#1976d2');
    s += R(44, 200, 92, 34, WATER, { st: DARK, sw: 3 }) + T(90, 222, 'bac 40 L', { a: 'middle', s: 9 });
    s += dim(30, 30, 30, 200, '', { v: 1 }) + T(2, 118, '1,6 m', { s: 9, c: '#555' }) + dim(150, 46, 150, 70, '22 cm', { v: 1, dx: 4, a: 'start', dy: 3 });
    s += `<circle cx="250" cy="100" r="46" fill="#fff" stroke="#546e7a" stroke-width="2"/><circle cx="250" cy="100" r="22" fill="#eceff1" stroke="#546e7a" stroke-width="2"/>`;
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; s += E(250 + 34 * Math.cos(a), 100 + 34 * Math.sin(a), 8, 8, '#e6ee9c', { st: '#8d6e63' }); s += L(250 + 22 * Math.cos(a), 100 + 22 * Math.sin(a), 250 + 26 * Math.cos(a), 100 + 26 * Math.sin(a), '#8d6e63', 1); }
    s += T(250, 166, '5 trous par étage', { a: 'middle', s: 9, c: gray }) + T(250, 178, 'tous les 72°', { a: 'middle', s: 9, c: gray });
    s += T(160, 252, 'Pots inclinés de 20° · 6 étages tous les 22 cm · rotation hebdomadaire d’un quart de tour', { a: 'middle', s: 8, c: gray });
    return s + '</svg>';
  };

  /* ---- Jardin panaché : plan d'ensemble ---- */
  Schemas.mixte2d = () => {
    let s = open(320, 244, 'Plan d’un jardin panaché : planches, carrés, bassin, aquaponie, hydroponie');
    s += T(160, 14, 'Jardin panaché : terre + eau (10 × 12 m)', { a: 'middle', s: 10, b: 1 });
    s += R(14, 24, 292, 186, '#e9dcc0', { st: '#8a9a80', sw: 1.5, dash: 1 });
    for (let i = 0; i < 3; i++) s += R(24 + i * 38, 34, 28, 100, '#a5d6a7', { st: '#5d4037', sw: 1.5, r: 3 }) + EM(38 + i * 38, 62, ['🥔', '🫘', '🥕'][i], 16);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += R(140 + i * 36, 34 + j * 36, 30, 30, '#c5e1a5', { st: '#5d4037', sw: 1.5, r: 2 }) + EM(155 + i * 36, 52 + j * 36, ['🥗', '🌿', '🍓', '🌸'][i * 2 + j], 15);
    s += E(262, 62, 30, 20, WATER, { st: DARK, sw: 2 }) + EM(255, 62, '🐟', 14) + T(262, 96, 'bassin', { a: 'middle', s: 8, c: gray });
    s += R(24, 150, 96, 34, '#cfd8dc', { st: DARK, sw: 1.5 }) + EM(48, 167, '🐟', 12) + EM(80, 163, '🥬', 14) + EM(104, 163, '🍅', 14) + T(72, 198, 'aquaponie', { a: 'middle', s: 8, c: gray });
    s += R(140, 150, 70, 24, '#eceff1', { st: '#546e7a', sw: 1.5 }) + EM(160, 162, '🌿', 12) + EM(190, 162, '🥬', 12) + T(175, 186, 'NFT', { a: 'middle', s: 8, c: gray });
    s += R(228, 148, 22, 22, '#f5f5f5', { st: '#546e7a', sw: 1.5 }) + EM(239, 159, '🗼', 14) + T(239, 182, 'tour', { a: 'middle', s: 8, c: gray });
    s += R(262, 148, 30, 22, '#f5f5f5', { st: '#546e7a', sw: 1.5 }) + EM(277, 159, '🥬', 12) + T(277, 182, 'radeau', { a: 'middle', s: 8, c: gray });
    s += L(230, 78, 130, 148, '#1976d2', 1.5, 1) + T(176, 124, 'eau fertile', { s: 8, c: '#1976d2' }) + T(176, 134, 'vers les planches', { s: 8, c: '#1976d2' });
    s += T(160, 226, 'Terre : grandes cultures · eau : salades, herbes, poissons · l’eau circule entre les deux', { a: 'middle', s: 8, c: gray });
    return s + '</svg>';
  };
})();
