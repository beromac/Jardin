/* Fertilisation naturelle, traitements au jardin, rotation, associations et engrais verts.
   Les doses sont indicatives ; pour tout produit du commerce, suivre l’étiquette.
   Utiliser uniquement des produits autorisés en agriculture biologique. */

const FERTILISANTS = [
  { id: 'compost', nom: 'Compost mûr', emoji: '♻️',
    quoi: 'Amendement de base : nourrit le sol, améliore sa structure et sa rétention d’eau.',
    comment: [
      'Épandre 3 à 5 L par m² (une couche de 1 à 2 cm) en surface, chaque année, sans enfouir profondément.',
      'Le compost est mûr quand il sent la forêt, est brun foncé et friable (6 à 12 mois).',
      'Réserver les gros apports aux cultures gourmandes : tomates, courges, choux, poireaux, céleri.'
    ],
    quand: 'Automne (planches vides) ou début de printemps (avant plantation).' },
  { id: 'fumier', nom: 'Fumier bien décomposé', emoji: '🐴',
    quoi: 'Apport d’azote et d’humus (cheval, vache, mouton, poule).',
    comment: [
      'Toujours bien décomposé (au moins 6 mois) : le fumier frais brûle les racines.',
      'Dose : 3 à 5 kg/m² (cheval/vache) ; 0,5 kg/m² pour la fiente de poule composée.',
      'Éviter pour carottes, panais, betteraves, ail, oignons : le fumier frais attire les mouches et fait fourcher.'
    ],
    quand: 'Automne ou fin d’hiver, sur sol non gelé.' },
  { id: 'purin-ortie', nom: 'Purin d’ortie', emoji: '🌿',
    quoi: 'Engrais azoté et stimulant de croissance ; peut aussi repousser pucerons et acariens en pulvérisation.',
    comment: [
      'Faire macérer 1 kg d’orties fraîches (ou 200 g sèches) dans 10 L d’eau de pluie, 10 à 15 jours, en remuant chaque jour.',
      'C’est prêt quand il ne mousse plus. Filtrer.',
      'Arrosage au pied : diluer à 10 % (1 L de purin pour 9 L d’eau), 1 fois toutes les 2 à 3 semaines.',
      'Pulvérisation sur feuilles : diluer à 5 % contre les pucerons.',
      'Ne pas utiliser sur légumineuses (haricots, pois), ail, oignons.'
    ],
    quand: 'Du printemps à début juillet, sur cultures en croissance.' },
  { id: 'purin-consoude', nom: 'Purin de consoude', emoji: '🌱',
    quoi: 'Riche en potasse : favorise floraison, fructification et résistance aux maladies.',
    comment: [
      'Macérer 1 kg de feuilles de consoude dans 10 L d’eau de pluie, 2 à 3 semaines (odeur forte).',
      'Dilution : 10 % en arrosage, 5 % en pulvérisation foliaire.',
      'Idéal pour tomates, courgettes, courges, poivrons, fraisiers, arbres fruitiers.'
    ],
    quand: 'À la floraison et à la fructification, toutes les 2 à 3 semaines.' },
  { id: 'paillage', nom: 'Paillage et BRF', emoji: '🍂',
    quoi: 'Garde l’humidité, limite les mauvaises herbes et nourrit la vie du sol.',
    comment: [
      'Pailler d’une couche de 5 à 10 cm : tontes séchées, paille, foin, feuilles mortes, copeaux.',
      'BRF (bois raméal fragmenté) : surtout pour arbres, arbustes et allées ; éviter l’incorporation profonde.',
      'Laisser un espace de 5 cm autour des tiges pour éviter la pourriture.'
    ],
    quand: 'Dès que le sol est réchauffé (mai) et en couverture d’hiver (novembre).' },
  { id: 'cendres', nom: 'Cendres de bois', emoji: '🔥',
    quoi: 'Apport de potasse et de calcium, à utiliser avec modération.',
    comment: [
      'Seulement cendres de bois non traité (jamais de bois peint, aggloméré ou charbon).',
      'Dose : 100 à 200 g/m² par an maximum, en saupoudrage léger.',
      'À éviter sur sols calcaires et pour les plantes de terre acide (myrtillier, pomme de terre).'
    ],
    quand: 'Fin d’hiver, sur sol sec.' },
  { id: 'biochar', nom: 'Biochar (charbon de bois végétal)', emoji: '⚫',
    quoi: 'Charbon de bois très poreux qui améliore durablement le sol : il retient l’eau et les nutriments, héberge les micro-organismes et allège les sols lourds. C’est un amendement (il structure le sol) et non un engrais : il faut le « charger » avant emploi.',
    comment: [
      'Fabrication : brûler du bois non traité (branches, tailles de haie, sarments) en fosse conique ou four « Kon-Tiki » ; éteindre à l’eau quand les flammes disparaissent et que le bois est noir (voir « Biochar en fosse conique » dans Fabriquer).',
      'Concasser en morceaux de 2 à 10 mm (sac en toile et maillet, sans respirer la poussière : masque).',
      'CHARGER avant emploi : mélanger 1 volume de biochar pour 1 à 2 volumes de compost mûr, ou l’arroser de purin d’ortie/consoude dilué (10 %), d’urine diluée (1 pour 10) ou le laisser tremper dans de l’eau de compost 1 à 2 semaines. Un biochar non chargé « vole » l’azote du sol la première année.',
      'Dose : 0,5 à 1 L/m² la première année, jusqu’à 2 L/m² au maximum (environ 5 % du volume de la terre sur 10 cm). Incorporer à la griffe dans les 5 à 10 cm de surface, ou mélanger au terreau des carrés surélevés (5 à 10 %).',
      'Idéal en carré surélevé, sol sableux (retient l’eau) ou argileux (aère), serre et pots. Pour les arbres : 1 à 2 L par trou de plantation, mélangés à la terre.',
      'Précautions : jamais de charbon de barbecue, de bois peint, traité ou aggloméré. Il est alcalin : éviter ou doser très peu près des plantes de terre acide (myrtillier, pomme de terre, rhododendron).'
    ],
    quand: 'Fin d’automne ou fin d’hiver, avant les plantations. Un seul apport tient des dizaines d’années : inutile de le renouveler chaque année.' },
  { id: 'corne', nom: 'Corne broyée, sang séché, farine de plumes', emoji: '🐂',
    quoi: 'Engrais organiques azotés à libération progressive.',
    comment: [
      'Corne broyée : 60 à 100 g/m², enfouie légèrement au printemps (action lente 3 à 4 mois).',
      'Sang séché ou farine de plumes : 30 à 50 g/m² pour les besoins urgents.',
      'Choisir des produits utilisables en agriculture biologique.'
    ],
    quand: 'Au printemps, avant ou après plantation des cultures gourmandes.' },
  { id: 'algues', nom: 'Algues et lithothamne', emoji: '🌊',
    quoi: 'Oligo-éléments et calcium ; activateur de compost.',
    comment: [
      'Poudre d’algues ou lithothamne : 50 à 100 g/m² une fois par an.',
      'À saupoudrer sur le compost et au pied des arbres fruitiers.'
    ],
    quand: 'Au printemps.' },
  { id: 'marc', nom: 'Marc de café', emoji: '☕',
    quoi: 'Apport d’azote et de matière organique à utiliser en petites quantités.',
    comment: [
      'Mélanger au compost (maximum 20 % du volume) ou en couche fine (1 cm) au pied des plantes.',
      'À éviter en couche épaisse : il se compacte.'
    ],
    quand: 'Toute l’année, en petite quantité.' },
  { id: 'rotation-fertilite', nom: 'Légumineuses et engrais verts', emoji: '🫛',
    quoi: 'Fixent l’azote de l’air et nourrissent gratuitement le sol.',
    comment: [
      'Faire précéder les cultures gourmandes (courges, choux, poireaux) d’une légumineuse (haricots, pois, fèves).',
      'Couper les engrais verts avant montée en graines et les laisser en paillis ou les enfouir légèrement.'
    ],
    quand: 'Toute l’année, selon la rotation.' }
];

const PESTS = [
  { id: 'pucerons', nom: 'Pucerons', emoji: '🐛', cible: 'Presque toutes les plantes, arbres fruitiers, fèves, haricots, rosiers',
    signes: 'Colonies sur jeunes pousses, feuilles enroulées, miellat collant, fourmis en nombre.',
    prevention: ['Favoriser coccinelles, syrphes, chrysopes et mésanges.', 'Planter œillets d’Inde, capucines (plantes pièges), ail, ciboulette.', 'Éviter l’excès d’azote.'],
    traitements: [
      { nom: 'Jet d’eau', dose: 'Forte pression sur les colonies, le matin.' },
      { nom: 'Savon noir', dose: '20 à 30 g de savon noir par litre d’eau tiède, pulvériser le soir ; renouveler au bout de 7 jours.' },
      { nom: 'Purin d’ortie ou de fougère', dose: 'Dilué à 5 %, pulvériser sur les colonies.' }
    ], quand: 'Du printemps à l’été.' },
  { id: 'limaces', nom: 'Limaces et escargots', emoji: '🐌', cible: 'Salades, jeunes semis, fraises, choux, haricots',
    signes: 'Feuilles trouées, traces de bave argentée, semis disparus.',
    prevention: ['Attirer hérissons, crapauds, carabes, orvets et canards coureurs.', 'Arroser le matin, pas le soir.', 'Pailler avec des matériaux secs et grossiers.'],
    traitements: [
      { nom: 'Ramassage', dose: 'Au crépuscule ou après la pluie, avec une lampe.' },
      { nom: 'Pièges à bière', dose: 'Enterrer des gobelets de bière à ras du sol, renouveler tous les 2-3 jours.' },
      { nom: 'Phosphate ferrique', dose: 'Granulés autorisés en bio : 5 g/m², renouveler après pluie.' },
      { nom: 'Nématodes Phasmarhabditis', dose: 'Apport au sol au printemps, selon l’étiquette (sol à plus de 5 °C).' }
    ], quand: 'Toute l’année, surtout au printemps et à l’automne.' },
  { id: 'doryphore', nom: 'Doryphore', emoji: '🐞', cible: 'Pommes de terre, aubergines, tomates',
    signes: 'Gros coléoptères jaune et noir, larves rouges, feuilles dévorées, pontes orangées sous les feuilles.',
    prevention: ['Rotation sur 3 ans.', 'Pailler abondamment les pommes de terre.', 'Associer aux haricots, œillets d’Inde ou lin.'],
    traitements: [
      { nom: 'Ramassage manuel', dose: 'Adultes, larves et pontes, chaque semaine.' },
      { nom: 'Bacillus thuringiensis tenebrionis (Bt)', dose: 'Sur larves jeunes, selon étiquette.' },
      { nom: 'Décoction de tanaisie', dose: '300 g de feuilles fraîches dans 10 L d’eau, bouillir 20 min, diluer à 10 %.' }
    ], quand: 'Mai à août.' },
  { id: 'mildiou', nom: 'Mildiou', emoji: '🍂', cible: 'Tomate, pomme de terre, vigne, oignon',
    signes: 'Taches brunes sur les feuilles, duvet blanc dessous, tiges noircies, fruits tachés.',
    prevention: ['Planter des variétés résistantes ou précoces.', 'Espacer, tuteurer, pailler, retirer les feuilles basses.', 'Arroser au pied, jamais sur le feuillage.', 'Abri contre la pluie pour les tomates (serre ouverte, auvent).', 'Rotation sur 4 ans.'],
    traitements: [
      { nom: 'Décoction de prêle', dose: '1 kg de prêle fraîche (150 g sèche) dans 10 L d’eau, macérer 24 h puis bouillir 30 min ; diluer à 20 %, pulvériser en préventif.' },
      { nom: 'Bouillie bordelaise (cuivre, autorisée en bio)', dose: 'Préventif avant pluie chaude, dose de l’étiquette (en général 10 à 20 g/L) ; limiter les apports (le cuivre s’accumule dans le sol).' },
      { nom: 'Arrachage', dose: 'Retirer et brûler les parties atteintes, ne pas composter.' }
    ], quand: 'De mai à septembre, après les périodes humides et chaudes.' },
  { id: 'oidium', nom: 'Oïdium', emoji: '🤍', cible: 'Courgette, concombre, vigne, fraisier, pommier, pois',
    signes: 'Feutrage blanc poudreux sur les feuilles, qui se dessèchent.',
    prevention: ['Éviter excès d’azote, aérer, espacer.', 'Arroser au pied.', 'Choisir des variétés résistantes.'],
    traitements: [
      { nom: 'Lait dilué', dose: '1 volume de lait écrémé pour 9 volumes d’eau, pulvériser 1 fois par semaine.' },
      { nom: 'Bicarbonate de sodium', dose: '5 g par litre d’eau avec quelques gouttes de savon noir, en préventif.' },
      { nom: 'Soufre mouillable', dose: 'Autorisé en bio, selon l’étiquette, hors période de forte chaleur (> 28 °C).' }
    ], quand: 'Du début de l’été à l’automne.' },
  { id: 'altise', nom: 'Altises', emoji: '🪲', cible: 'Choux, radis, navets, roquette',
    signes: 'Petits trous ronds dans les feuilles, petits coléoptères noirs qui sautent.',
    prevention: ['Filet anti-insectes (maille 0,8 mm).', 'Arroser, car les altises détestent l’humidité.', 'Semer à l’ombre en été.'],
    traitements: [
      { nom: 'Arrosage fréquent', dose: 'Garder la surface du sol humide.' },
      { nom: 'Purin de tanaisie ou de fougère', dose: 'Dilué à 10 %, pulvériser sur les feuilles.' }
    ], quand: 'Avril à septembre, par temps sec.' },
  { id: 'pieride', nom: 'Piéride du chou (chenilles)', emoji: '🦋', cible: 'Choux, kale, brocoli, navets',
    signes: 'Chenilles vertes tachetées de noir, feuilles dévorées, pontes jaunes.',
    prevention: ['Filet anti-insectes posé dès la plantation.', 'Associer thym, sauge, capucine, tomate.'],
    traitements: [
      { nom: 'Ramassage', dose: 'Œufs et chenilles à la main, chaque semaine.' },
      { nom: 'Bacillus thuringiensis kurstaki (Bt)', dose: 'Sur jeunes chenilles, le soir, selon l’étiquette.' }
    ], quand: 'Mai à septembre.' },
  { id: 'mouche-carotte', nom: 'Mouche de la carotte', emoji: '🪰', cible: 'Carotte, panais, céleri',
    signes: 'Galeries brunes dans la racine, feuillage jauni.',
    prevention: ['Filet anti-insectes (maille 0,8 mm) dès le semis.', 'Semer clair pour éviter l’éclaircissage.', 'Associer poireau ou oignon.', 'Éclaircir le soir et enlever les plants éclaircis.'],
    traitements: [{ nom: 'Prévention', dose: 'Les remèdes manquent : seule la prévention est vraiment efficace.' }], quand: 'Mai à octobre.' },
  { id: 'mouche-oignon', nom: 'Mouche de l’oignon', emoji: '🪰', cible: 'Oignon, poireau, ail',
    signes: 'Feuilles flétries, bulbe creusé de larves blanches.',
    prevention: ['Filet anti-insectes.', 'Associer carotte.', 'Rotation sur 4 ans.'],
    traitements: [{ nom: 'Arrachage', dose: 'Retirer les plants atteints et détruire.' }], quand: 'Mai à août.' },
  { id: 'mouche-chou', nom: 'Mouche du chou', emoji: '🪰', cible: 'Choux, radis, navets',
    signes: 'Plants qui flétrissent, galeries dans les racines.',
    prevention: ['Filet anti-insectes.', 'Collerettes en feutre autour du pied.', 'Rotation.'],
    traitements: [{ nom: 'Arrachage', dose: 'Éliminer et détruire les plants atteints.' }], quand: 'Avril à juin.' },
  { id: 'rouille', nom: 'Rouille (poireau, ail)', emoji: '🟠', cible: 'Poireau, ail, échalote, oignon',
    signes: 'Pustules orange sur les feuilles.',
    prevention: ['Planter bien espacé.', 'Éviter l’excès d’azote.', 'Rotation sur 4 ans.'],
    traitements: [
      { nom: 'Décoction de prêle', dose: 'Dilution à 20 %, en préventif.' },
      { nom: 'Retrait des feuilles atteintes', dose: 'Les détruire.' }
    ], quand: 'Fin d’été et automne humides.' },
  { id: 'teigne-poireau', nom: 'Teigne du poireau', emoji: '🦋', cible: 'Poireau, ail, oignon',
    signes: 'Galeries dans les feuilles, chenilles jaunes.',
    prevention: ['Filet anti-insectes.', 'Associer carotte et céleri.'],
    traitements: [{ nom: 'Bacillus thuringiensis (Bt)', dose: 'Selon étiquette sur jeunes chenilles.' }], quand: 'Avril à octobre.' },
  { id: 'taupin', nom: 'Taupins (vers fil-de-fer)', emoji: '🪱', cible: 'Pomme de terre, carotte, salade',
    signes: 'Galeries fines dans les tubercules.',
    prevention: ['Retourner le sol en automne pour exposer les larves aux oiseaux.', 'Rotation et éviter de planter après une prairie.', 'Piéger avec des morceaux de pommes de terre ou carottes enterrés et relevés.'],
    traitements: [{ nom: 'Piégeage', dose: 'Enterrer des morceaux de carotte sur piques, les relever tous les 2-3 jours.' }], quand: 'Mai à septembre.' },
  { id: 'noctuelles', nom: 'Noctuelles (vers gris)', emoji: '🐛', cible: 'Salades, tomates, choux, poireaux',
    signes: 'Jeunes plants coupés au collet.',
    prevention: ['Binage régulier.', 'Protéger les plants avec des collerettes.'],
    traitements: [{ nom: 'Bacillus thuringiensis', dose: 'Selon étiquette.' }, { nom: 'Ramassage', dose: 'Le soir, au pied des plants coupés.' }], quand: 'Mai à août.' },
  { id: 'pourriture-apicale', nom: 'Pourriture apicale (tomate)', emoji: '🍅', cible: 'Tomate, poivron, courgette',
    signes: 'Tache noire et sèche à l’extrémité des fruits.',
    prevention: ['Arrosage régulier (le problème vient de l’eau, pas d’une maladie).', 'Pailler.', 'Éviter l’excès d’azote.'],
    traitements: [{ nom: 'Correction', dose: 'Arroser régulièrement et apporter un peu de calcium (coquilles d’œufs broyées, lithothamne).' }], quand: 'Été.' },
  { id: 'botrytis', nom: 'Pourriture grise (botrytis)', emoji: '🩶', cible: 'Fraise, framboise, tomate, laitue, vigne',
    signes: 'Moisissure grise duveteuse sur les fruits et feuilles, par temps humide.',
    prevention: ['Aérer, espacer, pailler de paille.', 'Éviter d’arroser le feuillage.', 'Cueillir les fruits mûrs.'],
    traitements: [{ nom: 'Retrait des parties atteintes', dose: 'Éliminer fruits et feuilles contaminés, hors compost.' }], quand: 'Période humide.' },
  { id: 'hernie', nom: 'Hernie du chou', emoji: '🥬', cible: 'Choux, navets, radis',
    signes: 'Racines déformées en massue, plants flétris.',
    prevention: ['Rotation d’au moins 4 à 6 ans.', 'Chauler un sol acide (pH > 7).', 'Ne pas planter de brassicacées là où la hernie est présente.'],
    traitements: [{ nom: 'Prévention', dose: 'Arracher et brûler les plants atteints ; ne pas composter.' }], quand: 'Toute la saison.' },
  { id: 'acariens', nom: 'Acariens (araignées rouges)', emoji: '🕷️', cible: 'Aubergine, poivron, concombre, haricot, arbres fruitiers',
    signes: 'Points jaunes sur les feuilles, fines toiles, feuilles qui se dessèchent par temps chaud et sec.',
    prevention: ['Maintenir une bonne humidité (bruine d’eau).', 'Éviter les stress hydriques.'],
    traitements: [{ nom: 'Brumisation', dose: 'Pulvériser de l’eau sur les feuilles, le matin.' }, { nom: 'Savon noir', dose: '20 g/L, pulvériser sous les feuilles.' }, { nom: 'Prédateurs (Phytoseiulus)', dose: 'Lâchers sous serre, selon fournisseur.' }], quand: 'Été chaud et sec.' },
  { id: 'carpocapse', nom: 'Carpocapse (ver des pommes/poires)', emoji: '🪱', cible: 'Pommier, poirier, noyer, prunier',
    signes: 'Fruit véreux avec galerie et déjections brunes.',
    prevention: ['Pièges à phéromones dès fin avril.', 'Bande de carton ondulé autour du tronc (août) à détruire en hiver.', 'Ramasser les fruits tombés.', 'Favoriser mésanges (nichoirs).'],
    traitements: [
      { nom: 'Virus de la granulose (Carpovirusine)', dose: 'Selon étiquette, à renouveler après la pluie.' },
      { nom: 'Filets anti-insectes (Alt’Carpo)', dose: 'Pose avant la floraison sur arbres isolés.' }
    ], quand: 'Mai à août.' },
  { id: 'tavelure', nom: 'Tavelure', emoji: '🍏', cible: 'Pommier, poirier',
    signes: 'Taches brun-olivâtre sur feuilles et fruits, fruits déformés et fissurés.',
    prevention: ['Variétés résistantes.', 'Ramasser et détruire (ou broyer) les feuilles mortes à l’automne.', 'Tailler pour aérer.'],
    traitements: [
      { nom: 'Bouillie bordelaise ou soufre', dose: 'Préventif au débourrement et après fortes pluies de printemps, selon étiquette.' },
      { nom: 'Décoction de prêle', dose: 'Dilution à 20 %, en préventif tout le printemps.' }
    ], quand: 'Mars à juin.' },
  { id: 'cloque', nom: 'Cloque du pêcher', emoji: '🍑', cible: 'Pêcher, nectarinier, abricotier',
    signes: 'Feuilles boursouflées, rougeâtres, déformées au printemps.',
    prevention: ['Choisir des variétés résistantes (pêche de vigne).', 'Abriter l’arbre de la pluie en hiver (auvent plastique).', 'Palisser contre un mur.'],
    traitements: [
      { nom: 'Bouillie bordelaise', dose: 'À la chute des feuilles, puis au gonflement des bourgeons (février), avant l’éclatement.' },
      { nom: 'Retirer les feuilles atteintes', dose: 'Les ramasser et brûler ; l’arbre se refait avec de nouvelles feuilles.' }
    ], quand: 'Novembre à mars.' },
  { id: 'moniliose', nom: 'Moniliose', emoji: '🟤', cible: 'Cerisier, prunier, abricotier, pêcher, pommier',
    signes: 'Fruits pourris avec ronds de moisissure beige, rameaux desséchés, fruits momifiés.',
    prevention: ['Ramasser et détruire tous les fruits tombés et momifiés.', 'Aérer par la taille.', 'Éviter les blessures.'],
    traitements: [{ nom: 'Taille sanitaire', dose: 'Couper les rameaux atteints 10 cm sous la partie malade et les détruire.' }, { nom: 'Bouillie bordelaise', dose: 'À la chute des feuilles et à la floraison (hors présence d’abeilles).' }], quand: 'Printemps et été humides.' },
  { id: 'chancre', nom: 'Chancre', emoji: '🪵', cible: 'Pommier, poirier, prunier',
    signes: 'Plaies écorce crevassée, bois mort, rameaux desséchés.',
    prevention: ['Ne pas blesser le tronc.', 'Éviter les tailles par temps humide.', 'Drainer le sol.'],
    traitements: [{ nom: 'Taille et nettoyage', dose: 'Couper le bois malade, désinfecter l’outil et appliquer un mastic cicatrisant.' }, { nom: 'Bouillie bordelaise', dose: 'À la chute des feuilles.' }], quand: 'Automne et hiver.' },
  { id: 'psylle', nom: 'Psylle du poirier', emoji: '🪲', cible: 'Poirier',
    signes: 'Miellat noir collant, feuilles et fruits poisseux.',
    prevention: ['Favoriser les auxiliaires (punaises anthocorides, forficules).'],
    traitements: [{ nom: 'Savon noir', dose: '20 à 30 g/L en pulvérisation, en début d’infestation.' }, { nom: 'Argile kaolin', dose: 'Selon étiquette, en préventif.' }], quand: 'Printemps et été.' },
  { id: 'cochenilles', nom: 'Cochenilles', emoji: '🐚', cible: 'Figuier, arbres fruitiers, agrumes',
    signes: 'Petits boucliers bruns ou cotonneux sur les rameaux, miellat.',
    prevention: ['Favoriser les auxiliaires.', 'Tailler pour aérer.'],
    traitements: [{ nom: 'Huile blanche', dose: 'Hiver, par temps > 5 °C et sans gel, selon étiquette.' }, { nom: 'Brossage', dose: 'Brosser à la main avec eau et savon noir.' }], quand: 'Hiver et début de printemps.' },
  { id: 'cheimatobie', nom: 'Cheimatobie (phalène du pommier)', emoji: '🪲', cible: 'Pommier, poirier, cerisier',
    signes: 'Jeunes feuilles et bourgeons rongés au printemps.',
    prevention: ['Poser des bandes de glu autour du tronc de fin octobre à décembre pour bloquer les femelles qui montent pondre.'],
    traitements: [{ nom: 'Bacillus thuringiensis', dose: 'Au printemps si forte attaque, selon étiquette.' }], quand: 'Octobre à avril.' },
  { id: 'drosophile', nom: 'Drosophile suzukii', emoji: '🪰', cible: 'Cerises, fraises, framboises, myrtilles, raisin',
    signes: 'Fruits ramollis, taches creuses, larves blanches.',
    prevention: ['Cueillir les fruits mûrs très régulièrement.', 'Éliminer les fruits abîmés.', 'Poser des pièges au vinaigre de cidre.'],
    traitements: [{ nom: 'Filet à maille fine (1 mm)', dose: 'Couvrir les rangs de petits fruits.' }, { nom: 'Pièges au vinaigre', dose: 'Mélange de vinaigre de cidre, vin rouge et sucre.' }], quand: 'Juin à octobre.' },
  { id: 'oiseaux', nom: 'Oiseaux (cerises, fruits)', emoji: '🐦', cible: 'Cerises, raisin, petits fruits',
    signes: 'Fruits picorés ou disparus.',
    prevention: ['Filet de protection dès la véraison.', 'Rubans réfléchissants ou CD.'],
    traitements: [{ nom: 'Filet', dose: 'Maille de 15 mm, bien tendu pour éviter de piéger les oiseaux.' }], quand: 'Pendant la maturation.' },
  { id: 'campagnols', nom: 'Campagnols et taupes', emoji: '🐀', cible: 'Racines, tubercules, jeunes arbres',
    signes: 'Galeries, racines rongées, tertres.',
    prevention: ['Grillage enterré autour des arbres.', 'Perchoirs à rapaces.', 'Garder le sol propre au pied des arbres.'],
    traitements: [{ nom: 'Pièges mécaniques', dose: 'À placer dans les galeries principales.' }], quand: 'Automne et hiver.' },
  { id: 'feu-bacterien', nom: 'Feu bactérien', emoji: '🔥', cible: 'Poirier, pommier, cotoneaster, aubépine',
    signes: 'Rameaux noircis recourbés en crosse, comme brûlés, feuilles qui restent accrochées.',
    prevention: ['Surveillance régulière.', 'Désinfecter les outils.'],
    traitements: [{ nom: 'Déclaration obligatoire', dose: 'Maladie réglementée : prévenir la mairie ou la FREDON ; couper à 50 cm sous la zone atteinte et brûler.' }], quand: 'Avril à août.' }
];

const ROTATION = {
  intro: 'La rotation des cultures évite l’épuisement du sol et l’accumulation des maladies. On divise le potager en 4 zones et on déplace chaque famille d’une zone chaque année.',
  groupes: {
    A: { nom: 'Feuilles et choux', desc: 'Choux, salades, épinards, blettes, kale, mâche. Gros mangeurs d’azote : arriver après une légumineuse.' },
    B: { nom: 'Fruits et gourmands', desc: 'Tomates, courgettes, courges, concombres, poivrons, aubergines, pommes de terre. Très gourmands : fumure de fond obligatoire.' },
    C: { nom: 'Racines et bulbes', desc: 'Carottes, betteraves, navets, panais, oignons, ail, échalotes, poireaux, céleri. Peu gourmands : pas de fumier frais.' },
    D: { nom: 'Légumineuses et vivaces', desc: 'Haricots, pois, fèves, rhubarbe, aromatiques. Enrichissent le sol en azote.' }
  },
  ordre: 'Ordre conseillé : D (légumineuses) → A (feuilles) → B (fruits) → C (racines), puis retour à D.'
};

const ASSOCIATIONS = [
  { a: 'Carotte + oignon, poireau ou ail', pourquoi: 'Les odeurs d’alliacées éloignent la mouche de la carotte, et inversement.' },
  { a: 'Tomate + basilic, œillet d’Inde', pourquoi: 'Éloigne aleurodes et nématodes ; améliore le goût.' },
  { a: 'Chou + thym, capucine, tomate, céleri', pourquoi: 'Perturbe la piéride et la mouche du chou.' },
  { a: 'Haricot + pomme de terre, maïs, courge', pourquoi: 'Le haricot fixe l’azote ; la courge couvre le sol (les « trois sœurs »).' },
  { a: 'Fraisier + ail, ciboulette, laitue', pourquoi: 'Limite pourritures et limaces.' },
  { a: 'Laitue + radis, carotte', pourquoi: 'Occupation du sol, récolte rapide du radis.' },
  { a: 'Capucine + arbres fruitiers, courges, choux', pourquoi: 'Plante-piège à pucerons et attire les auxiliaires.' },
  { a: 'À éviter : tomate + pomme de terre, haricot + ail/oignon, carotte + aneth, fenouil + presque tout', pourquoi: 'Mêmes maladies ou inhibition de croissance.' }
];

const ENGRAIS_VERTS = [
  { nom: 'Phacélie', sem: [3, 4, 5, 6, 7, 8, 9], duree: 'Couvre le sol en 6 semaines', note: 'Très mellifère, tous sols, idéale avant des cultures exigeantes.' },
  { nom: 'Moutarde blanche', sem: [3, 4, 5, 6, 7, 8, 9], duree: '6 à 8 semaines', note: 'Croissance rapide ; à éviter avant les choux (même famille).' },
  { nom: 'Sarrasin', sem: [5, 6, 7, 8], duree: '8 semaines', note: 'Étouffe les adventices et attire les pollinisateurs.' },
  { nom: 'Trèfle incarnat', sem: [8, 9, 10], duree: 'Reste tout l’hiver', note: 'Légumineuse, fixe l’azote ; à faucher en avril.' },
  { nom: 'Seigle + vesce', sem: [9, 10, 11], duree: 'Reste tout l’hiver', note: 'Association qui couvre le sol et nourrit la terre.' },
  { nom: 'Fèverole', sem: [10, 11], duree: 'Reste tout l’hiver', note: 'Légumineuse très rustique, enracinement profond.' }
];

const RECETTES = [
  { nom: 'Décoction de prêle', emoji: '🌾', usage: 'Préventif des maladies à champignons : mildiou, oïdium, tavelure, rouille.',
    prep: ['Faire tremper 1 kg de prêle fraîche (ou 150 g séchée) dans 10 L d’eau de pluie pendant 24 h.', 'Porter à ébullition et laisser frémir 30 min à couvert, puis laisser refroidir et filtrer.', 'Diluer à 20 % (1 L de décoction pour 4 L d’eau) et pulvériser le matin, par temps sec et couvert.'],
    precautions: 'Se conserve environ 1 an dans des bouteilles opaques. Renouveler après la pluie.' },
  { nom: 'Savon noir', emoji: '🧼', usage: 'Pucerons, cochenilles, acariens, psylles.',
    prep: ['Diluer 20 à 30 g de savon noir dans 1 L d’eau tiède (pas calcaire si possible).', 'Pulvériser le soir sur les colonies, y compris sous les feuilles.', 'Renouveler après 7 jours si besoin.'],
    precautions: 'Ne pas traiter en pleine floraison ni en plein soleil. Tester sur quelques feuilles avant de traiter toute la plante.' },
  { nom: 'Lait dilué', emoji: '🥛', usage: 'Oïdium des cucurbitacées, de la vigne et du fraisier.',
    prep: ['Mélanger 1 volume de lait écrémé avec 9 volumes d’eau.', 'Pulvériser une fois par semaine en préventif et après la pluie.'],
    precautions: 'Utiliser du lait frais, ne pas stocker le mélange.' },
  { nom: 'Bicarbonate de sodium', emoji: '🧂', usage: 'Oïdium en préventif.',
    prep: ['Dissoudre 5 g de bicarbonate dans 1 L d’eau.', 'Ajouter quelques gouttes de savon noir pour la tenue sur feuille.', 'Pulvériser le soir.'],
    precautions: 'Ne pas dépasser la dose : excès = brûlures de feuilles et sodium dans le sol.' },
  { nom: 'Bouillie bordelaise', emoji: '🔵', usage: 'Mildiou, cloque du pêcher, tavelure, moniliose (traitement du cuivre).',
    prep: ['Utiliser un produit du commerce autorisé en agriculture biologique.', 'Respecter la dose de l’étiquette (en général 10 à 20 g/L).', 'Pulvériser avant la pluie, en préventif, par temps sec et sans vent.'],
    precautions: 'Le cuivre s’accumule dans le sol : limiter les apports. Porter gants et lunettes. Ne pas traiter en floraison ni près d’un point d’eau.' },
  { nom: 'Bacillus thuringiensis (Bt)', emoji: '🦠', usage: 'Chenilles (piéride, teigne, noctuelles), doryphores (Bt tenebrionis).',
    prep: ['Utiliser un produit du commerce autorisé en bio, selon étiquette.', 'Pulvériser le soir sur feuilles bien mouillées, sur jeunes larves.'],
    precautions: 'Épargne les abeilles mais détruit toutes les chenilles : ne pas l’utiliser sur plantes hôtes de papillons.' },
  { nom: 'Huile blanche', emoji: '🛢️', usage: 'Cochenilles et œufs de pucerons sur arbres fruitiers, en hiver.',
    prep: ['Utiliser un produit du commerce autorisé en bio, selon étiquette.', 'Pulvériser hors gel (> 5 °C), sans vent, sur les rameaux.'],
    precautions: 'Ne pas utiliser en dehors du repos de la végétation. Éviter près des abeilles.' },
  { nom: 'Purin de fougère', emoji: '🌿', usage: 'Pucerons, cochenilles, acariens (effet répulsif).',
    prep: ['Faire macérer 1 kg de fougère aigle fraîche dans 10 L d’eau de pluie pendant 8 à 10 jours.', 'Filtrer et diluer à 10 % avant pulvérisation.'],
    precautions: 'Bien couvrir la macération ; elle sent fort.' }
];
