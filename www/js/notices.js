/* Notices de montage « pas à pas » façon notice de meuble : liste des pièces dessinées à l'échelle (A, B, C…),
   quincaillerie, outils, puis une étape par dessin isométrique : les pièces ajoutées sont en couleur, celles des étapes
   précédentes sont atténuées. Chaque notice est une simple donnée (voir notices-data.js). Dimensions en centimètres. */
const NOTICES = {};

const Notice = (() => {
  const f = n => Math.round(n * 10) / 10;
  const C = 0.866, S = 0.5;
  /* palettes [dessus, face avant gauche, face droite] */
  const MAT = {
    wood: ['#ecd09a', '#d4b077', '#be9a60'], dark: ['#a1887f', '#8d6e63', '#795548'], branch: ['#a1887f', '#795548', '#6d4c41'],
    stone: ['#d7d3c8', '#b8b3a7', '#9e998d'], soil: ['#8d6e63', '#6d4c41', '#5d4037'], green: ['#a5d6a7', '#81c784', '#66bb6a'],
    glass: ['#d4ecf8', '#bddff0', '#a8d2e8'], metal: ['#cfd8dc', '#b0bec5', '#90a4ae'], black: ['#546e7a', '#37474f', '#263238'],
    insul: ['#f6e9b0', '#ead58f', '#d9c070'], straw: ['#f3da82', '#e3c562', '#d2b248'], brick: ['#e57373', '#d05a5a', '#b94a4a'],
    carton: ['#dcc095', '#c8a77a', '#b3925f'], foil: ['#f5f7f8', '#dfe5e8', '#c5ced3'], ground: ['#c5e1a5', '#aed581', '#9ccc65'],
    red: ['#ef9a9a', '#e57373', '#d05a5a'], pole: ['#a1887f', '#8d6e63', '#6d4c41']
  };
  const mix = (hex, t) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, m = c => Math.round(c + (255 - c) * t).toString(16).padStart(2, '0'); return '#' + m(r) + m(g) + m(b); };
  const proj = (k, ox, oy) => (x, y, z) => [ox + (x - y) * C * k, oy + (x + y) * S * k - (z || 0) * k];

  /* points caractéristiques d'un élément (pour cadrer la vue) */
  function corners(it) {
    if (it.t === 'box') { const o = []; for (const x of [it.x, it.x + it.w]) for (const y of [it.y, it.y + it.d]) for (const z of [it.z, it.z + it.h]) o.push([x, y, z]); return o; }
    if (it.t === 'poly') return it.p;
    if (it.t === 'line' || it.t === 'arrow' || it.t === 'dim') return [it.a, it.b];
    if (it.t === 'ringl') { const o = []; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; o.push([it.cx + it.r * Math.cos(a), it.cy + it.r * Math.sin(a), it.z]); } return o; }
    if (it.t === 'ground') return [[it.x0, it.y0, it.z || 0], [it.x1, it.y1, it.z || 0]];
    if (it.t === 'text' || it.t === 'tag') return [it.at];
    if (it.t === 'prism') { const o = []; for (const q of it.pts) for (const x of [it.x, it.x + it.w]) o.push([x, q[0], q[1]]); return o; }
    if (it.t === 'disc') return it.pl === 'xz' ? [[it.cx - it.r, it.at, it.cz - it.r], [it.cx + it.r, it.at, it.cz + it.r]] : it.pl === 'yz' ? [[it.at, it.cx - it.r, it.cz - it.r], [it.at, it.cx + it.r, it.cz + it.r]] : [[it.cx - it.r, it.cy - it.r, it.at], [it.cx + it.r, it.cy + it.r, it.at]];
    return [];
  }
  const key = it => it.o != null ? it.o : (c => (c[0] + c[1] + c[2]))((() => { const p = corners(it); if (!p.length) return [0, 0, 0]; return [0, 1, 2].map(i => (Math.min(...p.map(q => q[i])) + Math.max(...p.map(q => q[i]))) / 2); })());

  /** Dessine une scène : items = liste d'éléments avec .s (étape), step = étape courante (null : tout en couleur). */
  function scene(items, step, W, H, label) {
    const all = [].concat(...items.map(corners)); if (!all.length) return '';
    const p1 = proj(1, 0, 0), pp = all.map(q => p1(q[0], q[1], q[2]));
    const x0 = Math.min(...pp.map(q => q[0])), x1 = Math.max(...pp.map(q => q[0])), y0 = Math.min(...pp.map(q => q[1])), y1 = Math.max(...pp.map(q => q[1]));
    const m = 14, k = Math.min((W - 2 * m) / Math.max(1, x1 - x0), (H - 2 * m) / Math.max(1, y1 - y0));
    const P = proj(k, m - x0 * k + (W - 2 * m - (x1 - x0) * k) / 2, m - y0 * k + (H - 2 * m - (y1 - y0) * k) / 2);
    const pts = a => a.map(q => P(q[0], q[1], q[2]).map(f).join(',')).join(' ');
    const vis = items.filter(it => step == null || (it.s == null ? 0 : it.s) <= step);
    const cur = it => step == null || (it.s == null ? 0 : it.s) === step || it.bg === 'always';
    const colors = (it, isCur) => { const c = (MAT[it.m] || MAT.wood).slice(); return isCur ? c : c.map(x => mix(x, 0.55)); };
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="plan light notice-svg" role="img" aria-label="${esc(label || 'Schéma de montage')}"><defs><marker id="nar" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#1565c0"/></marker></defs>`;
    const draw = vis.filter(it => !['arrow', 'tag', 'dim', 'text'].includes(it.t)).sort((a, z) => (a.bg ? -1e6 : 0) - (z.bg ? -1e6 : 0) || key(a) - key(z));
    const poly = (a, fill, st, sw, op) => `<polygon points="${pts(a)}" fill="${fill}" stroke="${st}" stroke-width="${sw}"${op != null ? ` fill-opacity="${op}"` : ''} stroke-linejoin="round"/>`;
    for (const it of draw) {
      const c = cur(it), col = colors(it, c), st = c ? '#222' : '#b5b5b5', sw = c ? 0.9 : 0.6, op = it.op != null ? it.op : (it.m === 'glass' ? 0.6 : null);
      if (it.t === 'ground') { const z = it.z || 0; svg += poly([[it.x0, it.y0, z], [it.x1, it.y0, z], [it.x1, it.y1, z], [it.x0, it.y1, z]], '#e9f3dc', '#cddcb9', 0.8); }
      else if (it.t === 'box') {
        const { x, y, z, w, d, h } = it;
        svg += poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], col[0], st, sw, op) + poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], col[1], st, sw, op) + poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], col[2], st, sw, op);
      } else if (it.t === 'poly') svg += poly(it.p, col[0], st, sw, op);
      else if (it.t === 'prism') { /* plaque verticale découpée en (y,z) (sens trigonométrique), extrudée en x */
        const { x, w, pts: q } = it;
        for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (!(b[1] - a[1] > 0 || b[0] - a[0] < 0)) continue; svg += poly([[x, a[0], a[1]], [x + w, a[0], a[1]], [x + w, b[0], b[1]], [x, b[0], b[1]]], col[0], st, sw * 0.8, it.op); }
        svg += poly(q.map(a => [x + w, a[0], a[1]]), col[2], st, sw, it.op);
      } else if (it.t === 'line') svg += `<polyline points="${pts([it.a, it.b])}" fill="none" stroke="${c ? (it.c || '#444') : '#bbb'}" stroke-width="${it.w || 1}"${it.dash ? ' stroke-dasharray="4 3"' : ''} stroke-linecap="round"/>`;
      else if (it.t === 'ringl') { const o = []; const n = it.n || 28; for (let i = 0; i <= n; i++) { const a = i * 2 * Math.PI / n; o.push([it.cx + it.r * Math.cos(a), it.cy + it.r * Math.sin(a), it.z]); } svg += `<polyline points="${pts(o)}" fill="${it.fill || 'none'}" stroke="${c ? (it.c || '#444') : '#bbb'}" stroke-width="${it.w || 1}"${it.dash ? ' stroke-dasharray="4 3"' : ''}${it.fill ? ' fill-opacity=".5"' : ''}/>`; }
      else if (it.t === 'disc') {
        const o = [], n = 18; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, u = it.cx + it.r * Math.cos(a), v = (it.pl === 'xy' ? it.cy : it.cz) + it.r * Math.sin(a); o.push(it.pl === 'xz' ? [u, it.at, v] : it.pl === 'yz' ? [it.at, u, v] : [u, v, it.at]); }
        svg += poly(o, it.fill ? (c ? it.fill : mix(it.fill, 0.55)) : col[1], st, sw * 0.7);
      }
    }
    const top = vis.filter(it => ['arrow', 'tag', 'dim', 'text'].includes(it.t) && (cur(it) || it.t === 'text' && it.keep));
    for (const it of top) {
      if (it.t === 'arrow') svg += `<polyline points="${pts([it.a, it.b])}" fill="none" stroke="#1565c0" stroke-width="2.2" marker-end="url(#nar)" stroke-linecap="round"/>`;
      else if (it.t === 'dim') { const a = P(...it.a), b = P(...it.b), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; svg += `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${it.c || '#c62828'}" stroke-width="1.2" stroke-dasharray="${it.solid ? 0 : '4 3'}"/><text x="${f(mx)}" y="${f(my - 4)}" font-size="9.5" font-weight="700" fill="${it.c || '#c62828'}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(it.text)}</text>`; }
      else if (it.t === 'tag') { const a = P(...it.at); svg += `<circle cx="${f(a[0])}" cy="${f(a[1])}" r="8" fill="#fff" stroke="#1565c0" stroke-width="1.5"/><text x="${f(a[0])}" y="${f(a[1] + 3.6)}" font-size="10" font-weight="700" fill="#1565c0" text-anchor="middle">${esc(it.text)}</text>`; }
      else if (it.t === 'text') { const a = P(...it.at); svg += `<text x="${f(a[0])}" y="${f(a[1])}" font-size="${it.size || 9.5}" font-weight="${it.bold ? 700 : 400}" fill="${it.c || '#333'}" text-anchor="${it.a || 'start'}" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(it.text)}</text>`; }
    }
    return svg + '</svg>';
  }

  /* ---- HTML ---- */
  const dimTxt = a => a.map(v => String(f(v)).replace('.', ',')).join(' × ') + ' cm';
  function piecesHtml(n) {
    return `<div class="nparts">${n.pieces.map(p => { const box = { t: 'box', x: 0, y: 0, z: 0, w: p.box[0], d: p.box[1], h: p.box[2], m: p.m || 'wood' }; const sc = scene([box], null, 150, 84, p.nom);
      return `<div class="npart">${sc}<div><span class="nletter">${esc(p.k)}</span> <b>× ${p.qte}</b></div><div class="small">${esc(p.nom)}</div><div class="small muted">${esc(p.dim || dimTxt(p.box))}</div></div>`; }).join('')}</div>`;
  }
  const hardHtml = n => !(n.quincaillerie || []).length ? '' : `<div class="nhard">${n.quincaillerie.map(q => `<div class="nh"><span class="nico">${q.ico || '🔩'}</span><b>× ${q.qte}</b><div class="small">${esc(q.nom)}</div></div>`).join('')}</div>`;
  const toolsHtml = n => `<div class="ntools">${(n.outils || []).map(o => `<span class="ntool">${o}</span>`).join('')}</div>`;
  function stepHtml(n, s, i) {
    const chips = (s.pieces || []).map(x => `<span class="nchip">${esc(x)}</span>`).join('');
    return `<div class="nstep"><div class="nnum">${i + 1}</div><div class="nbody"><h3>${esc(s.titre)}</h3>${scene(n.scene, i, 340, s.h || 210, s.titre)}<p>${esc(s.texte)}</p>${chips ? `<div>${chips}</div>` : ''}${s.pers ? `<p class="nwarn">👥 ${esc(s.pers)}</p>` : ''}${s.attention ? `<p class="nwarn">⚠️ ${esc(s.attention)}</p>` : ''}${s.verif ? `<p class="nok">✔ ${esc(s.verif)}</p>` : ''}</div></div>`;
  }
  function html(id) {
    const n = NOTICES[id]; if (!n) return '';
    return `<div class="notice"><h2>📖 Notice de montage pas à pas</h2>
      <p class="nmeta">⏱ ${esc(n.duree)} · 👥 ${esc(n.personnes)} · 🔧 ${esc(n.niveau)}</p>
      ${n.avant ? `<p class="small">${esc(n.avant)}</p>` : ''}
      <h3>Pièces à préparer</h3><p class="small muted">Dessinées à l’échelle les unes par rapport aux autres. La lettre sert de repère sur les schémas.</p>${piecesHtml(n)}
      ${(n.quincaillerie || []).length ? '<h3>Quincaillerie et fournitures</h3>' + hardHtml(n) : ''}
      <h3>Outils</h3>${toolsHtml(n)}
      <h3>Montage</h3><p class="small muted">En couleur : ce que vous ajoutez à l’étape. En grisé : ce qui est déjà monté.</p>
      ${n.etapes.map((s, i) => stepHtml(n, s, i)).join('')}
      ${n.fin ? `<div class="nstep nfin"><div class="nnum">✔</div><div class="nbody"><h3>Terminé</h3><p>${esc(n.fin)}</p></div></div>` : ''}</div>`;
  }
  return { scene, html, MAT };
})();

/* La notice s'ajoute à la fiche de chaque plan qui en possède une (à l'écran et à l'impression) */
(() => {
  const old = Views.fabBody;
  Views.fabBody = function (f, forPrint) {
    const achat = f.acheter ? `<h2>🛒 Acheter ou fabriquer ?</h2><ul class="${forPrint ? '' : 'tip-list'}">${f.acheter.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    return old.call(this, f, forPrint) + achat + (NOTICES[f.id] ? Notice.html(f.id) : '');
  };
})();
