/* Composer mon jardin : nombre de plants souhaité par plante, calcul du jardin et alertes en cas de problème. */
const Alertes = (() => {
  const W = 1.2;
  /** Nombre de plants réellement prévu pour chaque plante dans le jardin construit. */
  function comptes(g) {
    const o = {};
    for (const b of g.planches || []) {
      const yrs = [...new Set((b.cultures || []).map(c => Layout.yearOf(c)).filter(Boolean))]; if (!yrs.length) yrs.push(Layout.getYear());
      const best = {};
      for (const yr of yrs) { let comp; try { comp = Layout.compute(b, yr); } catch (e) { continue; } const t = {}; for (const sg of comp.segs) t[sg.p.cropId] = (t[sg.p.cropId] || 0) + (sg.count || 0); for (const k in t) best[k] = Math.max(best[k] || 0, t[k]); }
      for (const k in best) o[k] = (o[k] || 0) + best[k];
    }
    for (const m of g.modules || []) for (const p of m.plants || []) o[p.cropId] = (o[p.cropId] || 0) + (Number(p.n) || 0);
    return o;
  }
  /** Production estimée (kg/an) pour un nombre de plants. */
  function kgPour(c, nb) { const sp = Layout.spec({ cropId: c.id }); const aire = (sp.p / 100) * ((sp.r || sp.p) / 100); return nb * aire * (c.rend || 1); }
  function plantsPour(c, n) { const sp = Layout.spec({ cropId: c.id }); const aire = (sp.p / 100) * ((sp.r || sp.p) / 100); const b = Logic.besoinCulture(c, n); return Math.max(1, Math.round(b.kg / ((c.rend || 1) * aire))); }

  function verifier(r, ids, nbs, n, part) {
    part = part || 1;
    const out = [], g = r.garden, cnt = comptes(g);
    const nom = id => { const c = Logic.byId(id); return c ? c.nom.split(' (')[0] : id; };
    // 1. éléments qui ne tiennent pas
    const hors = (g.planches || []).concat(g.modules || []).filter(b => b.hors);
    if (hors.length) out.push({ niveau: 'warn', texte: `${hors.length} élément${hors.length > 1 ? 's' : ''} ne tien${hors.length > 1 ? 'nent' : 't'} pas dans le terrain (${hors.map(b => b.nom).slice(0, 3).join(', ')}${hors.length > 3 ? '…' : ''}). Réduisez le nombre de plants, retirez des plantes ou agrandissez le terrain.` });
    // 2. plantes non placées
    if (r.ignorees && r.ignorees.length) out.push({ niveau: 'warn', texte: `Non placées car incompatibles avec les autres cultures de la zone : ${r.ignorees.map(c => c.nom.split(' (')[0]).join(', ')}.` });
    // 3. nombre demandé et obtenu
    for (const [id, want] of Object.entries(nbs || {})) {
      const c = Logic.byId(id); if (!c) continue;
      if (c.cat === 'compagne') { out.push({ niveau: 'info', texte: `${nom(id)} : les fleurs compagnes sont placées en bordure des planches, le nombre demandé n'est pas utilisé.` }); continue; }
      const got = cnt[id] || 0, cv = Math.min(1, r.couverture || 1), att = Math.max(1, Math.round(want * cv));
      if (cv < 0.95 && got) { if (got < att * 0.8) out.push({ niveau: 'warn', texte: `${nom(id)} : ${want} plants souhaités, ${att} prévus après adaptation au terrain, ${got} seulement tiennent.` }); else out.push({ niveau: 'info', texte: `${nom(id)} : ${want} plants souhaités, réduits à ${got} pour que tout tienne dans le terrain (même proportion pour toutes les plantes, environ ${Math.round(cv * 100)} %).` }); continue; }
      if (!got) out.push({ niveau: 'warn', texte: `${nom(id)} : aucune place trouvée pour les ${want} plants demandés.` });
      else if (got < want * 0.9) out.push({ niveau: 'warn', texte: `${nom(id)} : ${want} plants demandés, ${got} seulement tiennent sur le terrain.` });
    }
    // 4. production par rapport au besoin du foyer
    for (const id of ids) {
      const c = Logic.byId(id); if (!c || c.cat !== 'legume' || !(c.kg > 0)) continue;
      const have = (nbs && nbs[id]) || cnt[id]; if (!have) continue;
      const besoin = Logic.besoinCulture(c, n).kg * part, prod = kgPour(c, have), reco = plantsPour(c, n);
      if (prod < besoin * 0.6) out.push({ niveau: 'warn', texte: `${nom(id)} : ${have} plants donnent environ ${Math.round(prod)} kg par an, il en faut environ ${Math.round(besoin)} kg pour ${n} personne${n > 1 ? 's' : ''}${part < 1 ? ' (jardin plaisir, ' + Math.round(part * 100) + ' % des besoins)' : ''} : prévoyez à peu près ${reco} plants.` });
      else if (prod > besoin * 2.5 && have >= 6) out.push({ niveau: 'info', texte: `${nom(id)} : ${have} plants donnent environ ${Math.round(prod)} kg, soit bien plus que le besoin (${Math.round(besoin)} kg) : prévoyez de la conservation ou réduisez à environ ${reco} plants.` });
    }
    // 4b. bilan global de production
    { let prod = 0, bes = 0; for (const [id, k] of Object.entries(cnt)) { const c = Logic.byId(id); if (!c || c.cat !== 'legume' || !(c.kg > 0)) continue; prod += kgPour(c, k); bes += Logic.besoinCulture(c, n).kg * part; }
      if (bes > 0) out.push({ niveau: prod < bes * 0.7 ? 'warn' : 'info', texte: `Bilan légumes : production estimée d'environ ${Math.round(prod)} kg par an pour ${n} personne${n > 1 ? 's' : ''}, soit ${Math.round(prod / bes * 100)} % de l'objectif « ${part < 1 ? 'jardin plaisir (' + Math.round(part * 100) + ' % des besoins)' : 'autonomie'} » (${Math.round(bes)} kg).${prod < bes * 0.7 ? ' Le terrain est trop petit pour cet objectif : agrandissez-le ou réduisez le nombre de personnes.' : ''}` }); }
    // 5. occupation du terrain
    const surf = r.surfaceTerrain || Shape.surface(g), occ = (g.planches || []).concat(g.modules || []).reduce((s, b) => s + (b.hors ? 0 : (b.largeur || 0) * (b.longueur || 0)), 0);
    if (surf > 0 && occ / surf > 0.85) out.push({ niveau: 'warn', texte: `Le terrain est occupé à ${Math.round(occ / surf * 100)} % : peu de place pour les allées et le passage. Gardez au moins 30 % d'allées pour récolter.` });
    else if (surf > 0 && occ / surf < 0.15 && r.nbCultures > 0) out.push({ niveau: 'info', texte: `Seulement ${Math.round(occ / surf * 100)} % du terrain est cultivé : vous pouvez ajouter des plantes ou augmenter les nombres de plants.` });
    // 6. couverture
    if (r.couverture < 0.9) out.push({ niveau: 'info', texte: `Les quantités des légumes ont été réduites à environ ${Math.round(r.couverture * 100)} % du besoin pour tenir dans le terrain.` });
    if (!out.some(a => a.niveau === 'warn')) out.unshift({ niveau: 'ok', texte: 'Le calcul est cohérent : tout tient dans le terrain et les cultures sont compatibles.' });
    return out;
  }
  return { verifier, comptes, kgPour, plantsPour };
})();

Views.composeReport = function (r, alertes, titre) {
  const ic = { warn: '⚠️', info: 'ℹ️', ok: '✅' };
  const g = r.garden, nbP = (g.planches || []).length, nbM = (g.modules || []).length;
  return `<h2>${titre || '🔍 Résultat du calcul'}</h2>
    <p class="small">${nbP} planche${nbP > 1 ? 's' : ''} ou carré${nbP > 1 ? 's' : ''}${nbM ? `, ${nbM} structure${nbM > 1 ? 's' : ''}` : ''} · ${r.nbCultures} cultures.</p>
    <ul class="tip-list">${alertes.map(a => `<li class="${a.niveau === 'warn' ? 'alert-line' : ''}">${ic[a.niveau]} ${esc(a.texte)}</li>`).join('')}</ul>`;
};

/* Champ « nombre de plants » à côté de chaque plante cochée du formulaire de création */
(() => {
  const old = Views.gardenForm;
  Views.gardenForm = function (opts) {
    let h = old.call(this, opts);
    h = h.replace(/(<label class="pick"><input type="checkbox" name="c" value="([^"]+)"[^>]*>[^<]*)<\/label>/g, (m, a, id) => `${a}<input class="nbq" type="number" name="nb_${id}" min="1" max="500" placeholder="nb" title="Nombre de plants souhaité (vide = calcul automatique)"></label>`);
    h = h.replace('<div class="btn-row"><button class="btn primary" type="submit">', `<p class="small muted">💡 Cochez une plante puis, si vous le souhaitez, indiquez le nombre de plants voulu dans la case « nb » (vide : l'appli calcule selon votre famille). Le jardin est calculé et l'appli vous alerte en cas de problème.</p><input type="hidden" name="check" value=""><div class="btn-row"><button class="btn" type="button" data-act="garden-check">🔍 Calculer et vérifier</button></div><div id="compose-check"></div><div class="btn-row"><button class="btn primary" type="submit">`);
    return h;
  };
})();
