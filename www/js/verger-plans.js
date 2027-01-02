/* Plans détaillés du verger : haies (coupe transversale, vue de face avec poteaux et fils, trou de plantation, matériel chiffré),
   vergers (vue de dessus cotée avec avertissement de distance, coupe avec hauteurs et étages), treilles (face et coupe au mur).
   Schémas non tous à l'échelle : les cotes écrites font foi. */
(() => {
  const nm = c => String(c.nom || '').split(' (')[0];
  const vr = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const F = x => (+x).toFixed(1);
  const svg = (w, h, lab, b) => `<svg viewBox="0 0 ${w} ${h}" class="plan" role="img" aria-label="${esc(lab)}"><rect width="${w}" height="${h}" rx="6" fill="#f3f8ec"/>${b}</svg>`;
  const tx = (x, y, t, o = {}) => `<text x="${F(x)}" y="${F(y)}" font-size="${o.s || 9}" fill="${o.c || '#333'}" text-anchor="${o.a || 'start'}"${o.b ? ' font-weight="700"' : ''}>${esc(t)}</text>`;
  const ln = (x1, y1, x2, y2, c = '#555', w = 1, d) => `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const cH = (x1, x2, y, t, c = '#c62828') => ln(x1, y, x2, y, c) + ln(x1, y - 3, x1, y + 3, c) + ln(x2, y - 3, x2, y + 3, c) + tx((x1 + x2) / 2, y - 3, t, { a: 'middle', s: 8.5, c });
  const cV = (x, y1, y2, t, c = '#1565c0', left = true) => ln(x, y1, x, y2, c) + ln(x - 3, y1, x + 3, y1, c) + ln(x - 3, y2, x + 3, y2, c) + tx(left ? x - 4 : x + 4, (y1 + y2) / 2 + 3, t, { a: left ? 'end' : 'start', s: 8.5, c });
  Schemas.h = { svg, tx, ln, cH, cV, vr, F };
  const ESP = { framboisier: 0.5, cassissier: 1.2, groseillier: 1.0, myrtillier: 1.0, noisetier: 3, pommier: 1.5, poirier: 1.5, prunier: 2, vigne: 1.2, cerisier: 2.5, pecher: 2, abricotier: 2.5, figuier: 3, kiwi: 3 };
  const espOf = id => ESP[id] || ((Logic.byId(id) || {}).d) || 1.5;
  const CORDON = ['pommier', 'poirier', 'prunier', 'cerisier', 'pecher', 'abricotier', 'figuier'];
  const ar = id => (typeof ARBRES !== 'undefined' && ARBRES[id]) || null;
  const seqOf = m => Hydro.haieSeq(m);
  const fruitOf = id => FRUITS.find(f => f.id === id);

  /* ---------- Haie : coupe transversale ---------- */
  Schemas.haieCoupe = function () {
    const x0 = 24, k = 66, g = 160, h = 50;          /* 1 m = 66 px en largeur, 50 px en hauteur */
    const X = d => x0 + d * k, Y = hh => g - hh * h;
    let s = `<rect x="0" y="${g}" width="340" height="40" fill="#a1887f" fill-opacity=".65"/><rect x="0" y="${g}" width="340" height="6" fill="#8d6e63" fill-opacity=".7"/>`;
    s += `<rect x="${X(0.5)}" y="${g}" width="${0.6 * k}" height="${0.4 * h}" fill="#5d4037" fill-opacity=".45" stroke="#5d4037" stroke-dasharray="3 2"/>`;
    s += ln(X(0), Y(1.8), X(0), g + 20, '#6d4c41', 3) + tx(X(0) + 4, Y(1.8) + 4, 'Limite', { s: 8.5, c: '#6d4c41' });
    const xr = X(0.8);
    s += `<rect x="${xr + 10}" y="${Y(2)}" width="5" height="${2.5 * h}" fill="#8d6e63" stroke="#4e342e"/>`;
    [0.5, 1, 1.5].forEach((hh, i) => { s += `<circle cx="${xr + 12.5}" cy="${Y(hh)}" r="2.6" fill="#455a64"/>` + ln(xr + 15, Y(hh), X(2.3), Y(hh), '#455a64', .6, '2 2') + tx(X(2.3) + 3, Y(hh) + 3, `fil ${i + 1} · ${vr(hh)} m`, { s: 8, c: '#455a64' }); });
    s += ln(xr, g, xr, Y(1.55), '#5d4037', 3.5);
    s += `<ellipse cx="${xr - 5}" cy="${Y(1.05)}" rx="24" ry="34" fill="#81c784" fill-opacity=".55" stroke="#2e7d32"/>`;
    s += `<text x="${xr - 6}" y="${Y(1.05) + 4}" font-size="15" text-anchor="middle">🍎</text>`;
    s += `<rect x="${X(0.2)}" y="${g - 5}" width="${1.2 * k}" height="5" fill="#d4b06a" stroke="#a1887f"/>` + tx(X(0.2) + 0.6 * k, g + 15, 'paillage 10 cm', { a: 'middle', s: 8, c: '#fff' });
    const xf = X(1.2) + 6;
    s += `<text x="${xf}" y="${g - 6}" font-size="13" text-anchor="middle">🌸</text>` + tx(xf, g - 24, 'fleurs', { a: 'middle', s: 8, c: '#6a1b9a' });
    s += ln(X(1.9), g - 2, X(4.5), g - 2, '#2e7d32', 2, '5 3') + tx(X(3.2), g - 8, 'Allée d’entretien ≥ 1 m', { a: 'middle', s: 8.5, c: '#2e7d32' });
    s += tx(xr - 2, g + 33, 'trou 60 × 40 cm', { a: 'middle', s: 8, c: '#fff' });
    s += cV(X(4.4), Y(2), g, 'poteau 2 m', '#1565c0', true);
    s += cH(X(0), xr, g + 53, '0,8 m (≥ 50 cm)');
    s += cH(xr, xf, g + 53, '0,4 m');
    s += cH(xf, X(4.5), g + 53, 'allée');
    s += tx(170, 14, 'Coupe de la haie (vue de côté, le rang va vers vous)', { a: 'middle', s: 10, b: 1 });
    s += tx(12, 28, 'Haie de moins de 2 m : 0,5 m minimum de la limite ;', { s: 7.8, c: '#555' }) + tx(12, 38, 'au-delà de 2 m de haut : 2 m (Code civil, art. 671). Poteaux enterrés de 50 cm.', { s: 7.8, c: '#555' });
    return svg(340, 228, 'Coupe transversale de la haie fruitière', s);
  };

  /* ---------- Haie : vue de face avec poteaux, fils et plants ---------- */
  Schemas.haieFace = function (m) {
    const seq = seqOf(m), L = Math.max(1, Number(m.longueur) || 10), Ls = Math.min(L, 7), x0 = 34, k = 290 / Ls, g = 150, h = 46;
    const X = d => x0 + d * k, Y = hh => g - hh * h;
    let s = `<rect x="0" y="${g}" width="340" height="26" fill="#a1887f" fill-opacity=".55"/>`;
    const step = Ls > 3.5 ? Ls / Math.ceil(Ls / 3.5) : Ls;
    const pts = []; for (let p = 0; p <= Ls + 0.01; p += step) pts.push(p);
    [0.5, 1, 1.5].forEach(hh => { s += ln(X(0), Y(hh), X(Ls), Y(hh), '#455a64', 1); });
    pts.forEach((p, i) => { s += `<rect x="${X(p) - 2.5}" y="${Y(2)}" width="5" height="${2.5 * h}" fill="#8d6e63" stroke="#4e342e"/>`; if (i === 0 || i === pts.length - 1) s += ln(X(p), Y(1.7), X(p) + (i ? -26 : 26), g + 2, '#6d4c41', 2) + tx(X(p) + (i ? -28 : 28), g + 11, 'jambe de force', { a: i ? 'end' : 'start', s: 7.5, c: '#6d4c41' }); });
    let pos = 0; const drawn = [];
    for (const id of seq) {
      const e = espOf(id), c = Logic.byId(id), cx = pos + e / 2; if (!c || cx > Ls + 0.01) break;
      const px = X(cx), a = ar(id), port = a ? a.port : 'buisson', ew = e * k;
      if (CORDON.includes(id)) {
        s += ln(px, g, px, Y(1), '#5d4037', 3) + ln(px - ew * .45, Y(1), px + ew * .45, Y(1), '#5d4037', 2.6);
        for (let j = -2; j <= 2; j++) if (j) s += ln(px + j * ew * .2, Y(1), px + j * ew * .2 + 2, Y(1) - 13, '#388e3c', 1.4);
        s += `<text x="${px}" y="${Y(1) - 16}" font-size="11" text-anchor="middle">${c.emoji}</text>`;
      } else if (id === 'vigne') {
        s += ln(px, g, px, Y(0.5), '#5d4037', 3) + ln(px, Y(0.5), px + ew * .45, Y(0.5), '#5d4037', 2.6);
        for (let j = 1; j <= 3; j++) s += ln(px + j * ew * .13, Y(0.5), px + j * ew * .13, Y(1.55), '#66bb6a', 1.4);
        s += `<text x="${px}" y="${Y(1.55) - 3}" font-size="11" text-anchor="middle">${c.emoji}</text>`;
      } else if (id === 'framboisier') {
        for (let j = -2; j <= 2; j++) s += ln(px + j * 2.2, g, px + j * 2.2 + j, Y(1.5), '#8d6e63', 1.6);
        s += `<text x="${px}" y="${Y(1.5) - 3}" font-size="10" text-anchor="middle">${c.emoji}</text>`;
      } else {
        const hh = Math.min(a ? a.h : 1.5, 1.8), rw = Math.min(ew * 0.48, (a ? a.l : 1.2) * k / 2);
        s += `<ellipse cx="${px}" cy="${Y(hh / 2)}" rx="${rw}" ry="${hh * h / 2}" fill="#81c784" fill-opacity=".6" stroke="#2e7d32"/><text x="${px}" y="${Y(hh / 2) + 4}" font-size="11" text-anchor="middle">${c.emoji}</text>`;
      }
      drawn.push({ id, cx }); pos += e;
    }
    for (let i = 0; i + 1 < drawn.length; i++) { const xa = X(drawn[i].cx), xb = X(drawn[i + 1].cx); if (xb - xa >= 26) s += cH(xa, xb, g + 30, vr(drawn[i + 1].cx - drawn[i].cx) + ' m'); }
    s += cV(x0 - 12, Y(2), g, '2 m');
    s += cH(X(0), X(Math.min(step, Ls)), Y(2) - 8, `poteaux tous les ${vr(step)} m`, '#6d4c41');
    s += tx(170, 14, `Vue de face de la haie (${vr(Ls)} m sur ${vr(L)} m)`, { a: 'middle', s: 10, b: 1 });
    s += tx(x0, 192, 'Fils de fer galvanisé 2,2 à 2,7 mm à 0,5 · 1,0 · 1,5 m.', { s: 7.8, c: '#555' }) + tx(x0, 203, 'Cordon (pommier, poirier…) sur le fil 2 ; vigne : tronc + long bois sur le fil 1.', { s: 7.8, c: '#555' });
    return svg(340, 212, 'Vue de face de la haie fruitière : poteaux, fils et plants', s);
  };

  /* ---------- Trou de plantation d'un arbre ---------- */
  Schemas.trouPlantation = function () {
    const g = 128;
    let s = `<rect x="0" y="${g}" width="340" height="100" fill="#a1887f" fill-opacity=".6"/><rect x="0" y="${g}" width="340" height="5" fill="#6d4c41" fill-opacity=".6"/>`;
    s += `<rect x="125" y="${g}" width="90" height="50" fill="#795548" fill-opacity=".55" stroke="#4e342e" stroke-dasharray="4 3"/><rect x="125" y="${g + 50}" width="90" height="20" fill="#d7ccc8" fill-opacity=".6" stroke="#4e342e" stroke-dasharray="2 2"/>`;
    s += `<path d="M75 ${g} Q80 ${g - 8} 88 ${g} M252 ${g} Q260 ${g - 8} 265 ${g}" fill="#a1887f" stroke="#5d4037"/>`;
    s += `<rect x="83" y="${g - 7}" width="79" height="7" fill="#d4b06a" stroke="#a1887f"/><rect x="178" y="${g - 7}" width="79" height="7" fill="#d4b06a" stroke="#a1887f"/>`;
    s += ln(170, g + 30, 170, g - 55, '#5d4037', 4);
    [[-42, 22], [-22, 34], [0, 40], [22, 34], [42, 22]].forEach(([dx, dy]) => { s += `<path d="M170 ${g + 22} Q${170 + dx / 2} ${g + 26 + dy / 2} ${170 + dx} ${g + 26 + dy}" fill="none" stroke="#8d6e63" stroke-width="1.6"/>`; });
    s += `<circle cx="170" cy="${g - 22}" r="5" fill="#c62828"/><ellipse cx="170" cy="${g - 75}" rx="30" ry="15" fill="#81c784" fill-opacity=".6" stroke="#2e7d32"/>`;
    s += ln(192, g + 40, 192, g - 70, '#8d6e63', 3) + `<rect x="166" y="${g - 50}" width="28" height="3" fill="#455a64"/>`;
    s += tx(232, g - 24, 'Point de greffe', { s: 8.5, c: '#c62828' }) + ln(230, g - 26, 174, g - 22, '#c62828', 1) + tx(232, g - 13, '5 à 10 cm au-dessus du sol', { s: 7.5, c: '#c62828' });
    s += tx(232, g - 62, 'Tuteur (à vie pour', { s: 8, c: '#455a64' }) + tx(232, g - 52, 'un porte-greffe nain)', { s: 8, c: '#455a64' }) + ln(230, g - 59, 196, g - 59, '#455a64', 1);
    s += tx(8, g - 12, 'Paillage 10 cm,', { s: 8, c: '#8d6e63' }) + tx(8, g - 3, 'à 5 cm du tronc', { s: 8, c: '#8d6e63' });
    s += tx(8, g + 22, 'Cuvette d’arrosage', { s: 8, c: '#1565c0' }) + tx(8, g + 32, 'de 60 cm de rayon', { s: 8, c: '#1565c0' });
    s += tx(128, g + 64, 'fond ameubli', { s: 7.5, c: '#4e342e' });
    s += tx(8, g + 55, 'Racines pralinées', { s: 8, c: '#4e342e' }) + tx(8, g + 65, '(terre + eau + compost)', { s: 7.5, c: '#4e342e' }) + ln(100, g + 52, 150, g + 42, '#4e342e', 1);
    s += cH(125, 215, g + 86, 'trou 60 cm de large');
    s += cV(222, g, g + 50, '40 à 50 cm', '#1565c0', false) + cV(222, g + 50, g + 70, '20 cm', '#1565c0', false);
    s += tx(170, 14, 'Plantation d’un arbre : coupe du trou', { a: 'middle', s: 10, b: 1 });
    s += tx(170, 28, 'Schéma non à l’échelle : les cotes écrites font foi', { a: 'middle', s: 8, c: '#777' });
    return svg(340, 236, 'Coupe du trou de plantation', s);
  };

  /* ---------- Verger : vue de dessus cotée ---------- */
  const vergerTrees = m => { const o = []; for (const p of m.plants || []) { const f = fruitOf(p.cropId), a = ar(p.cropId); if (f && a && a.port !== 'rampant' && (a.h || 0) >= 2.4) for (let i = 0; i < (p.n || 0); i++) o.push(p.cropId); } return o; };
  const vergerCompagnes = m => [...new Set((m.plants || []).map(p => p.cropId))].map(id => ({ id, c: Logic.byId(id) })).filter(x => x.c && !fruitOf(x.id));
  const vergerPlan = m => {
    const W = Math.max(2, +m.largeur || 6), L = Math.max(2, +m.longueur || 8), trees = vergerTrees(m), N = trees.length;
    if (!N) return null;
    const cols = Math.max(1, Math.min(N, Math.round(W / 4))), rows = Math.ceil(N / cols), dx = W / cols, dy = L / rows;
    const pts = trees.map((id, i) => ({ id, x: (i % cols + .5) * dx, y: (Math.floor(i / cols) + .5) * dy }));
    return { W, L, cols, rows, dx, dy, pts, need: Math.max(...trees.map(id => (ar(id) || {}).d || 4)) };
  };
  Schemas.vergerDessus = function (m) {
    const P = vergerPlan(m); if (!P) return '';
    const k = Math.min(200 / P.W, 200 / P.L), ox = 70, oy = 40;
    let s = `<rect x="${ox}" y="${oy}" width="${P.W * k}" height="${P.L * k}" fill="#e8f5e9" stroke="#33691e" stroke-width="1.4"/>`;
    const comp = vergerCompagnes(m);
    P.pts.forEach(p => {
      const a = ar(p.id) || {}, f = fruitOf(p.id), cx = ox + p.x * k, cy = oy + p.y * k, R = (Math.min(a.l || 4, 5) / 2) * k;
      s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#c8e6c9" fill-opacity=".5" stroke="#558b2f" stroke-dasharray="4 3"/><circle cx="${cx}" cy="${cy}" r="${0.6 * k}" fill="#d4b06a" fill-opacity=".8" stroke="#a1887f"/><circle cx="${cx}" cy="${cy}" r="${Math.max(3, 0.12 * k)}" fill="#5d4037"/><text x="${cx}" y="${cy - 0.7 * k - 2}" font-size="11" text-anchor="middle">${f.emoji}</text>`;
      comp.slice(0, 4).forEach((q, i) => { const an = i * Math.PI / 2 + Math.PI / 4; s += `<text x="${cx + Math.cos(an) * 0.95 * k}" y="${cy + Math.sin(an) * 0.95 * k + 3}" font-size="8" text-anchor="middle">${q.c.emoji}</text>`; });
    });
    if (P.cols > 1) s += cH(ox + P.dx * .5 * k, ox + P.dx * 1.5 * k, oy + P.L * k + 14, vr(P.dx) + ' m');
    if (P.rows > 1) s += cV(ox - 8, oy + P.dy * .5 * k, oy + P.dy * 1.5 * k, vr(P.dy) + ' m');
    s += cH(ox, ox + P.W * k, oy - 6, vr(P.W) + ' m') + cV(ox + P.W * k + 10, oy, oy + P.L * k, vr(P.L) + ' m', '#1565c0', false);
    s += tx(170, 14, `${m.nom} : vue de dessus, ${P.pts.length} arbre${P.pts.length > 1 ? 's' : ''}`, { a: 'middle', s: 10, b: 1 });
    const mini = Math.min(P.dx, P.dy);
    s += tx(10, oy + P.L * k + 32, `◌ couronne adulte (pointillé) · disque clair = cercle paillé Ø 1,2 m · ${comp.length ? comp.slice(0, 4).map(q => q.c.emoji).join(' ') + ' compagnes à 90 cm du tronc' : 'ajoutez des plantes compagnes avec ✏️'}`, { s: 7.3, c: '#555' });
    if (mini < P.need - 0.3) s += tx(10, oy + P.L * k + 44, `⚠ Arbres à ${vr(mini)} m : il en faut ${vr(P.need)} en demi-tige.`, { s: 7.8, c: '#c62828' }) + tx(10, oy + P.L * k + 55, 'Choisissez des formes basses (fuseau, gobelet nain, cordon) ou moins d’arbres.', { s: 7.8, c: '#c62828' });
    return svg(340, oy + P.L * k + 64, 'Verger vu de dessus avec les distances', s);
  };

  /* ---------- Verger : coupe avec hauteurs et étages ---------- */
  Schemas.vergerCoupe = function (m) {
    const P = vergerPlan(m), sp = P ? Math.max(P.dx, 2) : 4, a = ar(P ? P.pts[0].id : 'pommier') || { h: 5, l: 5 };
    const f = fruitOf(P ? P.pts[0].id : 'pommier') || { emoji: '🍎' }, k = Math.min(30, 260 / (sp * 2 + (a.l || 4)) ), g = 150, xs = 170 - sp * k / 2;
    const H = Math.min(a.h || 5, 5.5);
    let s = `<rect x="0" y="${g}" width="340" height="44" fill="#a1887f" fill-opacity=".6"/>`;
    [0, 1, 2].forEach(i => {
      const x = xs + i * sp * k - (sp * k) / 2 + (i === 0 ? 0 : 0);
      const cx = 170 + (i - 1) * sp * k, cw = Math.min(a.l || 4, 5) * k / 2;
      s += ln(cx, g, cx, g - 1.8 * k, '#5d4037', 4) + `<ellipse cx="${cx}" cy="${g - 1.8 * k - (H - 1.8) * k / 2}" rx="${cw}" ry="${(H - 1.8) * k / 2}" fill="#81c784" fill-opacity=".55" stroke="#2e7d32"/><text x="${cx}" y="${g - 1.8 * k - (H - 1.8) * k / 2 + 5}" font-size="15" text-anchor="middle">${f.emoji}</text>`;
      s += `<ellipse cx="${cx}" cy="${g + 14}" rx="${cw}" ry="16" fill="none" stroke="#6d4c41" stroke-dasharray="3 3"/>`;
      s += `<rect x="${cx - 0.6 * k}" y="${g - 4}" width="${1.2 * k}" height="4" fill="#d4b06a"/>`;
      if (i === 1) { s += `<text x="${cx - 0.9 * k}" y="${g - 4}" font-size="10" text-anchor="middle">💜</text><text x="${cx + 0.9 * k}" y="${g - 4}" font-size="10" text-anchor="middle">🌼</text>`; }
    });
    s += cH(170 - sp * k, 170, g + 38, vr(sp) + ' m entre arbres');
    s += cV(26, g - H * k, g, vr(H) + ' m', '#1565c0') + cV(60, g - 1.8 * k, g, '1,8 m tronc', '#1565c0');
    s += tx(170, 14, 'Coupe du verger : hauteurs, couronnes et racines', { a: 'middle', s: 10, b: 1 });
    s += tx(170, 28, `${a.port === 'arbre' ? 'Demi-tige' : 'Arbre'} adulte : couronne ≈ ${vr(a.l || 4)} m, racines aussi larges que la couronne (pointillés)`, { a: 'middle', s: 7.8, c: '#555' });
    s += tx(10, g + 14, 'Étages : arbre · arbustes · couvre-sol', { s: 7.5, c: '#fff' });
    return svg(340, 200, 'Coupe du verger', s);
  };

  /* ---------- Treille / espalier : face et coupe ---------- */
  const ESPT = { pommier: 3, poirier: 3, pecher: 4, abricotier: 4, figuier: 3.5, vigne: 1.5, kiwi: 4.5 };
  const FORMET = { pommier: 'palmette horizontale (3 étages)', poirier: 'palmette horizontale (3 étages)', pecher: 'éventail', abricotier: 'éventail', figuier: 'éventail', vigne: 'cordon horizontal', kiwi: 'cordon en T' };
  Schemas.treilleFace = function (m) {
    const ids = []; (m.plants || []).forEach(p => { for (let i = 0; i < (p.n || 0); i++) ids.push(p.cropId); });
    const L = Math.max(1, +m.longueur || 6), Ls = Math.min(L, 8), x0 = 30, k = 290 / Ls, g = 160, h = 44, Y = d => g - d * h;
    let s = `<rect x="${x0}" y="${Y(2.4)}" width="${Ls * k}" height="${2.4 * h}" fill="#d7ccc8" stroke="#8d6e63"/>`;
    for (let y = Y(2.4); y < g; y += 9) s += ln(x0, y, x0 + Ls * k, y, '#bcaaa4', .5);
    s += `<rect x="0" y="${g}" width="340" height="24" fill="#a1887f" fill-opacity=".6"/>`;
    for (let i = 1; i <= 5; i++) s += ln(x0, Y(i * 0.4), x0 + Ls * k, Y(i * 0.4), '#455a64', 1);
    let pos = 0; const drawn = [];
    for (const id of ids) {
      const e = ESPT[id] || 3, c = Logic.byId(id), cx = pos + e / 2; if (!c || cx > Ls + 0.01) break;
      const px = x0 + cx * k, w = e * k * .44;
      s += ln(px, g, px, Y(1.6), '#5d4037', 3);
      if (id === 'pommier' || id === 'poirier') [0.8, 1.2, 1.6].forEach(hh => { s += ln(px - w, Y(hh), px + w, Y(hh), '#5d4037', 2.4); });
      else if (id === 'vigne' || id === 'kiwi') { s += ln(px - w, Y(1.2), px + w, Y(1.2), '#5d4037', 2.6); for (let j = -2; j <= 2; j++) s += ln(px + j * w / 2.3, Y(1.2), px + j * w / 2.3, Y(1.2 + 0.7), '#66bb6a', 1.4); }
      else for (let j = -3; j <= 3; j++) s += ln(px, Y(0.6), px + j * w / 3, Y(0.6 + 1.5 - Math.abs(j) * .15), '#5d4037', 1.8);
      s += `<text x="${px}" y="${Y(2.0)}" font-size="13" text-anchor="middle">${c.emoji}</text>` + tx(px, g + 16, FORMET[id] || '', { a: 'middle', s: 7 });
      drawn.push(cx); pos += e;
    }
    for (let i = 0; i + 1 < drawn.length; i++) s += cH(x0 + drawn[i] * k, x0 + drawn[i + 1] * k, g + 34, vr(drawn[i + 1] - drawn[i]) + ' m');
    s += cV(x0 - 6, Y(2), g, '2 m') + tx(170, 14, `Face de la treille (${vr(Ls)} m sur ${vr(L)} m)`, { a: 'middle', s: 10, b: 1 });
    s += tx(x0, 216, 'Fils tous les 40 cm (5 rangs de 0,4 à 2 m). Palmette : étages à 0,8 · 1,2 · 1,6 m.', { s: 7.8, c: '#555' });
    return svg(340, 226, 'Face de la treille ou de l’espalier', s);
  };
  Schemas.treilleCoupe = function () {
    const g = 150, X = 60, h = 50;
    let s = `<rect x="0" y="${g}" width="340" height="40" fill="#a1887f" fill-opacity=".6"/><rect x="${X - 16}" y="20" width="16" height="${g - 20}" fill="#d7ccc8" stroke="#8d6e63"/>`;
    [0.4, 0.8, 1.2, 1.6, 2].forEach(hh => { s += `<circle cx="${X + 16}" cy="${g - hh * h}" r="2.6" fill="#455a64"/>` + ln(X, g - hh * h, X + 16, g - hh * h, '#455a64', 1); });
    s += ln(X + 40, g, X + 22, g - 1.2 * h, '#5d4037', 3.4) + `<ellipse cx="${X + 30}" cy="${g - 1.3 * h}" rx="22" ry="38" fill="#81c784" fill-opacity=".5" stroke="#2e7d32"/>`;
    s += `<rect x="${X - 10}" y="${g - 5}" width="110" height="5" fill="#d4b06a"/>`;
    s += cH(X, X + 40, g + 26, '30 à 40 cm du mur') + cH(X, X + 16, g + 44, '15 cm');
    s += cV(X + 230, g - 2 * h, g, '2 m', '#1565c0', false);
    s += tx(X + 70, g - 1.85 * h, 'Tige inclinée vers le mur', { s: 8.5, c: '#2e7d32' }) + tx(X + 70, g - 1.85 * h + 11, 'attaches souples (raphia)', { s: 7.5, c: '#2e7d32' });
    s += tx(X + 70, g - 0.9 * h, 'Fils à 15 cm du mur', { s: 8.5, c: '#455a64' }) + tx(X + 70, g - 0.9 * h + 11, 'vis à œil tous les 1,5 m', { s: 7.5, c: '#455a64' });
    s += tx(170, 14, 'Treille : coupe perpendiculaire au mur', { a: 'middle', s: 10, b: 1 });
    s += tx(4, 70, 'Mur', { s: 8, c: '#8d6e63' });
    return svg(340, 206, 'Coupe de la treille au mur', s);
  };

  /* ---------- Matériel et ordre des travaux ---------- */
  const mat = m => {
    const L = Math.max(1, +m.longueur || 10), tot = (m.plants || []).reduce((a, p) => a + (p.n || 0), 0), l = [];
    if (m.mod === 'haie') {
      const nbp = Math.ceil(L / 3.5) + 1;
      l.push(`${tot} plants (${(m.plants || []).map(p => `${(Logic.byId(p.cropId) || {}).emoji || ''} ${p.n}`).join(' · ')})`, `${nbp} poteaux de 2,5 m (enterrés de 50 cm), dont 2 jambes de force`, `${Math.ceil(L * 3 * 1.1)} m de fil de fer galvanisé (3 rangs) et 6 tendeurs`, `${Math.ceil(L / 1.5 * 3)} vis à œil ou cavaliers pour fixer les fils`, `${tot} tuteurs et attaches souples (3 par plant)`, `${Math.round(tot * 20)} L de compost mûr (20 L par trou) et ${Math.round(L * 0.12 * 1000)} L de paille ou de BRF (10 cm sur 1,2 m)`, `${Math.round(L * 2.5)} L de compost en surface chaque automne`);
    } else if (m.mod === 'treille') {
      l.push(`${tot} plants`, `${Math.ceil(L / 1.5) + 1} vis à œil par fil : ${(Math.ceil(L / 1.5) + 1) * 5} au total (5 fils)`, `${Math.ceil(L * 5 * 1.1)} m de fil galvanisé (5 rangs) et 5 tendeurs`, 'Attaches souples et raphia', `${tot * 20} L de compost mûr et paille pour pailler`);
    } else {
      const P = vergerPlan(m), n = P ? P.pts.length : 0;
      l.push(`${n} arbres (demi-tige) et ${vergerCompagnes(m).length} espèces de plantes compagnes`, `${n} tuteurs de 2,5 m et attaches`, `${n} manchons anti-lièvre et chevreuil (grillage 1 m de haut)`, `${n * 40} L de compost mûr (40 L par arbre) et ${n * 100} L de broyat ou paille (cercle paillé Ø 1,2 m, 10 cm)`, 'Ficelle et piquets pour tracer la grille de plantation');
    }
    return l;
  };
  const ordre = m => m.mod === 'haie' ? ['Tracer la ligne au cordeau à 0,8 m de la limite (0,5 m minimum).', 'Planter les poteaux tous les 3,5 m (50 cm enterrés), jambes de force aux deux bouts.', 'Tendre 3 fils à 0,5 · 1,0 · 1,5 m.', 'Creuser les trous (60 × 40 cm), ameublir le fond, praliner les racines.', 'Planter en alternant les espèces, greffe 5 à 10 cm au-dessus du sol.', 'Arroser copieusement, pailler 10 cm sur 1,2 m, semer ou planter les fleurs à 40 cm.', 'Attacher les tiges et raccourcir de moitié à la plantation.']
    : m.mod === 'treille' ? ['Fixer les vis à œil tous les 1,5 m, à 15 cm du mur, pour 5 fils tous les 40 cm.', 'Tendre les fils, puis creuser les trous à 30 à 40 cm du mur.', 'Planter et incliner la tige vers le mur.', 'Palisser à l’attache souple, pailler, arroser tout l’été.']
    : ['Tracer la grille au cordeau et matérialiser chaque arbre par un piquet.', 'Creuser les trous (60 cm de large, 40 à 50 cm de profondeur), ameublir le fond.', 'Planter (greffe au-dessus du sol), poser le tuteur côté vent dominant.', 'Poser le manchon, pailler le cercle de 1,2 m, arroser copieusement.', 'Semer ou planter les compagnes à 90 cm du tronc, puis installer les plantes hautes au sud.'];
  const li = a => '<ul class="tip-list small">' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
  const fig = (svgs, c) => `<figure class="schema">${svgs}<figcaption>${c}</figcaption></figure>`;
  Views.vergerPlans = function (m) {
    let h = '<details><summary>📐 Plans détaillés : coupes, vue de dessus, cotes et matériel</summary>';
    if (m.mod === 'haie') {
      h += fig(Schemas.haieReelle(m), 'Vue de dessus : plants à leur distance réelle, fleurs au pied.') + fig(Schemas.haieCoupe(m), 'Coupe : distances à la limite, poteau, fils, paillage, fleurs, allée.') + fig(Schemas.haieFace(m), 'Vue de face : poteaux, fils, forme de chaque espèce.');
    } else if (m.mod === 'treille') {
      h += fig(Schemas.treilleFace(m), 'Face de la treille : fils et forme de chaque plant.') + fig(Schemas.treilleCoupe(m), 'Coupe au mur : distances et fils.');
    } else {
      h += fig(Schemas.vergerDessus(m) || '<p class="muted small">Ajoutez des arbres avec ✏️ pour voir le plan.</p>', 'Vue de dessus : distances entre arbres, couronnes, cercles paillés, compagnes.') + fig(Schemas.vergerCoupe(m), 'Coupe : hauteurs, tronc, couronne et racines.');
    }
    h += fig(Schemas.trouPlantation(), 'Le trou de plantation, cote par cote.');
    h += `<p class="small"><b>🧰 Matériel chiffré pour ${esc(m.nom)}</b></p>${li(mat(m))}<p class="small"><b>📋 Ordre des travaux</b></p><ol class="small">${ordre(m).map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
    return h + '</details>';
  };

  const oldCard = Views.moduleCard;
  Views.moduleCard = function (g, m) {
    const h = oldCard.call(this, g, m); if (!['haie', 'treille', 'verger'].includes(m.mod)) return h;
    const i = h.lastIndexOf('</div>');
    return i < 0 ? h : h.slice(0, i) + Views.vergerPlans(m) + h.slice(i);
  };
})();
