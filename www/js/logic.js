/* Logique métier : accès aux fiches, calendrier, tâches du jardin virtuel, besoins du foyer. */
const Logic = (() => {
  const ALL = () => CROPS.concat(FRUITS);
  const byId = id => ALL().find(c => c.id === id);
  const pestById = id => PESTS.find(p => p.id === id);

  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12, 0, 0); };
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12, 0, 0); return x; };
  const daysBetween = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  const fmtLong = d => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fmtShort = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

  /* Ce qu’il y a à faire un mois donné, calculé depuis les fiches */
  function actionsDuMois(m) {
    const out = { semisAbri: [], semisTerre: [], plantation: [], recolte: [], tailleFruit: [], plantationFruit: [], recolteFruit: [], greffe: [] };
    for (const c of CROPS) {
      if (c.sa.includes(m)) out.semisAbri.push(c);
      if (c.st.includes(m)) out.semisTerre.push(c);
      if (c.pl.includes(m)) out.plantation.push(c);
      if (c.re.includes(m)) out.recolte.push(c);
    }
    for (const f of FRUITS) {
      if (f.ta.includes(m)) out.tailleFruit.push(f);
      if (f.pl.includes(m)) out.plantationFruit.push(f);
      if (f.re.includes(m)) out.recolteFruit.push(f);
      if (f.gr && f.gr.includes(m)) out.greffe.push(f);
    }
    return out;
  }

  /* Besoins pour un foyer de n personnes (base de calcul : 5) */
  function besoinCulture(c, n) {
    const k = n / 5;
    const kg = Math.round(c.kg * k * 10) / 10;
    const surface = Math.round((c.kg * k / c.rend) * 10) / 10;
    return { kg, surface };
  }
  function besoinFruit(f, n) {
    const k = n / 5;
    const nb = Math.max(1, Math.round(f.nb * k));
    const prod = Math.max(f.prod ? 1 : 0, Math.round(f.prod * k));
    const kg = Math.round(prod * f.kgPied);
    return { nb, kg };
  }
  function totaux(n) {
    let surfaceLegumes = 0, kgLegumes = 0;
    for (const c of CROPS) { const b = besoinCulture(c, n); surfaceLegumes += b.surface; kgLegumes += b.kg; }
    let nbArbres = 0, kgFruits = 0;
    for (const f of FRUITS) { const b = besoinFruit(f, n); nbArbres += b.nb; kgFruits += b.kg; }
    return { surfaceLegumes: Math.round(surfaceLegumes), kgLegumes: Math.round(kgLegumes), nbArbres, kgFruits };
  }
  function parGroupe(n) {
    const g = { A: { crops: [], surface: 0 }, B: { crops: [], surface: 0 }, C: { crops: [], surface: 0 }, D: { crops: [], surface: 0 } };
    for (const c of CROPS) {
      const b = besoinCulture(c, n);
      g[c.rot].crops.push(c);
      g[c.rot].surface += b.surface;
    }
    for (const k of Object.keys(g)) g[k].surface = Math.round(g[k].surface);
    return g;
  }

  /* Durée avant première récolte pour une culture plantée à telle date */
  function joursRecolte(c, mode) {
    return mode === 'plantation' ? (c.jP || c.jS || 0) : (c.jS || c.jP || 0);
  }

  /* Tâches générées pour une culture du jardin (planting) entre 2 dates */
  function tachesPlanting(p, settings, from, to) {
    const c = byId(p.cropId);
    if (!c) return [];
    const start = parseYmd(p.date);
    const out = [];
    const push = (date, kind, key, title, detail) => {
      if (date >= from && date <= to) out.push({ date, kind, key: `${p.id}|${key}`, title, detail, plantingId: p.id, cropId: c.id });
    };
    // arbres fruitiers et petits fruits : rappels les 1er et 15 de chaque mois concernés
    if (FRUITS.includes(c)) {
      for (let d = new Date(from.getFullYear(), from.getMonth(), 1, 12); d <= to; d = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12)) {
        const mo = d.getMonth() + 1;
        for (const day of [1, 15]) {
          const dt = new Date(d.getFullYear(), d.getMonth(), day, 12);
          const tag = `${d.getFullYear()}-${mo}-${day}`;
          if (dt < start) continue;
          if (c.ta.includes(mo)) push(dt, 'verger', `ta${tag}`, `${c.emoji} Taille : ${c.nom}`, c.taille);
          if (c.re.includes(mo) && day === 15) push(dt, 'verger', `re${tag}`, `${c.emoji} Récolte : ${c.nom}`, 'Période de récolte : cueillir à maturité et ramasser les fruits tombés.');
        }
      }
      return out;
    }
    // actions de suivi
    (c.suivi || []).forEach((s, i) => {
      push(addDays(start, s.j), 'suivi', `s${i}`, `${c.emoji} ${c.nom}`, s.a);
    });
    // récolte
    const j = joursRecolte(c, p.mode);
    if (j > 0) {
      const first = addDays(start, j);
      const win = c.fen || 30;
      const step = win > 21 ? 7 : 4;
      for (let k = 0; k * step <= win; k++) {
        const d = addDays(first, k * step);
        push(d, 'recolte', `r${k}`, `${c.emoji} Récolte : ${c.nom}`, k === 0 ? 'Premières récoltes possibles : vérifier la maturité.' : 'Récolter à maturité, régulièrement.');
      }
    }
    // arrosage (avril à septembre)
    if (settings.alerteArrosage && c.eau && c.eau <= 7) {
      const end = j > 0 ? addDays(start, j + Math.min(c.fen || 30, 60)) : addDays(start, 120);
      for (let d = addDays(start, c.eau); d <= end && d <= to; d = addDays(d, c.eau)) {
        const mo = d.getMonth() + 1;
        if (mo >= 4 && mo <= 9) push(d, 'arrosage', `w${ymd(d)}`, `💧 Arrosage : ${c.nom}`, 'Vérifier l’humidité : arroser au pied, le matin, si le sol est sec et qu’il n’a pas plu.');
      }
    }
    return out;
  }

  /* Toutes les tâches du jardin virtuel entre 2 dates (inclus), non faites si pas demandé */
  function tachesJardin(state, from, to, includeDone) {
    const res = [];
    for (const g of state.jardins) {
      for (const b of g.planches || []) {
        for (const p of b.cultures || []) {
          for (const t of tachesPlanting(p, state.settings, from, to)) {
            t.jardin = g.nom; t.planche = b.nom;
            t.fait = !!state.faits[t.key];
            if (includeDone || !t.fait) res.push(t);
          }
        }
      }
    }
    res.sort((a, b) => a.date - b.date);
    return res;
  }

  /* Meilleurs jours lunaires d’un mois pour une action */
  function meilleursJours(annee, mois, action, cropType) {
    const nb = new Date(annee, mois, 0).getDate();
    const jours = [];
    for (let d = 1; d <= nb; d++) {
      const inf = Moon.info(new Date(annee, mois - 1, d));
      const sc = Moon.score(inf, action, cropType);
      jours.push({ jour: d, info: inf, score: sc.s, raisons: sc.raisons });
    }
    return jours;
  }

  /* Voisinage d'une culture avec celles déjà présentes dans une planche */
  function compatBed(bed, cropId) {
    const ids = [...new Set((bed.cultures || []).map(p => p.cropId))].filter(id => id !== cropId);
    const bons = [], mauvais = [];
    for (const id of ids) {
      const r = Rel.relation(cropId, id), c = byId(id); if (!c) continue;
      if (r === '+') bons.push(c); else if (r === '-') mauvais.push(c);
    }
    return { bons, mauvais };
  }
  /* Paires défavorables déjà présentes dans une planche */
  function conflitsBed(bed) {
    const ids = [...new Set((bed.cultures || []).map(p => p.cropId))], out = [];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (Rel.relation(ids[i], ids[j]) === '-') out.push([byId(ids[i]), byId(ids[j])]);
    return out.filter(p => p[0] && p[1]);
  }

  function filtreMois(list, m) { return list.filter(c => c.sa.includes(m) || c.st.includes(m) || c.pl.includes(m) || c.re.includes(m)); }

  return { ALL, byId, pestById, pad, ymd, parseYmd, addDays, daysBetween, fmtLong, fmtShort, actionsDuMois, besoinCulture, besoinFruit, totaux, parGroupe,
    joursRecolte, tachesPlanting, tachesJardin, meilleursJours, filtreMois, compatBed, conflitsBed };
})();
