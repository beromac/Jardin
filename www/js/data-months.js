/* Travaux détaillés mois par mois (climat tempéré / océanique, France).
   Les listes de semis, plantations et récoltes sont calculées automatiquement
   à partir des fiches ; ici : les tâches générales, le verger, le sol et les traitements. */
const MOIS_NOMS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

const MONTHS = [
  { m: 1, titre: 'Le temps du repos et de la planification', emoji: '❄️',
    resume: 'Le jardin dort. On prépare la saison : plan de culture, graines, outils, et on taille les arbres hors gel.',
    potager: [
      'Ne pas travailler un sol gelé ou détrempé : attendre un temps sec.',
      'Établir le plan de rotation et de cultures de l’année ; commander graines et plants.',
      'Protéger mâche, épinards et poireaux avec un voile d’hivernage lors des grands froids.',
      'Récolter chaque semaine : poireaux, choux kale, panais, topinambours, céleri-rave, mâche.',
      'Vérifier les stocks (courges, pommes de terre, oignons) : trier et retirer ce qui pourrit.',
      'Début de semis sous abri chauffé (18-20 °C) : piments, poivrons, en fin de mois.'
    ],
    verger: [
      'Tailler pommiers, poiriers, vigne, groseilliers et cassis par temps hors gel.',
      'Planter les arbres fruitiers à racines nues hors période de gel.',
      'Ramasser et détruire les fruits momifiés encore accrochés (moniliose).',
      'Badigeonner le tronc des jeunes arbres à la chaux contre les écarts de température.'
    ],
    sol: [
      'Épandre le compost mûr ou le fumier bien décomposé sur les planches libres.',
      'Laisser les engrais verts gelés en place comme couverture ; ne pas les enfouir.'
    ],
    traitements: [
      'Huile blanche contre les cochenilles et œufs de pucerons sur les arbres, par temps > 5 °C et sans gel.',
      'Contrôler les nids de chenilles processionnaires et les fruits atteints ; piéger les campagnols.'
    ],
    entretien: [
      'Nettoyer et affûter les outils, désinfecter les sécateurs à l’alcool.',
      'Fabriquer ou réparer tuteurs, châssis et cloches ; nettoyer les pots et caissettes.',
      'Faire le bilan de l’année dans le carnet de jardin.'
    ] },

  { m: 2, titre: 'Les premiers semis sous abri', emoji: '🌱',
    resume: 'Les jours rallongent : on sème tomates, aubergines, poireaux sous abri, et on plante ail, oignons et échalotes dès que le sol est praticable.',
    potager: [
      'Semis sous abri (serre, châssis, fenêtre lumineuse) : tomates (fin février), aubergines, poivrons, céleri-rave, poireaux, laitues, chou-fleur.',
      'Semis en pleine terre sous voile : petits pois, épinards, radis, premières carottes.',
      'Planter ail de printemps, échalotes et bulbilles d’oignons en sol ressuyé.',
      'Mettre à germer les pommes de terre en cagette claire (12-15 °C).',
      'Planter la rhubarbe, les topinambours et les fraisiers si le sol est praticable.',
      'Récolte : poireaux, choux, mâche, épinards, panais, topinambours.'
    ],
    verger: [
      'Terminer la taille des pommiers, poiriers, vigne et framboisiers remontants (couper au ras du sol).',
      'Tailler le pêcher et le figuier au gonflement des bourgeons.',
      'Traiter le pêcher contre la cloque au gonflement des bourgeons, avant la pluie.',
      'Greffer en fente (fin février-mars) sur porte-greffe.',
      'Protéger les fleurs d’abricotier et de pêcher contre le gel avec un voile d’hivernage.'
    ],
    sol: [
      'Aérer le sol à la grelinette sans le retourner ; amender si besoin (compost).',
      'Semer des engrais verts d’hiver résiduels en poquets pour tester la fertilité (facultatif).'
    ],
    traitements: [
      'Surveiller les premiers pucerons sur les arbres ; ne pas traiter en période de gel.',
      'Poser des nichoirs à mésanges (chenilles) et des gîtes à coccinelles.'
    ],
    entretien: [
      'Préparer les châssis et chauffer les couches chaudes.',
      'Planifier les rotations : ne pas replacer une famille au même endroit avant 3 à 4 ans.'
    ] },

  { m: 3, titre: 'Le jardin se réveille', emoji: '🌤️',
    resume: 'Mois charnière : préparer les planches, planter pommes de terre et oignons, semer carottes, radis, pois… tout en surveillant le gel.',
    potager: [
      'Planter les pommes de terre quand le sol atteint 8 °C (mi-mars).',
      'Semis en pleine terre : carottes, radis, navets, épinards, laitues, petits pois, panais.',
      'Semis sous abri : tomates, poivrons, aubergines, choux, céleri, basilic, concombres (fin de mois).',
      'Planter oignons (bulbilles), ail, échalotes, topinambours, rhubarbe, fraisiers.',
      'Préparer les planches : ameublir, ratisser, apporter compost.',
      'Récolte : radis (sous voile), épinards, derniers choux et poireaux.'
    ],
    verger: [
      'Dernières plantations d’arbres fruitiers (racines nues) avant la reprise de végétation.',
      'Tailler pêcher, noisetier, figuier et framboisiers ; suppression des gourmands.',
      'Greffer en fente et en couronne (fin mars).',
      'Protéger les fleurs des gelées tardives.'
    ],
    sol: [
      'Pailler les cultures en place pour limiter les mauvaises herbes.',
      'Semer les engrais verts de printemps sur les parcelles libres (moutarde, phacélie).'
    ],
    traitements: [
      'Traitement préventif contre la cloque si ce n’est pas fait, avant l’éclatement des bourgeons.',
      'Installer des pièges à limaces (bière) et des filets anti-insectes sur les semis.'
    ],
    entretien: [
      'Installer l’arrosage goutte à goutte et récupérer l’eau de pluie.',
      'Pailler les fraisiers de paille.'
    ] },

  { m: 4, titre: 'La grande saison des semis', emoji: '🌷',
    resume: 'Le sol se réchauffe. On sème beaucoup, mais on attend mi-mai pour les cultures frileuses. Attention aux gelées tardives.',
    potager: [
      'Semis en pleine terre : betteraves, carottes, navets, panais, blettes, laitues, radis, petits pois, épinards.',
      'Semis sous abri : courges, courgettes, concombres, basilic, melon.',
      'Planter les pommes de terre tardives, les choux, les salades et les poireaux de pépinière.',
      'Repiquer les plants de tomates en godets plus grands (sous abri).',
      'Tuteurer les petits pois ; butter les pommes de terre levées.',
      'Récolte : radis, épinards, salades, rhubarbe, premières fraises sous abri.'
    ],
    verger: [
      'Ne pas traiter pendant la floraison pour préserver les abeilles.',
      'Pose des pièges à phéromones contre le carpocapse (pommes, poires).',
      'Pincer et palisser les jeunes branches de pêcher et de vigne.',
      'Arroser les arbres plantés cet hiver en cas de sécheresse.'
    ],
    sol: [
      'Pailler les planches avec tontes séchées, paille ou BRF.',
      'Apporter du compost en surface autour des cultures gourmandes.'
    ],
    traitements: [
      'Surveiller les pucerons : savon noir dilué ou jet d’eau ; laisser agir coccinelles et syrphes.',
      'Poser des filets anti-insectes sur les carottes, choux et poireaux.',
      'Tavelure : si pluie forte, bouillie bordelaise ou soufre sur pommiers et poiriers selon l’étiquette.'
    ],
    entretien: [
      'Désherber régulièrement (binage + paillage).',
      'Installer des hôtels à insectes et des fleurs mellifères (bourrache, œillets d’Inde, capucines).'
    ] },

  { m: 5, titre: 'La plantation des cultures d’été', emoji: '🌸',
    resume: 'Après les Saints de glace (11-13 mai), on plante tomates, courgettes, courges, poivrons et on sème les haricots.',
    potager: [
      'Planter tomates, poivrons, aubergines, courgettes, courges, concombres après le 15 mai.',
      'Semer haricots verts et secs, maïs, courges en direct, carottes tardives, betteraves.',
      'Tuteurer et palisser les tomates ; supprimer les gourmands.',
      'Éclaircir carottes et betteraves ; biner et pailler.',
      'Repiquer poireaux, choux d’hiver, salades en succession.',
      'Récolte : radis, salades, épinards, petits pois, premières fraises, asperges, rhubarbe.'
    ],
    verger: [
      'Surveiller le carpocapse : pièges à phéromones et vérification hebdomadaire.',
      'Pincer les rameaux de pêcher et de vigne ; palisser le kiwi.',
      'Éclaircir les fruits des pêchers (un fruit tous les 10 à 15 cm).',
      'Récolter les premières cerises ; protéger par des filets.'
    ],
    sol: [
      'Pailler épais autour des tomates, courgettes et aubergines.',
      'Apporter du purin d’ortie dilué (10 %) aux cultures gourmandes pour un coup de pouce azoté.'
    ],
    traitements: [
      'Mildiou : surveillance dès les premières pluies chaudes ; décoction de prêle préventive.',
      'Limaces : ramassage du soir, bière, phosphate ferrique, paillage minéral.',
      'Pucerons sur fèves, rosiers et arbres : savon noir.'
    ],
    entretien: [
      'Arroser le matin au pied, sans mouiller le feuillage.',
      'Installer des ombrières sur les jeunes semis de salades et d’épinards.'
    ] },

  { m: 6, titre: 'L’abondance commence', emoji: '☀️',
    resume: 'On récolte beaucoup, on arrose, on pince et on prépare les semis d’automne et d’hiver.',
    potager: [
      'Semer haricots, carottes de conservation, betteraves, navets d’été, fenouil, chicorées.',
      'Semer en pépinière les choux d’hiver, poireaux d’automne, kale.',
      'Repiquer les poireaux d’été et les céleris.',
      'Pincer les tomates, palisser, tailler les gourmands.',
      'Récolte : petits pois, fraises, cerises, salades, radis, courgettes, ail rose, premières pommes de terre.',
      'Faire sécher les oignons/ail récoltés à l’ombre, au sec.'
    ],
    verger: [
      'Éclaircissage des fruits (pommes, poires, prunes) après la chute naturelle de juin.',
      'Tailler en vert : pincer les rameaux, palisser le kiwi et la vigne.',
      'Récolter les cerises, abricots précoces, framboises, groseilles et cassis.',
      'Poser des bandes pièges autour des troncs de pommiers (carpocapse).'
    ],
    sol: [
      'Pailler épais avant les chaleurs : tontes séchées, paille, BRF.',
      'Semer les engrais verts d’été sur les planches libérées (sarrasin, phacélie).'
    ],
    traitements: [
      'Mildiou et oïdium : décoction de prêle, purin d’ortie en préventif, lait dilué sur courgettes.',
      'Doryphores : ramasser adultes, larves et pontes à la main.',
      'Piéride du chou : filet anti-insectes ; Bt si attaque forte.'
    ],
    entretien: [
      'Arroser profondément 1 à 2 fois par semaine plutôt que souvent et peu.',
      'Récupérer l’eau de pluie et surveiller les réserves.'
    ] },

  { m: 7, titre: 'Pleine récolte et arrosage', emoji: '🍅',
    resume: 'Chaleur, récoltes et arrosage dominent. On sème déjà pour l’automne et l’hiver.',
    potager: [
      'Semer carottes (jusqu’à mi-juillet), betteraves, haricots (derniers), navets, chicorées, fenouil.',
      'Planter poireaux, choux d’hiver, kale, céleris.',
      'Récolte : tomates, courgettes, aubergines, poivrons, haricots, concombres, oignons, ail, pommes de terre.',
      'Récolter les graines des légumes à conserver (salades, haricots, tomates) et les faire sécher.',
      'Transformer le surplus : coulis, bocaux, séchage, lactofermentation.',
      'Arracher les pommes de terre quand le feuillage jaunit.'
    ],
    verger: [
      'Récolter pêches, abricots, prunes, premières poires, framboises.',
      'Tailler cerisiers, abricotiers et pruniers après la récolte.',
      'Greffe en écusson (fin juillet-août).',
      'Ramasser les fruits tombés (carpocapse, moniliose).'
    ],
    sol: [
      'Maintenir un paillis épais (8 à 10 cm) pour limiter l’évaporation.',
      'Semer des engrais verts (sarrasin, phacélie) sur les parcelles libres.'
    ],
    traitements: [
      'Acariens et pucerons : bruine d’eau, savon noir, laisser agir les auxiliaires.',
      'Mildiou de la tomate et de la pomme de terre : retirer les feuilles touchées ; bouillie bordelaise préventive.',
      'Drosophile suzukii : récolter vite les fruits mûrs, piéger au vinaigre de cidre.'
    ],
    entretien: [
      'Arroser le matin ou le soir : un arrosage copieux 1 à 2 fois par semaine.',
      'Installer des ombrières sur salades et plantes sensibles.'
    ] },

  { m: 8, titre: 'Récoltes et conserves', emoji: '🥫',
    resume: 'Le potager est généreux : on conserve, on prépare l’automne et on sème mâche, épinards et radis.',
    potager: [
      'Semer mâche, épinards, laitues d’hiver, navets, radis, carottes précoces (début août).',
      'Planter fraisiers, derniers poireaux et choux de printemps.',
      'Récolte : tomates, aubergines, poivrons, courgettes, haricots (secs), oignons, courges d’été, maïs.',
      'Faire les conserves : coulis, ratatouille, haricots, cornichons, confitures.',
      'Couper les tiges de tomates 4 semaines avant les gelées pour mûrir les fruits.',
      'Sécher ail, oignons, herbes aromatiques.'
    ],
    verger: [
      'Récolter pommes d’été, poires, prunes, figues, raisin, noix tardives.',
      'Poser des bandes de carton ondulé autour des troncs pour piéger les larves de carpocapse (retirer et détruire en hiver).',
      'Tailler en été les pruniers et abricotiers (si besoin), éclaircir le raisin.',
      'Greffe en écusson (début août).'
    ],
    sol: [
      'Semer des engrais verts sur les planches libérées : moutarde, phacélie, trèfle, sarrasin.',
      'Apporter du compost avant les semis d’automne.'
    ],
    traitements: [
      'Surveiller le mildiou après les orages : enlever les feuilles atteintes.',
      'Oïdium : lait dilué à 10 % ou bicarbonate (5 g/L) sur courgettes, concombres, vigne.'
    ],
    entretien: [
      'Récupérer et sécher les graines des meilleures plantes.',
      'Garder le paillis épais et arroser au pied, tôt le matin.'
    ] },

  { m: 9, titre: 'La rentrée du jardin', emoji: '🍂',
    resume: 'On récolte pommes, courges et pommes de terre, on sème les légumes d’hiver et on couvre le sol avec des engrais verts.',
    potager: [
      'Semer mâche, épinards, laitues d’hiver, radis, navets, oignon blanc, engrais verts.',
      'Planter fraisiers, derniers poireaux, choux de printemps.',
      'Récolte : pommes de terre de conservation, courges, haricots secs, tomates, oignons, maïs, carottes.',
      'Arracher les fanes de pommes de terre, tomates, courgettes quand elles sont finies.',
      'Mettre en jauge carottes, betteraves, navets pour l’hiver (avant les gros froids).',
      'Récolter les derniers poivrons et aubergines avant les nuits fraîches.'
    ],
    verger: [
      'Récolter pommes, poires, raisins, noix, figues, coings.',
      'Ramasser les fruits tombés pour limiter maladies et insectes.',
      'Planter les fraisiers pour une récolte au printemps.',
      'Commencer à préparer les trous de plantation des arbres de l’hiver.'
    ],
    sol: [
      'Semer engrais verts : moutarde, phacélie, trèfle incarnat, seigle-vesce.',
      'Épandre le compost mûr ou le fumier bien décomposé sur les planches libres.'
    ],
    traitements: [
      'Tavelure et moniliose : ramasser et détruire les fruits atteints.',
      'Nettoyer les restes de cultures malades (mildiou, rouille) ; ne pas les composter.'
    ],
    entretien: [
      'Nettoyer et ranger l’arrosage (vider tuyaux, couper l’eau pour l’hiver).',
      'Remplacer les paillis fins par des paillis plus épais (feuilles mortes).'
    ] },

  { m: 10, titre: 'L’heure des plantations d’automne', emoji: '🍁',
    resume: 'On plante l’ail, les échalotes et les arbustes, on sème fèves et pois d’hiver, on stocke les récoltes.',
    potager: [
      'Planter l’ail d’automne, les échalotes, les oignons blancs.',
      'Semer fèves et petits pois rustiques, mâche, épinards.',
      'Récolter : courges, pommes, noix, topinambours, carottes et betteraves à stocker, choux, poireaux, céleri-rave.',
      'Mettre en jauge les légumes racines ; stocker courges et pommes de terre au sec.',
      'Récolter les dernières tomates vertes et les faire mûrir à l’intérieur.',
      'Protéger les salades et épinards avec un voile.'
    ],
    verger: [
      'Récolter pommes tardives, poires, kiwis, noix, noisettes, châtaignes.',
      'Poser des bandes de glu autour des troncs contre la cheimatobie (octobre-novembre).',
      'Planter arbres et arbustes fruitiers à partir de fin octobre (conteneur) ou novembre (racines nues).',
      'Rentrer les agrumes et plantes en pot avant les gelées.'
    ],
    sol: [
      'Épandre compost et fumier décomposé ; ramasser les feuilles mortes pour le paillage et le compost.',
      'Semer engrais verts jusqu’à mi-octobre.'
    ],
    traitements: [
      'Lutter contre les limaces en automne : pièges et ramassage.',
      'Préparer le badigeon de chaux pour les troncs.'
    ],
    entretien: [
      'Ranger les tuteurs, nettoyer les outils.',
      'Mettre le compost en tas ou en bacs ; retourner le tas.'
    ] },

  { m: 11, titre: 'La préparation de l’hiver', emoji: '🌧️',
    resume: 'Plantations d’arbres, paillage, protections hivernales : on prépare le jardin au repos.',
    potager: [
      'Planter l’ail, les échalotes (jusqu’à début décembre) ; semer fèves et pois.',
      'Semer sous abri : laitues d’hiver, épinards, mâche.',
      'Récolter : choux, poireaux, mâche, épinards, panais, topinambours, céleri.',
      'Pailler le sol avec feuilles mortes ou BRF ; protéger les cultures avec un voile d’hivernage.',
      'Arracher les derniers pieds de légumes d’été et nettoyer les planches.',
      'Vérifier les stocks et trier courges, oignons, pommes de terre.'
    ],
    verger: [
      'C’est LE moment de planter les arbres fruitiers et petits fruits à racines nues (dès la chute des feuilles).',
      'Premier traitement de la saison contre la cloque (pêcher, abricotier) et le chancre après la chute des feuilles : bouillie bordelaise.',
      'Badigeonner les troncs à la chaux ; poser des bandes de glu.',
      'Tailler cassis, groseilliers, framboisiers non remontants.'
    ],
    sol: [
      'Apporter fumier ou compost : le sol les digère pendant l’hiver.',
      'Faire une analyse de sol tous les 3 à 5 ans pour ajuster les amendements.'
    ],
    traitements: [
      'Badigeon de chaux sur les troncs ; ramasser les feuilles malades (tavelure) pour les détruire.',
      'Poser des pièges à campagnols.'
    ],
    entretien: [
      'Nettoyer la serre, les châssis, les pots.',
      'Faire des bocaux et conserves avec les récoltes du jour.'
    ] },

  { m: 12, titre: 'Le repos et le bilan', emoji: '🎄',
    resume: 'Le jardin se repose. On taille les arbres, on plante hors gel et on prépare la nouvelle saison.',
    potager: [
      'Récolter : choux, poireaux, mâche, épinards, panais, topinambours, céleri-rave, courges stockées.',
      'Protéger mâche, épinards, laitues d’hiver avec un voile.',
      'Faire un bilan du potager : quantités récoltées, ce qui a marché, ce qu’il faut améliorer.',
      'Établir le plan de cultures et d’assolement de l’année prochaine.',
      'Commander les graines (variétés anciennes, reproductibles).',
      'Vérifier les stocks de conservation (cave, grenier).'
    ],
    verger: [
      'Planter arbres fruitiers hors période de gel.',
      'Tailler pommiers, poiriers, vigne, cassis, groseilliers par temps sec et hors gel.',
      'Traiter le pêcher contre la cloque à la chute complète des feuilles.',
      'Nettoyer le pied des arbres et ramasser les fruits momifiés.'
    ],
    sol: [
      'Apporter compost et fumier décomposé sur les planches vides.',
      'Garder le sol couvert (paillis, engrais verts) : ne pas le laisser nu.'
    ],
    traitements: [
      'Huile blanche ou bouillie bordelaise sur arbres selon besoins, hors gel.',
      'Pièges à campagnols et protection des jeunes arbres (grillage).'
    ],
    entretien: [
      'Nettoyer, huiler et ranger les outils.',
      'Fabriquer nichoirs, tuteurs et gîtes à insectes.',
      'Lire, se former, planifier : le meilleur moment pour concevoir son jardin.'
    ] }
];
