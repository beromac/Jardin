/* Départ du jardin : dates de semis et de plantation calculées d'après le mois de départ, modifiables dans « Modifier le jardin »
   (recalcul de toutes les cultures ou décalage), et date proposée automatiquement à l'ajout d'une culture. */
(() => {
  const P2 = n => String(n).padStart(2, '0');
  /** Première date de semis/plantation de la plante à partir du mois de départ (le 15 du premier mois permis). */
  Logic.dateDepuis = function (c, mode, debut) {
    if (!c || !debut) return null;
    const arr = (mode === 'plantation' ? (c.pl || []) : ((c.st || []).length ? c.st : (c.sa || []))).slice().sort((a, b) => a - b);
    const d0 = new Date(debut.year, debut.month - 1, 1, 12);
    if (!arr.length) return Logic.ymd(new Date(debut.year, debut.month - 1, 15, 12));
    for (const y of [debut.year, debut.year + 1, debut.year + 2]) for (const m of arr) { const d = new Date(y, m - 1, 15, 12); if (d >= d0) return Logic.ymd(d); }
    return Logic.ymd(d0);
  };
  /** Applique un nouveau départ : mode 'recalcul' (dates d'après le calendrier de chaque plante), 'decale' (même décalage en mois) ou 'garde'. */
  Planning.appliquerDepart = function (g, debut, mode) {
    const old = g.debut; g.debut = debut; try { Shape.place(g); } catch (e) { /* plan non recalculé */ }
    g.setup = Planning.setup(g, debut);
    if (mode === 'garde') return 0;
    const delta = old ? (debut.year - old.year) * 12 + (debut.month - old.month) : 0; let n = 0;
    for (const b of g.planches || []) for (const p of b.cultures || []) {
      const c = Logic.byId(p.cropId); if (!c) continue;
      if (mode === 'decale' && old) { const d = Logic.parseYmd(p.date); if (!d) continue; const x = new Date(d.getFullYear(), d.getMonth() + delta, Math.min(d.getDate(), 28), 12); p.date = Logic.ymd(x); n++; }
      else if (mode === 'recalcul') { const dt = Logic.dateDepuis(c, p.mode, debut); if (dt) { p.date = dt; n++; } }
    }
    return n;
  };
  const opts = g => { const d = new Date(), cur = g.debut ? g.debut.year * 12 + g.debut.month - 1 : d.getFullYear() * 12 + d.getMonth(), o = []; const start = Math.min(cur, d.getFullYear() * 12 + d.getMonth()) - 2; for (let i = 0; i < 40; i++) { const k = start + i, y = Math.floor(k / 12), m = k % 12; o.push(`<option value="${y}-${m + 1}" ${k === cur ? 'selected' : ''}>${MOIS_NOMS[m]} ${y}</option>`); } return o.join(''); };
  const oldE = Views.gardenEditForm;
  Views.gardenEditForm = function (gid) {
    const h = oldE.call(this, gid), g = Store.get().jardins.find(x => x.id === gid); if (!g) return h;
    const blk = `<label>Départ du jardin (mois des premiers semis et plantations)</label><select name="debut">${g.debut ? '' : '<option value="">— non défini —</option>'}${opts(g)}</select>
      <label>Dates des cultures si le départ change</label><select name="dates"><option value="recalcul">🔄 Recalculer chaque culture d’après le calendrier à partir du départ (conseillé)</option><option value="decale">↔️ Décaler toutes les dates du même nombre de mois</option><option value="garde">✋ Ne pas toucher aux dates (je les modifie culture par culture)</option></select>
      <p class="small muted">Le planning des semis, la préparation du jardin et les rappels sont recalculés d’après ces dates. Vous pouvez aussi changer la date d’une seule culture : touchez-la dans la planche.</p>`;
    return h.replace('<label>Largeur des allées entre planches', blk + '<label>Largeur des allées entre planches');
  };
  /* Date proposée à l'ajout d'une culture : premier créneau permis à partir du départ du jardin. */
  const oldP = Views.plantingForm;
  Views.plantingForm = function (opts) {
    const h = oldP.call(this, opts), st = Store.get(), g = st.jardins.find(x => x.id === (opts.gid || opts.currentGid)) || st.jardins[0];
    if (!g || !g.debut) return h;
    const c = Logic.byId(opts.crop) || CROPS[0], mm = /name="mode"[^>]*>[\s\S]*?<option value="(semis|plantation)" selected/.exec(h), mode = mm ? mm[1] : ((c.pl || []).length ? 'plantation' : 'semis');
    const dt = Logic.dateDepuis(c, mode, g.debut); if (!dt) return h;
    return h.replace(/(<input name="date" type="date" value=")[^"]*(")/, `$1${dt}$2`) + '';
  };
})();
