/* Vues complémentaires : voisinage des plantes et permaculture. Étend l'objet Views. */
Object.assign(Views, {

  /* ---------- voisinage dans les fiches ---------- */
  relBlock(c, forPrint) {
    const amis = Rel.amis(c.id), ennemis = Rel.ennemis(c.id);
    if (!amis.length && !ennemis.length) return '';
    if (forPrint) {
      return `<h2>Voisinage</h2><table><tr><th style="width:18%">Bons voisins</th><td>${amis.map(a => a.emoji + ' ' + esc(a.nom)).join(', ') || '—'}</td></tr>
        <tr><th>À éviter</th><td>${ennemis.map(a => a.emoji + ' ' + esc(a.nom)).join(', ') || '—'}</td></tr></table>`;
    }
    const chip = (a, cls) => `<span class="chip ${cls}" data-act="fiche" data-id="${esc(a.id)}">${a.emoji} ${esc(a.nom.split(' (')[0])}</span>`;
    return `<h2>🤝 Voisinage</h2>
      ${amis.length ? `<p class="small muted">Bons voisins :</p><div class="chips">${amis.map(a => chip(a, '')).join('')}</div>` : ''}
      ${ennemis.length ? `<p class="small muted">À éviter à proximité :</p><div class="chips">${ennemis.map(a => chip(a, 'bad')).join('')}</div>` : ''}
      <div class="btn-row"><button class="btn small" data-act="perma-voisin" data-id="${esc(c.id)}">Voir les explications</button></div>`;
  },

  bedWarn(b) {
    const conf = Logic.conflitsBed(b);
    if (!conf.length) return '';
    return `<div class="warn small">⚠️ ${conf.map(([x, y]) => `${x.emoji} ${esc(x.nom.split(' (')[0])} et ${y.emoji} ${esc(y.nom.split(' (')[0])} ne font pas bon ménage`).join(' · ')}.
      <a href="#" data-act="perma-tab" data-v="voisins">Pourquoi ?</a></div>`;
  },

  /* ---------- onglet Permaculture ---------- */
  perma(UI) {
    const tabs = [['conception', '🧭 Concevoir'], ['guildes', '🌳 Guildes'], ['voisins', '🤝 Voisinage'], ['plans', '🔨 Plans'], ['calendrier', '📅 Ce mois']];
    let h = `<h1>Permaculture</h1><div class="chips">${tabs.map(([v, l]) => `<span class="chip ${UI.permaTab === v ? 'active' : ''}" data-act="perma-tab" data-v="${v}">${l}</span>`).join('')}</div>`;
    if (UI.permaTab === 'guildes') return h + Views.permaGuildes();
    if (UI.permaTab === 'voisins') return h + Views.permaVoisins(UI);
    if (UI.permaTab === 'plans') return h + Views.permaPlans();
    if (UI.permaTab === 'calendrier') return h + Views.permaMois();
    return h + Views.permaConception();
  },

  permaConception() {
    const n = Store.get().settings.foyer;
    let h = `<div class="card"><p>La permaculture imite la nature : un jardin diversifié, couvert, qui demande moins de travail chaque année et nourrit la famille toute l’année.</p>
      <div class="btn-row"><button class="btn primary" data-act="plan-perma">🌍 Créer mon jardin permaculture type (${n} pers.)</button></div></div>`;
    h += '<h2>Éthique</h2>' + PERMA_ETHIQUE.map(([e, t, d]) => `<div class="card tight"><strong>${e} ${esc(t)}</strong><div class="small muted">${esc(d)}</div></div>`).join('');
    h += '<h2>12 principes</h2>' + PERMA_PRINCIPES.map(([e, t, d], i) => `<details><summary>${e} ${i + 1}. ${esc(t)}</summary><p>${esc(d)}</p></details>`).join('');
    h += '<h2>Les zones autour de la maison</h2>' + PERMA_ZONES.map(z => `<div class="card tight"><strong>${z.emoji} Zone ${z.z} · ${esc(z.nom)}</strong><div class="small">${esc(z.desc)}</div><div class="small muted">Passage : ${esc(z.passage)}</div></div>`).join('');
    h += '<h2>Les secteurs à observer</h2>' + PERMA_SECTEURS.map(([e, t, d]) => `<details><summary>${e} ${esc(t)}</summary><p>${esc(d)}</p></details>`).join('');
    h += '<h2>Conseils de conception</h2>' + PERMA_CONCEPTION.map(c => `<details><summary>${c.emoji} ${esc(c.titre)}</summary><ul class="tip-list">${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>`).join('');
    h += '<h2>Plantes de service</h2><div class="card"><ul class="tip-list">' + PLANTES_SERVICE.map(([n2, d]) => `<li><b>${esc(n2)}</b> : ${esc(d)}</li>`).join('') + '</ul></div>';
    return h;
  },

  permaGuildes() {
    const m = id => { const c = Logic.byId(id); return c ? c : null; };
    let h = '<p class="muted small">Une guilde associe autour d’une plante centrale des compagnons qui la protègent, la nourrissent ou attirent les auxiliaires.</p>';
    for (const g of GUILDES) {
      const centre = m(g.centre);
      h += `<details><summary>${g.emoji} ${esc(g.nom)}</summary>
        ${centre ? `<p>Plante centrale : <span class="chip" data-act="fiche" data-id="${esc(centre.id)}">${centre.emoji} ${esc(centre.nom.split(' (')[0])}</span></p>` : ''}
        <ul class="tip-list">${g.membres.map(([id, role]) => { const c = m(id); return `<li>${c ? `<span class="chip" data-act="fiche" data-id="${esc(c.id)}">${c.emoji} ${esc(c.nom.split(' (')[0])}</span>` : esc(id)} ${esc(role)}</li>`; }).join('')}</ul>
        <p class="small"><b>Plantation :</b> ${esc(g.plan)}</p><p class="small muted">${esc(g.extra)}</p></details>`;
    }
    return h;
  },

  /* Explications et vérificateur de voisinage */
  permaVoisins(UI) {
    const all = Logic.ALL();
    const opts = sel => all.map(c => `<option value="${esc(c.id)}" ${c.id === sel ? 'selected' : ''}>${c.emoji} ${esc(c.nom.split(' (')[0])}</option>`).join('');
    const a = Logic.byId(UI.relA) || all[0], b = Logic.byId(UI.relB) || all[1];
    const rel = Rel.relation(a.id, b.id);
    const verdict = rel === '+' ? { t: '✅ Bons voisins', c: 'good' } : rel === '-' ? { t: '⛔ À éviter côte à côte', c: 'bad' } : { t: '➖ Neutre : aucune interaction notable', c: '' };
    const why = rel === '0' ? 'Elles peuvent cohabiter sans bénéfice ni gêne particulière.' : Rel.why(a.id, b.id, rel);
    let h = `<div class="card"><strong>Peut-on les planter ensemble ?</strong>
      <label>Plante 1</label><select data-act="rel-a">${opts(a.id)}</select>
      <label>Plante 2</label><select data-act="rel-b">${opts(b.id)}</select>
      <p style="margin-top:12px"><span class="tag ${verdict.c}">${verdict.t}</span></p><p class="small">${esc(why)}</p></div>`;
    h += `<h2>${a.emoji} ${esc(a.nom.split(' (')[0])} : ses voisins</h2>`;
    const lst = (arr, sign) => arr.length ? `<ul class="list">${arr.map(c => `<li><div class="item" data-act="fiche" data-id="${esc(c.id)}"><div class="emoji">${c.emoji}</div><div class="grow"><div class="title">${esc(c.nom.split(' (')[0])}</div><div class="sub">${esc(Rel.why(a.id, c.id, sign))}</div></div></div></li>`).join('')}</ul>` : '<p class="muted small">Rien de particulier.</p>';
    h += '<h3>✅ Bons voisins</h3><div class="card">' + lst(Rel.amis(a.id), '+') + '</div><h3>⛔ À éviter</h3><div class="card">' + lst(Rel.ennemis(a.id), '-') + '</div>';
    h += `<h2>Tableau du voisinage</h2><p class="small muted">🟢 bons voisins · 🔴 à éviter. Touchez un nom pour sa fiche.</p>${Views.relMatrix(false)}
      <div class="btn-row"><button class="btn" data-act="print-matrix">🖨️ Imprimer le tableau</button></div>`;
    return h;
  },

  relMatrix(forPrint) {
    const list = CROPS.filter(c => c.cat === 'legume');
    const cell = (a, b) => { const r = Rel.relation(a.id, b.id); return a === b ? '<td style="background:#e8ecdf"></td>' : `<td style="text-align:center">${r === '+' ? '🟢' : r === '-' ? '🔴' : ''}</td>`; };
    let h = `<div class="${forPrint ? '' : 'cal-wrap'}"><table class="${forPrint ? '' : 'cal'}" style="${forPrint ? 'font-size:7px;' : 'font-size:.62rem;min-width:0'}"><thead><tr><th></th>${list.map(c => `<th style="padding:1px">${c.emoji}</th>`).join('')}</tr></thead><tbody>`;
    for (const a of list) h += `<tr><td class="name" ${forPrint ? '' : `data-act="fiche" data-id="${esc(a.id)}"`} style="text-align:left;white-space:nowrap">${a.emoji} ${esc(a.nom.split(' (')[0].split(',')[0])}</td>${list.map(b => cell(a, b)).join('')}</tr>`;
    return h + '</tbody></table></div>';
  },

  /* ---------- plans de fabrication ---------- */
  permaPlans() {
    return '<p class="muted small">13 réalisations pas à pas, avec matériaux, dimensions et conseils. Touchez un plan pour le détail, puis imprimez-le pour l’emporter à l’atelier.</p><div class="card"><ul class="list">' +
      FAB.map(f => `<li class="item" data-act="fab" data-id="${esc(f.id)}"><div class="emoji">${f.emoji}</div><div class="grow"><div class="title">${esc(f.nom)}</div><div class="sub">${esc(f.niveau)} · ${esc(f.duree)} · ${esc(f.cout)}</div></div></li>`).join('') + '</ul></div>';
  },

  fabBody(f, forPrint) {
    const li = arr => arr.map(x => `<li>${esc(x)}</li>`).join('');
    return `<p class="muted">${esc(f.resume)}</p>
      <p><span class="tag">Niveau : ${esc(f.niveau)}</span> <span class="tag">Durée : ${esc(f.duree)}</span> <span class="tag">Coût : ${esc(f.cout)}</span></p>
      ${f.schema ? Views.fabSVG(f.schema) : ''}
      <h2>Dimensions</h2><p>${esc(f.dims)}</p>
      <h2>Matériel</h2><ul class="${forPrint ? '' : 'tip-list'}">${li(f.materiel)}</ul>
      <h2>Étapes</h2><ol class="${forPrint ? '' : 'tip-list'}">${li(f.etapes)}</ol>
      <h2>Conseils</h2><ul class="${forPrint ? '' : 'tip-list'}">${li(f.conseils)}</ul>`;
  },

  fab(id) {
    const f = FAB.find(x => x.id === id);
    if (!f) return '<p>Plan introuvable.</p>';
    return `<div class="btn-row"><button class="btn primary" data-act="print-fab" data-id="${esc(f.id)}">🖨️ Imprimer le plan</button><button class="btn" data-act="sheet-close">Fermer</button></div>
      <h1>${f.emoji} ${esc(f.nom)}</h1>${Views.fabBody(f, false)}`;
  },

  printFab(id) {
    const f = FAB.find(x => x.id === id);
    return `<div class="sheet-page"><h1>${f.emoji} ${esc(f.nom)}</h1>${Views.fabBody(f, true)}${Views.printFooter()}</div>`;
  },

  fabSVG(kind) {
    const T = (x, y, t, o) => `<text x="${x}" y="${y}" font-size="${(o && o.s) || 10}" fill="#222" ${o && o.a ? `text-anchor="${o.a}"` : ''}>${t}</text>`;
    if (kind === 'composteur') {
      const box = (x, label, fill) => `<rect x="${x}" y="40" width="90" height="90" rx="4" fill="${fill}" stroke="#5d4037" stroke-width="3"/>${T(x + 45, 22, label, { a: 'middle', s: 10 })}`;
      return `<svg viewBox="0 0 320 170" class="plan" role="img" aria-label="Schéma d’un composteur à 3 bacs">
        ${box(10, '1. Remplissage', '#c8e6c9')}${box(115, '2. Maturation', '#a1887f')}${box(220, '3. Compost mûr', '#6d4c41')}
        <path d="M105 85h8m97 0h8" stroke="#2e7d32" stroke-width="3" marker-end="url(#a)"/>
        <defs><marker id="a" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2e7d32"/></marker></defs>
        ${T(55, 90, 'vert + brun', { a: 'middle', s: 9 })}${T(160, 90, '3 à 6 mois', { a: 'middle', s: 9 })}${T(265, 90, 'à utiliser', { a: 'middle', s: 9 })}
        ${T(160, 155, 'Chaque bac : 1 m × 1 m × 1 m', { a: 'middle', s: 10 })}</svg>`;
    }
    if (kind === 'butte') {
      const layers = [['Paillis de paille 5-10 cm', '#e6c35c', 14], ['Terre / terreau 5 cm', '#6d4c41', 12], ['Compost mûr 15-20 cm', '#4e342e', 20], ['Feuilles, tontes, paille 20-30 cm', '#a5d6a7', 26], ['Branchages et mottes 15 cm', '#8d6e63', 20], ['Gros bois 20-30 cm', '#5d4037', 26], ['Carton sur le sol', '#d7ccc8', 6]];
      let y = 12, s = '';
      for (const [t, c, h] of layers) { s += `<rect x="40" y="${y}" width="150" height="${h}" fill="${c}" stroke="#333" stroke-width=".5"/>${T(200, y + h / 2 + 3, t, { s: 9 })}`; y += h; }
      return `<svg viewBox="0 0 360 ${y + 22}" class="plan" role="img" aria-label="Coupe d’une butte lasagne">${s}${T(115, y + 16, 'Largeur 1,2 m', { a: 'middle', s: 10 })}</svg>`;
    }
    if (kind === 'spirale') {
      let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 4 * Math.PI, r = 8 + 52 * i / 120; d += (i ? 'L' : 'M') + (110 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); }
      return `<svg viewBox="0 0 360 200" class="plan" role="img" aria-label="Spirale aromatique vue du dessus"><path d="${d}" fill="none" stroke="#6d4c41" stroke-width="9" stroke-linecap="round"/>
        <path d="${d}" fill="none" stroke="#a5d6a7" stroke-width="4" stroke-linecap="round"/>
        <circle cx="110" cy="100" r="8" fill="#e6c35c"/>${T(200, 40, '☀️ Sommet sec : thym, romarin, lavande, sauge', { s: 9 })}
        ${T(200, 90, 'Milieu : origan, sarriette, estragon', { s: 9 })}${T(200, 140, 'Milieu bas : persil, coriandre, cerfeuil', { s: 9 })}${T(200, 175, '💧 Base humide : menthe (pot), ciboulette', { s: 9 })}</svg>`;
    }
    return '';
  },

  /* ---------- permaculture du mois ---------- */
  permaMois() {
    const m = new Date().getMonth() + 1;
    const tips = PERMA_MOIS[m - 1];
    const act = Logic.actionsDuMois(m);
    return `<h2>🌍 ${cap1(MOIS_NOMS[m - 1])} au jardin permaculture</h2><div class="card"><ul class="tip-list">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <h3>🤝 Guildes à installer ou à entretenir</h3><div class="chips">${GUILDES.filter(g => { const c = Logic.byId(g.centre); return c && [].concat(c.sa || [], c.st || [], c.pl || [], c.re || [], c.ta || []).includes(m); }).map(g => `<span class="chip" data-act="perma-tab" data-v="guildes">${g.emoji} ${esc(g.nom)}</span>`).join('') || '<span class="muted small">Aucune ce mois-ci.</span>'}</div>
      <div class="btn-row"><button class="btn" data-act="goto-month" data-m="${m}">📅 Détail du mois</button></div>`;
  },

  printMatrix() {
    return `<div class="sheet-page"><h1>🤝 Tableau du voisinage des légumes</h1><p style="font-size:10px">🟢 bons voisins · 🔴 à éviter. Cases vides : neutre.</p>${Views.relMatrix(true)}${Views.printFooter()}</div>`;
  }
});
