/* Calculs lunaires (approximation astronomique, précision ~0,5°).
   Fournit : phase, lune croissante/décroissante, montante/descendante,
   jour de type racine/feuille/fleur/fruit (constellation traversée), nœuds lunaires. */
const Moon = (() => {
  const RAD = Math.PI / 180;
  const norm = x => ((x % 360) + 360) % 360;

  // jours depuis J2000.0 (2000-01-01 12:00 UTC)
  const daysSinceJ2000 = date => date.getTime() / 86400000 + 2440587.5 - 2451545.0;

  function sunLon(d) {
    const L = 280.460 + 0.9856474 * d;
    const g = (357.528 + 0.9856003 * d) * RAD;
    return norm(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
  }

  function moonPos(d) {
    const L = 218.316 + 13.176396 * d;
    const M = (134.963 + 13.064993 * d) * RAD;   // anomalie moyenne de la Lune
    const Ms = (357.529 + 0.98560028 * d) * RAD;  // anomalie moyenne du Soleil
    const D = (297.850 + 12.190749 * d) * RAD;    // élongation moyenne
    const F = (93.272 + 13.229350 * d) * RAD;     // argument de latitude
    const lon = norm(L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D)
      + 0.214 * Math.sin(2 * M) - 0.186 * Math.sin(Ms) - 0.114 * Math.sin(2 * F));
    const lat = 5.128 * Math.sin(F) + 0.281 * Math.sin(M + F) + 0.278 * Math.sin(M - F) + 0.173 * Math.sin(2 * D - F);
    return { lon, lat };
  }

  function declination(p) {
    const eps = 23.4393 * RAD;
    const lam = p.lon * RAD, bet = p.lat * RAD;
    return Math.asin(Math.sin(bet) * Math.cos(eps) + Math.cos(bet) * Math.sin(eps) * Math.sin(lam)) / RAD;
  }

  // Constellations zodiacales : longitude écliptique (J2000) de début
  const CONST = [
    [29, 'Bélier', 'fruit'], [53, 'Taureau', 'racine'], [90, 'Gémeaux', 'fleur'], [118, 'Cancer', 'feuille'],
    [138, 'Lion', 'fruit'], [174, 'Vierge', 'racine'], [218, 'Balance', 'fleur'], [241, 'Scorpion', 'feuille'],
    [248, 'Sagittaire', 'fruit'], [299, 'Capricorne', 'racine'], [328, 'Verseau', 'fleur'], [351, 'Poissons', 'feuille']
  ];

  function constellation(lonDate, year) {
    const lon = norm(lonDate - 0.01397 * (year - 2000)); // précession
    let cur = CONST[CONST.length - 1];
    for (const c of CONST) { if (lon >= c[0]) cur = c; }
    return { nom: cur[1], type: cur[2] };
  }

  const PHASES = [
    ['🌑', 'Nouvelle lune'], ['🌒', 'Premier croissant'], ['🌓', 'Premier quartier'], ['🌔', 'Gibbeuse croissante'],
    ['🌕', 'Pleine lune'], ['🌖', 'Gibbeuse décroissante'], ['🌗', 'Dernier quartier'], ['🌘', 'Dernier croissant']
  ];

  const TYPE_LABEL = { racine: 'Jour racine', feuille: 'Jour feuille', fleur: 'Jour fleur', fruit: 'Jour fruit' };
  const TYPE_EMOJI = { racine: '🥕', feuille: '🥬', fleur: '🌸', fruit: '🍅' };
  const TYPE_ELEMENT = { racine: 'Terre', feuille: 'Eau', fleur: 'Air', fruit: 'Feu' };

  // Informations pour un jour (calcul à 12 h, heure locale)
  function info(date) {
    const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
    const d = daysSinceJ2000(noon);
    const mp = moonPos(d);
    const elong = norm(mp.lon - sunLon(d));
    const idx = Math.floor(((elong + 22.5) % 360) / 45);
    const decNow = declination(mp);
    const decLater = declination(moonPos(d + 0.25));
    const decBefore = declination(moonPos(d - 0.25));
    const montante = decLater > decBefore;
    const cst = constellation(mp.lon, noon.getFullYear());
    // nœud lunaire : la Lune coupe l’écliptique (latitude ≈ 0). La latitude varie d’environ
    // 1,2°/jour à ce moment : un seuil de 0,65° donne une fenêtre d’environ 24 h.
    const node = Math.abs(mp.lat) < 0.65;
    return {
      date: noon,
      emoji: PHASES[idx][0], phase: PHASES[idx][1], phaseIdx: idx,
      illum: Math.round((1 - Math.cos(elong * RAD)) / 2 * 100),
      croissante: elong < 180,
      montante,
      decl: decNow,
      constellation: cst.nom, type: cst.type,
      typeLabel: TYPE_LABEL[cst.type], typeEmoji: TYPE_EMOJI[cst.type], element: TYPE_ELEMENT[cst.type],
      noeud: node
    };
  }

  /* Score de favorabilité d’une action un jour donné.
     action : 'semis' | 'plantation' | 'taille' | 'recolte' | 'greffe' | 'fertilisation'
     cropType : 'racine' | 'feuille' | 'fleur' | 'fruit' (pour semis, plantation, récolte) */
  function score(inf, action, cropType) {
    if (inf.noeud) return { s: -3, raisons: ['Nœud lunaire : jour à éviter pour semer et planter.'] };
    let s = 0; const r = [];
    const match = cropType && inf.type === cropType;
    if (action === 'semis') {
      if (match) { s += 2; r.push(`${inf.typeLabel} : idéal pour ${cropType === 'racine' ? 'les racines' : cropType === 'feuille' ? 'les légumes-feuilles' : cropType === 'fleur' ? 'les fleurs' : 'les légumes-fruits'}.`); }
      if (cropType === 'racine') { if (!inf.montante) { s += 1; r.push('Lune descendante : bon pour les racines.'); } }
      else if (cropType) { if (inf.montante) { s += 1; r.push('Lune montante : bon pour les parties aériennes.'); } }
    } else if (action === 'plantation') {
      if (match) { s += 2; r.push(`${inf.typeLabel} : favorable.`); }
      if (!inf.montante) { s += 1; r.push('Lune descendante : bonne reprise des racines.'); }
    } else if (action === 'taille') {
      if (!inf.montante) { s += 2; r.push('Lune descendante : taille et cicatrisation favorables, peu de saignement.'); }
      if (inf.type === 'fleur') { s -= 1; r.push('Jour fleur : à éviter pour la taille des arbres fruitiers.'); }
    } else if (action === 'recolte') {
      if (inf.type === 'fruit' || inf.type === 'racine') { s += 1; r.push(`${inf.typeLabel} : bonne conservation des récoltes.`); }
      if (!inf.montante) { s += 1; r.push('Lune descendante : meilleure conservation.'); }
    } else if (action === 'greffe') {
      if (inf.montante) { s += 2; r.push('Lune montante : sève active, reprise de greffe favorable.'); }
      if (inf.type === 'fruit') { s += 1; r.push('Jour fruit : favorable.'); }
    } else if (action === 'fertilisation') {
      if (!inf.montante) { s += 2; r.push('Lune descendante : le sol absorbe mieux les apports.'); }
      if (inf.type === 'racine' || inf.type === 'feuille') { s += 1; r.push(`${inf.typeLabel} : favorable aux apports.`); }
    }
    return { s, raisons: r };
  }

  function conseilDuJour(inf) {
    if (inf.noeud) return 'Nœud lunaire : mieux vaut éviter semis et plantations aujourd’hui.';
    const parts = [];
    parts.push(inf.montante ? 'Lune montante : semis aériens, greffes, récoltes de fruits.' : 'Lune descendante : plantations, taille, épandage de compost, semis de racines.');
    const T = {
      racine: 'Jour racine : carottes, betteraves, pommes de terre, ail, oignons.',
      feuille: 'Jour feuille : salades, choux, épinards, aromatiques, arrosage.',
      fleur: 'Jour fleur : brocolis, chou-fleur, fleurs, aromatiques à fleurs ; pollinisateurs.',
      fruit: 'Jour fruit : tomates, courgettes, haricots, pois, arbres fruitiers.'
    };
    parts.push(T[inf.type]);
    return parts.join(' ');
  }

  return { info, score, conseilDuJour, TYPE_LABEL, TYPE_EMOJI, TYPE_ELEMENT };
})();
