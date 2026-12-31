/* Forme du terrain (rectangle, rond/ovale, dessiné) et placement automatique des planches et carrés dans cette forme. */
const Shape = (() => {
  const num = (v, d) => { const x = Number(v); return isFinite(x) && x > 0 ? x : d; };

  /** Contour du terrain en mètres : liste de [x, y] */
  function poly(g) {
    const W = num(g.largeur, 10), H = num(g.longueur, 10);
    if (g.forme === 'libre' && Array.isArray(g.poly) && g.poly.length >= 3) return g.poly.map(p => [Number(p[0]), Number(p[1])]);
    if (g.forme === 'rond') { const pts = []; for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; pts.push([W / 2 + Math.cos(a) * W / 2, H / 2 + Math.sin(a) * H / 2]); } return pts; }
    return [[0, 0], [W, 0], [W, H], [0, H]];
  }
  function area(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function bbox(p) { const xs = p.map(a => a[0]), ys = p.map(a => a[1]); return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }; }
  function inside(p, x, y) {
    let c = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  /** Le rectangle (x, y, w, h) est-il entièrement dans le contour ? (aucun sommet du contour à l'intérieur du rectangle) */
  function rectInside(p, x, y, w, h) {
    const e = 1e-6, step = 0.3;
    const nx = Math.max(1, Math.ceil(w / step)), ny = Math.max(1, Math.ceil(h / step));
    for (let i = 0; i <= nx; i++) { const px = x + (w * i) / nx; if (!inside(p, px, y + e) || !inside(p, px, y + h - e)) return false; }
    for (let j = 0; j <= ny; j++) { const py = y + (h * j) / ny; if (!inside(p, x + e, py) || !inside(p, x + w - e, py)) return false; }
    for (const v of p) if (v[0] > x + e && v[0] < x + w - e && v[1] > y + e && v[1] < y + h - e) return false;
    return true;
  }

  /** Essaie de placer les planches avec une orientation donnée (rot 0 : largeur en x ; rot 90 : longueur en x). */
  function tryPlace(beds, p, gap, rot, obst) {
    obst = obst || [];
    const bb = bbox(p), m = gap / 2, res = new Map();
    const ext = b => rot ? [num(b.longueur, 1), num(b.largeur, 1)] : [num(b.largeur, 1), num(b.longueur, 1)];
    const left = beds.slice(); let y = bb.y0 + m, used = 0;
    while (left.length && y < bb.y1) {
      let x = bb.x0 + m, rowH = 0;
      while (left.length && x < bb.x1) {
        let k = -1; const seen = new Set();
        for (let i = 0; i < left.length; i++) { const [ex, ey] = ext(left[i]); const key = ex + 'x' + ey; if (seen.has(key)) continue; seen.add(key); if (rectInside(p, x - m, y - m, ex + 2 * m, ey + 2 * m) && !obst.some(o => x - m < o.x + o.w && x - m + ex + 2 * m > o.x && y - m < o.y + o.h && y - m + ey + 2 * m > o.y)) { k = i; break; } }
        if (k < 0) { x += 0.25; continue; }
        const b = left.splice(k, 1)[0], [ex, ey] = ext(b);
        res.set(b, { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, rot }); used += ex * ey; rowH = Math.max(rowH, ey); x += ex + gap;
      }
      y += rowH ? rowH + gap : 0.25;
    }
    return { res, used };
  }

  /** Place toutes les planches dans le terrain ; celles qui ne tiennent pas sont marquées hors (hors = true). */
  function place(g) {
    const all = (g.planches || []).concat(g.modules || []), gap = Math.min(2, Math.max(0.3, Number(g.allee) || 0.5)), p = poly(g), bb = bbox(p);
    /* Haies fruitières en limite : posées d'abord le long des côtés du terrain, les planches se placent à l'intérieur. */
    const hedges = (g.modules || []).filter(m => m.cote && 'NESO'.includes(m.cote)), obst = [];
    const band = c => hedges.filter(m => m.cote === c).reduce((a, m) => a + num(m.largeur, 1), 0), off = { N: 0, E: 0, S: 0, O: 0 };
    const wN = band('N'), wS = band('S');
    for (const m of hedges) {
      const w = num(m.largeur, 1); let x, y, ew, eh;
      if (m.cote === 'N' || m.cote === 'S') { m.longueur = Math.round((bb.x1 - bb.x0) * 10) / 10; m.rot = 90; x = bb.x0; y = m.cote === 'N' ? bb.y0 + off.N : bb.y1 - off.S - w; ew = m.longueur; eh = w; }
      else { const top = bb.y0 + wN, L = Math.max(1, bb.y1 - wS - top); m.longueur = Math.round(L * 10) / 10; m.rot = 0; x = m.cote === 'E' ? bb.x1 - off.E - w : bb.x0 + off.O; y = top; ew = w; eh = m.longueur; }
      m.x = Math.round(x * 100) / 100; m.y = Math.round(y * 100) / 100; off[m.cote] += w; delete m.hors; obst.push({ x, y, w: ew, h: eh });
    }
    const beds = all.filter(b => !hedges.includes(b));
    // priorité aux grandes planches puis conserver l'ordre
    const order = beds.slice().sort((a, b) => b.longueur * b.largeur - a.longueur * a.largeur);
    const A = tryPlace(order, p, gap, 90, obst), B = tryPlace(order, p, gap, 0, obst);
    const best = B.used >= A.used ? B : A;   // à égalité, largeur en x (portrait)
    let hors = 0;
    for (const b of beds) {
      const r = best.res.get(b);
      if (r) { b.x = r.x; b.y = r.y; b.rot = r.rot; delete b.hors; } else { b.hors = true; delete b.x; delete b.y; b.rot = 0; hors++; }
    }
    g.layoutSig = sig(g);
    return { hors, used: best.used, area: area(p) };
  }
  const sig = g => [g.forme, g.largeur, g.longueur, g.allee, (g.poly || []).join(';')].join('|') + '#' + (g.planches || []).concat(g.modules || []).map(b => b.id + ':' + b.largeur + 'x' + b.longueur + (b.cote || '')).join(',');
  /** Replace les planches si le terrain ou les dimensions ont changé depuis le dernier calcul. */
  function ensure(g) { if (g.layoutSig !== sig(g)) place(g); return g; }

  /** Étendue (en x, y) d'une planche sur le plan selon sa rotation. */
  const extent = b => b.rot === 90 ? [b.longueur, b.largeur] : [b.largeur, b.longueur];
  const surface = g => Math.round(area(poly(g)));
  const FORMES = { rect: 'rectangle', rond: 'rond ou ovale', libre: 'forme dessinée' };

  /** Polygone dessiné : { points: [[x,y]…] } avec accrochage 0,5 m */
  const snap = v => Math.round(v * 2) / 2;
  const Draw = {
    pts(form) { try { const a = JSON.parse(form.elements.poly.value || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } },
    set(form, a) { form.elements.poly.value = JSON.stringify(a); Draw.render(form); },
    add(form, x, y) {
      const W = num(form.elements.largeur.value, 10), H = num(form.elements.longueur.value, 10);
      const a = Draw.pts(form); a.push([Math.min(W, Math.max(0, snap(x))), Math.min(H, Math.max(0, snap(y)))]); Draw.set(form, a);
    },
    undo(form) { const a = Draw.pts(form); a.pop(); Draw.set(form, a); },
    clear(form) { Draw.set(form, []); },
    render(form) {
      const box = form.querySelector('.drawpad-box'); if (!box) return;
      const W = num(form.elements.largeur.value, 10), H = num(form.elements.longueur.value, 10), k = 300 / W, h = Math.min(300, H * k), kk = Math.min(k, h / H);
      const a = Draw.pts(form); let grid = '';
      const stepG = W > 40 || H > 40 ? 10 : W > 15 || H > 15 ? 5 : 1;
      for (let x = 0; x <= W + 1e-6; x += stepG) grid += `<line x1="${x * kk}" y1="0" x2="${x * kk}" y2="${H * kk}" stroke="#c7d3bd" stroke-width=".6"/>`;
      for (let y = 0; y <= H + 1e-6; y += stepG) grid += `<line x1="0" y1="${y * kk}" x2="${W * kk}" y2="${y * kk}" stroke="#c7d3bd" stroke-width=".6"/>`;
      const path = a.map(p => `${(p[0] * kk).toFixed(1)},${(p[1] * kk).toFixed(1)}`).join(' ');
      box.innerHTML = `<svg class="drawpad" viewBox="0 0 ${(W * kk).toFixed(1)} ${(H * kk).toFixed(1)}" width="100%" data-w="${W}" data-h="${H}" role="img" aria-label="Zone de dessin du terrain"><rect width="100%" height="100%" fill="#f6f1e2" stroke="#8a9a80"/>${grid}
        ${a.length > 2 ? `<polygon points="${path}" fill="#a5d6a7" fill-opacity=".6" stroke="#2e7d32" stroke-width="2"/>` : `<polyline points="${path}" fill="none" stroke="#2e7d32" stroke-width="2"/>`}
        ${a.map((p, i) => `<circle cx="${(p[0] * kk).toFixed(1)}" cy="${(p[1] * kk).toFixed(1)}" r="${i === 0 ? 5 : 3.5}" fill="${i === 0 ? '#e65100' : '#2e7d32'}"/>`).join('')}</svg>
        <div class="small muted">Quadrillage : ${stepG} m. Touchez le dessin pour poser chaque coin du terrain, dans l’ordre. ${a.length >= 3 ? `<strong>Surface : ${Math.round(area(a))} m²</strong>` : `${a.length} point${a.length > 1 ? 's' : ''} posé${a.length > 1 ? 's' : ''} (3 minimum).`}</div>`;
    }
  };
  /* Touchers sur le dessin */
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('click', ev => {
      const svg = ev.target && ev.target.closest && ev.target.closest('svg.drawpad'); if (!svg) return;
      const form = svg.closest('form'); if (!form) return;
      const r = svg.getBoundingClientRect(), W = Number(svg.dataset.w), H = Number(svg.dataset.h);
      if (!r.width) return;
      Draw.add(form, ((ev.clientX - r.left) / r.width) * W, ((ev.clientY - r.top) / r.height) * H);
    });
  }
  return { poly, area, bbox, inside, rectInside, place, ensure, extent, surface, FORMES, Draw };
})();
