/* Implantation des cultures dans une planche : disposition (rang, quinconce, tipi, palissade, poquet, volée, bordure),
   espacements, nombre de plants calculé selon les dimensions, avertissements et plantes voisines recommandées.
   Distances en cm dans les données, en mètres dans les calculs. Les planches sont orientées avec leur LONGUEUR sur l'axe « along »
   et leur LARGEUR sur l'axe « across ». Chaque culture occupe un tronçon de la longueur (sauf les bordures). */

const DISPOS = {
  rang:      { nom: 'En rangs', emoji: '➖', desc: 'Lignes parallèles à la planche, plants espacés sur le rang. La disposition la plus simple, facile à biner.', p: 'Espacement sur le rang (cm)', r: 'Espacement entre rangs (cm)' },
  quinconce: { nom: 'En quinconce', emoji: '🔀', desc: 'Rangs décalés d’un demi-pas : on gagne environ 15 % de plants au m² et le sol est mieux couvert.', p: 'Espacement sur le rang (cm)', r: 'Espacement entre rangs (cm)' },
  tipi:      { nom: 'En tipi', emoji: '🔺', desc: 'Trois à quatre grandes perches inclinées et liées au sommet, 6 plants grimpants au pied de chaque tipi (haricots à rames, pois, capucines grimpantes).', p: 'Distance entre deux tipis (cm)', r: 'Distance entre rangées de tipis (cm)' },
  palissade: { nom: 'En palissade', emoji: '🪜', desc: 'Un treillis, des ficelles ou un grillage tendus entre deux poteaux : les plantes (tomates, concombres, pois) grimpent à la verticale et laissent passer la lumière.', p: 'Espacement sur la palissade (cm)', r: 'Distance entre palissades (cm)' },
  poquet:    { nom: 'En poquet ou en butte', emoji: '⛰️', desc: 'Une plante (ou un groupe) par petite butte de terre enrichie, bien espacée : courges, courgettes, rhubarbe, menthe en pot enterré.', p: 'Distance le long de la planche (cm)', r: 'Distance en travers (cm)' },
  volee:     { nom: 'À la volée (bande dense)', emoji: '✨', desc: 'Graines semées éparpillées en surface sur toute la zone : radis, mâche, engrais verts. Éclaircir si besoin.', p: 'Écart moyen entre plants (cm)', r: '' },
  centre:    { nom: 'Centré dans la zone', emoji: '🎯', desc: 'Une seule plante, placée au milieu de la zone ou du carré (courgette, courge, rhubarbe…). Les plantes compagnes sont placées autour d’elle. Utile quand la zone est trop petite pour un poquet complet.', p: 'Espace libre autour (cm)', r: '' },
  inter:     { nom: 'Intercalé entre les pieds', emoji: '🔁', desc: 'Les plantes compagnes (basilic, œillet d’Inde, capucine…) sont plantées entre les pieds de la culture voisine, au lieu d’être reléguées au bord : on gagne de la place et la protection est au plus près.', p: 'Espacement souhaité entre compagnes (cm)', r: '' },
  bordure:   { nom: 'En bordure', emoji: '🌼', desc: 'Une ligne de plantes compagnes (œillets d’Inde, capucines, soucis, lavande…) plantée le long du bord de la planche. Elle ne prend pas de place aux cultures.', p: 'Espacement sur la ligne (cm)', r: '' }
};

/* Réglages par défaut : d = disposition, p = cm sur le rang, r = cm entre rangs, n = plants par tipi, f2 = double face de palissade. */
const IMPL = {
  'pomme-de-terre': { d: 'rang', p: 35, r: 65 }, carotte: { d: 'rang', p: 5, r: 25 }, poireau: { d: 'rang', p: 10, r: 30 }, oignon: { d: 'rang', p: 10, r: 25 },
  ail: { d: 'rang', p: 10, r: 25 }, echalote: { d: 'rang', p: 15, r: 25 }, tomate: { d: 'palissade', p: 50, r: 80 }, courgette: { d: 'poquet', p: 100, r: 100 },
  courge: { d: 'poquet', p: 150, r: 150 }, 'patate-douce': { d: 'rang', p: 40, r: 80 }, endive: { d: 'rang', p: 12, r: 30 }, 'haricot-vert': { d: 'rang', p: 5, r: 40 },
  'haricot-sec': { d: 'tipi', p: 80, r: 100, n: 6 }, 'petit-pois': { d: 'palissade', p: 6, r: 60, f2: true }, 'chou-pomme': { d: 'quinconce', p: 50, r: 60 },
  brocoli: { d: 'quinconce', p: 50, r: 60 }, 'chou-fleur': { d: 'quinconce', p: 50, r: 60 }, 'chou-kale': { d: 'quinconce', p: 50, r: 50 },
  salade: { d: 'quinconce', p: 25, r: 30 }, mache: { d: 'volee', p: 10, r: 0 }, epinard: { d: 'rang', p: 10, r: 25 }, blette: { d: 'rang', p: 30, r: 40 },
  radis: { d: 'rang', p: 3, r: 15 }, betterave: { d: 'rang', p: 8, r: 30 }, navet: { d: 'rang', p: 10, r: 25 }, 'celeri-rave': { d: 'quinconce', p: 40, r: 50 },
  panais: { d: 'rang', p: 10, r: 35 }, concombre: { d: 'palissade', p: 40, r: 80 }, poivron: { d: 'rang', p: 40, r: 60 }, aubergine: { d: 'rang', p: 50, r: 70 },
  fenouil: { d: 'rang', p: 25, r: 40 }, topinambour: { d: 'rang', p: 40, r: 80 }, rhubarbe: { d: 'poquet', p: 100, r: 100 }, persil: { d: 'rang', p: 15, r: 25 },
  basilic: { d: 'rang', p: 20, r: 30 }, ciboulette: { d: 'rang', p: 20, r: 25 }, 'aromatiques-vivaces': { d: 'rang', p: 40, r: 40 }, 'mais-doux': { d: 'rang', p: 30, r: 60 },
  aneth: { d: 'rang', p: 20, r: 30 }, coriandre: { d: 'rang', p: 10, r: 25 }, cerfeuil: { d: 'rang', p: 10, r: 20 }, menthe: { d: 'poquet', p: 40, r: 40 },
  origan: { d: 'rang', p: 30, r: 30 }, estragon: { d: 'poquet', p: 50, r: 50 }, sarriette: { d: 'rang', p: 20, r: 30 }, capucine: { d: 'bordure', p: 30, r: 0 },
  'oeillet-inde': { d: 'bordure', p: 25, r: 0 }, bourrache: { d: 'bordure', p: 40, r: 0 }, souci: { d: 'bordure', p: 25, r: 0 }, consoude: { d: 'poquet', p: 100, r: 100 },
  lavande: { d: 'bordure', p: 60, r: 0 }, tournesol: { d: 'rang', p: 40, r: 60 },
  fraisier: { d: 'rang', p: 30, r: 40 }, framboisier: { d: 'rang', p: 50, r: 120 }, groseillier: { d: 'poquet', p: 150, r: 150 }, cassissier: { d: 'poquet', p: 150, r: 150 },
  myrtillier: { d: 'poquet', p: 120, r: 120 }
};
Object.assign(IMPL, typeof FLEURS_IMPL !== 'undefined' ? FLEURS_IMPL : {});

const Layout = (() => {
  /* Année affichée : seules les cultures dont la date de semis ou de plantation tombe cette année-là sont dessinées. */
  let annee = new Date().getFullYear();
  const setYear = y => { annee = Number(y) || new Date().getFullYear(); };
  const getYear = () => annee;
  const yearOf = p => Number(String((p && p.date) || '').slice(0, 4)) || 0;
  const ofYear = (bed, y) => (bed.cultures || []).filter(p => !p.date || yearOf(p) === (Number(y) || annee));
  const byId = id => Logic.byId(id);
  const isFruit = c => c && typeof FRUITS !== 'undefined' && FRUITS.includes(c);
  const isSide = d => d === 'bordure' || d === 'inter';
  const num = (v, d) => { const n = Number(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : d; };

  /* Réglages d'une culture : valeurs choisies par l'utilisateur, sinon valeurs par défaut de la plante. */
  function spec(p) {
    const c = byId(p.cropId) || {}; const base = IMPL[c.id] || (isFruit(c) ? { d: 'poquet', p: 400, r: 400 } : { d: 'rang', p: 30, r: 40 });
    const d = DISPOS[p.dispo] ? p.dispo : base.d;
    let pp = num(p.espP, 0), rr = num(p.espR, 0);
    if (!pp) pp = base.p;
    if (!rr) rr = base.r || (d === 'rang' || d === 'quinconce' || d === 'poquet' || d === 'palissade' || d === 'tipi' ? Math.max(30, pp) : 0);
    return { d, p: Math.round(pp), r: Math.round(rr), n: base.n || 6, f2: !!base.f2, defaut: base };
  }

  /* Positions des plants d'un tronçon [a0, a0+len] × [0, W]. */
  function place(sp, a0, len, W, seed) {
    const P = sp.p / 100, R = sp.r / 100, pos = []; let rows = 1, perRow = 1, extra = {};
    const mid = a0 + len / 2, cen = W / 2;
    const edge = sp.d === 'tipi' ? 0.25 : 0.1;
    if (sp.d === 'rang' || sp.d === 'quinconce' || sp.d === 'poquet') {
      rows = Math.max(1, Math.floor((W - 2 * edge + 1e-6) / (R || 1)) + 1);
      perRow = Math.max(1, Math.floor((len - 0.2 + 1e-6) / P) + 1);
      for (let j = 0; j < rows; j++) {
        const across = cen + (j - (rows - 1) / 2) * R;
        const shift = sp.d === 'quinconce' && j % 2 ? P / 2 : 0;
        const n = (shift && (perRow - 1) * P + shift > len - 0.2 + 1e-6) ? perRow - 1 : perRow;
        for (let i = 0; i < Math.max(1, n); i++) pos.push({ along: mid + (i - (perRow - 1) / 2) * P + shift, across, row: j });
      }
      if (sp.d === 'quinconce') extra.rangs = rows;
    } else if (sp.d === 'tipi') {
      rows = Math.max(1, Math.floor((W - 2 * edge + 1e-6) / (R || 1)) + 1);
      perRow = Math.max(1, Math.floor((len - 0.5 + 1e-6) / P) + 1);
      const tipis = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < perRow; i++) tipis.push({ along: mid + (i - (perRow - 1) / 2) * P, across: cen + (j - (rows - 1) / 2) * R });
      const ray = 0.2;
      for (const t of tipis) for (let k = 0; k < sp.n; k++) { const a = (k / sp.n) * Math.PI * 2 - Math.PI / 2; pos.push({ along: t.along + Math.cos(a) * ray, across: t.across + Math.sin(a) * ray, tipi: t }); }
      extra.tipis = tipis; extra.ray = ray;
    } else if (sp.d === 'palissade') {
      rows = Math.max(1, Math.floor((W - 2 * edge + 1e-6) / (R || 1)) + 1);
      perRow = Math.max(1, Math.floor((len - 0.2 + 1e-6) / P) + 1);
      const lines = [];
      for (let j = 0; j < rows; j++) {
        const across = cen + (j - (rows - 1) / 2) * R; lines.push({ across, a1: a0 + 0.05, a2: a0 + len - 0.05 });
        for (let i = 0; i < perRow; i++) {
          const along = mid + (i - (perRow - 1) / 2) * P;
          if (sp.f2) { pos.push({ along, across: across - 0.1, row: j }, { along, across: across + 0.1, row: j }); } else pos.push({ along, across: across + 0.08, row: j });
        }
      }
      extra.lines = lines;
    } else if (sp.d === 'volee') {
      const n = Math.round(len * W / (P * P)); const draw = Math.min(n, 160);
      let s = seed || 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      for (let i = 0; i < draw; i++) pos.push({ along: a0 + 0.05 + rnd() * (len - 0.1), across: 0.05 + rnd() * (W - 0.1) });
      return { pos, count: Math.max(1, n), rows: 0, perRow: 0, extra: { dessines: draw } };
    } else if (sp.d === 'centre') {
      pos.push({ along: mid, across: cen, row: 0 });
    } else if (sp.d === 'bordure') {
      perRow = Math.max(1, Math.floor((len - 0.2 + 1e-6) / P) + 1); rows = 1;
      for (let i = 0; i < perRow; i++) pos.push({ along: a0 + len / 2 + (i - (perRow - 1) / 2) * P, across: 0.07 });
    }
    return { pos, count: pos.length, rows, perRow, extra };
  }

  /* Longueur de zone nécessaire pour obtenir (au moins) nb plants avec cette disposition. */
  function lenForCount(sp, nb, W) {
    if (sp.d === 'volee') { const P = sp.p / 100; return Math.max(0.2, Math.round(nb * P * P / W * 100) / 100); }
    let lo = 0.2, hi = 80;
    if (place(sp, 0, lo, W, 1).count >= nb) return lo;
    for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (place(sp, 0, mid, W, 1).count >= nb) hi = mid; else lo = mid; }
    return Math.ceil(hi * 20) / 20;
  }
  /* Longueur minimale de planche pour toutes les cultures de l'année (zones saisies ou calculées pour un nombre de plants). */
  function needed(bed, year) {
    const W = num(bed.largeur, 1.2);
    const main = ofYear(bed, year).map(p => ({ p, c: byId(p.cropId), sp: spec(p) })).filter(x => x.c && !isSide(x.sp.d));
    let sum = 0, free = 0;
    for (const x of main) { const nb = num(x.p.nb, 0), lg = num(x.p.lg, 0); if (nb) sum += lenForCount(x.sp, nb, W); else if (lg) sum += lg; else free++; }
    return Math.round((sum + free * 0.6) * 10) / 10;
  }

  /* Calcul de l'implantation complète d'une planche. */
  function compute(bed, year) {
    const W = num(bed.largeur, 1.2), L = num(bed.longueur, 5);
    const all = ofYear(bed, year).map(p => ({ p, c: byId(p.cropId), sp: spec(p) })).filter(x => x.c);
    all.forEach(x => { x.nb = !isSide(x.sp.d) ? Math.round(num(x.p.nb, 0)) : 0; x.nbLg = x.nb ? lenForCount(x.sp, x.nb, W) : 0; });
    /* Aromates qui se plaisent entre les pieds d'un voisin ami : intercalés par défaut (sauf choix contraire) */
    const INTER_AUTO = ['basilic', 'ciboulette', 'persil', 'coriandre', 'aneth', 'cerfeuil', 'sarriette', 'origan'];
    for (const x of all) {
      if (INTER_AUTO.includes(x.c.id) && x.sp.d === 'rang' && !x.p.dispo && !x.p.lg && !x.p.nb && all.some(h => h !== x && !INTER_AUTO.includes(h.c.id) && !isSide(h.sp.d) && Rel.relation(x.c.id, h.c.id) === '+')) x.sp = { ...x.sp, d: 'inter', p: Math.max(x.sp.p, 25) };
    }
    const main = all.filter(x => !isSide(x.sp.d)), borders = all.filter(x => isSide(x.sp.d));
    const warn = [];
    // longueurs : celles saisies, le reste partagé à parts égales
    const lgOf = x => x.nbLg || num(x.p.lg, 0);
    const fixed = main.filter(x => lgOf(x)), free = main.filter(x => !lgOf(x));
    let sumFixed = fixed.reduce((s, x) => s + lgOf(x), 0), scale = 1;
    if (sumFixed > L + 0.001) { scale = L / sumFixed; warn.push(`Les zones saisies (${Math.round(sumFixed * 10) / 10} m) dépassent la longueur de la planche (${L} m) : elles sont réduites proportionnellement.`); sumFixed = L; }
    const rest = Math.max(0, L - sumFixed), share = free.length ? rest / free.length : 0;
    let a = 0; const segs = [];
    for (const x of main) {
      const len = (lgOf(x) ? lgOf(x) * scale : share);
      if (len < 0.15) { warn.push(`${x.c.nom} : zone trop courte (${Math.round(len * 100)} cm).`); }
      if (x.sp.d === 'poquet' && !x.p.dispo && len * W < 1.5 * (x.sp.p / 100) * ((x.sp.r || x.sp.p) / 100)) { x.sp = { ...x.sp, d: 'centre', auto: true }; }
      const r = place(x.sp, a, Math.max(0.15, len), W, 11 + segs.length * 7);
      if (x.nb && scale === 1) { if (x.sp.d === 'volee') r.count = x.nb; else if (x.sp.d !== 'tipi' && r.pos.length > x.nb) { r.pos = r.pos.slice(0, x.nb); r.count = x.nb; } }
      segs.push({ p: x.p, c: x.c, sp: x.sp, a0: a, len, ...r, aire: Math.round(len * W * 100) / 100 }); a += len;
    }
    const bords = [];
    const ring = (cx, cy, rad, n, a0, L) => Array.from({ length: n }, (_, k) => { const t = a0 + k / n * Math.PI * 2; return { along: Math.min(L - 0.05, Math.max(0.05, cx + Math.cos(t) * rad)), across: Math.min(W - 0.06, Math.max(0.06, cy + Math.sin(t) * rad)), row: 0 }; });
    let nb0 = 0;
    borders.forEach((x, i) => {
      const host = segs.find(sg => sg.pos.length && sg.sp.d !== 'volee' && Rel.relation(x.c.id, sg.c.id) === '+');
      const wantInter = x.sp.d === 'inter' || (x.sp.d === 'bordure' && !x.p.dispo);
      if (wantInter && host) {
        const P = x.sp.p / 100, pos = [], hd = host.sp.d;
        const sp2 = { ...x.sp, d: 'inter' };
        if (hd === 'centre' || host.pos.length < 2 || hd === 'tipi') {
          const centers = hd === 'tipi' ? host.extra.tipis : host.pos;
          const rad = hd === 'tipi' ? 0.5 + nb0 * 0.15 : Math.max(0.25, Math.min(W / 2 - 0.08, 0.3 + nb0 * 0.17));
          centers.forEach((q, j) => { const n = Math.min(6, Math.max(3, Math.floor(2 * Math.PI * rad / Math.max(P, 0.15)))); pos.push(...ring(q.along, q.across, rad, n, nb0 * Math.PI / n + j * 0.4, L)); });
        } else {
          const rows = {}; host.pos.forEach(q => { (rows[q.row] = rows[q.row] || []).push(q); });
          const step = Math.max(1, Math.round(P / Math.max(0.1, host.sp.p / 100)));
          Object.values(rows).forEach(rw => { rw.sort((u, v) => u.along - v.along); for (let k = 0; k + 1 < rw.length; k += step) { const u = rw[k], v = rw[k + 1]; if (v.along - u.along > 0.14) pos.push({ along: (u.along + v.along) / 2, across: (u.across + v.across) / 2 + (hd === 'palissade' ? 0.12 : 0) + (nb0 % 2 ? 0.2 : 0), row: u.row }); } });
        }
        const want = Math.round(num(x.p.nb, 0));
        if (want && pos.length) {
          if (want < pos.length) { const keep = []; for (let k = 0; k < want; k++) keep.push(pos[Math.min(pos.length - 1, Math.round((k + 0.5) * pos.length / want - 0.5))]); pos.length = 0; pos.push(...keep); }
          else if (want > pos.length) warn.push(`${x.c.nom} : seulement ${pos.length} emplacements intercalés possibles entre les pieds voisins (${want} demandés). Passez la disposition en « bordure » pour en mettre davantage.`);
        }
        if (pos.length) { nb0++; bords.push({ p: x.p, c: x.c, sp: sp2, a0: 0, len: L, pos, count: pos.length, rows: 1, perRow: pos.length, extra: {}, aire: 0, inter: true, hote: host.c }); return; }
      }
      const r = place({ ...x.sp, d: 'bordure' }, 0, L, W, 3);
      const wantB = Math.round(num(x.p.nb, 0));
      if (wantB) { r.pos = Array.from({ length: wantB }, (_, k) => ({ along: L / 2 + (k - (wantB - 1) / 2) * Math.min(L / wantB, Math.max(0.05, (L - 0.2) / Math.max(1, wantB - 1))), across: 0.07 })); r.pos.forEach(q => { q.along = Math.min(L - 0.05, Math.max(0.05, q.along)); }); r.count = wantB; r.perRow = wantB; if (L / wantB < 0.08) warn.push(`${x.c.nom} : ${wantB} plants sur ${L} m, c’est très serré (moins de 8 cm entre plants).`); }
      const flip = i % 2 === 1; if (flip) r.pos.forEach(q => { q.across = W - q.across; });
      bords.push({ p: x.p, c: x.c, sp: { ...x.sp, d: 'bordure' }, a0: 0, len: L, ...r, aire: 0, bord: flip ? 'bas' : 'haut' });
    });
    // avertissements de dimensions
    for (const s of segs) {
      const R = s.sp.r / 100;
      if ((s.sp.d === 'rang' || s.sp.d === 'quinconce' || s.sp.d === 'palissade') && R > W + 0.001) warn.push(`${s.c.nom} : l’écart entre rangs (${s.sp.r} cm) est plus grand que la planche (${Math.round(W * 100)} cm de large) : un seul rang tiendra.`);
      if (s.sp.d === 'poquet' && s.sp.p / 100 > s.len + 0.2) warn.push(`${s.c.nom} : la zone est trop courte pour un poquet (${s.sp.p} cm requis). Allongez la zone.`);
    }
    const conflits = Logic.conflitsBed({ cultures: ofYear(bed, year) });
    Rotation.conflits(bed, Number(year) || annee).forEach(w => warn.push(w));
    conflits.forEach(([x, y]) => warn.push(`Mauvais voisinage : ${x.nom} et ${y.nom}. Séparez-les dans deux planches ou éloignez-les.`));
    if (W > 1.45) warn.push(`Largeur ${String(Math.round(W * 100) / 100).replace('.', ',')} m : on ne peut pas atteindre le milieu sans marcher sur la planche. Visez 1,2 m (60 cm de chaque côté) ou ajoutez une allée au milieu.`);
    const total = segs.concat(bords).reduce((s, x) => s + x.count, 0);
    return { W, L, segs, bords, warn, total, libre: Math.max(0, Math.round((L - a) * 100) / 100) };
  }

  /* Plantes à ajouter pour favoriser la planche : amies d'au moins une culture présente, ennemies d'aucune. */
  function voisins(bed, max) {
    const ids = [...new Set(ofYear(bed).map(p => p.cropId))].filter(id => byId(id));
    if (!ids.length) return [];
    const out = [];
    for (const c of CROPS) {
      if (ids.includes(c.id)) continue;
      let bons = [], mal = false, pts = 0;
      for (const id of ids) { const r = Rel.relation(c.id, id); if (r === '-') { mal = true; break; } if (r === '+') { bons.push(id); pts += Rel.explicit(c.id, id) ? 2 : 0.4; } }
      if (mal || !bons.length || c.deco) continue;
      const bonus = c.cat === 'compagne' ? 1.5 : (c.cat === 'aromatique' ? 1 : 0);
      out.push({ c, bons: bons.map(byId), score: pts + bonus, place: c.cat === 'compagne' ? 'en bordure' : (c.cat === 'aromatique' ? 'intercalé ou en bordure' : 'dans une zone voisine de la planche'),
        dispo: c.cat === 'compagne' ? 'bordure' : (IMPL[c.id] || {}).d || 'rang', why: Rel.why(c.id, bons[0], '+') });
    }
    out.sort((a, b) => b.score - a.score || a.c.nom.localeCompare(b.c.nom));
    return out.slice(0, max || 6);
  }

  const dispoLabel = d => (DISPOS[d] || DISPOS.rang).nom;
  return { lenForCount, needed, spec, compute, voisins, place, dispoLabel, setYear, getYear, yearOf, ofYear };
})();

/* Rotation des cultures par année : une même famille ne revient pas avant 3 ans au même endroit, et les groupes
   tournent chaque année dans l'ordre légumineuses (D) → feuilles (A) → fruits (B) → racines (C) → légumineuses. */
const Rotation = (() => {
  const ORDRE = ['D', 'A', 'B', 'C'];
  const NOMS = () => GROUPES_NOMS;
  const suivant = g => ORDRE[(ORDRE.indexOf(g) + 1) % 4];
  const yearOf = p => Number(String((p && p.date) || '').slice(0, 4)) || 0;
  const cropsOfYear = (bed, y) => (bed.cultures || []).filter(p => yearOf(p) === y).map(p => Logic.byId(p.cropId)).filter(c => c && c.rot);

  /* Années présentes dans la planche, avec les cultures de chaque année. */
  function historique(bed) {
    const m = {};
    for (const p of bed.cultures || []) { const y = yearOf(p), c = Logic.byId(p.cropId); if (y && c) (m[y] = m[y] || []).push(c); }
    return Object.keys(m).map(Number).sort((a, b) => a - b).map(y => ({ annee: y, cultures: m[y], groupes: [...new Set(m[y].filter(c => c.rot).map(c => c.rot))] }));
  }

  /* Familles déjà cultivées ici dans les 3 années précédentes (hors engrais verts). */
  function famillesRecentes(bed, year) {
    const out = {};
    for (let y = year - 3; y < year; y++) for (const c of cropsOfYear(bed, y)) { if (c.famille) (out[c.famille] = out[c.famille] || []).push({ annee: y, c }); }
    return out;
  }

  /* Avertissements : une culture de l'année dont la famille a déjà occupé cette planche récemment. */
  function conflits(bed, year) {
    const rec = famillesRecentes(bed, year), msgs = [], vu = new Set();
    for (const c of cropsOfYear(bed, year)) {
      if (c.cat !== 'legume' || ['fraisier', 'rhubarbe', 'asperge', 'artichaut'].includes(c.id)) continue; /* aromates, fleurs et vivaces restent en place */
      const h = rec[c.famille]; if (!h || vu.has(c.famille)) continue; vu.add(c.famille);
      const last = Math.max(...h.map(x => x.annee));
      msgs.push(`Rotation : la famille des ${c.famille} (${[...new Set(h.map(x => x.c.nom.split(' (')[0]))].join(', ')}) a déjà été cultivée dans cette planche en ${last}. Attendre ${last + 4} pour y remettre ${c.nom.split(' (')[0]}, ou choisir une autre planche.`);
    }
    return msgs;
  }

  /* Groupe prévu pour l'année : zone du jardin type (tourne chaque année) ou suite logique de l'année précédente. */
  function groupePrevu(bed, year) {
    if (bed.zone && ORDRE.includes(bed.zone)) {
      const base = Number(bed.zoneAn) || year, shift = ((year - base) % 4 + 4) % 4;
      return { groupe: ORDRE[(ORDRE.indexOf(bed.zone) + shift) % 4], source: 'zone' };
    }
    const h = historique(bed).filter(x => x.annee < year);
    if (!h.length) return null;
    const last = h[h.length - 1]; if (!last.groupes.length) return null;
    // groupe dominant de l'année précédente
    const cnt = {}; last.cultures.forEach(c => { cnt[c.rot] = (cnt[c.rot] || 0) + 1; });
    const dom = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    let g = suivant(dom), steps = Math.max(1, year - last.annee) - 1;
    while (steps-- > 0) g = suivant(g);
    return { groupe: g, source: 'historique', apres: dom, annee: last.annee };
  }

  /* Cultures conseillées pour le groupe : légumes du groupe, hors familles récentes. */
  function propositions(bed, year, groupe) {
    const rec = famillesRecentes(bed, year);
    const pris = new Set(cropsOfYear(bed, year).map(c => c.id));
    return CROPS.filter(c => c.cat === 'legume' && c.rot === groupe && !rec[c.famille] && !pris.has(c.id));
  }

  /* Résumé pour une planche et une année. */
  function bilan(bed, year) {
    const p = groupePrevu(bed, year); if (!p) return null;
    const cult = cropsOfYear(bed, year), hors = cult.filter(c => c.rot !== p.groupe);
    return Object.assign({ nom: NOMS()[p.groupe], propositions: propositions(bed, year, p.groupe), hors }, p);
  }
  return { ORDRE, suivant, historique, conflits, groupePrevu, propositions, bilan, famillesRecentes, yearOf };
})();
