/* Rotation automatique : génère les cultures d'une année à partir de l'année précédente.
   - les planches ou carrés identiques échangent leur contenu (décalage choisi pour éviter les familles déjà cultivées ici) ;
   - sinon, la culture est remplacée par une autre du groupe suivant dans l'ordre D → A → B → C, hors familles récentes ;
   - aromates, fleurs et vivaces restent en place. Une planche qui a déjà des cultures cette année n'est jamais modifiée. */
const RotAuto = (() => {
  const ORDRE = ['D', 'A', 'B', 'C'], suivant = g => ORDRE[(ORDRE.indexOf(g) + 1) % 4];
  const FIXES = ['fraisier', 'rhubarbe', 'asperge', 'artichaut'];
  const yearOf = p => Layout.yearOf(p);
  const fixe = c => !c || c.cat !== 'legume' || FIXES.includes(c.id);
  const decale = (date, y) => { const s = String(date || ''); const out = `${y}${s.slice(4)}`; return /-02-29$/.test(out) && (y % 4 || (!(y % 100) && y % 400)) ? `${y}-02-28` : out; };
  const copie = (u, extra) => Object.assign({ id: Store.uid(), cropId: u.cropId, mode: u.mode, date: u.date, qte: u.qte || '', note: u.note || '' }, ['dispo', 'espP', 'espR', 'lg', 'nb'].reduce((o, k) => { if (u[k] != null) o[k] = u[k]; return o; }, {}), extra || {});

  function prevoir(g, year) {
    const beds = g.planches || [];
    const prevYear = b => Math.max(0, ...(b.cultures || []).map(yearOf).filter(y => y && y < year));
    const todo = beds.filter(b => prevYear(b) && !(b.cultures || []).some(p => yearOf(p) === year));
    const pool = new Set(); beds.forEach(b => (b.cultures || []).forEach(p => pool.add(p.cropId)));
    const res = { beds: 0, n: 0, subst: 0, restes: [], annee: year };
    if (!todo.length) return res;
    const unites = b => (b.cultures || []).filter(p => yearOf(p) === prevYear(b));
    const rotUnits = new Map(), fixUnits = new Map();
    todo.forEach(b => { const u = unites(b); rotUnits.set(b, u.filter(p => !fixe(Logic.byId(p.cropId)))); fixUnits.set(b, u.filter(p => fixe(Logic.byId(p.cropId)))); });
    const conflit = (cropId, dest) => { const c = Logic.byId(cropId); return !!(c && c.famille && Rotation.famillesRecentes(dest, year)[c.famille]); };
    // contenu affecté à chaque planche
    const affect = new Map(todo.map(b => [b, []]));
    const groupes = {}; todo.forEach(b => { const k = `${b.type || 'planche'}|${b.largeur}|${b.longueur}`; (groupes[k] = groupes[k] || []).push(b); });
    for (const L of Object.values(groupes)) {
      const n = L.length; let best = 0;
      if (n >= 2) {
        let min = Infinity;
        for (let s = 1; s < n; s++) { let k = 0; for (let i = 0; i < n; i++) rotUnits.get(L[i]).forEach(u => { if (conflit(u.cropId, L[(i + s) % n])) k++; }); if (k < min) { min = k; best = s; } }
      }
      for (let i = 0; i < n; i++) { const dest = L[n >= 2 ? (i + best) % n : i]; rotUnits.get(L[i]).forEach(u => affect.get(dest).push(u)); }
    }
    const remplacant = (c, dest, deja) => {
      const rec = Rotation.famillesRecentes(dest, year); let want = suivant(c.rot);
      for (let t = 0; t < 4; t++, want = suivant(want)) {
        const cand = CROPS.filter(x => x.cat === 'legume' && !x.soin && x.rot === want && x.kg > 0 && !FIXES.includes(x.id) && x.famille !== c.famille && !rec[x.famille] && !deja.has(x.id) && !deja.has('f:' + x.famille));
        cand.sort((a, z) => (pool.has(z.id) ? 1 : 0) - (pool.has(a.id) ? 1 : 0));
        if (cand.length) return cand[0];
      }
      return null;
    };
    for (const b of todo) {
      const deja = new Set(), out = [];
      for (const u of affect.get(b)) {
        const c = Logic.byId(u.cropId); let placed = null;
        if (c && !conflit(u.cropId, b) && !deja.has(c.id)) placed = copie(u, { date: decale(u.date, year) });
        else if (c) {
          const r = remplacant(c, b, deja);
          if (r) { const d = Compose.dateForYear(r, year); placed = Object.assign({ id: Store.uid(), cropId: r.id, qte: '', note: '', mode: d.mode, date: d.date }, u.lg != null ? { lg: u.lg } : {}); res.subst++; }
          else { placed = copie(u, { date: decale(u.date, year) }); res.restes.push(`${c.nom.split(' (')[0]} (${b.nom})`); }
        }
        if (placed) { const pc = Logic.byId(placed.cropId); deja.add(placed.cropId); if (pc && pc.famille) deja.add('f:' + pc.famille); out.push(placed); }
      }
      fixUnits.get(b).forEach(u => out.push(copie(u, { date: decale(u.date, year) })));
      if (out.length) { b.cultures = (b.cultures || []).concat(out); res.beds++; res.n += out.length; }
    }
    return res;
  }
  /** Planches ayant des cultures avant l'année mais aucune cette année. */
  const aPrevoir = (g, year) => (g.planches || []).filter(b => (b.cultures || []).some(p => yearOf(p) && yearOf(p) < year) && !(b.cultures || []).some(p => yearOf(p) === year)).length;
  return { prevoir, aPrevoir };
})();

(() => {
  const old = Views.garden;
  Views.garden = function (UI) {
    const h = old.call(this, UI); const st = Store.get(); const g = st.jardins.length && (st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0]);
    if (!g) return h; const yr = Layout.getYear(), nb = RotAuto.aPrevoir(g, yr); if (!nb) return h;
    const a = h.indexOf('<h2>🧱 Planches</h2>'); if (a < 0) return h;
    return h.slice(0, a) + `<div class="card"><strong>🔄 Rotation des cultures ${yr}</strong><p class="small muted">${nb} planche${nb > 1 ? 's' : ''} ou carré${nb > 1 ? 's' : ''} sans culture en ${yr} alors qu’ils étaient cultivés avant. L’application peut répartir les cultures en respectant la rotation : les familles ne reviennent pas au même endroit avant 3 ans. Les planches déjà remplies ne sont pas touchées.</p><div class="btn-row"><button class="btn primary" data-act="rotation-year" data-gid="${esc(g.id)}" data-year="${yr}">🔄 Générer ${yr} d’après la rotation</button></div></div>` + h.slice(a);
  };
})();
