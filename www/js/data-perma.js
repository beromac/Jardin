/* Permaculture : principes, zones, conception, guildes, plantes de service, conseils mensuels et plans de fabrication. */

const PERMA_ETHIQUE = [
  ['🌍', 'Prendre soin de la terre', 'Sol vivant, eau, arbres, biodiversité : on laisse le jardin plus riche qu’on l’a trouvé.'],
  ['🧑‍🤝‍🧑', 'Prendre soin des humains', 'Se nourrir sainement, partager le travail, les graines et les récoltes.'],
  ['⚖️', 'Partager équitablement', 'Limiter sa consommation, redistribuer les surplus, réutiliser les ressources.']
];

const PERMA_PRINCIPES = [
  ['👀', 'Observer et interagir', 'Passer une saison à observer : soleil, vent, pente, eau, passages. Noter dans un carnet avant de bêcher.'],
  ['🔋', 'Capter et stocker l’énergie', 'Récupérer l’eau de pluie, couvrir le sol (paillage), planter des arbres, faire du compost.'],
  ['🧺', 'Obtenir une production', 'Un jardin doit nourrir : commencer par ce que la famille mange vraiment.'],
  ['🔁', 'Autorégulation et rétroaction', 'Ne pas insister avec ce qui échoue : adapter variétés, emplacement et pratiques.'],
  ['♻️', 'Valoriser les ressources renouvelables', 'Feuilles, tontes, BRF, fumier, orties, consoude : les ressources locales sont gratuites.'],
  ['🗑️', 'Ne pas produire de déchets', 'Tout se transforme : épluchures en compost, branchages en butte, eau de pluie en arrosage.'],
  ['🗺️', 'Du plan d’ensemble aux détails', 'Placer d’abord les grandes structures (eau, chemins, arbres), puis les planches et les plantes.'],
  ['🤝', 'Intégrer plutôt que séparer', 'Associer plantes, animaux et auxiliaires : chaque élément remplit plusieurs fonctions.'],
  ['🐢', 'Solutions petites et lentes', 'Commencer par une butte ou un carré, réussir, puis agrandir.'],
  ['🌈', 'Valoriser la diversité', 'Mélanger légumes, fleurs, aromates et arbres : une monoculture attire les ravageurs.'],
  ['🌿', 'Valoriser les bordures', 'La lisière (haie, mare, spirale) est la zone la plus productive : multiplier les bordures sinueuses.'],
  ['🌦️', 'Utiliser le changement avec créativité', 'Les saisons, les années sèches, les invasions : s’adapter et tirer parti de chaque évolution.']
];

const PERMA_ZONES = [
  { z: 0, nom: 'La maison', emoji: '🏠', desc: 'Cuisine, serre accolée, récupération d’eau de toiture, compost de cuisine.', passage: 'Tous les jours' },
  { z: 1, nom: 'Jardin de proximité', emoji: '🌿', desc: 'À moins de 10 m de la cuisine : aromates, salades, légumes-feuilles, fraises, plants en godets, spirale aromatique, carrés surélevés.', passage: 'Plusieurs fois par jour' },
  { z: 2, nom: 'Potager de production', emoji: '🥕', desc: 'Buttes de légumes de saison (tomates, courges, racines), petits fruits, bacs à compost, poulailler.', passage: 'Une à deux fois par jour' },
  { z: 3, nom: 'Verger et cultures de conservation', emoji: '🍎', desc: 'Arbres fruitiers, pommes de terre, courges, haricots secs, noyer, haies fruitières, ruches.', passage: 'Une à deux fois par semaine' },
  { z: 4, nom: 'Forêt-jardin et cueillette', emoji: '🌳', desc: 'Bois de chauffage, noisetiers, châtaigniers, pâture, plantes sauvages comestibles.', passage: 'Occasionnellement' },
  { z: 5, nom: 'Nature sauvage', emoji: '🦌', desc: 'Zone laissée libre : refuge de la faune, observation, aucune intervention.', passage: 'Observation seulement' }
];

const PERMA_SECTEURS = [
  ['☀️', 'Soleil', 'Repérer l’ombre des bâtiments et arbres à midi en hiver et en été. Les légumes-fruits et la spirale au soleil, salades et mâche à mi-ombre.'],
  ['💨', 'Vent', 'Planter une haie brise-vent côté vents dominants (en France : ouest et nord). Un vent sec dessèche, un vent froid ralentit tout.'],
  ['💧', 'Eau', 'Suivre le ruissellement par temps de pluie : les points bas peuvent accueillir une mare, les pentes se creusent en baissières (swales).'],
  ['🔥', 'Feu et risques', 'Gardez les arbres éloignés des bâtiments et prévoyez un accès pompiers dans les régions exposées.'],
  ['👁️', 'Vues et voisinage', 'Dissimuler les vis-à-vis par des haies fruitières, orienter les assises vers les plus beaux points de vue.'],
  ['🦔', 'Faune', 'Observer les passages d’animaux : laisser un couloir pour hérissons, protéger les jeunes arbres des chevreuils.']
];

const PERMA_CONCEPTION = [
  { titre: 'Sol vivant, jamais nu', emoji: '🪱', points: [
    'Ne pas retourner la terre : aérer à la grelinette, laisser les vers de terre travailler.',
    'Couvrir en permanence : paillage de 5 à 10 cm, engrais verts, couvre-sols (trèfle blanc, fraisiers).',
    'Nourrir la surface au compost mûr une fois par an ; le sol fait le reste.',
    'Pas de produits de synthèse : ils tuent la vie du sol qui nourrit les plantes.'] },
  { titre: 'Gérer l’eau', emoji: '💧', points: [
    'Récupérer l’eau des toitures dans une cuve de 1 000 L ou plus (voir plan de fabrication).',
    'Créer des baissières (swales) : fossés étroits suivant les courbes de niveau, qui retiennent la pluie et l’infiltrent.',
    'Pailler épais : un sol couvert garde l’humidité et économise jusqu’à la moitié de l’arrosage.',
    'Irriguer au pied par oyas ou goutte à goutte, le matin, plutôt que par aspersion.',
    'Une mare naturelle attire grenouilles, libellules et hérissons, prédateurs de limaces et pucerons.'] },
  { titre: 'Un jardin en étages (forêt-jardin)', emoji: '🌳', points: [
    'Canopée : noyer, pommier haute tige (au nord de la parcelle pour ne pas ombrer).',
    'Petits arbres : pommiers, poiriers, pruniers, cerisiers, figuier, abricotier.',
    'Arbustes : cassis, groseilliers, framboisiers, myrtilliers, noisetiers.',
    'Herbacées : consoude, rhubarbe, ciboulette, menthe en pot, mélisse.',
    'Couvre-sols : fraisiers, trèfle blanc, thym rampant.',
    'Racines : ail, oignon, topinambour, carottes sauvages.',
    'Grimpantes : kiwi, vigne, haricots, houblon, capucines grimpantes.'] },
  { titre: 'Attirer les auxiliaires', emoji: '🐝', points: [
    'Un tiers des planches en fleurs : bourrache, souci, œillet d’Inde, capucine, lavande, aneth en fleurs.',
    'Haies diversifiées (noisetier, sureau, aubépine, églantier) : abri, nourriture et corridors.',
    'Hôtels à insectes, nichoirs à mésanges, tas de bois et pierres pour hérissons et orvets.',
    'Laisser des zones d’herbe haute et des tiges sèches l’hiver pour les coccinelles et chrysopes.'] },
  { titre: 'Planches économes : buttes, carrés, spirales', emoji: '⛰️', points: [
    'Buttes de 1,2 m de large : on ne marche jamais dessus, la terre reste souple.',
    'Chemins de 40 à 50 cm couverts de BRF ou de carton.',
    'Carrés potagers surélevés près de la cuisine pour les légumes consommés chaque jour.',
    'Spirale aromatique pour mettre en 2 m² des aromates de milieux différents.'] },
  { titre: 'Boucler les cycles', emoji: '🔄', points: [
    'Composter déchets de cuisine et jardin (voir plans composteur et lombricomposteur).',
    'Fabriquer ses purins et paillis : consoude, ortie, fougère, tontes.',
    'Récolter ses graines des variétés reproductibles (tomates anciennes, haricots, salades).',
    'Un poulailler en zone 2 fournit œufs, fumier et mange limaces et larves.'] },
  { titre: 'Démarrer un jardin permaculture (étapes)', emoji: '🪜', points: [
    '1. Observer au moins une saison : soleil, vent, eau, passages (carnet et photos).',
    '2. Dessiner un plan : zones, chemins, points d’eau, arbres existants.',
    '3. Installer d’abord l’eau et les accès : cuve, chemins, éventuelle mare.',
    '4. Planter les structures longues (haies, arbres fruitiers) à l’automne ou en hiver.',
    '5. Préparer les planches sans bêcher : carton + 20 cm de matière organique (voir plan butte lasagne).',
    '6. Semer et planter par guildes (voir onglet Guildes) en mélangeant légumes, aromates et fleurs.',
    '7. Observer, noter, ajuster : chaque année le jardin demande moins de travail.'] }
];

const GUILDES = [
  { nom: 'Guilde du pommier', emoji: '🍎', centre: 'pommier', membres: [
      ['ail', 'éloigne les pucerons, limiterait la tavelure'], ['ciboulette', 'éloigne les pucerons'], ['capucine', 'plante-piège à pucerons, couvre-sol'],
      ['consoude', 'remonte la potasse, paillis fertilisant'], ['souci', 'attire syrphes et coccinelles'], ['bourrache', 'attire les pollinisateurs'], ['lavande', 'pollinisateurs et auxiliaires']],
    extra: 'Au pied : trèfle blanc comme couvre-sol, narcisses sur le pourtour du cercle contre les rongeurs (à 1 m du tronc).',
    plan: 'Cercle de 2 m de diamètre autour du tronc. Retirer le gazon, poser un carton, 10 cm de BRF, puis planter les membres en cercles successifs.' },
  { nom: 'Les trois sœurs', emoji: '🌽', centre: 'mais-doux', membres: [
      ['haricot-vert', 'fixe l’azote et grimpe sur le maïs'], ['courge', 'couvre le sol, retient l’humidité, décourage les adventices'], ['tournesol', 'tuteur supplémentaire, attire les pollinisateurs'], ['capucine', 'plante-piège à pucerons']],
    extra: 'Semer le maïs en premier ; planter haricots et courges quand le maïs a 15 cm.',
    plan: 'Butte de 1,5 m : maïs en carré (4 × 4 pieds), 2 haricots par pied de maïs, 1 courge tous les 1,2 m au bord.' },
  { nom: 'Guilde de la tomate', emoji: '🍅', centre: 'tomate', membres: [
      ['basilic', 'éloigne aleurodes et pucerons'], ['oeillet-inde', 'éloigne nématodes et aleurodes'], ['carotte', 'ameublit le sol, occupe l’espace'],
      ['persil', 'attire les syrphes'], ['ail', 'éloigne les araignées rouges'], ['bourrache', 'pollinisateurs et tomates plus vigoureuses'], ['souci', 'attire les auxiliaires']],
    extra: 'Entre les tomates : un basilic tous les 2 pieds, un œillet d’Inde aux angles. Éviter pommes de terre, fenouil, concombre.',
    plan: 'Rangs de tomates à 80 cm ; entre-rangs : carottes et persil ; bord de butte : œillets d’Inde, souci et bourrache.' },
  { nom: 'Guilde des choux', emoji: '🥬', centre: 'chou-pomme', membres: [
      ['aromatiques-vivaces', 'thym, sauge et romarin perturbent les papillons'], ['aneth', 'attire guêpes parasitoïdes et syrphes'], ['capucine', 'piège à pucerons'],
      ['celeri-rave', 'éloigne la piéride'], ['menthe', 'à garder en pot : éloigne les piérides'], ['souci', 'attire les auxiliaires']],
    extra: 'Pose d’un filet anti-insectes malgré tout : la guilde réduit les attaques sans les supprimer.',
    plan: 'Choux en quinconce à 50 cm ; thym et capucine en bordure ; aneth tous les 3 m en îlots.' },
  { nom: 'Guilde du fraisier', emoji: '🍓', centre: 'fraisier', membres: [
      ['ail', 'préventif des maladies du feuillage'], ['ciboulette', 'éloigne les pucerons'], ['poireau', 'occupe l’espace entre les rangs'],
      ['salade', 'couvre le sol, protège de la chaleur'], ['bourrache', 'améliore la pollinisation et le goût'], ['oeillet-inde', 'protège les racines des nématodes']],
    extra: 'Pailler de paille ; renouveler les plants tous les 3 ans ; éviter les choux à proximité.',
    plan: 'Rangs de fraisiers espacés de 40 cm avec une plante compagne tous les 3 pieds.' },
  { nom: 'Pommes de terre et compagnons', emoji: '🥔', centre: 'pomme-de-terre', membres: [
      ['haricot-vert', 'fixe l’azote, éloigne le doryphore'], ['chou-pomme', 'limite les maladies'], ['oeillet-inde', 'éloigne les nématodes'],
      ['capucine', 'piège à pucerons'], ['mais-doux', 'abri contre le vent et l’excès de soleil'], ['souci', 'attire les auxiliaires']],
    extra: 'Éviter tomates, courges, concombres et tournesols à côté.',
    plan: 'Une butte de 1,2 m : 2 rangs de pommes de terre, haricots nains entre les rangs, œillets d’Inde en bordure.' },
  { nom: 'Guilde de la courge et du concombre', emoji: '🥒', centre: 'courge', membres: [
      ['tournesol', 'support naturel et abri'], ['capucine', 'piège à pucerons, couvre-sol'], ['mais-doux', 'tuteur'], ['bourrache', 'pollinisation'], ['haricot-vert', 'fixe l’azote']],
    extra: 'Installer les tuteurs ou arceaux avant de planter : les fruits mûrissent à l’air.',
    plan: 'Poquet de 40 cm de compost par plant, tous les 1,5 m ; tournesols au nord pour ne pas ombrer.' },
  { nom: 'Guilde du pêcher et de l’abricotier', emoji: '🍑', centre: 'pecher', membres: [
      ['ail', 'préventif traditionnel de la cloque'], ['capucine', 'piège à pucerons'], ['consoude', 'fertilité du sol'], ['lavande', 'pollinisateurs']],
    extra: 'Planter à l’abri du vent, contre un mur ou une haie, et protéger les fleurs du gel.',
    plan: 'Cercle de 1,5 m : consoude et ail près du tronc, lavande côté sud.' }
];

const PLANTES_SERVICE = [
  ['consoude', 'Accumulateur de potasse : feuilles en paillis, purin, compost activé.'],
  ['ortie', 'Azote et fer : purin, compost, refuge de papillons ; laisser un coin sauvage.'],
  ['trèfle blanc', 'Couvre-sol fixateur d’azote sous les arbres et dans les allées.'],
  ['achillée millefeuille', 'Attire les auxiliaires, accélère le compost.'],
  ['bourrache', 'Pollinisateurs, paillis riche en potasse, fleurs comestibles.'],
  ['souci', 'Attire syrphes et coccinelles, soigne.'],
  ['capucine', 'Plante-piège à pucerons, comestible.'],
  ['œillet d’Inde', 'Éloigne les nématodes et aleurodes.'],
  ['lavande', 'Pollinisateurs, répulsif, bordures sèches.'],
  ['phacélie', 'Engrais vert mellifère, couvre le sol en 6 semaines.'],
  ['fenouil sauvage et aneth en fleurs', 'Attirent syrphes et chrysopes mangeurs de pucerons.']
];

const PERMA_MOIS = [
  ['Observer le jardin sous la pluie : repérer où l’eau stagne et où elle ruisselle.', 'Récupérer cartons et paille pour préparer les futures buttes.', 'Planter haies et arbres fruitiers à racines nues hors gel.'],
  ['Faire un plan du jardin avec zones, buttes et chemins (papier et crayon).', 'Fabriquer nichoirs et hôtels à insectes avant la nidification.', 'Semer sous abri et planifier les guildes de l’année.'],
  ['Monter les buttes lasagnes (carton, branches, feuilles, compost).', 'Planter consoude, lavande, aromates vivaces et petits fruits.', 'Installer la cuve de récupération d’eau avant les gros besoins.'],
  ['Semer fleurs compagnes (capucine, souci, œillet d’Inde) entre les légumes.', 'Pailler dès que le sol se réchauffe, sans étouffer les semis.', 'Laisser les premières herbes spontanées : elles nourrissent les auxiliaires.'],
  ['Couper la consoude pour le paillis et le purin (1re coupe).', 'Planter les guildes de tomates et des trois sœurs après les Saints de glace.', 'Surveiller les pucerons : installer des plantes-pièges, laisser agir les coccinelles.'],
  ['Pailler tout le sol nu avant les chaleurs.', 'Installer les oyas ou le goutte-à-goutte sous le paillis.', 'Laisser quelques salades et carottes monter à graines pour les syrphes et pour récolter les graines.'],
  ['Arroser au pied le matin ; remplir la mare en cas d’évaporation.', 'Faire sécher aromates et récolter les graines de fleurs.', 'Laisser une zone de pelouse haute pour les insectes.'],
  ['Semer des engrais verts sur les planches libérées (phacélie, sarrasin, moutarde).', 'Faire le point sur les réussites et échecs dans le carnet.', 'Préparer les conserves, sécher fruits et légumes.'],
  ['Planter des fraisiers et diviser les vivaces (consoude, ciboulette).', 'Semer le trèfle incarnat et le seigle-vesce comme couverture d’hiver.', 'Commencer à amasser les feuilles mortes pour le paillage.'],
  ['Planter l’ail, les échalotes et les fèves en buttes paillées.', 'Ramasser feuilles et tontes : le carburant du compost de l’année.', 'Planter arbres fruitiers et haies dès la fin octobre.'],
  ['Amender les buttes au compost mûr et pailler épais pour l’hiver.', 'Installer les nichoirs et laisser tiges sèches et tas de bois pour la faune.', 'Planter arbres, haies et vivaces à racines nues.'],
  ['Observer le jardin en hiver : ombres, gel, eau, vent (précieux pour le plan).', 'Réparer et fabriquer : buttes, tuteurs, composteur, hôtels à insectes.', 'Commander des graines de variétés anciennes et reproductibles.']
];

/* ===================== Plans de fabrication ===================== */
const FAB = [
  { id: 'composteur', nom: 'Composteur à 3 bacs en palettes', emoji: '♻️', niveau: 'Facile', duree: '3 à 4 h', cout: '0 à 30 €', schema: 'composteur',
    resume: 'Un bac pour remplir, un pour mûrir, un pour utiliser : du compost mûr en 6 à 9 mois.',
    dims: '3 bacs de 1 m × 1 m × 1 m (3 m × 1 m au total)',
    materiel: ['8 à 10 palettes bois marquées HT (traitées à chaleur), jamais « MB »', '24 vis à bois de 60 mm', '3 charnières ou verrous (face avant amovible)', 'Grillage ou bâche de couverture', 'Clous, marteau, visseuse, scie'],
    etapes: [
      'Choisir un emplacement mi-ombragé, de plain-pied, accessible en brouette, à 10 m de la cuisine si possible.',
      'Laisser le sol nu (les vers de terre montent dans le tas) ou poser une couche de branches pour l’aération.',
      'Dresser le mur du fond avec 3 palettes alignées (1 par bac) puis 2 séparations et 2 côtés extérieurs, soit 4 palettes ; tout visser ensemble et à l’équerre.',
      'Laisser la face avant libre : elle sera fermée par des planches amovibles.',
      'Fabriquer la face avant avec des planches amovibles ou une palette à charnières pour retourner facilement le tas.',
      'Remplir le bac 1 en alternant couches vertes (épluchures, tontes) et brunes (feuilles, carton, paille) en parts égales.',
      'Quand le bac 1 est plein, transvaser dans le bac 2 en mélangeant : le tas se réchauffe, puis mûrit 3 à 6 mois ; recommencer dans le bac 1.',
      'Utiliser le compost du bac 3 : il est mûr quand il est brun foncé, friable et sent la forêt.'],
    conseils: ['Rapport idéal : une moitié de matières azotées (humides, vertes), une moitié carbonées (sèches, brunes).', 'Humidité d’une éponge essorée : arroser si sec, ajouter du carbone si détrempé.', 'Éviter viande, poisson, produits laitiers et plantes malades.', 'Couvrir d’une bâche pour garder chaleur et humidité.'] },

  { id: 'butte-lasagne', nom: 'Butte de culture en lasagne', emoji: '⛰️', niveau: 'Moyen', duree: '1 journée', cout: '0 à 50 €', schema: 'butte',
    resume: 'Une butte sans bêchage qui construit un sol riche en recyclant carton, branches et déchets verts.',
    dims: 'Largeur 1,2 m · longueur 3 à 10 m · hauteur 60 à 80 cm au départ (tassement de moitié)',
    materiel: ['Cartons bruts sans scotch ni encre colorée', 'Branches et bois mort (diamètre 2 à 10 cm)', 'Feuilles mortes, tontes de gazon, paille', 'Compost mûr ou fumier décomposé (15 à 20 cm)', 'Terre végétale ou compost pour la couche de semis', 'Fourche, brouette, arrosoir'],
    etapes: [
      'Tracer la butte au cordeau (1,2 m × longueur). Tondre ras ou faucher la végétation et la laisser sur place.',
      'Poser une couche de cartons chevauchés de 10 cm. Arroser abondamment.',
      'Couche 1 : grosses branches et bois mort (20 à 30 cm), qui retiennent l’eau et se décomposent lentement.',
      'Couche 2 : branchages fins, mottes d’herbe retournées côté racines vers le haut (15 cm).',
      'Couche 3 : alternance de feuilles, tontes et paille humides (20 à 30 cm), en tassant légèrement.',
      'Couche 4 : 15 à 20 cm de compost mûr ou de fumier bien décomposé.',
      'Couche 5 : 5 cm de terre végétale ou de terreau pour les semis ; couvrir de 5 à 10 cm de paille.',
      'Planter ou semer après 1 à 2 semaines. Idéal pour courges, tomates et choux la 1re année.'],
    conseils: ['Faire la butte à l’automne : elle sera prête au printemps.', 'La 1re année cultiver des gourmands ; la 2e, des racines.', 'Ajouter 5 cm de compost chaque automne ; la butte se tasse de moitié en 2 ans.', 'Chemins de 40 cm en BRF entre les buttes.'] },

  { id: 'spirale', nom: 'Spirale aromatique', emoji: '🌀', niveau: 'Moyen', duree: '1 journée', cout: '50 à 150 €', schema: 'spirale',
    resume: '2 m² qui créent 5 microclimats : sec et chaud au sommet, frais et humide à la base.',
    dims: 'Diamètre 1,8 à 2 m · hauteur 80 cm à 1 m · murette de pierres sèches en spirale',
    materiel: ['40 à 60 pierres ou briques (récup., roches locales)', 'Gravier 10 à 20 L (drainage)', 'Sable 100 L pour la zone sèche', 'Terre végétale et compost 200 L', 'Carton pour le fond', 'Grande pierre ou seau pour la mini-mare (facultatif)'],
    etapes: [
      'Choisir un endroit ensoleillé près de la cuisine, avec l’entrée de la spirale vers le sud.',
      'Tracer un cercle de 2 m. Poser du carton pour étouffer l’herbe.',
      'Commencer au centre : monter la murette en spirale vers l’extérieur, à 30 cm de haut au départ, en finissant à ras du sol.',
      'Remplir le centre de gravier (drainage) puis de terre mélangée avec du sable en haut (sec), de compost en bas (riche).',
      'Monter jusqu’à 80 cm au sommet ; tasser et arroser pour que la terre se stabilise 2 semaines.',
      'Facultatif : creuser une mini-mare (bac enterré) au point bas, à l’exposition nord, pour le cresson et les grenouilles.',
      'Planter par zone, du haut vers le bas, et pailler de gravillons ou de paille.'],
    conseils: ['Sommet (très sec) : thym, romarin, lavande, sauge, origan.', 'Milieu haut : sarriette, estragon, ciboulette.', 'Milieu bas : persil, cerfeuil, coriandre.', 'Base humide : menthe (en pot), cresson, ciboulette.', 'Arroser plus la base ; le haut se contente de pluie.'] },

  { id: 'carre-sureleve', nom: 'Carré potager surélevé (1,2 × 1,2 m)', emoji: '🟫', niveau: 'Facile', duree: '2 à 3 h', cout: '40 à 100 €', schema: null,
    resume: 'Pratique, accessible sans se baisser, parfait près de la cuisine pour salades, aromates et radis.',
    dims: '1,2 m × 1,2 m × 30 à 40 cm de haut',
    materiel: ['4 planches de 120 cm, épaisseur 25 à 28 mm, hauteur 30 à 40 cm, en mélèze, douglas ou châtaignier non traités', '4 tasseaux d’angle de 40 cm', 'Vis inox 5 × 50', 'Carton brut', 'Remplissage : branches, feuilles, compost mûr, terreau', 'Grillage anti-taupes (facultatif)'],
    etapes: [
      'Assembler les planches avec un tasseau à chaque angle pour former un carré.',
      'Poser le cadre sur la terre ou l’herbe ; nettoyer l’herbe et poser du carton au fond.',
      'Remplir de bas en haut : 10 cm de branches, 10 cm de feuilles et tontes, 15 cm de compost mûr mélangé à de la terre.',
      'Tracer 16 cases de 30 cm (cordelette ou baguettes) : méthode du potager au carré.',
      'Planter 1 plante grande ou 4 à 16 petites par case selon la culture : 1 tomate, 4 salades, 9 oignons, 16 radis…',
      'Pailler 5 cm de paille pour protéger du dessèchement.'],
    conseils: ['Largeur maximale 1,2 m pour tout atteindre sans marcher dessus.', 'Remplacer 3 à 5 cm de tassement chaque printemps par du compost.', 'Mélanger légumes, aromates et fleurs : un compagnon par case.'] },

  { id: 'oya', nom: 'Oya : jarre d’irrigation poreuse', emoji: '🏺', niveau: 'Facile', duree: '30 min', cout: '5 à 15 € par oya', schema: null,
    resume: 'Une jarre en terre cuite enterrée qui diffuse l’eau lentement : jusqu’à 70 % d’eau économisée.',
    dims: 'Pot en terre cuite non vernie de 2 à 4 L, enterré, col dépassant de 2 cm',
    materiel: ['2 pots en terre cuite non vernis identiques (ou 1 pot avec bouchon)', 'Silicone ou colle étanche pour assembler les deux pots goulot contre goulot', 'Bouchon ou soucoupe pour couvrir', 'Pelle'],
    etapes: [
      'Boucher le trou du fond d’un des pots avec du silicone ou une pierre plate.',
      'Assembler les deux pots goulot contre goulot avec le silicone, ou utiliser un seul pot bouché.',
      'Creuser un trou de la profondeur de l’oya, au milieu de la zone à arroser.',
      'Enterrer l’oya en laissant dépasser 2 cm de l’ouverture, remblayer et tasser.',
      'Remplir d’eau, boucher, puis pailler autour.',
      'Remplir à nouveau toutes les 1 à 2 semaines selon la chaleur.'],
    conseils: ['Un oya arrose un rayon de 40 à 60 cm.', 'Placer entre 2 pieds de tomates ou de courges.', 'Eau de pluie recommandée : moins de calcaire qui colmate les pores.'] },

  { id: 'recup-eau', nom: 'Récupérateur d’eau de pluie', emoji: '🛢️', niveau: 'Moyen', duree: '3 à 4 h', cout: '100 à 300 €', schema: null,
    resume: 'Une cuve de 500 à 1 000 L alimentée par la gouttière : l’arrosage du jardin sans eau du réseau.',
    dims: 'Cuve 500 à 1 000 L sur un socle de 30 à 50 cm',
    materiel: ['Cuve opaque (cubitainer 1 000 L, fût plastique ou citerne)', 'Collecteur de gouttière avec filtre (ou crapaudine)', 'Tuyau d’évacuation du trop-plein de 40 mm', 'Robinet de vidange, 1 raccord pour tuyau d’arrosage', 'Socle : parpaings ou palette renforcée', 'Grille anti-moustiques pour l’ouverture'],
    etapes: [
      'Choisir un emplacement stable près d’une gouttière, de niveau, à l’ombre ou à l’abri du soleil.',
      'Construire le socle avec 6 parpaings ou une dalle (la cuve pleine pèse 1 tonne par m³).',
      'Poser un collecteur avec filtre sur la descente de gouttière, qui dirige l’eau vers la cuve.',
      'Raccorder le trop-plein à un fossé, une baissière ou une mare, jamais au pied des murs.',
      'Installer le robinet de soutirage en bas de la cuve, au-dessus du socle.',
      'Couvrir l’ouverture d’une grille fine et d’un couvercle pour éviter moustiques et lumière (qui fait pousser des algues).',
      'Brancher un tuyau ou un arrosoir à un robinet de départ ; vider en hiver les petits modèles pour éviter le gel.'],
    conseils: ['1 mm de pluie sur 1 m² de toit donne 1 L : un toit de 50 m² et 700 mm par an fournit 35 m³.', 'Ne jamais utiliser une toiture en amiante ou en cuivre pour arroser les légumes.', 'Cette eau n’est pas potable.'] },

  { id: 'hotel-insectes', nom: 'Hôtel à insectes', emoji: '🐞', niveau: 'Facile', duree: '2 h', cout: '0 à 20 €', schema: null,
    resume: 'Abri pour abeilles solitaires, coccinelles, chrysopes, perce-oreilles : des auxiliaires gratuits.',
    dims: 'Cadre de 50 × 60 cm, profondeur 20 à 30 cm, toit incliné',
    materiel: ['Palette ou planches non traitées pour le cadre', 'Bûches de bois dur percées de trous de 3 à 10 mm, profondeur 10 à 15 cm', 'Tiges creuses (bambou, ronce, sureau) de 15 cm', 'Briques creuses, tuiles, pommes de pin, paille, copeaux', 'Grillage fin pour tenir le tout', 'Chute de toiture ou planche pour le toit'],
    etapes: [
      'Monter le cadre et le diviser en compartiments avec des planches.',
      'Remplir chaque compartiment : bûches percées (abeilles maçonnes), tiges creuses (osmies), pommes de pin (chrysopes), paille et copeaux (coccinelles), briques creuses (guêpes solitaires).',
      'Fixer le grillage devant pour retenir les matériaux et dissuader les oiseaux.',
      'Poser un toit incliné qui déborde de 10 cm pour garder au sec.',
      'Installer à 1 m du sol, orienté sud ou sud-est, à l’abri du vent, près de fleurs et haies.'],
    conseils: ['Percer perpendiculairement aux fibres, trous propres sans éclat.', 'Mettre en place en février, avant l’éveil des insectes.', 'Ne rien nettoyer : la vie s’installe dans les galeries.'] },

  { id: 'nichoir', nom: 'Nichoir à mésanges', emoji: '🐦', niveau: 'Facile', duree: '1 h', cout: '5 à 10 €', schema: null,
    resume: 'Une famille de mésanges consomme des centaines de chenilles par jour au printemps.',
    dims: 'Fond 12 × 12 cm · hauteur avant 25 cm · trou Ø 28 mm (mésange bleue) ou 32 mm (charbonnière)',
    materiel: ['Planche d’épicéa ou de pin brut non traité de 15 à 20 mm, 1 m × 15 cm', 'Clous ou vis inox', 'Charnière ou languette en cuir pour une paroi amovible', 'Scie cloche de 28 ou 32 mm, perceuse', 'Crochet ou fil de fer galvanisé pour l’accroche'],
    etapes: [
      'Débiter : fond 12 × 12 cm, 2 côtés de 12 × 25 cm (hauteur de la façade), façade de 12 × 25 cm, dos de 14 × 35 cm, toit de 18 × 18 cm.',
      'Percer le trou de 28 ou 32 mm à 15 à 18 cm au-dessus du fond, centré sur la façade, sans perchoir (il aiderait les prédateurs).',
      'Assembler fond, côtés, façade et dos ; mettre une paroi mobile pour nettoyer chaque automne.',
      'Poser le toit incliné vers l’arrière avec un débord de 5 cm ; ne pas peindre ni vernir.',
      'Fixer à 2 à 4 m de haut sur un tronc ou un mur, orienté est ou sud-est, légèrement penché vers l’avant, loin des chats.',
      'Installer en automne ou en hiver, nettoyer en octobre en retirant l’ancien nid.'],
    conseils: ['Prévoir 1 nichoir pour 500 m² et un point d’eau.', 'Laisser un perchoir de branches à proximité (pas sur le nichoir).', 'Nourrir en hiver sans pain ni lait : graines de tournesol, boules de graisse sans filet.'] },

  { id: 'tipi', nom: 'Tipi et arches pour haricots, concombres et courges', emoji: '🔺', niveau: 'Facile', duree: '30 min', cout: '0 à 15 €', schema: null,
    resume: 'Un tuteurage vertical qui gagne de la place et crée de l’ombre pour les salades.',
    dims: 'Tipi : 6 à 8 perches de 2,40 m, cercle de 1,2 m · Arche : 2 arceaux de 2 m espacés de 3 m',
    materiel: ['6 à 8 perches de noisetier, châtaignier ou bambou de 2,4 m', 'Ficelle de chanvre ou de sisal', 'Pour l’arche : 2 arceaux de grillage rigide ou de fer à béton + fil', 'Pioche ou barre à mine pour faire les trous'],
    etapes: [
      'Tracer un cercle de 1,2 m de diamètre.',
      'Planter les perches à 30 cm de profondeur tous les 40 cm, en les inclinant vers le centre.',
      'Rassembler les têtes à 2 m de haut et les ficeler solidement avec 4 à 5 tours ; ajouter une ceinture de ficelle à mi-hauteur.',
      'Semer 2 haricots (ou 1 plant de concombre) au pied de chaque perche.',
      'Pour une arche : planter les arceaux dans les buttes et les relier par un faîtage de fil.'],
    conseils: ['Laisser une ouverture : les enfants adorent s’y cacher.', 'Associer capucine ou tournesol au pied.', 'Éviter les haricots d’un même emplacement 2 années de suite.'] },

  { id: 'chassis', nom: 'Châssis froid (mini-serre)', emoji: '🪟', niveau: 'Moyen', duree: '3 h', cout: '0 à 50 €', schema: null,
    resume: 'Gagner 3 semaines au printemps et protéger salades et mâche en hiver avec une vieille fenêtre.',
    dims: 'Caisse 1,2 × 0,8 m, hauteur arrière 40 cm, avant 25 cm',
    materiel: ['Vieille fenêtre ou lot de fenêtres en double vitrage ou polycarbonate', 'Planches de bois non traité ou palettes', '2 charnières, 1 tige d’aération', 'Vis, tasseaux'],
    etapes: [
      'Construire une caisse aux dimensions de la fenêtre : côté arrière plus haut que l’avant pour un angle de 15 à 20°.',
      'Poser sur la planche de culture, orienter la pente face au sud.',
      'Fixer la fenêtre avec 2 charnières à l’arrière.',
      'Placer une tige d’aération pour entrouvrir par temps doux.',
      'Remplir de compost ou de terre bien tamisée et semer salades, radis, épinards, carottes précoces.'],
    conseils: ['Ouvrir dès que la température dépasse 15 °C.', 'En hiver, couvrir d’un voile d’hivernage lors des grosses gelées.', 'Remplacer le verre par du polycarbonate si des enfants sont présents.'] },

  { id: 'lombricompost', nom: 'Lombricomposteur à bacs empilés', emoji: '🪱', niveau: 'Facile', duree: '1 h', cout: '30 à 80 €', schema: null,
    resume: 'Transforme les épluchures en humus et en « thé » de compost, même sur un balcon.',
    dims: '3 bacs empilables de 40 × 60 cm, 25 cm de haut',
    materiel: ['3 bacs plastiques opaques empilables', 'Perceuse (trous de 6 mm)', 'Robinet pour le bac du bas (jus)', 'Couvercle', '500 g à 1 kg de vers Eisenia fetida (lombrics de fumier)', 'Carton et papier journal humide'],
    etapes: [
      'Percer le fond des bacs 1 et 2 (nombreux trous de 6 mm) et quelques trous d’aération dans les couvercles.',
      'Installer le robinet au bas du bac 3 qui récupère le jus ; incliner légèrement vers le robinet.',
      'Mettre du carton humide dans le bac 2, ajouter les vers, 1 litre de déchets.',
      'Nourrir par petites quantités : épluchures de fruits et légumes, marc de café, sachets de thé, carton ; ni agrumes en excès, ni viande, ni laitages.',
      'Quand le bac 2 est plein, poser le bac 1 par-dessus : les vers y migrent ; récupérer le compost du bac 2.',
      'Récolter le jus : diluer à 10 % dans l’eau pour arroser.'],
    conseils: ['Température idéale 15 à 25 °C : à l’abri du gel et du soleil.', 'Le tas doit rester humide comme une éponge essorée.', 'Compter 6 à 8 semaines de démarrage.'] },

  { id: 'mare', nom: 'Mare naturelle de jardin', emoji: '🐸', niveau: 'Avancé', duree: '1 à 2 jours', cout: '100 à 300 €', schema: null,
    resume: 'Refuge de grenouilles, libellules et hérissons qui régulent limaces et moustiques.',
    dims: '3 à 6 m² · profondeur 60 à 80 cm au centre · berges en pente douce (1/3)',
    materiel: ['Bâche EPDM 1 mm (ou argile) de la taille du trou + 1 m de bord', 'Feutre géotextile de protection', 'Sable fin 100 L', 'Pierres, graviers, bois pour les bords', 'Plantes aquatiques locales (iris des marais, menthe aquatique, nénuphar, myriophylle)', 'Cordeau, pelle, niveau'],
    etapes: [
      'Choisir un endroit semi-ombragé, éloigné des arbres à feuilles tombantes et d’un trop-plein de cuve pour l’alimenter.',
      'Creuser en cuvette irrégulière avec 2 paliers : zone profonde (60-80 cm), zone moyenne (30 cm), zone de marais (10 cm).',
      'Retirer les pierres, poser 5 cm de sable puis le feutre géotextile.',
      'Dérouler la bâche sans la tendre, laisser 30 cm de recouvrement en bordure.',
      'Remplir avec de l’eau de pluie (pas de réseau si possible) ; poser des pierres pour dissimuler la bâche.',
      'Planter et laisser faire : ne mettre ni poissons ni plantes invasives, ne pas introduire de grenouilles : elles viendront seules.'],
    conseils: ['Prévoir une rampe de sortie pour les hérissons.', 'Ne jamais vider ni nettoyer au karcher.', 'Retirer une partie des algues filamenteuses avec un râteau en fin d’été.'] },

  { id: 'haie', nom: 'Haie champêtre fruitière', emoji: '🌳', niveau: 'Moyen', duree: '1 journée pour 20 m', cout: '2 à 5 € le plant', schema: null,
    resume: 'Brise-vent, abri, nourriture et corridor pour la faune : jusqu’à 10 fruits différents.',
    dims: '2 rangs décalés espacés de 50 cm, plants tous les 1 m (60 cm pour les arbustes)',
    materiel: ['Plants à racines nues (nov-mars) ou en godet', 'Paillage biodégradable (paille, BRF) ou toile de chanvre', 'Piquets et protections contre chevreuils', 'Pioche, bêche, arrosoir'],
    etapes: [
      'Tracer deux lignes parallèles espacées de 50 cm sur sol non gelé.',
      'Retirer le gazon sur 1 m de large et poser du carton.',
      'Planter en quinconce en mélangeant les espèces (voir liste), racines pralinées dans un mélange de terre et d’eau.',
      'Arroser copieusement et pailler de 10 cm.',
      'Tailler à 30 cm la 1re année pour densifier.',
      'Tailler chaque année après floraison sans dépasser 2 m.'],
    conseils: ['Arbustes : noisetier, cornouiller mâle, sureau noir, groseillier, cassissier, églantier, aubépine, prunellier.', 'Arbres : pommier sauvage, poirier, cerisier, noyer au nord.', 'Planter en novembre pour une reprise optimale.', 'Éloigner de 2 m des limites de propriété selon règles locales.'] }
  ,
  { id: 'pyramide-fraisiers', nom: 'Pyramide de fraisiers à 3 étages', emoji: '🍓', niveau: 'Facile', duree: '3 à 4 h', cout: '60 à 120 €', schema: null,
    resume: '30 fraisiers sur 1,4 m² au sol : récolte à hauteur de main, moins de limaces, fruits propres.',
    dims: 'Base 1,2 × 1,2 m · 3 cadres empilés de 120, 80 et 40 cm de côté · 25 cm de haut chacun · hauteur totale 75 cm',
    materiel: ['12 planches de 25 cm de large, 2,7 cm d’épaisseur : 4 × 1,2 m, 4 × 0,8 m, 4 × 0,4 m (mélèze, douglas ou châtaignier non traité)', '12 tasseaux d’angle de 4 × 4 cm, longueur 25 cm', '48 vis inox 4 × 50 mm', 'Carton brun, 10 L de branchages et broyat pour le fond du cadre 1', 'Environ 560 L de terreau mélangé à du compost (soit 0,36 + 0,16 + 0,04 m³)', 'Paille ou feuilles de chêne pour le paillage', '30 plants de fraisiers (variétés remontantes et non remontantes mélangées)'],
    etapes: [
      'Choisir un endroit ensoleillé (6 h de soleil), près de la cuisine, sur sol plat. Poser du carton sur l’herbe.',
      'Assembler chaque cadre : 4 planches en carré, vissées sur 4 tasseaux d’angle placés à l’intérieur (2 vis par jonction), en pré-perçant.',
      'Poser le cadre de 1,2 m, mettre 10 cm de branchages et de broyat au fond, puis du terreau mélangé au compost jusqu’au bord.',
      'Poser le cadre de 0,8 m au centre du premier, à 20 cm des bords, et le remplir. Poser le cadre de 0,4 m à 20 cm du précédent, et le remplir.',
      'Tasser légèrement, arroser largement pour que la terre se stabilise. Compléter si elle s’est affaissée.',
      'Planter les fraisiers tous les 25 cm sur chaque marche : environ 16 sur le cadre 1, 10 sur le cadre 2 et 4 sur le cadre 3, collet à la surface.',
      'Pailler, puis arroser au pied (ou installer un goutte-à-goutte sur les trois niveaux). Les marches du haut se dessèchent plus vite.'],
    conseils: ['Mettre les variétés les plus précoces sur le niveau le plus ensoleillé et les remontantes en haut.', 'Les marches du haut sèchent plus vite : arroser tous les jours en été ou pailler épais.', 'Renouveler les plants tous les 3 ans : prélever des stolons (voir le guide Boutures).', 'Associer des aromates (ciboulette, thym) et des œillets d’Inde pour éloigner les pucerons.', 'Entretien en hiver : pailler et couvrir d’un voile si le gel est fort.'] },

  { id: 'totem-fraisiers', nom: 'Totem (tour de culture) en grillage', emoji: '🗼', niveau: 'Moyen', duree: '2 à 3 h', cout: '25 à 50 €', schema: null,
    resume: 'Une colonne de 40 cm de diamètre et 1,2 m de haut : 28 plants sur moins de 0,15 m² au sol. Idéal pour fraises, salades et aromates sur une terrasse.',
    dims: 'Diamètre 40 cm · hauteur 1,2 m · tube central perforé de 8 cm · fentes de plantation tous les 20 cm',
    materiel: ['1 bande de grillage rigide galvanisé de 1,3 m × 1,25 m (maille 5 × 5 cm)', '1 m² de toile de jute, de géotextile ou de paille serrée pour doubler le grillage', 'Fil de fer ou colliers pour fermer le cylindre', '1 tube PVC ou drain de 8 cm de diamètre, 1,2 m, percé de trous de 6 mm tous les 10 cm', '20 L de gravier ou de billes d’argile', '80 à 100 L de terreau mélangé à du compost', '24 plants de fraisiers pour les côtés et 4 plants d’aromates pour le sommet'],
    etapes: [
      'Rouler la bande de grillage en cylindre de 40 cm de diamètre et fermer avec du fil de fer ou des colliers.',
      'Doubler l’intérieur de toile de jute ou de géotextile, ou le garnir de paille serrée (10 cm d’épaisseur).',
      'Placer le cylindre debout sur le sol, plan et à l’ensoleillement, avec 10 cm de gravier au fond.',
      'Poser le tube perforé au centre, puis remplir le pourtour de terreau mélangé au compost, par couches de 25 cm, en tassant.',
      'Remplir le tube de gravier (il distribue l’eau vers le bas). Arroser par le tube.',
      'Découper des fentes de 8 cm à travers le grillage et la toile, tous les 20 cm en hauteur, 6 par étage, décalées d’un étage à l’autre.',
      'Insérer chaque plant de côté, racines à l’intérieur. Planter 4 aromates en haut. Pailler.'],
    conseils: ['Arroser toujours par le tube central, jamais seulement par le haut.', 'Le totem sèche vite : arroser tous les jours en été, ou le doubler d’une bouteille poreuse (oya).', 'Tourner le totem d’un quart de tour toutes les semaines pour un soleil régulier.', 'Mettre au même étage des plants de la même variété, pour récolter ensemble.', 'Vider et remplacer le terreau tous les 2 ans.'] },

  { id: 'espalier', nom: 'Espalier : arbres fruitiers palissés sur un mur ou une clôture', emoji: '🍎', niveau: 'Moyen', duree: '1 journée', cout: '40 à 120 €', schema: null,
    resume: 'Pommiers, poiriers, figuiers, vignes ou framboisiers palissés sur 4 fils de fer : beaucoup de fruits sur très peu de place, avec la chaleur du mur.',
    dims: '4 fils à 40, 80, 120 et 160 cm · fils à 15 cm du mur · poteaux tous les 2,5 à 3 m · arbre en palmette ou en cordons horizontaux',
    materiel: ['Fil de fer galvanisé de 2,5 à 3 mm : environ 3 m par fil et par arbre', '2 poteaux de 2,2 m (ou des vis à œil dans le mur) par tranche de 3 m', '8 tendeurs de fil', 'Raphia ou liens souples pour attacher', 'Arbres fruitiers de 2 ans formés en espalier ou en palmette', 'Compost et paillage'],
    etapes: [
      'Choisir un mur ou une clôture exposé au sud, à l’est ou à l’ouest, à l’abri des vents dominants.',
      'Fixer les poteaux tous les 2,5 à 3 m, scellés ou enfoncés de 50 cm, ou poser des vis à œil dans le mur pour que le fil soit à 15 cm du mur.',
      'Tendre 4 fils horizontaux à 40, 80, 120 et 160 cm du sol avec des tendeurs. Bien serrés.',
      'Planter l’arbre à 20 à 30 cm du mur, légèrement incliné vers lui. Arroser et pailler.',
      'Palisser les branches charpentières sur les fils, à l’horizontale pour un cordon, à 45° pour une palmette. Attacher sans serrer.',
      'En juin-juillet, pincer les jeunes pousses à 4 ou 5 feuilles. En hiver, tailler les rameaux courts à 2 ou 3 yeux.',
      'Arroser régulièrement les 2 premières années, plus souvent près du mur sec.'],
    conseils: ['Pommier sur porte-greffe M9 ou M26, poirier sur cognassier : ils restent petits et fructifient vite.', 'Figuier et vigne : mur sud. Framboisier : fils à 1,2 et 1,6 m.', 'Choisir des variétés auto-fertiles ou planter deux variétés qui fleurissent en même temps.', 'Ne pas planter contre un mur d’où ruisselle l’eau d’un toit.', 'Sous l’arbre : ciboulette, capucine et consoude éloignent les ravageurs.'] },

  { id: 'allees', nom: 'Allées et chemins de récolte', emoji: '🚶', niveau: 'Facile', duree: '1 à 3 h', cout: '0 à 80 €', schema: null,
    resume: 'Des allées bien dimensionnées évitent de piétiner la terre et facilitent la récolte, le désherbage et la brouette.',
    dims: 'Planches de 1,2 m · allées de 40 à 50 cm entre planches · allée principale de 80 à 100 cm · planches de 3 à 6 m de long',
    materiel: ['Cordeau et piquets pour tracer', 'Carton brun sans impression (couche anti-herbes)', 'Copeaux de bois, paille ou broyat : 8 à 10 cm d’épaisseur', 'Facultatif : bordures en planches, pierres ou briques', 'Ou graines de trèfle nain pour une allée enherbée'],
    etapes: [
      'Tracer les planches de 1,2 m de large au cordeau : on atteint le milieu de chaque côté sans marcher sur la terre (60 cm de portée).',
      'Prévoir 40 à 50 cm d’allée entre deux planches. L’allée principale, où passe la brouette, fait 80 à 100 cm.',
      'Limiter la longueur des planches à 5 ou 6 m, avec un passage transversal pour éviter les détours.',
      'Orienter les planches nord-sud pour que le soleil soit réparti des deux côtés.',
      'Étaler du carton sur les allées, le mouiller, puis couvrir de 8 à 10 cm de copeaux ou de paille.',
      'Ne plus marcher sur les planches : tout ce qui se fait depuis l’allée reste souple et aéré.',
      'Renouveler le paillage chaque année : la couche d’en dessous se décompose et sert de compost pour les planches.'],
    conseils: ['Une allée en trèfle nain se tond et fixe l’azote.', 'Pente légère (1 à 2 %) pour évacuer l’eau, jamais d’allée creuse.', 'Dans un petit jardin, une allée de 30 cm minimum reste praticable.', 'Rapprocher les planches de la cuisine pour le quotidien : aromates, salades.', 'Garder les allées en copeaux à distance des arbres fruitiers pour éviter les collets humides.'] }

  ,
  { id: 'sechoir-solaire', nom: 'Séchoir solaire à clayettes', emoji: '☀️', niveau: 'Moyen', duree: '1 journée', cout: '60 à 150 €', schema: null,
    resume: 'Sécher pommes, poires, prunes, tomates, herbes et champignons grâce au soleil, sans électricité : séchage plus rapide et plus propre qu’au grenier, à l’abri des insectes et de la pluie.',
    dims: 'Capteur incliné de 0,6 × 1,08 m (35°) · caisson de 0,6 × 0,6 × 0,8 m · 6 clayettes de 50 × 50 cm espacées de 12 cm · hauteur totale 1,40 m · surface de séchage 1,5 m²',
    materiel: ['Contreplaqué extérieur ou bois brut non traité de 15 mm (jamais de bois traité autoclave ni de panneau aggloméré) : 2 côtés de 60 × 80 cm, fond et dessus 60 × 60 cm, porte 60 × 80 cm', '4 tasseaux 4 × 4 cm de 1,2 m (pieds et cadre du capteur) ; 24 tasseaux 2,5 × 2,5 cm de 50 cm pour les clayettes', '1 plaque de polycarbonate alvéolaire 6 mm de 60 × 108 cm (ou une vitre de 4 mm en 60 × 108 cm)', 'Tôle ou feuille d’aluminium peinte en noir mat (peinture thermique sans solvant) 56 × 100 cm pour l’absorbeur', 'Isolation du fond et des côtés du capteur : 3 cm de liège ou de laine de bois', 'Moustiquaire en inox ou grille à insectes de 60 × 8 cm pour l’entrée d’air et la sortie', 'Treillis inox alimentaire (maille 5 mm) ou toile de coton fine : environ 1,6 m² pour les clayettes', 'Vis inox 4 × 40 mm (60), charnières et loquet, mastic silicone alimentaire pour le vitrage', 'Thermomètre simple à placer dans le caisson'],
    etapes: [
      'Placer le séchoir à l’endroit le plus ensoleillé du jardin, orienté plein sud, sans ombre de 10 h à 17 h, légèrement surélevé du sol.',
      'Construire le capteur : cadre de 60 × 108 cm en tasseaux 4 × 4 cm. Poser l’isolant au fond, puis la tôle peinte en noir mat. Fermer par la plaque de polycarbonate, calfeutrée avec un joint silicone pour éviter les fuites d’air.',
      'Monter le caisson : assembler les 2 côtés, le fond et le dessus en contreplaqué ; ménager au fond une ouverture de 5 × 50 cm côté capteur (entrée d’air chaud) et au sommet à l’arrière une ouverture de 6 × 50 cm avec rabat contre la pluie. Poser une moustiquaire inox sur les deux ouvertures.',
      'Fixer en haut à l’intérieur de chaque côté 6 paires de taquets de 2 × 2 cm tous les 12 cm pour porter les clayettes.',
      'Fabriquer 6 clayettes de 50 × 50 cm : cadre en tasseaux 2,5 × 2,5 cm et fond en treillis inox ou toile de coton agrafée.',
      'Relier le capteur à la base du caisson avec une pente de 35° (0,9 m de long, 0,6 m de dénivelé) ; poser les pieds arrière de 60 cm.',
      'Monter la porte avant sur charnières avec loquet : elle doit fermer sans jour pour éviter les entrées de mouches.',
      'Charger les clayettes de fruits ou de légumes en couche unique, sans que les morceaux se touchent. Laisser sécher 1 à 3 jours (selon la météo) en tournant les clayettes une fois par jour (celles du bas sèchent plus vite).',
      'Vérifier le séchage : les fruits doivent être souples et sans jus apparent quand on les presse ; les légumes cassants et secs. Laisser refroidir, puis ranger en bocaux hermétiques et conditionner au sec.'],
    conseils: ['Température idéale dans le caisson : 45 à 60 °C. Au-dessus de 65 °C, la surface durcit et l’intérieur reste humide : ouvrir un peu la sortie d’air.', 'Préparer les produits : laver, trancher en tranches de 3 à 5 mm. Pommes et poires : tremper 5 minutes dans de l’eau citronnée pour qu’elles ne noircissent pas. Tomates : couper en deux, retirer les graines, saler légèrement.', 'Herbes aromatiques (thym, romarin, menthe, origan, sauge) : séchage en 1 jour, à l’ombre du caisson (couvrir d’un tissu fin) pour garder l’arôme.', 'Champignons : uniquement des espèces comestibles certaines. Séchage 1 à 2 jours ; vérifier avec un pharmacien mycologue.', 'Ne pas sécher par temps pluvieux ou humide (humidité de l’air supérieure à 80 %) : les produits moisissent. Un séchage de 2 jours, avec rentrée des clayettes la nuit, est parfaitement possible.', 'Conservation après séchage : bocaux en verre bien secs, rangés à l’abri de la lumière ; contrôler après 48 h : de la buée = séchage insuffisant, il faut remettre au séchoir.', 'Nettoyer les clayettes à l’eau chaude vinaigrée entre deux séries ; sécher le séchoir au soleil porte ouverte en fin de saison.'] }
];
