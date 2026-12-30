/* Relations de voisinage entre plantes (compagnonnage).
   Une seule source de vérité : les listes ci-dessous ; les relations sont symétriques.
   Chaque ligne : 'plante: voisin1,voisin2,…' (identifiants des fiches). */
const REL_BONS = [
  'lentille: carotte,betterave,salade,radis,fraisier,souci,pomme-de-terre',
  'rosier: ail,ciboulette,lavande,souci,capucine', 'tulipe: myosotis,pensee,muscari,narcisse', 'dahlia: capucine,souci,oeillet-inde', 'pois-de-senteur: tournesol,capucine,souci', 'cosmos: tomate,courgette,haricot-vert', 'alysse: tomate,chou-pomme,salade', 'zinnia: tomate,aubergine,poivron',
  'tomate: basilic,oeillet-inde,carotte,persil,ail,ciboulette,oignon,poireau,celeri-rave,salade,capucine,souci,bourrache,origan,estragon',
  'carotte: poireau,oignon,ail,echalote,ciboulette,radis,salade,petit-pois,aromatiques-vivaces,coriandre,cerfeuil',
  'poireau: celeri-rave,fraisier,salade,mache,panais',
  'oignon: betterave,salade,fraisier,courgette,blette,poivron',
  'ail: fraisier,pommier,poirier,pecher,abricotier,framboisier',
  'echalote: betterave,salade',
  'pomme-de-terre: haricot-vert,chou-pomme,oeillet-inde,capucine,mais-doux,souci',
  'haricot-vert: chou-pomme,concombre,sarriette,mais-doux,courge,courgette,blette,betterave,aubergine',
  'haricot-sec: mais-doux,courge,sarriette',
  'petit-pois: radis,navet,mais-doux,salade,concombre',
  'chou-pomme: celeri-rave,capucine,aromatiques-vivaces,aneth,menthe,souci,betterave,salade,mache,oeillet-inde,epinard,blette',
  'brocoli: celeri-rave,capucine,aneth,aromatiques-vivaces,menthe,salade',
  'chou-fleur: celeri-rave,capucine,aneth,aromatiques-vivaces,menthe,salade',
  'chou-kale: capucine,aneth,aromatiques-vivaces,menthe,salade',
  'salade: radis,concombre,aneth,cerfeuil,fraisier',
  'mache: fraisier,epinard',
  'epinard: fraisier,radis',
  'radis: capucine,cerfeuil',
  'celeri-rave: poireau',
  'concombre: aneth,tournesol,mais-doux',
  'poivron: basilic,carotte,oeillet-inde,origan',
  'aubergine: basilic,aromatiques-vivaces,oeillet-inde,estragon',
  'courgette: capucine,mais-doux,bourrache',
  'courge: capucine,mais-doux,tournesol,bourrache',
  'mais-doux: tournesol',
  'endive: carotte,poireau,haricot-vert,petit-pois',
  'patate-douce: haricot-vert,capucine,souci,oeillet-inde,origan,aneth,bourrache',
  'fraisier: ciboulette,bourrache,oeillet-inde',
  'pommier: ciboulette,capucine,consoude,souci,bourrache,lavande',
  'poirier: consoude,souci,lavande',
  'prunier: consoude,lavande',
  'cerisier: consoude,lavande',
  'pecher: capucine,consoude,lavande',
  'abricotier: consoude,lavande',
  'figuier: consoude,lavande',
  'citronnier: ail,capucine,lavande,basilic',
  'oranger: ail,capucine,lavande,basilic',
  'mandarinier: ail,capucine,lavande',
  'kumquat: ail,basilic,lavande'
];

const REL_MAUVAIS = [
  'patate-douce: courge,tournesol',
  'tomate: pomme-de-terre,fenouil,concombre,aneth,mais-doux,noyer',
  'pomme-de-terre: courge,concombre,tournesol',
  'carotte: aneth,fenouil,panais,persil',
  'ail: haricot-vert,haricot-sec,petit-pois,lentille',
  'oignon: haricot-vert,haricot-sec,petit-pois,lentille',
  'echalote: haricot-vert,haricot-sec,petit-pois',
  'poireau: haricot-vert,haricot-sec,petit-pois,lentille',
  'chou-pomme: fraisier,radis,navet',
  'brocoli: fraisier',
  'chou-fleur: fraisier',
  'chou-kale: fraisier',
  'fenouil: tomate,haricot-vert,haricot-sec,carotte,poivron,aubergine,coriandre,concombre',
  'epinard: betterave,blette',
  'betterave: blette',
  'salade: persil,celeri-rave',
  'panais: celeri-rave',
  'celeri-rave: mais-doux',
  'poivron: fenouil',
  'aubergine: pomme-de-terre',
  'aneth: fenouil',
  'pommier: noyer',
  'noyer: pommier'
];

const REL_WHY = {
  'basilic|tomate': 'Le basilic éloigne aleurodes et pucerons et accompagne bien la tomate au goût comme au jardin.',
  'carotte|poireau': 'Les odeurs du poireau gênent la mouche de la carotte, celles de la carotte la teigne du poireau.',
  'carotte|oignon': 'L’oignon éloigne la mouche de la carotte, et la carotte la mouche de l’oignon.',
  'carotte|ail': 'L’ail gêne la mouche de la carotte par son odeur.',
  'haricot-vert|mais-doux': 'Le maïs sert de tuteur au haricot, qui fixe l’azote : les « trois sœurs ».',
  'courge|mais-doux': 'La courge couvre le sol au pied du maïs et limite les adventices : les « trois sœurs ».',
  'courge|haricot-vert': 'Le haricot fournit l’azote à la courge gourmande : les « trois sœurs ».',
  'capucine|chou-pomme': 'La capucine attire les pucerons à sa place (plante-piège) et perturbe les piérides.',
  'oeillet-inde|tomate': 'Les racines éloignent les nématodes, l’odeur les aleurodes.',
  'pomme-de-terre|tomate': 'Mêmes maladies (mildiou) et mêmes ravageurs (doryphore) : elles se contaminent.',
  'carotte|fenouil': 'Le fenouil inhibe la croissance de la plupart des légumes voisins.',
  'aneth|carotte': 'Même famille : l’aneth adulte nuit à la carotte et croise ses ravageurs.',
  'aneth|tomate': 'Adulte, l’aneth freine la tomate ; jeune, il est tolérable. Mieux vaut les séparer.',
  'noyer|tomate': 'Le noyer sécrète de la juglone, toxique pour de nombreuses plantes à son pied.',
  'noyer|pommier': 'La juglone du noyer affaiblit les pommiers plantés trop près (au moins 15 m).',
  'ciboulette|pommier': 'La ciboulette au pied éloigne les pucerons et limiterait la tavelure.',
  'ail|pecher': 'L’ail planté au pied serait un préventif traditionnel de la cloque du pêcher.',
  'chou-pomme|fraisier': 'Le chou concurrence le fraisier et ils partagent des limaces.',
  'epinard|fraisier': 'Couvre-sol léger qui garde le sol frais autour des fraisiers.',
  'concombre|tomate': 'Besoins en eau différents et maladies communes (oïdium, botrytis).',
  'persil|salade': 'Le persil nuirait à la laitue (inhibition réciproque).',
  'celeri-rave|mais-doux': 'Concurrence forte pour l’eau et la nourriture.'
};

const REL_RESERVE = 'consoude, lavande'; // plantes de service (info)

const Rel = (() => {
  const bons = {}, mauvais = {};
  const add = (map, a, b) => { (map[a] = map[a] || new Set()).add(b); (map[b] = map[b] || new Set()).add(a); };
  for (const l of REL_BONS) { const [a, r] = l.split(':'); r.split(',').forEach(b => add(bons, a.trim(), b.trim())); }
  for (const l of REL_MAUVAIS) { const [a, r] = l.split(':'); r.split(',').forEach(b => add(mauvais, a.trim(), b.trim())); }
  const all = () => CROPS.concat(FRUITS);
  const byId = id => all().find(c => c.id === id);

  /* Retournent les fiches (objets) des bons / mauvais voisins */
  function amis(id) {
    const ex = [...(bons[id] || [])].map(byId).filter(Boolean), seen = new Set(ex.map(c => c.id));
    for (const c of all()) if (c.id !== id && !seen.has(c.id) && relation(id, c.id) === '+') { ex.push(c); seen.add(c.id); }
    return ex;
  }
  function ennemis(id) { return [...(mauvais[id] || [])].map(byId).filter(Boolean); }

  function why(a, b, sign) {
    const key = [a, b].sort().join('|');
    if (REL_WHY[key]) return REL_WHY[key];
    const A = byId(a), B = byId(b);
    if (sign === '-') {
      if (A && B && A.famille === B.famille) return 'Même famille botanique : mêmes ravageurs et maladies, et concurrence pour les mêmes ressources.';
      if (A && B && ((A.famille === 'Alliacées' && B.famille === 'Fabacées') || (B.famille === 'Alliacées' && A.famille === 'Fabacées'))) return 'Les alliacées (ail, oignon, poireau) freinent la croissance des légumineuses.';
      return 'Association déconseillée : concurrence, maladies communes ou inhibition de croissance.';
    }
    if (A && B && (A.cat === 'compagne' || B.cat === 'compagne')) return 'Plante compagne : attire les auxiliaires et éloigne certains ravageurs.';
    return 'Association réputée favorable : besoins complémentaires, ravageurs réduits.';
  }

  /** Relation entre deux plantes : '+', '-' ou '0'. */
  function relation(a, b) {
    if (a === b) return '0';
    if ((mauvais[a] || new Set()).has(b)) return '-';
    if ((bons[a] || new Set()).has(b)) return '+';
    return infer(a, b);
  }

  /* Associations déduites quand la table n'a rien pour la paire : règles de familles botaniques et de rôles
     (aromates, fleurs compagnes). Jamais appliquées si une relation explicite existe ; jamais pour les fleurs d'ornement. */
  const nf = f => String(f || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const AFFIN = [['lamiacees', 'brassicacees'], ['lamiacees', 'solanacees'], ['lamiacees', 'apiacees'], ['lamiacees', 'rosacees'], ['lamiacees', 'cucurbitacees'],
    ['alliacees', 'apiacees'], ['alliacees', 'asteracees'], ['alliacees', 'rosacees'], ['alliacees', 'chenopodiacees'], ['alliacees', 'brassicacees'],
    ['fabacees', 'apiacees'], ['fabacees', 'brassicacees'], ['fabacees', 'cucurbitacees'], ['fabacees', 'poacees'], ['fabacees', 'asteracees'], ['fabacees', 'chenopodiacees'],
    ['apiacees', 'brassicacees'], ['apiacees', 'asteracees'], ['cucurbitacees', 'poacees'], ['solanacees', 'apiacees'], ['brassicacees', 'asteracees'], ['brassicacees', 'chenopodiacees']];
  let cache = null, cacheN = -1;
  function infer(a, b) {
    const arr = all(); if (!cache || cacheN !== arr.length) { cache = new Map(arr.map(c => [c.id, c])); cacheN = arr.length; }
    const A = cache.get(a), B = cache.get(b); if (!A || !B || A.deco || B.deco) return '0';
    const fa = nf(A.famille), fb = nf(B.famille); if (!fa || !fb || fa === fb) return '0';
    const role = c => c.cat === 'compagne' || c.cat === 'aromatique';
    const cult = c => c.cat === 'legume' || c.cat === 'fruit';
    if ((A.cat === 'compagne' && cult(B)) || (B.cat === 'compagne' && cult(A))) return '+';
    if (AFFIN.some(([x, y]) => (x === fa && y === fb) || (x === fb && y === fa))) return (role(A) || role(B) || (cult(A) && cult(B))) ? '+' : '0';
    return '0';
  }

  // Remplit les champs lisibles des fiches (assoc / eviter) depuis la table
  function refresh() {
    for (const c of all()) {
      c.assoc = amis(c.id).map(x => x.nom.split(' (')[0].split(',')[0].toLowerCase());
      c.eviter = ennemis(c.id).map(x => x.nom.split(' (')[0].split(',')[0].toLowerCase());
    }
  }
  refresh();
  /** Ajoute une relation symétrique ('+' ou '-') entre deux plantes (plantes personnalisées). */
  function addRel(a, b, sign) { if (a && b && a !== b) add(sign === '-' ? mauvais : bons, a, b); }

  function forget(id) {
    for (const m of [bons, mauvais]) { delete m[id]; for (const k in m) m[k].delete(id); }
  }
  const explicit = (a, b) => !!(bons[a] && bons[a].has(b));
  return { explicit, amis, ennemis, relation, why, byId, refresh, addRel, forget };
})();
