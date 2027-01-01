/* Liste du matériel pour construire le jardin : calculée d'après le plan (planches, carrés, structures, allées),
   éléments identiques regroupés (quantités additionnées, un seul plan par modèle). Quantités indicatives, à arrondir à l'achat. */
const Materiel = (() => {
  const noms = l => l.length > 3 ? `${l[0].nom.split(' · ')[0]} … ${l[l.length - 1].nom.split(' · ')[0]}` : l.map(b => b.nom.split(' · ')[0]).join(', ');
  const r1 = x => Math.round(x * 10) / 10, r0 = Math.round;
  const num = s => Number(String(s).replace(',', '.'));
  const virg = x => String(r1(x)).replace('.', ',');
  /** Multiplie les nombres en tête d'une ligne de matériel (« 8 à 10 palettes » × 3 → « 24 à 30 palettes »). */
  function fois(ligne, n) {
    if (n <= 1) return ligne;
    const m = /^(\d+(?:[.,]\d+)?)(\s*(?:à|-)\s*(\d+(?:[.,]\d+)?))?(\s+)(?!mm|cm|m\b|L\b|l\b|×|x\b)/.exec(ligne);
    if (!m) return `${ligne} (pour chacun des ${n})`;
    const a = virg(num(m[1]) * n), b = m[3] ? ' à ' + virg(num(m[3]) * n) : '';
    return a + b + ligne.slice(m[0].length - m[4].length);
  }
  /** Regroupe les éléments du jardin et calcule le matériel. */
  function calcul(g) {
    const planches = (g.planches || []).filter(b => b.type !== 'carre'), carres = (g.planches || []).filter(b => b.type === 'carre');
    const mods = g.modules || [];
    const groupes = [], plans = [];
    const addPlan = id => { if (id && !plans.includes(id) && FAB.find(f => f.id === id)) plans.push(id); };
    const surfTerrain = Shape.surface(g);
    const surfBeds = (g.planches || []).reduce((s, b) => s + (b.largeur || 0) * (b.longueur || 0), 0), surfMods = mods.reduce((s, m) => s + (m.largeur || 0) * (m.longueur || 0), 0);
    const allee = Math.max(0, surfTerrain - surfBeds - surfMods);
    // 1. Traçage
    const P = Math.round(2 * ((g.largeur || 0) + (g.longueur || 0)));
    groupes.push({ titre: '📐 Traçage du terrain', nb: 1, detail: `Périmètre ≈ ${P} m, ${Math.round(surfTerrain)} m² de terrain`, lignes: [`${Math.ceil(P / 5) + 4} piquets (1 tous les 5 m + les angles)`, `${Math.ceil(P * 1.5)} m de cordeau ou de ficelle`, 'Mètre ruban de 20 m, équerre, bombe de traçage'] });
    // 2. Planches en pleine terre, par dimensions identiques
    const parDim = {};
    planches.forEach(b => { const k = `${b.largeur}×${b.longueur}`; (parDim[k] = parDim[k] || []).push(b); });
    Object.entries(parDim).forEach(([k, l]) => {
      const n = l.length, w = l[0].largeur, ln = l[0].longueur, S = n * w * ln;
      groupes.push({ titre: `🟩 ${n} planche${n > 1 ? 's' : ''} de ${virg(w)} × ${virg(ln)} m`, nb: n, detail: `${noms(l)} · ${virg(S)} m² de culture`,
        lignes: [`${r0(S * 4)} kg de compost mûr (≈ ${Math.max(1, Math.ceil(S * 4 / 60))} brouettes), 4 kg par m²`, `${virg(S)} m² de carton brut (sans scotch ni encre)`, `${virg(S * 0.05)} m³ de paillage (paille, foin ou BRF, 5 cm)`, 'Grelinette ou fourche-bêche, râteau, cordeau', 'Bordures en bois (facultatives) : ' + `${virg(n * 2 * (w + ln))} m de planches ou de rondins`,
          `🪵 LISTE DE BOIS (bordure, ép. 25 mm, haut. 20 cm, bois brut non traité) : ${2 * n} planches de ${r0(ln * 100)} cm + ${2 * n} planches de ${r0(w * 100)} cm`, `${n * (4 + 2 * Math.max(0, Math.ceil(ln) - 1))} piquets de 5 × 5 × 35 cm (aux angles et tous les 1 m), ${n * (16 + 4 * Math.max(0, Math.ceil(ln) - 1))} vis inox 5 × 50`], plan: 'planche-culture' });
      addPlan('planche-culture');
    });
    // 3. Carrés surélevés (un seul plan)
    if (carres.length) {
      const n = carres.length, w = carres[0].largeur || 1.2, vol = n * w * w * 0.35; addPlan('carre-sureleve');
      groupes.push({ titre: `🟫 ${n} carré${n > 1 ? 's' : ''} surélevé${n > 1 ? 's' : ''} de ${virg(w)} × ${virg(w)} m`, nb: n, detail: `${noms(carres)} · plan unique : tous les carrés sont identiques`, plan: 'carre-sureleve',
        lignes: [`${4 * n} planches de ${r0(w * 100)} cm (épaisseur 25 à 28 mm, hauteur 30 à 40 cm), mélèze, douglas ou châtaignier non traités`, `${4 * n} tasseaux d’angle de 40 cm`, `${16 * n} vis inox 5 × 50 (≈ ${Math.ceil(16 * n / 50) * 50} en boîtes de 50)`, `${virg(n * w * w)} m² de carton brut`, `${virg(vol)} m³ de remplissage (⅓ branches et feuilles, ⅓ compost mûr, ⅓ terreau)`, `Grillage anti-taupes facultatif : ${virg(n * w * w)} m²`, 'Visseuse, scie, niveau, équerre'] });
    }
    // 4. Structures regroupées par modèle
    const parMod = {};
    mods.forEach(m => { (parMod[m.mod] = parMod[m.mod] || []).push(m); });
    Object.entries(parMod).forEach(([id, l]) => {
      const t = HYDRO_BY[id]; if (!t) return; const f = FAB.find(x => x.id === t.fab), n = l.length; addPlan(t.fab);
      groupes.push({ titre: `${t.emoji} ${n > 1 ? n + ' × ' : ''}${t.nom}`, nb: n, detail: `${virg(l[0].largeur)} × ${virg(l[0].longueur)} m${n > 1 ? ' chacun · un seul plan : les ' + n + ' sont identiques' : ''}${f ? ' · ' + f.cout : ''}`, plan: t.fab,
        lignes: f && f.materiel ? f.materiel.map(x => fois(x, n)) : ['Voir la fiche de fabrication'] });
    });
    // 5. Allées
    if (allee > 1) {
      addPlan('allees');
      groupes.push({ titre: '🚶 Allées de récolte', nb: 1, detail: `≈ ${r0(allee)} m² d’allées (largeur ${r0((g.allee || 0.5) * 100)} cm)`, plan: 'allees', lignes: [`${r0(allee)} m² de carton brut`, `${virg(allee * 0.08)} m³ de BRF ou de paillis (8 cm)`, 'Brouette, râteau'] });
    }
    return { groupes, plans, surfTerrain, allee };
  }
  return { calcul, fois };
})();

Views.materielTab = function (g) {
  const c = Materiel.calcul(g);
  if (!(g.planches || []).length && !(g.modules || []).length) return '<p class="muted">Ajoutez des planches ou des structures à votre jardin pour obtenir la liste du matériel.</p>';
  let h = `<h2>🧰 Matériel pour construire « ${esc(g.nom)} »</h2><p class="small muted">Calculé d’après votre plan. Les éléments identiques sont regroupés : les quantités sont additionnées et vous n’avez qu’un plan par modèle. Quantités indicatives : arrondissez à l’achat.</p>
    <div class="btn-row"><button class="btn primary" data-act="print-materiel" data-gid="${esc(g.id)}">🖨️ Imprimer la liste et les plans</button></div>`;
  h += c.groupes.map(x => `<div class="card"><strong>${esc(x.titre)}</strong><div class="small muted">${esc(x.detail)}</div><ul class="list small">${x.lignes.map(l => `<li>☐ ${esc(l)}</li>`).join('')}</ul>${x.plan ? `<div class="btn-row"><button class="btn small" data-act="fab" data-id="${esc(x.plan)}">📐 Voir le plan</button></div>` : ''}</div>`).join('');
  return h;
};
Views.printMateriel = function (gid) {
  const g = Store.get().jardins.find(x => x.id === gid); if (!g) return '';
  const c = Materiel.calcul(g);
  let out = `<div class="sheet-page"><h1>🧰 Matériel : ${esc(g.nom)}</h1><p class="small muted">${g.largeur || '?'} × ${g.longueur || '?'} m · ${Math.round(c.surfTerrain)} m² · ${c.plans.length} plan${c.plans.length > 1 ? 's' : ''} joint${c.plans.length > 1 ? 's' : ''} (un par modèle d’élément)</p>`;
  out += c.groupes.map(x => `<div class="matgrp"><h2>${esc(x.titre)}</h2><div class="small muted">${esc(x.detail)}</div><ul class="matl">${x.lignes.map(l => `<li>☐ ${esc(l)}</li>`).join('')}</ul></div>`).join('');
  out += `${Views.printFooter()}</div>`;
  c.plans.forEach(id => { out += Views.printFab(id); });
  return out;
};
