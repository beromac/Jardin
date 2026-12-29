/* Arrosage : choix du mode (classique, goutte-à-goutte, oyas) et dimensionnement automatique par planche.
   Les valeurs sont des REPÈRES de jardinier (sol moyen, été tempéré), à ajuster à l'observation : on vérifie toujours l'humidité à 5 cm de profondeur. */
const Irrig = (() => {
  const MODES = {
    classique: { nom: 'Arrosage classique', court: 'Classique', emoji: '🚿', eco: 1.0, desc: 'Arrosoir ou tuyau avec pomme, au pied des plantes, le matin ou le soir.' },
    goutte: { nom: 'Goutte-à-goutte', court: 'Goutte-à-goutte', emoji: '💧', eco: 0.7, desc: 'Tuyau percé ou à goutteurs posé au sol sous le paillage : l’eau arrive lentement, juste au pied.' },
    oya: { nom: 'Oyas (pots en terre enterrés)', court: 'Oyas', emoji: '🏺', eco: 0.5, desc: 'Pots en terre cuite poreuse enterrés et remplis d’eau : la plante tire l’eau par ses racines, au rythme de ses besoins.' }
  };
  const SENSIBLES = ['tomate', 'courgette', 'courge', 'concombre', 'aubergine', 'poivron', 'pomme-de-terre', 'haricot-vert'];
  const DENSES = ['carotte', 'radis', 'salade', 'mache', 'epinard', 'oignon', 'echalote', 'navet', 'betterave', 'panais', 'persil'];
  const GOURMANDES = ['tomate', 'courge', 'courgette', 'concombre', 'aubergine', 'poivron', 'patate-douce', 'chou-pomme', 'brocoli', 'chou-fleur', 'celeri-rave', 'mais-doux'];

  const r1 = n => Math.round(n * 10) / 10;
  const surface = b => Math.max(0.1, (Number(b.largeur) || 1) * (Number(b.longueur) || 1));
  const cropsOf = b => Layout.ofYear(b).map(p => Logic.byId(p.cropId)).filter(c => c && c.eau);

  /* Besoin en eau d'une culture en été (litres par m² et par semaine, hors pluie), déduit de son rythme d'arrosage. */
  const besoinCulture = c => c.eau <= 3 ? 35 : c.eau <= 5 ? 25 : c.eau <= 8 ? 15 : 8;
  function besoinBed(b) {
    const cs = cropsOf(b);
    if (!cs.length) return { lm2: 20, n: 0, interval: 3 };
    const lm2 = cs.reduce((s, c) => s + besoinCulture(c), 0) / cs.length;
    const interval = Math.min(7, Math.max(2, Math.round(cs.reduce((s, c) => s + c.eau, 0) / cs.length)));
    return { lm2: Math.round(lm2), n: cs.length, interval };
  }

  /* Recommandation par points : chaque raison est affichée à l'utilisateur. */
  function recommend(b, g) {
    const sc = { classique: 1, goutte: 1, oya: 1 }; const why = [];
    const S = surface(b), need = besoinBed(b), ids = cropsOf(b).map(c => c.id);
    const has = list => ids.some(i => list.includes(i));
    const pression = !g || g.pression !== false, rare = !!(g && g.eauRare);
    if (need.lm2 >= 28) { sc.goutte += 2; sc.oya += 1; why.push('Cultures gourmandes en eau : un apport lent et régulier évite les à-coups.'); }
    if (has(SENSIBLES)) { sc.goutte += 1; sc.oya += 1; why.push('Cultures sensibles aux maladies du feuillage (mildiou, oïdium) : ne pas mouiller les feuilles.'); }
    if (S >= 4) { sc.goutte += 2; why.push('Planche assez grande (' + String(r1(S)).replace('.', ',') + ' m²) : l’arrosage manuel devient une corvée, le goutte-à-goutte se programme.'); }
    else if (S <= 2) { sc.classique += 2; why.push('Petite surface (' + String(r1(S)).replace('.', ',') + ' m²) : un arrosoir suffit, inutile d’investir.'); }
    if (has(DENSES)) { sc.oya -= 1; sc.goutte += 1; why.push('Semis serrés (carottes, salades, radis…) : les racines et les graines sont en surface, l’oya les atteint mal.'); }
    if (has(GOURMANDES)) { sc.oya += 1; why.push('Plantes à racines profondes et gourmandes : l’oya les arrose en profondeur.'); }
    if (!pression) { sc.goutte -= 3; sc.oya += 2; why.push('Pas d’eau sous pression (cuve posée au sol, puits sans pompe) : l’oya fonctionne sans pression, le goutte-à-goutte non.'); }
    if (rare) { sc.oya += 2; sc.goutte += 1; sc.classique -= 2; why.push('Eau rare : l’oya économise jusqu’à 50 à 70 % d’eau, le goutte-à-goutte 30 à 50 %.'); }
    const order = ['oya', 'goutte', 'classique'];
    let best = order[0]; for (const m of order) if (sc[m] > sc[best]) best = m;
    return { mode: best, scores: sc, raisons: why };
  }
  const modeOf = (b, g) => (b.arrosage && MODES[b.arrosage]) ? b.arrosage : recommend(b, g).mode;

  /* ---- Oyas ---- */
  const OYAS = {
    petit: { nom: 'petit oya 1,5 L', litres: 1.5, rayon: 0.30, esp: 0.5 },
    moyen: { nom: 'oya moyen 3 L', litres: 3, rayon: 0.45, esp: 0.8 },
    grand: { nom: 'grand oya 6 L', litres: 6, rayon: 0.60, esp: 1.1 }
  };
  function planOya(b) {
    const W = Number(b.largeur) || 1, Lg = Number(b.longueur) || 1, S = surface(b), need = besoinBed(b);
    const size = W < 0.7 ? 'petit' : (need.lm2 >= 30 ? 'grand' : 'moyen'); const o = OYAS[size];
    const rangs = Math.max(1, Math.ceil((W - 0.3) / (2 * o.rayon)));
    const parRang = Math.max(1, Math.ceil(Lg / o.esp));
    const pos = [];
    for (let j = 0; j < rangs; j++) for (let i = 0; i < parRang; i++) pos.push({ along: (i + 0.5) * Lg / parRang, across: (j + 0.5) * W / rangs });
    const n = pos.length, vol = r1(n * o.litres);
    const semaine = r1(need.lm2 * MODES.oya.eco * S);
    const perOyaJour = semaine / n / 7;
    const remplir = Math.min(10, Math.max(1, Math.round(o.litres / Math.max(0.01, perOyaJour))));
    return { mode: 'oya', size, oya: o, n, rangs, parRang, pos, espReel: r1(Lg / parRang), volume: vol, semaine, remplir, rayon: o.rayon };
  }

  /* ---- Goutte-à-goutte ---- */
  function planGoutte(b) {
    const W = Number(b.largeur) || 1, Lg = Number(b.longueur) || 1, S = surface(b), need = besoinBed(b);
    const ids = cropsOf(b).map(c => c.id);
    const dense = !ids.length || ids.some(i => DENSES.includes(i));
    const ecart = dense ? 0.4 : 0.6;                  // écart entre lignes (m)
    const lignes = Math.max(1, Math.round(W / ecart));
    const esp = dense ? 0.3 : 0.4;                    // écart entre goutteurs (m)
    const parLigne = Math.max(1, Math.floor(Lg / esp));
    const debit = 2;                                  // L/h par goutteur
    const goutteurs = parLigne * lignes;
    const pos = [];
    for (let j = 0; j < lignes; j++) for (let i = 0; i < parLigne; i++) pos.push({ along: (i + 0.5) * Lg / parLigne, across: (j + 0.5) * W / lignes, ligne: j });
    const semaine = r1(need.lm2 * MODES.goutte.eco * S);
    const seances = 3, debitTotal = goutteurs * debit;
    const minutes = Math.max(10, Math.round(60 * semaine / seances / debitTotal / 5) * 5);
    const tuyau = r1(lignes * Lg + W + 1);
    return { mode: 'goutte', lignes, ecart: r1(W / lignes), esp, espReel: r1(Lg / parLigne), parLigne, goutteurs, debit, debitTotal, pos, semaine, seances, minutes, tuyau };
  }

  /* ---- Classique ---- */
  function planClassique(b) {
    const S = surface(b), need = besoinBed(b);
    const interval = need.interval;
    const parArrosage = Math.max(1, Math.round(need.lm2 * S * interval / 7));
    return { mode: 'classique', interval, parArrosage, arrosoirs: r1(parArrosage / 10), semaine: r1(need.lm2 * S), litresM2: r1(need.lm2 * interval / 7) };
  }

  function plan(b, g, mode) {
    const m = mode || modeOf(b, g);
    const p = m === 'oya' ? planOya(b) : m === 'goutte' ? planGoutte(b) : planClassique(b);
    p.surface = r1(surface(b)); p.besoin = besoinBed(b).lm2; p.largeur = Number(b.largeur) || 1; p.longueur = Number(b.longueur) || 1;
    p.classiqueSemaine = r1(p.besoin * p.surface);
    p.economie = Math.max(0, Math.round(p.classiqueSemaine - p.semaine));
    return p;
  }

  /* Totaux d'un jardin : matériel à acheter et eau par semaine. */
  function totaux(g) {
    const t = { oyas: { petit: 0, moyen: 0, grand: 0 }, oyaLitres: 0, tuyau: 0, goutteurs: 0, semaine: 0, classiqueSemaine: 0, parMode: { classique: 0, goutte: 0, oya: 0 }, beds: [] };
    for (const b of g.planches || []) {
      const p = plan(b, g); t.beds.push({ b, p });
      t.parMode[p.mode]++; t.semaine += p.semaine; t.classiqueSemaine += p.classiqueSemaine;
      if (p.mode === 'oya') { t.oyas[p.size] += p.n; t.oyaLitres += p.volume; }
      if (p.mode === 'goutte') { t.tuyau += p.tuyau; t.goutteurs += p.goutteurs; }
    }
    t.semaine = Math.round(t.semaine); t.classiqueSemaine = Math.round(t.classiqueSemaine); t.tuyau = Math.round(t.tuyau); t.oyaLitres = r1(t.oyaLitres);
    t.economie = Math.max(0, t.classiqueSemaine - t.semaine);
    t.nbOyas = t.oyas.petit + t.oyas.moyen + t.oyas.grand;
    return t;
  }

  /* Dessin des éléments d'arrosage sur un rectangle de planche.
     (x0, y0, w, h) en pixels ; k pixels par mètre ; vertical : la longueur de la planche est sur l'axe Y (plan du jardin). */
  function overlay(p, x0, y0, k, vertical) {
    const X = (a, c) => vertical ? x0 + c * k : x0 + a * k, Y = (a, c) => vertical ? y0 + a * k : y0 + c * k;
    const f = n => Math.round(n * 10) / 10; let s = '';
    if (p.mode === 'oya') {
      for (const q of p.pos) s += `<circle cx="${f(X(q.along, q.across))}" cy="${f(Y(q.along, q.across))}" r="${f(p.rayon * k)}" fill="#42a5f5" fill-opacity=".18" stroke="#1976d2" stroke-width="0.8" stroke-dasharray="3 2"/>`;
      for (const q of p.pos) s += `<ellipse cx="${f(X(q.along, q.across))}" cy="${f(Y(q.along, q.across))}" rx="${f(Math.max(2.5, 0.09 * k))}" ry="${f(Math.max(2.5, 0.09 * k))}" fill="#a0522d" stroke="#5d3a1a" stroke-width="0.8"/>`;
    } else if (p.mode === 'goutte') {
      for (let j = 0; j < p.lignes; j++) {
        const c = (j + 0.5) * p.largeur / p.lignes;
        s += `<line x1="${f(X(0, c))}" y1="${f(Y(0, c))}" x2="${f(X(p.longueur, c))}" y2="${f(Y(p.longueur, c))}" stroke="#1565c0" stroke-width="1.4"/>`;
      }
      const every = p.pos.length > 120 ? 2 : 1;
      p.pos.forEach((q, i) => { if (i % every === 0) s += `<circle cx="${f(X(q.along, q.across))}" cy="${f(Y(q.along, q.across))}" r="1.6" fill="#29b6f6" stroke="#0d47a1" stroke-width="0.4"/>`; });
      // collecteur côté arrivée d'eau
      const a = X(0, 0), c = Y(0, 0), a2 = X(0, p.largeur), c2 = Y(0, p.largeur);
      s += `<line x1="${f(a)}" y1="${f(c)}" x2="${f(a2)}" y2="${f(c2)}" stroke="#263238" stroke-width="2.4"/>`;
    }
    return s;
  }


  /* Paillage conseillé par culture : [matière, épaisseur, quand, remarque]. */
  const PAIL = [
    [['tomate', 'aubergine', 'poivron', 'patate-douce', 'concombre', 'courgette', 'courge', 'mais-doux', 'haricot-vert', 'haricot-sec'], 'Paille, foin non grainé ou tontes séchées', '8 à 10 cm', 'quand le sol est réchauffé (mi-mai à juin), après un bon arrosage', 'Éloigner la paille de 5 cm du pied pour éviter la pourriture du collet.'],
    [['fraisier'], 'Paille (c’est l’origine du nom anglais « strawberry »)', '5 cm', 'au début de la floraison', 'Garde les fruits propres et évite le mildiou et les limaces collées au sol.'],
    [['pomme-de-terre'], 'Paille ou tontes après buttage', '10 cm', 'dès que les fanes font 15 cm', 'Les tubercules ne verdissent pas sous un bon paillage.'],
    [['chou-pomme', 'brocoli', 'chou-fleur', 'chou-kale', 'celeri-rave', 'blette', 'poireau', 'fenouil', 'topinambour', 'rhubarbe'], 'Tontes séchées, feuilles mortes ou paille', '5 à 8 cm', 'après la reprise des plants', 'Les choux gardent un sol frais et de petites mauvaises herbes.'],
    [['salade', 'radis', 'epinard', 'mache', 'navet'], 'Paillis fin : compost, tontes très sèches, feuilles broyées', '2 à 3 cm', 'après la levée ou le repiquage', 'Couche fine : une couche épaisse héberge des limaces.'],
    [['carotte', 'betterave', 'panais', 'endive'], 'Paillis fin de feuilles broyées ou de tontes séchées', '3 cm', 'seulement après la levée (plantules de 5 cm)', 'Ne pas pailler un semis : la graine ne lèverait pas sous la couche.'],
    [['ail', 'oignon', 'echalote'], 'Paillis très léger (feuilles broyées)', '2 à 3 cm', 'au printemps, sol dégagé autour des bulbes', 'Trop de paillis garde l’humidité et fait pourrir les bulbes ; un binage suffit.'],
    [['aromatiques-vivaces', 'lavande', 'origan', 'sarriette', 'estragon'], 'Pas de paille : graviers, pouzzolane ou sable grossier', '3 à 5 cm', 'à la plantation', 'Plantes de rocaille : elles craignent l’humidité au collet.'],
    [['persil', 'ciboulette', 'basilic', 'coriandre', 'cerfeuil', 'aneth', 'menthe'], 'Tontes séchées ou paille fine', '3 à 5 cm', 'après la reprise', 'Pour le basilic, attendre que le sol soit bien chaud.'],
    [['capucine', 'oeillet-inde', 'bourrache', 'souci', 'tournesol', 'consoude'], 'Tontes ou paille', '5 cm', 'à la plantation', 'Les fleurs compagnes se contentent d’un paillage léger.']
  ];
  const PAIL_DEF = ['Paille, tontes séchées ou feuilles mortes', '5 cm', 'après la levée ou la reprise', 'Garder le sol couvert toute l’année : un sol nu perd l’eau et se tasse.'];
  function paillage(b) {
    const out = [], seen = new Set();
    for (const p of Layout.ofYear(b)) {
      const c = Logic.byId(p.cropId); if (!c || seen.has(c.id)) continue; seen.add(c.id);
      const row = PAIL.find(r => r[0].includes(c.id));
      const [matiere, ep, quand, note] = row ? row.slice(1) : (c.deco ? ['Écorces ou copeaux (BRF) ou compost', '5 à 8 cm', 'à la plantation, hors bulbes en dormance', 'Paillage aussi utile pour les fleurs : moins d’arrosage et de désherbage.'] : PAIL_DEF);
      out.push({ c, matiere, ep, quand, note, gourmande: GOURMANDES.includes(c.id) });
    }
    return out;
  }
  /* Autres gestes pour économiser l'eau, selon les cultures présentes. */
  function economies(b) {
    const cs = Layout.ofYear(b).map(p => Logic.byId(p.cropId)).filter(Boolean), t = [];
    if (cs.some(c => GOURMANDES.includes(c.id))) t.push('Cultures gourmandes (tomate, courge, courgette…) : une cuvette de terre autour du pied retient l’eau, ou un oya / bouteille percée enterrée au pied.');
    if (cs.some(c => DENSES.includes(c.id))) t.push('Cultures denses (salades, radis, carottes…) : arrosage fin au semis, puis espacé ; l’ombre de grands voisins (tomates, maïs) les protège l’été.');
    t.push('Arroser tôt le matin (moins d’évaporation) et rarement mais copieusement : les racines descendent chercher l’eau.');
    t.push('Biner = casser la croûte du sol : « un binage vaut deux arrosages ». Mulcher dès que le sol est humide.');
    if (cs.some(c => c.cat === 'legume' && c.eau <= 5)) t.push('Associer des cultures hautes qui font de l’ombre (maïs, tournesol, tomates) aux cultures sensibles à la chaleur (salade, épinard).');
    t.push('Récolter l’eau de pluie (cuve, baril) et garder l’eau de rinçage des légumes pour arroser.');
    return t;
  }
  /* Goutte-à-goutte par gravité (sans eau courante) : hauteur de cuve → pression, longueur de ligne maximale. */
  function gravite(b) {
    const S = surface(b), p = plan(b, null, 'goutte');
    const semaine = r1(besoinBed(b).lm2 * S * MODES.goutte.eco);
    return { semaine, hauteur: 1, litresCuve: Math.max(200, Math.ceil(semaine / 100) * 100), note: 'Cuve surélevée d’au moins 1 m : environ 0,1 bar, suffisant avec des goutteurs autorégulants basse pression (0,2 à 0,5 bar) ou du tuyau poreux, sur des lignes de 10 à 15 m maximum.' };
  }

  return { paillage, economies, gravite, MODES, OYAS, besoinBed, besoinCulture, recommend, modeOf, plan, planOya, planGoutte, planClassique, totaux, overlay, surface, r1 };
})();
