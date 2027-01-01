/* Gros plans réalistes pour la taille : rameaux avec écorce, bourgeons à bois / à fruits, sécateur, loupes (zoom) et
   repères de coupe. Chaque planche est un dessin vectoriel 340 × 250 affiché en grand. */
(() => {
  const F = n => Math.round(n * 10) / 10;
  let uid = 0;
  const DEFS = `<defs><linearGradient id="tgk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b08968"/><stop offset=".55" stop-color="#8d6748"/><stop offset="1" stop-color="#6b4a33"/></linearGradient>
    <linearGradient id="tgy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7a27a"/><stop offset=".5" stop-color="#a9784f"/><stop offset="1" stop-color="#8a5a3a"/></linearGradient>
    <linearGradient id="tgo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7a095"/><stop offset=".5" stop-color="#857d72"/><stop offset="1" stop-color="#5f584f"/></linearGradient>
    <linearGradient id="tgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccc65"/><stop offset="1" stop-color="#558b2f"/></linearGradient>
    <linearGradient id="tgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceff1"/><stop offset="1" stop-color="#90a4ae"/></linearGradient>
    <radialGradient id="tgb" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#efe6d3"/></radialGradient></defs>`;
  const FILL = { k: 'url(#tgk)', y: 'url(#tgy)', o: 'url(#tgo)', g: 'url(#tgg)', c: 'url(#tgk)' };
  const STROKE = { k: '#4e342e', y: '#5d4037', o: '#3e3a33', g: '#33691e', c: '#4e342e' };

  /* échantillonnage Catmull-Rom d'une ligne médiane avec largeur : pts = [[x, y, largeur], …] */
  function cr(pts, n) {
    n = n || 10; const P = [pts[0]].concat(pts, [pts[pts.length - 1]]), out = [];
    for (let i = 1; i < P.length - 2; i++) for (let t = 0; t < n; t++) {
      const u = t / n, f = k => 0.5 * ((2 * P[i][k]) + (-P[i - 1][k] + P[i + 1][k]) * u + (2 * P[i - 1][k] - 5 * P[i][k] + 4 * P[i + 1][k] - P[i + 2][k]) * u * u + (-P[i - 1][k] + 3 * P[i][k] - 3 * P[i + 1][k] + P[i + 2][k]) * u * u * u);
      out.push([f(0), f(1), Math.max(1, f(2))]);
    }
    out.push(pts[pts.length - 1].slice()); return out;
  }
  function frame(s, i) { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return { tx: dx / l, ty: dy / l, nx: -dy / l, ny: dx / l, ang: Math.atan2(dy, dx) * 180 / Math.PI }; }
  /* branche effilée avec écorce ; st : k gardé, y jeune, o vieux bois, g vert, c à couper (rouge) */
  function limb(pts, st, o) {
    st = st || 'k'; o = o || {}; const s = cr(pts), L = [], R = [];
    s.forEach((p, i) => { const f = frame(s, i); L.push([p[0] + f.nx * p[2] / 2, p[1] + f.ny * p[2] / 2]); R.push([p[0] - f.nx * p[2] / 2, p[1] - f.ny * p[2] / 2]); });
    const d = 'M' + L.map(q => F(q[0]) + ' ' + F(q[1])).join(' L') + ' L' + R.reverse().map(q => F(q[0]) + ' ' + F(q[1])).join(' L') + 'Z';
    let h = `<path d="${d}" fill="${FILL[st]}" stroke="${STROKE[st]}" stroke-width="1"/>`;
    if (st !== 'g') for (let i = 3; i < s.length - 2; i += 4) { const f = frame(s, i), p = s[i], k = Math.sin(i * 12.9898) * 0.5; h += `<ellipse cx="${F(p[0] + f.nx * p[2] * k * .5)}" cy="${F(p[1] + f.ny * p[2] * k * .5)}" rx="${F(Math.min(2.2, p[2] * .16))}" ry=".7" transform="rotate(${F(f.ang)} ${F(p[0])} ${F(p[1])})" fill="#f3e3cf" opacity=".65"/>`; }
    if (st === 'c') h += `<path d="${d}" fill="#e53935" fill-opacity=".32" stroke="#d32f2f" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    return { svg: h, s };
  }
  const at = (s, fr) => { const i = Math.max(0, Math.min(s.length - 1, Math.round(fr * (s.length - 1)))), f = frame(s, i), p = s[i]; return { x: p[0], y: p[1], w: p[2], ang: f.ang, nx: f.nx, ny: f.ny, tx: f.tx, ty: f.ty }; };
  /* bourgeon : kind b = à bois (pointu, plaqué), f = à fruit (gros, rond), p = floral duveteux (pêcher), g = œil de vigne */
  function bud(x, y, ang, kind, k) {
    k = k || 1; const A = { b: '<path d="M0 0 C2.2 -1 3 -4 0 -9 C-3 -4 -2.2 -1 0 0Z" fill="#7a5a43" stroke="#3e2723" stroke-width=".6"/><path d="M0 -3 C1 -5 .8 -7 0 -9" stroke="#c5e1a5" stroke-width=".9" fill="none"/>',
      f: '<path d="M0 0 C6 -2 7 -9 0 -13 C-7 -9 -6 -2 0 0Z" fill="#a1887f" stroke="#4e342e" stroke-width=".7"/><path d="M-3 -4 C0 -6 3 -4 3 -4 M-4 -7 C0 -9 4 -7 4 -7" stroke="#5d4037" stroke-width=".6" fill="none"/><path d="M0 -13 C1.5 -12 1 -10 0 -9.5" stroke="#f48fb1" stroke-width="1.6" fill="none"/>',
      p: '<ellipse cx="0" cy="-5.5" rx="5" ry="6.5" fill="#cfc6bd" stroke="#8d8378" stroke-width=".8"/><path d="M-4 -5 q4 -3 8 0 M-3 -9 q3 -2 6 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".9"/><circle cx="0" cy="-11" r="1.2" fill="#f48fb1"/>',
      g: '<ellipse cx="0" cy="-4" rx="4.6" ry="5.2" fill="#b98f66" stroke="#5d4037" stroke-width=".7"/><path d="M-3 -4 q3 -3 6 0 M-2 -7 q2 -1.6 4 0" stroke="#8d6e63" stroke-width=".6" fill="none"/><path d="M-4.5 -2 q-2 1 0 3 M4.5 -2 q2 1 0 3" stroke="#d7ccc8" stroke-width=".8" fill="none"/>' };
    return `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(ang + 90)}) scale(${k})">${A[kind]}</g>`;
  }
  const leaf = (x, y, ang, k, col) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(ang)}) scale(${k || 1})"><path d="M0 0 C8 -7 22 -7 30 0 C22 7 8 7 0 0Z" fill="${col || '#7cb342'}" stroke="#33691e" stroke-width=".8"/><path d="M0 0 L29 0 M9 0 L15 -4 M9 0 L15 4 M18 0 L23 -3 M18 0 L23 3" stroke="#33691e" stroke-width=".6" fill="none" opacity=".8"/></g>`;
  const cutFace = (x, y, ang, w) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(ang)})"><ellipse cx="0" cy="0" rx="${F(w * .22)}" ry="${F(w / 2)}" fill="#f6e3bd" stroke="#a87b4a" stroke-width=".9"/><ellipse cx="0" cy="0" rx="${F(w * .13)}" ry="${F(w * .3)}" fill="none" stroke="#caa36b" stroke-width=".6"/><circle cx="0" cy="0" r="${F(Math.max(.8, w * .06))}" fill="#c7a26a"/></g>`;
  const cutLine = (x1, y1, x2, y2) => `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="#d32f2f" stroke-width="2" stroke-dasharray="4 2.5"/>`;
  const secateur = (x, y, rot, k) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${rot}) scale(${k || 1})"><path d="M0 0 C10 -4 24 -3 34 5 L34 9 C24 3 10 1 0 4Z" fill="url(#tgs)" stroke="#455a64" stroke-width=".8"/><path d="M0 -1 C9 -9 22 -11 32 -5 L30 -2 C21 -7 9 -6 2 1Z" fill="#cfd8dc" stroke="#455a64" stroke-width=".8"/><path d="M30 4 L96 34" stroke="#c62828" stroke-width="7" stroke-linecap="round"/><path d="M28 -3 L94 -28" stroke="#263238" stroke-width="7" stroke-linecap="round"/><circle cx="31" cy="1" r="2.3" fill="#90a4ae" stroke="#37474f" stroke-width=".8"/></g>`;
  const fit = (x, y, lines, size, anchor) => {
    const w = Math.max(...lines.map(l => l.replace(/<[^>]+>/g, '').length)) * size * 0.52, h = (lines.length - 1) * (size + 2);
    if (anchor === 'end') { if (x - w < 4) x = 4 + w; } else if (x + w > 336) x = Math.max(4, 336 - w);
    if (y > 246 - h) y = 246 - h; if (y < size + 3) y = size + 3; return [x, y];
  };
  const T = (x, y, t, o) => { o = o || {}; const lines = Array.isArray(t) ? t : [t], sz = o.s || 9.5; [x, y] = fit(x, y, lines, sz, o.a); return `<text x="${F(x)}" y="${F(y)}" font-size="${sz}" fill="${o.c || '#263238'}" font-weight="${o.b ? 700 : 400}" text-anchor="${o.a || 'start'}" stroke="#fffdf7" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${lines.map((l, i) => `<tspan x="${F(x)}" dy="${i ? sz + 2 : 0}">${l}</tspan>`).join('')}</text>`; };
  const lab = (px, py, tx, ty, t, o) => {
    o = o || {}; const col = o.c || '#263238', lines = Array.isArray(t) ? t : [t], sz = o.s || 9.5;
    let X = tx + (o.a === 'end' ? -3 : 3), Y = ty + (o.dy == null ? 3 : o.dy); [X, Y] = fit(X, Y, lines, sz, o.a);
    return `<line x1="${px}" y1="${py}" x2="${F(X - 3)}" y2="${F(Y - 3)}" stroke="${col}" stroke-width="1"/><circle cx="${px}" cy="${py}" r="2.2" fill="#fff" stroke="${col}" stroke-width="1.2"/>` + T(X, Y, t, { c: col, a: o.a, b: o.b, s: o.s });
  };
  const num = (x, y, n, col) => `<circle cx="${x}" cy="${y}" r="7" fill="${col || '#1565c0'}" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${y + 3.4}" font-size="9.5" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;
  /* loupe : redessine la scène agrandie dans un cercle */
  function zoom(cx, cy, r, k, sx, sy, draw) {
    const id = 'tz' + (++uid);
    return `<circle cx="${sx}" cy="${sy}" r="${F(r / k)}" fill="none" stroke="#1565c0" stroke-width="1.2" stroke-dasharray="3 2"/><line x1="${sx}" y1="${sy}" x2="${cx}" y2="${cy}" stroke="#1565c0" stroke-width=".9" stroke-dasharray="3 3" opacity=".6"/><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffdf7"/><g clip-path="url(#${id})"><g transform="translate(${cx} ${cy}) scale(${k}) translate(${-sx} ${-sy})">${draw()}</g></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1565c0" stroke-width="2.4"/>`;
  }
  const plate = body => `<svg viewBox="0 0 340 250" class="plan light tgp" role="img" aria-label="Gros plan de taille">${DEFS}<rect width="340" height="250" fill="url(#tgb)"/>${body}</svg>`;
  const soil = y => `<rect x="0" y="${y}" width="340" height="${250 - y}" fill="#8d6e63"/><rect x="0" y="${y}" width="340" height="5" fill="#6d4c41"/><g fill="#5d4037" opacity=".5">${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 37) % 340}" cy="${y + 9 + (i * 17) % (240 - y)}" r="${1 + i % 3 * .6}"/>`).join('')}</g>`;

  /* ============================ PLANCHES UNIVERSELLES ============================ */
  const U = {};
  U.anatomie = { titre: 'Lire un rameau : bois, fruits et âge', pts: ['Le rameau de l’année est lisse et plus clair ; le bois de 2 ans est plus gris et rugueux. La limite entre les deux est marquée par un anneau de petites cicatrices (les écailles du bourgeon de l’an passé).', 'Un bourgeon à bois est pointu et plaqué contre le rameau : il donnera une pousse. Un bourgeon à fruit est plus gros et rond : il donnera fleurs puis fruits.', 'On taille toujours au-dessus d’un bourgeon à bois, jamais sans bourgeon : le rameau sécherait jusqu’au bourgeon suivant.'],
    draw() {
      const o = limb([[-8, 206, 24], [60, 198, 22], [130, 182, 20], [184, 164, 17]], 'o'), y = limb([[182, 164, 13], [226, 142, 11], [272, 120, 9.5], [318, 96, 8]], 'y');
      let s = o.svg + y.svg + `<path d="M176 152 q5 12 0 26 M181 151 q5 12 0 26 M186 150 q4 12 0 24" stroke="#4e342e" stroke-width="1" fill="none" opacity=".7"/>`;
      const b1 = at(y.s, .28), b2 = at(y.s, .5), b3 = at(y.s, .72), b4 = at(y.s, 1);
      s += bud(b1.x + b1.nx * -b1.w / 2, b1.y + b1.ny * -b1.w / 2, b1.ang - 38, 'b', 1.3) + bud(b2.x + b2.nx * b2.w / 2, b2.y + b2.ny * b2.w / 2, b2.ang + 38, 'b', 1.3) + bud(b3.x - b3.nx * b3.w / 2, b3.y - b3.ny * b3.w / 2, b3.ang - 38, 'f', 1.3) + bud(b4.x, b4.y, b4.ang, 'f', 1.5);
      s += lab(b1.x - b1.nx * 6, b1.y - b1.ny * 8, 8, 96, ['Bourgeon à bois :', 'pointu, plaqué'], { c: '#33691e', b: 1 });
      s += lab(b3.x - b3.nx * 8, b3.y - b3.ny * 14, 150, 44, ['Bourgeon à fruit : gros et rond', '(il donnera fleurs et fruits)'], { c: '#ad1457', b: 1 });
      s += lab(b4.x + 6, b4.y - 5, 206, 22, 'Bourgeon terminal', { c: '#5d4037', b: 1 });
      s += lab(230, 144, 232, 190, 'Rameau de l’année : lisse, clair', { c: '#5d4037', b: 1 });
      s += lab(182, 176, 118, 236, ['Anneau de cicatrices =', 'limite du bois d’un an'], { c: '#c62828', b: 1 });
      s += lab(50, 200, 6, 160, ['Bois de 2 ans :', 'gris, rugueux'], { c: '#455a64', b: 1 });
      return s;
    } };

  U.coupe = { titre: 'La bonne coupe en gros plan', pts: ['Coupez à 5 mm environ au-dessus d’un bourgeon tourné vers l’extérieur : la pousse partira vers l’extérieur et le centre restera aéré.', 'Le biseau est incliné à l’opposé du bourgeon, de la pointe haute (côté opposé) vers le bas (côté bourgeon) : l’eau de pluie s’écoule sans mouiller le bourgeon.', 'Trop près, le bourgeon est abîmé ; trop loin, le chicot sèche et devient un point d’entrée pour les maladies.'],
    draw() {
      const scene = () => limb([[-6, 222, 11], [80, 196, 10], [150, 170, 9], [200, 148, 8.4]], 'y').svg + bud(168, 156, -120, 'b', 2.2) + cutFace(203, 146.5, 24, 9);
      const rest = limb([[205, 146, 8], [250, 124, 7], [300, 100, 6.4], [342, 82, 6]], 'c').svg;
      let s = scene() + rest + cutLine(192, 158, 214, 134) + secateur(205, 140, -130, 0.95);
      s += lab(168, 152, 12, 140, ['Bourgeon tourné vers', 'l’extérieur'], { c: '#33691e', b: 1 });
      s += T(16, 40, 'Coupe en biseau :', { b: 1, c: '#d32f2f', s: 10.5 }) + T(16, 53, 'inclinée à l’opposé du bourgeon', { c: '#d32f2f', s: 9.5 });
      s += zoom(262, 188, 52, 3.2, 192, 141, () => limb([[-6, 222, 11], [80, 196, 10], [150, 170, 9], [200, 148, 8.4]], 'y').svg + bud(168, 156, -120, 'b', 2.2) + cutFace(203, 146.5, 24, 9) + limb([[205, 146, 8], [250, 124, 7]], 'c').svg);
      s += T(12, 236, 'Coupe à ≈ 5 mm (l’épaisseur d’un crayon) au-dessus du bourgeon', { c: '#1565c0', b: 1, s: 9 });
      return s;
    } };

  U.branche = { titre: 'Couper une grosse branche en 3 temps', pts: ['① À 30 cm du tronc, entaillez par‑dessous jusqu’au tiers de l’épaisseur : l’écorce ne se déchirera pas en retombant.', '② À 3 cm plus loin, sciez par‑dessus, jusqu’à ce que la branche tombe.', '③ Sciez le chicot juste à l’extérieur du bourrelet (le « collier ») à la base de la branche, sans l’entamer : la plaie se referme seule. Badigeonnez d’un cicatrisant les coupes de plus de 3 cm.'],
    draw() {
      const tr = limb([[50, 262, 64], [48, 170, 60], [56, 60, 54], [62, -10, 48]], 'o').svg;
      const br = () => limb([[86, 150, 34], [132, 128, 28], [210, 100, 22], [290, 72, 17], [345, 55, 14]], 'k').svg;
      let s = tr + `<path d="M76 102 C96 112 108 132 106 168 C94 164 82 160 72 160Z" fill="#8a7763" opacity=".55"/>` + br();
      s += `<ellipse cx="96" cy="142" rx="11" ry="26" fill="#7a6a58" opacity=".75" transform="rotate(-18 96 142)"/>`;
      s += limb([[86, 150, 34], [132, 128, 28]], 'k').svg;
      s += cutLine(152, 108, 160, 150) + cutLine(178, 90, 184, 126) + cutLine(112, 100, 124, 170);
      s += num(160, 160, 1) + num(188, 80, 2) + num(124, 182, 3);
      s += lab(96, 143, 112, 206, ['Collier (bourrelet) :', 'ne jamais le couper'], { c: '#6d4c41', b: 1 });
      s += T(176, 40, ['Entaille par dessous (1),', 'puis coupe par dessus (2)'], { c: '#d32f2f', b: 1 });
      s += zoom(286, 196, 46, 2.6, 106, 140, () => tr + br() + `<ellipse cx="96" cy="142" rx="11" ry="26" fill="#7a6a58" opacity=".75" transform="rotate(-18 96 142)"/>` + cutLine(112, 100, 124, 170));
      return s;
    } };

  /* ============================ POMMIER / POIRIER ============================ */
  const PO = {};
  PO.fruitiers = { titre: 'Pommier, poirier : reconnaître les organes fruitiers', pts: ['Le dard est un petit bourgeon à bois pointu : il deviendra lambourde. Ne le coupez pas.', 'La lambourde (rameau court à gros bourgeon rond) porte les fleurs : conservez-la.', 'La bourse est le renflement qui reste après la fructification : elle refleurira, ne la coupez jamais, et ne cassez pas les fruits en cueillant.', 'Une brindille longue et fine se raccourcit à 3 ou 4 yeux ; si elle est couronnée par un bourgeon à fruit, laissez‑la.'],
    draw() {
      const m = limb([[-8, 214, 17], [90, 196, 15], [190, 176, 13], [345, 150, 11]], 'o');
      let s = m.svg;
      const dard = limb([[64, 204, 7], [66, 178, 5.5], [67, 162, 4.6]], 'k'); s += dard.svg + bud(67, 162, -92, 'b', 1.5);
      const lamb = limb([[126, 192, 8], [132, 168, 8], [138, 150, 8.5]], 'k'); s += lamb.svg + `<path d="M126 176 q6 -3 12 0 M127 166 q6 -3 12 0" stroke="#3e2723" stroke-width=".9" fill="none"/>` + bud(138, 148, -85, 'f', 1.7);
      const bo = limb([[208, 174, 9], [212, 146, 12], [218, 120, 17]], 'k'); s += bo.svg + limb([[216, 118, 5.5], [204, 92, 4.5]], 'y').svg + limb([[222, 118, 5.5], [238, 90, 4.5]], 'y').svg + bud(204, 92, -110, 'b', 1.2) + bud(238, 90, -70, 'f', 1.4);
      const br = limb([[282, 162, 5.5], [296, 126, 4.6], [292, 86, 4], [306, 50, 3.4], [322, 22, 3]], 'y'); s += br.svg + bud(296, 126, -30, 'b', 1) + bud(292, 88, 200, 'b', 1) + bud(322, 22, -70, 'f', 1.3);
      s += lab(67, 162, 8, 120, ['DARD', 'à laisser'], { c: '#33691e', b: 1 });
      s += lab(138, 148, 88, 64, ['LAMBOURDE', 'à conserver (fleurs)'], { c: '#ad1457', b: 1 });
      s += lab(218, 120, 170, 40, ['BOURSE : ne jamais couper'], { c: '#6d4c41', b: 1 });
      s += lab(292, 88, 168, 222, ['BRINDILLE longue : raccourcir', 'à 3–4 yeux (sauf si couronnée)'], { c: '#c62828', b: 1 });
      s += cutLine(286, 60, 300, 72);
      return s;
    } };
  PO.charpentiere = { titre: 'Raccourcir le prolongement d’une charpentière', pts: ['Repérez la pousse de l’année (lisse, plus claire) au bout de la charpentière : c’est le « prolongement ».', 'Raccourcissez‑la d’un tiers environ, au‑dessus d’un bourgeon tourné vers l’extérieur et vers le haut.', 'Vous obtenez des ramifications plus fournies, et la branche garde son angle d’ouverture.'],
    draw() {
      const m = limb([[-8, 232, 30], [70, 210, 26], [150, 182, 21], [206, 152, 16]], 'o');
      const y1 = limb([[204, 152, 13], [246, 126, 11], [288, 102, 9]], 'y'), y2 = limb([[288, 102, 9], [318, 82, 7.4], [346, 60, 6]], 'c');
      let s = m.svg + y1.svg + y2.svg;
      const b1 = at(y1.s, .35), b2 = at(y1.s, .7), b3 = at(y1.s, 1);
      s += bud(b1.x + b1.nx * b1.w / 2, b1.y + b1.ny * b1.w / 2, b1.ang + 40, 'b', 1.5) + bud(b2.x - b2.nx * b2.w / 2, b2.y - b2.ny * b2.w / 2, b2.ang - 40, 'b', 1.6) + bud(b3.x - b3.nx * 3, b3.y - b3.ny * 3, b3.ang - 42, 'b', 1.6);
      s += cutFace(290, 101, 30, 9.5) + cutLine(280, 112, 302, 92) + secateur(292, 96, -140, .9);
      s += T(8, 24, 'Prolongement de l’année', { b: 1, c: '#5d4037', s: 10.5 }) + T(8, 37, '(pousse lisse et claire)', { c: '#5d4037' });
      s += lab(262, 116, 150, 160, ['Couper le dernier tiers', 'de la pousse'], { c: '#d32f2f', b: 1 });
      s += lab(b3.x - b3.nx * 4, b3.y - b3.ny * 5, 120, 100, ['Couper au-dessus d’un', 'bourgeon extérieur ✔'], { c: '#2e7d32', b: 1 });
      s += lab(b1.x + b1.nx * 6, b1.y + b1.ny * 8, 168, 222, ['Bourgeon vers l’intérieur ✘', 'à ne pas choisir'], { c: '#c62828', b: 1 });
      s += lab(120, 196, 6, 118, ['Bois de plus de 1 an :', 'on n’y touche pas'], { c: '#455a64', b: 1 });
      return s;
    } };

  /* ============================ PÊCHER ============================ */
  const PE = {};
  PE.mixte = { titre: 'Pêcher : rameau mixte et bourgeons triples', pts: ['Le pêcher porte ses fruits sur le bois de l’an dernier. Sur un rameau, repérez les « triplets » : 2 bourgeons à fleurs ronds et duveteux entourant 1 bourgeon à bois pointu.', 'Raccourcissez le rameau au‑dessus d’un triplet ou d’un bourgeon à bois : ne coupez jamais au‑dessus d’un bourgeon à fleur isolé, le rameau sécherait.', 'Après la récolte, coupez le rameau qui a fructifié juste au‑dessus du rameau de remplacement, près de sa base.'],
    draw() {
      const t = limb([[-8, 222, 10], [70, 196, 9.4], [150, 170, 8.6], [230, 140, 7.6], [300, 114, 6.6], [346, 96, 6]], 'y');
      let s = t.svg;
      const trip = (f, side) => { const p = at(t.s, f), nx = side * p.nx, ny = side * p.ny, ox = p.x + nx * p.w / 2, oy = p.y + ny * p.w / 2; return bud(ox + p.tx * -3, oy + p.ty * -3, p.ang + side * 70, 'p', .95) + bud(ox + p.tx * 4, oy + p.ty * 4, p.ang + side * 70, 'p', .95) + bud(ox + p.tx * 0.5, oy + p.ty * 0.5, p.ang + side * 30, 'b', 1.15); };
      s += trip(.22, -1) + trip(.45, -1) + trip(.66, -1) + trip(.86, -1);
      const c = at(t.s, .96); s += cutLine(c.x - 8, c.y + 8, c.x + 8, c.y - 8);
      s += zoom(86, 90, 66, 3.6, at(t.s, .66).x, at(t.s, .66).y - 6, () => t.svg + trip(.66, -1) + trip(.45, -1));
      s += lab(at(t.s, .45).x, at(t.s, .45).y - 10, 168, 44, ['Triplet : 2 bourgeons à fleurs', '+ 1 bourgeon à bois au milieu'], { c: '#ad1457', b: 1 });
      s += lab(c.x, c.y, 236, 206, ['Couper juste au-dessus d’un', 'triplet ou d’un bourgeon à bois'], { c: '#d32f2f', b: 1 });
      s += T(180, 238, 'Jamais au-dessus d’une fleur isolée ✘', { c: '#c62828', b: 1 });
      return s;
    } };

  /* ============================ BOUQUET DE MAI (cerisier, prunier, abricotier) ============================ */
  const BM = {};
  BM.bouquet = { titre: 'Cerisier, prunier, abricotier : bouquets de mai', pts: ['Le « bouquet de mai » est un rameau très court (1 à 3 cm) qui porte une couronne de bourgeons à fleurs et un bourgeon à bois au centre. Il fructifie plusieurs années de suite : ne le coupez jamais.', 'Coupez plutôt les gourmands verticaux, les branches mortes ou croisées, et raccourcissez légèrement les prolongements.', 'Taillez juste après la récolte (juillet‑août) ou en été sec, jamais en hiver (gommose, chancre).'],
    draw() {
      const m = limb([[-8, 200, 24], [90, 178, 21], [200, 146, 17], [346, 100, 13]], 'o'); let s = m.svg;
      const spur = (x, y, k, open) => { let g = limb([[x, y, 8 * k], [x + 2, y - 10 * k, 7 * k], [x + 3, y - 20 * k, 7 * k]], 'k').svg; const cx = x + 3, cy = y - 20 * k; for (let i = 0; i < 7; i++) { const a = -160 + i * 22; g += leaf(cx, cy, a, .22 * k, '#8bc34a'); } for (let i = 0; i < 6; i++) { const a = (-150 + i * 24) * Math.PI / 180, r = 9 * k; g += open ? `<g transform="translate(${F(cx + Math.cos(a) * r)} ${F(cy + Math.sin(a) * r)})"><circle r="${3.2 * k}" fill="#fff" stroke="#e1bee7" stroke-width=".8"/><circle r="${1 * k}" fill="#fbc02d"/></g>` : bud(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3, -150 + i * 24 + 90 - 90, 'f', .8 * k); } return g; };
      s += spur(70, 184, 1.3) + spur(150, 162, 1.3) + spur(238, 134, 1.3) + spur(300, 110, 1.2);
      s += limb([[250, 130, 6], [262, 80, 5], [270, 40, 4]], 'c').svg + cutFace(270, 40, 0, 4);
      s += lab(73, 154, 8, 100, ['Bouquet de mai :', 'ne jamais couper'], { c: '#ad1457', b: 1 });
      s += lab(262, 80, 196, 30, ['Gourmand vertical :', 'à supprimer'], { c: '#d32f2f', b: 1 });
      s += zoom(250, 200, 48, 2.3, 153, 140, () => m.svg + spur(150, 162, 1.3, true));
      s += T(8, 236, 'Loupe : le même bouquet en fleurs', { c: '#1565c0', s: 9 });
      return s;
    } };

  /* ============================ VIGNE ============================ */
  const VI = {};
  VI.baguette = { titre: 'Vigne : la baguette et ses yeux', pts: ['Au Guyot simple, on garde une baguette de 6 à 10 yeux (bourgeons), arquée et attachée sur le fil du bas : elle portera les grappes.', 'Comptez les yeux à partir de la base ; coupez 2 cm au‑dessus du dernier œil conservé.', 'À côté, un courson de 2 yeux produira les futures baguettes.'],
    draw() {
      const cane = limb([[4, 200, 11], [70, 160, 10], [150, 130, 9], [230, 120, 8], [300, 124, 7]], 'y'); let s = `<line x1="0" y1="150" x2="340" y2="150" stroke="#607d8b" stroke-width="2"/>` + cane.svg;
      const pos = [.12, .24, .36, .48, .6, .72, .84, .95];
      pos.forEach((f, i) => { const p = at(cane.s, f); s += `<ellipse cx="${F(p.x)}" cy="${F(p.y)}" rx="${p.w * .7}" ry="${p.w * .45}" transform="rotate(${F(p.ang)} ${F(p.x)} ${F(p.y)})" fill="#8d6748" stroke="#4e342e" stroke-width=".8"/>` + bud(p.x + (i % 2 ? 1 : -1) * p.nx * p.w / 2, p.y + (i % 2 ? 1 : -1) * p.ny * p.w / 2, p.ang + (i % 2 ? 1 : -1) * 75, 'g', 1.7) + num(F(p.x - (i % 2 ? 1 : -1) * p.nx * 18), F(p.y - (i % 2 ? 1 : -1) * p.ny * 18), i + 1, '#7b1fa2'); });
      const e = at(cane.s, 1); s += limb([[296, 124, 6.6], [330, 128, 6], [350, 132, 5.6]], 'c').svg + cutLine(e.x + 14, e.y - 10, e.x + 12, e.y + 14);
      s += `<path d="M76 146 l0 10 M200 120 l0 34" stroke="#2e7d32" stroke-width="2.4" opacity=".8"/>` + lab(200, 138, 176, 222, ['Attache sur le fil du bas', '(la baguette est arquée)'], { c: '#2e7d32', b: 1 });
      s += lab(e.x + 13, e.y + 2, 196, 40, ['Couper à 2 cm au-dessus', 'du dernier œil (ici le 8e)'], { c: '#d32f2f', b: 1 });
      s += lab(at(cane.s, .12).x - 4, at(cane.s, .12).y - 12, 8, 90, ['Œil n° 1 (le plus', 'proche du pied)'], { c: '#7b1fa2', b: 1 });
      return s;
    } };
  VI.noeud = { titre: 'Vigne : couper entre deux nœuds', pts: ['Sur un sarment, les yeux sont portés par des nœuds renflés. Entre deux nœuds, le sarment est creux (la moelle), mais chaque nœud est fermé par une cloison pleine, le diaphragme.', 'Coupez 2 cm au‑dessus de l’œil, dans l’entre‑nœud : la cloison voisine protège l’œil du dessèchement.', 'Ne coupez jamais juste au‑dessus de l’œil : il sécherait et ne partirait pas.'],
    draw() {
      const cane = limb([[-8, 178, 16], [90, 156, 15], [190, 124, 14], [300, 90, 13]], 'y'); let s = cane.svg;
      [.22, .62].forEach((f, i) => { const p = at(cane.s, f); s += `<ellipse cx="${F(p.x)}" cy="${F(p.y)}" rx="9" ry="${p.w * .7}" transform="rotate(${F(p.ang)} ${F(p.x)} ${F(p.y)})" fill="#8d6748" stroke="#4e342e" stroke-width="1"/>` + bud(p.x - p.nx * p.w * .5, p.y - p.ny * p.w * .5, p.ang - 70, 'g', 2.3); });
      const n2 = at(cane.s, .62); s += cutLine(n2.x + 40, n2.y + 2, n2.x + 64, n2.y - 24) + secateur(n2.x + 52, n2.y - 10, -140, .8);
      s += `<g transform="translate(16 206)"><rect x="0" y="-11" width="130" height="22" rx="3" fill="#f3e5c8" stroke="#8d6748" stroke-width="1.3"/><rect x="38" y="-11" width="7" height="22" fill="#8d6748"/><rect x="96" y="-11" width="7" height="22" fill="#8d6748"/><text x="20" y="3" font-size="8" fill="#6d4c41" text-anchor="middle">creux</text><text x="70" y="3" font-size="8" fill="#6d4c41" text-anchor="middle">moelle creuse</text></g>`;
      s += T(16, 188, 'Coupe longitudinale d’un sarment', { c: '#1565c0', s: 9, b: 1 }) + lab(41, 206, 160, 232, ['Diaphragme : cloison pleine', 'qui protège l’œil'], { c: '#6d4c41', b: 1 });
      s += lab(n2.x + 52, n2.y - 10, 190, 34, ['Couper à 2 cm au-dessus', 'de l’œil, dans l’entre-nœud'], { c: '#d32f2f', b: 1 });
      return s;
    } };

  /* ============================ PETITS FRUITS ============================ */
  const PF = {};
  PF.framboisier = { titre: 'Framboisier : couper au ras du sol', pts: ['Les tiges qui ont fructifié (brun grisâtre, écorce qui s’écaille) se coupent au ras du sol, à 2 ou 3 cm, sans laisser de chicot.', 'Les tiges vertes de l’année se conservent : 8 à 10 par mètre, palissées. Supprimez les drageons qui s’échappent hors du rang.', 'Pour les variétés remontantes, on coupe toutes les tiges en février.'],
    draw() {
      let s = soil(168);
      [60, 100].forEach(x => { s += limb([[x, 170, 9], [x - 3, 120, 8], [x - 5, 60, 7], [x - 8, 14, 6]], 'c').svg; });
      [52, 92].forEach((x, i) => { s += limb([[x + 14, 170, 9], [x + 14, 158, 8.4]], 'o').svg + cutFace(x + 14, 157, 0, 8); });
      s += limb([[150, 172, 9], [152, 120, 8], [150, 60, 7], [158, 16, 6]], 'g').svg + limb([[190, 172, 8], [188, 120, 7], [194, 70, 6], [190, 30, 5]], 'g').svg + limb([[230, 172, 7], [240, 150, 6.4], [262, 146, 5.6]], 'g').svg;
      [[120, 150], [170, 100], [150, 80]].forEach(([x, y]) => { s += leaf(x, y, -40, .5, '#7cb342'); });
      s += `<g stroke="#a1887f" stroke-width="1.4" fill="none" opacity=".85"><path d="M60 190 q-8 24 -26 40 M60 190 q10 24 22 44 M150 192 q-4 26 2 48 M150 192 q16 22 40 38 M200 192 q8 24 6 46"/></g>`;
      s += secateur(118, 150, 200, .9) + cutLine(112, 160, 136, 150);
      s += lab(60, 90, 10, 24, ['Tiges ayant fructifié :', 'couper à 2-3 cm du sol'], { c: '#d32f2f', b: 1 });
      s += lab(190, 70, 226, 44, ['Tiges vertes de l’année :', 'à conserver et à palisser'], { c: '#2e7d32', b: 1 });
      s += lab(246, 147, 214, 124, ['Drageon hors du rang :', 'à supprimer'], { c: '#c62828', b: 1 });
      s += T(200, 216, 'racines traçantes', { c: '#f3e5d8', s: 9 });
      return s;
    } };
  PF.cassis = { titre: 'Cassissier : supprimer les vieilles tiges à la base', pts: ['Les vieilles tiges sont épaisses, à l’écorce foncée, presque noire, et portent de courts rameaux. Les jeunes sont plus claires et lisses.', 'Chaque hiver, coupez au ras du sol un tiers des plus vieilles (scie d’élagage ou sécateur à deux mains).', 'Gardez 10 à 12 tiges de 1 à 3 ans, bien réparties, pour un buisson aéré.'],
    draw() {
      let s = soil(176);
      [[70, 40, 'c'], [112, 30, 'c']].forEach(([x, w]) => { s += limb([[x, 178, 17], [x - 4, 130, 14], [x - 12, 70, 12], [x - 18, 10, 10]], 'c').svg; });
      s += limb([[150, 178, 11], [152, 120, 9.4], [150, 60, 8.4], [146, 12, 7]], 'k').svg + limb([[190, 178, 10], [198, 120, 8.6], [206, 60, 7.4], [212, 14, 6.4]], 'k').svg + limb([[232, 178, 9], [246, 130, 7.6], [270, 86, 6.4]], 'y').svg + limb([[270, 178, 8], [290, 140, 6.4], [322, 112, 5.4]], 'y').svg;
      [[66, 150], [104, 120]].forEach(([x, y]) => { s += leaf(x, y, 30, .5, '#558b2f'); });
      s += cutFace(71, 175, 0, 16) + secateur(38, 168, 20, .9);
      s += lab(70, 100, 8, 30, ['Vieille tige : écorce foncée,', 'grosse, ramifiée → couper au sol'], { c: '#d32f2f', b: 1 });
      s += lab(206, 60, 190, 228, ['Tige de 1 à 3 ans : claire,', 'lisse → à conserver'], { c: '#2e7d32', b: 1 });
      s += lab(270, 112, 214, 30, ['Jeunes tiges : le buisson', 'se renouvelle'], { c: '#2e7d32', b: 1 });
      return s;
    } };
  PF.groseillier = { titre: 'Groseillier : lambourdes à 2 yeux', pts: ['Le groseillier fructifie sur des rameaux courts (lambourdes) implantés sur le bois de 2 ans et plus.', 'Raccourcissez chaque rameau latéral de l’année à 2 yeux : ils forment de nouvelles lambourdes.', 'Raccourcissez les prolongements d’un tiers et supprimez les branches qui retombent.'],
    draw() {
      const m = limb([[-8, 196, 22], [90, 176, 19], [200, 146, 16], [346, 108, 13]], 'o'); let s = m.svg;
      const lat = (x, y, dx, dy, st) => limb([[x, y, 7], [x + dx * .5, y + dy * .5, 6], [x + dx, y + dy, 5]], st);
      const L1 = lat(70, 176, 10, -70, 'c'), keep1 = limb([[70, 176, 7], [72, 158, 6.4], [74, 144, 6]], 'k');
      s += L1.svg + keep1.svg + bud(73, 150, -88, 'b', 1.4) + bud(72, 160, -120, 'b', 1.3);
      s += limb([[160, 156, 7], [162, 134, 6.5], [163, 122, 6]], 'k').svg + bud(163, 124, -88, 'f', 1.4) + bud(162, 134, -130, 'b', 1.3) + limb([[160, 156, 7], [176, 100, 5.4], [182, 50, 4.6]], 'c').svg;
      s += limb([[250, 134, 7], [252, 112, 6.4], [254, 100, 6]], 'k').svg + bud(254, 102, -88, 'f', 1.4) + bud(252, 112, -30, 'b', 1.2);
      const grap = (x, y) => { let g = `<path d="M${x} ${y} q4 10 0 22" stroke="#6b8e23" stroke-width="1.2" fill="none"/>`; for (let i = 0; i < 6; i++) g += `<circle cx="${x + (i % 2 ? 3.5 : -3.5)}" cy="${y + 6 + i * 3.6}" r="3.6" fill="#e53935" stroke="#8e0000" stroke-width=".5"/><circle cx="${x + (i % 2 ? 2.4 : -4.6)}" cy="${y + 5 + i * 3.6}" r="1" fill="#fff" opacity=".6"/>`; return g; };
      s += grap(166, 146) + grap(260, 126) + leaf(75, 146, -20, .6) + leaf(255, 108, -40, .55);
      s += cutLine(178, 66, 192, 72) + secateur(178, 68, -150, .75);
      s += lab(73, 150, 8, 70, ['Lambourde : rameau court', 'à 2 yeux'], { c: '#ad1457', b: 1 });
      s += lab(176, 98, 190, 20, ['Rameau trop long :', 'couper à 2 yeux'], { c: '#d32f2f', b: 1 });
      s += lab(163, 156, 100, 232, ['Les grappes poussent', 'sur le bois de 2 ans'], { c: '#455a64', b: 1 });
      return s;
    } };
  PF.myrtillier = { titre: 'Myrtillier : bourgeons à fleurs et renouvellement', pts: ['Au bout des rameaux, les gros bourgeons ronds sont des bourgeons à fleurs ; les plus fins et pointus sont des bourgeons à bois.', 'Éclaircissez si trop de bourgeons à fleurs (on garde 2 à 3 par rameau les 2 premières années).', 'À partir de 4 ans, coupez au ras du sol les plus vieilles branches (écorce grise et rugueuse) pour les remplacer par des tiges rouges et lisses.'],
    draw() {
      const tw = limb([[160, 120, 8], [200, 96, 6.4], [250, 70, 5.4], [300, 46, 4.6]], 'y'); let s = tw.svg;
      [.3, .55, .8, 1].forEach((f, i) => { const p = at(tw.s, f); s += `<g transform="translate(${F(p.x + p.nx * (i % 2 ? -3 : 3))} ${F(p.y + p.ny * (i % 2 ? -3 : 3))}) rotate(${F(p.ang + (i % 2 ? -50 : 50) + 90)})"><ellipse cx="0" cy="-8" rx="6" ry="8" fill="#e57373" stroke="#8e2f2f" stroke-width=".8"/><path d="M-3 -6 q3 -3 6 0 M-4 -11 q4 -3 8 0" stroke="#8e2f2f" stroke-width=".6" fill="none"/></g>`; });
      const p2 = at(tw.s, .42); s += bud(p2.x + p2.nx * -3, p2.y + p2.ny * -3, p2.ang - 40, 'b', 1.5);
      s += lab(at(tw.s, .8).x, at(tw.s, .8).y - 8, 210, 24, ['Bourgeons à fleurs : gros, ronds', '(les fruits de cet été)'], { c: '#ad1457', b: 1 });
      s += lab(p2.x - 4, p2.y - 6, 100, 66, ['Bourgeon à bois : fin, pointu'], { c: '#33691e', b: 1 });
      s += soil(200);
      s += limb([[60, 204, 24], [58, 170, 22], [52, 120, 18], [40, 72, 14]], 'c').svg + limb([[120, 204, 14], [124, 170, 12], [132, 130, 10], [146, 100, 8]], 'g').svg + limb([[190, 204, 12], [196, 176, 10], [206, 150, 8]], 'g').svg;
      s += cutFace(60, 200, 0, 22) + secateur(22, 194, 20, .8);
      s += lab(52, 140, 6, 104, ['Vieille branche > 4 ans :', 'couper au ras du sol'], { c: '#d32f2f', b: 1 });
      s += lab(124, 170, 150, 188, ['Jeune tige rouge et lisse ✔'], { c: '#2e7d32', b: 1 });
      return s;
    } };
  PF.fraisier = { titre: 'Fraisier : collet, cœur et stolons', pts: ['Le collet est la base ligneuse de la touffe : ne l’entaillez jamais. Le cœur est le centre d’où sortent les jeunes feuilles.', 'Après la récolte, coupez les vieilles feuilles à 3 cm au‑dessus du collet, en épargnant le cœur.', 'Supprimez les stolons (filets) inutiles ; gardez 2 ou 3 jeunes plants par pied pour renouveler la fraiseraie.'],
    draw() {
      let s = soil(150);
      s += `<g stroke="#d7b58a" stroke-width="1.4" fill="none">` + Array.from({ length: 12 }, (_, i) => `<path d="M${168 + (i - 6) * 3} 152 q${(i - 6) * 9} ${30 + (i % 3) * 16} ${(i - 6) * 7} ${70 + (i % 4) * 10}"/>`).join('') + '</g>';
      s += `<path d="M150 152 C150 136 186 136 186 152 Z" fill="#7b5a3c" stroke="#3e2723" stroke-width="1.2"/><path d="M156 150 h24" stroke="#4e342e" stroke-width="1"/>`;
      [[-62, -70, '#558b2f'], [-38, -86, '#558b2f'], [38, -86, '#558b2f'], [62, -70, '#558b2f'], [-50, -52, '#8d6e63'], [50, -52, '#8d6e63']].forEach(([dx, dy, col], i) => { s += `<path d="M168 146 Q${168 + dx / 2} ${146 + dy / 2 - 10} ${168 + dx} ${146 + dy}" stroke="${col}" stroke-width="2.4" fill="none"/><g transform="translate(${168 + dx} ${146 + dy}) rotate(${dx < 0 ? -150 + i * 4 : -30 - i * 4}) scale(.9)"><path d="M0 0 C6 -9 22 -9 26 0 C22 9 6 9 0 0Z" fill="${col === '#558b2f' ? '#66a33a' : '#a1887f'}" stroke="#33691e" stroke-width=".8"/></g>`; });
      s += `<path d="M162 144 q6 -16 6 -30 M174 144 q-2 -14 6 -26" stroke="#9ccc65" stroke-width="2" fill="none"/>` + `<g transform="translate(168 112)"><path d="M0 0 C-4 -8 -12 -10 -16 -6 C-10 -4 -6 -2 0 0Z" fill="#aed581" stroke="#558b2f" stroke-width=".7"/><path d="M0 0 C4 -8 12 -10 16 -6 C10 -4 6 -2 0 0Z" fill="#aed581" stroke="#558b2f" stroke-width=".7"/></g>`;
      s += `<path d="M186 146 q60 -10 120 6" stroke="#8bc34a" stroke-width="1.6" fill="none"/><path d="M306 152 l0 10 M296 152 q10 -20 22 -4" stroke="#558b2f" stroke-width="2" fill="none"/><g transform="translate(306 146)">${leaf(0, 0, -120, .4, '#7cb342')}${leaf(0, 0, -60, .4, '#7cb342')}</g>`;
      s += `<line x1="70" y1="114" x2="270" y2="114" stroke="#d32f2f" stroke-width="2" stroke-dasharray="5 3"/>` + `<line x1="82" y1="114" x2="82" y2="150" stroke="#1565c0" stroke-width="1.4"/><text x="88" y="134" font-size="9.5" fill="#1565c0" font-weight="700" stroke="#fffdf7" stroke-width="3" paint-order="stroke">3 cm</text>`;
      s += lab(168, 146, 12, 224, ['Collet (base ligneuse) :', 'ne pas entailler'], { c: '#6d4c41', b: 1 }) + lab(168, 116, 200, 30, ['Cœur : jeunes feuilles', 'à préserver'], { c: '#2e7d32', b: 1 });
      s += T(16, 86, ['Couper les vieilles feuilles', 'à 3 cm du collet'], { c: '#d32f2f', b: 1 }) + lab(250, 144, 232, 190, ['Stolon : couper ou', 'enraciner en godet'], { c: '#455a64', b: 1 });
      return s;
    } };

  /* ============================ FIGUIER, NOISETIER, KIWI ============================ */
  const DV = {};
  DV.figuier = { titre: 'Figuier : le pincement de juin', pts: ['Les figues de l’année se forment à l’aisselle des feuilles (les plus proches de la base mûriront les premières).', 'Début juin, pincez le bourgeon terminal de la pousse à 5 ou 6 feuilles, entre le pouce et l’index ou au sécateur.', 'La sève se reporte sur les figues, et celles qui n’auront pas mûri avant l’automne sont retirées.'],
    draw() {
      const sh = limb([[-8, 226, 16], [80, 196, 14], [160, 158, 12], [236, 116, 10], [296, 78, 8.4]], 'y'); let s = sh.svg;
      const fl = (x, y, a, k) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${a}) scale(${k})"><path d="M0 0 C-4 -16 -20 -26 -30 -22 C-26 -16 -34 -10 -30 -4 C-22 -6 -20 4 -26 10 C-14 10 -6 6 0 0Z M0 0 C4 -16 20 -26 30 -22 C26 -16 34 -10 30 -4 C22 -6 20 4 26 10 C14 10 6 6 0 0Z" fill="#5fa033" stroke="#2e5d1a" stroke-width="1.1" transform="rotate(-90)"/><path d="M0 0 l0 -28" stroke="#2e5d1a" stroke-width=".9"/></g>`;
      const figue = (x, y) => `<g transform="translate(${F(x)} ${F(y)})"><path d="M0 0 C6 -2 8 8 4 14 C1 17 -1 17 -4 14 C-8 8 -6 -2 0 0Z" fill="#8bc34a" stroke="#33691e" stroke-width=".9"/><circle cx="0" cy="-1" r="1.6" fill="#33691e"/></g>`;
      [.2, .38, .56, .74, .9].forEach((f, i) => { const p = at(sh.s, f); s += fl(p.x, p.y - 4, -50 - i * 6 + (i % 2) * 70, 0.85) + figue(p.x + p.nx * -4 + 4, p.y + p.ny * -4 + 6); s += num(F(p.x + (i % 2 ? 22 : -22)), F(p.y + 26), i + 1, '#2e7d32'); });
      const tp = at(sh.s, 1); s += `<path d="M${F(tp.x)} ${F(tp.y)} q8 -10 6 -24 q-6 6 -6 24Z" fill="#9ccc65" stroke="#33691e" stroke-width=".9"/>` + cutLine(tp.x - 9, tp.y - 14, tp.x + 13, tp.y - 10);
      s += lab(tp.x + 4, tp.y - 14, 206, 22, ['Pincer ici, au-dessus', 'de la 5e–6e feuille'], { c: '#d32f2f', b: 1 });
      s += lab(at(sh.s, .38).x + 4, at(sh.s, .38).y + 10, 30, 166, ['Jeune figue à l’aisselle', 'de la feuille'], { c: '#33691e', b: 1 });
      s += zoom(86, 70, 52, 2.8, tp.x + 2, tp.y - 10, () => sh.svg + `<path d="M${F(tp.x)} ${F(tp.y)} q8 -10 6 -24 q-6 6 -6 24Z" fill="#9ccc65" stroke="#33691e" stroke-width=".9"/>` + cutLine(tp.x - 9, tp.y - 14, tp.x + 13, tp.y - 10));
      return s;
    } };
  DV.noisetier = { titre: 'Noisetier : chatons, fleurs femelles et drageons', pts: ['Les chatons (fleurs mâles) pendent en longues grappes jaune‑vert ; la fleur femelle est minuscule, enfermée dans un bourgeon dont sortent des pistils rouges.', 'Ne taillez qu’après la floraison (février–mars), quand les chatons ont libéré leur pollen : tailler avant supprime noisettes et pollinisation.', 'Les rejets (drageons) qui poussent à la base se coupent au ras du pied, sans laisser de chicot, pour garder 6 à 8 tiges.'],
    draw() {
      const tw = limb([[-8, 120, 13], [80, 100, 11], [170, 84, 9.4], [260, 70, 8], [346, 64, 7]], 'y'); let s = tw.svg;
      const chat = (x, y, l) => { let g = `<path d="M${x} ${y} l0 ${l}" stroke="#a5a15a" stroke-width="5" stroke-linecap="round"/>`; for (let i = 0; i < l / 5; i++) g += `<ellipse cx="${x}" cy="${y + 4 + i * 5}" rx="3.6" ry="2.4" fill="${i % 2 ? '#cdc56a' : '#b7b24f'}"/>`; return g; };
      [[110, 100, 44], [130, 98, 52], [200, 86, 48], [222, 84, 38], [280, 72, 46]].forEach(([x, y, l]) => { s += chat(x, y + 2, l); });
      const fb = at(tw.s, .5); s += `<g transform="translate(${F(fb.x)} ${F(fb.y - 6)})"><ellipse cx="0" cy="-5" rx="5" ry="7" fill="#8d6e63" stroke="#4e342e" stroke-width=".8"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${(i - 2.5) * 1.3} -11 l${(i - 2.5) * 1.5} -8" stroke="#d81b60" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g>`;
      s += zoom(280, 190, 52, 4.2, fb.x, fb.y - 16, () => tw.svg + `<g transform="translate(${F(fb.x)} ${F(fb.y - 6)})"><ellipse cx="0" cy="-5" rx="5" ry="7" fill="#8d6e63" stroke="#4e342e" stroke-width=".8"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${(i - 2.5) * 1.3} -11 l${(i - 2.5) * 1.5} -8" stroke="#d81b60" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g>`);
      s += lab(fb.x, fb.y - 16, 100, 22, ['Fleur femelle : pistils rouges', '(ne pas tailler avant)'], { c: '#ad1457', b: 1 }) + lab(200, 128, 8, 40, ['Chatons mâles : le pollen', 'tombe en février-mars'], { c: '#6d6a20', b: 1 });
      s += soil(212) + limb([[40, 214, 22], [38, 190, 20], [30, 160, 16]], 'k').svg + limb([[100, 214, 9], [106, 196, 7.6], [122, 172, 6.4]], 'c').svg + cutFace(100, 211, 0, 9) + secateur(66, 207, 12, .7);
      s += lab(106, 198, 10, 240, ['Drageon : couper au ras du pied'], { c: '#d32f2f', b: 1 });
      return s;
    } };
  DV.kiwi = { titre: 'Kiwi : couper après le dernier fruit', pts: ['Les fruits naissent sur des rameaux de l’année issus du bois de l’an dernier, à l’aisselle des feuilles. Sur le rameau, les cicatrices des fruits marquent l’endroit où ils étaient.', 'En hiver, recoupez le rameau à 3 à 5 yeux au‑delà de la dernière cicatrice de fruit.', 'En été, pincez à 5 ou 6 feuilles au‑dessus du dernier fruit pour que la lumière arrive jusqu’aux kiwis.'],
    draw() {
      let s = `<line x1="0" y1="40" x2="340" y2="40" stroke="#607d8b" stroke-width="2.4"/>` + limb([[-8, 46, 15], [100, 44, 14], [210, 40, 13], [346, 42, 12]], 'o').svg;
      const lat = limb([[110, 48, 9], [116, 80, 8.4], [122, 108, 7.6], [134, 138, 6.8], [152, 168, 6]], 'y'); s += lat.svg;
      const kiwi = (x, y, a) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${a})"><ellipse cx="0" cy="0" rx="9" ry="13" fill="#a1825f" stroke="#5d4037" stroke-width="1"/><path d="M-5 -6 l2 -2 M2 -7 l2 -2 M-3 2 l2 -2 M4 3 l2 -2 M-4 8 l2 -2" stroke="#6d4c41" stroke-width=".7"/></g>`;
      [[.3, 1], [.52, -1]].forEach(([f, sd]) => { const p = at(lat.s, f); s += `<path d="M${F(p.x)} ${F(p.y)} q${sd * 10} 6 ${sd * 10} 16" stroke="#6d4c41" stroke-width="2" fill="none"/>` + kiwi(p.x + sd * 12, p.y + 26, sd * -10); s += `<ellipse cx="${F(p.x)}" cy="${F(p.y)}" rx="5" ry="3" fill="#6d4c41" opacity=".8"/>`; });
      const lastSc = at(lat.s, .62); s += `<g stroke="#5d4037" stroke-width="1.6"><line x1="${F(lastSc.x - 7)}" y1="${F(lastSc.y)}" x2="${F(lastSc.x + 7)}" y2="${F(lastSc.y)}"/></g>`;
      [.7, .78, .86, .93].forEach((f, i) => { const p = at(lat.s, f); s += `<ellipse cx="${F(p.x)}" cy="${F(p.y)}" rx="6" ry="4" fill="#8d6748" stroke="#4e342e" stroke-width=".8"/>` + bud(p.x + (i % 2 ? 1 : -1) * p.w / 2, p.y, (i % 2 ? 0 : 180), 'g', 1.2) + num(F(p.x + (i % 2 ? 22 : -22)), F(p.y), i + 2, '#7b1fa2'); });
      const e = at(lat.s, .94); s += limb([[152, 168, 6], [162, 186, 5.6], [170, 204, 5.2]], 'c').svg + cutLine(e.x - 10, e.y + 8, e.x + 12, e.y + 2);
      s += lab(lastSc.x + 6, lastSc.y, 200, 100, ['Cicatrice du dernier fruit', '(rien ne repart avant)'], { c: '#6d4c41', b: 1 });
      s += lab(e.x + 10, e.y + 6, 196, 196, ['Couper à 3-5 yeux', 'au-delà du dernier fruit'], { c: '#d32f2f', b: 1 });
      s += T(14, 22, 'Fil de palissage de la pergola', { c: '#455a64', s: 9 });
      return s;
    } };

  /* ============================ FIGURES PAR ESPÈCE ============================ */
  const BASE = [U.anatomie, U.coupe], LIG = [U.branche];
  const MAP = {
    pommier: [...BASE, PO.fruitiers, PO.charpentiere, ...LIG], poirier: [...BASE, PO.fruitiers, PO.charpentiere, ...LIG],
    pecher: [...BASE, PE.mixte, ...LIG], abricotier: [...BASE, BM.bouquet, ...LIG], prunier: [...BASE, BM.bouquet, ...LIG], cerisier: [...BASE, BM.bouquet, ...LIG],
    noyer: [...BASE, ...LIG], figuier: [...BASE, DV.figuier, ...LIG], noisetier: [...BASE, DV.noisetier, ...LIG], kiwi: [...BASE, DV.kiwi],
    vigne: [U.coupe, VI.baguette, VI.noeud], framboisier: [U.coupe, PF.framboisier], cassissier: [...BASE, PF.cassis], groseillier: [...BASE, PF.groseillier],
    myrtillier: [PF.myrtillier, U.coupe], fraisier: [PF.fraisier],
    citronnier: [...BASE, ...LIG], oranger: [...BASE, ...LIG], mandarinier: [...BASE, ...LIG], kumquat: [...BASE, ...LIG]
  };
  Schemas.tailleGrosPlan = p => plate(p.draw());
  Views.tailleGrosPlans = function (id) {
    const L = MAP[id]; if (!L) return '';
    return `<h3>🔍 Gros plans réalistes</h3>` + L.map(p => `<figure class="schema big"><figcaption><b>${esc(p.titre)}</b></figcaption>${Schemas.tailleGrosPlan(p)}<ul class="tip-list small">${p.pts.map(t => `<li>${esc(t)}</li>`).join('')}</ul></figure>`).join('');
  };
  Views.tailleGrosPlansIds = () => Object.keys(MAP);
  Views.tailleGrosPlansAll = () => [U.anatomie, U.coupe, U.branche, PO.fruitiers, PO.charpentiere, PE.mixte, BM.bouquet, VI.baguette, VI.noeud, PF.framboisier, PF.cassis, PF.groseillier, PF.myrtillier, PF.fraisier, DV.figuier, DV.noisetier, DV.kiwi];

  /* insertion dans les schémas de taille, avant les schémas pas à pas */
  const oldTS = Views.tailleSchemas;
  Views.tailleSchemas = function (id, forPrint) {
    const h = oldTS.call(this, id, forPrint); if (!h || !MAP[id]) return h;
    const k = h.indexOf('<figure class="schema"><figcaption>'); const gp = Views.tailleGrosPlans(id);
    return k < 0 ? h + gp : h.slice(0, k) + gp + '<h3>Schémas pas à pas</h3>' + h.slice(k);
  };
})();
