/* Fin de culture : à la fin de la dernière culture de légumes d'une planche, on prévoit d'enrichir le sol :
   engrais vert si la saison de semis le permet, sinon compost (ou fumier décomposé) + paillage.
   Les tâches apparaissent dans le planning et les alertes du jour ; la planche peut les enregistrer d'un clic. */
const FinCulture = (() => {
  const FIXES = ['fraisier', 'rhubarbe', 'asperge', 'artichaut'];
  const yearOf = p => Layout.yearOf(p);
  const legume = c => c && c.cat === 'legume' && !FIXES.includes(c.id);
  const GOURMANDES = ['Solanacées', 'Cucurbitacées', 'Brassicacées', 'Poacées'];

  /** Date de fin de récolte d'une culture. */
  function fin(p) {
    const c = Logic.byId(p.cropId), start = Logic.parseYmd(p.date); if (!c || !start) return null;
    const j = Logic.joursRecolte(c, p.mode);
    return Logic.addDays(start, j > 0 ? j + Math.min(c.fen || 30, 60) : 120);
  }
  /** Plan d'enrichissement du sol pour la planche après sa dernière culture de légumes de l'année. */
  function plan(b, year) {
    const cult = (b.cultures || []).filter(p => yearOf(p) === year && legume(Logic.byId(p.cropId)));
    if (!cult.length) return null;
    let last = null, end = null; cult.forEach(p => { const e = fin(p); if (e && (!end || e > end)) { end = e; last = p; } });
    if (!end) return null;
    const dejaEV = (b.engrais || []).some(x => Number(String(x.date).slice(0, 4)) === year && Logic.parseYmd(x.date) >= Logic.addDays(end, -45));
    const dejaPail = (b.paillage || []).some(x => Number(String(x.date).slice(0, 4)) === year && Logic.parseYmd(x.date) >= Logic.addDays(end, -45));
    const apres = Layout.ofYear(b, year + 1).filter(p => legume(Logic.byId(p.cropId)));
    if (end.getFullYear() > year + 0 && end.getFullYear() > year) { /* récolte qui déborde sur l'année suivante : traitée à l'année suivante */ }
    const sow = Logic.addDays(end, 7), m = sow.getMonth() + 1;
    let datee = null, choix = null;
    const classes = EV.rank(b, year + 1, { prev: year, next: year + 1, all: true });
    for (const r of classes) {
      let d = null;
      if (r.e.sem.includes(m)) d = sow; else if (r.e.sem.includes(m % 12 + 1)) d = new Date(sow.getFullYear() + (m === 12 ? 1 : 0), m % 12, 1, 12);
      if (d && !r.bad) { choix = { type: 'engrais', e: r.e, date: Logic.ymd(d), why: r.why }; break; }
    }
    if (!choix) {
      const next = EV.famillesAn(b, year + 1), gourmand = next.some(f => GOURMANDES.includes(f)) || EV.famillesAn(b, year).some(f => GOURMANDES.includes(f));
      choix = { type: 'alt', date: Logic.ymd(sow), titre: gourmand ? 'Compost ou fumier décomposé + paillage' : 'Compost mûr + paillage', detail: gourmand ? 'Cette planche porte des légumes gourmands : apportez 4 à 5 kg/m² de compost mûr ou de fumier bien décomposé, griffez en surface sans retourner, puis couvrez d’un paillage épais (paille, feuilles mortes, BRF) pour nourrir le sol et le protéger de l’hiver.' : 'Apportez 2 à 3 kg/m² de compost mûr, griffez en surface sans retourner, puis couvrez d’un paillage épais (paille, feuilles mortes, BRF). En été, un carton occultant ou une bâche étouffe les herbes en attendant la saison.' };
    }
    return { end, last, choix, deja: dejaEV || dejaPail, apres: apres.length };
  }

  /** Tâches du plan (fin de culture, semis de l'engrais vert ou apport, fauche). */
  function taches(g, b, year, state) {
    const pl = plan(b, year); if (!pl || pl.deja) return [];
    const faits = (state && state.faits) || {}, out = [], c = Logic.byId(pl.last.cropId), key = k => `fin|${b.id}|${year}|${k}`;
    const add = (date, k, title, detail) => out.push({ date, kind: 'engrais', key: key(k), title, detail: `${b.nom} · ${detail}`, fait: !!faits[key(k)], jardin: g.nom, planche: b.nom });
    add(pl.end, 'fin', `🧹 Fin de culture : ${b.nom}`, `Dernière récolte de ${c.emoji} ${c.nom.split(' (')[0]}. Retirer les plants et les racines des cultures sensibles aux maladies, garder les débris sains au compost.`);
    if (pl.choix.type === 'engrais') {
      const e = pl.choix.e, d = Logic.parseYmd(pl.choix.date);
      add(d, 'sem', `🌱 Semer un engrais vert : ${e.emoji} ${e.nom}`, `${e.dose || ''}, ${e.prof || ''}. Il enrichit le sol après la culture.${pl.choix.why.length ? ' ' + pl.choix.why[0] + '.' : ''}`);
      add(EV.fin(e, pl.choix.date), 'fauche', `✂️ Faucher l’engrais vert : ${e.emoji} ${e.nom}`, e.fauche || 'Faucher avant la floraison et laisser sécher sur place.');
    } else {
      add(Logic.parseYmd(pl.choix.date), 'alt', `🍂 Enrichir le sol : ${pl.choix.titre}`, `La saison des engrais verts est passée. ${pl.choix.detail}`);
    }
    return out;
  }
  return { plan, taches, fin };
})();

/* Alertes du jour et notifications */
(() => {
  const old = Logic.tachesJardin;
  Logic.tachesJardin = function (state, from, to, includeDone) {
    const res = old.call(this, state, from, to, includeDone), seen = new Set(res.map(t => t.key));
    for (const g of state.jardins || []) for (const b of g.planches || []) {
      for (let y = from.getFullYear() - 1; y <= to.getFullYear(); y++) {
        for (const t of FinCulture.taches(g, b, y, state)) {
          if (t.date < from || t.date > to || seen.has(t.key) || (t.fait && !includeDone)) continue;
          seen.add(t.key); res.push(t);
        }
      }
    }
    return res.sort((a, z) => a.date - z.date);
  };
  /* Planning */
  const oldItems = Planning.items;
  Planning.items = function (g, state) {
    const out = oldItems.call(this, g, state), st = state || Store.get();
    const d0 = g.debut ? new Date(g.debut.year, g.debut.month - 1, 1, 12) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    const to = new Date(d0.getFullYear() + 1, d0.getMonth(), 0, 12);
    for (const b of g.planches || []) for (let y = d0.getFullYear() - 1; y <= to.getFullYear(); y++) {
      for (const t of FinCulture.taches(g, b, y, st)) if (t.date >= d0 && t.date <= to) out.push(t);
    }
    return out.sort((a, z) => a.date - z.date);
  };
  /* Bloc dans la carte de la planche */
  const oldBlock = Views.engraisBlock;
  Views.engraisBlock = function (g, b) {
    const h = oldBlock.call(this, g, b), yr = Layout.getYear(), pl = FinCulture.plan(b, yr);
    if (!pl || pl.deja || !(b.cultures || []).length) return h;
    const c = pl.choix, fr = d => esc(Logic.fmtShort(d)), gid = esc(g.id), bid = esc(b.id);
    const corps = c.type === 'engrais'
      ? `<p class="small">Après la dernière récolte (vers le <b>${fr(pl.end)}</b>) : semer <b>${esc(c.e.emoji)} ${esc(c.e.nom)}</b> vers le <b>${fr(Logic.parseYmd(c.date))}</b> pour enrichir le sol${c.why.length ? ' (' + esc(c.why[0]) + ')' : ''}.</p><div class="btn-row"><button class="btn small" data-act="fin-ev-add" data-gid="${gid}" data-bid="${bid}" data-year="${yr}">🌱 Ajouter l’engrais vert à la planche</button></div>`
      : `<p class="small">Après la dernière récolte (vers le <b>${fr(pl.end)}</b>) la saison des engrais verts est passée. Solution : <b>${esc(c.titre)}</b>. ${esc(c.detail)}</p>`;
    return h + `<div class="reco" style="background:#fff8e1"><div class="small"><strong>🔚 Fin de culture ${yr} : enrichir le sol</strong></div>${corps}<p class="small muted">Cette tâche est ajoutée au planning et aux alertes.</p></div>`;
  };
})();
