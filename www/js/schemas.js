/* Schémas SVG 2D et 3D (vue isométrique). Les couleurs sont fixes : les schémas restent lisibles en thème sombre
   (fond clair intégré via la classe .plan.light) et à l'impression. */
const SV = (() => {
  const C = 0.866, S = 0.5;
  const f = n => Math.round(n * 10) / 10;
  const open = (w, h, label) => `<svg viewBox="0 0 ${w} ${h}" class="plan light" role="img" aria-label="${esc(label)}">`;
  const T = (x, y, t, o) => { o = o || {}; return `<text x="${f(x)}" y="${f(y)}" font-size="${o.s || 10}" fill="${o.c || '#2b2b2b'}" text-anchor="${o.a || 'start'}"${o.b ? ' font-weight="700"' : ''}>${t}</text>`; };
  const EM = (x, y, e, s) => `<text x="${f(x)}" y="${f(y + (s || 16) * 0.35)}" font-size="${s || 16}" text-anchor="middle">${e}</text>`;
  const R = (x, y, w, h, fill, o) => { o = o || {}; return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${o.st || 'none'}" stroke-width="${o.sw || 1}" rx="${o.r || 0}"${o.op ? ` fill-opacity="${o.op}"` : ''}${o.dash ? ' stroke-dasharray="4 3"' : ''}/>`; };
  const L = (x1, y1, x2, y2, c, w, dash) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c || '#555'}" stroke-width="${w || 1}"${dash ? ' stroke-dasharray="3 3"' : ''} stroke-linecap="round"/>`;
  const E = (cx, cy, rx, ry, fill, o) => { o = o || {}; return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${o.st || 'none'}" stroke-width="${o.sw || 1}"${o.op ? ` fill-opacity="${o.op}"` : ''}${o.dash ? ' stroke-dasharray="4 3"' : ''}/>`; };
  const poly = (p, fill, st, sw, op) => `<polygon points="${p}" fill="${fill}" stroke="${st || '#3e2f20'}" stroke-width="${sw || 0.8}"${op ? ` fill-opacity="${op}"` : ''} stroke-linejoin="round"/>`;
  const path = (d, fill, st, sw, op) => `<path d="${d}" fill="${fill || 'none'}" stroke="${st || 'none'}" stroke-width="${sw || 1}"${op ? ` fill-opacity="${op}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
  const iso = (ox, oy, k) => (x, y, z) => [ox + (x - y) * C * k, oy + (x + y) * S * k - (z || 0) * k];
  const pts = (P, a) => a.map(([x, y, z]) => P(x, y, z).map(f).join(',')).join(' ');
  const box = (P, x, y, z, w, d, h, c) =>
    poly(pts(P, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), c[0]) +
    poly(pts(P, [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]), c[1]) +
    poly(pts(P, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]), c[2]);
  const ring = (cx, cy, z, r, a0, a1, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]); } return o; };
  const cyl = (P, cx, cy, z0, z1, r, cs, topFill) => {
    const front = z => ring(cx, cy, z, r, -Math.PI / 4, 3 * Math.PI / 4, 24);
    return poly(pts(P, front(z0).concat(front(z1).reverse())), cs[1]) + poly(pts(P, ring(cx, cy, z1, r, 0, 2 * Math.PI, 40)), topFill || cs[0]);
  };
  const WOOD = ['#d9b77e', '#b98f55', '#9c7743'], STONE = ['#c9c5bc', '#a9a49a', '#8f8a80'], SOIL = ['#7a5a45', '#5d4332', '#4a3527'], PLAST = ['#9fb4c7', '#7f97ac', '#6a8196'];
  const arrowDefs = id => `<defs><marker id="${id}" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2e7d32"/></marker></defs>`;
  const dim = (x1, y1, x2, y2, label, o) => { o = o || {}; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return L(x1, y1, x2, y2, '#888', 1) + L(x1 - (o.v ? 3 : 0), y1 - (o.v ? 0 : 3), x1 + (o.v ? 3 : 0), y1 + (o.v ? 0 : 3), '#888', 1) + L(x2 - (o.v ? 3 : 0), y2 - (o.v ? 0 : 3), x2 + (o.v ? 3 : 0), y2 + (o.v ? 0 : 3), '#888', 1) + T(mx + (o.dx || 0), my + (o.dy || -4), label, { a: o.a || 'middle', s: 9, c: '#555' }); };
  const cap = t => `<p class="small muted schema-cap">${t}</p>`;
  return { C, S, f, open, T, EM, R, L, E, poly, path, iso, pts, box, ring, cyl, WOOD, STONE, SOIL, PLAST, arrowDefs, dim, cap };
})();

/* ---------- Schémas (retournent des chaînes SVG) ---------- */
const Schemas = (() => {
  const { f, open, T, EM, R, L, E, poly, path, iso, pts, box, ring, cyl, WOOD, STONE, SOIL, PLAST, arrowDefs, dim } = SV;
  const S = {};

  S.composteur3d = () => {
    const P = iso(121, 78, 45); let s = open(320, 214, 'Composteur à 3 bacs en 3D');
    const lv = [[0.82, '#a5d6a7'], [0.62, '#8d6e63'], [0.5, '#4e342e']];
    for (let i = 0; i < 3; i++) {
      s += box(P, i, 0, 0, 1, 1, 1, WOOD);
      s += poly(pts(P, [[i + 0.08, 0.08, 1], [i + 0.92, 0.08, 1], [i + 0.92, 0.92, 1], [i + 0.08, 0.92, 1]]), '#5d4630', '#3e2f20', 0.6);
      s += poly(pts(P, [[i + 0.1, 0.1, lv[i][0]], [i + 0.9, 0.1, lv[i][0]], [i + 0.9, 0.9, lv[i][0]], [i + 0.1, 0.9, lv[i][0]]]), lv[i][1], '#3e2f20', 0.4);
      for (const z of [0.25, 0.5, 0.75]) s += L(...P(i, 1, z), ...P(i + 1, 1, z), '#8a6a3a', 0.8);
      if (i === 2) for (const z of [0.25, 0.5, 0.75]) s += L(...P(3, 0, z), ...P(3, 1, z), '#7d5f33', 0.8);
      const t = P(i + 0.5, 0.5, 1);
      s += T(t[0], t[1] - 14, ['1 Remplir', '2 Mûrir', '3 Utiliser'][i], { a: 'middle', b: 1, s: 10 });
    }
    s += T(160, 182, '3 bacs de 1 m × 1 m × 1 m · face avant en planches amovibles', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.composteur2d = () => {
    let s = open(320, 170, 'Composteur vu du dessus') + arrowDefs('ac');
    const box2 = (x, label, fill) => R(x, 40, 90, 90, fill, { st: '#5d4037', sw: 3 }) + T(x + 45, 24, label, { a: 'middle', s: 10, b: 1 });
    s += box2(10, '1. Remplissage', '#c8e6c9') + box2(115, '2. Maturation', '#a1887f') + box2(220, '3. Compost mûr', '#6d4c41');
    s += `<path d="M103 85h10M208 85h10" stroke="#2e7d32" stroke-width="3" marker-end="url(#ac)"/>`;
    s += T(55, 90, 'vert + brun', { a: 'middle', s: 9 }) + T(160, 90, '3 à 6 mois', { a: 'middle', s: 9, c: '#fff' }) + T(265, 90, 'à utiliser', { a: 'middle', s: 9, c: '#fff' });
    s += T(160, 155, 'Retourner le tas du bac 1 vers le bac 2 à chaque fois', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.butte3d = () => {
    const P = iso(70, 85, 70); const Lg = 2.2, yMax = z => 1.2 - 0.3 * z / 0.7, yMin = z => 0.3 * z / 0.7;
    let s = open(320, 200, 'Butte lasagne en 3D');
    s += poly(pts(P, [[0, yMin(0.7), 0.7], [Lg, yMin(0.7), 0.7], [Lg, yMax(0.7), 0.7], [0, yMax(0.7), 0.7]]), '#e6c35c');
    s += poly(pts(P, [[0, yMax(0), 0], [Lg, yMax(0), 0], [Lg, yMax(0.7), 0.7], [0, yMax(0.7), 0.7]]), '#b8943c');
    const layers = [[0, 0.04, '#d7ccc8', 'Carton'], [0.04, 0.24, '#5d4037', 'Gros bois'], [0.24, 0.36, '#8d6e63', 'Branchages, mottes'], [0.36, 0.52, '#a5d6a7', 'Feuilles, tontes, paille'], [0.52, 0.62, '#4e342e', 'Compost mûr'], [0.62, 0.7, '#6d4c41', 'Terre + paillis']];
    layers.forEach(([z0, z1, c, name]) => {
      s += poly(pts(P, [[Lg, yMin(z0), z0], [Lg, yMax(z0), z0], [Lg, yMax(z1), z1], [Lg, yMin(z1), z1]]), c, '#333', 0.4);
      const m = P(Lg, 1.25, (z0 + z1) / 2); s += L(m[0], m[1], m[0] + 18, m[1], '#888', 0.7) + T(m[0] + 21, m[1] + 3, name, { s: 8.5 });
    });
    [0.4, 1.0, 1.7].forEach((x, i) => { const p = P(x, 0.6, 0.7); s += EM(p[0], p[1] - 6, ['🍅', '🎃', '🥬'][i], 17); });
    s += T(160, 192, 'Largeur 1,2 m · hauteur 60 à 80 cm au départ · longueur 3 à 10 m', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.butte2d = () => {
    const layers = [['Paillis de paille 5-10 cm', '#e6c35c', 14], ['Terre / terreau 5 cm', '#6d4c41', 12], ['Compost mûr 15-20 cm', '#4e342e', 20], ['Feuilles, tontes, paille 20-30 cm', '#a5d6a7', 26], ['Branchages et mottes 15 cm', '#8d6e63', 20], ['Gros bois 20-30 cm', '#5d4037', 26], ['Carton sur le sol', '#d7ccc8', 6]];
    let y = 12, s = '';
    for (const [t, c, h] of layers) { s += R(40, y, 150, h, c, { st: '#333', sw: 0.5 }) + T(200, y + h / 2 + 3, t, { s: 9 }); y += h; }
    return open(360, y + 24, 'Coupe d’une butte lasagne') + s + T(115, y + 16, 'Largeur 1,2 m', { a: 'middle', s: 10 }) + '</svg>';
  };

  S.spirale3d = () => {
    const P = iso(160, 70, 78); let s = open(320, 200, 'Spirale aromatique en 3D');
    s += poly(pts(P, ring(0, 0, 0, 1.15, 0, 2 * Math.PI, 40)), '#a5d6a7', '#7cb342', 0.6, 0.5);
    s += poly(pts(P, ring(-0.55, 0.78, 0, 0.2, 0, 2 * Math.PI, 24)), '#64b5f6', '#1565c0', 0.8);
    const tiers = [[1.0, 0, 0.2], [0.82, 0.2, 0.4], [0.64, 0.4, 0.6], [0.46, 0.6, 0.8], [0.28, 0.8, 1.0]];
    const soilTop = ['#8d6e63', '#8d6e63', '#7a5a45', '#7a5a45', '#c9b07a'];
    tiers.forEach(([r, z0, z1], i) => { s += cyl(P, 0, 0, z0, z1, r, STONE, soilTop[i]); });
    const spots = [[0, 0, 1.0, '💜'], [0.14, 0.05, 1.0, '🌿'], [0.4, 0.3, 0.8, '🌿'], [-0.3, 0.2, 0.8, '🌱'], [0.55, 0.0, 0.6, '🌿'], [-0.1, 0.52, 0.6, '🌱'], [0.0, 0.7, 0.4, '🌿'], [-0.45, 0.4, 0.4, '🌱'], [0.7, 0.35, 0.2, '🌿'], [-0.2, 0.85, 0.2, '🌱']];
    spots.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1])).forEach(([x, y, z, e]) => { const p = P(x, y, z); s += EM(p[0], p[1] - 7, e, 15); });
    const lab = P(0, 0, 1.0); s += L(lab[0] + 8, lab[1] - 10, 240, 24, '#888', 0.7) + T(242, 22, '☀️ Sommet sec : thym, romarin, lavande', { s: 8.5 });
    const lab2 = P(0.7, -0.2, 0.2); s += L(lab2[0], lab2[1], 240, 92, '#888', 0.7) + T(242, 90, 'Milieu : origan, sarriette', { s: 8.5 });
    const lab3 = P(-0.55, 0.78, 0); s += L(lab3[0] - 8, lab3[1], 14, 150, '#888', 0.7) + T(8, 162, '💧 Mini-mare, base humide :', { s: 8.5 }) + T(8, 173, 'menthe en pot, ciboulette', { s: 8.5 });
    s += T(300, 192, 'Ø 1,8 à 2 m · h. 80 cm à 1 m', { a: 'end', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.spirale2d = () => {
    let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 4 * Math.PI, r = 8 + 52 * i / 120; d += (i ? 'L' : 'M') + (110 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); }
    return open(360, 200, 'Spirale aromatique vue du dessus') + path(d, 'none', '#6d4c41', 9) + path(d, 'none', '#a5d6a7', 4) + E(110, 100, 8, 8, '#e6c35c') +
      T(200, 40, '☀️ Sommet sec : thym, romarin, lavande, sauge', { s: 9 }) + T(200, 90, 'Milieu : origan, sarriette, estragon', { s: 9 }) + T(200, 140, 'Milieu bas : persil, coriandre, cerfeuil', { s: 9 }) +
      T(200, 175, '💧 Base humide : menthe (pot), ciboulette', { s: 9 }) + '</svg>';
  };

  /* ---- carré potager ---- */
  const carreName = id => { const c = Logic.byId(id); return c ? c : { emoji: '❓', nom: id }; };
  S.carre3d = grille => {
    const P = iso(160, 60, 95); let s = open(320, 192, 'Carré potager surélevé en 3D');
    s += box(P, 0, 0, 0, 1.2, 1.2, 0.35, WOOD);
    s += poly(pts(P, [[0.06, 0.06, 0.34], [1.14, 0.06, 0.34], [1.14, 1.14, 0.34], [0.06, 1.14, 0.34]]), '#6d4c41', '#3e2f20', 0.6);
    for (let i = 1; i < 4; i++) { const v = 0.06 + i * 0.27; s += L(...P(v, 0.06, 0.34), ...P(v, 1.14, 0.34), '#a1887f', 0.6) + L(...P(0.06, v, 0.34), ...P(1.14, v, 0.34), '#a1887f', 0.6); }
    const cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cells.push([r, c]);
    cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1])).forEach(([r, c]) => { const p = P(0.06 + (c + 0.5) * 0.27, 0.06 + (r + 0.5) * 0.27, 0.34); s += EM(p[0], p[1] - 7, carreName(grille[r][c]).emoji, 19); });
    s += T(160, 186, '1,2 m × 1,2 m · hauteur 30 à 40 cm · 16 cases de 30 cm', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.carre2d = grille => {
    let s = open(320, 300, 'Plan de plantation du carré potager');
    const x0 = 40, y0 = 26, w = 61;
    s += T(x0 + 2 * w, 14, '1,2 m', { a: 'middle', s: 9, c: '#555' }) + T(10, y0 + 2 * w + 3, '1,2 m', { s: 9, c: '#555' });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const cr = carreName(grille[r][c]);
      s += R(x0 + c * w, y0 + r * w, w, w, (r + c) % 2 ? '#8d6e63' : '#7d5f4f', { st: '#3e2f20', sw: 1 }) + EM(x0 + c * w + w / 2, y0 + r * w + 25, cr.emoji, 30) +
        T(x0 + c * w + w / 2, y0 + r * w + 53, esc(cr.nom.split(' ')[0].split(',')[0].slice(0, 10)), { a: 'middle', s: 8, c: '#fff' });
    }
    s += T(x0 + 2 * w, y0 + 4 * w + 18, 'Chaque case : 30 cm × 30 cm', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.oya2d = () => {
    let s = open(320, 210, 'Coupe d’un oya enterré') + R(0, 60, 320, 150, '#8d6e63') + R(0, 54, 320, 8, '#e6c35c') + E(160, 118, 100, 72, '#4fc3f7', { op: 0.2, st: '#0288d1', dash: 1 });
    s += R(150, 48, 20, 16, '#c1663f', { st: '#6d3a22' }) + R(148, 44, 24, 5, '#8d4a2b', { r: 1 }) + E(160, 110, 28, 38, '#c1663f', { st: '#6d3a22', sw: 1.5 }) + E(160, 118, 23, 29, '#4fc3f7', { op: 0.55 });
    for (let a = 0; a < 12; a++) { const t = a / 12 * 2 * Math.PI; s += `<circle cx="${f2(160 + 38 * Math.cos(t))}" cy="${f2(110 + 46 * Math.sin(t))}" r="2" fill="#0288d1"/>`; }
    s += EM(70, 42, '🍅', 26) + EM(250, 42, '🎃', 26) + L(70, 62, 90, 100, '#2e7d32', 1.5) + L(250, 62, 230, 100, '#2e7d32', 1.5);
    s += T(8, 20, 'Bouchon + paillage', { s: 9, b: 1 }) + L(60, 24, 150, 46, '#888', 0.7) + T(176, 30, 'Col dépassant de 2 cm', { s: 9 }) + T(215, 128, 'Zone humidifiée', { s: 9 }) + T(215, 139, 'rayon 40 à 60 cm', { s: 9 }) +
      T(110, 168, 'Oya (pot en terre cuite', { s: 9, a: 'middle' }) + T(110, 179, 'non vernie, enterré)', { s: 9, a: 'middle' }) + T(8, 200, 'L’eau suinte lentement vers les racines : jusqu’à 70 % d’eau économisée', { s: 9, c: '#fff' });
    return s + '</svg>';
  };
  const f2 = n => Math.round(n * 10) / 10;

  S.eau2d = () => {
    let s = open(340, 230, 'Récupérateur d’eau de pluie en coupe') + R(0, 196, 340, 34, '#a1887f') + R(0, 190, 340, 7, '#7cb342');
    s += R(14, 40, 72, 150, '#d7ccc8', { st: '#8d6e63' }) + poly('4,42 50,6 96,42', '#b0463c', '#6d2a22', 1) + L(96, 42, 106, 46, '#888', 3) + L(106, 46, 106, 108, '#9e9e9e', 5);
    s += EM(50, 118, '🏠', 30);
    s += R(98, 108, 18, 14, '#cfd8dc', { st: '#546e7a' }) + T(122, 118, 'Collecteur', { s: 8.5 }) + T(122, 128, 'avec filtre', { s: 8.5 });
    s += L(106, 122, 106, 140, '#9e9e9e', 5) + L(106, 140, 160, 140, '#9e9e9e', 5);
    s += R(130, 166, 70, 24, '#b0bec5', { st: '#546e7a' }) + T(165, 182, 'Socle 30-50 cm', { a: 'middle', s: 8.5 }) + R(128, 80, 74, 86, '#78909c', { st: '#37474f', sw: 2, r: 6 }) + R(131, 108, 68, 55, '#4fc3f7', { op: 0.7, r: 4 });
    s += T(165, 96, 'Cuve 500 à 1 000 L', { a: 'middle', s: 9, c: '#fff', b: 1 }) + R(150, 74, 30, 8, '#37474f', { r: 2 }) + T(165, 71, 'couvercle + grille', { a: 'middle', s: 8 });
    s += L(160, 140, 160, 122, '#9e9e9e', 5) + R(200, 150, 20, 7, '#455a64', { r: 2 }) + T(224, 156, '🚿', { s: 14 }) + T(224, 170, 'Robinet', { s: 8.5 });
    s += L(202, 96, 236, 96, '#9e9e9e', 4) + L(236, 96, 236, 184, '#9e9e9e', 4) + T(242, 110, 'Trop-plein', { s: 8.5, b: 1 }) + T(242, 121, 'vers baissière', { s: 8.5 }) + T(242, 132, 'ou mare', { s: 8.5 });
    s += EM(280, 175, '🌱', 18) + EM(305, 175, '🥬', 18) + dim(122, 214, 206, 214, 'Cuve sur socle stable', { dy: 12 });
    return s + '</svg>';
  };

  S.hotel2d = () => {
    let s = open(320, 250, 'Hôtel à insectes vu de face');
    s += poly('20,54 160,18 300,54', '#8d4a2b', '#5d2f1a', 1.5) + R(32, 54, 256, 172, '#d9b77e', { st: '#8a6a3a', sw: 3 });
    const cell = (x, y, w, h) => R(x, y, w, h, '#efe0c0', { st: '#8a6a3a', sw: 1.5 });
    const C1 = [[40, 62, 120, 78], [166, 62, 114, 78], [40, 146, 76, 72], [120, 146, 76, 72], [200, 146, 80, 72]];
    C1.forEach(([x, y, w, h]) => { s += cell(x, y, w, h); });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += `<circle cx="${52 + c * 19}" cy="${76 + r * 23}" r="${[3.5, 5, 2.5, 4, 3, 5][c]}" fill="#4a3527"/>`;
    for (let i = 0; i < 28; i++) s += `<circle cx="${174 + (i % 7) * 15}" cy="${72 + Math.floor(i / 7) * 16}" r="4.5" fill="#fff8e1" stroke="#8a6a3a"/>`;
    for (let i = 0; i < 6; i++) s += E(60 + (i % 3) * 20, 166 + Math.floor(i / 3) * 30, 9, 12, '#8d6e63', { st: '#5d4037' });
    for (let i = 0; i < 14; i++) s += L(130 + (i % 7) * 10, 152 + Math.floor(i / 7) * 30, 126 + (i % 7) * 10 + 8, 184 + Math.floor(i / 7) * 30, '#d4b24c', 2);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) s += R(207 + c * 17, 154 + r * 30, 12, 24, '#b0463c', { st: '#6d2a22' }) + R(210 + c * 17, 160 + r * 30, 6, 12, '#4a3527');
    s += T(100, 156, '', {}) + T(100, 134, '1', { a: 'middle', b: 1 }) + T(224, 134, '2', { a: 'middle', b: 1 }) + T(78, 214, '3', { a: 'middle', b: 1 }) + T(158, 214, '4', { a: 'middle', b: 1 }) + T(240, 214, '5', { a: 'middle', b: 1 });
    s += T(10, 238, '1 bûches percées (abeilles maçonnes) · 2 tiges creuses (osmies) · 3 pommes de pin (chrysopes)', { s: 8 }) + T(10, 248, '4 paille et copeaux (coccinelles) · 5 briques creuses (guêpes solitaires) · toit qui déborde', { s: 8 });
    return s + '</svg>';
  };

  S.nichoir2d = () => {
    let s = open(340, 240, 'Nichoir à mésanges, vues de face et de côté');
    const u = 5; // px par cm
    s += R(30, 60, 12 * u, 25 * u, '#d9b77e', { st: '#8a6a3a', sw: 2 }) + R(22, 54, 12 * u + 16, 8, '#8d6e63', { st: '#5d4037' }) + E(30 + 6 * u, 60 + 25 * u - 16.5 * u, 7, 7, '#2b2b2b');
    s += dim(30, 196, 30 + 12 * u, 196, '12 cm') + dim(18, 60, 18, 60 + 25 * u, '25 cm', { v: 1, a: 'end', dx: -4, dy: 3 }) + T(30 + 6 * u, 60 + 25 * u - 16.5 * u - 14, 'Ø 28 mm (bleue) ou 32 mm', { a: 'middle', s: 8 }) + T(30 + 6 * u, 60 + 25 * u - 16.5 * u - 24, '(charbonnière)', { a: 'middle', s: 8 });
    s += T(30 + 6 * u, 220, 'Façade : trou à 15-18 cm du fond, sans perchoir', { a: 'middle', s: 8.5, c: '#555' });
    const sx = 205, u2 = 3.2, base = 200;
    s += R(sx, base - 35 * u2, 6, 35 * u2, '#c9a96a', { st: '#8a6a3a', sw: 1.5 }) + R(sx, base - 5, 12 * u2 + 12, 5, '#b98f55', { st: '#5d4037' });
    s += R(sx + 6 + 12 * u2, base - 25 * u2, 6, 25 * u2, '#d9b77e', { st: '#8a6a3a', sw: 1.5 }) + R(sx + 6 + 12 * u2, base - 16.5 * u2 - 4, 6, 8, '#2b2b2b');
    s += poly(`${sx - 4},${base - 35 * u2 - 6} ${sx + 12 * u2 + 18},${base - 25 * u2 - 8} ${sx + 12 * u2 + 18},${base - 25 * u2 - 2} ${sx - 4},${base - 35 * u2}`, '#8d6e63', '#5d4037', 1.5);
    s += T(sx + 8, base - 35 * u2 - 12, 'Toit incliné vers l’arrière', { s: 8.5 }) + T(sx + 14, base - 14 * u2, 'Paroi mobile', { s: 8.5 }) + T(sx + 14, base - 14 * u2 + 10, '(nettoyage annuel)', { s: 8.5 });
    s += T(sx + 6, base + 14, 'Vue de côté : dos 35 cm, façade 25 cm', { s: 8.5, c: '#555' }) + T(sx + 6, base + 25, 'Fixer à 2-4 m, face à l’est ou sud-est', { s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.tipi3d = () => {
    const P = iso(160, 128, 56); let s = open(320, 200, 'Tipi pour haricots grimpants en 3D');
    s += poly(pts(P, ring(0, 0, 0, 0.95, 0, 2 * Math.PI, 40)), '#c8e6c9', '#7cb342', 0.6, 0.7);
    const apex = P(0, 0, 2.2), N = 8, back = [], front = [];
    for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI; const base = P(0.6 * Math.cos(a), 0.6 * Math.sin(a), 0); ((Math.cos(a) + Math.sin(a)) > 0 ? front : back).push([a, base]); }
    const pole = (b, c, w) => L(b[0], b[1], apex[0], apex[1], c, w);
    back.forEach(([, b]) => { s += pole(b, '#8d6e63', 2.5); });
    const tie = (z, col) => { const r = 0.6 * (1 - z / 2.2); return poly(pts(P, ring(0, 0, z, r, 0, 2 * Math.PI, 24)), 'none', col, 1.5); };
    s += tie(1.1, '#6d4c41');
    front.forEach(([, b]) => { s += pole(b, '#a1887f', 3); });
    s += tie(1.7, '#6d4c41') + `<circle cx="${f2(apex[0])}" cy="${f2(apex[1])}" r="3.2" fill="#6d4c41"/>`;
    front.concat(back).forEach(([a, b]) => { const p = P(0.6 * Math.cos(a) * 1.05, 0.6 * Math.sin(a) * 1.05, 0.05); s += EM(p[0], p[1] - 4, '🫛', 11); });
    s += T(160, 192, '6 à 8 perches de 2,4 m · cercle de 1,2 m · 2 haricots au pied de chaque perche', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.tipi2d = () => {
    let s = open(320, 190, 'Tipi : vue du dessus et élévation');
    s += E(80, 90, 50, 50, '#c8e6c9', { st: '#7cb342', sw: 1 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; s += `<circle cx="${f2(80 + 40 * Math.cos(a))}" cy="${f2(90 + 40 * Math.sin(a))}" r="4" fill="#8d6e63" stroke="#5d4037"/>` + EM(80 + 52 * Math.cos(a), 90 + 52 * Math.sin(a), '🫛', 11); }
    s += `<circle cx="80" cy="90" r="40" fill="none" stroke="#6d4c41" stroke-dasharray="3 3"/>` + T(80, 94, 'Ø 1,2 m', { a: 'middle', s: 9 }) + T(80, 168, 'Vue du dessus : 1 perche tous les 40 cm', { a: 'middle', s: 8.5, c: '#555' });
    s += R(160, 160, 150, 5, '#8d6e63');
    for (const dx of [-36, -18, 0, 18, 36]) s += L(235 + dx, 160, 235, 24, '#8d6e63', 2.5);
    s += L(235 - 36 * 0.55, 100, 235 + 36 * 0.55, 100, '#6d4c41', 2) + `<circle cx="235" cy="24" r="4" fill="#6d4c41"/>` + dim(288, 24, 288, 160, '2,40 m', { v: 1, a: 'start', dx: 6, dy: 3 }) + T(235, 182, 'Élévation : ficeler à 2 m de haut', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.chassis3d = () => {
    const P = iso(110, 70, 100); const w = 1.2, d = 0.8; let s = open(320, 190, 'Châssis froid en 3D');
    s += poly(pts(P, [[w, 0, 0], [w, d, 0], [w, d, 0.25], [w, 0, 0.4]]), WOOD[2]);
    s += poly(pts(P, [[0, d, 0], [w, d, 0], [w, d, 0.25], [0, d, 0.25]]), WOOD[1]);
    s += poly(pts(P, [[0, 0, 0.4], [w, 0, 0.4], [w, d, 0.25], [0, d, 0.25]]), '#bfe3f5', '#5c8aa3', 1.2, 0.55);
    s += L(...P(0, 0, 0.4), ...P(w, 0, 0.4), '#5c8aa3', 2) + L(...P(0, d, 0.25), ...P(w, d, 0.25), '#5c8aa3', 2) + L(...P(0, 0, 0.4), ...P(0, d, 0.25), '#5c8aa3', 2) + L(...P(w, 0, 0.4), ...P(w, d, 0.25), '#5c8aa3', 2);
    const inside = P(w * 0.5, d * 0.5, 0.33); s += EM(inside[0] - 20, inside[1], '🥬', 17) + EM(inside[0] + 4, inside[1] + 4, '🥬', 17) + EM(inside[0] + 26, inside[1] - 2, '🌱', 17);
    const hl = P(w * 0.5, 0, 0.4); s += L(...hl, hl[0] + 4, hl[1] - 36, '#888', 0.7) + T(hl[0] + 8, hl[1] - 36, 'Fenêtre sur charnières', { s: 8.5 });
    s += T(222, 120, '☀️ Pente face au sud', { s: 9, b: 1 }) + T(222, 134, 'angle 15 à 20°', { s: 8.5 }) + T(222, 146, 'ouvrir si > 15 °C', { s: 8.5 });
    s += T(160, 184, '1,2 m × 0,8 m · arrière 40 cm · avant 25 cm', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.chassis2d = () => {
    let s = open(320, 170, 'Coupe latérale du châssis') + R(0, 134, 320, 36, '#8d6e63') + R(0, 130, 320, 6, '#7cb342');
    s += poly('60,130 60,70 220,98 220,130', '#d9b77e', '#8a6a3a', 2) + poly('60,70 220,98 220,102 60,74', '#bfe3f5', '#5c8aa3', 1.5, 0.8) + R(62, 112, 156, 18, '#6d4c41');
    s += EM(100, 104, '🥬', 16) + EM(140, 108, '🥬', 16) + EM(182, 112, '🌱', 15) + `<path d="M60 100a20 20 0 0 1 8 -20" fill="none" stroke="#2e7d32" stroke-width="1.5"/>`;
    s += T(240, 70, '☀️', { s: 22 }) + T(236, 100, 'Sud', { s: 9, b: 1 }) + T(10, 60, 'Arrière 40 cm', { s: 9 }) + T(228, 126, 'Avant 25 cm', { s: 9 }) + T(70, 60, 'Fenêtre inclinée de 15 à 20°', { s: 9 }) + T(10, 160, 'Compost + terre tamisée pour semis de salades, radis, épinards', { s: 8.5, c: '#fff' });
    return s + '</svg>';
  };

  S.lombri3d = () => {
    const P = iso(110, 70, 120); let s = open(320, 200, 'Lombricomposteur à bacs empilés en 3D');
    const levels = [[0, '#6a8196'], [0.3, '#7f97ac'], [0.6, '#9fb4c7']];
    levels.forEach(([z], i) => { s += box(P, 0, 0, z, 0.9, 0.6, 0.3, [PLAST[0], PLAST[1 + (i % 2 ? 0 : 0)], PLAST[2]]); });
    s += box(P, -0.02, -0.02, 0.9, 0.94, 0.64, 0.05, ['#cfd8dc', '#90a4ae', '#78909c']);
    const tap = P(0.9, 0.3, 0.06); s += R(tap[0] - 1, tap[1] - 3, 10, 5, '#455a64', { r: 2 }) + T(tap[0] + 14, tap[1] + 12, '💧', { s: 12 });
    const lab = (z, txt, y) => { const p = P(0.9, 0.3, z); return L(p[0] + 4, p[1], 238, y, '#888', 0.7) + T(240, y + 3, txt, { s: 8.5 }); };
    s += lab(0.92, 'Couvercle (aération)', 30) + lab(0.7, 'Bac 3 : compost fini', 58) + lab(0.4, 'Bac 2 : vers et déchets', 86) + lab(0.12, 'Bac 1 : jus + robinet', 128);
    s += EM(238, 160, '🪱', 18) + T(260, 165, 'Eisenia', { s: 8.5 }) + T(160, 192, '3 bacs 40 × 60 cm · à l’abri du gel et du soleil (15-25 °C)', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.mare2d = () => {
    let s = open(340, 210, 'Coupe d’une mare naturelle') + R(0, 70, 340, 140, '#8d6e63') + R(0, 62, 340, 9, '#7cb342');
    s += path('M60 66 L100 86 L150 112 L190 150 L250 150 L290 112 L320 86 L340 66 L340 70 L340 66', 'none');
    s += poly('40,66 90,84 120,112 150,162 230,162 260,112 290,84 330,66 330,170 40,170', '#6d5a3a', '#3e2f20', 0.6, 0.0);
    s += path('M40 70 L90 88 L125 114 L150 162 L230 162 L255 114 L290 88 L330 70', 'none', '#263238', 3);
    s += poly('90,86 290,86 255,114 230,162 150,162 125,114', '#4fc3f7', 'none', 0, 0.6);
    s += L(40, 86, 330, 86, '#0288d1', 1.2, 1) + T(334, 90, 'niveau d’eau', { s: 8, a: 'end', c: '#01579b' });
    s += EM(110, 78, '🌱', 15) + EM(280, 78, '🌱', 15) + EM(200, 80, '🪷', 15) + EM(48, 56, '🐸', 18) + EM(305, 54, '🦔', 16) + T(10, 28, 'Rampe en pente douce : sortie des hérissons', { s: 8.5 }) + L(280, 54, 270, 36, '#888', 0.6);
    s += T(150, 128, 'Zone profonde', { s: 9, b: 1, c: '#01579b' }) + T(150, 140, '60 à 80 cm', { s: 9, c: '#01579b' }) + T(54, 114, 'Marais', { s: 8.5, c: '#fff' }) + T(54, 125, '10 cm', { s: 8.5, c: '#fff' }) + T(240, 108, 'Moyen 30 cm', { s: 8.5, c: '#01579b' });
    s += T(10, 198, 'Sable 5 cm + feutre + bâche EPDM sans la tendre, bords cachés par des pierres', { s: 8.5, c: '#fff' });
    return s + '</svg>';
  };

  S.mareTop = () => {
    let s = open(320, 190, 'Mare vue du dessus') + R(0, 0, 320, 190, '#c5e1a5');
    s += path('M60 100 C50 50 120 28 175 40 C240 40 275 80 258 120 C245 160 170 170 115 160 C70 152 66 130 60 100 Z', '#fff59d', '#8bc34a', 2);
    s += path('M85 98 C80 66 125 48 170 56 C218 58 245 88 235 116 C225 142 170 150 128 142 C98 136 90 120 85 98 Z', '#81d4fa', '#0288d1', 1.5);
    s += path('M122 98 C120 80 150 72 178 80 C205 84 214 104 195 118 C175 130 140 124 128 112 Z', '#29b6f6', '#0277bd', 1.2);
    s += EM(100, 80, '🌱', 14) + EM(225, 92, '🌱', 14) + EM(160, 100, '🪷', 18) + EM(60, 72, '🐸', 18) + EM(268, 128, '🦔', 16) + EM(236, 54, '💠', 12);
    s += T(10, 16, 'Marais : iris, menthe aquatique', { s: 8.5 }) + T(10, 28, 'Moyen : nénuphar, myriophylle', { s: 8.5 }) + T(10, 40, 'Profond : eau libre', { s: 8.5 });
    s += T(10, 178, '3 à 6 m², semi-ombragée, bords sinueux, pierres et bois pour abriter la faune', { s: 8.5 });
    return s + '</svg>';
  };

  S.haie2d = () => {
    let s = open(340, 210, 'Haie champêtre fruitière vue du dessus') + R(0, 0, 340, 210, '#e8f5e9');
    s += R(8, 26, 324, 36, '#c8a77a', { op: 0.35, dash: 1 }) + T(10, 20, 'Bande paillée de 1 m', { s: 8.5, c: '#555' });
    const sp = ['🌰', '🍎', '🫐', '🌿', '🍒', '🌰', '🌹', '🍐', '🌿'];
    for (let i = 0; i < 9; i++) { const x = 34 + i * 34, row = i % 2; s += `<circle cx="${x}" cy="${row ? 52 : 36}" r="12" fill="#a5d6a7" stroke="#558b2f"/>` + EM(x, row ? 52 : 36, sp[i], 14); }
    s += dim(34, 78, 68, 78, '1 m') + dim(332, 36, 332, 52, '', { v: 1 }) + T(318, 76, '50 cm', { s: 8.5, a: 'end' });
    s += T(10, 100, '🌰 noisetier · 🍎 pommier sauvage · 🫐 groseillier/cassis · 🌿 sureau, cornouiller', { s: 8.5 }) + T(10, 112, '🍒 cerisier · 🌹 églantier · 🍐 poirier', { s: 8.5 }) + T(10, 130, 'Plantation en quinconce sur 2 rangs décalés (plants tous les 1 m, 60 cm pour les arbustes).', { s: 8.5 });
    s += T(10, 146, 'Planter de novembre à mars, pailler 10 cm, tailler à 30 cm la première année.', { s: 8.5 });
    return s + '</svg>';
  };

  S.haieElev = () => {
    let s = open(340, 190, 'Haie fruitière : hauteurs des espèces') + R(0, 160, 340, 30, '#8d6e63') + R(0, 156, 340, 6, '#7cb342');
    const plants = [[30, 'Noisetier', 3, 70], [75, 'Pommier', 5, 120], [120, 'Groseillier', 1.5, 36], [165, 'Sureau', 3, 80], [210, 'Cerisier', 5, 130], [255, 'Églantier', 2.5, 60], [300, 'Cassis', 1.5, 38]];
    plants.forEach(([x, n, h, px]) => { s += R(x - 2, 156 - px * 0.5, 4, px * 0.5, '#6d4c41') + E(x, 156 - px * 0.7, 20, px * 0.45, '#81c784', { st: '#388e3c' }) + T(x, 178, n, { a: 'middle', s: 7.5, c: '#fff' }) + T(x, 148 - px * 1.0 + 4, h + ' m', { a: 'middle', s: 8, c: '#555' }); });
    s += T(8, 14, 'Étages : arbres au nord, arbustes devant, petits fruits en lisière', { s: 8.5 });
    return s + '</svg>';
  };

  /* ---- plan général du jardin permaculture ---- */
  S.jardin2d = () => {
    let s = open(320, 320, 'Plan type du jardin permaculture, vue du dessus') + R(0, 0, 320, 320, '#e6f0d8') + R(4, 4, 312, 312, 'none', { st: '#7cb342', sw: 2, dash: 1 });
    s += R(12, 12, 90, 62, '#d7ccc8', { st: '#8d6e63', sw: 2 }) + poly('12,12 57,2 102,12', '#b0463c', '#6d2a22', 1) + EM(57, 44, '🏠', 24) + T(57, 66, 'Maison (zone 0)', { a: 'middle', s: 8 });
    s += R(108, 56, 22, 14, '#78909c', { st: '#37474f' }) + T(119, 80, 'Cuve', { a: 'middle', s: 7.5 }) + R(134, 56, 36, 14, '#a1887f', { st: '#5d4037' }) + T(152, 80, 'Compost', { a: 'middle', s: 7.5 });
    s += `<circle cx="130" cy="30" r="15" fill="#a5d6a7" stroke="#6d4c41" stroke-width="3"/>` + EM(130, 30, '🌿', 15) + T(130, 54, 'Spirale', { a: 'middle', s: 7.5 }) + R(152, 14, 20, 20, '#8d6e63', { st: '#5d4037', sw: 2 }) + EM(162, 24, '🥬', 14) + R(178, 14, 20, 20, '#8d6e63', { st: '#5d4037', sw: 2 }) + EM(188, 24, '🍅', 14) + T(175, 44, 'Carrés (zone 1)', { a: 'middle', s: 7.5 });
    s += R(12, 90, 128, 60, '#d7ccc8', { op: 0.5 });
    const beds = [[96, 'A', '🥬'], [112, 'B', '🍅'], [128, 'C', '🥕'], [144, 'D', '🫛']];
    beds.forEach(([y, l, e]) => { s += R(18, y, 118, 11, '#6d4c41', { st: '#3e2f20' }) + T(24, y + 8.5, l, { s: 8, c: '#fff', b: 1 }) + EM(100, y + 5.5, e, 9) + EM(120, y + 5.5, e, 9); });
    s += T(78, 164, 'Buttes de production (zone 2)', { a: 'middle', s: 8 }) + R(18, 170, 118, 9, '#ffcc80', { st: '#e65100' }) + T(78, 177.5, '🌼 bande fleurie 🌻', { a: 'middle', s: 7.5 });
    s += R(176, 90, 132, 160, '#c5e1a5', { op: 0.55 }) + T(242, 84, 'Verger forêt-jardin (zone 3)', { a: 'middle', s: 8 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 196 + c * 44, y = 110 + r * 50; s += `<circle cx="${x}" cy="${y}" r="15" fill="#81c784" stroke="#388e3c"/>` + EM(x, y, ['🍎', '🍐', '🍒', '🍑', '🌰', '🫐', '🍇', '🥝', '🍎'][r * 3 + c], 14); }
    s += E(70, 215, 38, 24, '#81d4fa', { st: '#0288d1', sw: 1.5 }) + EM(60, 214, '🪷', 14) + EM(86, 220, '🐸', 14) + T(70, 250, 'Mare', { a: 'middle', s: 8 });
    for (let x = 12; x < 308; x += 14) s += `<circle cx="${x}" cy="306" r="6" fill="#66bb6a" stroke="#388e3c"/>`;
    for (let y = 262; y < 306; y += 14) s += `<circle cx="308" cy="${y}" r="6" fill="#66bb6a" stroke="#388e3c"/>`;
    s += T(150, 296, 'Haie fruitière brise-vent', { a: 'middle', s: 8 }) + L(104, 70, 150, 90, '#bcaaa4', 4, 1) + L(78, 150, 78, 168, '#bcaaa4', 4, 1) + T(6, 316, '20 m × 20 m · chemins en BRF', { s: 8, c: '#555' });
    return s + '</svg>';
  };

  S.jardin3d = () => {
    const P = iso(160, 18, 8.2); const objs = [];
    const add = (k, fn) => objs.push([k, fn]);
    let s = open(320, 250, 'Jardin permaculture type en 3D');
    s += poly(pts(P, [[0, 0, 0], [20, 0, 0], [20, 20, 0], [0, 20, 0]]), '#cfe6b8', '#7cb342', 1);
    s += poly(pts(P, [[11, 2.5, 0], [12.2, 2.5, 0], [12.2, 20, 0], [11, 20, 0]]), '#bcaaa4', 'none', 0, 0.8);
    add(1 + 1 + 3 + 2, () => box(P, 1, 1, 0, 6, 4, 2.4, ['#b0463c', '#e0d4c8', '#cdbfb0']));
    [0, 1, 2, 3].forEach(i => add(3 + 8 + i * 2 + 1.2, () => box(P, 3, 8 + i * 2, 0, 8, 1.2, 0.4, ['#7cb342', '#6d4c41', '#5d4037'])));
    [0, 1].forEach(i => add(8.5 + i * 2 + 2 + 1.2, () => box(P, 8.5 + i * 2, 2, 0, 1.2, 1.2, 0.35, [WOOD[0], WOOD[1], WOOD[2]])));
    add(8 + 5, () => { let t = ''; [[0.9, 0.2], [0.7, 0.4], [0.5, 0.6], [0.3, 0.8]].forEach(([r, z]) => { t += cyl(P, 8, 5.5, z - 0.2, z, r, STONE, z > 0.6 ? '#c9b07a' : '#8d6e63'); }); return t; });
    add(2 + 6, () => [0, 1, 2].map(i => box(P, 2 + i * 1.1, 6.2, 0, 1, 1, 1, WOOD)).join(''));
    add(7.5, () => box(P, 7, 0.4, 0, 0.9, 0.9, 1.4, ['#90a4ae', '#78909c', '#607d8b']));
    add(15 + 3, () => poly(pts(P, ring(15.5, 3.5, 0.02, 2.3, 0, 2 * Math.PI, 36)), '#4fc3f7', '#0288d1', 1, 0.85));
    const trees = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) trees.push([13.5 + c * 2.2, 9 + r * 3.2]);
    trees.forEach(([x, y]) => add(x + y, () => { const b = P(x, y, 0), t = P(x, y, 1.8); return L(b[0], b[1], t[0], t[1], '#6d4c41', 3) + E(t[0], t[1] - 6, 11, 9, '#66bb6a', { st: '#2e7d32', sw: 0.8 }); }));
    for (let x = 1; x < 20; x += 1.6) add(x + 19.5, () => { const p = P(x, 19.5, 0.35); return E(p[0], p[1], 6, 6, '#43a047', { st: '#2e7d32', sw: 0.6 }); });
    for (let y = 8; y < 20; y += 1.6) add(19.5 + y, () => { const p = P(19.5, y, 0.35); return E(p[0], p[1], 6, 6, '#43a047', { st: '#2e7d32', sw: 0.6 }); });
    objs.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => { s += fn(); });
    const lab = (x, y, z, txt, dx, dy) => { const p = P(x, y, z); return L(p[0], p[1], p[0] + dx, p[1] + dy, '#777', 0.6) + T(p[0] + dx + (dx < 0 ? -2 : 2), p[1] + dy + 3, txt, { s: 8, a: dx < 0 ? 'end' : 'start' }); };
    s += lab(4, 3, 2.4, 'Maison', -60, -20) + lab(9, 2.6, 0.35, 'Carrés', 0, -40) + lab(8, 5.5, 0.8, 'Spirale', -44, 12) + lab(7, 11, 0.4, 'Buttes', -110, 22) + lab(15.5, 3.5, 0, 'Mare', 38, -4) + lab(16, 12, 2.2, 'Verger', 52, 14) + lab(3, 6.7, 1, 'Compost', -64, 20);
    return s + '</svg>';
  };


  /* ===== Corrections de mise en page (remplacent les versions précédentes) ===== */
  const leader = (x1, y1, x2, y2) => L(x1, y1, x2, y2, '#888', 0.7);

  S.composteur3d = () => {
    const P = iso(121, 70, 45); let s = open(320, 214, 'Composteur à 3 bacs en 3D');
    const lv = [[0.82, '#a5d6a7'], [0.62, '#8d6e63'], [0.5, '#4e342e']];
    for (let i = 0; i < 3; i++) {
      s += box(P, i, 0, 0, 1, 1, 1, WOOD);
      s += poly(pts(P, [[i + 0.08, 0.08, 1], [i + 0.92, 0.08, 1], [i + 0.92, 0.92, 1], [i + 0.08, 0.92, 1]]), '#5d4630', '#3e2f20', 0.6);
      s += poly(pts(P, [[i + 0.1, 0.1, lv[i][0]], [i + 0.9, 0.1, lv[i][0]], [i + 0.9, 0.9, lv[i][0]], [i + 0.1, 0.9, lv[i][0]]]), lv[i][1], '#3e2f20', 0.4);
      for (const z of [0.25, 0.5, 0.75]) s += L(...P(i, 1, z), ...P(i + 1, 1, z), '#8a6a3a', 0.8);
      if (i === 2) for (const z of [0.25, 0.5, 0.75]) s += L(...P(3, 0, z), ...P(3, 1, z), '#7d5f33', 0.8);
      const n = P(i + 0.5, 1, 0.5); s += `<circle cx="${f(n[0])}" cy="${f(n[1])}" r="9" fill="#fff" stroke="#3e2f20"/>` + T(n[0], n[1] + 4, String(i + 1), { a: 'middle', b: 1, s: 12 });
    }
    s += T(160, 194, '1 Remplir  ·  2 Laisser mûrir  ·  3 Utiliser', { a: 'middle', s: 10, b: 1 }) + T(160, 208, '3 bacs de 1 m × 1 m × 1 m · face avant en planches amovibles', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.butte3d = () => {
    const P = iso(66, 62, 58); const Lg = 2.2, yMax = z => 1.2 - 0.3 * z / 0.7, yMin = z => 0.3 * z / 0.7;
    let s = open(320, 200, 'Butte lasagne en 3D');
    s += poly(pts(P, [[0, yMin(0.7), 0.7], [Lg, yMin(0.7), 0.7], [Lg, yMax(0.7), 0.7], [0, yMax(0.7), 0.7]]), '#e6c35c');
    s += poly(pts(P, [[0, yMax(0), 0], [Lg, yMax(0), 0], [Lg, yMax(0.7), 0.7], [0, yMax(0.7), 0.7]]), '#b8943c');
    const layers = [[0.62, 0.7, '#6d4c41', 'Terre + paillis 5-10 cm'], [0.52, 0.62, '#4e342e', 'Compost mûr 15-20 cm'], [0.36, 0.52, '#a5d6a7', 'Feuilles, tontes, paille'], [0.24, 0.36, '#8d6e63', 'Branchages et mottes'], [0.04, 0.24, '#5d4037', 'Gros bois 20-30 cm'], [0, 0.04, '#d7ccc8', 'Carton']];
    layers.forEach(([z0, z1, c], i) => { s += poly(pts(P, [[Lg, yMin(z0), z0], [Lg, yMax(z0), z0], [Lg, yMax(z1), z1], [Lg, yMin(z1), z1]]), c, '#333', 0.4); });
    layers.forEach(([z0, z1, , name], i) => { const m = P(Lg, yMax((z0 + z1) / 2) - 0.1, (z0 + z1) / 2), ty = 38 + i * 15; s += leader(m[0], m[1], 192, ty - 3) + T(195, ty, name, { s: 8.5 }); });
    [0.4, 1.0, 1.7].forEach((x, i) => { const p = P(x, 0.6, 0.7); s += EM(p[0], p[1] - 6, ['🍅', '🎃', '🥬'][i], 17); });
    s += T(160, 176, 'Largeur 1,2 m · hauteur 60 à 80 cm au départ', { a: 'middle', s: 9, c: '#555' }) + T(160, 189, 'Longueur 3 à 10 m · elle se tasse de moitié en 2 ans', { a: 'middle', s: 9, c: '#555' });
    return s + '</svg>';
  };

  S.spirale3d = () => {
    const P = iso(112, 94, 62); let s = open(320, 200, 'Spirale aromatique en 3D');
    s += poly(pts(P, ring(0, 0, 0, 1.15, 0, 2 * Math.PI, 40)), '#a5d6a7', '#7cb342', 0.6, 0.5);
    s += poly(pts(P, ring(-0.55, 0.78, 0, 0.2, 0, 2 * Math.PI, 24)), '#64b5f6', '#1565c0', 0.8);
    const tiers = [[1.0, 0, 0.2], [0.82, 0.2, 0.4], [0.64, 0.4, 0.6], [0.46, 0.6, 0.8], [0.28, 0.8, 1.0]];
    const soilTop = ['#8d6e63', '#8d6e63', '#7a5a45', '#7a5a45', '#c9b07a'];
    tiers.forEach(([r, z0, z1], i) => { s += cyl(P, 0, 0, z0, z1, r, STONE, soilTop[i]); });
    const spots = [[0, 0, 1.0, '💜'], [0.14, 0.05, 1.0, '🌿'], [0.4, 0.3, 0.8, '🌿'], [-0.3, 0.2, 0.8, '🌱'], [0.55, 0.0, 0.6, '🌿'], [-0.1, 0.52, 0.6, '🌱'], [0.0, 0.7, 0.4, '🌿'], [-0.45, 0.4, 0.4, '🌱'], [0.7, 0.35, 0.2, '🌿'], [-0.2, 0.85, 0.2, '🌱']];
    spots.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1])).forEach(([x, y, z, e]) => { const p = P(x, y, z); s += EM(p[0], p[1] - 6, e, 14); });
    const a = P(0, 0, 1.0); s += leader(a[0] + 10, a[1] - 6, 208, 26) + T(210, 24, '☀️ Sommet sec :', { s: 9, b: 1 }) + T(210, 36, 'thym, romarin, lavande', { s: 8.5 });
    const b = P(0.7, 0.2, 0.3); s += leader(b[0] + 6, b[1], 208, 84) + T(210, 82, 'Milieu :', { s: 9, b: 1 }) + T(210, 94, 'origan, sarriette', { s: 8.5 });
    const c = P(-0.55, 0.78, 0); s += leader(c[0] - 6, c[1] + 2, 36, 152) + T(6, 164, '💧 Base humide :', { s: 9, b: 1 }) + T(6, 176, 'menthe en pot, ciboulette', { s: 8.5 });
    s += T(314, 192, 'Ø 1,8 à 2 m · hauteur 80 cm à 1 m', { a: 'end', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.spirale2d = () => {
    let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 4 * Math.PI, r = 8 + 52 * i / 120; d += (i ? 'L' : 'M') + (80 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); }
    return open(340, 200, 'Spirale aromatique vue du dessus') + path(d, 'none', '#6d4c41', 9) + path(d, 'none', '#a5d6a7', 4) + E(80, 100, 8, 8, '#e6c35c') +
      T(156, 40, '☀️ Sommet sec :', { s: 9, b: 1 }) + T(156, 52, 'thym, romarin, lavande, sauge', { s: 9 }) + T(156, 88, 'Milieu :', { s: 9, b: 1 }) + T(156, 100, 'origan, sarriette, estragon', { s: 9 }) +
      T(156, 134, 'Milieu bas :', { s: 9, b: 1 }) + T(156, 146, 'persil, coriandre, cerfeuil', { s: 9 }) + T(156, 172, '💧 Base humide :', { s: 9, b: 1 }) + T(156, 184, 'menthe (en pot), ciboulette', { s: 9 }) + '</svg>';
  };

  S.eau2d = () => {
    let s = open(340, 240, 'Récupérateur d’eau de pluie en coupe') + R(0, 200, 340, 40, '#a1887f') + R(0, 196, 340, 6, '#7cb342');
    s += R(14, 62, 66, 136, '#d7ccc8', { st: '#8d6e63' }) + poly('6,64 47,22 88,64', '#b0463c', '#6d2a22', 1) + EM(47, 130, '🏠', 28);
    s += L(88, 64, 96, 66, '#9e9e9e', 4) + L(96, 66, 96, 150, '#9e9e9e', 5) + R(89, 98, 14, 14, '#cfd8dc', { st: '#546e7a' }) + T(108, 100, 'Collecteur', { s: 8.5 }) + T(108, 110, '+ filtre', { s: 8.5 });
    s += L(96, 66, 193, 66, '#9e9e9e', 4) + L(193, 66, 193, 82, '#9e9e9e', 4);
    s += R(146, 168, 94, 30, '#b0bec5', { st: '#546e7a' }) + T(193, 187, 'Socle 30-50 cm', { a: 'middle', s: 8.5 });
    s += R(150, 82, 86, 86, '#78909c', { st: '#37474f', sw: 2, r: 6 }) + R(153, 122, 80, 43, '#4fc3f7', { op: 0.75, r: 4 }) + R(178, 78, 30, 6, '#37474f', { r: 2 });
    s += T(193, 100, 'Cuve', { a: 'middle', s: 10, c: '#fff', b: 1 }) + T(193, 112, '500 à 1 000 L', { a: 'middle', s: 8.5, c: '#fff' }) + T(193, 74, 'couvercle + grille', { a: 'middle', s: 8 });
    s += R(236, 154, 16, 6, '#455a64', { r: 2 }) + T(262, 160, '🚿', { s: 13 }) + T(244, 176, 'Robinet', { s: 8.5, a: 'middle' });
    s += L(236, 96, 296, 96, '#9e9e9e', 4) + L(296, 96, 296, 196, '#9e9e9e', 4) + T(262, 84, 'Trop-plein', { s: 8.5, b: 1, a: 'middle' }) + T(310, 120, 'vers', { s: 8.5 }) + T(304, 131, 'baissière', { s: 8.5 }) + T(304, 142, 'ou mare', { s: 8.5 });
    s += T(170, 224, 'Cuve posée sur un socle stable et de niveau', { a: 'middle', s: 9, c: '#fff' });
    return s + '</svg>';
  };

  S.hotel2d = () => {
    let s = open(320, 270, 'Hôtel à insectes vu de face');
    s += poly('20,54 160,18 300,54', '#8d4a2b', '#5d2f1a', 1.5) + R(32, 54, 256, 172, '#d9b77e', { st: '#8a6a3a', sw: 3 });
    const cell = (x, y, w, h) => R(x, y, w, h, '#efe0c0', { st: '#8a6a3a', sw: 1.5 });
    [[40, 62, 120, 78], [166, 62, 114, 78], [40, 146, 76, 72], [120, 146, 76, 72], [200, 146, 80, 72]].forEach(([x, y, w, h]) => { s += cell(x, y, w, h); });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += `<circle cx="${52 + c * 19}" cy="${76 + r * 23}" r="${[3.5, 5, 2.5, 4, 3, 5][c]}" fill="#4a3527"/>`;
    for (let i = 0; i < 28; i++) s += `<circle cx="${174 + (i % 7) * 15}" cy="${72 + Math.floor(i / 7) * 16}" r="4.5" fill="#fff8e1" stroke="#8a6a3a"/>`;
    for (let i = 0; i < 6; i++) s += E(60 + (i % 3) * 20, 166 + Math.floor(i / 3) * 30, 9, 12, '#8d6e63', { st: '#5d4037' });
    for (let i = 0; i < 14; i++) s += L(130 + (i % 7) * 10, 152 + Math.floor(i / 7) * 30, 126 + (i % 7) * 10 + 8, 184 + Math.floor(i / 7) * 30, '#d4b24c', 2);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) s += R(207 + c * 17, 154 + r * 30, 12, 24, '#b0463c', { st: '#6d2a22' }) + R(210 + c * 17, 160 + r * 30, 6, 12, '#4a3527');
    [[100, 134, '1'], [224, 134, '2'], [78, 214, '3'], [158, 214, '4'], [240, 214, '5']].forEach(([x, y, n]) => { s += `<circle cx="${x}" cy="${y - 4}" r="8" fill="#fff" stroke="#5d4037"/>` + T(x, y, n, { a: 'middle', b: 1, s: 10 }); });
    s += T(160, 242, '1 Bûches percées (abeilles maçonnes) · 2 Tiges creuses (osmies)', { a: 'middle', s: 8.5 }) + T(160, 254, '3 Pommes de pin (chrysopes) · 4 Paille et copeaux (coccinelles)', { a: 'middle', s: 8.5 }) + T(160, 266, '5 Briques creuses (guêpes solitaires) · toit qui déborde de 10 cm', { a: 'middle', s: 8.5 });
    return s + '</svg>';
  };

  S.nichoir2d = () => {
    let s = open(340, 250, 'Nichoir à mésanges, vues de face et de côté');
    const u = 5, fx = 58, fy = 40, fw = 12 * u, fh = 25 * u;
    s += R(fx, fy, fw, fh, '#d9b77e', { st: '#8a6a3a', sw: 2 }) + R(fx - 8, fy - 6, fw + 16, 8, '#8d6e63', { st: '#5d4037' });
    const hy = fy + fh - 16.5 * u; s += E(fx + fw / 2, hy, 7, 7, '#2b2b2b');
    s += leader(fx + fw / 2 + 7, hy, 134, hy - 8) + T(136, hy - 12, 'Ø 28 mm : mésange bleue', { s: 8.5 }) + T(136, hy - 2, 'Ø 32 mm : charbonnière', { s: 8.5 }) + T(136, hy + 10, 'à 15-18 cm du fond', { s: 8.5 });
    s += dim(fx, fy + fh + 12, fx + fw, fy + fh + 12, '12 cm', { dy: 13 }) + dim(44, fy, 44, fy + fh, '25 cm', { v: 1, a: 'end', dx: -5, dy: 3 });
    const sx = 246, u2 = 3.2, base = 170;
    s += R(sx, base - 35 * u2, 6, 35 * u2, '#c9a96a', { st: '#8a6a3a', sw: 1.5 }) + R(sx, base - 5, 12 * u2 + 12, 5, '#b98f55', { st: '#5d4037' });
    s += R(sx + 6 + 12 * u2, base - 25 * u2, 6, 25 * u2, '#d9b77e', { st: '#8a6a3a', sw: 1.5 }) + R(sx + 6 + 12 * u2, base - 16.5 * u2 - 4, 6, 8, '#2b2b2b');
    s += poly(`${sx - 4},${base - 35 * u2 - 6} ${sx + 12 * u2 + 20},${base - 25 * u2 - 8} ${sx + 12 * u2 + 20},${base - 25 * u2 - 2} ${sx - 4},${base - 35 * u2}`, '#8d6e63', '#5d4037', 1.5);
    s += T(sx - 6, 36, 'Toit incliné vers', { s: 8.5 }) + T(sx - 6, 46, 'l’arrière', { s: 8.5 }) + T(sx + 8, base + 14, 'Vue de côté', { s: 8.5, c: '#555' });
    s += T(170, 214, 'Façade : trou sans perchoir · une paroi mobile pour le nettoyage', { a: 'middle', s: 8.5, c: '#555' }) + T(170, 226, 'Toit : débord de 5 cm, incliné vers l’arrière', { a: 'middle', s: 8.5, c: '#555' }) + T(170, 238, 'Fixer à 2-4 m de haut, face à l’est ou au sud-est', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.tipi2d = () => {
    let s = open(340, 196, 'Tipi : vue du dessus et élévation');
    s += E(72, 86, 50, 50, '#c8e6c9', { st: '#7cb342', sw: 1 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; s += `<circle cx="${f(72 + 40 * Math.cos(a))}" cy="${f(86 + 40 * Math.sin(a))}" r="4" fill="#8d6e63" stroke="#5d4037"/>` + EM(72 + 52 * Math.cos(a), 86 + 52 * Math.sin(a), '🫛', 11); }
    s += `<circle cx="72" cy="86" r="40" fill="none" stroke="#6d4c41" stroke-dasharray="3 3"/>` + T(72, 90, 'Ø 1,2 m', { a: 'middle', s: 9 }) + T(72, 170, 'Vue du dessus', { a: 'middle', s: 9, b: 1 }) + T(72, 182, '1 perche tous les 40 cm', { a: 'middle', s: 8.5, c: '#555' });
    s += R(170, 160, 130, 5, '#8d6e63');
    for (const dx of [-36, -18, 0, 18, 36]) s += L(235 + dx, 160, 235, 24, '#8d6e63', 2.5);
    s += L(235 - 36 * 0.55, 100, 235 + 36 * 0.55, 100, '#6d4c41', 2) + `<circle cx="235" cy="24" r="4" fill="#6d4c41"/>` + dim(312, 24, 312, 160, '2,40 m', { v: 1, a: 'start', dx: -8, dy: -80 }).replace(/<text/, '<text transform="rotate(0)"');
    s += T(235, 170 + 12, 'Élévation : ficeler à 2 m', { a: 'middle', s: 9, b: 1 });
    return s + '</svg>';
  };

  S.chassis2d = () => {
    let s = open(320, 170, 'Coupe latérale du châssis') + R(0, 134, 320, 36, '#8d6e63') + R(0, 130, 320, 6, '#7cb342');
    s += poly('60,130 60,70 220,98 220,130', '#d9b77e', '#8a6a3a', 2) + poly('60,70 220,98 220,102 60,74', '#bfe3f5', '#5c8aa3', 1.5, 0.8) + R(62, 112, 156, 18, '#6d4c41');
    s += EM(100, 104, '🥬', 16) + EM(140, 108, '🥬', 16) + EM(182, 112, '🌱', 15);
    s += T(266, 74, '☀️', { s: 22, a: 'middle' }) + T(266, 100, 'Sud', { s: 9, b: 1, a: 'middle' }) + T(6, 88, 'Arrière', { s: 8.5 }) + T(6, 99, '40 cm', { s: 8.5 }) + T(228, 126, 'Avant 25 cm', { s: 8.5 }) + T(70, 54, 'Fenêtre inclinée de 15 à 20°', { s: 9, b: 1 }) + T(10, 160, 'Compost + terre tamisée : salades, radis, épinards', { s: 8.5, c: '#fff' });
    return s + '</svg>';
  };

  S.lombri3d = () => {
    const P = iso(95, 98, 90); let s = open(320, 200, 'Lombricomposteur à bacs empilés en 3D');
    [0, 0.3, 0.6].forEach((z, i) => { s += box(P, 0, 0, z, 0.9, 0.6, 0.3, [i === 2 ? '#b7c9d9' : PLAST[0], i === 1 ? '#8aa1b5' : PLAST[1], PLAST[2]]); });
    s += box(P, -0.02, -0.02, 0.9, 0.94, 0.64, 0.05, ['#cfd8dc', '#90a4ae', '#78909c']);
    const tap = P(0.9, 0.3, 0.06); s += R(tap[0] - 1, tap[1] - 3, 10, 5, '#455a64', { r: 2 }) + T(tap[0] + 12, tap[1] + 14, '💧', { s: 12 });
    const lab = (z, txt, y) => { const p = P(0.9, 0.3, z); return leader(p[0] + 2, p[1], 186, y) + T(190, y + 3, txt, { s: 8.5 }); };
    s += lab(0.93, 'Couvercle (aération)', 26) + lab(0.75, 'Bac 3 : compost fini', 56) + lab(0.45, 'Bac 2 : vers + déchets', 86) + lab(0.12, 'Bac 1 : jus + robinet', 126);
    s += EM(200, 158, '🪱', 18) + T(216, 163, 'vers Eisenia fetida', { s: 8.5 }) + T(160, 190, '3 bacs 40 × 60 cm · abri du gel et du soleil (15-25 °C)', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.mare2d = () => {
    let s = open(340, 210, 'Coupe d’une mare naturelle') + R(0, 70, 340, 140, '#8d6e63') + R(0, 62, 340, 9, '#7cb342');
    const prof = '40,70 80,86 112,86 128,120 150,120 166,160 234,160 250,120 272,120 288,86 320,86 340,70';
    s += poly('40,70 80,86 112,86 128,120 150,120 166,160 234,160 250,120 272,120 288,86 320,86 340,70 340,70 340,182 40,182', '#6d5a3a', 'none', 0);
    s += poly('82,82 318,82 320,86 288,86 272,120 250,120 234,160 166,160 150,120 128,120 112,86 80,86', '#4fc3f7', 'none', 0, 0.65);
    s += `<polyline points="${prof}" fill="none" stroke="#263238" stroke-width="3" stroke-linejoin="round"/>` + L(80, 82, 320, 82, '#0288d1', 1.2, 1);
    s += EM(97, 76, '🌱', 15) + EM(300, 76, '🌱', 15) + EM(200, 78, '🪷', 15) + EM(28, 58, '🐸', 18) + EM(322, 54, '🦔', 16);
    s += T(6, 24, 'Rampe en pente douce', { s: 8.5, b: 1 }) + T(6, 35, 'pour la sortie des hérissons', { s: 8.5 }) + leader(40, 38, 58, 76);
    s += T(80, 104, 'Marais 10 cm', { s: 8.5, c: '#fff' }) + T(112, 138, 'Palier 30 cm', { s: 8.5, c: '#fff' }) + T(200, 142, 'Profond', { a: 'middle', s: 9, b: 1, c: '#01579b' }) + T(200, 153, '60 à 80 cm', { a: 'middle', s: 8.5, c: '#01579b' });
    s += T(170, 198, 'Sable 5 cm + feutre + bâche EPDM sans la tendre, bords cachés par des pierres', { a: 'middle', s: 8.5, c: '#fff' });
    return s + '</svg>';
  };

  S.haie2d = () => {
    let s = open(340, 190, 'Haie champêtre fruitière vue du dessus') + R(0, 0, 340, 190, '#e8f5e9');
    s += R(8, 24, 324, 40, '#c8a77a', { op: 0.35, dash: 1 }) + T(10, 18, 'Bande paillée de 1 m de large', { s: 8.5, c: '#555' });
    const sp = ['🌰', '🍎', '🫐', '🌿', '🍒', '🌰', '🌹', '🍐', '🌿'];
    for (let i = 0; i < 9; i++) { const x = 34 + i * 34, row = i % 2; s += `<circle cx="${x}" cy="${row ? 52 : 36}" r="12" fill="#a5d6a7" stroke="#558b2f"/>` + EM(x, row ? 52 : 36, sp[i], 14); }
    s += dim(34, 76, 68, 76, '1 m', { dy: 12 });
    s += T(10, 108, '🌰 noisetier · 🍎 pommier sauvage · 🫐 groseillier ou cassis', { s: 8.5 }) + T(10, 120, '🌿 sureau, cornouiller · 🍒 cerisier · 🌹 églantier · 🍐 poirier', { s: 8.5 });
    s += T(10, 142, 'Deux rangs décalés (quinconce), espacés de 50 cm,', { s: 8.5 }) + T(10, 154, 'un plant par mètre (60 cm pour les arbustes).', { s: 8.5 }) + T(10, 172, 'Planter de novembre à mars, pailler de 10 cm, tailler à 30 cm la 1re année.', { s: 8.5, c: '#555' });
    return s + '</svg>';
  };

  S.haieElev = () => {
    let s = open(340, 196, 'Haie fruitière : hauteurs des espèces') + R(0, 168, 340, 28, '#8d6e63') + R(0, 164, 340, 6, '#7cb342');
    const plants = [[30, 'Noisetier', 3, 70], [75, 'Pommier', 5, 120], [120, 'Groseillier', 1.5, 36], [165, 'Sureau', 3, 80], [210, 'Cerisier', 5, 130], [255, 'Églantier', 2.5, 60], [300, 'Cassis', 1.5, 38]];
    plants.forEach(([x, n, h, px0]) => { const px = px0 * 0.85, G = 164; s += R(x - 2, G - px * 0.5, 4, px * 0.5, '#6d4c41') + E(x, G - px * 0.7, 20, px * 0.45, '#81c784', { st: '#388e3c' }) + T(x, G - px * 1.15 - 4, h + ' m', { a: 'middle', s: 8.5, c: '#555', b: 1 }) + T(x, 184, n, { a: 'middle', s: 7.5, c: '#fff' }); });
    s += T(8, 14, 'Arbres au nord, arbustes devant, petits fruits en lisière', { s: 8.5, b: 1 });
    return s + '</svg>';
  };

  S.jardin2d = () => {
    let s = open(320, 332, 'Plan type du jardin permaculture, vue du dessus') + R(0, 0, 320, 332, '#e6f0d8') + R(4, 4, 312, 324, 'none', { st: '#7cb342', sw: 2, dash: 1 });
    s += R(12, 12, 90, 62, '#d7ccc8', { st: '#8d6e63', sw: 2 }) + poly('12,12 57,2 102,12', '#b0463c', '#6d2a22', 1) + EM(57, 40, '🏠', 24) + T(57, 66, 'Maison (zone 0)', { a: 'middle', s: 8 });
    s += R(106, 60, 22, 14, '#78909c', { st: '#37474f' }) + T(117, 84, 'Cuve', { a: 'middle', s: 7.5 }) + R(134, 60, 36, 14, '#a1887f', { st: '#5d4037' }) + T(152, 84, 'Compost', { a: 'middle', s: 7.5 });
    s += `<circle cx="132" cy="30" r="15" fill="#a5d6a7" stroke="#6d4c41" stroke-width="3"/>` + EM(132, 30, '🌿', 15) + T(132, 52, 'Spirale', { a: 'middle', s: 7.5 });
    s += R(156, 14, 20, 20, '#8d6e63', { st: '#5d4037', sw: 2 }) + EM(166, 24, '🥬', 14) + R(182, 14, 20, 20, '#8d6e63', { st: '#5d4037', sw: 2 }) + EM(192, 24, '🍅', 14) + T(179, 46, 'Carrés (zone 1)', { a: 'middle', s: 7.5 });
    s += R(72, 74, 8, 20, '#bcaaa4') + R(12, 94, 128, 60, '#d7ccc8', { op: 0.5 });
    [[98, 'A', '🥬'], [114, 'B', '🍅'], [130, 'C', '🥕'], [146, 'D', '🫛']].forEach(([y, l, e]) => { s += R(18, y, 118, 11, '#6d4c41', { st: '#3e2f20' }) + T(24, y + 8.5, l, { s: 8, c: '#fff', b: 1 }) + EM(100, y + 5.5, e, 9) + EM(120, y + 5.5, e, 9); });
    s += T(76, 170, 'Buttes de production (zone 2)', { a: 'middle', s: 8 }) + R(18, 176, 118, 9, '#ffcc80', { st: '#e65100' }) + T(77, 183.5, '🌼 bande fleurie 🌻', { a: 'middle', s: 7.5 });
    s += R(176, 96, 132, 160, '#c5e1a5', { op: 0.55 }) + T(242, 90, 'Verger forêt-jardin (zone 3)', { a: 'middle', s: 8 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 196 + c * 44, y = 116 + r * 50; s += `<circle cx="${x}" cy="${y}" r="15" fill="#81c784" stroke="#388e3c"/>` + EM(x, y, ['🍎', '🍐', '🍒', '🍑', '🌰', '🫐', '🍇', '🥝', '🍎'][r * 3 + c], 14); }
    s += E(70, 222, 38, 24, '#81d4fa', { st: '#0288d1', sw: 1.5 }) + EM(60, 221, '🪷', 14) + EM(86, 227, '🐸', 14) + T(70, 256, 'Mare', { a: 'middle', s: 8 });
    for (let x = 12; x < 308; x += 14) s += `<circle cx="${x}" cy="296" r="6" fill="#66bb6a" stroke="#388e3c"/>`;
    for (let y = 268; y < 296; y += 14) s += `<circle cx="308" cy="${y}" r="6" fill="#66bb6a" stroke="#388e3c"/>`;
    s += T(150, 284, 'Haie fruitière brise-vent', { a: 'middle', s: 8 }) + T(8, 322, '20 m × 20 m · chemins en BRF', { s: 8, c: '#555' });
    return s + '</svg>';
  };

  S.jardin3d = () => {
    const P = iso(160, 18, 8.2); const objs = []; const add = (k, fn) => objs.push([k, fn]);
    let s = open(320, 216, 'Jardin permaculture type en 3D');
    s += poly(pts(P, [[0, 0, 0], [20, 0, 0], [20, 20, 0], [0, 20, 0]]), '#cfe6b8', '#7cb342', 1);
    s += poly(pts(P, [[11, 2.5, 0], [12.2, 2.5, 0], [12.2, 20, 0], [11, 20, 0]]), '#bcaaa4', 'none', 0, 0.8);
    add(7, () => box(P, 1, 1, 0, 6, 4, 2.4, ['#b0463c', '#e0d4c8', '#cdbfb0']));
    [0, 1, 2, 3].forEach(i => add(12.2 + i * 2, () => box(P, 3, 8 + i * 2, 0, 8, 1.2, 0.4, ['#7cb342', '#6d4c41', '#5d4037'])));
    [0, 1].forEach(i => add(12.7 + i * 2, () => box(P, 8.5 + i * 2, 2, 0, 1.2, 1.2, 0.35, [WOOD[0], WOOD[1], WOOD[2]])));
    add(13, () => { let t = ''; [[0.9, 0.2], [0.7, 0.4], [0.5, 0.6], [0.3, 0.8]].forEach(([r, z]) => { t += cyl(P, 8, 5.5, z - 0.2, z, r, STONE, z > 0.6 ? '#c9b07a' : '#8d6e63'); }); return t; });
    add(8, () => [0, 1, 2].map(i => box(P, 2 + i * 1.1, 6.2, 0, 1, 1, 1, WOOD)).join(''));
    add(7.5, () => box(P, 7, 0.4, 0, 0.9, 0.9, 1.4, ['#90a4ae', '#78909c', '#607d8b']));
    add(18, () => poly(pts(P, ring(15.5, 3.5, 0.02, 2.3, 0, 2 * Math.PI, 36)), '#4fc3f7', '#0288d1', 1, 0.85));
    const trees = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) trees.push([13.5 + c * 2.2, 9 + r * 3.2]);
    trees.forEach(([x, y]) => add(x + y, () => { const b = P(x, y, 0), t = P(x, y, 1.8); return L(b[0], b[1], t[0], t[1], '#6d4c41', 3) + E(t[0], t[1] - 6, 11, 9, '#66bb6a', { st: '#2e7d32', sw: 0.8 }); }));
    for (let x = 1; x < 20; x += 1.6) add(x + 19.5, () => { const p = P(x, 19.5, 0.35); return E(p[0], p[1], 6, 6, '#43a047', { st: '#2e7d32', sw: 0.6 }); });
    for (let y = 8; y < 20; y += 1.6) add(19.5 + y, () => { const p = P(19.5, y, 0.35); return E(p[0], p[1], 6, 6, '#43a047', { st: '#2e7d32', sw: 0.6 }); });
    objs.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => { s += fn(); });
    const lab = (x, y, z, txt, dx, dy) => { const p = P(x, y, z); return leader(p[0], p[1], p[0] + dx, p[1] + dy) + T(p[0] + dx + (dx < 0 ? -2 : 2), p[1] + dy + 3, txt, { s: 8, a: dx < 0 ? 'end' : 'start' }); };
    s += lab(4, 3, 2.4, 'Maison', -48, -10) + lab(9, 2.6, 0.35, 'Carrés', 22, -36) + lab(8, 5.5, 0.8, 'Spirale', 62, -2) + lab(7, 11, 0.4, 'Buttes', -78, 24) + lab(15.5, 3.5, 0, 'Mare', 40, -4) + lab(16, 12, 2.2, 'Verger', 52, 14) + lab(3, 6.7, 1, 'Compost', -64, 22);
    return s + '</svg>';
  };

  return S;
})();
