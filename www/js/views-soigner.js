/* Me soigner : implantation des plantes médicinales ajoutées, schéma de préparation, guide dans Jardiner au naturel. */
Object.assign(IMPL, FICHES_IMPL);
Object.assign(IMPL, {
  guimauve: { d: 'poquet', p: 60, r: 60 }, plantain: { d: 'rang', p: 25, r: 30 },
  echinacee: { d: 'poquet', p: 40, r: 40 }, achillee: { d: 'poquet', p: 40, r: 40 }
});

Schemas.soinPrepa2d = () => {
  const { open, T, R, L, E, EM } = SV;
  let s = open(320, 200, 'Du jardin au baume : récolte, séchage, macération dans l’huile, filtrage, baume');
  s += T(160, 14, 'Du jardin au baume', { a: 'middle', s: 10, b: 1 });
  const bx = [8, 70, 132, 194, 256];
  const titres = ['1 Cueillir', '2 Sécher', '3 Macérer', '4 Filtrer', '5 Baume'];
  const sous = ['matin, temps sec', 'à l’ombre', '3 sem. dans l’huile', 'linge fin', 'huile + cire'];
  bx.forEach((x, i) => {
    s += R(x, 28, 56, 100, '#f1f8e9', { st: '#7cb342', sw: 1.5, r: 6 });
    s += T(x + 28, 42, titres[i], { a: 'middle', s: 9, b: 1 }) + T(x + 28, 144, sous[i], { a: 'middle', s: 8, c: '#555' });
    if (i < 4) s += L(x + 57, 78, x + 61, 78, '#555', 1.5);
  });
  s += E(36, 90, 14, 4, '#fdd835', { st: '#f9a825', sw: 1 }) + E(30, 80, 6, 4, '#ffb300', {}) + E(42, 84, 6, 4, '#ffb300', {}) + L(36, 94, 36, 116, '#558b2f', 2);
  s += L(80, 66, 120, 66, '#8d6e63', 2) + L(84, 66, 84, 74, '#555', 1) + L(98, 66, 98, 74, '#555', 1) + L(112, 66, 112, 74, '#555', 1);
  for (const x of [84, 98, 112]) s += E(x, 90, 4, 12, '#ffb300', {});
  s += R(150, 64, 36, 50, '#fff9c4', { st: '#546e7a', sw: 2, r: 5 }) + E(168, 94, 10, 6, '#ffb300', {}) + R(148, 58, 40, 8, '#8d6e63', { r: 3 });
  s += `<path d="M214 70 h32 l-10 22 h-12 Z" fill="#cfd8dc" stroke="#546e7a"/>` + R(220, 96, 20, 20, '#fff9c4', { st: '#546e7a', sw: 1.5, r: 3 });
  s += R(268, 84, 32, 26, '#fffde7', { st: '#8d6e63', sw: 2, r: 4 }) + R(266, 78, 36, 8, '#8d6e63', { r: 3 });
  s += T(160, 170, 'Plantes bien sèches, pots propres, étiquette avec la date', { a: 'middle', s: 9, b: 1 });
  s += T(160, 184, 'Macérat 1 an · baume 6 à 12 mois à l’abri de la chaleur', { a: 'middle', s: 8, c: '#555' });
  return s + '</svg>';
};

Object.assign(Views, {
  fichesList(UI) {
    const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), q = norm(UI.fq), cl = UI.fcl || 'all';
    const list = FICHES_PLANTES.filter(f => (cl === 'all' || f.cl === cl) && (!q || norm(f.nom + ' ' + f.latin + ' ' + f.soins + ' ' + f.compo).includes(q)));
    if (!list.length) return '<p class="muted small">Aucune plante ne correspond.</p>';
    return `<p class="muted small">${list.length} fiche${list.length > 1 ? 's' : ''}</p>` + list.map(f => {
      const c = f.crop && Logic.byId(f.crop), em = c ? c.emoji : '🌿';
      return `<details><summary>${em} ${esc(f.nom)} <span class="muted small">· ${esc(f.latin)} · ${esc(FICHES_CL[f.cl] || '')}</span></summary>
        <div class="bota-wrap" data-bota="${esc(f.id)}"></div><p class="small"><b>Culture :</b> ${esc(f.culture)}</p><p class="small"><b>Reproduction :</b> ${esc(f.repro)}</p>
        <p class="small"><b>Récolte :</b> ${esc(f.recolte)}</p><p class="small"><b>Conservation :</b> ${esc(f.conserv)}</p>
        <p class="small"><b>Composition principale :</b> ${esc(f.compo)}</p><p class="small"><b>Soins et utilisation :</b> ${esc(f.soins)}</p>
        <p class="small"><b>⚠️ Précautions :</b> ${esc(f.precautions)}</p>
        ${c && ['jardin', 'pot', 'arbuste', 'fruitier'].includes(f.cl) ? `<div class="btn-row"><button class="btn small" data-act="fiche" data-id="${esc(c.id)}">📗 Fiche de culture</button></div>` : ''}</details>`;
    }).join('');
  },
  fichesBlock(UI) {
    const chips = [['all', 'Toutes']].concat(Object.entries(FICHES_CL)).map(([v, l]) => `<span class="chip ${(UI.fcl || 'all') === v ? 'active' : ''}" data-act="fiche-cl" data-v="${v}">${l}</span>`).join('');
    return `<h3>📚 Toutes les fiches (${FICHES_PLANTES.length} plantes)</h3><p class="muted small">Cherchez une plante, une indication (digestion, toux…) ou un composant.</p>
      <input data-bind="fq" type="search" placeholder="Rechercher une plante…" value="${esc(UI.fq || '')}"><div class="chips">${chips}</div><div class="card" id="fiches-list">${Views.fichesList(UI)}</div>`;
  },
  soignerGuide(UI) {
    const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
    const tbl = (head, rows) => `<div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr>${head.map(h => `<th style="text-align:left">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td style="text-align:left">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const plants = SOIN_PLANTES.map(t => {
      const c = Logic.byId(t.id);
      const mois = c && c.re && c.re.length ? c.re.map(m => MOIS_NOMS[m - 1].slice(0, 3)).join(', ') : '';
      return `<details><summary>${t.emoji} ${esc(t.nom)}</summary>
        <div class="bota-wrap" data-bota="${esc(t.nom)}"></div>
        <p class="small"><b>Partie utilisée :</b> ${esc(t.partie)}</p>
        <p class="small"><b>Pour quoi (usage traditionnel) :</b> ${esc(t.usages)}</p>
        <p class="small"><b>Comment récolter :</b> ${esc(t.recolte)}${mois ? ` <span class="muted">(période au jardin : ${esc(mois)})</span>` : ''}</p>
        <p class="small"><b>Conservation :</b> ${esc(t.conserv)}</p>
        <p class="small"><b>Préparation :</b> ${esc(t.prepa)}</p>
        <p class="small muted">⚠️ ${esc(t.precautions)}</p>
        ${c ? `<div class="btn-row"><button class="btn small" data-act="fiche" data-id="${esc(c.id)}">📗 Fiche de culture</button></div>` : ''}</details>`;
    }).join('');
    const prepas = SOIN_PREPAS.map(p => `<details><summary>${p.emoji} ${esc(p.nom)}</summary><p class="small muted">Pour : ${esc(p.q)}</p><ol class="small">${li(p.etapes)}</ol></details>`).join('');
    const recettes = SOIN_RECETTES.map(r => `<details><summary>${r.emoji} ${esc(r.nom)}</summary>
        <p class="small"><b>Pour :</b> ${esc(r.pour)}</p>
        <p class="small"><b>Ingrédients :</b> ${esc(r.ingr)}</p>
        <p class="small"><b>Préparation :</b> ${esc(r.prep)}</p>
        <p class="small"><b>Conservation :</b> ${esc(r.conserv)}</p>
        <p class="small muted">⚠️ ${esc(r.precautions)}</p></details>`).join('');
    return `<div class="card"><strong>⚠️ À lire d’abord</strong><ul class="small">${li(SOIN_REGLES)}</ul></div>
      <h3>🩺 Petits maux : quelles plantes ?</h3>${tbl(['Petit mal', 'Plantes', 'Préparation'], SOIN_MAUX)}
      <h3>🌿 Les plantes médicinales de mon jardin</h3><p class="muted small">Toutes se plantent au jardin ; touchez une plante pour sa récolte, sa conservation et sa préparation.</p><div class="card">${plants}</div>
      <h3>🫙 Les préparations</h3><div class="card">${prepas}</div>
      <div class="card">${Schemas.soinPrepa2d()}</div>
      <h3>📖 Recettes</h3><div class="card">${recettes}</div>
      ${UI ? Views.fichesBlock(UI) : ''}
      <p class="muted small">Ce guide rassemble des usages traditionnels pour des petits maux. Il ne remplace pas l’avis d’un médecin ou d’un pharmacien ; en cas de doute, de symptômes qui durent ou d’urgence, appelez le 15 ou le 112.</p>`;
  }
});
