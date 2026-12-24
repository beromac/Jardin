/* Schémas de construction détaillés : pyramide à étages, totem (tour), espalier, allées, carré surélevé (pièces et débit).
   Mêmes conventions que schemas.js (SV : isométrie, cotes, fond clair). Étend l'objet Schemas. */
(function () {
  const { f, open, T, EM, R, L, E, poly, path, iso, pts, box, cyl, ring, WOOD, STONE, SOIL, PLAST, dim } = SV;
  const mid = { a: 'middle' };
  const gray = '#555';

  /* points régulièrement répartis sur le périmètre d'un carré centré (cx, cy) de demi-côté h */
  function squarePts(cx, cy, h, n) {
    const per = 8 * h, o = [];
    for (let i = 0; i < n; i++) {
      let t = (i + 0.5) * per / n, side = Math.floor(t / (2 * h)), u = t - side * 2 * h - h;
      o.push(side === 0 ? [cx + u, cy - h] : side === 1 ? [cx + h, cy + u] : side === 2 ? [cx - u, cy + h] : [cx - h, cy - u]);
    }
    return o;
  }

  Schemas.pyramide3d = () => {
    const P = iso(160, 60, 88); let s = open(320, 205, 'Pyramide de fraisiers à 3 étages en 3D');
    const tiers = [[0, 1.2, 0], [0.2, 0.8, 0.25], [0.4, 0.4, 0.5]];
    tiers.forEach(([o, w, z], i) => {
      s += box(P, o, o, z, w, w, 0.25, WOOD);
      const a = o + 0.04, b = o + w - 0.04;
      s += poly(pts(P, [[a, a, z + 0.25], [b, a, z + 0.25], [b, b, z + 0.25], [a, b, z + 0.25]]), '#6d4c41', '#3e2f20', 0.5);
    });
    const spots = [];
    const ringPts = (o, w, z, n) => squarePts(o + w / 2, o + w / 2, w / 2 - 0.1, n).forEach(([x, y]) => spots.push([x, y, z]));
    ringPts(0, 1.2, 0.25, 16); ringPts(0.2, 0.8, 0.5, 10); ringPts(0.4, 0.4, 0.75, 4);
    spots.sort((a, b) => (a[0] + a[1] + a[2] * 0.01) - (b[0] + b[1] + b[2] * 0.01)).forEach(([x, y, z]) => { const p = P(x, y, z); s += EM(p[0], p[1] - 5, '🍓', 12); });
    s += T(160, 186, 'Base 1,2 × 1,2 m · 3 étages de 25 cm · hauteur 75 cm', { a: 'middle', s: 9, c: gray });
    s += T(160, 198, '30 fraisiers : 16 + 10 + 4, un tous les 25 cm', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  Schemas.pyramide2d = () => {
    let s = open(320, 250, 'Pyramide de fraisiers : plan et coupe cotés');
    const k = 100, x0 = 22, y0 = 40; // dessus : 1,2 m = 120 px
    s += T(x0 + 60, 14, 'Vue du dessus', { a: 'middle', s: 10, b: 1 }) + T(235, 14, 'Coupe', { a: 'middle', s: 10, b: 1 });
    [[0, 1.2, '#c9a56a'], [0.2, 0.8, '#b98f55'], [0.4, 0.4, '#9c7743']].forEach(([o, w, c]) => { s += R(x0 + o * k, y0 + o * k, w * k, w * k, c, { st: '#5d4037', sw: 1.2 }); });
    [[0.0, 1.2, 16, 0.1], [0.2, 0.8, 10, 0.1], [0.4, 0.4, 4, 0.1]].forEach(([o, w, n, ins]) => squarePts(x0 + (o + w / 2) * k, y0 + (o + w / 2) * k, (w / 2 - ins) * k, n).forEach(([x, y]) => { s += E(x, y, 3.6, 3.6, '#e53935', { st: '#7f1d1d', sw: 0.6 }); }));
    s += dim(x0, y0 - 8, x0 + 1.2 * k, y0 - 8, '1,2 m') + dim(x0 + 0.2 * k, y0 + 1.2 * k + 10, x0 + 1.0 * k, y0 + 1.2 * k + 10, '0,8 m') + dim(x0 + 0.4 * k, y0 + 1.2 * k + 24, x0 + 0.8 * k, y0 + 1.2 * k + 24, '0,4 m');
    // coupe : 3 étages de 25 cm, largeurs 120/80/40 (échelle 100 px/m, hauteur x1)
    const cx = 235, gy = 140;
    [[1.2, 0], [0.8, 1], [0.4, 2]].forEach(([w, i]) => { s += R(cx - w * k / 2, gy - (i + 1) * 25, w * k, 25, '#d9b77e', { st: '#5d4037', sw: 1 }) + R(cx - w * k / 2 + 3, gy - (i + 1) * 25 + 3, w * k - 6, 19, '#6d4c41'); });
    s += L(cx - 70, gy, cx + 70, gy, '#795548', 1.5);
    [[-52, 0], [-30, 1], [-12, 2], [12, 2], [30, 1], [52, 0]].forEach(([dx, i]) => { s += EM(cx + dx, gy - (i + 1) * 25 - 5, '🍓', 12); });
    s += dim(cx + 70, gy, cx + 70, gy - 75, '75 cm', { v: 1 });
    s += dim(cx - 60, gy + 12, cx + 60, gy + 12, '1,2 m');
    s += T(235, gy - 98, '25 cm par étage', { a: 'middle', s: 9, c: gray });
    s += T(160, 208, 'Chaque cadre : 4 planches de 25 cm de haut, vissées sur 4 tasseaux d’angle.', mid && { a: 'middle', s: 9, c: gray });
    s += T(160, 221, 'Cadre 1 : 4 × 1,2 m · Cadre 2 : 4 × 0,8 m · Cadre 3 : 4 × 0,4 m', { a: 'middle', s: 9, c: gray });
    s += T(160, 234, 'Volume de terre : environ 560 L (0,36 + 0,16 + 0,04 m³)', { a: 'middle', s: 9, c: gray });
    return s + '</svg>';
  };

  Schemas.totem3d = () => {
    const P = iso(160, 138, 92); let s = open(320, 215, 'Totem de culture en grillage en 3D');
    const r = 0.2, H = 1.2;
    s += E(160, 138 + 6, 34, 15, '#9e9e9e', { op: 1 });
    s += cyl(P, 0, 0, 0, H, r, PLAST, '#6d4c41');
    s += E(P(0, 0, H)[0], P(0, 0, H)[1], 3.5, 2, '#9fb4c7', { st: '#455a64', sw: 1 });
    // fentes de plantation (alternées) et plants
    const lv = [0.2, 0.45, 0.7, 0.95];
    lv.forEach((z, i) => [0, 0.9, 1.8, 2.7].forEach((a0, j) => {
      const a = a0 + (i % 2 ? 0.45 : 0);
      const p = P(r * Math.cos(a), r * Math.sin(a), z);
      s += E(p[0], p[1], 7, 3.5, '#5d4037', { st: '#3e2723', sw: 0.8 }) + EM(p[0], p[1] - 7, '🍓', 12);
    }));
    [[-0.1, -0.05], [0.1, 0.05], [0.0, 0.12], [-0.12, 0.08]].forEach(([x, y]) => { const p = P(x, y, H); s += EM(p[0], p[1] - 4, '🌿', 11); });
    s += dim(205, 138 - 6, 205, 138 - 6 - 1.2 * 92, '1,2 m', { v: 1 });
    s += T(160, 192, 'Cylindre de grillage Ø 40 cm · hauteur 1,2 m · tube central perforé Ø 8 cm', { a: 'middle', s: 8.5, c: gray });
    s += T(160, 205, '4 étages × 6 fentes = 24 fraisiers + 4 plants au sommet', { a: 'middle', s: 8.5, c: gray });
    return s + '</svg>';
  };

  Schemas.totem2d = () => {
    let s = open(320, 255, 'Totem de culture : dessus et coupe cotés');
    s += T(80, 14, 'Vue du dessus', { a: 'middle', s: 10, b: 1 }) + T(235, 14, 'Coupe verticale', { a: 'middle', s: 10, b: 1 });
    const cx = 80, cy = 92, r = 50;           // Ø 40 cm = 100 px (250 px/m)
    s += E(cx, cy, r, r, '#6d4c41', { st: '#607d8b', sw: 3 });
    s += E(cx, cy, 10, 10, '#cfd8dc', { st: '#455a64', sw: 1.5 }) + E(cx, cy, 3, 3, '#455a64');
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2, x = cx + Math.cos(a) * (r - 4), y = cy + Math.sin(a) * (r - 4); s += E(x, y, 5, 5, '#e53935', { st: '#7f1d1d', sw: 0.7 }); }
    s += dim(cx - r, cy + r + 12, cx + r, cy + r + 12, 'Ø 40 cm');
    s += T(cx, cy + r + 34, 'Tube central Ø 8 cm', { a: 'middle', s: 8.5, c: gray }) + T(cx, cy + r + 46, '6 plants par étage', { a: 'middle', s: 8.5, c: gray });
    // coupe : largeur 40 cm = 80 px, hauteur 1,2 m = 130 px (échelle 108 px/m)
    const gx = 195, gy = 195, w = 80, h = 130;
    s += R(gx, gy - h, w, h, '#6d4c41', { st: '#607d8b', sw: 2.5 });
    s += R(gx, gy - 14, w, 14, '#bdbdbd', { st: '#607d8b', sw: 1 });         // gravier de drainage
    s += R(gx + w / 2 - 8, gy - h - 6, 16, h + 2, '#cfd8dc', { st: '#455a64', sw: 1.2 });  // tube perforé
    for (let i = 0; i < 8; i++) s += E(gx + w / 2, gy - 18 - i * 14, 1.6, 1.6, '#455a64');
    [0.2, 0.45, 0.7, 0.95].forEach((z, i) => { const y = gy - z * 108 - 4; s += E(gx, y, 5, 3, '#3e2723') + E(gx + w, y, 5, 3, '#3e2723') + EM(gx - 9, y - 4, '🍓', 11) + EM(gx + w + 9, y - 4, '🍓', 11); });
    s += EM(gx + 20, gy - h - 8, '🌿', 11) + EM(gx + 60, gy - h - 8, '🌿', 11);
    s += dim(gx + w + 30, gy, gx + w + 30, gy - h, '1,2 m', { v: 1 });
    s += dim(gx, gy + 12, gx + w, gy + 12, '40 cm');
    s += T(gx - 4, gy - 4, 'Gravier', { a: 'end', s: 8, c: gray }) + T(gx - 4, gy - h + 8, 'Grillage + toile', { a: 'end', s: 8, c: gray });
    s += T(160, 238, 'Pièce : bande de grillage rigide 1,3 m × 1,25 m, doublée de toile de jute ou de paille.', { a: 'middle', s: 8.5, c: gray });
    s += T(160, 250, 'Fentes de plantation tous les 20 cm en hauteur, décalées d’un étage à l’autre.', { a: 'middle', s: 8.5, c: gray });
    return s + '</svg>';
  };

  Schemas.espalier2d = () => {
    let s = open(320, 255, 'Espalier : fils de fer et arbre en palmette, cotes');
    const gy = 212, sc = 0.9;                      // 0,9 px par cm
    s += R(10, 20, 270, gy - 20, '#e0d6c7', { st: '#8d6e63', sw: 1 });      // mur ou clôture
    for (let i = 0; i < 12; i++) s += L(10, 28 + i * 16, 280, 28 + i * 16, '#d1c4b2', 0.6);
    s += R(0, gy, 320, 14, '#8d6e63');
    [40, 250].forEach(x => { s += R(x - 3, 24, 6, gy - 24, '#8d5a2b', { st: '#4e342e', sw: 0.8 }); });
    const wy = h => gy - h * sc;
    [40, 80, 120, 160].forEach(h => { s += L(40, wy(h), 250, wy(h), '#455a64', 1.4); });
    // arbre en palmette
    const tx = 145; s += L(tx, gy, tx, wy(160), '#5d4037', 4);
    [40, 80, 120].forEach(h => { s += path(`M${tx} ${f(wy(h))} Q ${tx - 40} ${f(wy(h) - 2)} ${tx - 88} ${f(wy(h) - 8)}`, 'none', '#5d4037', 3) + path(`M${tx} ${f(wy(h))} Q ${tx + 40} ${f(wy(h) - 2)} ${tx + 88} ${f(wy(h) - 8)}`, 'none', '#5d4037', 3);
      [-85, -55, -25, 25, 55, 85].forEach(dx => { s += EM(tx + dx, wy(h) - 11, '🍎', 11); }); });
    s += EM(tx, wy(160) - 8, '🍃', 12);
    s += dim(268, gy, 268, wy(160), '1,6 m', { v: 1 }) + dim(284, wy(80), 284, wy(120), '40 cm', { v: 1 });
    s += dim(40, gy + 24, 250, gy + 24, 'environ 2,5 à 3 m entre poteaux');
    s += T(14, 15, 'Mur ou clôture ensoleillé (sud, est ou ouest)', { s: 8.5, c: gray });
    s += T(160, 248, '4 fils de fer galvanisé Ø 2,5 à 3 mm à 40, 80, 120 et 160 cm · à 15 cm du mur · tendeurs.', { a: 'middle', s: 8, c: gray });
    return s + '</svg>';
  };

  Schemas.carreDetail2d = () => {
    let s = open(320, 345, 'Carré surélevé : face, pièces et débit');
    const k = 190, x0 = 65, y0 = 40;                 // 1,2 m = 228 px : on utilise 190 px pour la face
    s += T(160, 14, 'Face assemblée (1 côté)', { a: 'middle', s: 10, b: 1 });
    const w = 1.2 * k, h = 0.4 * k;
    s += R(x0, y0, w, h / 2, '#d9b77e', { st: '#5d4037', sw: 1 }) + R(x0, y0 + h / 2, w, h / 2, '#c9a56a', { st: '#5d4037', sw: 1 });
    [x0 + 1, x0 + w - 13].forEach(x => { s += R(x, y0 - 4, 12, h + 8, '#8d5a2b', { st: '#4e342e', sw: 1 }); });
    for (const y of [y0 + h * 0.25, y0 + h * 0.75]) for (const x of [x0 + 7, x0 + w - 7]) s += E(x, y, 1.6, 1.6, '#37474f');
    s += dim(x0, y0 - 14, x0 + w, y0 - 14, '1,2 m') + dim(x0 - 14, y0, x0 - 14, y0 + h, '40 cm', { v: 1 });
    s += T(x0 + w / 2, y0 + h + 14, '2 planches superposées de 20 cm · tasseaux d’angle dedans', { a: 'middle', s: 8.5, c: gray });
    // débit
    const y1 = 165; s += T(160, y1 - 8, 'Pièces à débiter', { a: 'middle', s: 10, b: 1 });
    const pw = 1.2 * 150, ph = 0.2 * 150;
    s += R(20, y1, pw, ph, '#d9b77e', { st: '#5d4037', sw: 1 }) + R(20, y1 + 36, pw, ph, '#d9b77e', { st: '#5d4037', sw: 1 });
    for (const dx of [8, 60, 110]) { s += L(20 + dx, y1 + 6, 20 + dx + 22, y1 + 6, '#b98f55', 0.7) + L(20 + dx, y1 + 42, 20 + dx + 22, y1 + 42, '#b98f55', 0.7); }
    s += T(20 + pw + 10, y1 + 12, '8 planches', { s: 9, b: 1 }) + T(20 + pw + 10, y1 + 24, '120 × 20 × 2,7 cm', { s: 8, c: gray });
    s += R(20, y1 + 80, 12, 48, '#8d5a2b', { st: '#4e342e', sw: 1 }) + R(40, y1 + 80, 12, 48, '#8d5a2b', { st: '#4e342e', sw: 1 }) + R(60, y1 + 80, 12, 48, '#8d5a2b', { st: '#4e342e', sw: 1 }) + R(80, y1 + 80, 12, 48, '#8d5a2b', { st: '#4e342e', sw: 1 });
    s += T(108, y1 + 96, '4 tasseaux', { s: 9, b: 1 }) + T(108, y1 + 108, '7 × 7 × 40 cm', { s: 8, c: gray });
    s += T(20, y1 + 150, 'Visserie : 32 vis inox 5 × 60 mm (4 par jonction), pré-percer.', { s: 8.5, c: gray });
    s += T(20, y1 + 163, 'Fond : carton puis toile ou grillage anti-taupes (facultatif).', { s: 8.5, c: gray });
    // coupe du bord
    s += T(250, y1 + 60, 'Remplissage', { a: 'middle', s: 9, b: 1 });
    [['#6d4c41', 'Terreau', 18], ['#8d6e63', 'Compost', 20], ['#a1887f', 'Broyat / branches', 14]].forEach(([c, t, hh], i) => { s += R(215, y1 + 68 + i * 22, 70, 20, c, { st: '#3e2f20', sw: 0.6 }) + T(250, y1 + 82 + i * 22, t, { a: 'middle', s: 8, c: '#fff' }); });
    return s + '</svg>';
  };

  Schemas.alleePlan2d = () => {
    let s = open(320, 322, 'Plan des allées de récolte avec cotes');
    const k = 60, bx = [16, 16 + 72 + 30, 16 + 2 * (72 + 30)];   // 3 planches de 1,2 m (72 px) séparées par 50 cm (30 px)
    s += R(0, 0, 320, 322, '#e9dcc0');
    [[26, 108], [204, 108]].forEach(([y, h]) => bx.forEach(x => { s += R(x, y, 72, h, '#a5d6a7', { st: '#2e7d32', sw: 1, r: 3 }); for (let i = 1; i < 3; i++) s += L(x + 12 + (i - 1) * 24, y + 8, x + 12 + (i - 1) * 24, y + h - 8, '#2e7d32', 0.7, 1); }));
    s += T(16, 16, 'Allées en fond beige, planches en vert', { s: 9, c: gray });
    s += dim(bx[0], 150, bx[0] + 72, 150, '1,2 m');
    s += dim(bx[0] + 72, 90, bx[1], 90, '50 cm');
    s += dim(bx[0] - 4, 134, bx[0] - 4, 26, '1,8 m', { v: 1 });
    s += dim(266, 134, 266, 204, '1 m', { v: 1 }) + T(284, 172, 'allée', { s: 8.5, c: gray }) + T(284, 183, 'brouette', { s: 8.5, c: gray });
    // portée des bras
    s += path(`M${bx[1] + 36} 238 m -40 0 a 40 40 0 0 1 80 0`, 'none', '#e65100', 1.2).replace('<path', '<path stroke-dasharray="3 3"');
    s += T(bx[1] + 36, 258, 'Portée du bras : 60 cm', { a: 'middle', s: 8.5, c: '#e65100' });
    s += T(160, 292, 'Plante à moins de 60 cm d’une allée (planche 1,2 m)', { a: 'middle', s: 8.5, c: gray });
    s += T(160, 305, 'Allées de 40 à 50 cm entre planches, 80 à 100 cm pour la brouette. Passage tous les 5 à 6 m.', { a: 'middle', s: 8.5, c: gray });
    return s + '</svg>';
  };

  /* ===== Séchoir solaire indirect : capteur incliné + caisson à clayettes ===== */
  const RED_ = '#d32f2f', BLUE_ = '#1976d2';
  Schemas.sechoir3d = () => {
    const P = iso(112, 178, 82); let s = open(320, 248, 'Séchoir solaire à clayettes en 3D');
    s += poly(pts(P, [[-1.1, -0.3, 0], [0.9, -0.3, 0], [0.9, 0.9, 0], [-1.1, 0.9, 0]]), '#cfe8c4', '#9bbf8c', 0.8);
    s += box(P, 0.02, 0.5, 0, 0.06, 0.06, 0.6, WOOD) + box(P, 0.52, 0.5, 0, 0.06, 0.06, 0.6, WOOD);
    s += box(P, 0, 0, 0.6, 0.6, 0.6, 0.8, WOOD);
    s += poly(pts(P, [[0, 0, 0.6], [0.6, 0, 0.6], [0.6, 0, 1.4], [0, 0, 1.4]]), '#c9a56a', '#5d4037', 1);
    for (let i = 0; i < 6; i++) { const z = 0.72 + i * 0.12; s += poly(pts(P, [[0.04, 0, z], [0.56, 0, z], [0.56, 0, z + 0.015], [0.04, 0, z + 0.015]]), '#9e9e9e', '#555', 0.4); }
    s += poly(pts(P, [[0, -0.9, 0.0], [0, -0.9, 0.1], [0, 0, 0.6], [0, 0, 0.5]]), '#c9a56a', '#5d4037', 0.8);
    s += poly(pts(P, [[0, -0.9, 0.0], [0.6, -0.9, 0.0], [0.6, -0.9, 0.1], [0, -0.9, 0.1]]), '#c9a56a', '#5d4037', 0.8);
    s += poly(pts(P, [[0, -0.9, 0.1], [0.6, -0.9, 0.1], [0.6, 0, 0.6], [0, 0, 0.6]]), '#90caf9', '#37474f', 1, 0.55);
    s += poly(pts(P, [[0.04, -0.84, 0.13], [0.56, -0.84, 0.13], [0.56, -0.02, 0.58], [0.04, -0.02, 0.58]]), '#212121', 'none', 0, 0.35);
    s += poly(pts(P, [[-0.02, 0.5, 1.4], [0.62, 0.5, 1.4], [0.62, 0.62, 1.34], [-0.02, 0.62, 1.34]]), '#795548', '#3e2723', 0.8);
    const a1 = P(0.3, -0.8, 0.18), a2 = P(0.3, -0.1, 0.55), a3 = P(0.3, 0.3, 1.5), a4 = P(0.3, 0.3, 1.85);
    s += L(a1[0], a1[1] - 8, a2[0], a2[1] - 10, BLUE_, 2, true) + L(a3[0], a3[1], a4[0], a4[1] - 4, RED_, 2, true);
    s += T(8, 18, 'Air frais : entrée basse', { s: 8.5, c: BLUE_, b: 1 }) + T(8, 29, 'grille anti-insectes', { s: 8, c: BLUE_ });
    s += T(312, 18, 'Air chaud et humide :', { a: 'end', s: 8.5, c: RED_, b: 1 }) + T(312, 29, 'sortie haute + rabat', { a: 'end', s: 8, c: RED_ });
    s += T(160, 242, 'Capteur 0,6 × 1,08 m à 35° · caisson 0,6 × 0,6 × 0,8 m · hauteur 1,4 m', { a: 'middle', s: 8.5, c: gray });
    return s + '</svg>';
  };

  Schemas.sechoir2d = () => {
    let s = open(320, 300, 'Séchoir solaire : coupe latérale cotée'); const k = 92, gx = 40, gy = 196;
    const X = y => gx + (y + 0.9) * k, Y = z => gy - z * k;
    const dot = (x, y, n) => `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#fff8e1" stroke="#5d4037" stroke-width="1"/>` + T(x, y + 3, n, { a: 'middle', s: 8.5, b: 1 });
    s += T(160, 14, 'Coupe latérale : l’air chaud monte à travers les clayettes', { a: 'middle', s: 9.5, b: 1 });
    s += L(0, gy, 320, gy, '#795548', 1.5);
    s += poly(`${f(X(-0.9))},${f(Y(0.0))} ${f(X(-0.9))},${f(Y(0.1))} ${f(X(0))},${f(Y(0.6))} ${f(X(0))},${f(Y(0.5))}`, '#c9a56a', '#5d4037', 1);
    s += poly(`${f(X(-0.9))},${f(Y(0.1))} ${f(X(0))},${f(Y(0.6))} ${f(X(0))},${f(Y(0.5))} ${f(X(-0.9))},${f(Y(0.02))}`, '#212121', 'none', 0, 0.8);
    s += L(X(-0.9), Y(0.16), X(0), Y(0.66), '#90caf9', 3);
    s += R(X(0), Y(1.4), 0.6 * k, 0.8 * k, '#f3e1c0', { st: '#5d4037', sw: 1.4 });
    for (let i = 0; i < 6; i++) s += L(X(0.03), Y(0.72 + i * 0.12), X(0.57), Y(0.72 + i * 0.12), '#555', 2);
    s += R(X(0.05), Y(1.46), 0.5 * k, 6, '#8d6e63', { st: '#3e2723', sw: 0.8 });
    s += R(X(0.02), Y(0.6), 6, 0.6 * k, '#c9a56a', { st: '#5d4037', sw: 0.8 }) + R(X(0.52), Y(0.6), 6, 0.6 * k, '#c9a56a', { st: '#5d4037', sw: 0.8 });
    s += L(X(-0.75), Y(0.38), X(-0.15), Y(0.7), RED_, 1.8, true) + L(X(0.3), Y(0.66), X(0.3), Y(1.38), RED_, 1.8, true) + L(X(0.3), Y(1.52), X(0.3), Y(1.78), RED_, 1.8);
    s += dot(X(-0.5), Y(0.55) - 12, '1') + dot(X(0.3), Y(1.5) - 22, '5') + dot(X(0.3), Y(1.3), '3') + dot(X(-0.78), Y(0.04) - 14, '4') + dot(X(0.3), Y(0.3), '2');
    s += T(X(-0.38), Y(0.12), '35°', { s: 9, b: 1 });
    // cotes
    s += dim(X(-0.9), gy + 14, X(0), gy + 14, '0,90 m') + dim(X(0), gy + 14, X(0.6), gy + 14, '0,60 m');
    s += dim(X(0.6) + 26, Y(1.4), X(0.6) + 26, Y(0.6), '0,80 m', { v: 1 }) + dim(X(0.6) + 52, Y(1.4), X(0.6) + 52, gy, '1,40 m', { v: 1 });
    s += dim(X(-0.9) - 12, Y(0.6), X(-0.9) - 12, gy, '0,6 m', { v: 1 });
    // légende
    const lg = ['1  Capteur : vitre 6 mm, absorbeur noir mat, isolant', '2  Caisson 0,6 × 0,6 × 0,8 m, contreplaqué 15 mm', '3  6 clayettes de 50 × 50 cm, espacées de 12 cm', '4  Entrée d’air 5 × 50 cm + moustiquaire inox', '5  Sortie d’air 6 × 50 cm + rabat anti-pluie'];
    lg.forEach((x, i) => { s += T(14, 236 + i * 12, x, { s: 8.5, c: '#333' }); });
    s += T(160, 296, 'Capteur plein sud, incliné à 35° (latitude + 10°)', { a: 'middle', s: 8, c: gray });
    return s + '</svg>';
  };

  Schemas.sechoirClayette2d = () => {
    let s = open(320, 276, 'Clayette du séchoir : cadre, treillis et pièces'); const k = 200, x0 = 42, y0 = 40;
    s += T(x0 + 50, 18, 'Dessus d’une clayette', { a: 'middle', s: 10, b: 1 }) + T(245, 18, 'Coupe : 6 clayettes', { a: 'middle', s: 10, b: 1 });
    s += R(x0, y0, 0.5 * k, 0.5 * k, '#e6efe0', { st: '#5d4037', sw: 3 });
    for (let i = 1; i < 10; i++) s += L(x0 + i * 10, y0, x0 + i * 10, y0 + 0.5 * k, '#aaa', 0.5) + L(x0, y0 + i * 10, x0 + 0.5 * k, y0 + i * 10, '#aaa', 0.5);
    s += EM(x0 + 30, y0 + 30, '🍎', 14) + EM(x0 + 60, y0 + 40, '🍎', 14) + EM(x0 + 40, y0 + 70, '🥕', 14) + EM(x0 + 75, y0 + 75, '🍅', 14);
    s += dim(x0, y0 + 0.5 * k + 12, x0 + 0.5 * k, y0 + 0.5 * k + 12, '50 cm') + dim(x0 - 12, y0, x0 - 12, y0 + 0.5 * k, '50 cm', { v: 1 });
    const cx = 245;
    s += L(cx - 40, y0, cx - 40, y0 + 130, '#5d4037', 4) + L(cx + 40, y0, cx + 40, y0 + 130, '#5d4037', 4);
    for (let i = 0; i < 6; i++) { const y = y0 + 12 + i * 22; s += L(cx - 38, y, cx + 38, y, '#444', 2.5) + R(cx - 41, y + 1, 6, 4, '#8d6e63') + R(cx + 35, y + 1, 6, 4, '#8d6e63'); }
    s += dim(cx + 50, y0 + 12, cx + 50, y0 + 34, '12', { v: 1 }) + T(cx + 58, y0 + 26, 'cm', { s: 8, c: gray });
    s += T(cx, y0 + 144, 'Taquets 2 × 2 cm', { a: 'middle', s: 8, c: gray }) + T(cx, y0 + 154, 'tous les 12 cm', { a: 'middle', s: 8, c: gray });
    const ly = y0 + 0.5 * k + 52;
    s += T(14, ly, 'Cadre : 4 tasseaux 2,5 × 2,5 cm (2 × 50 cm + 2 × 45 cm).', { s: 8.5, c: '#333' });
    s += T(14, ly + 12, 'Fond : treillis inox alimentaire (maille 5 mm) agrafé,', { s: 8.5, c: '#333' });
    s += T(14, ly + 24, 'ou toile de coton fine. Jamais de grillage galvanisé.', { s: 8.5, c: '#333' });
    s += T(14, ly + 36, 'Poignée : 1 tasseau de 15 cm vissé à l’avant.', { s: 8.5, c: '#333' });
    return s + '</svg>';
  };
})();
