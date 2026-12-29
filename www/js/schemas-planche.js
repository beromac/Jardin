/* Schéma d'une planche vue du dessus : tronçons par culture, plants, zones d'espace prévues entre les plants,
   cotes (écart sur le rang, écart entre rangs), tipis, palissades, bordures et, si demandé, l'arrosage (oyas ou goutte-à-goutte). */
(function () {
  let uid = 0;
  const f = n => Math.round(n * 10) / 10;
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TINT = ['#e8f5e9', '#fff3e0', '#e3f2fd', '#f3e5f5', '#fffde7', '#fce4ec', '#e0f2f1'];
  const m1 = n => (Math.round(n * 10) / 10).toString().replace('.', ',');

  function arrowH(x1, x2, y, label) {
    return `<g stroke="#37474f" stroke-width="0.8" fill="none"><line x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}"/><path d="M${f(x1 + 3)} ${f(y - 2)} L${f(x1)} ${f(y)} L${f(x1 + 3)} ${f(y + 2)} M${f(x2 - 3)} ${f(y - 2)} L${f(x2)} ${f(y)} L${f(x2 - 3)} ${f(y + 2)}"/><line x1="${f(x1)}" y1="${f(y - 3)}" x2="${f(x1)}" y2="${f(y + 3)}"/><line x1="${f(x2)}" y1="${f(y - 3)}" x2="${f(x2)}" y2="${f(y + 3)}"/></g>` +
      `<text x="${f((x1 + x2) / 2)}" y="${f(y + 10)}" font-size="8.5" text-anchor="middle" fill="#263238">${esc2(label)}</text>`;
  }
  function arrowV(x, y1, y2, label, side) {
    const tx = side === 'right' ? x + 9 : x - 4;
    return `<g stroke="#37474f" stroke-width="0.8" fill="none"><line x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}"/><path d="M${f(x - 2)} ${f(y1 + 3)} L${f(x)} ${f(y1)} L${f(x + 2)} ${f(y1 + 3)} M${f(x - 2)} ${f(y2 - 3)} L${f(x)} ${f(y2)} L${f(x + 2)} ${f(y2 - 3)}"/><line x1="${f(x - 3)}" y1="${f(y1)}" x2="${f(x + 3)}" y2="${f(y1)}"/><line x1="${f(x - 3)}" y1="${f(y2)}" x2="${f(x + 3)}" y2="${f(y2)}"/></g>` +
      `<text transform="translate(${f(tx)} ${f((y1 + y2) / 2)}) rotate(-90)" font-size="8.5" text-anchor="middle" fill="#263238">${esc2(label)}</text>`;
  }

  /** Dessin d'une planche. opts : { mode: 'oya'|'goutte'|'classique'|null, g: jardin } */
  Schemas.planche = function (bed, opts) {
    opts = opts || {};
    const lay = Layout.compute(bed, opts.year), W = lay.W, L = lay.L;
    const VW = 340, ml = 36, mr = 30, mt = 30, mb = 46;
    const k = Math.min(90, (VW - ml - mr) / L), bw = L * k, bh = W * k, H = mt + bh + mb;
    const X = a => ml + a * k, Y = c => mt + c * k;
    const cid = 'cp' + (++uid);
    let s = `<svg class="plan light" viewBox="0 0 ${VW} ${f(H)}" role="img" aria-label="Plan de la planche ${esc2(bed.nom || '')}"><defs><clipPath id="${cid}"><rect x="${ml}" y="${mt}" width="${f(bw)}" height="${f(bh)}" rx="3"/></clipPath></defs>`;
    s += `<rect x="${ml}" y="${mt}" width="${f(bw)}" height="${f(bh)}" rx="3" fill="#d7b98c" stroke="#6d4c2a" stroke-width="1.4"/>`;
    s += `<g clip-path="url(#${cid})">`;
    let drawnDim = false, dimShown = [];
    lay.segs.forEach((sg, si) => {
      const P = sg.sp.p / 100, R = sg.sp.r / 100, tint = TINT[si % TINT.length];
      s += `<rect x="${f(X(sg.a0))}" y="${mt}" width="${f(sg.len * k)}" height="${f(bh)}" fill="${tint}" fill-opacity=".55"/>`;
      if (si > 0) s += `<line x1="${f(X(sg.a0))}" y1="${mt}" x2="${f(X(sg.a0))}" y2="${f(mt + bh)}" stroke="#6d4c2a" stroke-width="1" stroke-dasharray="4 3"/>`;
      const d = sg.sp.d;
      // zones d'espace prévues autour de chaque plant
      if (d === 'rang' || d === 'quinconce' || d === 'poquet') {
        if (P * k >= 3.5) {
          for (const q of sg.pos) s += `<rect x="${f(X(q.along) - P * k / 2)}" y="${f(Y(q.across) - R * k / 2)}" width="${f(P * k)}" height="${f(R * k)}" fill="none" stroke="#2e7d32" stroke-opacity=".55" stroke-width=".6" stroke-dasharray="2 1.5"/>`;
        } else {
          const rows = new Set(sg.pos.map(q => q.row));
          rows.forEach(j => { const q = sg.pos.find(z => z.row === j); s += `<rect x="${f(X(sg.a0))}" y="${f(Y(q.across) - R * k / 2)}" width="${f(sg.len * k)}" height="${f(R * k)}" fill="#2e7d32" fill-opacity=".08" stroke="#2e7d32" stroke-opacity=".5" stroke-width=".6" stroke-dasharray="2 1.5"/>`; });
        }
      }
      if (d === 'poquet') for (const q of sg.pos) s += `<ellipse cx="${f(X(q.along))}" cy="${f(Y(q.across))}" rx="${f(Math.min(0.25, Math.min(P, R) * 0.25) * k)}" ry="${f(Math.min(0.25, Math.min(P, R) * 0.25) * k)}" fill="#a1744a" stroke="#5d4037" stroke-width=".8"/>`;
      if (d === 'palissade') for (const ln of sg.extra.lines) {
        s += `<line x1="${f(X(ln.a1))}" y1="${f(Y(ln.across))}" x2="${f(X(ln.a2))}" y2="${f(Y(ln.across))}" stroke="#5d4037" stroke-width="2.2"/>` +
          `<rect x="${f(X(ln.a1) - 2)}" y="${f(Y(ln.across) - 4)}" width="4" height="8" fill="#3e2723"/><rect x="${f(X(ln.a2) - 2)}" y="${f(Y(ln.across) - 4)}" width="4" height="8" fill="#3e2723"/>`;
      }
      if (d === 'tipi') for (const t of sg.extra.tipis) {
        const cx = X(t.along), cy = Y(t.across), r = sg.extra.ray * k;
        s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="#5d4037" stroke-width="1.2" stroke-dasharray="3 2"/>`;
        for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; s += `<line x1="${f(cx + Math.cos(a) * r)}" y1="${f(cy + Math.sin(a) * r)}" x2="${f(cx)}" y2="${f(cy)}" stroke="#5d4037" stroke-width="1"/>`; }
        s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="1.8" fill="#3e2723"/>`;
        s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(P * k / 2)}" fill="none" stroke="#2e7d32" stroke-opacity=".45" stroke-width=".6" stroke-dasharray="2 1.5"/>`;
      }
      if (d === 'volee') s += `<rect x="${f(X(sg.a0) + 1)}" y="${f(mt + 1)}" width="${f(sg.len * k - 2)}" height="${f(bh - 2)}" fill="none" stroke="#2e7d32" stroke-opacity=".5" stroke-dasharray="1.5 2"/>`;
      // plants
      const cell = d === 'tipi' ? sg.extra.ray * k * 1.3 : (d === 'volee' ? 0 : Math.min(P * k, (R || P) * k));
      const step = sg.pos.length > 400 ? Math.ceil(sg.pos.length / 400) : 1;
      sg.pos.forEach((q, i) => {
        if (i % step) return;
        if (cell >= 12) s += `<text x="${f(X(q.along))}" y="${f(Y(q.across) + Math.min(cell, 22) * 0.34)}" font-size="${f(Math.min(cell * 0.85, 20))}" text-anchor="middle">${sg.c.emoji}</text>`;
        else s += `<circle cx="${f(X(q.along))}" cy="${f(Y(q.across))}" r="${d === 'volee' ? 1.1 : 1.7}" fill="#1b5e20"/>`;
      });
      // cotes : écart sur le rang et entre rangs (premier tronçon qui s'y prête)
      if (!drawnDim && (d === 'rang' || d === 'quinconce' || d === 'palissade') && sg.pos.length >= 2 && P * k >= 6) {
        const row0 = sg.pos.filter(q => q.row === 0); if (row0.length >= 2) { dimShown.push({ type: 'p', seg: sg, x1: X(row0[0].along), x2: X(row0[1].along), p: sg.sp.p }); }
        const rows = [...new Set(sg.pos.map(q => q.row))];
        if (rows.length >= 2) { const y1 = Y(sg.pos.find(q => q.row === 0).across), y2 = Y(sg.pos.find(q => q.row === 1).across); dimShown.push({ type: 'r', y1, y2, r: sg.sp.r }); }
        drawnDim = dimShown.length > 0;
      }
    });
    // bordures
    lay.bords.forEach(bd => {
      const P = bd.inter ? 0.2 : bd.sp.p / 100, cy = Y(bd.bord === 'bas' ? W - 0.07 : 0.07);
      if (!bd.inter) s += `<line x1="${ml}" y1="${f(cy)}" x2="${f(ml + bw)}" y2="${f(cy)}" stroke="#f9a825" stroke-width="1" stroke-dasharray="3 2" stroke-opacity=".8"/>`;
      bd.pos.forEach(q => {
        if (P * k >= 11) s += `<text x="${f(X(q.along))}" y="${f(Y(q.across) + Math.min(P * k, 16) * 0.33)}" font-size="${f(Math.min(P * k * 0.85, 15))}" text-anchor="middle">${bd.c.emoji}</text>`;
        else s += `<circle cx="${f(X(q.along))}" cy="${f(Y(q.across))}" r="1.8" fill="#f57f17"/>`;
      });
    });
    // arrosage
    if (opts.mode && opts.mode !== 'classique') {
      const p = Irrig.plan(bed, opts.g || null, opts.mode);
      s += Irrig.overlay(p, ml, mt, k, false);
    }
    s += '</g>';
    // étiquettes au-dessus des tronçons
    lay.segs.forEach(sg => {
      const cx = X(sg.a0 + sg.len / 2), w = sg.len * k;
      const nom = sg.c.nom.split(' (')[0].split(',')[0];
      s += `<text x="${f(cx)}" y="${mt - 17}" font-size="12" text-anchor="middle">${sg.c.emoji}</text><text x="${f(cx)}" y="${mt - 6}" font-size="${w < 60 ? 7 : 8.5}" text-anchor="middle" fill="#263238" font-weight="600">${esc2(w < 40 ? String(sg.count) : (w < 90 ? nom.slice(0, 10) : nom) + ' · ' + sg.count)}</text>`;
    });
    // cotes
    s += arrowH(ml, ml + bw, mt + bh + 9, `${m1(L)} m de long`);
    s += arrowV(ml + bw + 9, mt, mt + bh, `${m1(W)} m`, 'right');
    for (const dm of dimShown) {
      if (dm.type === 'p') s += `<g><line x1="${f(dm.x1)}" y1="${f(mt + bh + 32)}" x2="${f(dm.x1)}" y2="${f(mt + bh + 3)}" stroke="#90a4ae" stroke-width=".5" stroke-dasharray="1 2"/><line x1="${f(dm.x2)}" y1="${f(mt + bh + 32)}" x2="${f(dm.x2)}" y2="${f(mt + bh + 3)}" stroke="#90a4ae" stroke-width=".5" stroke-dasharray="1 2"/></g>` + arrowH(dm.x1, dm.x2, mt + bh + 32, `${dm.p} cm`);
      if (dm.type === 'r') s += arrowV(ml - 10, dm.y1, dm.y2, `${dm.r} cm`, 'left');
    }
    return s + '</svg>';
  };

  /* Légende textuelle : un bloc par culture (nombre de plants, espacements, disposition) */
  Schemas.plancheLegende = function (bed) {
    const lay = Layout.compute(bed);
    return lay;
  };
})();
