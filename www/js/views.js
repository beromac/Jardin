/* Vues : fonctions qui retournent du HTML. Toutes les chaînes dynamiques sont échappées. */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LETTRES = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const MOIS_COURT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const GROUPES_NOMS = { A: 'Feuilles et choux', B: 'Fruits et gourmands', C: 'Racines et bulbes', D: 'Légumineuses et vivaces' };
const TYPE_TXT = { racine: 'racine', feuille: 'feuille', fleur: 'fleur', fruit: 'fruit' };
const num = n => String(n).replace('.', ',');
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);

function rangeText(arr) {
  if (!arr || !arr.length) return '—';
  const set = new Set(arr);
  if (set.size === 12) return 'toute l’année';
  const prev = m => (m === 1 ? 12 : m - 1), next = m => (m === 12 ? 1 : m + 1);
  const out = [];
  for (let m = 1; m <= 12; m++) {
    if (set.has(m) && !set.has(prev(m))) {
      let e = m;
      while (set.has(next(e)) && next(e) !== m) e = next(e);
      out.push(e === m ? MOIS_NOMS[m - 1] : `${MOIS_NOMS[m - 1]} à ${MOIS_NOMS[e - 1]}`);
    }
  }
  return out.join(', ');
}

function isFruit(c) { return c.cat === 'fruit'; }

function minibar(c) {
  /* un mois avec plusieurs actions est partagé en bandes de couleur (ex. plantation orange + taille rouge) */
  let h = '<div class="minibar" aria-hidden="true">';
  for (let m = 1; m <= 12; m++) {
    const k = [];
    if (isFruit(c)) { if (c.pl.includes(m)) k.push('pl'); if (c.ta.includes(m)) k.push('ta'); if (c.re.includes(m)) k.push('re'); if (c.gr && c.gr.includes(m)) k.push('gr'); }
    else { if (c.sa.includes(m)) k.push('sa'); if (c.st.includes(m)) k.push('st'); if (c.pl.includes(m)) k.push('pl'); if (c.re.includes(m)) k.push('re'); }
    if (!k.length) h += '<i></i>';
    else if (k.length === 1) h += `<i class="on-${k[0]}"></i>`;
    else { const n = k.length; h += `<i style="background:linear-gradient(to right,${k.map((x, i) => `var(--c-${x}) ${Math.round(i * 100 / n)}% ${Math.round((i + 1) * 100 / n)}%`).join(',')})"></i>`; }
  }
  return h + '</div>';
}

function legend(kind) {
  if (kind === 'fruit') return '<div class="legend"><span style="--c:var(--c-pl)">Plantation</span><span style="--c:var(--c-ta)">Taille</span><span style="--c:var(--c-re)">Récolte</span><span style="--c:var(--c-gr)">Greffe</span></div>';
  return '<div class="legend"><span style="--c:var(--c-sa)">Semis sous abri</span><span style="--c:var(--c-st)">Semis pleine terre</span><span style="--c:var(--c-pl)">Plantation</span><span style="--c:var(--c-re)">Récolte</span></div>';
}

function chipCrop(c) { return `<span class="chip" data-act="fiche" data-id="${esc(c.id)}">${c.emoji} ${esc(c.nom)}</span>`; }

function taskItem(t, today) {
  const late = Logic.daysBetween(t.date, today);
  const lateTxt = late > 0 ? `<div class="late">En retard de ${late} j</div>` : '';
  return `<li class="task"><input type="checkbox" data-act="task-done" data-key="${esc(t.key)}" ${t.fait ? 'checked' : ''} aria-label="Fait">
    <div class="grow"><div><strong>${esc(t.title)}</strong> <span class="muted small">· ${esc(t.planche || '')}</span></div>
    <div class="small">${esc(t.detail)}</div>${lateTxt}</div></li>`;
}

function dayCell(inf, opts) {
  const o = opts || {};
  const cls = ['mday'];
  if (o.today) cls.push('today');
  if (inf.noeud) cls.push('node');
  if (o.good) cls.push('good');
  return `<div class="${cls.join(' ')}" data-act="day" data-d="${Logic.ymd(inf.date)}">
    <div class="n">${o.label != null ? o.label : inf.date.getDate()}</div><div class="e">${inf.emoji}</div>
    <div class="t">${inf.typeEmoji}${inf.noeud ? '⚠️' : ''}</div></div>`;
}

const Views = {

  /* ================== AUJOURD'HUI ================== */
  today() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    const inf = Moon.info(today);
    const st = Store.get();
    const m = now.getMonth() + 1;
    const mo = MONTHS[m - 1];
    const act = Logic.actionsDuMois(m);
    const tasks = Logic.tachesJardin(st, Logic.addDays(today, -7), today, false);

    let h = `<h1>${cap1(Logic.fmtLong(now))}</h1>`;
    h += `<div class="card moon-card"><div class="moon-big">${inf.emoji}</div><div>
      <strong>${esc(inf.phase)}</strong> · ${inf.illum} %<br>
      Lune ${inf.croissante ? 'croissante' : 'décroissante'} et ${inf.montante ? 'montante' : 'descendante'}<br>
      <span class="tag">${inf.typeEmoji} ${esc(inf.typeLabel)} · ${esc(inf.constellation)}</span>
      ${inf.noeud ? '<span class="tag" style="color:var(--danger)">⚠️ Nœud lunaire</span>' : ''}
      <p class="small muted">${esc(Moon.conseilDuJour(inf))}</p></div></div>`;

    h += '<h2>✅ À faire aujourd’hui</h2>';
    if (tasks.length) {
      h += `<div class="card"><ul class="list">${tasks.map(t => taskItem(t, today)).join('')}</ul></div>`;
    } else if (!st.jardins.length) {
      h += `<div class="card"><p>Aucun jardin virtuel pour le moment. Créez le vôtre pour recevoir des alertes personnalisées chaque jour.</p>
        <div class="btn-row"><button class="btn primary" data-act="tab" data-v="garden">🧑‍🌾 Créer mon jardin</button></div></div>`;
    } else {
      h += '<div class="card"><p>Rien d’urgent dans votre jardin aujourd’hui. 🎉</p></div>';
    }

    h += `<h2>${mo.emoji} ${cap1(MOIS_NOMS[m - 1])} : ${esc(mo.titre)}</h2><div class="card"><p>${esc(mo.resume)}</p>
      <ul class="tip-list">${mo.potager.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="btn-row"><button class="btn" data-act="goto-month" data-m="${m}">Voir tout le mois</button></div></div>`;

    const semer = act.semisAbri.concat(act.semisTerre).filter((c, i, a) => a.indexOf(c) === i);
    if (semer.length) h += `<h3>🌱 À semer ce mois-ci</h3><div class="chips">${semer.slice(0, 14).map(chipCrop).join('')}</div>`;
    if (act.plantation.length) h += `<h3>🪴 À planter</h3><div class="chips">${act.plantation.slice(0, 14).map(chipCrop).join('')}</div>`;
    if (act.recolte.length) h += `<h3>🧺 À récolter</h3><div class="chips">${act.recolte.slice(0, 14).map(chipCrop).join('')}</div>`;

    h += '<h2>🌙 7 prochains jours</h2><div class="strip">';
    for (let i = 0; i < 7; i++) {
      const d = Logic.addDays(today, i);
      h += dayCell(Moon.info(d), { today: i === 0, label: d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) });
    }
    h += '</div><p class="small muted">⚠️ = nœud lunaire (éviter semis et plantations). Touchez un jour pour le détail.</p>';
    return h;
  },

  /* ================== CALENDRIER ================== */
  calendar(UI) {
    const seg = `<div class="seg">${[['annee', 'Année'], ['mois', 'Mois'], ['lune', 'Lune']].map(([v, l]) =>
      `<button class="${UI.calTab === v ? 'active' : ''}" data-act="cal-tab" data-v="${v}">${l}</button>`).join('')}</div>`;
    if (UI.calTab === 'mois') return seg + Views.monthView(UI);
    if (UI.calTab === 'lune') return seg + Views.moonView(UI);
    return seg + Views.yearView(UI);
  },

  annualTable(list, kind, year) {
    const nowM = new Date().getMonth() + 1;
    const isCurYear = year === new Date().getFullYear();
    let h = '<div class="cal-wrap"><table class="cal"><thead><tr><th style="text-align:left;position:sticky;left:0">Culture</th>';
    for (let m = 1; m <= 12; m++) h += `<th class="${isCurYear && m === nowM ? 'cur' : ''}" data-act="goto-month" data-m="${m}">${LETTRES[m - 1]}</th>`;
    h += '</tr></thead><tbody>';
    for (const c of list) {
      h += `<tr><td class="name" data-act="fiche" data-id="${esc(c.id)}">${c.emoji} ${esc(c.nom)}</td>`;
      for (let m = 1; m <= 12; m++) {
        let bars = '';
        if (kind === 'fruit') {
          if (c.pl.includes(m)) bars += '<i class="pl"></i>';
          if (c.ta.includes(m)) bars += '<i class="ta"></i>';
          if (c.re.includes(m)) bars += '<i class="re"></i>';
          if (c.gr && c.gr.includes(m)) bars += '<i class="gr"></i>';
        } else {
          if (c.sa.includes(m)) bars += '<i class="sa"></i>';
          if (c.st.includes(m)) bars += '<i class="st"></i>';
          if (c.pl.includes(m)) bars += '<i class="pl"></i>';
          if (c.re.includes(m)) bars += '<i class="re"></i>';
        }
        h += `<td class="${isCurYear && m === nowM ? 'cur' : ''}"><div class="cell">${bars}</div></td>`;
      }
      h += '</tr>';
    }
    return h + '</tbody></table></div>';
  },

  yearView(UI) {
    const f = UI.calFilter;
    const chips = [['legume', '🥕 Légumes'], ['aromatique', '🌿 Aromatiques'], ['compagne', '🌼 Compagnes'], ['fruit', '🍎 Verger']].map(([v, l]) =>
      `<span class="chip ${f === v ? 'active' : ''}" data-act="cal-filter" data-v="${v}">${l}</span>`).join('');
    let h = `<div class="navrow"><button class="btn" data-act="year-prev">‹</button><strong>${UI.year}</strong><button class="btn" data-act="year-next">›</button></div>
      <div class="chips">${chips}</div>`;
    if (f === 'fruit') {
      h += legend('fruit') + Views.annualTable(FRUITS, 'fruit', UI.year);
    } else {
      h += legend('legume') + Views.annualTable(CROPS.filter(c => c.cat === f), 'legume', UI.year);
    }
    h += `<p class="small muted">Touchez une lettre de mois pour le détail, ou une culture pour sa fiche. Calendrier basé sur un climat tempéré / océanique (dernières gelées vers mi-avril, Saints de glace du 11 au 13 mai).</p>
      <div class="btn-row"><button class="btn" data-act="print-annual">🖨️ Imprimer le calendrier de l’année</button></div>`;
    return h;
  },

  monthView(UI) {
    const m = UI.month, y = UI.year;
    const mo = MONTHS[m - 1];
    const act = Logic.actionsDuMois(m);
    const list = (title, arr, emoji) => arr.length ? `<h3>${emoji} ${title}</h3><div class="chips">${arr.map(chipCrop).join('')}</div>` : '';
    const ul = arr => `<ul class="tip-list">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    let h = `<div class="navrow"><button class="btn" data-act="month-prev">‹</button><strong>${MOIS_NOMS[m - 1]} ${y}</strong><button class="btn" data-act="month-next">›</button></div>
      <div class="card"><strong>${mo.emoji} ${esc(mo.titre)}</strong><p>${esc(mo.resume)}</p></div>`;
    h += '<h2>🧑‍🌾 Potager</h2><div class="card">' + list('Semis sous abri', act.semisAbri, '🏠') + list('Semis en pleine terre', act.semisTerre, '🌱') +
      list('Plantations / repiquages', act.plantation, '🪴') + list('Récoltes', act.recolte, '🧺') + '<h3>À faire</h3>' + ul(mo.potager) + '</div>';
    h += '<h2>🍎 Verger</h2><div class="card">' + list('Plantation', act.plantationFruit, '🌳') + list('Taille', act.tailleFruit, '✂️') +
      list('Récolte', act.recolteFruit, '🧺') + list('Greffe', act.greffe, '🔗') + '<h3>À faire</h3>' + ul(mo.verger) + '</div>';
    h += '<h2>🧪 Sol et fertilisation</h2><div class="card">' + ul(mo.sol) + '</div>';
    h += '<h2>🛡️ Traitements naturels</h2><div class="card">' + ul(mo.traitements) + '<div class="btn-row"><button class="btn small" data-act="care-go" data-v="traiter">Voir tous les traitements</button></div></div>';
    h += '<h2>🔧 Entretien</h2><div class="card">' + ul(mo.entretien) + '</div>';
    h += '<h2>🌍 Permaculture</h2><div class="card">' + ul(PERMA_MOIS[m - 1]) + '<div class="btn-row"><button class="btn small" data-act="perma-tab" data-v="guildes">Voir les guildes</button></div></div>';

    // jours lunaires favorables
    const nb = new Date(y, m, 0).getDate();
    const infos = []; for (let d = 1; d <= nb; d++) infos.push(Moon.info(new Date(y, m - 1, d)));
    const joursFav = (action, type) => infos.filter(i => Moon.score(i, action, type).s >= 2).map(i => i.date.getDate());
    const row = (label, arr) => `<tr><td>${label}</td><td>${arr.length ? arr.join(', ') : '—'}</td></tr>`;
    h += `<h2>🌙 Jours lunaires favorables</h2><div class="card"><table class="cal" style="min-width:0"><tbody>
      ${row('🥬 Semis feuilles', joursFav('semis', 'feuille'))}${row('🍅 Semis fruits', joursFav('semis', 'fruit'))}
      ${row('🥕 Semis racines', joursFav('semis', 'racine'))}${row('🌸 Semis fleurs', joursFav('semis', 'fleur'))}
      ${row('🪴 Plantation (racine/feuille)', joursFav('plantation', 'racine'))}${row('✂️ Taille', joursFav('taille'))}
      ${row('🔗 Greffe', joursFav('greffe'))}${row('🧺 Récolte à conserver', joursFav('recolte'))}
      ${row('🧪 Apport de compost', joursFav('fertilisation'))}</tbody></table>
      <p class="small muted">Jours à éviter (nœuds lunaires) : ${infos.filter(i => i.noeud).map(i => i.date.getDate()).join(', ') || '—'}.</p></div>`;
    h += `<div class="btn-row"><button class="btn primary" data-act="print-month">🖨️ Imprimer la fiche du mois</button></div>`;
    return h;
  },

  moonView(UI) {
    const m = UI.month, y = UI.year;
    const nb = new Date(y, m, 0).getDate();
    const first = (new Date(y, m - 1, 1).getDay() + 6) % 7; // lundi = 0
    const todayYmd = Logic.ymd(new Date());
    const act = UI.moonAction || 'semis-feuille';
    const [a, t] = act.split('-');
    let h = `<div class="navrow"><button class="btn" data-act="month-prev">‹</button><strong>${MOIS_NOMS[m - 1]} ${y}</strong><button class="btn" data-act="month-next">›</button></div>`;
    h += `<label for="moon-action">Mettre en évidence les jours favorables pour…</label><select id="moon-action" data-act="moon-action">
      ${[['semis-feuille', 'Semis de légumes-feuilles'], ['semis-fruit', 'Semis de légumes-fruits'], ['semis-racine', 'Semis de racines'], ['semis-fleur', 'Semis de fleurs et brocolis'],
        ['plantation-racine', 'Plantation / repiquage'], ['taille-', 'Taille'], ['greffe-', 'Greffe'], ['recolte-', 'Récolte à conserver'], ['fertilisation-', 'Apport de compost']]
        .map(([v, l]) => `<option value="${v}" ${v === act ? 'selected' : ''}>${l}</option>`).join('')}</select><br><br>`;
    h += '<div class="moon-grid">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<div class="dow">${d}</div>`).join('');
    for (let i = 0; i < first; i++) h += '<div class="mday empty"></div>';
    for (let d = 1; d <= nb; d++) {
      const inf = Moon.info(new Date(y, m - 1, d));
      const good = Moon.score(inf, a, t || undefined).s >= 2;
      h += dayCell(inf, { today: Logic.ymd(inf.date) === todayYmd, good });
    }
    h += `</div><p class="small muted" style="margin-top:10px">🌑 nouvelle · 🌓 premier quartier · 🌕 pleine · 🌗 dernier quartier. ${TYPE_LEGEND}</p>
      <div class="card tight small"><strong>Comment lire ?</strong><br>
      <b>Lune croissante</b> : de la nouvelle à la pleine lune. <b>Lune montante</b> : la Lune s’élève dans le ciel de jour en jour (la sève monte) ; <b>descendante</b> : elle s’abaisse (la sève descend).
      Les jours <b>racine, feuille, fleur, fruit</b> viennent de la constellation traversée (méthode biodynamique). Calcul approché, à titre indicatif ; la saison reste la référence.</div>`;
    return h;
  },

  /* ================== PLANTES ================== */
  plants(UI) {
    const f = UI.plantFilter;
    const chips = [['tout', 'Tout'], ['legume', '🥕 Légumes'], ['aromatique', '🌿 Aromatiques'], ['compagne', '🌼 Compagnes'], ['fleurs', '🌷 Fleurs'], ['fruit', '🍎 Fruits'], ['mois', '📅 Ce mois-ci']].map(([v, l]) =>
      `<span class="chip ${f === v ? 'active' : ''}" data-act="plants-filter" data-v="${v}">${l}</span>`).join('');
    return `<h1>Fiches légumes et fruits</h1><input type="search" id="plant-q" data-bind="q" placeholder="Rechercher (tomate, pommier…)" value="${esc(UI.q)}" aria-label="Rechercher">
      <div class="chips">${chips}</div><div id="plants-list">${Views.plantsList(UI)}</div>`;
  },

  plantsList(UI) {
    const m = new Date().getMonth() + 1;
    const q = (UI.q || '').trim().toLowerCase();
    let list = Logic.ALL();
    if (UI.plantFilter === 'legume') list = CROPS.filter(c => c.cat === 'legume');
    else if (UI.plantFilter === 'aromatique') list = CROPS.filter(c => c.cat === 'aromatique');
    else if (UI.plantFilter === 'compagne') list = CROPS.filter(c => c.cat === 'compagne' && !c.deco);
    else if (UI.plantFilter === 'fleurs') list = CROPS.filter(c => c.deco);
    else if (UI.plantFilter === 'fruit') list = FRUITS;
    else if (UI.plantFilter === 'mois') list = list.filter(c => isFruit(c) ? (c.pl.includes(m) || c.ta.includes(m) || c.re.includes(m)) : (c.sa.includes(m) || c.st.includes(m) || c.pl.includes(m) || c.re.includes(m)));
    if (q) list = list.filter(c => c.nom.toLowerCase().includes(q) || (c.famille || '').toLowerCase().includes(q));
    if (!list.length) return '<p class="muted">Aucun résultat.</p>';
    return '<div class="card"><ul class="list">' + list.map(c => `<li class="item" data-act="fiche" data-id="${esc(c.id)}"><div class="emoji">${c.emoji}</div>
      <div class="grow"><div class="title">${esc(c.nom)}</div><div class="sub">${esc(c.famille)}${isFruit(c) ? '' : ' · jours ' + TYPE_TXT[c.type]}</div>${minibar(c)}</div></li>`).join('') + '</ul></div>';
  },

  /* ================== FICHE ================== */
  fertConseil(c) {
    if (isFruit(c)) return 'Chaque automne, apporter 4 à 5 kg de compost mûr par arbre adulte, en couronne sous la projection des branches, puis pailler. Purin de consoude (dilué à 5-10 %) à la nouaison. Pas de fumier frais ni d’excès d’azote : il favorise pucerons et maladies.';
    const T = {
      A: 'Gros mangeur d’azote : compost mûr (3 à 5 L/m²) avant plantation, corne broyée au printemps, purin d’ortie dilué à 10 % toutes les 2 à 3 semaines.',
      B: 'Très gourmand : fond de compost mûr ou de fumier décomposé (3 à 5 L/m²), puis purin de consoude (potasse) à la floraison, toutes les 2 semaines.',
      C: 'Peu exigeant : compost mûr apporté à l’automne précédent ; pas de fumier frais. Un peu de cendre de bois (100 g/m²) pour la potasse.',
      D: 'Aucun apport d’azote (légumineuse) ou très léger pour les vivaces : compost en surface et paillage suffisent.'
    };
    return T[c.rot];
  },

  ficheBody(c, forPrint) {
    const st = Store.get(); const n = st.settings.foyer;
    const fr = isFruit(c);
    const park = c.parasites || [];
    const pests = park.map(id => Logic.pestById(id)).filter(Boolean);
    let h = '';
    if (!forPrint) h += `<h1>${c.emoji} ${esc(c.nom)}</h1>`;
    h += `<p class="muted">${esc(c.famille)}${fr ? '' : ` · jours ${TYPE_TXT[c.type]} · rotation ${c.rot} (${esc(GROUPES_NOMS[c.rot])})`}</p>`;
    if (forPrint) {
      h += `<div class="mgrid">${MOIS_COURT.map((mn, i) => { const m = i + 1; let cl = ''; let t = '';
        if (fr) { if (c.re.includes(m)) { cl = 're'; t = 'R'; } else if (c.pl.includes(m)) { cl = 'pl'; t = 'P'; } else if (c.ta.includes(m)) { cl = 'ta'; t = 'T'; } else if (c.gr && c.gr.includes(m)) { cl = 'gr'; t = 'G'; } }
        else { if (c.re.includes(m)) { cl = 're'; t = 'R'; } else if (c.pl.includes(m)) { cl = 'pl'; t = 'P'; } else if (c.st.includes(m)) { cl = 'st'; t = 'S'; } else if (c.sa.includes(m)) { cl = 'sa'; t = 'A'; } }
        return `<div class="${cl}">${mn}<br><b>${t || '&nbsp;'}</b></div>`; }).join('')}</div>
        <div style="font-size:10px">${fr ? 'P = plantation · T = taille · R = récolte · G = greffe' : 'A = semis sous abri · S = semis pleine terre · P = plantation · R = récolte'}</div>`;
    } else {
      h += legend(fr ? 'fruit' : 'legume');
      h += minibar(c).replace('class="minibar"', 'class="minibar" style="margin-bottom:8px"');
    }
    const kv = [];
    if (fr) {
      const b = Logic.besoinFruit(c, n);
      kv.push(['Plantation', rangeText(c.pl)], ['Taille', rangeText(c.ta)], ['Récolte', rangeText(c.re)]);
      if (c.gr && c.gr.length) kv.push(['Greffe', rangeText(c.gr)]);
      kv.push(['Distance', c.dist], ['Sol / soleil', c.sol], ['Pollinisation', c.poll], ['Production', c.prod1],
        [`Pour ${n} pers.`, `${b.nb} pied${b.nb > 1 ? 's' : ''} → environ ${b.kg} kg/an à maturité`]);
    } else {
      const b = Logic.besoinCulture(c, n);
      if (c.sa.length) kv.push(['Semis sous abri', rangeText(c.sa)]);
      if (c.st.length) kv.push(['Semis pleine terre', rangeText(c.st)]);
      if (c.pl.length) kv.push(['Plantation', rangeText(c.pl)]);
      kv.push(['Récolte', rangeText(c.re)]);
      kv.push(['Profondeur', c.prof], ['Espacement', c.esp], ['Sol / soleil', c.sol], ['Arrosage', `environ tous les ${c.eau} jours sans pluie`]);
      if (c.jS || c.jP) kv.push(['Délai récolte', [c.jS ? `${c.jS} j après semis` : '', c.jP ? `${c.jP} j après plantation` : ''].filter(Boolean).join(' · ')]);
      kv.push([`Pour ${n} pers.`, `${num(b.kg)} kg/an → environ ${num(b.surface)} m²`]);
    }
    h += `<dl class="kv" ${forPrint ? 'style="display:grid;grid-template-columns:110px 1fr;gap:2px 8px"' : ''}>${kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    h += Views.relBlock(c, forPrint);
    if (fr) h += Views.arbreBlock(c, forPrint);
    if (fr) h += `<h2>Taille</h2><p>${esc(c.taille)}</p><h2>Variétés conseillées</h2><p>${esc(c.variete)}</p>`;
    h += `<h2>Conseils de culture</h2><p>${esc(c.conseil)}</p>`;
    if (!fr && c.suivi && c.suivi.length) h += `<h2>Suivi au jardin</h2><ul>${c.suivi.map(s => `<li><b>J+${s.j}</b> : ${esc(s.a)}</li>`).join('')}</ul>`;
    h += `<h2>Fertilisation naturelle</h2><p>${esc(Views.fertConseil(c))}</p>`;
    if (pests.length) {
      h += '<h2>Parasites et maladies : traitements naturels</h2>';
      if (forPrint) h += `<table><tr><th>Problème</th><th>Prévention</th><th>Traitement naturel</th></tr>${pests.map(p => `<tr><td><b>${esc(p.nom)}</b></td><td>${esc(p.prevention[0] || '')}</td><td>${esc((p.traitements[0] || {}).nom || '')} : ${esc((p.traitements[0] || {}).dose || '')}</td></tr>`).join('')}</table>`;
      else h += `<div class="chips">${pests.map(p => `<span class="chip" data-act="pest" data-id="${esc(p.id)}">${p.emoji} ${esc(p.nom)}</span>`).join('')}</div>`;
    }
    h += `<h2>Conservation</h2><p>${esc(c.conserv)}</p>`;
    return h;
  },

  fiche(id, UI) {
    const c = Logic.byId(id);
    if (!c) return '<p>Fiche introuvable.</p>';
    const now = new Date();
    const m = now.getMonth() + 1;
    let moon = '';
    const acts = [];
    if (!isFruit(c)) { if (c.sa.includes(m) || c.st.includes(m)) acts.push(['semis', 'Semis']); if (c.pl.includes(m)) acts.push(['plantation', 'Plantation']); if (c.re.includes(m)) acts.push(['recolte', 'Récolte à conserver']); }
    else { if (c.pl.includes(m)) acts.push(['plantation', 'Plantation']); if (c.ta.includes(m)) acts.push(['taille', 'Taille']); if (c.gr && c.gr.includes(m)) acts.push(['greffe', 'Greffe']); }
    if (acts.length) {
      const nb = new Date(now.getFullYear(), m, 0).getDate();
      const rows = acts.map(([a, l]) => {
        const days = []; for (let d = now.getDate(); d <= nb; d++) { const inf = Moon.info(new Date(now.getFullYear(), m - 1, d)); if (Moon.score(inf, a, isFruit(c) ? undefined : c.type).s >= 2) days.push(d); }
        return `<tr><td>${l}</td><td>${days.length ? days.join(', ') : 'aucun jour favorable d’ici la fin du mois'}</td></tr>`; }).join('');
      moon = `<h2>🌙 Jours lunaires favorables (${MOIS_NOMS[m - 1]})</h2><table class="cal" style="min-width:0"><tbody>${rows}</tbody></table>`;
    }
    return `<div class="btn-row"><button class="btn primary" data-act="plant-new" data-crop="${esc(c.id)}">➕ Ajouter à mon jardin</button>
      <button class="btn" data-act="print-crop" data-id="${esc(c.id)}">🖨️ Imprimer</button><button class="btn" data-act="sheet-close">Fermer</button></div>`
      + Views.ficheBody(c, false) + moon;
  },

  pest(id) {
    const p = Logic.pestById(id);
    if (!p) return '<p>Introuvable.</p>';
    return `<h1>${p.emoji} ${esc(p.nom)}</h1><p class="muted">${esc(p.cible)}</p>
      <h3>Signes</h3><p>${esc(p.signes)}</p>
      <h3>Prévention</h3><ul class="tip-list">${p.prevention.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>Traitements naturels</h3><ul class="tip-list">${p.traitements.map(t => `<li><b>${esc(t.nom)}</b> : ${esc(t.dose)}</li>`).join('')}</ul>
      <p class="small muted">Période : ${esc(p.quand)}</p>
      <div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  },

  daySheet(dateStr) {
    const d = Logic.parseYmd(dateStr);
    const inf = Moon.info(d);
    const rows = [['semis', 'feuille', '🥬 Semis feuilles'], ['semis', 'fruit', '🍅 Semis fruits'], ['semis', 'racine', '🥕 Semis racines'], ['semis', 'fleur', '🌸 Semis fleurs'],
      ['plantation', 'feuille', '🪴 Plantation'], ['taille', undefined, '✂️ Taille'], ['greffe', undefined, '🔗 Greffe'], ['recolte', undefined, '🧺 Récolte à conserver'], ['fertilisation', undefined, '🧪 Compost']]
      .map(([a, t, l]) => { const s = Moon.score(inf, a, t).s; return `<tr><td>${l}</td><td>${s >= 3 ? '✅✅ très favorable' : s >= 2 ? '✅ favorable' : s < 0 ? '⛔ à éviter' : '—'}</td></tr>`; }).join('');
    return `<h1>${inf.emoji} ${esc(cap1(Logic.fmtLong(d)))}</h1>
      <p><strong>${esc(inf.phase)}</strong> · ${inf.illum} % · lune ${inf.croissante ? 'croissante' : 'décroissante'}, ${inf.montante ? 'montante' : 'descendante'}<br>
      ${inf.typeEmoji} ${esc(inf.typeLabel)} (${esc(inf.constellation)}, élément ${esc(inf.element)})${inf.noeud ? '<br>⚠️ Nœud lunaire : éviter semis et plantations.' : ''}</p>
      <p class="muted small">${esc(Moon.conseilDuJour(inf))}</p>
      <table class="cal" style="min-width:0"><tbody>${rows}</tbody></table>
      <div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  },

  /* ================== JARDIN ================== */
  planSVG(g) {
    Shape.ensure(g);
    const gap = Math.min(2, Math.max(0.3, Number(g.allee) || 0.5));
    const pol = Shape.poly(g), bb = Shape.bbox(pol), W = Math.max(1, bb.x1), H = Math.max(1, bb.y1);
    const k = 320 / W;
    const modEm = (b, n) => [String((HYDRO_BY[b.mod] || {}).emoji || '💧').slice(0, 2)].concat((b.plants || []).map(p => { const cc = Logic.byId(p.cropId); return cc ? cc.emoji : ''; })).slice(0, n);
    const evOf = b => (typeof EV !== 'undefined' && !b.mod && EV.videAn(b, Layout.getYear())) ? (EV.enYear(b, Layout.getYear()) || (typeof PAIL !== 'undefined' && PAIL.enYear(b, Layout.getYear()) ? Object.assign({ pail: true }, PAIL.enYear(b, Layout.getYear())) : null)) : null;
    const emojisOf = (b, n) => b.mod ? modEm(b, n) : evOf(b) ? (evOf(b).pail ? [evOf(b).emoji] : [evOf(b).emoji, '🌱']) : (b.cultures || []).filter(c => Layout.yearOf(c) === Layout.getYear()).slice(0, n).map(c => { const cc = Logic.byId(c.cropId); return cc ? cc.emoji : ''; });
    const short = b => b.mod ? ({ bassin: 'Bassin', media: 'Aquap.', nft: 'NFT', dwc: 'Radeau', kratky: 'Kratky', tour: 'Tour', spirale: 'Spirale', butte: 'Butte', pyramide: 'Pyram.', totem: 'Totem', tipi: 'Tipi', mare: 'Mare', haie: 'Haie', treille: 'Treille', verger: 'Verger', tunnel: 'Tunnel', 'serre-adossee': 'Serre', chassis: 'Châssis' })[b.mod] : esc(String(b.nom).split(' · ')[0].replace('Planche ', ''));
    // planches hors du terrain : rangées sous le plan
    const hors = (g.planches || []).concat(g.modules || []).filter(b => b.hors);
    let hx = 0, hy = H + gap, hrow = 0; const horsPos = [];
    for (const b of hors) { const [ex, ey] = [Math.min(b.largeur, W), b.longueur]; if (hx + ex > W + 0.001 && hx > 0) { hx = 0; hy += hrow + gap; hrow = 0; } horsPos.push({ b, x: hx, y: hy, w: ex, h: ey }); hx += ex + gap; hrow = Math.max(hrow, ey); }
    const totalH = hors.length ? hy + hrow + gap : H;
    const svgH = totalH * k + 18;
    const outline = pol.map(p => `${(p[0] * k).toFixed(1)},${(p[1] * k).toFixed(1)}`).join(' ');
    let s = `<svg class="plan" viewBox="0 0 320 ${svgH.toFixed(1)}" role="img" aria-label="Plan du jardin"><polygon points="${outline}" fill="#e9dcc0" stroke="#8a9a80" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    const bedSvg = (b, x, y, w, h, rot, isHors) => {
      const large = b.largeur > 1.45 && b.type !== 'carre' && !b.mod;
      const irr = (b.arrosage === 'oya' || b.arrosage === 'goutte');
      const px = x * k, py = y * k;
      const body = `<rect x="0" y="0" width="${(b.largeur * k).toFixed(1)}" height="${(b.longueur * k).toFixed(1)}" rx="4" fill="${b.mod ? (HYDRO_BY[b.mod].kind === 'perma' ? '#ffe9b0' : HYDRO_BY[b.mod].kind === 'serre' ? '#b2dfdb' : '#b3e5fc') : evOf(b) ? (evOf(b).pail ? '#e8cf7c' : '#e6ee9c') : b.type === 'carre' ? '#c5e1a5' : '#a5d6a7'}" fill-opacity=".9" stroke="${isHors ? '#c62828' : (large ? '#e65100' : b.mod ? (HYDRO_BY[b.mod].kind === 'perma' ? '#ef6c00' : '#0277bd') : '#2e7d32')}" stroke-width="${large || isHors ? 2 : 1}"${isHors ? ' stroke-dasharray="5 3"' : ''}/>${b.type === 'carre' ? `<line x1="${(b.largeur * k / 2).toFixed(1)}" y1="0" x2="${(b.largeur * k / 2).toFixed(1)}" y2="${(b.longueur * k).toFixed(1)}" stroke="#7cb342" stroke-width=".6"/><line x1="0" y1="${(b.longueur * k / 2).toFixed(1)}" x2="${(b.largeur * k).toFixed(1)}" y2="${(b.longueur * k / 2).toFixed(1)}" stroke="#7cb342" stroke-width=".6"/>` : ''}${irr && !isHors ? Irrig.overlay(Irrig.plan(b, g, b.arrosage), 0, 0, k, true) : ''}`;
      const tr = rot === 90 ? `matrix(0 -1 1 0 ${px.toFixed(1)} ${(py + b.largeur * k).toFixed(1)})` : `translate(${px.toFixed(1)} ${py.toFixed(1)})`;
      const narrow = Math.min(w, h) * k < 58, em = emojisOf(b, narrow ? 4 : 6);
      const lab = narrow
        ? `<text x="${(px + 2).toFixed(1)}" y="${(py + 10).toFixed(1)}" font-size="8" fill="#14340f">${short(b)}</text>${em.slice(0, Math.max(1, Math.floor((h * k - 12) / 12))).map((e, i) => `<text x="${(px + 2).toFixed(1)}" y="${(py + 24 + i * 12).toFixed(1)}" font-size="10">${e}</text>`).join('')}`
        : `<text x="${(px + 4).toFixed(1)}" y="${(py + 13).toFixed(1)}" font-size="10" fill="#14340f">${esc(b.nom)}</text><text x="${(px + 4).toFixed(1)}" y="${(py + 28).toFixed(1)}" font-size="13">${em.join('')}</text>`;
      return `<g data-act="bed-goto" data-bid="${esc(b.id)}" style="cursor:pointer"><g transform="${tr}">${body}</g>${lab}</g>`;
    };
    for (const b of (g.planches || []).concat(g.modules || [])) { if (b.hors) continue; const [ex, ey] = Shape.extent(b); s += bedSvg(b, b.x, b.y, ex, ey, b.rot || 0, false); }
    for (const p of horsPos) s += bedSvg(p.b, p.x, p.y, p.w, p.h, 0, true);
    if (hors.length) s += `<text x="2" y="${((H + gap) * k - 3).toFixed(1)}" font-size="9" fill="#c62828">⚠ Hors terrain (pas de place) :</text>`;
    s += `<text x="6" y="${(totalH * k + 12).toFixed(1)}" font-size="9" fill="#5d4037">Allées : ${Math.round(gap * 100)} cm (fond beige) · cadre orange : planche trop large pour récolter sans marcher dessus</text>`;
    return s + '</svg>';
  },

  garden(UI) {
    const st = Store.get(); const n = st.settings.foyer;
    let h = '<h1>Mon jardin virtuel</h1>';
    if (!st.jardins.length) {
      h += `<div class="card"><p>Créez votre jardin pour y noter vos planches, vos semis et plantations. L’application calcule la récolte, vous rappelle les gestes (éclaircir, butter, arroser…) et vous envoie une alerte chaque jour.</p>
        <div class="btn-row"><button class="btn primary" data-act="garden-new">➕ Créer mon jardin</button><button class="btn" data-act="plan-type">📐 Générer un jardin type pour ${n} pers.</button></div></div>`;
    } else {
      const g = st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0];
      UI.gardenId = g.id; Layout.setYear(UI.gardenYear || new Date().getFullYear());
      if (st.jardins.length > 1) h += `<div class="chips">${st.jardins.map(j => `<span class="chip ${j.id === g.id ? 'active' : ''}" data-act="garden-select" data-id="${esc(j.id)}">${esc(j.nom)}</span>`).join('')}</div>`;
      h += `<div class="card"><strong>${esc(g.nom)}</strong> <span class="muted small">· ${Shape.FORMES[g.forme] || 'rectangle'} · ${num(g.largeur)} × ${num(g.longueur)} m (${num(Shape.surface(g))} m²)</span>${Views.planSVG(g)}${Views.horsAlerte(g)}
        <div class="btn-row"><button class="btn primary small" data-act="bed-new" data-gid="${esc(g.id)}">➕ Planche</button>
        <button class="btn small" data-act="garden-edit" data-gid="${esc(g.id)}">✏️ Modifier</button><button class="btn small" data-act="print-garden" data-gid="${esc(g.id)}">🖨️ Imprimer</button>
        <button class="btn small" data-act="garden-new">Nouveau jardin</button><button class="btn small danger" data-act="garden-del" data-id="${esc(g.id)}">Supprimer</button></div></div>`;
      const today = new Date(); const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
      const upcoming = Logic.tachesJardin({ jardins: [g], settings: st.settings, faits: st.faits }, Logic.addDays(t0, -7), Logic.addDays(t0, 14), false);
      if (upcoming.length) h += `<h2>📌 Prochaines tâches (14 jours)</h2><div class="card"><ul class="list">${upcoming.slice(0, 12).map(t => `<li class="task"><input type="checkbox" data-act="task-done" data-key="${esc(t.key)}"><div class="grow"><strong>${esc(t.title)}</strong> <span class="muted small">· ${esc(Logic.fmtShort(t.date))}</span><div class="small">${esc(t.detail)}</div></div></li>`).join('')}</ul></div>`;
      h += '<h2>🧱 Planches</h2>' + Views.yearChips(g, UI);
      if (!(g.planches || []).length) h += '<div class="card"><p class="muted">Aucune planche. Ajoutez-en une pour y noter vos cultures.</p></div>';
      for (const b of g.planches || []) h += `<div class="bed-anchor" id="bed-${esc(b.id)}">${Views.bedCard(g, b, UI)}</div>`;
      h += Views.arrosageResume(g);
    }
    const tot = Logic.totaux(n); const grp = Logic.parGroupe(n);
    h += `<h2>🏡 Autosuffisance pour ${n} personnes</h2><div class="card">
      <p>Pour couvrir l’essentiel des besoins en légumes (≈ ${tot.kgLegumes} kg/an), prévoir environ <strong>${tot.surfaceLegumes} m²</strong> de potager (hors allées, soit ~${Math.round(tot.surfaceLegumes * 1.4)} m² avec les allées), et <strong>${tot.nbArbres} arbres et petits fruitiers</strong> (≈ ${tot.kgFruits} kg de fruits).</p>
      ${['A', 'B', 'C', 'D'].map(k => `<div class="small" style="margin:6px 0"><strong>${esc(GROUPES_NOMS[k])}</strong> : ${grp[k].surface} m²<div class="bar"><i style="width:${Math.min(100, grp[k].surface / tot.surfaceLegumes * 100 * 2)}%"></i></div></div>`).join('')}
      <div class="btn-row"><button class="btn" data-act="plan-show">📋 Détail par culture</button><button class="btn" data-act="plan-type">📐 Jardin type</button><button class="btn" data-act="print-plan">🖨️ Imprimer</button></div></div>`;
    return h;
  },

  gardenForm() {
    return `<h1>Nouveau jardin</h1><form data-form="garden">
      <label>Nom</label><input name="nom" value="Mon potager" required maxlength="40">
      <label>Largeur (m)</label><input name="largeur" type="number" step="0.1" min="1" max="500" value="10" required>
      <label>Longueur (m)</label><input name="longueur" type="number" step="0.1" min="1" max="500" value="20" required>
      <div class="btn-row"><button class="btn primary" type="submit">Créer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },

  bedForm(gid) {
    const TYPES = [['planche', '🟩 Planche (rectangle long)', 1.2, 5], ['carre', '🔲 Carré potager (1,2 × 1,2 m)', 1.2, 1.2]]
      .concat(['butte', 'spirale', 'pyramide', 'totem', 'tipi'].map(id => HYDRO_BY[id]).filter(Boolean).map(m => [m.id, `${m.emoji} ${m.nom}`, m.w, m.l]));
    return `<h1>Nouvelle planche</h1><form data-form="bed"><input type="hidden" name="gid" value="${esc(gid)}">
      <label>Type de culture</label><select name="type" data-act="bed-type">${TYPES.map(t => `<option value="${t[0]}" data-w="${t[2]}" data-l="${t[3]}">${t[1]}</option>`).join('')}<option value="autre" data-w="" data-l="">➕ Autre style (voir tous les styles…)</option></select>
      <p class="hint" id="bed-type-hint">Planche : rectangle long, cultures en rangs. Carré : petit carré divisé en cases. Butte, spirale, pyramide, totem, tipi : structures permaculture, placées automatiquement sur le terrain avec plan et fiche de fabrication.</p>
      <div id="bed-dims"><label>Nom</label><input name="nom" value="Planche 1" maxlength="40">
      <label>Largeur (m)</label><input name="largeur" type="number" step="0.1" min="0.3" max="100" value="1.2">
      <label>Longueur (m)</label><input name="longueur" type="number" step="0.1" min="0.3" max="200" value="5"></div>
      <div class="btn-row"><button class="btn primary" type="submit">Ajouter</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },

  plantingHint(cropId, mode, dateStr, gid, bid) {
    const c = Logic.byId(cropId); if (!c || !dateStr) return '';
    let t = '';
    if (isFruit(c)) t = `${c.prod1}. Taille : ${rangeText(c.ta)}.`;
    else { const j = Logic.joursRecolte(c, mode); if (j) t = `Première récolte vers le ${Logic.fmtLong(Logic.addDays(Logic.parseYmd(dateStr), j))} (environ ${j} jours).`; }
    let h = esc(t);
    const g = Store.get().jardins.find(x => x.id === gid); const b = g && g.planches.find(x => x.id === bid);
    if (b) {
      const yr = Number(String(dateStr).slice(0, 4)) || Layout.getYear();
      const comp = Logic.compatBed({ cultures: Layout.ofYear(b, yr) }, cropId);
      const names = arr => arr.map(x => x.emoji + ' ' + esc(x.nom.split(' (')[0])).join(', ');
      if (comp.mauvais.length) h += `<br>⚠️ <b>Mauvais voisinage dans cette planche :</b> ${names(comp.mauvais)}. Choisissez une autre planche.`;
      if (comp.bons.length) h += `<br>✅ Bon voisinage avec : ${names(comp.bons)}.`;
      const recent = Rotation.famillesRecentes(b, yr)[c.famille];
      if (recent) h += `<br>🔄 <b>Rotation :</b> la famille des ${esc(c.famille)} a déjà été cultivée dans cette planche en ${Math.max(...recent.map(x => x.annee))}. Mieux vaut une autre planche (retour possible au bout de 3 ans).`;
      if (!comp.mauvais.length && !comp.bons.length && (Layout.ofYear(b, yr)).length) h += '<br>➖ Aucune interaction notable avec les cultures déjà présentes.';
    }
    const amis = Rel.amis(c.id).slice(0, 5).map(x => x.emoji + ' ' + esc(x.nom.split(' (')[0]));
    if (amis.length) h += `<br>💡 Bons compagnons à ajouter : ${amis.join(', ')}.`;
    return h;
  },

  plantingForm(opts) {
    const st = Store.get();
    if (!st.jardins.length) return '<h1>Aucun jardin</h1><p>Créez d’abord un jardin virtuel et une planche.</p><div class="btn-row"><button class="btn primary" data-act="garden-new">Créer mon jardin</button></div>';
    const g = st.jardins.find(x => x.id === opts.gid) || st.jardins.find(x => x.id === (opts.currentGid)) || st.jardins[0];
    if (!(g.planches || []).length) return `<h1>Aucune planche</h1><p>Ajoutez une planche à « ${esc(g.nom)} » avant d’y noter une culture.</p><div class="btn-row"><button class="btn primary" data-act="bed-new" data-gid="${esc(g.id)}">Ajouter une planche</button></div>`;
    const bid = opts.bid || g.planches[0].id;
    const m = new Date().getMonth() + 1;
    const crop = Logic.byId(opts.crop) || CROPS[0];
    const mode = isFruit(crop) ? 'plantation' : (crop.pl.includes(m) || !crop.st.concat(crop.sa).includes(m) && crop.pl.length ? 'plantation' : 'semis');
    /* ⭐ = compatible avec les plantes déjà dans la planche, ⛔ = à éviter à côté d'elles */
    const bedNow = g.planches.find(x => x.id === bid) || g.planches[0];
    const hasPlants = (bedNow.cultures || []).length > 0;
    const compat = new Map(CROPS.concat(FRUITS).map(c => { const r = Logic.compatBed(bedNow, c.id); return [c.id, r.mauvais.length ? '-' : r.bons.length ? '+' : '0']; }));
    const flt = c => !(opts.only && hasPlants) || compat.get(c.id) === '+' || c.id === crop.id;
    const mark = c => !hasPlants ? '' : compat.get(c.id) === '+' ? '⭐ ' : compat.get(c.id) === '-' ? '⛔ ' : '';
    const opt = c => `<option value="${esc(c.id)}" ${c.id === crop.id ? 'selected' : ''}>${mark(c)}${c.emoji} ${esc(c.nom)}</option>`;
    const today = Views.defaultDate();
    return `<h1>Ajouter une culture</h1><form data-form="planting">
      <label>Jardin</label><select name="gid" data-act="planting-garden">${st.jardins.map(j => `<option value="${esc(j.id)}" ${j.id === g.id ? 'selected' : ''}>${esc(j.nom)}</option>`).join('')}</select>
      <label>Planche</label><select name="bid" id="plant-bid">${g.planches.map(b => `<option value="${esc(b.id)}" ${b.id === bid ? 'selected' : ''}>${esc(b.nom)}</option>`).join('')}</select>
      <label>Culture</label><select name="crop"><optgroup label="Légumes">${CROPS.filter(c => c.cat === 'legume').filter(flt).map(opt).join('')}</optgroup>
        <optgroup label="Aromatiques">${CROPS.filter(c => c.cat === 'aromatique').filter(flt).map(opt).join('')}</optgroup><optgroup label="Fleurs et plantes compagnes">${CROPS.filter(c => c.cat === 'compagne' && !c.deco).filter(flt).map(opt).join('')}</optgroup><optgroup label="Fleurs d’ornement">${CROPS.filter(c => c.deco).filter(flt).map(opt).join('')}</optgroup><optgroup label="Arbres et petits fruits">${FRUITS.filter(flt).map(opt).join('')}</optgroup></select>
      ${hasPlants ? `<label class="pick" style="margin:4px 0 !important"><input type="checkbox" name="only" ${opts.only ? 'checked' : ''}> Ne proposer que les plantes compatibles avec la planche</label><p class="small muted">⭐ compatible avec ${[...new Set((bedNow.cultures || []).map(p => { const c = Logic.byId(p.cropId); return c ? c.nom.split(' (')[0] : ''; }))].filter(Boolean).slice(0, 4).join(', ')} · ⛔ à éviter à côté.</p>` : ''}
      <label>Opération</label><select name="mode"><option value="semis" ${mode === 'semis' ? 'selected' : ''}>Semis</option><option value="plantation" ${mode === 'plantation' ? 'selected' : ''}>Plantation / repiquage</option></select>
      <label>Date</label><input name="date" type="date" value="${today}" required>
      <label>Quantité (facultatif)</label><input name="qte" placeholder="ex. 12 pieds, 2 rangs" maxlength="40">
      <label>Note (facultatif)</label><input name="note" placeholder="variété, remarque…" maxlength="80">
      <p class="small muted" id="plant-hint">${Views.plantingHint(crop.id, mode, today, g.id, bid)}</p>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
  },

  planDetail() {
    const n = Store.get().settings.foyer; const tot = Logic.totaux(n);
    let h = `<h1>Plan d’autosuffisance</h1><p class="muted">Pour ${n} personne${n > 1 ? 's' : ''}. Rendements moyens en culture naturelle.</p>
      <div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr><th style="text-align:left">Légume</th><th>kg/an</th><th>m²</th></tr></thead><tbody>`;
    for (const c of CROPS) { const b = Logic.besoinCulture(c, n); h += `<tr><td style="text-align:left">${c.emoji} ${esc(c.nom)}</td><td>${num(b.kg)}</td><td>${num(b.surface)}</td></tr>`; }
    h += `<tr><th style="text-align:left">Total</th><th>${tot.kgLegumes}</th><th>${tot.surfaceLegumes}</th></tr></tbody></table></div>
      <h3>Verger</h3><div class="cal-wrap"><table class="cal" style="min-width:0"><thead><tr><th style="text-align:left">Fruitier</th><th>Pieds</th><th>kg/an</th></tr></thead><tbody>`;
    for (const f of FRUITS) { const b = Logic.besoinFruit(f, n); h += `<tr><td style="text-align:left">${f.emoji} ${esc(f.nom)}</td><td>${b.nb}</td><td>${b.kg}</td></tr>`; }
    h += `<tr><th style="text-align:left">Total</th><th>${tot.nbArbres}</th><th>${tot.kgFruits}</th></tr></tbody></table></div>
      <div class="btn-row"><button class="btn" data-act="print-plan">🖨️ Imprimer</button><button class="btn" data-act="sheet-close">Fermer</button></div>`;
    return h;
  },

  /* ================== SOINS ================== */
  care(UI) {
    const tabs = [['fertiliser', '🧪 Fertiliser'], ['traiter', '🛡️ Traiter'], ['recettes', '🧴 Recettes'], ['rotation', '🔄 Rotation'], ['engrais', '🌾 Engrais verts'], ['graines', '🌰 Graines'], ['conserver', '🫙 Conserver'], ['tisanes', '🍵 Tisanes'], ['soigner', '🩺 Me soigner'], ['etiquettes', '🏷️ Étiquettes'], ['eau', '💧 Aquaculture et hydroculture']];
    let h = `<h1>Jardiner au naturel</h1><div class="chips">${tabs.map(([v, l]) => `<span class="chip ${UI.careTab === v ? 'active' : ''}" data-act="care-tab" data-v="${v}">${l}</span>`).join('')}</div>`;
    if (UI.careTab === 'fertiliser') {
      h += '<p class="muted small">Nourrir le sol plutôt que la plante : un sol vivant, couvert et riche en humus demande peu d’intrants.</p>';
      h += FERTILISANTS.map(f => `<details><summary>${f.emoji} ${esc(f.nom)}</summary><p>${esc(f.quoi)}</p><ul class="tip-list">${f.comment.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="small muted">Quand : ${esc(f.quand)}</p></details>`).join('');
    } else if (UI.careTab === 'traiter') {
      h += `<p class="muted small">Prévenir d’abord (rotation, associations, auxiliaires, paillage), traiter ensuite avec des produits naturels autorisés en agriculture biologique.</p>
        <input type="search" data-bind="pq" placeholder="Rechercher un parasite ou une plante…" value="${esc(UI.pq)}" aria-label="Rechercher"><br><br><div id="pest-list">${Views.pestList(UI)}</div>`;
    } else if (UI.careTab === 'recettes') {
      h += '<p class="muted small">Préparations simples à faire soi-même ou à acheter en version bio. Porter gants et lunettes, ne pas traiter en pleine floraison ni en plein soleil.</p>';
      h += RECETTES.map(r => `<details><summary>${r.emoji} ${esc(r.nom)}</summary><p>${esc(r.usage)}</p><ul class="tip-list">${r.prep.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="small muted">${esc(r.precautions)}</p></details>`).join('');
    } else if (UI.careTab === 'rotation') {
      h += `<div class="card"><p>${esc(ROTATION.intro)}</p>${['A', 'B', 'C', 'D'].map(k => `<p><strong>${k} · ${esc(ROTATION.groupes[k].nom)}</strong><br>${esc(ROTATION.groupes[k].desc)}</p>`).join('')}<p class="small muted">${esc(ROTATION.ordre)}</p></div>
        <h2>🤝 Associations utiles</h2>${ASSOCIATIONS.map(a => `<details><summary>${esc(a.a)}</summary><p>${esc(a.pourquoi)}</p></details>`).join('')}`;
    } else if (UI.careTab === 'graines') {
      h += Views.graines(UI);
    } else if (UI.careTab === 'conserver') {
      h += Views.conserver(UI);
    } else if (UI.careTab === 'tisanes') {
      h += '<h2>🍵 Tisanes et infusions</h2>' + Views.tisanesGuide();
    } else if (UI.careTab === 'soigner') {
      h += '<h2>🩺 Me soigner</h2>' + Views.soignerGuide(UI);
    } else if (UI.careTab === 'etiquettes') {
      h += Views.etiquettes(UI);
    } else if (UI.careTab === 'eau') {
      h += '<h2>💧 Aquaculture et hydroculture</h2>' + Views.eauGuide();
    } else {
      h += '<p class="muted small">Les engrais verts couvrent le sol, étouffent les mauvaises herbes, nourrissent la vie du sol et fixent l’azote.</p>';
      h += ENGRAIS_VERTS.map(e => `<div class="card tight"><strong>${esc(e.nom)}</strong><div class="small">Semis : ${esc(rangeText(e.sem))} · ${esc(e.duree)}</div><div class="small muted">${esc(e.note)}</div></div>`).join('');
    }
    return h;
  },

  pestList(UI) {
    const q = (UI.pq || '').trim().toLowerCase();
    const list = PESTS.filter(p => !q || p.nom.toLowerCase().includes(q) || p.cible.toLowerCase().includes(q));
    if (!list.length) return '<p class="muted">Aucun résultat.</p>';
    return '<div class="card"><ul class="list">' + list.map(p => `<li class="item" data-act="pest" data-id="${esc(p.id)}"><div class="emoji">${p.emoji}</div><div class="grow"><div class="title">${esc(p.nom)}</div><div class="sub">${esc(p.cible)}</div></div></li>`).join('') + '</ul></div>';
  },

  /* ================== RÉGLAGES ================== */
  settings() {
    const s = Store.get().settings;
    const hh = `${String(s.heure).padStart(2, '0')}:${String(s.minute).padStart(2, '0')}`;
    return `<h1>Réglages</h1><form data-form="settings">
      <label>Nombre de personnes dans le foyer</label><input name="foyer" type="number" min="1" max="20" value="${s.foyer}">
      <div class="switch"><span>🔔 Alertes quotidiennes</span><input name="notifications" type="checkbox" ${s.notifications ? 'checked' : ''}></div>
      <label>Heure de l’alerte</label><input name="heure" type="time" value="${hh}">
      <div class="switch"><span>💧 Rappels d’arrosage</span><input name="alerteArrosage" type="checkbox" ${s.alerteArrosage ? 'checked' : ''}></div>
      <div class="switch"><span>🌙 Infos lunaires dans l’alerte</span><input name="alerteLune" type="checkbox" ${s.alerteLune ? 'checked' : ''}></div>
      <div class="btn-row"><button class="btn primary" type="submit">Enregistrer</button><button class="btn" type="button" data-act="notif-test">Tester une alerte</button></div></form>
      <h2>Sauvegarde</h2><p class="small muted">Pour passer de l’ordinateur au téléphone : « Enregistrer un fichier de sauvegarde », envoyez-le-vous (mail, messagerie, Drive), puis « Charger un fichier » sur l’autre appareil. Le jardin de l’appareil est remplacé (une copie de secours est gardée).</p><div class="btn-row"><button class="btn primary" data-act="data-file-save">💾 Enregistrer un fichier de sauvegarde</button><label class="btn" style="cursor:pointer">📂 Charger un fichier<input id="import-file" type="file" accept=".json,application/json,text/plain" hidden></label><button class="btn" data-act="data-export">📤 Copier le texte</button><button class="btn" data-act="data-import">📥 Coller le texte</button><button class="btn danger" data-act="data-reset">Tout effacer</button></div>
      <h2>Partager avec la famille</h2><p class="small muted">Chacun a son propre jardin : vos données restent sur l’appareil de chacun et ne sont jamais envoyées ni écrasées par les autres. Les améliorations arrivent automatiquement dès que l’application est ouverte avec internet, sans rien perdre. Pensez à « Copier mes données » de temps en temps comme sauvegarde.</p>
      <div class="btn-row"><button class="btn" data-act="share-app">🔗 Envoyer le lien de l’application</button>${Store.hasBackup() ? '<button class="btn" data-act="restore-backup">♻️ Restaurer la copie de secours</button>' : ''}</div>
      <h2>À propos</h2><p class="small muted">Calendrier basé sur les pratiques courantes de jardinage en climat tempéré / océanique (France). Adaptez les dates à votre région et à la météo de l’année.
      Le jardinage lunaire est une tradition (calendrier lunaire, biodynamie) : son influence n’est pas démontrée scientifiquement. Ici, les recommandations de saison restent la référence et la lune sert de repère complémentaire.
      Les calculs de lune sont approchés. Pour tout produit de traitement du commerce, suivre l’étiquette et la réglementation en vigueur.</p>
      <div class="btn-row"><button class="btn" data-act="sheet-close">Fermer</button></div>`;
  },

  importForm() {
    return `<h1>Importer</h1><p class="small muted">Collez ici la sauvegarde copiée précédemment.</p><label class="btn" style="cursor:pointer;display:inline-block;margin-bottom:8px">📂 Choisir un fichier de sauvegarde<input id="import-file" type="file" accept=".json,application/json,text/plain" hidden></label><textarea id="import-text" rows="8" placeholder='{"settings": …}'></textarea>
      <div class="btn-row"><button class="btn primary" data-act="data-import-go">Importer</button><button class="btn" data-act="sheet-close">Annuler</button></div>`;
  },

  /* ================== IMPRESSION ================== */
  printFooter() { return `<div class="foot">Mon Potager Familial · ${esc(Logic.fmtLong(new Date()))} · Calendrier indicatif (climat tempéré). Lune : repère traditionnel.</div>`; },

  printCrop(id) {
    const c = Logic.byId(id);
    return `<div class="sheet-page"><h1>${c.emoji} ${esc(c.nom)}</h1>${Views.ficheBody(c, true)}${Views.printFooter()}</div>`;
  },

  printMonth(y, m) {
    const mo = MONTHS[m - 1]; const act = Logic.actionsDuMois(m);
    const names = arr => arr.length ? arr.map(c => `${c.emoji} ${esc(c.nom)}`).join(' · ') : '—';
    const ul = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const nb = new Date(y, m, 0).getDate();
    const infos = []; for (let d = 1; d <= nb; d++) infos.push(Moon.info(new Date(y, m - 1, d)));
    const fav = (a, t) => infos.filter(i => Moon.score(i, a, t).s >= 2).map(i => i.date.getDate()).join(', ') || '—';
    const moon = infos.filter(i => [0, 2, 4, 6].includes(i.phaseIdx)).filter((i, k, arr) => k === 0 || arr[k - 1].phaseIdx !== i.phaseIdx).map(i => `${i.emoji} ${i.date.getDate()}`).join('  ');
    return `<div class="sheet-page"><h1>${mo.emoji} ${cap1(MOIS_NOMS[m - 1])} ${y} — ${esc(mo.titre)}</h1><p>${esc(mo.resume)}</p>
      <h2>Potager</h2><table><tr><th style="width:26%">Semis sous abri</th><td>${names(act.semisAbri)}</td></tr><tr><th>Semis pleine terre</th><td>${names(act.semisTerre)}</td></tr>
      <tr><th>Plantations</th><td>${names(act.plantation)}</td></tr><tr><th>Récoltes</th><td>${names(act.recolte)}</td></tr></table>${ul(mo.potager)}
      <h2>Verger</h2><table><tr><th style="width:26%">Plantation</th><td>${names(act.plantationFruit)}</td></tr><tr><th>Taille</th><td>${names(act.tailleFruit)}</td></tr><tr><th>Récolte</th><td>${names(act.recolteFruit)}</td></tr></table>${ul(mo.verger)}
      <div class="two"><div class="box"><h2>Sol et fertilisation</h2>${ul(mo.sol)}</div><div class="box"><h2>Traitements naturels</h2>${ul(mo.traitements)}</div></div>
      <h2>Entretien</h2>${ul(mo.entretien)}<h2>Permaculture</h2>${ul(PERMA_MOIS[m - 1])}
      <h2>Lune ${esc(MOIS_NOMS[m - 1])}</h2><p>${moon}</p><table><tr><th style="width:30%">Semis feuilles</th><td>${fav('semis', 'feuille')}</td></tr><tr><th>Semis fruits</th><td>${fav('semis', 'fruit')}</td></tr>
      <tr><th>Semis racines</th><td>${fav('semis', 'racine')}</td></tr><tr><th>Semis fleurs</th><td>${fav('semis', 'fleur')}</td></tr><tr><th>Taille</th><td>${fav('taille')}</td></tr>
      <tr><th>Greffe</th><td>${fav('greffe')}</td></tr><tr><th>À éviter (nœuds)</th><td>${infos.filter(i => i.noeud).map(i => i.date.getDate()).join(', ') || '—'}</td></tr></table>${Views.printFooter()}</div>`;
  },

  printAnnual(year) {
    const tbl = (list, kind) => {
      let h = '<table style="font-size:9px"><tr><th style="text-align:left">Culture</th>' + LETTRES.map(l => `<th style="text-align:center;width:6%">${l}</th>`).join('') + '</tr>';
      for (const c of list) {
        h += `<tr><td>${c.emoji} ${esc(c.nom)}</td>`;
        for (let m = 1; m <= 12; m++) {
          let t = '', cl = '';
          if (kind === 'fruit') { if (c.re.includes(m)) { t = 'R'; cl = 're'; } else if (c.pl.includes(m)) { t = 'P'; cl = 'pl'; } else if (c.ta.includes(m)) { t = 'T'; cl = 'ta'; } else if (c.gr && c.gr.includes(m)) { t = 'G'; cl = 'gr'; } }
          else { if (c.re.includes(m)) { t = 'R'; cl = 're'; } else if (c.pl.includes(m)) { t = 'P'; cl = 'pl'; } else if (c.st.includes(m)) { t = 'S'; cl = 'st'; } else if (c.sa.includes(m)) { t = 'A'; cl = 'sa'; } }
          const col = { re: '#ecc1d3', pl: '#f8d9a5', st: '#c8e6c4', sa: '#bfe0f5', ta: '#d8dadf', gr: '#d8d3f0' }[cl];
          h += `<td style="text-align:center;${col ? 'background:' + col : ''}">${t}</td>`;
        }
        h += '</tr>';
      }
      return h + '</table>';
    };
    return `<div class="sheet-page"><h1>🌱 Calendrier du potager ${year}</h1><p style="font-size:10px">A = semis sous abri · S = semis pleine terre · P = plantation · R = récolte</p>${tbl(CROPS, 'legume')}${Views.printFooter()}</div>
      <div class="sheet-page"><h1>🍎 Calendrier du verger ${year}</h1><p style="font-size:10px">P = plantation · T = taille · R = récolte · G = greffe</p>${tbl(FRUITS, 'fruit')}
      <h2>Rotation des cultures</h2><p>${esc(ROTATION.intro)}</p><p>${esc(ROTATION.ordre)}</p>${Views.printFooter()}</div>`;
  },

  printPlan() {
    const n = Store.get().settings.foyer; const tot = Logic.totaux(n);
    let h = `<div class="sheet-page"><h1>🏡 Plan d’autosuffisance — ${n} personne${n > 1 ? 's' : ''}</h1>
      <p>Environ <b>${tot.surfaceLegumes} m²</b> de potager (hors allées), ${tot.nbArbres} arbres et petits fruitiers, pour ≈ ${tot.kgLegumes} kg de légumes et ${tot.kgFruits} kg de fruits par an.</p>
      <table><tr><th>Légume</th><th>kg/an</th><th>m²</th><th>Rotation</th></tr>`;
    for (const c of CROPS) { const b = Logic.besoinCulture(c, n); h += `<tr><td>${c.emoji} ${esc(c.nom)}</td><td>${num(b.kg)}</td><td>${num(b.surface)}</td><td>${c.rot}</td></tr>`; }
    h += `<tr><th>Total</th><th>${tot.kgLegumes}</th><th>${tot.surfaceLegumes}</th><th></th></tr></table>
      <h2>Verger</h2><table><tr><th>Fruitier</th><th>Pieds</th><th>kg/an</th></tr>`;
    for (const f of FRUITS) { const b = Logic.besoinFruit(f, n); h += `<tr><td>${f.emoji} ${esc(f.nom)}</td><td>${b.nb}</td><td>${b.kg}</td></tr>`; }
    return h + `<tr><th>Total</th><th>${tot.nbArbres}</th><th>${tot.kgFruits}</th></tr></table>${Views.printFooter()}</div>`;
  }
};

const TYPE_LEGEND = '🥕 racine · 🥬 feuille · 🌸 fleur · 🍅 fruit · ⚠️ nœud lunaire.';
