/* Jardin proposé automatiquement d'après les types cochés (potager, médicinal, verger, serres) et les dimensions du terrain. */
const Auto = (() => {
  const EXCL = ['citronnier', 'oranger', 'mandarinier', 'kumquat', 'fraisier'];
  const POIDS = { potager: 4, medical: 1.6, verger: 3.2, serres: 1.2 };
  const chunk = (list, cap) => { const res = []; let cur = [], s = 0; for (const p of list) { let k = p.n; while (k > 0) { const t = Math.min(k, cap - s); cur.push({ cropId: p.cropId, n: t }); s += t; k -= t; if (s >= cap) { res.push(cur); cur = []; s = 0; } } } if (cur.length) res.push(cur); return res; };
  const mk = (mod, plants, w, l, nom) => ({ id: Store.uid(), mod, nom: nom || HYDRO_BY[mod].nom, largeur: w, longueur: l, plants, note: '' });
  const r1 = v => Math.round(v * 10) / 10;

  /** Répartit des arbres selon le budget de surface (m²) : priorité aux besoins du foyer, puis plus d'arbres si le terrain est grand. */
  function arbres(n, budget, perTree) {
    const need = FRUITS.filter(f => !EXCL.includes(f.id)).map(f => ({ id: f.id, nb: Logic.besoinFruit(f, n).nb }));
    const total = need.reduce((s, x) => s + x.nb, 0), maxTrees = Math.floor(budget / perTree);
    if (maxTrees < 1) return [];
    const f = Math.min(2, maxTrees / Math.max(1, total));
    let left = maxTrees; const out = [];
    for (const x of need) { const k = Math.min(left, Math.max(1, Math.round(x.nb * f))); if (k > 0 && left > 0) { out.push({ cropId: x.id, n: k }); left -= k; } }
    return out;
  }

  /** @returns {{ids, premods, texte}} */
  function propose(types, terrain, n, userIds, k) {
    types = types.filter(t => POIDS[t]);
    const surf = Math.max(4, Shape.surface(terrain)), usable = surf * 0.8 * (k || 1);
    const sw = types.reduce((s, t) => s + POIDS[t], 0), part = t => types.includes(t) ? usable * POIDS[t] / sw : 0;
    const ids = new Set((userIds || []).filter(i => { const c = Logic.byId(i); return c && c.cat !== 'fruit'; }));
    const premods = [], txt = [];
    /* Les choix de la personne priment : les cultures par défaut ne servent que si aucun légume n'a été coché. */
    const choisis = [...ids].some(i => { const c = Logic.byId(i); return c && c.cat === 'legume'; });
    if (types.includes('potager') && !choisis) GTYPES.potager.crops.forEach(c => ids.add(c));
    if (types.includes('medical')) { const k = Math.max(12, Math.min(MED_PRIO.length, Math.round(part('medical') / 2.5))); MED_PRIO.slice(0, k).forEach(c => ids.add(c)); if (surf > 100) TISANES.forEach(t => ids.add(t.id)); }
    if (types.includes('serres')) {
      const b = part('serres'); let nb = 0;
      if (b >= 8) {
        const l = Math.max(3, Math.min(12, Math.floor(b * 0.85 / 3.5 - 0.5))), cap = Math.min(24, Math.round(l * 4));
        const base = [['tomate', 1.2], ['poivron', 1], ['aubergine', 0.5], ['concombre', 0.5], ['basilic', 0.4]];
        const tot = base.reduce((s, x) => s + x[1], 0), pl = base.map(([c, k]) => ({ cropId: c, n: Math.max(1, Math.round(cap * k / tot)) }));
        premods.push(mk('tunnel', pl, 3, l, 'Tunnel maraîcher')); nb++; txt.push(`un tunnel de 3 × ${l} m`);
        if (b - (3.5 * (l + 0.5)) >= 5) { premods.push(mk('chassis', Hydro.split(12, ['salade', 'radis', 'mache', 'epinard']), 1.2, 2, 'Châssis froid')); txt.push('un châssis froid'); }
      } else { premods.push(mk('chassis', Hydro.split(12, ['salade', 'radis', 'mache', 'epinard']), 1.2, 2, 'Châssis froid')); txt.push('un châssis froid (peu de place pour une serre)'); }
    }
    if (types.includes('verger')) {
      const b = part('verger');
      const haieB = b * 0.25, vergB = b * 0.75;
      const tr = arbres(n, vergB, 16).filter(x => HYDRO_BY.verger.plantes.includes(x.cropId) || x.cropId === 'noyer');
      const petitsAll = arbres(n, haieB, 2.5).filter(x => !HYDRO_BY.verger.plantes.includes(x.cropId) && x.cropId !== 'noyer');
      let nt = 0;
      chunk(tr, 8).forEach((pl, i) => { const k = pl.reduce((s, p) => s + p.n, 0); nt += k; premods.push(mk('verger', pl, 6, Math.max(8, Math.ceil(k * 16 / 6)), 'Verger mélangé ' + (i + 1))); });
      let np = 0;
      chunk(petitsAll, 10).forEach((pl, i) => { const k = pl.reduce((s, p) => s + p.n, 0); np += k; premods.push(mk('haie', pl, 1.2, Math.max(6, Math.ceil(k * 1.2)), 'Haie fruitière ' + (i + 1))); });
      if (nt) txt.push(`${nt} arbres fruitiers en verger mélangé`); if (np) txt.push(`${np} petits fruitiers et vignes en haie`);
      if (!nt && !np) txt.push('terrain trop petit pour des arbres : essayez les petits fruits en bordure');
    }
    return { ids: [...ids], premods, texte: `Selon ${r1(surf)} m² de terrain (${types.map(t => ({ potager: 'potager', medical: 'médicinal', verger: 'verger', serres: 'serres' })[t]).join(' + ')}), j’ai prévu ${txt.length ? txt.join(', ') + ', ' : ''}et réparti le reste en planches et carrés adaptés.` };
  }
  /** Propose puis construit ; réduit les structures jusqu'à ce que tout tienne dans le terrain. */
  function compose(types, terrain, n, userIds, optsBuild) {
    let last = null;
    for (const k of [1, 0.8, 0.62, 0.48, 0.36, 0.25]) {
      const a = propose(types, terrain, n, userIds, k);
      const r = Compose.build(a.ids, n, Object.assign({}, optsBuild, { premods: a.premods, grow: true }));
      last = { a, r };
      if (!r.hors) break;
    }
    return last;
  }
  return { propose, arbres, compose };
})();
