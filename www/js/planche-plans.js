/* Plans détaillés d'une planche ou d'un carré : vue de dessus cotée (tronçons, rangs, espacements, allées),
   coupe transversale (sol, compost, paillage, bordure, plants), vue de face (selon la disposition : rang, tipi, palissade, poquet),
   matériel chiffré et ordre des travaux. Les cotes écrites font foi. */
(() => {
  const { svg, tx, ln, cH, cV, vr, F } = Schemas.h;
  const li = a => '<ul class="tip-list small">' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
  const nm = c => String(c.nom || '').split(' (')[0];
  const HAUT = { palissade: 1.8, tipi: 2, poquet: 0.6, quinconce: 0.5, rang: 0.4, volee: 0.2, centre: 0.7, bordure: 0.3, inter: 0.3 };
  const fig = (s, c) => `<figure class="schema">${s}<figcaption>${c}</figcaption></figure>`;

  /* ---------- Vue de dessus cotée ---------- */
  const vn = sg => nm(sg.c) + (sg.p && sg.p.variete ? ' « ' + sg.p.variete + ' »' : '');
  Schemas.plancheCotee = function (g, b) {
    const lay = Layout.compute(b), W = Math.max(.3, +b.largeur || 1.2), L = Math.max(.5, +b.longueur || 4), al = (g && +g.allee) || .5;
    const k = Math.min(270 / L, 110 / W), ox = 36, oy = 64, pw = W * k, pl = L * k;
    let s = `<rect x="${ox - al * k * 0.6}" y="${oy - al * k * .6}" width="${pl + al * k * 1.2}" height="${pw + al * k * 1.2}" fill="#dcedc8" fill-opacity=".6"/>`;
    s += `<rect x="${ox}" y="${oy}" width="${pl}" height="${pw}" fill="#d7b98c" fill-opacity=".65" stroke="#6d4c41" stroke-width="1.6"/>`;
    const segs = lay.segs || [];
    segs.forEach((sg, i) => {
      const x = ox + sg.a0 * k, w = sg.len * k, c = sg.c;
      s += `<rect x="${x}" y="${oy}" width="${w}" height="${pw}" fill="${['#a5d6a7', '#ffe082', '#ce93d8', '#90caf9', '#ffab91'][i % 5]}" fill-opacity=".35" stroke="#555" stroke-dasharray="3 2"/>`;
      (sg.pos || []).slice(0, 160).forEach(p => { const px = ox + p.along * k, py = oy + p.across * k; if (isFinite(px) && isFinite(py)) s += `<circle cx="${F(px)}" cy="${F(py)}" r="${Math.max(1.6, Math.min(5, (sg.sp.p || 20) / 100 * k * .35)).toFixed(1)}" fill="#2e7d32" fill-opacity=".75"/>`; });
      s += `<text x="${F(x + w / 2)}" y="${oy + pw / 2 + 4}" font-size="${w > 36 ? 15 : 11}" text-anchor="middle">${c.emoji}</text>`;
      s += cH(x, x + w, oy - 8, vr(Math.round(sg.len * 100) / 100) + ' m');
      if (w > 34) s += tx(x + w / 2, oy + pw + 12 + (i % 2) * 10, `${sg.p && sg.p.variete ? sg.p.variete.slice(0, 12) + ' · ' : ''}${sg.count || 0} pl · ${sg.sp.p} × ${sg.sp.r || '–'} cm`, { a: 'middle', s: 7.5, c: '#333' });
    });
    s += cV(ox + pl + 8, oy, oy + pw, vr(W) + ' m', '#1565c0', false);
    s += cH(ox, ox + pl, oy + pw + 38 + 12, 'longueur ' + vr(L) + ' m');
    if (al) s += cV(ox - 10, oy - al * k, oy, vr(Math.round(al * 100)) + ' cm', '#2e7d32', true).replace('text-anchor="end"', 'text-anchor="end"');
    s += tx(170, 14, `${b.nom} : plan coté (vue de dessus)`, { a: 'middle', s: 10, b: 1 });
    s += tx(10, 28, 'Couleurs = tronçons · points = plants · chiffres : sur le rang × entre rangs', { s: 7.5, c: '#555' });
    return svg(340, oy + pw + 72, 'Plan coté de la planche', s);
  };

  /* ---------- Coupe transversale ---------- */
  Schemas.plancheCoupe = function (g, b) {
    const W = Math.max(.3, +b.largeur || 1.2), al = (g && +g.allee) || .5, carre = b.type === 'carre', haut = carre ? 0.3 : 0.15;
    const k = Math.min(280 / (W + al * 2 + .3), 150), ox = 170 - (W * k) / 2, gnd = 168, hk = 50;
    const lay = Layout.compute(b), sg = (lay.segs || [])[0], rows = sg ? Math.max(1, Math.min(6, sg.rows || 1)) : 2;
    const disp = sg ? sg.sp.d : 'rang', H = HAUT[disp] || 0.4;
    let s = `<rect x="0" y="${gnd}" width="340" height="50" fill="#a1887f" fill-opacity=".55"/>`;
    const top = gnd - haut * hk;
    s += `<rect x="${ox}" y="${top}" width="${W * k}" height="${haut * hk + 26}" fill="#795548" fill-opacity=".55" stroke="#4e342e"/>`;
    s += `<rect x="${ox}" y="${top}" width="${W * k}" height="${Math.max(4, 0.04 * hk)}" fill="#3e2723" fill-opacity=".7"/>`;
    s += `<rect x="${ox}" y="${top - 5}" width="${W * k}" height="5" fill="#d4b06a" stroke="#a1887f"/>`;
    if (carre) s += `<rect x="${ox - 3}" y="${top - 2}" width="3" height="${haut * hk + 2}" fill="#8d6e63" stroke="#4e342e"/><rect x="${ox + W * k}" y="${top - 2}" width="3" height="${haut * hk + 2}" fill="#8d6e63" stroke="#4e342e"/>`;
    for (let i = 0; i < rows; i++) {
      const px = ox + (i + .5) * W * k / rows, ph = Math.min(H, 2) * hk;
      s += ln(px, top - 5, px, top - 5 - ph, '#66bb6a', 2) + `<ellipse cx="${F(px)}" cy="${F(top - 5 - ph / 2)}" rx="${Math.min(14, W * k / rows * .38)}" ry="${Math.max(6, ph / 2)}" fill="#81c784" fill-opacity=".55" stroke="#2e7d32"/>`;
      s += ln(px, top, px, top + 30, '#8d6e63', 1, '2 2');
    }
    if (disp === 'palissade' || disp === 'tipi') { s += ln(ox + 4, top - 5, ox + 4, top - 2 * hk, '#8d6e63', 3) + ln(ox + W * k - 4, top - 5, ox + W * k - 4, top - 2 * hk, '#8d6e63', 3) + ln(ox + 4, top - 2 * hk, ox + W * k - 4, top - 2 * hk, '#8d6e63', 1.6); }
    s += cH(ox, ox + W * k, gnd + 46, 'largeur ' + vr(W) + ' m');
    s += cH(ox - al * k, ox, gnd + 46, vr(Math.round(al * 100)) + ' cm', '#2e7d32') + cH(ox + W * k, ox + W * k + al * k, gnd + 46, vr(Math.round(al * 100)) + ' cm', '#2e7d32');
    s += cV(ox + W * k + 12, top, gnd, vr(Math.round(haut * 100)) + ' cm', '#1565c0', false);
    s += tx(ox + 4, gnd + 13, 'Sol ameubli 25 à 30 cm', { s: 7.8, c: '#fff' }) + tx(ox + 4, gnd + 24, '+ compost 3 à 5 cm', { s: 7.8, c: '#fff' });
    s += tx(170, 14, `${b.nom} : coupe transversale`, { a: 'middle', s: 10, b: 1 });
    s += tx(170, 27, `${rows} rang${rows > 1 ? 's' : ''} en travers${sg ? ' · ' + nm(sg.c) : ''} · paillage 5 cm · ${carre ? 'cadre en bois de 30 cm' : 'planche non coffrée, bords inclinés'}`, { a: 'middle', s: 7.8, c: '#555' });
    return svg(340, 226, 'Coupe transversale de la planche', s);
  };

  /* ---------- Vue de face (dans la longueur) ---------- */
  Schemas.plancheFace = function (g, b) {
    const lay = Layout.compute(b), L = Math.max(.5, +b.longueur || 4), segs = lay.segs || [], k = 290 / L, ox = 25, gnd = 130, hk = 42;
    let s = `<rect x="0" y="${gnd}" width="340" height="24" fill="#a1887f" fill-opacity=".55"/>`;
    if (!segs.length) return '';
    segs.forEach(sg => {
      const x0 = ox + sg.a0 * k, w = sg.len * k, d = sg.sp.d, c = sg.c, e = Math.max(4, (sg.sp.p || 30) / 100 * k);
      s += cH(x0, x0 + w, gnd + 34, vr(Math.round(sg.len * 100) / 100) + ' m');
      s += tx(x0 + w / 2, gnd + 44 + 0, `${c.emoji} ${nm(c).slice(0, 14)}${sg.p && sg.p.variete ? ' « ' + sg.p.variete.slice(0, 14) + ' »' : ''} · ${d}`, { a: 'middle', s: 7.3, c: '#444' });
      if (d === 'palissade') { [0, 1].forEach(j => { s += ln(x0 + 3 + j * (w - 6), gnd, x0 + 3 + j * (w - 6), gnd - 1.9 * hk, '#8d6e63', 3); }); for (let i = 1; i <= 4; i++) s += ln(x0 + 3, gnd - i * .45 * hk, x0 + w - 3, gnd - i * .45 * hk, '#90a4ae', 1); for (let x = x0 + e; x < x0 + w - 4; x += Math.max(e, 10)) s += ln(x, gnd, x + 2, gnd - 1.5 * hk, '#66bb6a', 2); }
      else if (d === 'tipi') { const n = Math.max(1, Math.round(w / (Math.max(60, (sg.sp.p || 80)) / 100 * k))); for (let i = 0; i < n; i++) { const cx = x0 + (i + .5) * w / n; s += ln(cx - 14, gnd, cx, gnd - 2 * hk, '#8d6e63', 2.4) + ln(cx + 14, gnd, cx, gnd - 2 * hk, '#8d6e63', 2.4) + ln(cx, gnd, cx, gnd - 2 * hk, '#8d6e63', 2.4) + `<ellipse cx="${F(cx)}" cy="${gnd - hk}" rx="11" ry="${hk * .8}" fill="#81c784" fill-opacity=".45"/>`; } }
      else if (d === 'poquet' || d === 'centre') { const n = Math.max(1, Math.round(w / Math.max(e, 30))); for (let i = 0; i < n; i++) { const cx = x0 + (i + .5) * w / n; s += `<path d="M${F(cx - 20)} ${gnd} Q${F(cx)} ${gnd - 22} ${F(cx + 20)} ${gnd}" fill="#795548" stroke="#4e342e"/><ellipse cx="${F(cx)}" cy="${gnd - 24}" rx="20" ry="13" fill="#81c784" fill-opacity=".6" stroke="#2e7d32"/>`; } }
      else if (d === 'volee') { for (let x = x0 + 3; x < x0 + w - 2; x += 5) s += ln(x, gnd, x, gnd - 8 - (x % 3), '#66bb6a', 1.6); }
      else { const H = (HAUT[d] || 0.4) * hk; for (let x = x0 + e / 2; x < x0 + w - 1; x += e) s += ln(x, gnd, x, gnd - H, '#66bb6a', 2) + `<circle cx="${F(x)}" cy="${gnd - H}" r="${Math.min(6, Math.max(2, e / 2.3)).toFixed(1)}" fill="#81c784" stroke="#2e7d32"/>`; }
      s += ln(x0, gnd + 2, x0, gnd - 2.2 * hk, '#bbb', .6, '2 2');
    });
    s += tx(170, 14, `${b.nom} : vue de face (dans la longueur)`, { a: 'middle', s: 10, b: 1 });
    s += tx(10, 28, 'Hauteurs indicatives à maturité : tipi et palissade 1,8 à 2 m · rangs 0,3 à 0,6 m', { s: 7.5, c: '#555' });
    return svg(340, 194, 'Vue de face de la planche', s);
  };

  /* ---------- Matériel chiffré et ordre des travaux ---------- */
  const mat = (g, b) => {
    const W = +b.largeur || 1.2, L = +b.longueur || 4, m2 = W * L, carre = b.type === 'carre', lay = Layout.compute(b), tot = lay.total || 0;
    const o = [`${tot} plants ou semis (voir le détail ci-dessus)`, `Compost mûr : ${Math.round(m2 * 40)} L (4 cm) à l’installation, puis ${Math.round(m2 * 20)} L chaque printemps`, `Paille ou BRF pour le paillage : ${Math.round(m2 * 50)} L (5 cm)`];
    if (carre) o.push(`Cadre en bois non traité : 4 planches de ${Math.round(W * 100)} cm × 30 cm (ép. 25 mm), 4 piquets d’angle et vis inox`, `Terreau : ${Math.round(m2 * 300)} L (30 cm) = ⅓ compost, ⅓ terre du jardin, ⅓ terreau`, 'Carton brun non imprimé au fond pour étouffer l’herbe', 'Fil ou baguettes pour marquer les cases de 30 cm');
    else o.push(`Piquets et cordeau pour tracer ${vr(L)} × ${vr(W)} m`, 'Grelinette ou fourche-bêche pour ameublir sans retourner', 'Râteau pour niveler, planche à planter');
    (lay.segs || []).forEach(sg => { if (sg.sp.d === 'palissade') o.push(`Palissade ${vn(sg)} : 2 poteaux de 2,2 m, ${Math.ceil(sg.len * 4 * 1.1)} m de ficelle ou de grillage`); if (sg.sp.d === 'tipi') o.push(`Tipi ${vn(sg)} : ${Math.max(1, Math.round(sg.len / 0.8)) * 3} perches de 2,2 m et de la ficelle`); });
    return o;
  };
  const ordre = b => b.type === 'carre'
    ? ['Choisir un emplacement ensoleillé et plat, poser un carton sur l’herbe.', 'Assembler le cadre (voir Perma › carré surélevé) et le remplir de terreau mélangé.', 'Tracer les cases de 30 cm avec des baguettes ou de la ficelle.', 'Semer ou planter selon le plan coté, arroser en pluie fine.', 'Pailler 5 cm en laissant dégagé le pied des plants.']
    : ['Tracer la planche au cordeau (largeur maximale 1,2 m pour ne pas marcher dessus).', 'Ameublir sur 25 à 30 cm à la grelinette sans retourner, retirer les racines d’adventices.', 'Étaler le compost (3 à 5 cm) et niveler au râteau, bords légèrement inclinés.', 'Poser les supports (palissades, tipis) avant de semer ou de planter.', 'Semer ou planter selon le plan coté, arroser, puis pailler 5 cm.'];

  Views.plancheGuide = function (g, b) {
    const lay = Layout.compute(b); if (!(lay.segs || []).length) return '<details><summary>📐 Plans détaillés de la planche</summary><p class="muted small">Ajoutez des cultures pour obtenir le plan coté, la coupe et la vue de face.</p></details>';
    return '<details><summary>📐 Plans détaillés : cotes, coupe, vue de face, matériel</summary>'
      + fig(Schemas.plancheCotee(g, b), 'Vue de dessus cotée : tronçons, nombre de plants, espacements.')
      + fig(Schemas.plancheCoupe(g, b), 'Coupe : sol, compost, paillage, largeur et allées.')
      + fig(Schemas.plancheFace(g, b), 'Vue de face : forme de chaque culture sur la longueur.')
      + `<p class="small"><b>🧰 Matériel chiffré</b></p>${li(mat(g, b))}<p class="small"><b>📋 Ordre des travaux</b></p><ol class="small">${ordre(b).map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`;
  };

  const oldCard = Views.bedCard;
  Views.bedCard = function (g, b, UI) {
    const h = oldCard.call(this, g, b, UI), i = h.lastIndexOf('</div>');
    return i < 0 ? h : h.slice(0, i) + Views.plancheGuide(g, b) + h.slice(i);
  };
})();
