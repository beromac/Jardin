/* Onglets « Mon verger » et « Sous serres » dans Mon jardin ; serres, tunnels et châssis comme modules du jardin. */
HYDRO_KINDS.serre = 'Sous abri';
STYLES.push(
  { id: 'tunnel', nom: 'Tunnel maraîcher (serre froide)', emoji: '🏠', kind: 'serre', w: 3, l: 6, cap: 24, maxp: 6, schema: 'tunnel2d', fab: 'tunnel-maraicher',
    plantes: ['tomate', 'poivron', 'aubergine', 'concombre', 'basilic', 'haricot-vert', 'patate-douce', 'courgette', 'salade'],
    resume: 'Un tunnel de 3 × 6 m en arceaux et bâche : de 3 à 5 °C de plus que dehors. Tomates, poivrons, aubergines et concombres donnent bien plus tôt et plus tard, et les salades d’hiver passent le gel.',
    eau: '', energie: 'Aucune (solaire)', cout: '300 à 900 €',
    avantages: ['Saison allongée de 4 à 8 semaines au printemps et à l’automne', 'Protège de la pluie : moins de mildiou sur tomates', 'Récoltes de salades et de légumes-feuilles en hiver'],
    limites: ['Aérer chaque jour dès les premiers beaux jours', 'Chaleur excessive en été : ombrer ou ouvrir les portes', 'La bâche vieillit en 5 à 8 ans'],
    entretien: ['Février-mars : semer et planter les légumes-fruits primeurs', 'Avril-mai : aérer chaque jour, pailler et arroser au pied', 'Été : ombrer et ouvrir portes et côtés', 'Automne : semer mâche, épinards et salades d’hiver'] },
  { id: 'serre-adossee', nom: 'Serre adossée (contre un mur)', emoji: '🏡', kind: 'serre', w: 2, l: 4, cap: 8, maxp: 5, schema: 'serreAdossee2d', fab: 'serre-adossee',
    plantes: ['tomate', 'poivron', 'aubergine', 'concombre', 'basilic', 'citronnier', 'figuier', 'vigne'],
    resume: 'Une serre vitrée de 2 × 4 m adossée à un mur orienté sud : le mur stocke la chaleur du jour et la rend la nuit. Idéale pour agrumes en pots, tomates précoces et semis.',
    eau: '', energie: 'Aucune (solaire)', cout: '400 à 1 500 €',
    avantages: ['Le mur garde la chaleur : on gagne 3 à 6 °C la nuit', 'Peut abriter citronnier, oranger, figuier en pot l’hiver', 'Plus solide au vent qu’un tunnel'],
    limites: ['Demande un mur sud ou sud-est dégagé', 'Aération haute et basse indispensable', 'Coût plus élevé qu’un tunnel'],
    entretien: ['Hiver : rentrer les agrumes, hors gel et lumineux', 'Printemps : semis chauffés par le soleil, durcir les plants avant de sortir', 'Été : ombrer, aérer, arroser le matin', 'Automne : nettoyer les vitres pour garder la lumière'] },
  { id: 'chassis', nom: 'Châssis froid (mini-serre)', emoji: '🪟', kind: 'serre', w: 1.2, l: 2, cap: 12, maxp: 4, schema: 'chassisFroid2d', fab: 'chassis',
    plantes: ['salade', 'radis', 'mache', 'epinard', 'carotte', 'basilic'],
    resume: 'Un cadre de bois de 1,2 × 2 m couvert d’un vitrage ou d’un polycarbonate relevable : primeurs en février, salades d’hiver, semis et repiquage avant la plantation.',
    eau: '', energie: 'Aucune', cout: '40 à 150 €',
    avantages: ['Très simple et peu coûteux', 'Salades et radis 3 à 4 semaines plus tôt', 'Idéal pour les semis et le repiquage'],
    limites: ['Aérer à la moindre chaleur (risque de brûlure)', 'Surface réduite', 'Se couvre d’un voile par gel fort'],
    entretien: ['Ouvrir le matin, fermer le soir dès février', 'Arroser peu : l’humidité favorise les maladies', 'Couvrir d’un voile ou d’une couverture par gel marqué'] }
);
STYLES.forEach(m => { HYDRO_BY[m.id] = m; });

const VERGER_IDS = ['haie', 'treille', 'verger'], SERRE_IDS = ['tunnel', 'serre-adossee', 'chassis'];

FAB.push(
  { id: 'tunnel-maraicher', nom: 'Tunnel maraîcher 3 × 6 m', emoji: '🏠', niveau: 'Moyen', duree: '1 à 2 jours à deux', cout: '300 à 900 €', schema: null,
    resume: 'Une serre froide solide, démontable, qui allonge la saison des légumes-fruits.',
    dims: '3 m de large × 6 m de long × 1,8 m de haut au faîte · arceaux tous les 1 m · bâche polyéthylène 180 à 200 µ stabilisée UV · portes aux deux bouts',
    materiel: ['7 arceaux en tube d’acier galvanisé Ø 25 à 32 mm de 4 m de long', '2 lisses de faîtage et 4 lisses latérales de 6 m', 'Bâche polyéthylène de 5 × 7,5 m environ, stabilisée UV', 'Planches de 2,5 × 20 cm pour tendre la bâche sur les côtés et enterrer les bords', 'Vis, serre-câbles, 2 portes en bois, piquets d’ancrage'],
    etapes: ['Choisir une surface plane, bien exposée, à l’abri des grands arbres, grand axe nord-sud.', 'Enfoncer les arceaux de 40 cm dans le sol tous les 1 m, 3 m d’écartement entre pieds.', 'Fixer la lisse de faîtage et les lisses latérales aux arceaux avec des colliers.', 'Poser les portes à chaque extrémité avec un cadre en bois de 1,8 m de haut.', 'Dérouler la bâche par temps sans vent, la tendre et l’enterrer sur 30 cm sur les côtés ; fixer avec des planches ou des clips.', 'Prévoir des côtés relevables pour aérer et un pare-vent côté ouest.'],
    conseils: ['Ouvrir les portes dès que la température dépasse 25 °C.', 'Une résistance chauffante et un thermomètre mini-maxi évitent les mauvaises surprises.', 'Vérifier les règles d’urbanisme : déclaration préalable au-delà de 5 m², selon la commune.'] },
  { id: 'serre-adossee', nom: 'Serre adossée 2 × 4 m', emoji: '🏡', niveau: 'Difficile', duree: '3 à 5 jours', cout: '400 à 1 500 €', schema: null,
    resume: 'Une serre vitrée contre un mur sud, qui profite de la chaleur du mur et abrite agrumes et semis l’hiver.',
    dims: '2 m de profondeur × 4 m de long · mur de 2,4 m · avant de 1,2 m · pente du toit 30° · aérations haute et basse = 10 % de la surface',
    materiel: ['Poteaux et chevrons en bois traité classe 3 (ou aluminium)', 'Polycarbonate alvéolaire 8 à 10 mm (ou verre trempé)', 'Joints et capuchons d’étanchéité', 'Une porte vitrée et un ouvrant de toit', 'Dalle ou graviers, vis inox, chevilles pour le mur'],
    etapes: ['Vérifier que le mur est sain, orienté sud ou sud-est et porteur.', 'Réaliser une assise (plots, dalle ou lisse bois) de 2 × 4 m.', 'Monter la structure : poteaux avant de 1,2 m, chevrons posés sur une lisse murale fixée à 2,4 m, pente de 30°.', 'Poser le vitrage avec joints, étancher en haut contre le mur.', 'Installer porte, ouvrant haut et aération basse pour créer un courant d’air.', 'Peindre le mur côté serre en blanc pour réfléchir la lumière.'],
    conseils: ['Ombrer en juin-août (filet ou badigeon).', 'Placer le thermomètre côté nord de la serre pour contrôler les températures.', 'Pour les agrumes en pot, maintenir 5 à 12 °C en hiver, jamais en dessous de 2 °C.'] }
);

(() => {
  const { open, T, R, L, E, dim } = SV;
  Schemas.tunnel2d = () => {
    let s = open(340, 230, 'Tunnel maraîcher en coupe et vue de côté') + R(0, 0, 340, 230, '#f4f9f1');
    s += T(170, 14, 'Tunnel maraîcher 3 × 6 m', { a: 'middle', s: 10, b: 1 });
    s += R(46, 150, 160, 8, '#8d6e63') + `<path d="M56 150 Q126 20 196 150" fill="#e8f5e9" fill-opacity=".7" stroke="#546e7a" stroke-width="3"/>`;
    for (const x of [96, 126, 156]) s += E(x, 140, 6, 6, '#e53935') + L(x, 148, x, 128, '#558b2f', 1.5);
    s += dim(56, 172, 196, 172, '3 m', { dy: 12 }) + dim(40, 150, 40, 52, '1,8 m', { v: 1, a: 'end', dx: -3, dy: 3 }) + T(126, 40, 'bâche PE 180-200 µ', { a: 'middle', s: 8.5 });
    s += R(228, 80, 102, 70, '#e8f5e9', { st: '#546e7a', sw: 2, op: 0.8 }) + L(228, 80, 330, 80, '#546e7a', 3);
    for (let i = 0; i <= 6; i++) s += L(228 + i * 17, 80, 228 + i * 17, 150, '#546e7a', 2);
    s += dim(228, 166, 330, 166, '6 m', { dy: 12 }) + T(279, 68, 'arceaux tous les 1 m', { a: 'middle', s: 8.5 });
    s += T(170, 206, 'Aérer : portes et côtés relevables · bâche enterrée 30 cm', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };
  Schemas.serreAdossee2d = () => {
    let s = open(340, 230, 'Serre adossée en coupe') + R(0, 0, 340, 230, '#f4f9f1');
    s += T(170, 14, 'Serre adossée 2 × 4 m', { a: 'middle', s: 10, b: 1 });
    s += R(40, 30, 24, 140, '#bcaaa4', { st: '#6d4c41', sw: 2 }) + R(64, 168, 180, 8, '#8d6e63');
    s += `<path d="M64 52 L224 120" stroke="#546e7a" stroke-width="3" fill="none"/><path d="M224 120 L224 168" stroke="#546e7a" stroke-width="3"/><path d="M64 52 L224 120 L224 168 L64 168Z" fill="#e0f2f1" fill-opacity=".6"/>`;
    s += E(110, 150, 12, 14, '#7cb342', { st: '#33691e' }) + T(110, 154, '🍋', { a: 'middle', s: 12 }) + E(160, 150, 8, 8, '#e53935');
    s += dim(64, 190, 224, 190, '2 m', { dy: 12 }) + dim(28, 30, 28, 168, '2,4 m', { v: 1, a: 'end', dx: -3, dy: 3 }) + dim(240, 120, 240, 168, '1,2 m', { v: 1, dx: 8, dy: 3 });
    s += T(80, 44, 'pente 30°', { s: 8.5 }) + T(250, 80, 'aération haute', { s: 8.5 }) + L(246, 84, 150, 90, '#555', 1) + T(250, 160, 'aération basse', { s: 8.5 });
    s += T(170, 216, 'Mur sud ou sud-est peint en blanc · polycarbonate 8-10 mm', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };
  Schemas.chassisFroid2d = () => {
    let s = open(340, 200, 'Châssis froid en coupe') + R(0, 0, 340, 200, '#f4f9f1');
    s += T(170, 14, 'Châssis froid 1,2 × 2 m', { a: 'middle', s: 10, b: 1 });
    s += R(50, 130, 240, 30, '#8d6e63', { op: 0.6 }) + `<path d="M50 130 L50 100 L290 70 L290 130" fill="#e0f2f1" fill-opacity=".6" stroke="#546e7a" stroke-width="3"/>`;
    for (let i = 0; i < 8; i++) s += L(70 + i * 28, 130, 70 + i * 28, 118, '#558b2f', 2);
    s += dim(50, 172, 290, 172, '2 m', { dy: 12 }) + dim(36, 100, 36, 130, '30 cm', { v: 1, a: 'end', dx: -3, dy: 3 }) + dim(304, 70, 304, 130, '45 cm', { v: 1, dx: 8, dy: 3 });
    s += T(170, 56, 'vitrage ou polycarbonate relevable', { a: 'middle', s: 8.5 }) + T(170, 192, 'Ouvrir chaque matin dès février, fermer le soir', { a: 'middle', s: 8.5, c: '#555' });
    return s + '</svg>';
  };
  Object.assign(FAB_SCHEMAS, { 'tunnel-maraicher': [['Coupe et vue de côté', 'tunnel2d']], 'serre-adossee': [['Coupe', 'serreAdossee2d']] });
})();

/* ---- Calendrier sous abri ---- */
const SERRE_CAL = [
  ['Janvier', 'Salades d’hiver, mâche et épinards sous abri ; semer les poivrons et aubergines à 20-25 °C, au chaud dans la maison. Voile d’hivernage par gel fort.'],
  ['Février', 'Semer les tomates précoces au chaud ; radis, carottes primeurs et laitues sous châssis ; aérer à la moindre éclaircie.'],
  ['Mars', 'Repiquer les semis dans des godets ; planter les premières laitues et pommes de terre primeurs ; semer concombres et courgettes au chaud.'],
  ['Avril', 'Planter tomates, poivrons et aubergines sous tunnel ; tuteurer, pailler. Aérer chaque jour, fermer le soir.'],
  ['Mai', 'Tomates et concombres en croissance ; effeuiller, pincer les gourmands ; arroser au pied le matin ; durcir les plants avant la pleine terre.'],
  ['Juin', 'Premières récoltes de concombres et courgettes ; ombrer si chaleur ; ouvrir portes et côtés.'],
  ['Juillet', 'Récoltes de tomates, poivrons, aubergines ; arrosage régulier ; surveiller araignées rouges et aleurodes.'],
  ['Août', 'Récolte abondante ; ombrage, aération maximale ; semer mâche et épinards pour l’automne.'],
  ['Septembre', 'Dernières tomates ; semer salades d’hiver, mâche, épinards, radis d’hiver ; nettoyer les vitres.'],
  ['Octobre', 'Arracher les plants finis ; repiquer salades et choux de Chine ; rentrer les agrumes en pot.'],
  ['Novembre', 'Soigner les salades d’hiver, limiter l’arrosage pour éviter les maladies ; pailler le sol.'],
  ['Décembre', 'Aérer par temps doux ; protéger du gel ; préparer le semis des poivrons et aubergines pour janvier.']
];
const SERRE_CONSEILS = [
  'Aérer chaque jour dès que la température dépasse 20 à 25 °C : la chaleur et l’humidité favorisent le botrytis et le mildiou.',
  'Arroser au pied, le matin, rarement mais copieusement ; pailler pour garder l’eau.',
  'Faire tourner les cultures : jamais deux fois de suite tomates, poivrons ou aubergines à la même place.',
  'Attirer les auxiliaires : œillets d’Inde, basilic et capucine sous la serre ; coccinelles contre les pucerons.',
  'Ombrer par chaleur forte (filet ou badigeon de chaux), nettoyer les vitres en automne pour garder la lumière.',
  'Hivernage des agrumes : lumière, 5 à 12 °C, arrosage rare, jamais de gel.',
  'Une serre de moins de 5 m² ne demande pas d’autorisation, au-delà vérifiez les règles d’urbanisme de votre commune.'
];

/* ---- Vues ---- */
(() => {
  const oldMS = Views.modulesSection;
  Views.modulesSection = function (g) {
    const sp = new Set(VERGER_IDS.concat(SERRE_IDS));
    return oldMS.call(this, Object.assign({}, g, { modules: (g.modules || []).filter(m => !sp.has(m.mod)) }));
  };
  const chooser = (gid, ids, titre, intro) => `<h1>${titre}</h1><p class="muted small">${intro}</p>
    <ul class="list">${ids.map(id => HYDRO_BY[id]).map(m => `<li class="item" data-act="mod-add" data-gid="${esc(gid)}" data-mod="${m.id}"><div class="emoji">${m.emoji.slice(0, 2)}</div><div class="grow"><div class="title">${esc(m.nom)}</div><div class="sub">${num(m.w)} × ${num(m.l)} m · ${esc(m.resume.slice(0, 90))}…</div></div></li>`).join('')}</ul>
    <div class="btn-row"><button class="btn" data-act="sheet-close">Annuler</button></div>`;
  const tabs = sub => `<div class="chips">${[['potager', '🥕 Potager'], ['verger', '🍎 Mon verger'], ['serres', '🏠 Sous serres'], ['materiel', '🧰 Matériel']].map(([v, l]) => `<span class="chip ${sub === v ? 'active' : ''}" data-act="garden-sub" data-v="${v}">${l}</span>`).join('')}</div>`;
  const mods = (g, ids) => (g.modules || []).filter(m => ids.includes(m.mod));
  const treesOf = g => { const o = {}; (g.modules || []).forEach(m => (m.plants || []).forEach(p => { const c = Logic.byId(p.cropId); if (c && c.cat === 'fruit') o[c.id] = (o[c.id] || 0) + (Number(p.n) || 0); })); return o; };

  Object.assign(Views, {
    besoinVerger(n) { const ex = ['citronnier', 'oranger', 'mandarinier', 'kumquat', 'fraisier']; let nbArbres = 0, kgFruits = 0; for (const f of FRUITS) { if (ex.includes(f.id)) continue; const b = Logic.besoinFruit(f, n); nbArbres += b.nb; kgFruits += b.kg; } return { nbArbres, kgFruits }; },
    vergerTab(g) {
      const st = Store.get(), n = st.settings.foyer, tot = Views.besoinVerger(n), gid = esc(g.id), m0 = new Date().getMonth() + 1;
      const trees = treesOf(g), ids = Object.keys(trees), nb = ids.reduce((s, i) => s + trees[i], 0);
      const kg = Math.round(ids.reduce((s, i) => { const f = Logic.byId(i); return s + (f.kgPied || 0) * trees[i]; }, 0));
      const sts = mods(g, VERGER_IDS);
      let h = `<h2>🍎 Mon verger</h2><div class="card"><p class="small">Besoin pour <b>${n} personne${n > 1 ? 's' : ''}</b> : environ <b>${tot.nbArbres}</b> arbres et petits fruitiers (hors agrumes et fraisiers), soit ≈ <b>${tot.kgFruits} kg</b> de fruits par an.</p>
        <p class="small">Votre verger : <b>${nb}</b> arbre${nb > 1 ? 's' : ''} et fruitier${nb > 1 ? 's' : ''} · ≈ <b>${kg} kg</b> par an à maturité.</p>
        <div class="bar"><i style="width:${Math.min(100, Math.round(nb / Math.max(1, tot.nbArbres) * 100))}%"></i></div>
        <p class="small muted">${nb >= tot.nbArbres ? 'Vous couvrez le besoin du foyer.' : 'Il manque ' + (tot.nbArbres - nb) + ' arbres ou fruitiers pour couvrir le besoin du foyer.'}</p>
        <div class="btn-row"><button class="btn primary small" data-act="verger-new" data-gid="${gid}">➕ Ajouter des arbres</button><button class="btn small" data-act="verger-struct" data-gid="${gid}">🌳 Haie, espalier ou verger</button></div></div>`;
      if (sts.length) h += '<h3>Structures du verger</h3>' + sts.map(m => Views.moduleCard(g, m)).join('');
      if (ids.length) {
        h += '<h3>🌳 Mes arbres et fruitiers</h3><div class="card"><ul class="list">' + ids.map(i => { const f = Logic.byId(i); return `<li class="item" data-act="fiche" data-id="${esc(f.id)}"><div class="emoji">${f.emoji}</div><div class="grow"><div class="title">${esc(f.nom)} × ${trees[i]}</div><div class="sub">≈ ${Math.round((f.kgPied || 0) * trees[i])} kg/an adulte · ${esc(f.dist || '')} · ${esc(f.prod1 || '')}</div></div></li>`; }).join('') + '</ul></div>';
        const todo = [];
        for (const i of ids) { const f = Logic.byId(i);
          if ((f.ta || []).includes(m0)) todo.push(`✂️ Tailler : ${f.emoji} ${f.nom.split(' (')[0]}`);
          if ((f.re || []).includes(m0)) todo.push(`🧺 Récolter : ${f.emoji} ${f.nom.split(' (')[0]}`);
          if ((f.pl || []).includes(m0)) todo.push(`🌱 Saison de plantation : ${f.emoji} ${f.nom.split(' (')[0]}`);
        }
        h += `<h3>📌 Ce mois-ci</h3><div class="card">${todo.length ? `<ul class="tip-list">${todo.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="muted small">Rien de particulier ce mois-ci pour vos arbres : arrosage en été, paillage en automne.</p>'}</div>`;
        const poll = ids.filter(i => ['pommier', 'poirier', 'cerisier', 'prunier'].includes(i) && trees[i] < 2);
        if (poll.length) h += `<div class="reco"><p class="small">🐝 Pollinisation : ajoutez une 2e variété de ${poll.map(i => Logic.byId(i).nom.split(' (')[0].toLowerCase()).join(', ')} qui fleurit en même temps.</p></div>`;
      } else h += '<div class="card"><p class="muted small">Aucun arbre pour l’instant. Ajoutez des arbres : l’appli les place en haie fruitière (cordons, vigne, petits fruits), en espalier ou en verger mélangé avec plantes compagnes.</p></div>';
      return h + '<div class="btn-row"><button class="btn small" data-act="fab" data-id="haie">📐 Plan haie fruitière</button><button class="btn small" data-act="fab" data-id="espalier">📐 Plan espalier</button><button class="btn small" data-act="fab" data-id="verger-mixte">📐 Plan verger mélangé</button></div>';
    },
    serresTab(g) {
      const gid = esc(g.id), ss = mods(g, SERRE_IDS), mo = new Date().getMonth();
      let h = `<h2>🏠 Sous serres</h2><div class="card"><p class="small">Tunnel, serre adossée ou châssis : on gagne de 3 à 5 °C, on avance et on prolonge la saison des tomates, poivrons, aubergines, concombres et salades d’hiver.</p>
        <div class="btn-row"><button class="btn primary small" data-act="serre-new" data-gid="${gid}">➕ Ajouter une serre</button><button class="btn small" data-act="fab" data-id="tunnel-maraicher">📐 Plan tunnel</button><button class="btn small" data-act="fab" data-id="serre-adossee">📐 Plan serre adossée</button><button class="btn small" data-act="fab" data-id="chassis">📐 Plan châssis</button></div></div>`;
      h += ss.length ? ss.map(m => Views.moduleCard(g, m)).join('') : '<div class="card"><p class="muted small">Aucune serre. Ajoutez-en une : l’appli la place dans le terrain et y range vos légumes-fruits.</p></div>';
      h += `<h3>📅 Ce mois-ci sous abri</h3><div class="card"><p class="small"><b>${SERRE_CAL[mo][0]}</b> : ${esc(SERRE_CAL[mo][1])}</p></div>
        <details><summary>Calendrier de l’année sous abri</summary><ul class="tip-list">${SERRE_CAL.map(r => `<li><b>${r[0]}</b> : ${esc(r[1])}</li>`).join('')}</ul></details>
        <details><summary>Conseils pour réussir sous serre</summary><ul class="tip-list">${SERRE_CONSEILS.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`;
      return h;
    },
    vergerForm(gid) {
      return `<h1>➕ Ajouter des arbres</h1><p class="muted small">Cochez les arbres et petits fruits : l’appli les place en haie, en espalier ou en verger mélangé.</p>
        <form data-form="verger-add"><input type="hidden" name="gid" value="${esc(gid)}">
        <label>Structure</label><select name="struct"><option value="auto">✨ L’appli choisit</option>${VERGER_IDS.map(id => `<option value="${id}">${HYDRO_BY[id].emoji} ${esc(HYDRO_BY[id].nom)}</option>`).join('')}</select>
        <div class="pick-grid">${FRUITS.map(c => `<label class="pick"><input type="checkbox" name="f" value="${esc(c.id)}">${c.emoji} ${esc(c.nom.split(' (')[0])}</label>`).join('')}</div>
        <div class="btn-row"><button class="btn primary" type="submit">Ajouter</button><button class="btn" type="button" data-act="sheet-close">Annuler</button></div></form>`;
    },
    moduleChooserOnly(gid, kind) {
      return kind === 'serre' ? chooser(gid, SERRE_IDS, '🏠 Ajouter une serre', 'Choisissez un type : il est placé dans le terrain, puis ✏️ pour choisir les plantes.')
        : chooser(gid, VERGER_IDS, '🌳 Ajouter une structure', 'Haie fruitière, espalier ou verger mélangé : placé automatiquement dans le terrain.');
    }
  });

  const oldGarden = Views.garden;
  Views.garden = function (UI) {
    const st = Store.get(), g = st.jardins.length && (st.jardins.find(x => x.id === UI.gardenId) || st.jardins[0]);
    const sub = UI.gardenSub || 'potager';
    if (!g) return oldGarden.call(this, UI);
    if (sub === 'potager') return oldGarden.call(this, UI).replace('<h1>Mon jardin virtuel</h1>', '<h1>Mon jardin virtuel</h1>' + tabs(sub));
    UI.gardenId = g.id; Layout.setYear(UI.gardenYear || new Date().getFullYear());
    let h = '<h1>Mon jardin virtuel</h1>' + tabs(sub);
    if (st.jardins.length > 1) h += `<div class="chips">${st.jardins.map(j => `<span class="chip ${j.id === g.id ? 'active' : ''}" data-act="garden-select" data-id="${esc(j.id)}">${esc(j.nom)}</span>`).join('')}</div>`;
    return h + (sub === 'verger' ? Views.vergerTab(g) : sub === 'materiel' ? Views.materielTab(g) : Views.serresTab(g));
  };
  const oldPG = Views.printGarden;
  Views.printGarden = function (gid) { return oldPG.call(this, gid).replace('<h2>Modules eau</h2>', '<h2>Structures et modules</h2>'); };
})();

/* Types de jardin : la case « sous serres » du formulaire de création */
GTYPES.serres = { crops: ['tomate', 'poivron', 'aubergine', 'concombre', 'basilic'], mods: ['tunnel'] };
