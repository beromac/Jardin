/* Schémas des arbres fruitiers : taille adulte à l'échelle (avec une personne de 1,75 m), zone racinaire,
   distance de plantation et comparaison des formes (haute-tige, gobelet, fuseau, cordon…). */
(function () {
  const { f, open, T, EM, R, L, E, path, dim } = SV;
  const gray = '#555', LEAF = '#7cb342', LEAF2 = '#558b2f', TRUNK = '#795548';

  /** Silhouette d'une forme d'arbre : x = centre, gy = sol, k = pixels par mètre. Retourne du SVG. */
  function sil(t, x, gy, h, l, k, emoji) {
    const H = h * k, W = l * k; let s = '';
    const fruits = (cx, cy, rx, ry, n) => { let o = ''; for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / n); o += EM(cx + Math.cos(a) * rx * r * 0.8, cy + Math.sin(a) * ry * r * 0.8, emoji, Math.max(7, Math.min(13, W / 9))); } return o; };
    if (t === 'tige' || t === 'gobelet') {
      const tr = t === 'gobelet' ? Math.min(0.5, h * 0.3) : Math.max(0.5, Math.min(h * 0.4, 1.8)), cy = gy - tr * k - (H - tr * k) / 2;
      s += R(x - 2.5, gy - tr * k, 5, tr * k, TRUNK);
      if (t === 'gobelet') { s += path(`M${f(x)} ${f(gy - tr * k)} L${f(x - W / 2)} ${f(gy - H)} M${f(x)} ${f(gy - tr * k)} L${f(x + W / 2)} ${f(gy - H)}`, 'none', TRUNK, 3); s += E(x, cy + 2, W / 2, (H - tr * k) / 2, LEAF, { op: 0.5, st: LEAF2 }); }
      else s += E(x, cy, W / 2, (H - tr * k) / 2, LEAF, { op: 0.75, st: LEAF2 });
      s += fruits(x, cy, W / 2, (H - tr * k) / 2, Math.min(8, Math.round(l * 1.5) + 3));
    } else if (t === 'fuseau') {
      s += R(x - 2, gy - 0.5 * k, 4, 0.5 * k, TRUNK) + R(x - 1, gy - H, 2, H - 0.5 * k, TRUNK);
      s += path(`M${f(x)} ${f(gy - H)} Q${f(x + W * 0.75)} ${f(gy - H * 0.5)} ${f(x)} ${f(gy - 0.45 * k)} Q${f(x - W * 0.75)} ${f(gy - H * 0.5)} ${f(x)} ${f(gy - H)}`, LEAF, LEAF2, 1, 0.7);
      s += fruits(x, gy - H * 0.55, W / 2, H * 0.28, 6);
    } else if (t === 'cordon') {
      s += L(x - W / 2, gy - 0.2 * k, x + W / 2, gy - H, TRUNK, 3);
      for (let i = 1; i <= 5; i++) { const u = i / 6; s += EM(x - W / 2 + W * u, gy - 0.2 * k - (H - 0.2 * k) * u + 3, emoji, 10); }
      s += L(x - W / 2 - 5, gy - H, x + W / 2 + 5, gy - H, '#999', 1);
    } else if (t === 'palmette') {
      s += L(x - W / 2 - 8, gy - H - 6, x - W / 2 - 8, gy, '#8d6e63', 6);   // mur
      s += R(x - 3, gy - 0.5 * k, 6, 0.5 * k, TRUNK);
      for (let i = 0; i < 4; i++) { const yy = gy - 0.5 * k - ((H - 0.5 * k) * (i + 1)) / 4; s += L(x, gy - 0.5 * k, x - W / 2 + i * 2, yy, TRUNK, 2) + L(x, gy - 0.5 * k, x + W / 2 - i * 2, yy, TRUNK, 2); s += EM(x - W / 2 * 0.8, yy + 4, emoji, 10) + EM(x + W / 2 * 0.8, yy + 4, emoji, 10); }
    } else if (t === 'buisson') {
      for (let i = 0; i < 6; i++) { const a = -0.9 + i * 0.36, tx = x + Math.sin(a) * W * 0.5, ty = gy - H * (0.7 + 0.3 * Math.cos(a)); s += L(x + (i - 2.5) * 2, gy, tx, ty, TRUNK, 2); }
      s += E(x, gy - H * 0.62, W / 2, H * 0.4, LEAF, { op: 0.7, st: LEAF2 }) + fruits(x, gy - H * 0.62, W / 2, H * 0.4, 6);
    } else if (t === 'liane') {
      const p1 = x - W / 2, p2 = x + W / 2;
      s += R(p1 - 2, gy - H - 6, 4, H + 6, '#8d6e63') + R(p2 - 2, gy - H - 6, 4, H + 6, '#8d6e63');
      for (let i = 0; i < 3; i++) s += L(p1, gy - H + i * H * 0.12 - 2, p2, gy - H + i * H * 0.12 - 2, '#777', 1);
      s += path(`M${f(x)} ${f(gy)} L${f(x)} ${f(gy - H * 0.9)} Q${f(x - W / 4)} ${f(gy - H - 8)} ${f(p1)} ${f(gy - H)} M${f(x)} ${f(gy - H * 0.9)} Q${f(x + W / 4)} ${f(gy - H - 8)} ${f(p2)} ${f(gy - H)}`, 'none', LEAF2, 3);
      s += E(x, gy - H + 8, W / 2, 10, LEAF, { op: 0.6, st: LEAF2 }) + fruits(x, gy - H + 16, W / 2.4, 8, 6);
    } else { // rampant
      s += E(x, gy - 4, Math.max(8, W / 2), 6, LEAF, { op: 0.8, st: LEAF2 }) + EM(x - 4, gy - 9, emoji, 10) + EM(x + 5, gy - 8, emoji, 9);
    }
    return s;
  }
  /** Silhouette d'une personne de 1,75 m (repère d'échelle). */
  const person = (x, gy, k) => { const H = 1.75 * k; return E(x, gy - H + 5, 4.5, 5, '#8d6e63') + R(x - 5, gy - H + 10, 10, H * 0.42, '#5c6bc0', { r: 3 }) + R(x - 4, gy - H * 0.5, 3.4, H * 0.5, '#37474f') + R(x + 0.6, gy - H * 0.5, 3.4, H * 0.5, '#37474f') + T(x, gy + 10, '1,75 m', { a: 'middle', s: 8, c: gray }); };
  const m = v => String(Math.round(v * 10) / 10).replace('.', ',') + ' m';

  /** Taille adulte à l'échelle + zone racinaire + distance de plantation. */
  Schemas.arbre = c => {
    const t = (c.formes && c.formes[0] && c.formes[0].t) || 'tige', port = c.port;
    // forme de référence = la plus grande
    const F = (c.formes || []).slice().sort((a, b) => b.h - a.h)[0] || { t, h: c.h, l: c.l };
    const H = F.h, Lw = F.l, W = 320, gy = 175;
    const k = Math.min(135 / Math.max(H, 1.8), 210 / Math.max(Lw + 1, 1.5));
    let s = open(W, 256, `${c.nom} adulte : hauteur ${m(H)}, envergure ${m(Lw)}`);
    s += R(0, 0, W, gy, '#eaf4fb', {}) + R(0, gy, W, 256 - gy, '#8d6e50', { op: 0.55 });
    const cx = 170;
    // racines : à peu près l'étendue du houppier, profondeur ~ 0,5 à 1 m
    const rr = Math.max(Lw * k * 0.65, 18), rd = Math.min(38, Math.max(16, H * k * 0.3));
    s += E(cx, gy, rr, rd, '#a1887f', { op: 0.35, st: '#6d4c41', dash: 1 });
    s += person(cx - Lw * k / 2 - 28 > 20 ? cx - Lw * k / 2 - 28 : 22, gy, k);
    s += sil(F.t, cx, gy, H, Lw, k, c.emoji);
    s += L(0, gy, W, gy, '#4e342e', 1.5);
    s += dim(cx + Lw * k / 2 + 14, gy, cx + Lw * k / 2 + 14, gy - H * k, m(H), { v: 1 });
    s += dim(cx - Lw * k / 2, gy + rd + 12, cx + Lw * k / 2, gy + rd + 12, m(Lw));
    s += T(cx, 250, `Zone racinaire (pointillés) ≈ projection du feuillage · ne pas bêcher dessous`, { a: 'middle', s: 8, c: '#fff' });
    s += T(6, 12, `${c.emoji} ${c.nom} adulte (forme ${F.n || 'libre'})`, { s: 10, b: 1 });
    s += T(6, 24, `Plantation : ${m(c.d)} entre pieds${c.port === 'arbre' ? ' · le houppier ne doit pas toucher le voisin' : ''}`, { s: 8.5, c: gray });
    return s + '</svg>';
  };

  /** Comparaison des formes (tailles) à la même échelle. */
  Schemas.arbreFormes = c => {
    const fs = (c.formes || []).slice(0, 4), gy = 190, W = 320;
    const totalW = fs.reduce((s, x) => s + x.l, 0) + 0.8 * (fs.length + 1) + 0.6;
    const maxH = Math.max(1.8, ...fs.map(x => x.h));
    const k = Math.min(150 / maxH, (W - 56) / (fs.reduce((s, x) => s + x.l, 0) + 0.8 * fs.length));
    let s = open(W, 250, `Formes possibles de ${c.nom} et tailles comparées`);
    s += R(0, 0, W, gy, '#eaf4fb', {}) + R(0, gy, W, 250 - gy, '#8d6e50', { op: 0.55 }) + L(0, gy, W, gy, '#4e342e', 1.5);
    let x = 10 + person(0, 0, 0).length * 0 + 14; s += person(x + 4, gy, k); x += 24;
    fs.forEach((o, i) => {
      x += (0.4 * k) + o.l * k / 2; s += sil(o.t, x, gy, o.h, o.l, k, c.emoji);
      s += T(x, gy + 14, o.n, { a: 'middle', s: 8.5, b: 1 }) + T(x, gy + 25, `${m(o.h)} × ${m(o.l)}`, { a: 'middle', s: 8, c: gray });
      if (o.e) s += T(x, gy + 36 + (i % 2) * 10, o.e.length > 26 ? o.e.slice(0, 25) + '…' : o.e, { a: 'middle', s: 7, c: '#777' });
      x += o.l * k / 2 + 0.4 * k;
    });
    s += T(6, 12, `Formes de ${c.nom.toLowerCase()} (même échelle, hauteur × largeur)`, { s: 10, b: 1 });
    return s + '</svg>';
  };
})();
