/* Données des légumes et aromatiques (climat tempéré / océanique, France).
   Mois : 1 = janvier … 12 = décembre.
   sa = semis sous abri, st = semis en pleine terre, pl = plantation/repiquage, re = récolte
   jS = jours du semis à la 1re récolte, jP = jours de la plantation à la 1re récolte
   kg = besoin annuel pour une famille de 5 personnes (kg), rend = rendement moyen (kg/m²)
   rot = groupe de rotation : A feuilles/choux, B fruits (gourmands), C racines/bulbes, D légumineuses/engrais */
const R = (a, b) => { const o = []; let m = a; for (let i = 0; i < 12; i++) { o.push(m); if (m === b) break; m = m % 12 + 1; } return o; };

const CROPS = [
  { id: 'pomme-de-terre', nom: 'Pomme de terre', emoji: '🥔', cat: 'legume', type: 'racine', famille: 'Solanacées', rot: 'B',
    sa: [], st: [], pl: [3, 4, 5], re: [6, 7, 8, 9, 10], jS: 0, jP: 110, fen: 60,
    kg: 300, rend: 2.5, esp: '35 cm sur le rang, 60 à 70 cm entre rangs', prof: 'Planter à 8-10 cm',
    sol: 'Soleil. Sol meuble, profond, plutôt acide à neutre.', eau: 8,
    assoc: ['haricot', 'chou', 'œillet d’Inde', 'capucine'], eviter: ['tomate', 'courge', 'tournesol'],
    suivi: [
      { j: 25, a: 'Butter les pommes de terre (ramener de la terre au pied) pour protéger du verdissement.' },
      { j: 50, a: 'Second buttage et surveillance du mildiou et du doryphore (ramasser à la main).' },
      { j: 75, a: 'Surveiller le feuillage : en cas de mildiou, couper les fanes avant que les tubercules ne soient touchés.' }
    ],
    parasites: ['mildiou', 'doryphore', 'taupin'],
    conseil: 'Faire germer les plants en cagette claire 3 à 4 semaines avant la plantation. Planter quand le sol dépasse 8 °C. Récolter par temps sec et laisser sécher une demi-journée avant le stockage.',
    conserv: 'Cave fraîche, sombre et aérée (4 à 8 °C), 6 à 8 mois pour les variétés de conservation.' },

  { id: 'carotte', nom: 'Carotte', emoji: '🥕', cat: 'legume', type: 'racine', famille: 'Apiacées', rot: 'C',
    sa: [], st: [3, 4, 5, 6, 7], pl: [], re: [6, 7, 8, 9, 10, 11, 12], jS: 90, jP: 0, fen: 90,
    kg: 100, rend: 4, esp: '5 cm sur le rang, 20 à 25 cm entre rangs', prof: '1 cm',
    sol: 'Soleil. Sol léger, profond, sans cailloux ni fumier frais.', eau: 4,
    assoc: ['poireau', 'oignon', 'ail', 'ciboulette', 'radis', 'romarin'], eviter: ['aneth', 'fenouil'],
    suivi: [
      { j: 20, a: 'Éclaircir les carottes à 3-4 cm (le soir, pour ne pas attirer la mouche de la carotte).' },
      { j: 45, a: 'Second éclaircissage à 5-6 cm et binage léger.' }
    ],
    parasites: ['mouche-carotte'],
    conseil: 'Maintenir le sol humide jusqu’à la levée (10 à 20 jours). Semer clair et sous filet anti-insectes. Pour le stockage, semer de mi-juin à mi-juillet.',
    conserv: 'Jauge de sable humide en cave ou en silo, 4 à 6 mois.' },

  { id: 'poireau', nom: 'Poireau', emoji: '🧅', cat: 'legume', type: 'feuille', famille: 'Alliacées', rot: 'C',
    sa: [2, 3], st: [4, 5], pl: [5, 6, 7], re: [9, 10, 11, 12, 1, 2, 3], jS: 200, jP: 110, fen: 150,
    kg: 80, rend: 3, esp: '10 cm sur le rang, 30 cm entre rangs', prof: '1 cm en pépinière',
    sol: 'Soleil ou mi-ombre. Sol riche, frais, meuble.', eau: 5,
    assoc: ['carotte', 'céleri', 'fraisier', 'tomate'], eviter: ['haricot', 'pois', 'betterave'],
    suivi: [
      { j: 40, a: 'Butter légèrement pour blanchir le fût.' },
      { j: 80, a: 'Butter à nouveau et surveiller la rouille et la teigne.' }
    ],
    parasites: ['rouille', 'teigne-poireau'],
    conseil: 'Repiquer quand les plants ont la taille d’un crayon, en les enfonçant dans un trou de 15 cm sans le combler (laisser la pluie le faire).',
    conserv: 'Reste au jardin tout l’hiver ; jauge possible en cas de grand gel.' },

  { id: 'oignon', nom: 'Oignon', emoji: '🧅', cat: 'legume', type: 'racine', famille: 'Alliacées', rot: 'C',
    sa: [], st: [2, 3], pl: [3, 4], re: [7, 8, 9], jS: 160, jP: 120, fen: 40,
    kg: 50, rend: 3, esp: '10 cm sur le rang, 25 cm entre rangs', prof: 'Bulbilles à fleur de terre',
    sol: 'Plein soleil. Sol léger, non fumé frais.', eau: 10,
    assoc: ['carotte', 'betterave', 'laitue', 'fraisier'], eviter: ['haricot', 'pois'],
    suivi: [
      { j: 40, a: 'Désherber et biner. Ne pas butter les oignons.' },
      { j: 100, a: 'Quand le feuillage jaunit, le coucher au sol pour finir la maturation.' }
    ],
    parasites: ['mouche-oignon', 'mildiou'],
    conseil: 'Les bulbilles (« plants d’oignon ») sont plus faciles que le semis. Arrêter l’arrosage un mois avant la récolte. Sécher 2 à 3 semaines à l’abri de la pluie.',
    conserv: 'En tresses ou filets, au sec et aéré, 6 à 8 mois.' },

  { id: 'ail', nom: 'Ail', emoji: '🧄', cat: 'legume', type: 'racine', famille: 'Alliacées', rot: 'C',
    sa: [], st: [], pl: [10, 11, 12, 2, 3], re: [6, 7], jS: 0, jP: 240, fen: 30,
    kg: 10, rend: 1.5, esp: '10 cm sur le rang, 25 cm entre rangs', prof: 'Gousse plantée pointe en haut à 3 cm',
    sol: 'Plein soleil. Sol léger, drainant, sans fumier frais.', eau: 14,
    assoc: ['carotte', 'fraisier', 'tomate', 'rosier'], eviter: ['pois', 'haricot'],
    suivi: [
      { j: 60, a: 'Désherber à la main, l’ail supporte mal la concurrence.' },
      { j: 200, a: 'Surveiller la rouille. Arrêter l’arrosage et préparer la récolte quand les feuilles jaunissent.' }
    ],
    parasites: ['rouille'],
    conseil: 'Ail d’automne (octobre-décembre) : plus gros et plus productif. Ail de printemps (février-mars) : meilleure conservation. Utiliser des gousses de qualité sanitaire.',
    conserv: 'En tresses, au sec, 8 à 10 mois.' },

  { id: 'echalote', nom: 'Échalote', emoji: '🧅', cat: 'legume', type: 'racine', famille: 'Alliacées', rot: 'C',
    sa: [], st: [], pl: [2, 3, 10, 11], re: [6, 7], jS: 0, jP: 130, fen: 30,
    kg: 10, rend: 2, esp: '15 cm sur le rang, 25 cm entre rangs', prof: 'Bulbe affleurant',
    sol: 'Soleil. Sol léger et bien drainé.', eau: 14,
    assoc: ['carotte', 'betterave', 'laitue'], eviter: ['pois', 'haricot'],
    suivi: [{ j: 50, a: 'Désherber et biner autour des échalotes.' }],
    parasites: ['mildiou'],
    conseil: 'Planter à fleur de terre, sans enterrer. Récolter quand le feuillage est jauni et sécher 2 semaines.',
    conserv: 'Au sec et aéré, 8 mois.' },

  { id: 'tomate', nom: 'Tomate', emoji: '🍅', cat: 'legume', type: 'fruit', famille: 'Solanacées', rot: 'B',
    sa: [2, 3, 4], st: [], pl: [5, 6], re: [7, 8, 9, 10], jS: 140, jP: 70, fen: 90,
    kg: 150, rend: 6, esp: '50 cm sur le rang, 80 cm entre rangs', prof: '0,5 cm',
    sol: 'Plein soleil, abrité. Sol riche, profond, bien drainé.', eau: 3,
    assoc: ['basilic', 'œillet d’Inde', 'carotte', 'persil', 'ail'], eviter: ['pomme de terre', 'fenouil', 'chou'],
    suivi: [
      { j: 10, a: 'Tuteurer et palisser les tomates.' },
      { j: 21, a: 'Supprimer les gourmands (pousses à l’aisselle des feuilles) et pailler.' },
      { j: 45, a: 'Étêter après le 4e ou 5e bouquet en fin d’été ; surveiller le mildiou après les pluies.' }
    ],
    parasites: ['mildiou', 'pucerons', 'pourriture-apicale', 'botrytis'],
    conseil: 'Ne planter qu’après les Saints de glace (mi-mai). Enterrer la tige jusqu’aux premières feuilles. Arroser au pied, le matin, sans mouiller le feuillage. Choisir des variétés anciennes et résistantes pour faire ses graines.',
    conserv: 'Coulis, sauce en bocaux stérilisés, séchage, congélation.' },

  { id: 'courgette', nom: 'Courgette', emoji: '🥒', cat: 'legume', type: 'fruit', famille: 'Cucurbitacées', rot: 'B',
    sa: [4], st: [5, 6], pl: [5, 6], re: [6, 7, 8, 9, 10], jS: 60, jP: 40, fen: 100,
    kg: 80, rend: 6, esp: '1 m × 1 m', prof: '2 à 3 cm',
    sol: 'Plein soleil. Sol riche, frais, humifère.', eau: 3,
    assoc: ['capucine', 'maïs', 'haricot', 'oignon'], eviter: ['pomme de terre'],
    suivi: [
      { j: 20, a: 'Pailler pour conserver l’humidité et limiter l’oïdium.' },
      { j: 45, a: 'Récolter régulièrement (courgettes de 15-20 cm) pour stimuler la production.' }
    ],
    parasites: ['oidium', 'pucerons', 'limaces'],
    conseil: 'Mettre un 2e semis en juin pour avoir des courgettes jusqu’aux gelées. Deux ou trois pieds suffisent souvent pour une famille.',
    conserv: 'Se garde 1 semaine au frais ; congeler en dés ou en soupe.' },

  { id: 'courge', nom: 'Courge, potimarron', emoji: '🎃', cat: 'legume', type: 'fruit', famille: 'Cucurbitacées', rot: 'B',
    sa: [4], st: [5], pl: [5, 6], re: [9, 10], jS: 120, jP: 100, fen: 40,
    kg: 150, rend: 3, esp: '1,5 m × 1,5 m (rampantes)', prof: '2 à 3 cm',
    sol: 'Plein soleil. Sol très riche : poquet de compost.', eau: 5,
    assoc: ['maïs', 'haricot à rames', 'capucine'], eviter: ['pomme de terre'],
    suivi: [
      { j: 30, a: 'Pailler abondamment et diriger les tiges.' },
      { j: 70, a: 'Pincer les tiges après 2 à 3 fruits par pied pour concentrer la production.' }
    ],
    parasites: ['oidium', 'limaces'],
    conseil: 'La courge est le meilleur légume de stockage : potimarron, butternut et musquée de Provence se gardent 4 à 6 mois. Récolter avant les premières gelées, pédoncule laissé.',
    conserv: 'Pièce sèche et tempérée (12-15 °C), 4 à 6 mois.' },

  { id: 'patate-douce', nom: 'Patate douce', emoji: '🍠', cat: 'legume', type: 'racine', famille: 'Convolvulacées', rot: 'C',
    sa: [], st: [3, 4], pl: [5, 6], re: [9, 10], jS: 50, jP: 120, fen: 60,
    kg: 120, rend: 2, esp: '40 cm sur le rang, 80 cm entre rangs (ou en butte)', prof: 'Enterrer la bouture (« slip ») sur 2 nœuds',
    sol: 'Plein soleil, chaleur. Sol léger, sableux, pas trop riche en azote (sinon feuillage au détriment des tubercules).', eau: 4,
    assoc: [], eviter: [],
    suivi: [
      { j: 0, a: 'Planter les boutures racinées quand le sol dépasse 15 °C et plus aucun risque de gel. Pailler tout de suite (noir ou paille) pour garder la chaleur.' },
      { j: 20, a: 'Arroser régulièrement les 3 premières semaines, ensuite elle supporte bien la sécheresse.' },
      { j: 60, a: 'Relever les lianes de temps en temps pour éviter qu’elles s’enracinent partout et épuisent les tubercules.' }
    ],
    parasites: ['taupin', 'limaces', 'campagnols'],
    conseil: 'Pas de graines : on fait des « slips » (boutures) à partir d’un tubercule germé, placé à 25 °C dans l’eau ou le terreau dès mars. Récolter avant les premières gelées (tiges noircies), à la fourche, sans blesser la peau. Laisser « cicatriser » 10 jours à 25-30 °C puis stocker : la saveur sucrée se développe. Garder 4 à 5 tubercules sains pour refaire des boutures l’an prochain.',
    conserv: 'Après cicatrisation (10 jours à 25-30 °C et humide), 12-15 °C au sec, 4 à 6 mois. Jamais en dessous de 10 °C.' },

  { id: 'endive', nom: 'Endive (chicorée witloof)', emoji: '🥬', cat: 'legume', type: 'racine', famille: 'Astéracées', rot: 'C',
    sa: [5, 6], st: [], pl: [], re: [11, 12, 1, 2, 3], jS: 180, jP: 180, fen: 40,
    kg: 40, rend: 2, esp: '12 cm sur le rang, 30 cm entre rangs', prof: 'Semer à 1 cm de profondeur',
    sol: 'Sol profond, meuble, sans fumure fraîche (racines fourchues sinon). Soleil ou mi-ombre.', eau: 7,
    assoc: [], eviter: [],
    suivi: [
      { j: 25, a: 'Éclaircir à 10-12 cm sur le rang. Biner et pailler légèrement.' },
      { j: 120, a: 'Arroser en cas de sécheresse : les racines doivent grossir (3 à 5 cm de diamètre au collet).' },
      { j: 150, a: 'Octobre-novembre : arracher les racines, couper les feuilles à 3 cm du collet, les garder au frais en jauge ou en cave (0-5 °C).' },
      { j: 175, a: 'Forçage : replanter des racines droites (20 cm de long) dans un seau de terre ou de sable humide, les couvrir d’un seau opaque ou les mettre à la cave à 12-18 °C. Les chicons sont prêts en 3 à 4 semaines.' }
    ],
    parasites: ['limaces', 'campagnols'],
    conseil: 'L’endive se cultive en deux temps : d’abord une racine, au potager (semis de mai à juin), puis un « chicon » blanc obtenu à l’obscurité en hiver (forçage). Échelonner les forçages de novembre à mars pour manger des chicons tout l’hiver. Ne jamais mettre de fumier frais. Garder les racines les plus droites et sans blessure.',
    conserv: 'Racines : en jauge dans du sable humide, 0-5 °C, plusieurs mois. Chicons : se gardent 1 à 2 semaines au frigo, à l’abri de la lumière (ils verdissent et deviennent amers).' },

  { id: 'haricot-vert', nom: 'Haricot vert', emoji: '🫛', cat: 'legume', type: 'fruit', famille: 'Fabacées', rot: 'D',
    sa: [], st: [5, 6, 7], pl: [], re: [7, 8, 9, 10], jS: 60, jP: 0, fen: 50,
    kg: 40, rend: 1.5, esp: '5 cm sur le rang (nain), 40 cm entre rangs', prof: '3 cm',
    sol: 'Soleil. Sol léger et réchauffé (≥ 12-15 °C).', eau: 4,
    assoc: ['carotte', 'chou', 'concombre', 'pomme de terre', 'sarriette'], eviter: ['ail', 'oignon', 'poireau', 'fenouil'],
    suivi: [
      { j: 25, a: 'Biner et butter légèrement les haricots.' },
      { j: 55, a: 'Récolter régulièrement, tous les 2-3 jours, avant que les grains ne gonflent.' }
    ],
    parasites: ['pucerons', 'limaces'],
    conseil: 'Ne jamais semer en sol froid. Faire des semis successifs toutes les 3 semaines jusqu’à fin juillet. Les variétés à rames produisent plus longtemps sur moins de surface.',
    conserv: 'Congélation après blanchiment 3 min, ou stérilisation en bocaux.' },

  { id: 'haricot-sec', nom: 'Haricot sec (grain)', emoji: '🫘', cat: 'legume', type: 'fruit', famille: 'Fabacées', rot: 'D',
    sa: [], st: [5, 6], pl: [], re: [9, 10], jS: 120, jP: 0, fen: 30,
    kg: 10, rend: 0.3, esp: '10 cm sur le rang, 50 cm entre rangs', prof: '3 cm',
    sol: 'Soleil. Sol léger et réchauffé.', eau: 7,
    assoc: ['maïs', 'courge'], eviter: ['ail', 'oignon'],
    suivi: [{ j: 30, a: 'Biner, butter et pailler les haricots à écosser.' }],
    parasites: ['pucerons'],
    conseil: 'Laisser les gousses sécher sur pied jusqu’à ce qu’elles soient beige-paille, puis écosser. Excellente source de protéines pour l’autosuffisance (lingots, tarbais, coco).',
    conserv: 'Grains secs en bocaux hermétiques, plus d’un an (congeler 48 h pour éviter les bruches).' },

  { id: 'petit-pois', nom: 'Petit pois', emoji: '🟢', cat: 'legume', type: 'fruit', famille: 'Fabacées', rot: 'D',
    sa: [], st: [2, 3, 4, 10, 11], pl: [], re: [5, 6, 7], jS: 90, jP: 0, fen: 40,
    kg: 30, rend: 1, esp: '5 cm sur le rang, 40 cm entre rangs', prof: '3 à 4 cm',
    sol: 'Soleil. Sol frais et riche, plutôt neutre.', eau: 5,
    assoc: ['carotte', 'radis', 'navet', 'maïs'], eviter: ['ail', 'oignon', 'poireau'],
    suivi: [
      { j: 20, a: 'Installer les rames ou grillage et biner autour des pois.' },
      { j: 70, a: 'Récolter dès que les gousses sont bien remplies, tous les 2-3 jours.' }
    ],
    parasites: ['pucerons'],
    conseil: 'Les variétés rustiques peuvent être semées en octobre-novembre pour une récolte précoce. Après la récolte, laisser les racines en terre : elles fixent l’azote.',
    conserv: 'Congélation après blanchiment 2 min.' },

  { id: 'chou-pomme', nom: 'Chou pommé (cabus, frisé)', emoji: '🥬', cat: 'legume', type: 'feuille', famille: 'Brassicacées', rot: 'A',
    sa: [3, 4], st: [5], pl: [5, 6, 7], re: [9, 10, 11, 12, 1, 2, 3], jS: 180, jP: 110, fen: 120,
    kg: 60, rend: 3, esp: '50 cm × 60 cm', prof: '1 cm',
    sol: 'Soleil. Sol riche, argileux, frais, bien tassé.', eau: 5,
    assoc: ['céleri', 'capucine', 'thym', 'tomate (écarte la piéride)'], eviter: ['fraisier', 'oignon'],
    suivi: [
      { j: 7, a: 'Poser un filet anti-insectes (maille 0,8 mm) contre piérides et mouche du chou.' },
      { j: 40, a: 'Butter légèrement et pailler les choux.' },
      { j: 70, a: 'Inspecter les feuilles : pucerons, chenilles de piéride, limaces.' }
    ],
    parasites: ['pieride', 'altise', 'mouche-chou', 'hernie', 'pucerons', 'limaces'],
    conseil: 'Gros mangeur : apporter du compost mûr. Éviter de replanter des brassicacées au même endroit avant 4 ans (hernie du chou). Le chou frisé est le plus rustique pour l’hiver.',
    conserv: 'Reste au jardin, ou cave fraîche, 2 à 3 mois ; choucroute maison.' },

  { id: 'brocoli', nom: 'Brocoli', emoji: '🥦', cat: 'legume', type: 'fleur', famille: 'Brassicacées', rot: 'A',
    sa: [3, 4], st: [5], pl: [5, 6, 7], re: [8, 9, 10, 11, 12], jS: 130, jP: 80, fen: 90,
    kg: 20, rend: 1.5, esp: '50 cm × 60 cm', prof: '1 cm',
    sol: 'Soleil. Sol riche et frais.', eau: 5,
    assoc: ['céleri', 'capucine', 'aromatiques'], eviter: ['fraisier', 'tomate'],
    suivi: [
      { j: 7, a: 'Poser un filet anti-insectes sur les brocolis.' },
      { j: 60, a: 'Récolter la tête principale avant l’ouverture des fleurs ; les rejets suivront.' }
    ],
    parasites: ['pieride', 'altise', 'mouche-chou', 'pucerons'],
    conseil: 'Après la récolte de la tête principale, laisser le pied : il donne de petits rejets pendant des semaines.',
    conserv: 'Congélation après blanchiment 3 min.' },

  { id: 'chou-fleur', nom: 'Chou-fleur', emoji: '🥦', cat: 'legume', type: 'fleur', famille: 'Brassicacées', rot: 'A',
    sa: [3, 4, 5], st: [], pl: [5, 6, 7], re: [7, 8, 9, 10, 11], jS: 160, jP: 100, fen: 90,
    kg: 20, rend: 2, esp: '50 cm × 60 cm', prof: '1 cm',
    sol: 'Soleil. Sol riche, frais et régulièrement arrosé.', eau: 4,
    assoc: ['céleri', 'capucine', 'thym'], eviter: ['fraisier', 'tomate'],
    suivi: [
      { j: 7, a: 'Poser un filet anti-insectes sur les choux-fleurs.' },
      { j: 60, a: 'Casser quelques feuilles sur la pomme pour la protéger du soleil.' }
    ],
    parasites: ['pieride', 'altise', 'mouche-chou', 'pucerons'],
    conseil: 'Exigeant en eau : une sécheresse au moment de la formation de la pomme la fait « filer ». Choisir des variétés adaptées à la saison.',
    conserv: 'Congélation ou lactofermentation.' },

  { id: 'chou-kale', nom: 'Chou kale', emoji: '🥬', cat: 'legume', type: 'feuille', famille: 'Brassicacées', rot: 'A',
    sa: [4], st: [5, 6], pl: [6, 7], re: [10, 11, 12, 1, 2, 3], jS: 120, jP: 70, fen: 150,
    kg: 15, rend: 2, esp: '50 cm × 50 cm', prof: '1 cm',
    sol: 'Soleil ou mi-ombre. Sol riche.', eau: 6,
    assoc: ['capucine', 'aromatiques'], eviter: ['fraisier'],
    suivi: [{ j: 7, a: 'Poser un filet anti-insectes sur les kales.' }],
    parasites: ['pieride', 'pucerons'],
    conseil: 'Très rustique (-15 °C) : le gel améliore le goût. Cueillir les feuilles du bas au fur et à mesure.',
    conserv: 'Reste sur pied tout l’hiver ; congélation possible.' },

  { id: 'salade', nom: 'Salade (laitue, batavia)', emoji: '🥬', cat: 'legume', type: 'feuille', famille: 'Astéracées', rot: 'A',
    sa: [2, 3, 9, 10], st: [4, 5, 6, 7, 8], pl: [3, 4, 5, 6, 7, 8, 9, 10], re: [4, 5, 6, 7, 8, 9, 10, 11, 12], jS: 70, jP: 45, fen: 20,
    kg: 60, rend: 3, esp: '25 cm × 30 cm', prof: 'Graine à peine recouverte',
    sol: 'Soleil (mi-ombre en été). Sol frais et riche.', eau: 3,
    assoc: ['carotte', 'radis', 'fraisier', 'oignon', 'poireau'], eviter: ['persil', 'céleri'],
    suivi: [
      { j: 10, a: 'Éclaircir les semis de salade ou repiquer les plants en place.' },
      { j: 35, a: 'Récolter les salades avant la montée en graines (surtout par forte chaleur).' }
    ],
    parasites: ['limaces', 'pucerons', 'botrytis'],
    conseil: 'Semer en succession toutes les 2 semaines. En été, semer à l’ombre ou choisir des variétés résistantes à la chaleur. Ne pas enterrer le collet.',
    conserv: 'À consommer fraîche.' },

  { id: 'mache', nom: 'Mâche', emoji: '🌿', cat: 'legume', type: 'feuille', famille: 'Valérianacées', rot: 'A',
    sa: [], st: [8, 9], pl: [], re: [10, 11, 12, 1, 2, 3], jS: 70, jP: 0, fen: 120,
    kg: 10, rend: 1.5, esp: 'Semis à la volée ou en lignes à 10 cm', prof: '1 cm, bien tasser',
    sol: 'Soleil ou mi-ombre. Sol frais, ferme.', eau: 5,
    assoc: ['poireau', 'fraisier', 'chou'], eviter: [],
    suivi: [{ j: 15, a: 'Désherber la mâche délicatement et arroser si le temps est sec.' }],
    parasites: ['limaces'],
    conseil: 'Précieuse salade d’hiver : semer sur un sol libéré après les tomates ou les haricots. Tasser la terre après semis.',
    conserv: 'Reste au jardin ; voile d’hivernage en cas de très grand froid.' },

  { id: 'epinard', nom: 'Épinard', emoji: '🥬', cat: 'legume', type: 'feuille', famille: 'Amaranthacées', rot: 'A',
    sa: [], st: [3, 4, 9, 10], pl: [], re: [4, 5, 6, 10, 11, 12, 1, 2, 3], jS: 50, jP: 0, fen: 40,
    kg: 20, rend: 2, esp: '10 cm sur le rang, 25 cm entre rangs', prof: '2 cm',
    sol: 'Mi-ombre. Sol frais, riche en humus.', eau: 4,
    assoc: ['fraisier', 'chou', 'radis'], eviter: ['betterave', 'blette'],
    suivi: [{ j: 15, a: 'Éclaircir les épinards à 10 cm et arroser régulièrement.' }],
    parasites: ['limaces', 'pucerons'],
    conseil: 'Ne supporte pas la chaleur : semer au printemps tôt ou à l’automne. Cueillir les feuilles extérieures.',
    conserv: 'Congélation après blanchiment 2 min.' },

  { id: 'blette', nom: 'Blette (bette)', emoji: '🥬', cat: 'legume', type: 'feuille', famille: 'Amaranthacées', rot: 'A',
    sa: [3], st: [4, 5, 6, 7], pl: [5, 6], re: [6, 7, 8, 9, 10, 11], jS: 65, jP: 40, fen: 150,
    kg: 25, rend: 3.5, esp: '30 cm × 40 cm', prof: '2 cm',
    sol: 'Soleil ou mi-ombre. Sol riche et frais.', eau: 5,
    assoc: ['chou', 'oignon', 'haricot'], eviter: ['épinard', 'betterave'],
    suivi: [{ j: 25, a: 'Éclaircir à 30 cm et cueillir les feuilles extérieures.' }],
    parasites: ['limaces', 'pucerons'],
    conseil: 'Légume généreux : quelques pieds produisent de juin aux gelées. Couper à 3 cm du sol pour relancer une nouvelle pousse.',
    conserv: 'Congélation des feuilles blanchies.' },

  { id: 'radis', nom: 'Radis', emoji: '🔴', cat: 'legume', type: 'racine', famille: 'Brassicacées', rot: 'C',
    sa: [], st: [2, 3, 4, 5, 6, 8, 9, 10], pl: [], re: [3, 4, 5, 6, 7, 9, 10, 11], jS: 28, jP: 0, fen: 10,
    kg: 15, rend: 2, esp: '3 cm sur le rang, 15 cm entre rangs', prof: '1 cm',
    sol: 'Mi-ombre en été. Sol frais, léger.', eau: 2,
    assoc: ['carotte', 'laitue', 'petit pois', 'capucine'], eviter: ['chou', 'cresson'],
    suivi: [{ j: 22, a: 'Récolter les radis sans attendre, ils deviennent creux et piquants.' }],
    parasites: ['altise', 'limaces'],
    conseil: 'Idéal pour marquer les rangs de carottes à germination lente. Arroser régulièrement et semer par petites quantités toutes les 2 semaines.',
    conserv: 'Quelques jours au frais.' },

  { id: 'betterave', nom: 'Betterave rouge', emoji: '🟣', cat: 'legume', type: 'racine', famille: 'Amaranthacées', rot: 'C',
    sa: [], st: [4, 5, 6, 7], pl: [], re: [7, 8, 9, 10, 11], jS: 90, jP: 0, fen: 90,
    kg: 40, rend: 4, esp: '8 cm sur le rang, 30 cm entre rangs', prof: '2 cm',
    sol: 'Soleil. Sol profond, frais, sans fumier frais.', eau: 6,
    assoc: ['oignon', 'chou', 'laitue', 'haricot nain'], eviter: ['épinard', 'blette'],
    suivi: [
      { j: 20, a: 'Éclaircir les betteraves à 8-10 cm (les glomérules donnent plusieurs plantules).' },
      { j: 60, a: 'Biner et pailler pour garder les racines tendres.' }
    ],
    parasites: [],
    conseil: 'Tremper les graines 12 h avant le semis. Récolter avant les gros froids en laissant 2 cm de feuilles.',
    conserv: 'Jauge de sable en cave, 4 à 5 mois ; cuite en bocaux au vinaigre.' },

  { id: 'navet', nom: 'Navet', emoji: '⚪', cat: 'legume', type: 'racine', famille: 'Brassicacées', rot: 'C',
    sa: [], st: [3, 4, 8, 9], pl: [], re: [5, 6, 10, 11, 12], jS: 60, jP: 0, fen: 40,
    kg: 30, rend: 3, esp: '10 cm sur le rang, 25 cm entre rangs', prof: '1 cm',
    sol: 'Mi-ombre. Sol frais et léger.', eau: 4,
    assoc: ['petit pois', 'laitue'], eviter: ['chou', 'moutarde'],
    suivi: [{ j: 15, a: 'Éclaircir les navets à 10 cm et couvrir d’un filet contre l’altise.' }],
    parasites: ['altise', 'mouche-chou'],
    conseil: 'Les semis d’août à septembre réussissent mieux (moins d’altises). Arroser régulièrement pour éviter les navets fibreux.',
    conserv: 'Cave fraîche ou jauge, 2 à 3 mois.' },

  { id: 'celeri-rave', nom: 'Céleri-rave', emoji: '🟤', cat: 'legume', type: 'racine', famille: 'Apiacées', rot: 'C',
    sa: [2, 3], st: [], pl: [5, 6], re: [9, 10, 11, 12], jS: 220, jP: 120, fen: 90,
    kg: 20, rend: 3, esp: '40 cm × 50 cm', prof: 'Graines en surface, à peine recouvertes',
    sol: 'Soleil ou mi-ombre. Sol riche et toujours frais.', eau: 3,
    assoc: ['poireau', 'chou', 'tomate'], eviter: ['maïs'],
    suivi: [
      { j: 30, a: 'Pailler abondamment ; le céleri-rave déteste la sécheresse.' },
      { j: 90, a: 'Supprimer les feuilles basses et butter la racine.' }
    ],
    parasites: ['limaces'],
    conseil: 'Le semis est lent et exigeant en chaleur : acheter des plants est une bonne option. Ne pas enterrer le collet à la plantation.',
    conserv: 'Cave fraîche en jauge, 4 à 5 mois.' },

  { id: 'panais', nom: 'Panais', emoji: '🥕', cat: 'legume', type: 'racine', famille: 'Apiacées', rot: 'C',
    sa: [], st: [2, 3, 4, 5], pl: [], re: [10, 11, 12, 1, 2], jS: 180, jP: 0, fen: 120,
    kg: 15, rend: 3, esp: '10 cm sur le rang, 35 cm entre rangs', prof: '2 cm',
    sol: 'Soleil. Sol profond, léger.', eau: 7,
    assoc: ['radis', 'poireau'], eviter: ['carotte', 'céleri'],
    suivi: [{ j: 30, a: 'Éclaircir le panais à 10 cm et désherber.' }],
    parasites: ['mouche-carotte'],
    conseil: 'Graines à semer très fraîches (elles perdent vite leur pouvoir germinatif). Le gel améliore la saveur sucrée.',
    conserv: 'Reste en terre jusqu’en février.' },

  { id: 'concombre', nom: 'Concombre', emoji: '🥒', cat: 'legume', type: 'fruit', famille: 'Cucurbitacées', rot: 'B',
    sa: [4], st: [5, 6], pl: [5, 6], re: [7, 8, 9], jS: 80, jP: 50, fen: 60,
    kg: 30, rend: 4, esp: '40 cm × 80 cm (sur treillis)', prof: '2 cm',
    sol: 'Plein soleil, abrité. Sol riche et frais.', eau: 3,
    assoc: ['haricot', 'laitue', 'maïs', 'aneth'], eviter: ['tomate', 'pomme de terre'],
    suivi: [
      { j: 15, a: 'Palisser le concombre sur un treillis et pailler.' },
      { j: 35, a: 'Pincer les tiges après 4-5 feuilles au-dessus du dernier fruit.' }
    ],
    parasites: ['oidium', 'pucerons', 'acariens'],
    conseil: 'Arroser au pied sans mouiller les feuilles. Cueillir régulièrement.',
    conserv: 'Conserver en cornichons au vinaigre ou lactofermentés.' },

  { id: 'poivron', nom: 'Poivron et piment', emoji: '🫑', cat: 'legume', type: 'fruit', famille: 'Solanacées', rot: 'B',
    sa: [2, 3], st: [], pl: [5, 6], re: [7, 8, 9, 10], jS: 160, jP: 80, fen: 90,
    kg: 15, rend: 3, esp: '40 cm × 60 cm', prof: '0,5 cm',
    sol: 'Plein soleil, abrité. Sol riche et chaud.', eau: 4,
    assoc: ['basilic', 'carotte', 'oignon'], eviter: ['fenouil', 'haricot'],
    suivi: [
      { j: 20, a: 'Pailler et tuteurer les poivrons.' },
      { j: 50, a: 'Pincer les premières fleurs si la plante est jeune ; arroser régulièrement.' }
    ],
    parasites: ['pucerons', 'acariens'],
    conseil: 'Semer tôt (février) à 22-25 °C. Ne planter qu’après mi-mai. Un paillage de foin préserve l’humidité.',
    conserv: 'Séchage (piments), congélation, conserve à l’huile.' },

  { id: 'aubergine', nom: 'Aubergine', emoji: '🍆', cat: 'legume', type: 'fruit', famille: 'Solanacées', rot: 'B',
    sa: [2, 3], st: [], pl: [5, 6], re: [7, 8, 9, 10], jS: 170, jP: 90, fen: 70,
    kg: 20, rend: 3, esp: '50 cm × 70 cm', prof: '0,5 cm',
    sol: 'Plein soleil, abrité. Sol riche, léger et chaud.', eau: 3,
    assoc: ['haricot', 'basilic', 'thym'], eviter: ['fenouil', 'pomme de terre'],
    suivi: [
      { j: 20, a: 'Tuteurer et pailler les aubergines.' },
      { j: 55, a: 'Limiter à 5-6 fruits par pied et surveiller doryphores, pucerons et acariens.' }
    ],
    parasites: ['doryphore', 'pucerons', 'acariens'],
    conseil: 'Légume du Sud : supporte mal les nuits froides, abri ou serre recommandés dans les régions fraîches.',
    conserv: 'Grillée puis congelée, ou conserve à l’huile.' },

  { id: 'fenouil', nom: 'Fenouil bulbeux', emoji: '🌿', cat: 'legume', type: 'racine', famille: 'Apiacées', rot: 'C',
    sa: [], st: [6, 7], pl: [7, 8], re: [9, 10, 11], jS: 100, jP: 70, fen: 40,
    kg: 10, rend: 3, esp: '25 cm × 40 cm', prof: '1 cm',
    sol: 'Soleil. Sol riche et frais.', eau: 4,
    assoc: [], eviter: ['tomate', 'haricot', 'carotte'],
    suivi: [{ j: 50, a: 'Butter légèrement le fenouil pour blanchir le bulbe.' }],
    parasites: ['pucerons'],
    conseil: 'À semer à partir de mi-juin pour éviter la montée en graines. Isoler des autres plantes : il inhibe plusieurs légumes.',
    conserv: 'Quelques jours au frais ; congeler en tranches blanchies.' },

  { id: 'topinambour', nom: 'Topinambour', emoji: '🥔', cat: 'legume', type: 'racine', famille: 'Astéracées', rot: 'C',
    sa: [], st: [], pl: [2, 3, 4], re: [10, 11, 12, 1, 2, 3], jS: 0, jP: 200, fen: 150,
    kg: 20, rend: 4, esp: '40 cm × 80 cm', prof: 'Tubercule enterré à 8 cm',
    sol: 'Soleil. Tous sols, même pauvres.', eau: 14,
    assoc: [], eviter: [],
    suivi: [{ j: 60, a: 'Butter le topinambour et le pailler.' }],
    parasites: ['limaces'],
    conseil: 'Très envahissant : lui réserver un coin fixe. Facile et ultra-productif, idéal pour l’autosuffisance hivernale. Récolter au fur et à mesure des besoins.',
    conserv: 'Reste en terre tout l’hiver.' },

  { id: 'rhubarbe', nom: 'Rhubarbe', emoji: '🌱', cat: 'legume', type: 'feuille', famille: 'Polygonacées', rot: 'D',
    sa: [], st: [], pl: [10, 11, 2, 3], re: [4, 5, 6], jS: 0, jP: 365, fen: 70,
    kg: 10, rend: 4, esp: '1 m × 1 m', prof: 'Collet à fleur de terre',
    sol: 'Mi-ombre. Sol riche, frais, profond. Vivace (10 ans).', eau: 7,
    assoc: [], eviter: [],
    suivi: [{ j: 30, a: 'Pailler la rhubarbe et supprimer les tiges florales.' }],
    parasites: ['limaces'],
    conseil: 'Ne pas récolter la 1re année. Ne consommer que les pétioles (les feuilles sont toxiques). Arrêter la cueillette fin juin.',
    conserv: 'Compote, confiture, congélation.' },

  { id: 'persil', nom: 'Persil', emoji: '🌿', cat: 'aromatique', type: 'feuille', famille: 'Apiacées', rot: 'C',
    sa: [], st: [3, 4, 5, 6, 7, 8], pl: [], re: [5, 6, 7, 8, 9, 10, 11], jS: 70, jP: 0, fen: 180,
    kg: 3, rend: 2, esp: '15 cm × 25 cm', prof: '1 cm',
    sol: 'Mi-ombre. Sol frais.', eau: 4,
    assoc: ['tomate', 'asperge', 'poireau'], eviter: ['laitue', 'carotte'],
    suivi: [{ j: 20, a: 'Éclaircir le persil et arroser régulièrement.' }],
    parasites: ['limaces'],
    conseil: 'Germination lente (3 à 5 semaines) : arroser à l’eau chaude avant semis aide. Cueillir de l’extérieur vers le centre.',
    conserv: 'Séchage ou congélation haché.' },

  { id: 'basilic', nom: 'Basilic', emoji: '🌿', cat: 'aromatique', type: 'feuille', famille: 'Lamiacées', rot: 'B',
    sa: [4], st: [], pl: [5, 6], re: [6, 7, 8, 9], jS: 70, jP: 40, fen: 90,
    kg: 2, rend: 2, esp: '20 cm × 30 cm', prof: 'Graines en surface',
    sol: 'Plein soleil. Sol riche, chaud, frais.', eau: 3,
    assoc: ['tomate', 'poivron', 'aubergine'], eviter: ['rue'],
    suivi: [{ j: 30, a: 'Pincer les fleurs du basilic pour prolonger la récolte.' }],
    parasites: ['limaces', 'pucerons'],
    conseil: 'À planter près des tomates. Arroser au pied le matin. Pincer régulièrement les sommités.',
    conserv: 'Pesto congelé, ou feuilles congelées dans l’huile.' },

  { id: 'ciboulette', nom: 'Ciboulette', emoji: '🌿', cat: 'aromatique', type: 'feuille', famille: 'Alliacées', rot: 'C',
    sa: [3], st: [4, 5], pl: [4, 5, 9], re: [4, 5, 6, 7, 8, 9, 10], jS: 80, jP: 40, fen: 200,
    kg: 1, rend: 2, esp: '20 cm × 25 cm', prof: '1 cm',
    sol: 'Soleil. Sol frais, vivace.', eau: 7,
    assoc: ['carotte', 'tomate', 'rosier', 'fraisier'], eviter: ['haricot', 'pois'],
    suivi: [{ j: 60, a: 'Couper la ciboulette à 5 cm du sol pour favoriser la repousse.' }],
    parasites: [],
    conseil: 'Vivace, repousse chaque année. Diviser la touffe tous les 3-4 ans.',
    conserv: 'Congélation ciselée.' },

  { id: 'aromatiques-vivaces', nom: 'Thym, romarin, sauge', emoji: '🌱', cat: 'aromatique', type: 'feuille', famille: 'Lamiacées', rot: 'D',
    sa: [], st: [], pl: [3, 4, 5, 9, 10], re: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], jS: 0, jP: 120, fen: 365,
    kg: 3, rend: 2, esp: '40 cm entre pieds', prof: 'Motte à fleur de terre',
    sol: 'Plein soleil. Sol sec, léger, calcaire de préférence.', eau: 20,
    assoc: ['chou', 'carotte', 'tomate'], eviter: [],
    suivi: [{ j: 150, a: 'Tailler légèrement les aromatiques après la floraison pour qu’elles restent compactes.' }],
    parasites: [],
    conseil: 'Plantes mellifères et répulsives pour de nombreux insectes. Ne pas les arroser en excès.',
    conserv: 'Séchage à l’ombre, 1 an.' }
];
